Ek festival mein `n` food stalls hain. Har stall ka ek **price rule** hai, aur maalik use kabhi bhi badal sakta hai. Rule koi bhi object hai jisme method `amount(price, qty)` ho jo batata hai ki customer kitna dega. Rules ka koi common base class nahi hai.

**Ye likho.**

- `PlainRule()`: `price * qty` deta hai.
- `FreeRule(k)`: har `k`-va item free. Yaani `qty // k` items ka kuch nahi lagta.
- `OffRule(step, off)`: `price * qty` lo. Usme har poore `step` rupees par `off` rupees kat jaate hain.
- `BestOf(rules)`: rules ki list milti hai, unke amounts mein sabse chhota deta hai.
- Dictionary `RULES` jo words `plain`, `free` aur `off` ko pehli teen classes se jodti hai.
- `Stall(rule)`: rule ko `rule` attribute mein rakhta hai aur `total` number jo `0` se shuru hota hai. `quote(price, qty)` batata hai ki abhi wala rule kitna maangta hai. `sell(price, qty)` wahi return karta hai aur use `total` mein jodta bhi hai.

Inke aas paas ka program likha hua hai. Wo `RULES` se rules banata hai, `stall.rule` mein assign karta hai, aur apni ek rule class `Coupon` bhi use karta hai.
