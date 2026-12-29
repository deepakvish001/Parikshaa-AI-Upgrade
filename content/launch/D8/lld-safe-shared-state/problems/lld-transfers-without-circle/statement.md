**Write the class `TransferDesk`**, which moves money between accounts while many threads do the same.

The interface `Account` is given. Every account has its own lock.

- `int number()`: different for every account.
- `lock()` waits until no other thread holds this account, `unlock()` lets it go. A thread may lock an account twice; it must then unlock it twice.
- `long balance()` and `setBalance(long amount)`: allowed **only while the calling thread holds this account**. The program stops with `unlocked` otherwise.

The class `Move` is given too: `from`, `to`, `amount`. Your class has three methods:

- `boolean transfer(Account from, Account to, long amount)`: moves the money and returns `true`. When `from` holds less than `amount`, or both are the same account, nothing changes and it returns `false`.
- `boolean settle(List<Move> moves)`: does all the moves in the order of the list, as one step. A later move may use money that an earlier one brought. If one of them cannot be done, for a reason named above, **none** of them happens and it returns `false`. An empty list gives `true`.
- `long total(List<Account> accounts)`: the sum of the balances **at one moment**. An account that is in the list twice counts once.

What must hold:

- Threads never wait for each other in a circle, whatever they transfer.
- When a method returns, it holds no account any more, also when it returned `false`.
- Two transfers that share no account never wait for each other.
