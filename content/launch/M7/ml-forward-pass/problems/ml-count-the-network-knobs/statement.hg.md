Dense network ka size nikaalo: parameters, storage aur ek batch ka kaam.

`sizes` mein `L + 1` numbers $d_0, d_1, \ldots, d_L$ hain: `L` mein layer $k$ $d_{k-1}$ numbers leti aur $d_k$ deti hai. Uske weights ka shape $(d_{k-1}, d_k)$ aur bias, **agar ho**, $(d_k,)$. $(n, d_{k-1})$ shape ke batch `X` par layer `X @ W + b` nikaalti hai.

**`count_knobs(sizes, has_bias, bits, n)` likho.** `has_bias` `L` values (1 ya 0) ki list hai. **Chaar cheezein return karo:**

1. har layer ke parameters ki list;
2. parameters ka total;
3. unhe store karne ke **bytes**: har ek `bits` bits leta hai, 8 bits ek byte, bina gap ek ke baad ek, sirf aakhir mein **upar** round;
4. `n` rows ke batch ke **multiply-adds**: weight guna input ko jod mein daalna ek gina jaata hai; bias jodna nahi.

Chaaron exact poore numbers hone chahiye.
