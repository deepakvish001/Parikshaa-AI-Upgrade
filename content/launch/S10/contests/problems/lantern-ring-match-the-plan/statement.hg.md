Nikaalo ki `n` levels ke ring ke kaunse turns plan `b` se mil sakte hain.

- Jagah `i` ka lantern level `a[i]` par jalta hai, `0` se `m - 1` tak.
- Pehla, frame ko `r` jagah ghumao (`0 ≤ r < n`): tab jagah `i` par wo lantern aata hai jo jagah `(i + r) mod n` par tha.
- Doosra, common button `x` baar dabao: har baar **har** lantern 1 badhta hai, aur level `m - 1` se `0` ho jaata hai.

Turn `r` **achha** hai agar kuch baar button dabane se ring `b` se bilkul mil jaaye.

**Achhe turns ki ginti, aur unme se sabse kam button presses lautao.**

Function `lanternTurns(n, m, a, b)` likho (Python aur C me: `lantern_turns`).
