Ek farm mein `c` plots ki `r` rows hain aur `tank` litre ka ek paani ka tank. Paani ke orders ek ek karke aate hain. Order `(i, j, a)` row `i`, column `j` wale plot (ginti 0 se) mein `a` litre maangta hai.

**`water_plots(r, c, tank, orders, note)` likho.** `orders` iterator hai: ise sirf ek baar padha ja sakta hai. Har order ke liye, baari se:
- agar `a` bache paani se zyada hai, to **ruk jao**. Is order ko kuch nahi milta, aur baad ka koi order nahi padha jaata, chhota bhi nahi;
- warna paani daalo, aur `note(i, j, total)` ek baar call karo, jahan `total` us plot mein ab maujood paani hai.

`(grid, left)` return karo: `r` lists ki list jisme har plot ke litre hain, aur bacha hua paani.

Function ke aas paas ka program likha hua hai. Wo tumhare padhe orders aur `note` ki calls ginta hai, aur notes ko ek code number mein jodta hai.
