Tumhare phone me jagah khatam ho gayi hai. Update install karne ke liye tumhe **kam se kam `S` MB** khali karni hai. Phone me `n` apps hain.

Har app ke liye **theek ek** kaam chunna hai:

- **keep**: 0 MB khali, kuch nahi khoya,
- **cache clear**: `c[i]` MB khali aur `u[i]` comfort points ka nuksaan,
- **delete**: `s[i]` MB khali aur `v[i]` comfort points ka nuksaan. Delete karne par cache bhi hat jaata hai, to kul `s[i]` hi khali hota hai, `c[i] + s[i]` nahi.

**Kam se kam `S` MB khali karne ke liye sabse kam comfort points ka nuksaan batao.** Agar sab delete karke bhi poora na ho, to jawab `-1` hai.

Function `leastLoss(S, c, u, s, v)` likho (Python aur C me: `least_loss`) jo ye lautaye.
