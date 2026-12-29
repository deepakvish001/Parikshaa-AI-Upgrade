Choose the order of `n` counters so that a parcel's final charge is **as small as possible**. The charge starts at `x` rupees and visits each counter **once**. A counter with numbers `m` and `p` changes the charge to `charge * m + p`.

**Write `best_order(x, counters)`.** `counters` is a list of tuples `(name, m, p)`. **Return a pair:** the list of names in the order visited, and the final charge as an exact whole number. If several orders give the smallest charge, return the one whose list of names comes first (compare the first names, then the second, and so on).

The program around your function reads the input and prints the pair.
