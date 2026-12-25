A bank clerk types a customer's requests as one chain, such as `a.deposit(50).withdraw(20).transfer(b, 10)`.

**Write the class `Account`** with `Account(int id, long long balance)`, `int id() const`, `long long balance() const` and these four functions. Each returns an `Account&`, so the chain goes on:

- `deposit(x)`: add `x`. Returns this account.
- `withdraw(x)`: take `x` out, or do nothing if the balance is smaller than `x`. Returns this account.
- `transfer(to, x)`: move `x` to account `to`. The sender also pays a fee of `2`. Do nothing if the balance is smaller than `x + 2`. A transfer to **the same account** does nothing and costs nothing. Returns this account.
- `richer(other)`: returns whichever of this account and `other` has the larger balance, and this account if they are equal. It changes no money. The rest of the chain works on the account returned.

The program around the class reads the chains and prints, after each one, the id and balance of the account the chain ended on. At the end it prints all balances.
