Tree ke do districts ke har pair ke liye unke beech ki ropeways gino.

- `n` villages ka tree hai, village `1` upar; har doosre village `v` se road `parent[v]` tak.
- Village `x` ke **neeche** hai agar usse upar jaate hue `x` aata ho; `x` khud bhi.
- `m` ropeways bhi hain, har ek do villages jodti hai. Ek hi do ke beech kai ho sakti hain.

Query me `x` aur `y` (`x ≠ y`) hain. `x` ka district `x` ke neeche ke saare villages, `y` ka bhi waise. Agar ek doosre ke neeche ho, to **bahar wala district upper wale ke neeche ke wo saare villages hain jo lower wale ke neeche nahi**.

**Har pair `x y` ke liye wo ropeways gino jinka ek sira `x` ke district me aur doosra `y` ke district me ho.**

Function `districtRopeways(n, parent, ropeways, queries)` likho (Python aur C me: `district_ropeways`) jo har query ki ek ginti lautaye.
