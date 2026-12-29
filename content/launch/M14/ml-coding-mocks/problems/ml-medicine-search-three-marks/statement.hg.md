Dawai ki search ko teen ranking metrics se score karo: recall at `k`, reciprocal rank aur NDCG at `k`.

**`search_marks(grades, shown, k)` likho.** `grades` whole-number array `(q, m)`, har search ki ek row: 0 bekaar, bada behtar. `shown` `(q, s)`: medicine numbers 0 se, row mein sab alag, best guess pehle. Medicine **useful** hai jab grade 0 se upar ho.

Ek search ke liye:

- **recall**: pehli `k` dikhayi mein useful medicines / saare `m` mein useful medicines.
- **first hit**: 1 / dikhayi list mein pehli useful medicine ki jagah (jagah 1 se; **poori** list gini jaati hai). Koi na dikhe to 0.
- **order mark**: $g_r$ jagah $r$ ka grade ho to

$$D = \sum_{r=1}^{k} \frac{2^{g_r} - 1}{\log_2(r + 1)}$$

 aur mark $D / D_{best}$ hai, jahan $D_{best}$ saare `m` medicines ke grades ko bade se chhote sort karke pehli `k` jagahon par wahi jod hai.

`k` se chhoti list mein jitni hain sab lo; `k`, `s` aur `m` se bada ho sakta hai. Jis search ke saare `m` mein koi useful medicine nahi, use **chhod do**.

**Mean recall, mean first hit, mean order mark aur gini searches ki ginti return karo.** Saari chhoot jaayein to `-1.0, -1.0, -1.0, 0` return karo. Inputs ko mat badalna.
