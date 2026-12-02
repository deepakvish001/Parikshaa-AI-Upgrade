Ideas dono languages me same hain. Farak types, memory aur kuch naamon me hain.

| kaam | C++ | Java |
|---|---|---|
| 10^7 ke sieve flags | `vector<char>` (10 MB) ya `vector<bool>` (1.25 MB) | `boolean[]` (10 MB) |
| 10^7 ka `spf` ya count table | `vector<int>`, 40 MB | `int[]`, 40 MB |
| 64-bit loop variable | `long long p`, `long long i` | `long p`, `long i`, aur index ke liye `(int) j` |
| gcd | `std::gcd` (C++17) ya apna `gcdOf` | apna `gcdOf`; `BigInteger.gcd` sirf bahut badi values ke liye |
| product jo 2^63 − 1 ke paar ja sake | `(__int128) a * b` | `Math.multiplyHigh(a, b)`, ya test `a > C / b` |
| 10^18 tak n ke liye exact ⌊√n⌋ | `sqrtl`, phir ±1 se fix | `Math.sqrt`, phir ±1 se fix |
| negative remainder | `(a % m + m) % m` | `Math.floorMod(a, m)` |

**Java me 64-bit loops se indexing.** Java me array index `int` hona chahiye. Agar loop variable `long j` hai (taaki `p * p` overflow na kare), to `composite[(int) j]` se index karo. C++ me `long long` index seedha chal jaata hai.

**C++ me naamon ki takkar.** `using namespace std` bahut saare naam le aata hai. `gcd` aur `lcm` `<numeric>` me hain, aur C++17 me `std::legendre` jaise special maths functions bhi hain, ek polynomial jiska factorials se koi lena-dena nahi. Hal kiye udaharan 4 ne pehle apne function ka naam `legendre` rakha tha, aur g++ ne mana kar diya: call ambiguous thi. Isliye wo `powerInFactorial` hai. Aise naam chuno jo koi library use na kare: `gcdOf`, `lcmCapped`, `factorTrial`.

**Java me memory.** 10^7 + 1 entries ka `boolean[]` lagbhag 10 MB hai, aur utne hi size ka `int[]` lagbhag 40 MB. Zyaadatar judges me Java ki default limit 256 MB hai, to 1 sieve aur 10^7 ke kuch `int` tables fit ho jaate hain, par gino: aise 6 tables hi 240 MB le lete hain. 10^7 ka `long[]` 80 MB hai. C++ me `vector` use karo aur us size ka local array kabhi nahi: local array stack par rehta hai, jo aksar sirf 8 MB ka hota hai.

**Bahut saari queries ka output.** 10^5 lines ka output C++ me `endl` ke saath ya Java me `System.out.println` ke saath dheema hai. C++ me `'\n'` ke saath ek `string` banao, ya Java me `StringBuilder`, aur ek baar print karo.

**Agle chapter ko kya chahiye.** Dono languages me negative number ka `%` negative hota hai: `-7 % 3` `-1` hai. C++ me `(a % m + m) % m` aur Java me `Math.floorMod(a, m)` 0 se m − 1 tak ka remainder dete hain. Aur C++ me `1e9 + 7` ek `double` hai; `const long long MOD = 1000000007;` likho. Java me 2 values ko `long` ki tarah guna karo aur uske baad hi `%` lo. Modular arithmetic agle chapter ka topic hai; is chapter ko sirf saade 64-bit integers chahiye.
