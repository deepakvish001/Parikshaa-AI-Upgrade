Har model ki accuracy pata hai, par unki galtiyan kaise judi hain ye nahi. Panel ke sahi hone ka best aur worst mumkin chance nikaalo.

**`vote_range(p, k)` likho.** `p` length `n` ka 1-D float array hai: model `i` chance `p[i]` se sahi. `k` 1 se `n` tak `int`. Panel tab **sahi** hai jab `n` mein se **kam se kam `k`** models sahi hon:

$$V = \text{chance that at least } k \text{ of the } n \text{ models are right}$$

**Do numbers return karo, `low` aur `high`**: sahi aur galat ke **saare** joint patterns mein, jahan har model `i` theek `p[i]` chance se sahi ho, $V$ ki sabse chhoti aur sabse badi value. Dono values kisi pattern se sach mein mil-ni chahiye; aisi had jise koi pattern nahi chhoota jawab nahi. Models independent nahi hain jab tak koi pattern aisa na banaaye. `p` ko mat badalna.
