Table ke columns ko right angle par lambai 1, yaani unit, wale columns me badlo, aur jo nayi disha na de unhe drop karo.

Columns ko left se right lo, order kabhi mat badlo. Har naye column ki lambai 1 hai aur wo pehle walon se right angle par. Column $a$ ke liye:

- ab tak rakhe har clean column par uski shadow hatao. Bacha hua $r$ hai.
- $\|r\| \le 10^{-9} \cdot \|a\|$ ho to column **drop** hota hai. Zeros wala column bhi.
- Warna naya clean column $r / \|r\|$ hai; disha $r$ wali rehti hai, to sign fix hai.

**`square_up(edges)` likho.** `edges` shape `(m, n)` ka float array hai.

**Clean columns shape `(m, r)` ke array me, aur `r` rakhe gaye column numbers ki list (0 se) return karo.** Sab drop ho jaayein to `r` 0 hai.

Ek column padosi se das lakh guna lamba ho sakta hai, isliye har column sirf **apni** lambai se jaancha jaata hai.

`np.linalg.qr` jaise ready functions allowed hain, par wo koi column drop nahi karta aur signs khud chunta hai. Aas paas ka program cases padhta hai aur results print karta hai.
