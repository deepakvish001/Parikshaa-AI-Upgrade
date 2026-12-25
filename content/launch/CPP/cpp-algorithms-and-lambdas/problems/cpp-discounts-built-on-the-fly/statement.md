A shop builds its offers while it is open. An **offer** takes a price and gives the price to pay. Offers are numbered `1, 2, 3, …` in the order they are made. The shop also has a **festival rate**, a percent that starts at `0`. "Taking `p` percent off" a price means `price - price * p / 100` with integer division.

**Write the class `Shop`.** Each of the first six methods makes one new offer:

- `flat(x)`: takes `x` rupees off, but never goes below `0`.
- `frozen()`: takes off the festival rate **as it is now**, and never changes later.
- `live()`: takes off the festival rate **as it is when the bill is made**.
- `chain(i, j)`: offer `i`, then offer `j` on its result.
- `first(k, i)`: works like offer `i` for its first `k` bills; after that the price stays as it is.
- `copyOf(i)`: the same as offer `i`.

`chain`, `first` and `copyOf` take the old offers **as they are now**, with the number of uses already spent. After that, old and new count their uses separately. `setRate(p)` changes the festival rate, and `long long bill(i, price)` uses offer `i` once.
