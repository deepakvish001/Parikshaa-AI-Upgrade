Bank ka clerk customer ki requests ek chain mein likhta hai, jaise `a.deposit(50).withdraw(20).transfer(b, 10)`.

**Class `Account` likho**, `Account(int id, long long balance)`, `int id() const`, `long long balance() const` aur in chaar functions ke saath. Har ek `Account&` return karta hai, taaki chain chalti rahe:

- `deposit(x)`: `x` jodo. Yahi account return hota hai.
- `withdraw(x)`: `x` nikalo, aur agar balance `x` se kam hai to kuch mat karo. Yahi account return hota hai.
- `transfer(to, x)`: `x` account `to` mein bhejo. Bhejne wala `2` ki fee bhi deta hai. Agar balance `x + 2` se kam hai to kuch mat karo. **Usi account** par transfer kuch nahi karta aur koi fee nahi lagti. Yahi account return hota hai.
- `richer(other)`: is account aur `other` mein se zyada balance wala return karta hai, aur barabar ho to yahi account. Paisa nahi badalta. Baaki chain return hue account par chalti hai.

Class ke aas paas ka program chains padhta hai aur har chain ke baad us account ka id aur balance print karta hai jahan chain khatam hui. Ant mein sab balances print hote hain.
