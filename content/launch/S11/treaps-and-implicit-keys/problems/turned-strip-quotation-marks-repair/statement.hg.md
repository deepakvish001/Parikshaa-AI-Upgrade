Scroll `(` aur `)` marks ki ek row hai. Ye events process karo:

- `1 l r`: mark `l` se `r` wali patti palti jaati hai: marks ulte order me aate hain, aur har ek mirror hota hai, `(` `)` ban jaata hai aur `)` `(`.
- `2 l r p`: mark `l` se `r` kaat kar bache hue marks ke pehle `p` ke theek baad wapas rakho.
- `3 l r`: mark `l` se `r` me har `(` `)` ban jaata hai aur har `)` `(`. Order wahi rehta hai.
- `4 l r`: batao **kam se kam kitne marks badalne** honge (`(` se `)` ya ulta) taaki sirf `l` se `r` wala passage sahi paired ho jaaye, ya `-1` agar ho hi nahi sakta. Scroll nahi badalta.

Sahi paired matlab sahi brackets jaisa: har `(` baad me apne `)` se band ho.

**Kind `4` ke har event ka jawab do.** Function `pairingRepairs(a, ops)` likho (Python aur C me: `pairing_repairs`) jo jawab kram se lautaye.
