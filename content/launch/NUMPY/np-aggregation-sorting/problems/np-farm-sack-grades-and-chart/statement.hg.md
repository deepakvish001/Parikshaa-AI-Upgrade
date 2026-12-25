Ek farm pyaaz ki har bori kilogram mein tolta hai. Trader ke paas `m` badhte hue limits hain. Bori ka **grade** un limits ki ginti hai jo uske weight se **chhoti ya barabar** hain, to grades `0` se `m` tak hain.

Kisaan ko `b` bars wala chart bhi chahiye, har bar ki width `w`. Bar `j` (`0` se) `j * w` se `(j + 1) * w` se pehle tak ke weights ginta hai. Sirf **aakhri bar apna upar wala sira** `b * w` bhi leta hai. Usse bhaari boriyan chart mein nahi aati.

**`sack_report(weights, limits, w, b)` likho.** `weights` aur `limits` integer arrays hain. Teen integer arrays return karo: har grade mein boriyon ki ginti (`m + 1` values), har grade ka total kilogram (`m + 1` values) aur har bar ki height (`b` values).
