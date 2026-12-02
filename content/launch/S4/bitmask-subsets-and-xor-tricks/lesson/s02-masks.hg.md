n items lo, 0 se n − 1 tak numbered. Ek subset unme se kuch chunta hai. Bit i par 1 likho agar item i chuna gaya aur 0 agar nahi. Result 0 se 2^n − 1 tak ka ek number hai, subset ka **mask**. Har subset ka theek 1 mask hai, aur us range ka har number theek 1 subset ka mask hai. To 2^n subsets hain.

4 items ke liye mask 13 binary me `1101` hai. Ise daayen se padho: bit 0 1 hai, bit 1 0 hai, bit 2 1 hai, bit 3 1 hai. To 13 subset {0, 2, 3} hai. Mask 0 khaali subset hai, aur `(1 << n) - 1`, yaani n ones, poora set hai.

Subset par roz ke operations uske mask par 1 operation ban jaate hain:

| sawaal | mask par |
|---|---|
| kya item i andar hai? | `(m >> i) & 1` |
| item i jodo | `m \| (1 << i)` |
| item i hatao | `m & ~(1 << i)` |
| kitne items? | m ka popcount |
| union, common hissa | `a \| b`, `a & b` |
| kya a, b ke andar hai? | `(a & b) == a` |
| jo items m me nahi | `m ^ ((1 << n) - 1)` |

**Har subset par jaana** ek akela loop hai: `for (int m = 0; m < (1 << n); m++)`. Andar m ke bits dekho ki kaun se items andar hain. Wo andar ka loop n steps leta hai, to poori cheez n · 2^n hai.

**2^n kab kaafi tez hai?** Steps gino. Judge ek second me lagbhag 10^8 se 10^9 simple steps karta hai.

| n | 2^n | n · 2^n |
|---|---|---|
| 15 | 32768 | lagbhag 4.9 · 10^5 |
| 20 | 1048576 | lagbhag 2.1 · 10^7 |
| 25 | lagbhag 3.4 · 10^7 | lagbhag 8.4 · 10^8 |
| 30 | lagbhag 1.1 · 10^9 | bahut zyada |

To n ≤ 20 har mask par n steps ke saath bhi safe hai, aur n ≤ 25 sirf har mask par 1 ya 2 steps ke saath chalta hai. Uske aage try-all bahut dheema hai. Wahan ka fix meet in the middle hai, agle stage se. Memory bhi maayne rakhti hai: 2^20 values ka `int` table 4 MB hai, aur `long long` table 8 MB.

**Saare subset sums 2^n steps me.** Maan lo item i ka wazan w[i] hai, aur tumhe har mask ke liye `sum[m]` chahiye. Dheema tareeka har mask ke bits jodta hai. Tez tareeka kaam dobara use karta hai. m ka sabse neeche ka set bit lo, `low = m & -m`, aur uska index i. Tab `m ^ low` bina item i ke m hai. Ye ek chhota number hai, to iska sum pehle se table me hai:

`sum[m] = sum[m ^ low] + w[i]`

Ye har mask par 1 step hai, to kul 2^n steps. Index i C++ me `__builtin_ctz(m)` se aur Java me `Integer.numberOfTrailingZeros(m)` se aata hai. Section 9 ka dry run 3 items ke liye ye table haath se bharta hai. Yahi trick koi bhi aisa table banati hai jahan mask "ek chhota mask plus 1 item" ho: popcount (`cnt[m] = cnt[m & (m - 1)] + 1`), chuni hui values ka XOR, ya chune hue masks ka OR.

Hal kiye udaharan 1 me 5 parcels hain jinka wazan 4, 7, 2, 9 aur 5 kg hai. Ye 32 sums dono tareekon se banata hai, check karta hai ki dono same hain, aur un subsets ki list deta hai jinka wazan theek 16 kg hai. 3 hain: mask 10 = `01010` (7 aur 9), mask 19 = `10011` (4, 7 aur 5) aur mask 28 = `11100` (2, 9 aur 5). Tareeka 1 160 steps leta hai aur tareeka 2 31.
