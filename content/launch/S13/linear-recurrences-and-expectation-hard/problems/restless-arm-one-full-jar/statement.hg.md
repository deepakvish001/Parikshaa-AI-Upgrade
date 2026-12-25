Ek bead lab me `m` jars hain. Jar `j` me `b[j]` beads hain, aur saare jars me milakar `n` beads hain. Beads chhaantne wali arm kharab hai: wo kabhi rukti nahi aur chhaantti bhi nahi. Har second wo ek move karti hai:

- wo `n` beads me se ek uthati hai, har bead ki probability barabar, `1/n`, aur
- wo is bead ko ek jar me daal deti hai. Chaude jars me bead zyada girti hai: jar `j` ki probability `w[j] / (w[1] + ... + w[m])` hai, pehle jo bhi hua ho. Ye wahi jar bhi ho sakta hai jisse bead uthayi thi.

Jaise hi **saari `n` beads ek hi jar me** hoti hain, arm band kar di jaati hai. Kaun sa jar hai, isse fark nahi padta.

**Arm band hone tak moves ki expected ginti batao, modulo `998244353`.** Expected value lowest terms me ek fraction `X/Y` hai; `X · Y^(-1) mod 998244353` print karo, jahan `Y^(-1)`, `Y` ka inverse hai modulo `998244353`. Saare tests me ye inverse hota hai.

Function `expectedMoves(width, beads)` likho (Python aur C me: `expected_moves`) jo ye number lautaye.
