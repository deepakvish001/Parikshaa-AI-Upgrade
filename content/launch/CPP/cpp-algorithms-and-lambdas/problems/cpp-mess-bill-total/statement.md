**Write the function `long long billTotal(const vector<Entry>& entries)`.** It returns the sum of `plates × price` over all entries, and `0` when there are none. Price is in paise, an entry with `0` plates was cancelled, and the total can be far larger than an `int` can hold.

`struct Entry` has `int plates` and `int price`. The program reads the entries and prints what you return.
