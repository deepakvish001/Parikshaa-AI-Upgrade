A parcel starts with a charge of `x` rupees. It must visit each of `n` counters **once**. A counter with numbers `m` and `p` changes the charge to `charge * m + p`. You may choose the order of the counters.

**Make the final charge as small as possible.**

**Write `best_order(x, counters)`.** `counters` is a list of tuples `(name, m, p)`. Return a pair: the list of names in the order visited, and the final charge as an exact whole number. If several orders give the smallest charge, return the one whose list of names comes first (compare the first names, then the second, and so on).

The program around your function reads the input and prints the pair.
