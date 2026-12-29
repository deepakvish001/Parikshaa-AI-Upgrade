Har shift ke liye nikaalo ki koi ek power cut usse zyada se zyada kitne minute share karta hai.

`n` cuts hain. Cut `i` minute `s_i` se minute `e_i` tak chalta hai, to uski length `e_i - s_i` hai. Cuts aapas me overlap kar sakte hain.

Shift minute `l` se minute `r` tak hai. Cut usse `min(e_i, r) - max(s_i, l)` minute share karta hai, jab ye positive ho.

**Kisi ek cut ke sabse zyada shared minute lautao**, ya `0` agar koi cut time share na kare. Alag cuts ko jodo mat.

Function `worstCuts(starts, ends, ls, rs)` likho (Python aur C me: `worst_cuts`) jo har shift ka ek number lautaye.
