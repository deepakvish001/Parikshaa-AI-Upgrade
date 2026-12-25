Ek delivery app har us partner ka ek wallet rakhta hai jo abhi uske saath kaam kar raha hai. Wallet me partner number `id` aur rupees me balance hota hai. Shuru me wallets `1` se `n` tak diye gaye balances ke saath pehle se open hain (`n` 0 bhi ho sakta hai). Starter unhe tumhari class call karke kholta hai, aur uske liye kuch print nahi karta.

Class `WalletBook` likho. Ise ye commands ek ke baad ek handle karne hain:

| Command | Kya karta hai | Kya print hota hai |
|---|---|---|
| `OPEN id x` | Wallet `id` ko balance `x` ke saath kholta hai | `OK` |
| `PAY id x` | Balance me `x` jodta hai. Negative `x` paisa nikaalta hai | naya balance |
| `CLOSE id` | Wallet `id` band karta hai | jo balance tha |
| `BAL id` | Kuch nahi badalta | balance |
| `BONUS v` | **Har** open wallet me `v` jodta hai | open wallets ki ginti |
| `FLOOR f` | **Har** open wallet jiska balance `f` se kam hai, theek `f` tak uthaya jaata hai | do numbers: kitne wallets uthaye gaye, aur kul kitna paisa joda gaya |
| `TOTAL` | Kuch nahi badalta | saare open balances ka jod |

**Errors.** Jo command fail hoti hai wo kuch nahi badalti aur ek word print karti hai:

- `EXISTS`: `OPEN` aisi `id` ke saath jo abhi open hai.
- `UNKNOWN`: `PAY`, `CLOSE` ya `BAL` aisi `id` ke saath jo abhi open nahi hai.
- `LOW`: aisa `PAY` jisse balance 0 se kam ho jaaye. Balance theek 0 ho sakta hai.

Band ki hui `id` dobara khul sakti hai. Wo naye `x` se shuru hoti hai: purane bonus aur floor us par nahi lagte. Jis wallet ka balance theek `f` hai use `FLOOR f` nahi uthata.

Starter commands padhta hai aur tumhari class ko call karta hai. **Har command tez honi chahiye, tab bhi jab `FLOOR` aur `BONUS` bahut saare wallets par lagein.**
