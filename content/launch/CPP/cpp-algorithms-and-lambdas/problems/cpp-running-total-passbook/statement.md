A post office keeps savings accounts in two kinds of passbook. The **first book** lists every entry: a deposit is positive, a withdrawal is negative. The **second book** lists only the balance after every entry. The clerk wants to turn each kind into the other. An account may go below zero.

**Write two functions.**

- `vector<long long> balancesAfter(long long opening, const vector<int>& entries)` returns the balance after every entry, starting from `opening`.
- `vector<long long> entriesFrom(long long opening, const vector<long long>& balances)` returns the entries that give these balances, starting from `opening`.

A balance can be far bigger than an `int` holds.
