Seed wale generator se `0` se `n − 1` me se `k` numbers nikaalo aur alag alag wale gino.

- `put_back` `True` hai: nikla number dabbe me wapas jaata hai, to dobara aa sakta hai.
- `put_back` `False` hai: nikla number bahar rehta hai, to har ek zyada se zyada ek baar.

**seed** ek poora number hai jo random result fix karta hai, aur `replace` batata hai ki number wapas jaate hain ya nahi:

`np.random.default_rng(seed).choice(n, size=k, replace=put_back)`

**`draw_slips(n, k, put_back, seed)` likho.** **Do cheezein return karo:**

1. `picks`: `k` nikle numbers, jis order me aaye. Upar wala call bilkul waise hi use karo.
2. `different`: unme kitne **alag** numbers hain.

Number bahar rehte hon aur `k` `n` se bada ho to draw namumkin hai: **khaali** array aur `0` return karo.

Aas paas ka program cases padhta hai aur results print karta hai.
