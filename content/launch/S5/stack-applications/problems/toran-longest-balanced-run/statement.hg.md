Toran beads `(` `)` `[` `]` `{` `}` ki string `s` hai. Padosi beads ka hissa **balanced** hai jab har opening bead baad me usi kind se band ho aur pairs cross na karein: `([]{})` aur `()[]` balanced hain; `(]`, `([)]`, `(()` nahi.

**`t` torans me se har ek ke liye sabse lambe balanced hisse ki lambai aur uska start print karo** (beads 1 se numbered). Barabari me sabse left wala. Koi balanced hissa na ho to `0 0`.

`longestBalanced(s)` function likho (Python aur C me: `longest_balanced`) jo dono lautaaye. Toran me 200000 beads ho sakte hain, isliye har hissa ya har start check karna bahut slow hai: stack ke saath ek pass use karo.
