Ek model mein weights ke kai arrays hote hain, aur sabko ek jaisa train nahi karna chahiye. Bias arrays ko aksar chhota nahi kiya jaata, aur nayi aakhri layer aksar tez seekhti hai. Isliye trainer **rules** ki ek list padhta hai aur har array ko uski apni settings deta hai.

Ek rule `(kind, value, rate, decay, beta)` hai. Wo array se tab match karta hai jab:

- `kind` `"dim"` ho: array mein theek `value` axes hon (ek `int`). Shape `(5, 1)` mein 2 axes hain.
- `kind` `"start"` ho: array ka naam text `value` se shuru ho.
- `kind` `"end"` ho: array ka naam text `value` par khatam ho.

Rules upar se aazmaye jaate hain, aur jo **pehla** match kare wahi array ka group deta hai: us rule ka index, 0 se. Jis array se koi rule match na kare wo **frozen** hai: uska group `-1` hai aur uske weights kabhi nahi badalte.

Step $s$ ka ek factor $f_s$ hai jo sab groups ke liye ek hi hai. Jis array ke weights $w$, gradient $g$ aur memory $m$ (shuru mein zeros) hain, uske liye ek step isi kram mein ye karta hai:

$$m \leftarrow \text{beta} \cdot m + g$$

$$w \leftarrow w - \text{rate} \cdot f_s \cdot (m + \text{decay} \cdot w)$$

Daayein taraf ka $w$ is step se pehle ka weight hai. Decay kabhi $m$ mein nahi jaata.

**`train_in_groups(params, grads, rules, factors)` likho.** `params` `(name, array)` ki list hai, `grads[s][i]` step `s` par array `i` ka gradient hai, usi shape ka, aur `factors` 1-D array hai jisme har step ka ek number hai. `params` ke kram mein do lists return karo: group numbers aur aakhri arrays. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
