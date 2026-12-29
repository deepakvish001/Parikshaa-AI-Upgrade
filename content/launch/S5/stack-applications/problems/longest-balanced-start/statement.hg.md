String me chaar tarah ke brackets hain: `()`, `[]`, `{}` aur `<>`. Wo **balanced** hai jab har opener baad me usi kind ke closer se band ho aur pairs cross na karein: `<[]>()` balanced hai, `([)]` nahi. Khaali string balanced hai. **Prefix** matlab shuru ke kuch characters, ya poori string.

**`t` strings me se har ek ke sabse lambe balanced prefix ki lambai print karo** (sirf khaali ho to `0`).

Ek string ke liye `longestBalancedPrefix(s)` function likho (Python aur C me: `longest_balanced_prefix`).

Jaise `([]){<}>` me lambai 4 wala prefix `([])` balanced hai; lambe nahi, kyunki `{<}` galat kind band karta hai.
