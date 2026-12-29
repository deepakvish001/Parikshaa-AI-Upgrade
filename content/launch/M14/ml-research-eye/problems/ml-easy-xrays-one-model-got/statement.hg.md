Do models ne alag-alag X-rays padhe, aur kuch groups mushkil hain. Unke beech raw gap aur fair gap nikaalo.

**`fair_gap(model, cond, right)` likho.** `model`: A ke liye 0, B ke liye 1. `cond`: integer `(n, c)` conditions (machine, body part, ...). `right`: 0 ya 1. **Saari** `c` conditions mein same values wale X-rays ek **group** hain. Model kisi ne random nahi chuna.

Group $g$ mein $n_g$ X-rays ki ginti, $a_g$, $b_g$ A aur B ke sahi padhne ka share; jisne wahan kuch nahi padha uska share **unknown**.

**Paanch numbers return karo:**

1. `raw`: A ke saare X-rays ka right share minus B ka.
2. `shared`: `n` X-rays ka wo share jo aise groups mein hain jahan **dono** ne kuch padha (groups $S$).
3. `fair`: gap jab dono $S$ ke saare X-rays ka mix dekhein; $S$ khaali ho to 0:

$$\text{fair} = \frac{\sum_{g \in S} n_g (a_g - b_g)}{\sum_{g \in S} n_g}$$

4. `low` aur 5. `high`: gap ki sabse chhoti aur sabse badi value jab dono **saare** `n` X-rays ka mix dekhein; pata shares waise hi, unknown 0 se 1 kuch bhi.

Dono models ne kam se kam ek X-ray padha. Inputs ko mat badalna.
