**`sack_report(weights, limits, w, b)` likho.** `weights` aur `limits` integer arrays hain; `limits` me `m` badhte hue limits hain. Teen integer arrays return karo: har grade me boriyon ki ginti (`m + 1` values), har grade ka total kilogram (`m + 1` values) aur har chart bar ki height (`b` values).

- Bori ka **grade** un limits ki ginti hai jo uske weight se **chhoti ya barabar** hain, to grades `0` se `m`.
- Chart me `w` width ke `b` bars hain. Bar `j` (`0` se) `j * w` se `(j + 1) * w` se pehle tak ke weights ginta hai.
- Sirf **aakhri bar apna upar wala sira** `b * w` bhi leta hai. Usse bhaari boriyan chart me nahi aati.
