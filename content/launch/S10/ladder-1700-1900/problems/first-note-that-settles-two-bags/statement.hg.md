Ek sorting room me `n` bags aur do belts hain, left aur right. Kisi ko abhi pata nahi ki kaunsa bag kis belt par hai. Phir `m` notes ek ke baad ek aate hain. Note number `j` (`1` se ginti) kehta hai ki bags `u` aur `v` **same** belt par hain (`S`) ya **opposite** belts par (`O`).

Notes order me padhe jaate hain. Agar pehle ke notes se `u` aur `v` ka rishta tay ho chuka hai, to naya note **ignore** hota hai, chahe wo kuch aur kahe.

`q` sawaalon `x y` me se har ek ke liye: **wo pehla note number batao jiske baad pata chal jata hai ki bags `x` aur `y` same belt par hain ya nahi**, aur batao ki dono me se kya hai.

Function `firstKnown(n, notes, asks)` likho (Python aur C me: `first_known`). Har sawaal ke liye ye note number aur letter `S` ya `O` deta hai, ya `-1` agar kabhi pata nahi chalta. Jab `x = y` ho to jawab note `0` aur `S` hai.
