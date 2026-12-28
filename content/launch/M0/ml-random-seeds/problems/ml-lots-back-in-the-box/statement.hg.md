Sports day par ek dabbe mein `n` parchiyan hain, jin par `0` se `n − 1` tak ke numbers hain. Teacher ek ke baad ek `k` parchiyan nikalte hain. Iske do tareeke hain:

- **Wapas daalo** (`put_back` `True` hai): har baar nikalne ke baad parchi dabbe mein lautti hai. Wahi number phir aa sakta hai.
- **Bahar rakho** (`put_back` `False` hai): nikli hui parchi bahar rehti hai. Har number zyada se zyada ek baar aata hai, aur `n` baar ke baad dabba khaali hai.

NumPy ye poora kaam ek call mein karta hai. **Seed** ek poora number hai jo random result ko tay karta hai, aur `replace` batata hai ki parchiyan wapas jaati hain ya nahi:

`np.random.default_rng(seed).choice(n, size=k, replace=put_back)`

**`draw_slips(n, k, put_back, seed)` likho.** Do cheezein return karo:

1. `picks`: nikle hue `k` numbers, usi order mein jisme wo aaye. Theek upar wali call use karo.
2. `different`: unmein kitne **alag alag** numbers hain.

Agar parchiyan bahar rehti hain aur `k`, `n` se bada hai, to ye kaam ho hi nahi sakta. Tab ek **khaali** array aur `0` return karo.

Function ke aas paas ka program cases padhta hai aur results print karta hai.
