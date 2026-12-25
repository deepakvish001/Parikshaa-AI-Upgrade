A detective has a list of `n` members of a gang, numbered `1` to `n`. The **kingpin**, if there is one, is a member whom every other member knows, and who knows none of the others. Knowing is one way: `a` may know `b` while `b` does not know `a`.

The only way to learn anything is to question a member. The function `ask(a, b)` returns true if member `a` knows member `b`.

**Return the number of the kingpin, or -1 if the gang has no kingpin.** You may call `ask` at most `3 * (n - 1) - L` times, where `L` is the largest integer with `2^L ≤ n`. One more call ends the program with `Too many questions`.

Write the function `findKingpin(n)` (in Python and C: `find_kingpin`). With `n = 1` the only member is the kingpin.
