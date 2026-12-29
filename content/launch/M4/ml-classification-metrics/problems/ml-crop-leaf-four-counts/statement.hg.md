0/1 arrays ke liye truth aur guess ke chaar dabbe gino.

`1` matlab beemar, `0` swasth. Har patte ka ek sach aur ek guess:

| | guess 0 | guess 1 |
|---|---|---|
| **truth 0** | swasth, aur app ne yahi kaha | swasth, par app ne beemar kaha |
| **truth 1** | beemar, par app ne swasth kaha | beemar, aur app ne yahi kaha |

Ye **confusion matrix** hai.

**`leaf_table(truth, guess)` likho.** Dono 0 aur 1 ke same lambai ke 1-D NumPy arrays.

**2 by 2 poore numbers ki table return karo:** row truth, column guess; khaali dabba 0.

Teen tools:

- `a == 1` har value ka `True` ya `False` deta hai (mask).
- `p & q` masks jodta hai. Har comparison bracket me: `(a == 1) & (b == 0)`.
- `mask.sum()` `True` values ginta hai.

Aas paas ka program cases padhta hai aur tables print karta hai.
