At the Ganesh festival in Pune, Sameer runs a stall called **Lucky Pair**. A row of `n` cards lies face up on the table, and each card shows a number from `0` to `1000000`. Each evening he announces a lucky total `T`. Any two cards whose numbers add up to exactly `T` make a lucky pair, and he gives a laddoo for each one.

Before the stall opens, he wants to know how many laddoos to keep ready: **how many pairs of cards add up to exactly `T`?**

Write the function `countPairs(a, target)`. It gets the array `a` of card numbers and the total `target`, and returns the number of pairs of positions `i < j` with `a[i] + a[j] = target`. The code that reads the input and prints the answer is already written.

Two cards with the same number are still two different cards, so they can make a pair. But a card cannot pair with itself. The answer can be `0`, and it can be bigger than `2^31 − 1`, so keep it in a 64-bit integer.
