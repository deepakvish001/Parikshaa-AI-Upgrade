Ek design lab ki machine ek ek karke beads dhaage me daalti hai. `m` colours hain, number `1` se `m`, aur do dabbe hain, `A` aur `B`. Dabbe itne bade hain ki unme colours ka mix kabhi nahi badalta.

Machine dabbe baari baari se leti hai: bead number 1 dabbe `A` se, bead 2 dabbe `B` se, bead 3 dabbe `A` se, aur aage bhi aise hi. Dabbe `A` ki bead ka colour `c` hone ki probability `a[c] / (a[1] + ... + a[m])` hai. Dabbe `B` ki bead ka colour `c` hone ki probability `b[c] / (b[1] + ... + b[m])` hai. Saari beads independent hain.

Machine tab rukti hai jab aakhri `n` beads, jis kram me wo daali gayi, theek chaaha hua pattern `p[1], ..., p[n]` hon. Pattern kisi bhi dabbe ki bead se shuru ho sakta hai.

**Machine ke rukne par dhaage me beads ki expected ginti batao, modulo `998244353`.** Expected value lowest terms me ek fraction `X/Y` hai; `X · Y^(-1) mod 998244353` print karo, jahan `Y^(-1)`, `Y` ka inverse hai modulo `998244353`. Saare tests me ye inverse hota hai.

Function `expectedBeads(pattern, boxA, boxB)` likho (Python aur C me: `expected_beads`) jo ye number lautaye.
