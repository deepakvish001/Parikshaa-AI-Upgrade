**`RupeeFormat` class likho aur `Labels` ko badlo**, taaki har price label usi ek format se bane jo use diya gaya hai.

Aaj `Labels` chaar methods mein text khud banata hai, aur har method apne tareeke se round karta hai. Dukaan ko ab har label ek hi roop mein chahiye, aur wo roop dukaan khud chunna chahti hai.

`MoneyFormat` interface diya hua hai. Uska ek hi method, `text(paise, parts)`, `paise / parts` amount ka label deta hai, jahan amount paise mein gina jaata hai. Yaani `text(1000, 3)` 1000 paise ke ek tihaai hisse ka label hai.

- `RupeeFormat()` ek `MoneyFormat` hai. Wo amount ko sabse paas ke poore paise tak round karta hai, aur theek aadha upar jaata hai. Wo `Rs`, ek space, rupaye, ek dot aur hamesha do digit paise likhta hai: `Rs 3.33`, `Rs 25.05`, `Rs 0.40`.
- `Labels(format)` isi format se label banata hai:
  - `shelf(paise)`: ek piece ka daam.
  - `pack(paise, pieces)`: `pieces` pieces ka daam, jab har ek `paise` ka hai.
  - `each(paise, pieces)`: ek piece ka daam, jab `pieces` pieces ka pack `paise` ka hai.
  - `sale(paise, percent)`: `paise` mein se `percent` % hatne ke baad jo bachta hai.

**Sirf format round karta hai.** `Labels` exact amount ko `paise` aur `parts` ke roop mein deta hai; wo pehle round na kare.

Tumhari classes ke aas paas ke program ke paas apna ek format hai, `WholeRupees`. Wo upar ke poore rupaye tak round karta hai aur likhta hai, jaise `26/-`. Wo use `Labels` ko isi tarah deta hai.
