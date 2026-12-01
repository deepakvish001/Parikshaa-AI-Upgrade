Meerut ke Nauchandi mele me `n` stalls ek lambi line me hain, gate se `1` se `n` tak numbered. Rinku ne har stall ko ek **joy** score `a[i]` diya hai: chaat aur bada jhoola positive hain, aur tez speaker wala aur zabardasti bechne wale salesman ka stall negative hai.

Rinku gate ki taraf se door wale sire tak chalta hai aur kabhi peeche nahi mudta. Wo chunta hai ki kaun se stalls **visit** karega: stalls `i1 < i2 < ... < im`, kam se kam ek. Do niyam maza kharab karte hain:

- Uski chhoti behen bore ho jaati hai: ek ke baad ek visit kiye do stalls zyada se zyada `k` door ho sakte hain, yaani `i(s+1) − i(s) ≤ k`. Beech ke stalls ke paas se wo bina ruke nikal jaata hai.
- Uske pair thak jaate hain: chalne me har stall ki doori ke liye `c` joy lagti hai, pehle visit kiye stall se aakhri tak. Kul milakar `c · (im − i1)`.

To ek walk ki **total joy** `a[i1] + a[i2] + ... + a[im] − c · (im − i1)` hai. Wo kisi bhi stall se shuru aur kisi bhi stall par khatam kar sakta hai.

**Kisi bhi walk ki sabse badi total joy print karo.** Agar har walk me joy ghatti hai, to bhi unme sabse achhi print karo: Rinku ko kam se kam ek stall visit karna hi hai.

Function `bestWalk(a, k, c)` likho (Python aur C me: `best_walk`) jo ye number lautaye. Jab `n` aur `k` `10^5` ke paas hon, to har stall ke liye pichhle saare `k` stalls scan karna bahut dheema hai. Totals `10^10` tak ja sakte hain, isliye 64-bit integers lo.
