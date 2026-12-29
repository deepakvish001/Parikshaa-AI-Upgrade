Tumhe `n` towns ka distance chart milta hai, ek square grid jisme `g[i][j]` town `i` se town `j` ki distance km me hai. Road dono taraf same lambi hoti hai, to sahi chart **apne transpose ke barabar** hota hai.

**Kya chart dono taraf ek jaisa hai?** Agar har `i` aur `j` ke liye `g[i][j] == g[j][i]` ho to `YES` print karo, aur agar ek bhi pair alag ho to `NO`.

Function `isSymmetric(g)` likho. Ye square grid `g` leta hai aur true ya false lautata hai. Iske aas-paas ka program input padhta hai aur `YES` ya `NO` print karta hai.

Diagonal ke numbers, `g[i][i]`, sirf apne aap se milte hain, isliye wo jawab ko kabhi `NO` nahi banate. Sirf 1 town wala chart hamesha `YES` hai.
