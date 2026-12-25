An old library machine left a tape of `n` bytes. A record is 4 bytes in a row, read as one unsigned 32-bit number in one of two orders:
- `B` (big-endian): the first byte is the highest.
- `L` (little-endian): the first byte is the lowest.

For bytes `01 02 03 04`, `B` gives `0x01020304` and `L` gives `0x04030201`.

A question `order p k` asks for **the sum of `k` records**, one after another, the first starting at byte `p` (counted from 0).

**Write `uint32_t word_at(const unsigned char *b, char order)`**, the value of the 4 bytes at `b`, **`void prepare(int n)`** and **`uint64_t record_sum(char order, int p, int k)`**. The program reads the bytes into the global array `tape`, calls `prepare(n)` once and then `record_sum` for every question. The answers must not depend on the byte order of the computer.
