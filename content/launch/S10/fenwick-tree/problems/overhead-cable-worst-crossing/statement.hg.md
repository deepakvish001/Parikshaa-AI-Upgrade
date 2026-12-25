Ek seedhi sadak par poles hain, left se right number kiye hue. Ek company ne `n` cables bichhaye hain. Cable `i` pole `a` se pole `b` tak jata hai jahan `a < b`, aur sadak ke upar loop me latakta hai.

Do cables **cross** karte hain jab ek cable ka theek ek sira doosre ke siron ke beech strictly andar ho, aur doosra sira strictly bahar. Yaani cables `(a, b)` aur `(c, d)` cross karte hain agar `a < c < b < d` ya `c < a < d < b`. Jo cables ek pole share karte hain, ya ek doosre ke andar hain, wo cross **nahi** karte.

Board **ek** cable hatayega: jo sabse zyada doosre cables ko cross karta hai. Kai barabar hon to sabse chhote number wala hatega.

**Us cable ka number, wo kitne cables ko cross karta hai, aur use hatane ke baad kitne crossing pairs bachte hain, print karo.**

Function `worstCable(n, cables)` likho (Python aur C me: `worst_cable`).
