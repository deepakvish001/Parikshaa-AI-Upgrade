Class `Account` likho jiske operations `Account&` lautaayein, taaki `a.deposit(50).withdraw(20).transfer(b, 10)` jaisi chain bane.

Isme `Account(int id, long long balance)`, `int id() const`, `long long balance() const` aur:

- `deposit(x)`: `x` jodo. Yahi account lautaao.
- `withdraw(x)`: `x` nikaalo; balance `x` se kam ho to kuch nahi. Yahi account lautaao.
- `transfer(to, x)`: `x` account `to` mein bhejo. Bhejne wala `2` fee bhi deta hai. Balance `x + 2` se kam ho to kuch nahi. **Usi account** ko transfer kuch nahi karta aur muft hai. Yahi account lautaao.
- `richer(other)`: is account aur `other` mein se bade balance wala lautaao, barabar ho to yahi. Paisa nahi badalta. Baaki chain lautaaye account par chalti hai.

Program har chain ke baad ant wale account ki id aur balance, aur aakhir mein saare balances print karta hai.
