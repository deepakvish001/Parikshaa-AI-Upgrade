Chalo halke sawaal se shuru karte hain. Ek program helpdesk par aaya har message padhkar use `k` desks mein se ek par bhejta hai, jinke number `0` se `k - 1` hain. Baad mein ek insaan ne har message ki sahi desk likh di. Mujhe sirf ek accuracy number nahi chahiye: mujhe har desk ka report card chahiye.

Kisi desk $c$ ke liye, $\text{hit}$ wo messages hain jo $c$ ke hain aur $c$ par hi bheje gaye, $\text{sent}$ wo saare messages jo $c$ par bheje gaye, aur $\text{real}$ wo saare messages jo $c$ ke hain.

$$P = \frac{\text{hit}}{\text{sent}}, \quad R = \frac{\text{hit}}{\text{real}}, \quad F = \frac{2 \cdot \text{hit}}{\text{sent} + \text{real}}$$

$P$ precision hai, $R$ recall aur $F$ F1 score. Jab bhi fraction ka neeche wala hissa 0 ho, wo value 0 hai.

**`desk_report(real, sent, k)` likho.** `real` aur `sent` barabar lambai ke 1-D integer arrays hain: har message ki sahi desk aur chuni gayi desk. Do cheezein return karo: `(k, 3)` shape ka float array, jiski har row mein ek desk ke $P$, $R$, $F$ hain, aur **macro F1**, yaani un desks ke $F$ ka seedha average jo `real` ya `sent` mein kam se kam ek baar aati hain. Jo desk dono mein nahi hai, uski row zero hai aur wo average mein nahi ginti.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
