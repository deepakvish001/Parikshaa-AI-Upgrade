`k` helpdesk desks ko bheje gaye messages ke liye har desk ka precision, recall, F1, aur macro F1 nikaalo.

**`desk_report(real, sent, k)` likho.** `real` aur `sent` barabar length ke 1-D integer arrays hain: har message ki sahi desk aur chuni hui desk. Desks `0` se `k - 1` hain.

Desk $c$ ke liye: $\text{hit}$ = messages jo $c$ ke the aur $c$ ko gaye, $\text{sent}$ = $c$ ko gaye saare, $\text{real}$ = $c$ ke saare.

$$P = \frac{\text{hit}}{\text{sent}}, \quad R = \frac{\text{hit}}{\text{real}}, \quad F = \frac{2 \cdot \text{hit}}{\text{sent} + \text{real}}$$

Jis value ka neeche wala 0 ho wo 0 hai.

**Do cheezein return karo:** float array `(k, 3)` jisme har desk ke $P$, $R$, $F$ hon, aur **macro F1**: un desks par $F$ ka seedha average jo `real` ya `sent` mein kam se kam ek baar aati hain. Jo desk dono mein nahi, uski row zeros hai aur wo average se bahar.
