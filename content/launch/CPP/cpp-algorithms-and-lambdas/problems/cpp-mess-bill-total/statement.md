The mess manager has `n` entries for the month. Each entry is a number of plates and the price of one plate in paise. An entry with `0` plates was cancelled.

**Write the function `long long billTotal(const vector<Entry>& entries)`.** It returns the sum of `plates × price` over all entries, and `0` when there are none. The total can be far larger than an `int` can hold.

`struct Entry` has `int plates` and `int price`. The program reads the entries and prints what you return.
