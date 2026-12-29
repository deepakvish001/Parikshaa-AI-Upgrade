Write the class `Account` whose operations return an `Account&`, so requests chain like `a.deposit(50).withdraw(20).transfer(b, 10)`.

It has `Account(int id, long long balance)`, `int id() const`, `long long balance() const` and:

- `deposit(x)`: add `x`. Returns this account.
- `withdraw(x)`: take `x` out, or do nothing if the balance is smaller than `x`. Returns this account.
- `transfer(to, x)`: move `x` to account `to`. The sender also pays a fee of `2`. Do nothing if the balance is smaller than `x + 2`. A transfer to **the same account** does nothing and costs nothing. Returns this account.
- `richer(other)`: return whichever of this account and `other` has the larger balance, this account if equal. It changes no money. The rest of the chain works on the returned account.

The program prints after each chain the id and balance of the account it ended on, and all balances at the end.
