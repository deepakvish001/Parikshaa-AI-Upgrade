Write the class `PostOffice`, which packs letters into bags of at most `room` letters. A new letter goes into the last bag; if that is full, or there is no bag, start a new one.

The clerks keep a pointer to every letter, so **a letter already in a bag must never be copied or moved**. The type `Letter` counts every copy and move.

- `PostOffice(int room)`
- `Letter* add(int stamp)`: put a new `Letter` with this stamp into the office and return its address. Making it must not copy or move any `Letter`, not even the new one.
- `void takeLast()`: remove the newest letter. A bag that becomes empty is thrown away. No letter: do nothing.
- `int stampAt(int b, int k) const`: the stamp of letter `k` of bag `b`, both from `1`, or `-1` if no such letter.
- `int bagCount() const`: the number of bags.

At the end the program adds up the stamps through the pointers, but only if nothing was copied or moved.
