Ek chemist `n` beads ki strand par probes lagata hai. Beads ke types lowercase letters ki string `s` hain. Site `i` wo jagah hai jo bead `i` se shuru hokar daayein jaati hai, aur uske probe ki length `a[i]` hai.

Do alag sites `i` aur `j` **bond** karti hain agar dono se strand kam se kam `a[i] + a[j]` beads tak same padhi jaaye. Yaani bead `i` se shuru hone wale `a[i] + a[j]` beads aur bead `j` se shuru hone wale `a[i] + a[j]` beads sab strand par hone chahiye, aur unke types usi kram me same hone chahiye. Dono stretches overlap kar sakte hain.

**Sites ke wo pairs `(i, j)` gino jinme `i < j` ho aur jo bond karte hain.**

Function `bondingPairs(s, a)` likho (Python aur C me: `bonding_pairs`) jo ye ginti lautaye.
