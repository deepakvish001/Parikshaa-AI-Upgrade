Raksha Bandhan ke liye Nisha apne bhai ka chhota sa gift dabbon me pack karti hai: gift ek dabbe me jaata hai, wo dabba ek bade dabbe me, aur aise hi aage. `d` dabbon ke saath packing ki **depth `d`** hai. Wo packing ko brackets me likhti hai, har dabbe ke liye ek pair `( )`, **ek ke andar doosra**: depth 1 `()` hai, depth 2 `(())`, depth 3 `((()))`.

Tumhe `t` depths milti hain. **Har depth `d` ke liye `d` opening brackets aur uske baad `d` closing brackets ek line me print karo.** `d = 0` (koi dabba nahi) ke liye ek **khaali line** print karo.

Ise ek recursive function `brackets(d)` se likho jo string lautata hai:

- base case `d = 0` hai: ye khaali string lautata hai;
- warna ye `"(" + brackets(d − 1) + ")"` lautata hai: chhoti packing ke upar ek aur dabba.
