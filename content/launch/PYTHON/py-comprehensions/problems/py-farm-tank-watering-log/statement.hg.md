Ek tank se farm ke plots me order dar order paani daalo, jab tak koi order poora na ho sake. Farm me `c` plots ki `r` rows hain, aur tank me `tank` litre.

**`water_plots(r, c, tank, orders, note)` likho.** `orders` iterator hai: ise sirf ek baar padha ja sakta hai. Order `(i, j, a)` row `i`, column `j` wale plot (ginti 0 se) me `a` litre maangta hai. Har order ke liye, baari se:
- agar `a` bache paani se zyada hai, to **ruk jao**. Is order ko kuch nahi milta, aur baad ka koi order nahi padha jaata, chhota bhi nahi;
- warna paani daalo, aur `note(i, j, total)` ek baar call karo, jahan `total` us plot me ab maujood paani hai.

**`(grid, left)` return karo:** `r` lists ki list jisme har plot ke litre hain, aur bacha hua paani.

Function ke aas paas ka program tumhare padhe orders aur `note` ki calls ginta hai, aur notes ko ek code number me jodta hai.
