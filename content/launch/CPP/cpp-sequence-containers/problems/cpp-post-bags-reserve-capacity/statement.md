A village post office packs letters into bags. Every bag holds at most `room` letters. A new letter goes into the last bag; when that bag is full, or there is no bag, a new bag is started.

The clerks keep a pointer to every letter in the office, so **a letter that is already in a bag must never be copied or moved**. The type `Letter` counts every copy and every move.

**Write the class `PostOffice`** with:

- `PostOffice(int room)`
- `Letter* add(int stamp)`: puts a new `Letter` with this stamp into the office and returns its address. Making it must not copy or move any `Letter`, not even the new one.
- `void takeLast()`: removes the newest letter. A bag that becomes empty is thrown away. If there is no letter, do nothing.
- `int stampAt(int b, int k) const`: the stamp of letter `k` of bag `b`, both counted from `1`, or `-1` if there is no such letter.
- `int bagCount() const`: the number of bags.

The program around the class is written for you. At the end it adds up the stamps through the clerks' pointers, but only if nothing was copied or moved.
