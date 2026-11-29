Sunil Nashik ke bus depot me kaam karta hai. Deewar par `n` towns ka ek **distance chart** laga hai. Chart ki row `i` aur column `j` me `g[i][j]` hai: town `i` se town `j` tak ki doori km me.

Sadak dono taraf utni hi lambi hoti hai. To sahi chart me har pair ke liye `g[i][j] == g[j][i]` hota hai. Grid ki bhasha me, chart ko **apne transpose ke barabar** hona chahiye. Pichhle hafte ek naye clerk ne chart haath se copy kiya, aur Sunil copy ko jaanchna chahta hai.

**Kya chart dono taraf ek jaisa hai?** Agar har `i` aur `j` ke liye `g[i][j] == g[j][i]` ho to `YES` print karo, aur agar ek bhi pair alag ho to `NO`.

Function `isSymmetric(g)` likho. Ye square grid `g` leta hai aur true ya false lautata hai. Iske aas-paas ka program input padhta hai aur `YES` ya `NO` print karta hai.

Diagonal ke numbers, `g[i][i]`, sirf apne aap se milte hain, isliye wo jawab ko kabhi `NO` nahi banate. Sirf 1 town wala chart hamesha `YES` hai.
