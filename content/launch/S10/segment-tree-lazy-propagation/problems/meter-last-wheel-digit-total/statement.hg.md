Ek gali me `n` purane bijli meter ek line me lage hain. Meter `i` ka aakhri pahiya ek digit `dial[i]` dikhata hai. Jab meter 1 unit record karta hai to pahiya agle digit par jaata hai, aur `9` ke baad wapas `0` par aata hai.

Meter reader `q` events note karta hai:

- `1 l r k`: `l` se `r` tak har meter `k` units record karta hai.
- `2 l r`: wo meters `l` se `r` ke aakhri pahiyon par abhi dikh rahe digits ko jodta hai.

**Type 2 ke har event ka total print karo.**

Function `dialSum(n, dial, ops)` likho (Python aur C me: `dial_sum`) jo totals kram se lautaye.
