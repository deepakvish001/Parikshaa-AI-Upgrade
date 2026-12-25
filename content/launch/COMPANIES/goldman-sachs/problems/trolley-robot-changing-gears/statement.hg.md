Mess ke store me ek trolley robot chalta hai. Floor `R` rows aur `C` columns ka grid hai. `#` shelf hai, `.` khaali floor hai, `S` par robot shuru karta hai aur `T` charging dock hai.

Robot ke paas `K` **gears** ki ek repeat hone wali list hai. Move number 1 gear `g1` use karta hai, move 2 `g2`, aur aise hi aage; `gK` ke baad phir `g1` se shuru hota hai. Ek move me robot chaar direction (up, down, left, right) me se ek chunta hai aur seedhi line me current gear jitne **theek utne** cells roll karta hai.

Move tabhi allowed hai jab wo jin cells se guzarta hai, aakhri wale samet, **sab** grid ke andar hon aur shelf na hon. Robot na ruk sakta hai, na koi move skip kar sakta hai. Dock par pahunchna tabhi maana jayega jab koi move `T` par **khatam** ho; `T` ke upar se guzarna count nahi hota, par allowed hai.

**Dock tak pahunchne ke sabse kam moves batao, ya `-1` agar kabhi nahi pahunch sakte.**

Function `fewestMoves(grid, gears)` likho (Python aur C me: `fewest_moves`).
