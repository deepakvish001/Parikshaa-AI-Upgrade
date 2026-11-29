**Udaharan 5: pyramid.** Har row i ke liye pehla andar wala loop n − i spaces chhaapta hai, doosra 2i − 1 stars, aur phir row khatam. n = 3 ke liye:

| i | spaces n − i | stars 2i − 1 | chhapi line |
|---|---|---|---|
| 1 | 2 | 1 | `  *` |
| 2 | 1 | 3 | ` ***` |
| 3 | 0 | 5 | `*****` |

Row 3 me space loop 0 baar chalta hai: `s <= 0` shuru se hi jhooth hai. Ye theek hai, aur isi wajah se formula ko kisi khaas case ki zaroorat nahi.

Ek aur cheez gino: har row me n − i + 2i − 1 = n + i − 1 characters hain, isliye wo n + i − 1 chaudi hai. Saari rows ek jitni chaudi **nahi** hain. Pyramid beech me sirf isliye dikhta hai kyunki spaces chhoti rows ko daayein dhakel dete hain.
