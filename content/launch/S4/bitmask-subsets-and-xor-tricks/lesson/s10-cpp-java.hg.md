Dono bhashaon me ideas same hain. Fark naamon, types aur kuch traps me hai.

| kaam | C++ | Java |
|---|---|---|
| masks ki ginti | `1 << n` (ek `int`, n ≤ 30) | `1 << n` (ek `int`, n ≤ 30) |
| 31 bits se aage ka mask | `long long`, `1LL << i` | `long`, `1L << i` |
| sabse neeche ke set bit ka index | `__builtin_ctz(m)`, `__builtin_ctzll(m)` | `Integer.numberOfTrailingZeros(m)`, `Long.numberOfTrailingZeros(m)` |
| popcount | `__builtin_popcount(m)`, `__builtin_popcountll(m)` | `Integer.bitCount(m)`, `Long.bitCount(m)` |
| sabse upar ka set bit value ki tarah | `1 << (31 - __builtin_clz(m))` | `Integer.highestOneBit(m)` |
| 2^20 sums ka table | `vector<long long> sum(1 << n)` | `long[] sum = new long[1 << n]` |
| prefix values ka map | `map<int, int>` (safe) ya `unordered_map` | `HashMap<Integer, Integer>` |

**31 bits se aage ke masks.** n ≤ 20 ke saath dono bhashaon me `int` mask theek hai. Kuch problems 60 tak cheezon ka set 1 number me rakhte hain, jaise 60 bits ka Gray code. Tab mask C++ me `long long` aur Java me `long` hai, aur har shift 64-bit 1 se shuru hona chahiye: `1LL << i` ya `1L << i`. Java me `1 << 40` chupchaap `1 << 8` ka matlab hai. C++ me ye undefined hai.

**C++ builtins ko 0 par kabhi mat bulao.** `__builtin_ctz(0)` aur `__builtin_clz(0)` undefined hain. Isiliye subset-sum loop m = 1 se shuru hota hai. Java `Integer.numberOfTrailingZeros(0)` ke liye 32 lautata hai, jo defined hai, par wo bit index nahi hai. Aur `Integer.highestOneBit(0)` 0 hai.

**Java me boxing.** `HashMap<Integer, Integer>` objects rakhta hai, seedhe `int`s nahi. 2 · 10^5 prefix values ke liye ye theek hai, par 2^20 masks ke loop ke andar dheema. Mask se index hone wale table ke liye hamesha seedha array use karo: `int[]` ya `long[]`.

**Memory.** `long long` ya `long` ki 2^20 entries 8 MB leti hain. Aise 2 tables 16 MB lete hain. Dono 256 MB limit me theek hain. 64-bit values ke liye 2^25 entries ka table 128 MB hai: pehle limit check karo.

**Output.** Submasks par loop bahut print kar sakta hai. C++ me ek `string` banao ya `endl` ki jagah `'\n'` use karo. Java me output ek `StringBuilder` me jama karo aur aakhir me ek baar print karo. Is chapter ka har program yahi karta hai.

**Sabse neeche ke bit ke liye `-m`.** `m & -m` dono bhashaon me `int` aur `long` par chalta hai, kyunki dono two's complement use karti hain. C++ me `unsigned` m bhi chalta hai: unsigned value par `-m` ek well-defined tareeke se wrap hota hai.
