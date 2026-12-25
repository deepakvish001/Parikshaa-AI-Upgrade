State Archive me boxes ki ek lambi line hai, number `1` se `n`. Boxes ke register ke **editions** hote hain. Edition `0` me har box khaali hai.

Phir clerks `q` orders dete hain. Order number `i` (1 se) ek **purana ya sabse naya** edition `v` leta hai, `0 ≤ v < i`, uski copy banata hai, ek badlav karta hai, aur natije ko edition `i` ke naam se save karta hai. Edition `v` khud kabhi nahi badalta.

- `t = 1`: ek file us khaali box me rakho jiska **number kam se kam `p` ho aur sabse chhota ho**. Agar aisa box nahi hai, to kuch nahi badalta.
- `t = 2`: box `p` ko khaali karo. Agar wo pehle se khaali hai, to kuch nahi badalta.

**Har `t = 1` order ke liye batao file kis box me gayi, ya `-1`.** Kuch na badle tab bhi edition `i` banta hai.

Function `freeBoxes(n, q, t, v, p)` likho (Python aur C me: `free_boxes`) jo ye jawab kram se lautaye.
