**Base class `Drink` aur uske do kism `Tea` aur `Coffee` likho**, taaki steps ka kram ek hi baar likha jaye aur har kism sirf apne do steps bhare.

`Drink` ke teen methods hain:

- `prepare(cups)` steps ki list return karta hai, is kram mein chaar words:
  1. `boil-<cups>`
  2. jo word `brew(cups)` return kare
  3. `pour-<cups>`
  4. jo word `finish(cups)` return kare
- `brew(cups)` aur `finish(cups)` ko `Drink` khula chhodta hai. Har kism inhe khud likhti hai.

Agar `cups` `0` hai to `prepare` khaali list return karta hai aur na `brew` ko call karta hai na `finish` ko. Warna dono ko theek ek baar call karta hai, pehle `brew`.

Do kism:

- `Tea`: `brew` `leaves-<2 × cups>` return karta hai, `finish` `milk-<cups>`.
- `Coffee`: `brew` `powder-<cups>` return karta hai, `finish` `sugar-<3 × cups>`.

Isliye 2 cups ke liye `Tea` `boil-2 leaves-4 pour-2 milk-2` deta hai.

Tumhari classes ke aas paas ke program ka apna ek drink hai, `Sharbat`. Wo tumhare `Drink` ko extend karta hai aur sirf `brew` aur `finish` likhta hai. Program har kism ka ek object banata hai aur use baar baar istemal karta hai. List print karne ke baad wo usme ek word jod deta hai, aur wo agle jawab mein nahi dikhna chahiye.
