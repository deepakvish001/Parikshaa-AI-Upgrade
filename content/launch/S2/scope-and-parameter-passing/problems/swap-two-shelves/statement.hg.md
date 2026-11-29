Meena ma'am Pune ke ek school ki library sambhalti hain. Library me ek line me `n` shelves hain, 1 se `n` tak numbered. Har shelf par kuch kitabein hain, aur koi shelf khaali bhi ho sakti hai.

Kamra saaf rakhne ke liye wo ek-ek karke `q` order deti hain. Har order me do shelf numbers `i` aur `j` hote hain: **shelf `i` ki saari kitabein shelf `j` par rakho, aur shelf `j` ki saari kitabein shelf `i` par**. Matlab dono ginti aapas me **swap** ho jaati hain.

**Saare orders ke baad har shelf par kitabon ki ginti print karo, shelf 1 se shelf `n` tak.**

Function `swapAt(a, i, j)` likho. Ise kitabon ki ginti ka array `a` aur do **box numbers** `i` aur `j` (0 se gine hue) milte hain, aur ye kuch return nahi karta. Ise **caller ka array badalna hai**: call ke baad box `i` me box `j` ki purani ginti ho aur box `j` me box `i` ki purani ginti. Baaki program input padhta hai, har order ke liye `swapAt(a, i - 1, j - 1)` bulata hai aur `a` ko ek line me, single spaces ke saath, print karta hai.

Ek order me ek hi shelf do baar ho sakti hai (`i = j`). Tab kuch nahi badalta, aur shelf ki kitabein wahin rehti hain.
