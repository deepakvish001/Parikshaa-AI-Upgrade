Ek colony ke book club ke paas ek table hai. Har row ek reader hai, har column ek book, aur cell mein 1 se 5 tak stars hain. `0` ka matlab hai **abhi padhi nahi**; ye kharab rating nahi hai.

Club jaanna chahta hai ki kin do readers ki pasand sabse zyada milti hai, aur kabhi kabhi ye bhi ki kaunsi do books ek jaise logon ko pasand aati hain.

Do readers $a$ aur $b$ lo, aur $C$ un books ka set hai jinhe **dono** ne rate kiya hai. Unki similarity hai

$$s(a, b) = \frac{\sum_{j \in C} r_{aj} \, r_{bj}}{\sqrt{\sum_{j \in C} r_{aj}^2} \cdot \sqrt{\sum_{j \in C} r_{bj}^2}}$$

Yahan $r_{aj}$ wo stars hain jo reader $a$ ne book $j$ ko diye. Agar $C$ khaali hai, to similarity 0 hai. Do books ke liye yahi rule rows aur columns badal kar chalta hai: tab $C$ wo readers hain jinhone dono ko rate kiya.

**`closest_pair(ratings, axis)` likho.** `ratings` 2-D integer array hai. `axis = 0` par rows (readers) ko compare karo, `axis = 1` par columns (books) ko. Teen cheezein return karo: saari similarities ka square table `S`, aur sabse milte-julte pair ke do index `i < j`. `S` ka diagonal bhi isi rule se chalta hai: jis reader ki koi rating hai uske liye 1, jiski koi nahi uske liye 0.

Jin similarities ka farq `0.000000001` se kam ho, unhe barabar maano. Barabar pairs mein sabse chhota `i` chuno, phir sabse chhota `j`. `ratings` ko mat badalna.
