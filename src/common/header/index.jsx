import { Link } from "react-router-dom";
import Button from "../button";

const Header = () => {
  return (
   <header className=" z-20 bg-white py-5 px-6 mx-26 w-full shadow-md bg-opacity-85 backdrop-blur-sm">
     <div className="container flex justify-between  mx-auto ">
        
      <Link to={"/"} className="flex items-end ">
          <img src="../public/common/Icon.png" alt="PrimePay Icon" className="w-10" />
          <span className="text-indigo-950 font-jost text-2xl font-normal leading-9 text-left ">
            PrimePay.
          </span>
      </Link>

      <div className="flex flex-wrap  font-semibold text-lg space-x-12 justify-center items-center">
          <Link to={"/"} className="text-indigo-950 hover:text-secondary">Home</Link>
          <Link to={"/blog"} className="text-indigo-950 hover:text-secondary ">Blog</Link>
          <Link to={"/licenses"} className="text-indigo-950 hover:text-secondary">Licenses</Link>
          <Link to={"/changelog"} className="text-indigo-950 hover:text-secondary">Changelog</Link>
          <Link to={"/protected"} className="text-indigo-950 hover:text-secondary">Protected</Link>
      </div>

      <Button element={"a"} href="/login" 
      className="bg-[#231656] hover:bg-[#271867] text-white px-10 py-3 rounded-full font-semibold text-lg ">
         Login
      </Button>
     </div>
   </header>
  );
};

export default Header;
