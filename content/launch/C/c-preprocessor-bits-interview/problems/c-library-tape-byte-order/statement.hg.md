Library ki ek purani machine `n` bytes ka tape chhod gayi. Ek record lagataar 4 bytes ka hota hai, jise do mein se ek order mein ek unsigned 32-bit number padha jaata hai:
- `B` (big-endian): pehla byte sabse upar wala hai.
- `L` (little-endian): pehla byte sabse neeche wala hai.

Bytes `01 02 03 04` ke liye `B` deta hai `0x01020304` aur `L` deta hai `0x04030201`.

Sawaal `order p k` poochta hai **`k` records ka jod**, ek ke baad ek, pehla byte `p` se shuru (ginti 0 se).

**Likho `uint32_t word_at(const unsigned char *b, char order)`**, yaani `b` par ke 4 bytes ki value, **`void prepare(int n)`** aur **`uint64_t record_sum(char order, int p, int k)`**. Program bytes ko global array `tape` mein padhta hai, ek baar `prepare(n)` aur phir har sawaal ke liye `record_sum` call karta hai. Jawab computer ke byte order par depend nahi hone chahiye.
