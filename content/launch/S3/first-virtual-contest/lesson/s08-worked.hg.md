2 chhote problems, live round ki tarah: padho, limits jaancho, approach chuno, template bharo, aur wo bug pakdo jo penalty dilaata.

**Hal kiya udaharan 1: padosi jode (ek problem A).**

*Ek dukaan ne din i par a_i tickets beche. 2 padosi dinon ka sabse bada total chhapo. 1 ≤ t ≤ 10^4; har test me n (2 ≤ n ≤ 2·10^5), phir a_1, ..., a_n (1 ≤ a_i ≤ 10^9). n ka jod zyaada se zyaada 2·10^5.*

- **Padho:** padosi, yaani `a[i] + a[i + 1]`, koi bhi 2 din nahi.
- **Limits:** har test 1 pass theek hai. n ≥ 2, to jodi hamesha hai.
- **Approach:** 1 loop jo sabse bada jodi-sum rakhe. 0 se shuru karna safe hai, kyunki har a_i ≥ 1.
- **Penalty wala bug:** 10^9 + 10^9 = 2·10^9, `int` ki limit 2147483647 se upar. Samples shayad na dikhaayein; values wala check dikha deta hai.

`3 9 2 7`, `1000000000 1000000000` aur `1 1 1 1 1` ke liye ye 12, 2000000000 aur 2 chhapta hai.

**Hal kiya udaharan 2: record din (ek problem B).**

*Ek sensor readings b_1, ..., b_n deta hai. Din i record hai agar b_i usi test ki har pichhli reading se bada ho; din 1 hamesha record hai. Records gino. 1 ≤ t ≤ 10^4, 1 ≤ n ≤ 2·10^5, −10^9 ≤ b_i ≤ 10^9, n ka jod zyaada se zyaada 2·10^5.*

- **Padho:** "greater", "at least" nahi: baraabar reading record nahi.
- **Limits:** readings negative ho sakti hain.
- **Approach:** 1 pass; ab tak ka best rakho; jo reading use hara de use gino.
- **Penalty wala bug:** shuru me `best = 0`. `-5 -8 -3 -4` ke liye ye 2 ki jagah 0 ginta hai. Har input se neeche shuru karo: `LLONG_MIN` ya `Long.MIN_VALUE`. `solve()` ka local hone se `best` har test me taaza hai.

`3 1 4 4 6`, `-5 -8 -3 -4` aur `0` ke liye ye 3, 2 aur 1 chhapta hai.
