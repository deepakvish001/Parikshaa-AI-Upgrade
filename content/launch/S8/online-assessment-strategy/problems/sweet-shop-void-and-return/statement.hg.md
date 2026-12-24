Ek mithai ki dukaan ki billing screen par ek bill dikhta hai. Shuru me wo khaali hai. Cashier ye keys dabata hai:

- `S p`: price `p` ka item scan karo. Wo bill ke aakhir me jud jaata hai.
- `V`: bill par jo aakhri item hai use void karo.
- `B`: sabse haal me void hua item wapas laao. Wo bill ke aakhir me aata hai.

**Naya scan void items ki yaad mita deta hai**: `S` ke baad pehle void hua kuch bhi wapas nahi aa sakta. Khaali bill par `V` kuch nahi karta. Wapas laane ko kuch na ho to `B` kuch nahi karta.

**Har key ke baad bill ka total batao.** Function `billTotals(key, price)` likho (Python aur C me: `bill_totals`) jo ye totals lautaye.
