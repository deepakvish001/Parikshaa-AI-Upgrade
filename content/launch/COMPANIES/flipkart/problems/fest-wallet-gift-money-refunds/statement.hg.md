Ek college fest apna wallet chalata hai. Har user ke paas do amounts hain: **cash** (user ka apna daala paisa) aur **gift** money (sponsors ka diya hua). Dono `0` se shuru hote hain.

**Class `Wallet` likho jo neeche ke commands chalaye aur har ek ka jawab lautaye.** Starter ka `main` commands padhta hai, tumhari class ko call karta hai aur har jawab print karta hai.

| Command | Kya karta hai | Safal jawab | Errors |
|---|---|---|---|
| `OPEN u` | user `u` banata hai | `OK` | `ERR USER_EXISTS` |
| `ADD u a` | `u` ke cash me `a` jodta hai | `OK` | `ERR NO_USER` |
| `GIFT u a` | `u` ke gift money me `a` jodta hai | `OK` | `ERR NO_USER` |
| `PAY p u a` | user `u`, `a` deta hai; payment ka number `p` hai | `OK g c` | `ERR PAYMENT_EXISTS`, `ERR NO_USER`, `ERR LOW_BALANCE` |
| `REFUND p a` | payment `p` me se `a` wapas karta hai | `OK g c` | `ERR NO_PAYMENT`, `ERR TOO_MUCH` |
| `SEND u v a` | `u` ka `a` cash `v` ko deta hai | `OK` | `ERR NO_USER`, `ERR SAME_USER`, `ERR LOW_BALANCE` |
| `BALANCE u` | `u` ka paisa dikhata hai | `cash gift` | `ERR NO_USER` |

Niyam:

- Ek command me kai errors hon to table ke kram me **pehla** wala do. Fail hua command kuch nahi badalta.
- `PAY` **pehle gift money** kharch karta hai, phir cash. Gift aur cash milakar `a` se kam ho to `ERR LOW_BALANCE`. Jawab me `g` gift se liya hissa hai aur `c` cash se liya hissa.
- Payment number sirf **safal** `PAY` se bharta hai. Fail hone ke baad wahi number dobara chal sakta hai.
- `REFUND` **pehle cash** lautata hai: us payment ne jitna cash liya tha aur abhi wapas nahi hua, wahan tak, aur uske baad hi gift money. Ek payment par kai refunds ho sakte hain, par kul milakar uski rakam se zyada nahi: warna `ERR TOO_MUCH`. Jawab me `g` aur `c` isi command ke lautaye hisse hain.
- Refund us user ko jaata hai jisne pay kiya tha.
- `SEND` sirf cash bhej sakta hai, gift money nahi. `u` ya `v` me se koi na ho to `ERR NO_USER`.
