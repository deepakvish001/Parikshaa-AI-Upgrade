Ek chemist taar par kaanch ke beads pirota hai. Beads hardness ke `m` levels me aate hain, level `1` (sabse naram) se level `m` (sabse sakht) tak. Level `i` ke `c_i` alag shades hain. Har level aur shade ke beads bahut saare hain.

Strand `n` beads ki ek line hai, left se right padhi jaati hai. Taar toot jaata hai agar strand me kahin `k` beads ek saath aise hon jinke levels har kadam par chadhte hain, yaani inme se har bead apne se theek pehle wale bead se **strictly oonche** level ka ho. Ek hi level ke do beads kabhi chadhai nahi banate, chahe unke shades alag hon.

**Theek `n` beads wale wo strands gino jo nahi tootte, modulo `998244353`.** Do strands alag hain agar kisi jagah par bead ka level ya shade alag ho. Strand ka left sira tay hai, to use ulta mat karo.

Function `countStrands(n, k, shades)` likho (Python aur C me: `count_strands`) jo ye ginti lautaye.
