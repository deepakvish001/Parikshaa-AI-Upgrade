Tumhe `t` depths milti hain. **Har depth `d` ke liye ek line par `d` opening brackets aur phir `d` closing brackets print karo.** Har level ka ek pair `( )`, ek dusre ke andar: depth 1 `()` hai, depth 2 `(())`, depth 3 `((()))`. `d = 0` ke liye **khaali line** print karo.

Ise ek recursive function `brackets(d)` se likho jo string lautata hai:

- base case `d = 0` hai: ye khaali string lautata hai;
- warna ye `"(" + brackets(d − 1) + ")"` lautata hai: chhoti packing ke upar ek aur dabba.
