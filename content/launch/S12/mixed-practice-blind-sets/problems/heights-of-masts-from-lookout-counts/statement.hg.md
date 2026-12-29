**Har mast ko ek height do, ek positive integer, taaki har report sahi ho aur sabse ooncha mast jitna ho sake utna neeche ho.** Agar koi heights match na karein, to wo batao.

- `n` boats ek line me hain, left se right `1` se `n` tak. Har boat par ek mast hai aur uske upar ek lookout jo sirf **right** taraf dekhta hai.
- Boat `i` ka lookout boat `j` (`j > i`) ka mast dekh sakta hai agar **beech ke saare mast, mast `j` se neeche hon**. Isliye agla mast hamesha dikhta hai.
- Lookout ke apne mast ki height se koi farq nahi padta.
- Lookout `i` batata hai `v[i]`, yaani use kitne mast dikhte hain.

Function `mastHeights(n, v)` likho (Python aur C me: `mast_heights`). Ye `n` heights lautata hai, ya namumkin ho to khaali list.
