**Write two functions** that turn a list of account entries (deposit positive, withdrawal negative) into the balance after every entry, and back. An account may go below zero.

- `vector<long long> balancesAfter(long long opening, const vector<int>& entries)` returns the balance after every entry, starting from `opening`.
- `vector<long long> entriesFrom(long long opening, const vector<long long>& balances)` returns the entries that give these balances, starting from `opening`.

A balance can be far bigger than an `int` holds.
