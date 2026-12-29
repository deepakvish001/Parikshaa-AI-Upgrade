Kam leaves wala regression tree do styles mein ugao, aur batao kaunse leaves khule.

Tree ki **error** saari rows par $(y_i - \text{mean of its leaf})^2$ ka jod hai. Leaf kholne ka matlab use best cut par do mein kaatna; **gain** error kitni giri.

`best_cut(X, y, rows, low)` diya hai. Ye integer array `rows` wali rows ke liye `(gain, feature, threshold)` deta hai; dono naye leaves ko kam se kam `low` rows. Kisi cut ka gain `1e-9` se upar na ho to `(0.0, -1, 0.0)`.

Tree ek leaf, node `0`, se shuru hota hai jisme saari rows hain. Khula leaf do naye nodes banata hai agle do khaali numbers ke saath, pehle left (`X[i, feature] <= threshold`), phir right.

- `"richest"`: poore tree mein **sabse bade gain** wala leaf hamesha kholo. Sabse bade se `1e-9` se kam farak wale gains barabar: sabse chhota node number kholo.
- `"level"`: leaves ko upar se **level by level** kholo, level ke andar left se right.

Bina cut wala leaf kabhi nahi khulta. Ugna tab khatam jab tree mein `budget` leaves hon, level ke beech mein bhi, ya koi leaf na khul sake.

**`grow(X, y, budget, low, style)` likho.** `X` ka shape `(n, d)` hai. **`(opened, place)` return karo**: khule node numbers ki list kram mein, aur har row ke final leaf ka number wala integer array. Inputs mat badalna.
