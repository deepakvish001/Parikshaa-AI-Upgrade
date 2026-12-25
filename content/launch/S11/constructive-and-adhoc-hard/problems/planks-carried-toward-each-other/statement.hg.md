Ek timber yard me seedhi line me `n` bays hain, `1` se `n` tak. Bay `i` me `c_i` takhte hain. Maalik chahta hai ki usme `e_i` takhte hon.

Do mazdoor hamesha saath kaam karte hain. Ek **move** me wo bay `i` se ek takhta aur bay `j` se ek takhta chunte hain, jahan `i < j`. Ek pehla takhta bay `i+1` me le jata hai, aur doosra doosra takhta bay `j−1` me. Takhte hilane ka aur koi tareeka nahi.

**Kam se kam moves me theek chahi hui ginti banao, ya batao ki ye nahi ho sakta.**

Moves ko group me likh sakte ho: line `p q h` ka matlab hai lagataar `h` moves, jo bay `p` ke ek takhte aur bay `q` ke ek takhte se shuru hote hain aur inhi do takhton ko `h` bays ek doosre ki taraf le jate hain. Har ek move ko `i < j` maanna hoga. Zyada se zyada `200000` lines do. Koi bhi sabse achha plan chalega.

Function `carryPlanks(c, e)` likho (Python aur C me: `carry_planks`) jo moves ki ginti aur lines ki list lautaye, ya na ho sake to kuch nahi (Python me `None`, C me `-1`). C me lines `from_left`, `from_right`, `steps` me aur unki ginti `lines` me likho, aur moves ki ginti lautao.
