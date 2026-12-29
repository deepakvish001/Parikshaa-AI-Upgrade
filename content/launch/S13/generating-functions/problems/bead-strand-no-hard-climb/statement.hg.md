**`n` beads wale wo strands gino jinme `k` paas-paas beads ke level lagaataar strictly badhte nahi, modulo `998244353`.** Hardness ke `m` levels hain, `1` (sabse naram) se `m` (sabse sakht). Level `i` ke `c_i` shades hain, aur har ek ke bahut beads hain.

Strand left se right padhi jaati hai. Wo toot jaati hai agar kahin `k` paas-paas beads me har bead theek pehle wale se **strictly oonche** level ka ho. Ek level ke do beads kabhi chadhai nahi banate, shades alag hon tab bhi.

Do strands alag hain agar kisi jagah level ya shade alag ho. Left sira tay hai, strand ko ulta mat karo.

`countStrands(n, k, shades)` likho (Python aur C me: `count_strands`) jo ye ginti lautaye.
