**Write a class `TollIds` that gives every vehicle at a toll booth an id, never the same one twice, even when the booth's clock steps back.**

The program makes one `TollIds(epoch, booth_bits, seq_bits, booth, slip)` for each booth. Times are whole milliseconds; a clock that is back by at most `slip` is forgiven. From the highest bits to the lowest, an id is: the time minus `epoch`, then `booth` in `booth_bits` bits, then a sequence number in `seq_bits` bits.

`make(now)` returns an id, or the number `-w`, which means "no id now, ask again in `w` milliseconds". A booth remembers `last`, the time inside its newest id, and that id's sequence number. Take the first rule that fits:

1. **First call, or `now` after `last`:** the id has the time `now` and sequence number 0.
2. **`now` is more than `slip` before `last`:** return `-w` with `w = last - now`.
3. **`now` equals `last`, or is before it by at most `slip`:** the id has the time `last`, not `now`, and the next sequence number. If `last` has already used its highest one, `2^seq_bits - 1`, return `-w` with `w = last + 1 - now`.

After an id, remember its time and sequence number. After a `-w`, **change nothing** in what you remember. The booth's next call may come at any time, earlier or later than asked.

**In Java, C++ and JavaScript.**

- Java and C++: ids and times are `long` (`long long`), and so is what `make` returns.
- JavaScript: ids pass 2^53, so **every** number here is a `BigInt` (`5n`): what the constructor and `make` get, and what `make` returns.
- `booth_bits` and `seq_bits` are `boothBits` and `seqBits`.
