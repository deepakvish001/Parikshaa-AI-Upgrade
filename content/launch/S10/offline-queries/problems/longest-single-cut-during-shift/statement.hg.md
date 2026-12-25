Ek workshop ko `n` power cuts pata hain. Cut `i` minute `s_i` se minute `e_i` tak chalta hai, yaani uski length `e_i - s_i` hai. Cuts ek doosre ko overlap kar sakte hain.

Ek worker ki shift minute `l` se minute `r` tak hai. Cut shift ko sirf utne minute **nuksaan** karta hai jitne dono me common hain: `min(e_i, r) - max(s_i, l)`, jab ye positive ho.

**Har shift ke liye batao ki koi ek akela cut usse sabse zyada kitne minute share karta hai.** Agar koi cut shift se koi time share nahi karta, to jawab `0` hai. Alag cuts ko aapas me mat jodo.

Function `worstCuts(starts, ends, ls, rs)` likho (Python aur C me: `worst_cuts`) jo har shift ka ek number lautaye.
