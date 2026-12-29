Uge hue tree ke liye wo prices $\alpha$ nikaalo jahan best pruned tree badalta hai, aur uske leaves ki ginti.

Node $v$ ka cost $R(v)$ hai: tree wahan khatam ho to squared error. Node ka cost uske do children ke cost ke jod se kam se kam barabar hai. Node par **pruning** uske neeche sab hata deta hai. Har leaf ki price $\alpha \ge 0$ ho to bill hai

$$B_\alpha = \sum_{v \in \text{leaves}} R(v) + \alpha \cdot (\text{number of leaves})$$

Sabse chhote bill wala pruned tree rakho; tie mein **sabse kam leaves** wala. $\alpha$ 0 se badhte hue ye tree kuch hi prices par badalta hai.

**`prune_by_price(left, right, cost, asked)` likho.** Node 0 root hai; leaf mein `left = right = -1`; baaki nodes kisi bhi kram mein numbered. `cost` mein poore numbers, `asked` mein prices. **Teen cheezein return karo:**

- `prices`: pehle `0`, phir 0 se upar ki har price jahan rakha tree badalta hai, badhte kram mein;
- `leaves`: har ek ke liye, **us** price par rakhe tree ke leaves;
- `answers`: `asked` ki har price par rakhe tree ke leaves.

Badlaav wali price par bills barabar hote hain, isliye chhota tree wahan pehle se rakha jaata hai. Ek hi price par kai branches ja sakti hain: wo ek entry hai. Inputs mat badalna.
