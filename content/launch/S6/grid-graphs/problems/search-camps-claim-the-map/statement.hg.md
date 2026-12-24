Treasure hunt ka map `n` rows aur `m` columns ka grid hai: `.` zameen hai aur `#` chattaan. Alag alag zameen wale squares par `k` camps hain, jinke number diye gaye kram me `1` se `k` tak hain.

Camp `i` ki party minute `t` par nikalti hai. Us minute wo apna camp square claim karti hai. Uske baad har minute wo apne saare squares se un zameen squares me failti hai jinki side judi ho.

Square us party ka hota hai jo wahan **pehle** pahunche, aur phir kabhi nahi badalta. Do parties ek hi minute me pahunchein to **chhota camp number** jeetta hai. Kisi camp ka square uski party ke nikalne se pehle doosri party le sakti hai. Tab us party ko kuch nahi milta aur wo shuru hi nahi hoti.

**Har camp ke liye batao ki aakhir me uski party ke kitne squares hain.**

Function `claimedSquares(map, camps)` likho (Python aur C me: `claimed_squares`) jo `k` counts lautaye.
