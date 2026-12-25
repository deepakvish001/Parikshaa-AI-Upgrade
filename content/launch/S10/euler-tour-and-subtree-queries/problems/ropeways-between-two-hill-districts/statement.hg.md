Ek pahaadi ilaake me `n` villages hain. Village `1` sabse upar hai, aur har doosre village `v` se ek sadak upar `parent[v]` tak jaati hai, to sadkein ek tree banati hain. Koi village `x` ke **neeche** hai agar usse upar jaate hue `x` aata hai; `x` khud bhi gina jaata hai.

`m` ropeways bhi hain, har ek do villages ko jodta hai. Unhi do villages ke beech kai ropeways ho sakte hain.

Council do districts ki tulna karti hai, jinke naam villages `x` aur `y` se hain (`x ≠ y`). Aam taur par `x` ka district `x` ke neeche ke saare villages hain, aur `y` ka bhi aise hi. Agar in do villages me se ek doosre ke neeche hai, to andar wala district khud apna kaam dekhta hai: **tab bahar wala district upar wale village ke neeche ke wo saare villages hain jo neeche wale ke neeche nahi hain**.

**Har jodi `x y` ke liye un ropeways ko gino jinka ek sira `x` ke district me aur doosra sira `y` ke district me hai.**

Function `districtRopeways(n, parent, ropeways, queries)` likho (Python aur C me: `district_ropeways`) jo har query ke liye ek ginti lautaye.
