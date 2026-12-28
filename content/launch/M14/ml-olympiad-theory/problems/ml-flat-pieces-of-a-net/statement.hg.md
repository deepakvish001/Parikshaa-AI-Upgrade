Ek hidden layer wala net plane ka ek point $(x, y)$ padhta hai aur ek number deta hai:

$$f(x, y) = \sum_{j=1}^{n} c_j \cdot \max(0, \; u_j x + v_j y + b_j)$$

Saare weights whole numbers hain. Koi bhi 0 ho sakta hai, aur units ek doosre ke saath kaise baithe hain iska koi vaada nahi.

$f$ ka graph flat hisson se bana hai, jo modon par jude hain. Teen ginti use batati hain:

- **Bend line** ek seedhi line hai jo dono taraf bina ant ke jaati hai aur jiske kisi bhi point par $f$ ka gradient nahi hota.
- **Corner** wo point hai jo do ya zyada bend lines par hai.
- **Flat piece** plane ka ek juda hua open hissa hai, jitna bada ho sake, jiske har point par $f$ ka gradient ho. (Wahan gradient har jagah ek hi hota hai, isliye $f$ ek flat formula hai. Same formula wale do pieces jo kisi side par nahi chhoote, phir bhi do pieces hain.)

**`flat_pieces(w, b, c)` likho.** `w` shape `(n, 2)` ka int64 array hai jiski rows $(u_j, v_j)$ hain; `b` aur `c` length `n` ke int64 arrays hain. Teen whole numbers return karo: bend lines ki ginti, corners ki ginti aur flat pieces ki ginti. $f$ mein koi mod hi na ho to poora plane ek piece hai. Inputs ko mat badalna.

Ginti bilkul exact honi chahiye.
