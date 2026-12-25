Ek bus company ke `n` stops ek tree ki tarah hain. Stop `1` depot hai. Baaki har stop `i` tak ek pehle wale stop `p` (`p < i`) se pahuncha jaata hai. Kisi stop ki **branch** wo stop aur us se hokar pahunchne wale saare stops hain.

Stop `i` par roz `r_i` riders hote hain. Company ke paas `k` extra buses hain aur wo har stop ke liye **uski branch ke k-we sabse bheed wale stop** ke riders jaanna chahti hai. Barabar rider counts ek ek karke gine jaate hain: list `9, 9, 4` me 2nd value `9` hai.

**Har stop ke liye wo number print karo, ya `-1` agar uski branch me `k` se kam stops hain.**

Function `kthCrowded(n, k, parent, r)` likho (Python aur C me: `kth_crowded`) jo stops `1..n` ke jawab lautaye.
