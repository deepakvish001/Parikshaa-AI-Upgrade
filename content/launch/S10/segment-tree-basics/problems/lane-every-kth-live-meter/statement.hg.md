Ek gali me `n` bijli ke meters ek row me hain, aur meter `i` par reading `r[i]` hai. Shuru me har meter connected hai. Inspector ke paas ek fixed number `k` hai.

Tumhe `q` events kram se milte hain:
- `1 i 0`: meter `i` switch hota hai: connected meter cut ho jaata hai, aur cut meter phir connect ho jaata hai. Uski reading bani rehti hai.
- `2 i x`: meter `i` ki reading `x` ho jaati hai. Wo pehle jaisa connected ya cut rehta hai.
- `3 l r`: inspector meter `l` se meter `r` tak chalta hai aur **sirf connected meters** ginta hai, har walk par ginti phir 1 se shuru hoti hai. Wo gine hue `k`-th, `2k`-th, `3k`-th meter ka audit karta hai, aur aise hi aage.

**Har type 3 event ke liye, audit hue meters ki total reading print karo.** Agar wo `k` se kam connected meters ginta hai, to total `0` hai.

Function `inspectionTotals(k, reading, events)` likho (Python aur C me: `inspection_totals`) jo ye totals kram se lautaye.
