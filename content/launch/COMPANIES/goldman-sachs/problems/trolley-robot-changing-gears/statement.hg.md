Ek robot `R` rows aur `C` columns ke grid par chalta hai: `#` shelf hai, `.` khaali floor, `S` start aur `T` dock. **Dock tak pahunchne ke sabse kam moves batao, ya `-1` agar kabhi nahi pahunch sakte.**

- Robot ke paas `K` **gears** ki repeat hone wali list hai. Move 1 `g1` use karta hai, move 2 `g2`, aur aage; `gK` ke baad phir `g1`.
- Ek move me wo up, down, left ya right chunta hai aur seedhi line me current gear jitne **theek utne** cells roll karta hai.
- Move tabhi allowed hai jab wo jin cells se guzarta hai, aakhri wale samet, **sab** grid ke andar hon aur shelf na hon.
- Robot na ruk sakta hai, na move skip kar sakta hai.
- Dock par pahunchna tabhi hai jab koi move `T` par **khatam** ho; `T` ke upar se guzarna allowed hai par count nahi.

Function `fewestMoves(grid, gears)` likho (Python aur C me: `fewest_moves`).
