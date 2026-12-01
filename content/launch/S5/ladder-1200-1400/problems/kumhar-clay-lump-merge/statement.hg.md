Ramesh Khurja me ek kumhar hai. Diwali se pehle wo diyon ke liye mitti taiyaar karta hai. Uske lambe lakdi ke takhte par `n` mitti ke gole ek line me pade hain, left se right, aur gola `i` ka wajan `w[i]` gram hai.

Ramesh ko alag wajan ke gole agal-bagal pasand hain. To wo ek step dohraata hai:

- Do **padosi** gole dhoondho jinka wajan **barabar** ho. Agar aise kai pairs hain, to **sabse left** wala lo: wo pair jiska left gola takhte ke left sire ke sabse paas ho.
- Dono golon ko goondh kar **dugne** wajan ka **ek** gola banao. Naya gola line me usi jagah rehta hai.

Wo tab rukta hai jab koi do padosi gole barabar wajan ke na hon.

Udaharan ke liye, line `2 2 4 3 3 6 1` pehle `4 4 3 3 6 1` banti hai, phir `8 3 3 6 1`, phir `8 6 6 1`, aur phir `8 12 1`. Ab koi do padosi barabar nahi, to wo ruk jaata hai.

Sabse-left wala niyam maayne rakhta hai: `3 3 3` `6 3` banta hai, `3 6` nahi.

**Print karo ki kitne gole bache, aur unke wajan left se right.**

Function `kneadAll(w)` likho, jo aakhri line lautata hai. Python aur C me naam `knead_all` hai. Gole goondhne par wajan badhte hain: goondha hua gola `2^31` gram paar kar sakta hai.
