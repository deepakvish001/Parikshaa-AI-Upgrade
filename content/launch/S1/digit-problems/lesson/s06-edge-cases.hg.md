**Ulta karte waqt overflow.** `int` 2147483647 tak rakhta hai. 1000000009 fit hota hai, par uska ulta 9000000001 nahi. C++ me overflow kachra deta hai; Java me value chupchaap ghoom kar galat number ban jaati hai. `rev` ko `long long` (C++) ya `long` (Java) me rakho: kisi bhi `int` ke ulte me zyada se zyada 10 digits hote hain, jo 64 bits hamesha rakh lete hain.

**n = 0.** Shart `n > 0` turant jhooth hai, isliye loop zero baar chalta hai:

| Task | Akela loop deta hai | Sahi jawab |
|---|---|---|
| digit ginti | 0 | 1 |
| digit jod ya ulta | 0 | 0 |
| base badalna | kuch nahi | `0` |

Isliye ginti ko loop se pehle ek line chahiye: `if (n == 0) count = 1;`. Udaharan 4 surakshit hai, kyunki `p` 1 se shuru hota hai aur ek `0` chhaapta hai.

**Negative numbers.** C++ aur Java me `-472 % 10` -2 hai. Zyaadatar digit problems n ≥ 0 ka vaada karte hain; nahi to sign yaad rakho aur positive value par kaam karo.
