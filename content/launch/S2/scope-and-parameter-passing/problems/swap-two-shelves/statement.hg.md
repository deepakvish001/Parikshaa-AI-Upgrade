Tumhe `n` shelves ke book counts milte hain, 1 se `n` tak numbered (shelf khaali bhi ho sakti hai), aur `q` orders. Har order me do shelf numbers `i` aur `j` hain: **shelf `i` ki saari books shelf `j` par, aur shelf `j` ki saari shelf `i` par** le jao, yaani dono counts **swap** ho jaate hain.

**Saare orders ke baad shelf 1 se shelf `n` tak har shelf ki books ki ginti print karo.**

Function `swapAt(a, i, j)` likho. Ise kitabon ki ginti ka array `a` aur do **box numbers** `i` aur `j` (0 se gine hue) milte hain, aur ye kuch return nahi karta. Ise **caller ka array badalna hai**: call ke baad box `i` me box `j` ki purani ginti ho aur box `j` me box `i` ki purani ginti. Baaki program input padhta hai, har order ke liye `swapAt(a, i - 1, j - 1)` bulata hai aur `a` ko ek line me, single spaces ke saath, print karta hai.

Ek order me ek hi shelf do baar ho sakti hai (`i = j`). Tab kuch nahi badalta, aur shelf ki kitabein wahin rehti hain.
