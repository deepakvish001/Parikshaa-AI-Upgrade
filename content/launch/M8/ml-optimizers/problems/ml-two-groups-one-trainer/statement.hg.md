Kai weight arrays train karo, har ek par pehle match hone wale rule ki settings lagakar.

Rule `(kind, value, rate, decay, beta)` hai. Array se wo tab match karta hai jab:

- `kind` `"dim"` ho: array ke theek `value` axes hon (`int`). Shape `(5, 1)` ke 2 axes hain.
- `kind` `"start"` ho: array ka naam `value` text se shuru ho.
- `kind` `"end"` ho: naam `value` text par khatam ho.

Rules upar se try hote hain; **pehla** match array ko uska group deta hai, rule ka index 0 se. Jise koi rule match na kare wo **frozen** hai: group `-1`, weights kabhi nahi badalte.

Step $s$ ka factor $f_s$ saare groups ka common hai. Weights $w$, gradient $g$ aur memory $m$ (shuru mein zeros) ke liye:

$$m \leftarrow \text{beta} \cdot m + g$$

$$w \leftarrow w - \text{rate} \cdot f_s \cdot (m + \text{decay} \cdot w)$$

Right wala $w$ step se pehle ka weight hai. Decay $m$ mein kabhi nahi jaata.

**`train_in_groups(params, grads, rules, factors)` likho.** `params` `(name, array)` ki list hai, `grads[s][i]` step `s` par array `i` ka gradient hai, usi shape ka, aur `factors` 1-D array hai, har step ka ek number. `params` ke order mein do lists return karo: group numbers aur final arrays. Inputs ko mat badalna.
