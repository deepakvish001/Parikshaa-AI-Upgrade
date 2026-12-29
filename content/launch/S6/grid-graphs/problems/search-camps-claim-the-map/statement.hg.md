**Har camp ke liye batao ki aakhir me uski party ke kitne squares hain.**

- Map `n` rows aur `m` columns ka grid hai: `.` zameen aur `#` chattaan. Alag zameen squares par `k` camps hain, diye gaye order me `1` se `k` numbered.
- Camp `i` ki party minute `t` par nikalti hai aur usi minute apna camp square claim karti hai. Uske baad har minute apne saare squares se side se jude zameen squares me failti hai.
- Square us party ka hota hai jo wahan **pehle** pahunche, aur phir nahi badalta. Ek hi minute me **chhota camp number** jeetta hai.
- Apni party ke nikalne se pehle camp ka square doosri party le le, to us party ko kuch nahi milta aur wo shuru hi nahi hoti.

`claimedSquares(map, camps)` likho (Python aur C me: `claimed_squares`) jo `k` counts lautaye.
