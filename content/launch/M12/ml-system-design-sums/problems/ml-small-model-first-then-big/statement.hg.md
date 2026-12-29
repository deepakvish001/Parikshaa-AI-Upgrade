Sawaal slices (types) mein aate hain, 0 se numbered. Pehle sasta chhota model jawab deta hai, aur mehenga bada model sirf zaroorat par. Har slice ki confidence line chuno taaki total kharch sabse kam ho aur accuracy target par rahe.

**`cheapest_cascade(small, big, slice_of, conf, small_ok, big_ok, target)` likho.** Har sawaal ke liye pata hai: uski slice `slice_of`, chhote model ka confidence `conf` (0 se 1), aur har model sahi tha ya nahi (`small_ok`, `big_ok`, 1 ya 0).

Slice $g$ aur uski line ke liye:

- Chhota model jawab deta hai, kharch `small[g]`.
- `conf` line se **kam na ho** to wahi jawab lo. Warna `big[g]` aur dekar bade model se bhi poochho aur uska jawab lo.

Line us slice ke apne sawaalon ki `conf` values mein se ek hoti hai, ya `2.0`. `2.0` par chhota model **skip** hota hai: har sawaal seedha bade model par jaata hai aur sirf `big[g]` lagta hai. Bina sawaal wali slice ki line `2.0` hai aur kharch kuch nahi.

**Saare sawaalon ko milakar** kam se kam `target` percent sahi hone chahiye: right $\cdot\, 100 \ge$ `target` $\cdot\, n$. Koi ek slice kamzor ho sakti hai agar baaki bharpai kar dein.

Aisa karne wale sabse saste choice ka **`(cost, right, lines)` return karo**, koi na ho to `None`. Kharch barabar ho to **sabse zyada sahi jawab** wala lo; phir bhi tie ho to line lists ko slice 0 se compare karo aur pehle farak par chhoti line lo.
