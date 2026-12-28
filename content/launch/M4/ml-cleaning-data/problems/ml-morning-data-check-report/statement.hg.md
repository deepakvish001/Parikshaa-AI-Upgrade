Har subah Guwahati ke bijli office mein ek table aati hai: meter ke har message ki ek row, naapi gayi har cheez ka ek column. Koi use kare usse pehle Rituparna ko chhoti report chahiye ki kaunse columns par bharosa kar sakte hain.

`table` 2-D float array hai, $N$ rows aur $c$ columns wala, aur `nan` ka matlab hai missing value. Har column ke liye nikalo:

- `missing`: kitni values missing hain;
- `distinct`: kitni **alag alag** values maujood hain; missing wali nahi ginti;
- `outside`: kitni maujood values column ke `low` se chhoti ya `high` se badi hain; limit ke barabar value theek hai;
- `verdict`: is list ki pehli line jo sach ho, upar se neeche:

| code | kab sach |
|---|---|
| 4 | har value missing hai |
| 3 | sirf ek hi alag value maujood hai |
| 2 | $N$ values mein se `most` percent se zyada missing hain |
| 1 | `outside` 0 se zyada hai |
| 0 | upar ka kuch bhi sach nahi |

Poori table ke liye `repeated` nikalo: kitni rows har column mein kisi **pehle wali** row ke barabar hain. Yahan ek hi column ki do missing values barabar maani jaati hain.

**`check_report(table, low, high, most)` likho.** `low` aur `high` lambai $c$ ke 1-D arrays hain aur `most` whole number hai. `report` return karo, $c$ rows aur 4 columns `missing`, `distinct`, `outside`, `verdict` ka integer array, aur phir `repeated`. `table` ko mat badalna.

Tables lambi hain. Program case ki rows ko `copies` baar ek ke neeche ek likhta hai, yaani $N = n \cdot \text{copies}$, aur lambi table par aapka function **ek hi baar** bulata hai. Values ko ek ek karke padhna, jaise `table[i, j]`, dheema hai aur time khatam ho sakta hai; columns par loop theek hai.
