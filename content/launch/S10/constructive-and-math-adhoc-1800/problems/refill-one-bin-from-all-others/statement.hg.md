`a` ko `b` banane wali sabse chhoti moves ki list batao.

- `k` bins hain. Bin `i` me `a[i]` kilo, ant me `b[i]` chahiye.
- Ek move: ek bin chuno, **baaki `k - 1` bins me se har ek se 1 kilo** lekar chune bin me daalo. Har doosre bin me kam se kam 1 kilo ho.

**Sabse chhoti list ke chune bins lautao.** Namumkin ho to sirf `-1`. Koi bhi sabse chhoti list chalegi.

Function `refillMoves(k, a, b)` likho (Python aur C me: `refill_moves`) jo chune bins kram me lautaye.
