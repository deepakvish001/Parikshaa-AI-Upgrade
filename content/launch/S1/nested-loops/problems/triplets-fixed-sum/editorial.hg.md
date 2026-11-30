## Samasya

**Shambhu ke paas 1 se `n` kg tak har wazan ki aam ki 1 crate hai (1 ≤ n ≤ 300). 3 alag crates `a < b < c` chunne ke tareeke gino jinka total bilkul `s` kg ho (3 ≤ s ≤ 900). `a` aur `b` ke liye 2 loops use karo, aur `c` nikaalo.**

```text
Input:  6 10
Output: 3
```

Lesson ne triangle loop dikhaya tha: `j`, `i + 1` se shuru hota hai, to har jodi ek baar dekhi jaati hai. Ye problem ek teesra number jodti hai. Seedha khayal teesra loop hai, par thoda sochne par dikhta hai ki teesra number pehle 2 se hi tay ho jaata hai.

## Samasya samjho

**Input.** 2 poore numbers `n` aur `s`, aapke liye pehle se padhe hue.

- Kya 1, 3, 6 aur 6, 1, 3 ko 2 tareeke gina jaata hai? **Nahi.** Wo wahi 3 crates hain. Hum har set ek baar ginte hain, aur use `a < b < c` kram me likhte hain.
- Kya 2 crates ka wazan same ho sakta hai? **Nahi.** Har wazan ki sirf 1 crate hai, to `a`, `b` aur `c` alag hone chahiye. Isiliye `s = 3` par 0 aata hai: 1 + 1 + 1 ke liye 1 kg wali crate 3 baar chahiye.
- Sabse chhota aur sabse bada total kya hai? 3 sabse halki crates 1 + 2 + 3 = 6 banati hain. Sabse bhaari `(n − 2) + (n − 1) + n = 3n − 3`. Us range ke bahar jawab 0 hai.
- Jawab kitna bada hai? `n = 300` ke liye ye zyada se zyada 11175 hai, 451 ke aas paas ke total par. `int` theek hai.

**Output.** Count wali 1 line.

> **Note:** "Kuch items chuno, kram se fark nahi padta" lagbhag hamesha `a < b < c` jaisa kram tay karke hal hota hai. Tab har set ko likhne ka bilkul 1 tareeka hota hai, to wo bilkul ek baar gina jaata hai.

## Hal tak pahuncho

Bahar wale loop se `a` aur andar wale loop se `b` tay karo. Ab poochho: kaunsa `c` set poora karega? Sirf 1 number: `c = s − a − b`. To `c` ki saari values try karne ki zaroorat nahi. Hum bas check karte hain ki ye ek `c` chalega ya nahi.

`c` tab chalta hai jab 2 baatein sach hon. Pehli, `c > b`, jo kram `a < b < c` banaye rakhti hai aur saare 3 wazan alag rakhti hai. Doosri, `c ≤ n`, taaki aisi crate ho.

**Udaharan 1:** `6 10` → `3`

Kyun ye example? Ye pehla sample hai. Chalne wali jodiyan hain `a, b = 1, 3` ke saath `c = 6`, `1, 4` ke saath `c = 5`, aur `2, 3` ke saath `c = 5`. Kai aur jodiyan aisa `c` deti hain jo bahut bada hai, jaise `1, 2` ke saath `c = 7`, ya bahut chhota, jaise `2, 5` ke saath `c = 3`.

**Udaharan 2:** `5 20` → `0`

Kyun ye example? Ye doosra sample hai. 3 sabse bhaari crates bhi sirf 12 kg banati hain. Har jodi `c > 5` deti hai, to kuch nahi gina jaata, aur jawab 0 hai.

**Udaharan 3:** `10 27` → `1`

Kyun ye example? `n = 10` ke liye 27 sabse bada total hai, aur sirf 8 + 9 + 10 wahan pahunchta hai. Ye bilkul kinare par `c ≤ n` wali side check karta hai.

**Udaharan 4:** `300 3` → `0`

Kyun ye example? Total bahut chhota hai. Har jodi ke liye `c = 3 − a − b` 0 ya usse kam hai, to `c > b` hamesha fail hota hai. Jo program `c > b` bhool jaata hai par `c ≥ 1` check karta hai, wo bhi yahan 0 chhapta hai, isliye ye wo test nahi jo use pakde. `6 10` pakadta hai.

| Input | Sahi sets | Count |
|---|---|---|
| 6 10 | 1 3 6, 1 4 5, 2 3 5 | 3 |
| 5 20 | koi nahi | 0 |
| 10 27 | 8 9 10 | 1 |
| 3 6 | 1 2 3 | 1 |

**Observations.**

- Tay `a` aur `b` ke liye teesre wazan ki koi azaadi nahi: wo `s − a − b` hai.
- Shart `c > b` ek saath 2 kaam karti hai: kram banaye rakhti hai aur wazan alag rakhti hai.
- Jab `s` chhota ho to `c` 0 ya negative aa sakta hai. Test `c > b` unhe pehle hi hata deta hai, kyunki `b` kam se kam 2 hai.

### Brute force

3 loops use karo, har crate ke liye ek, har ek pichhle wale ke thik baad se shuru, aur sum check karo.

```text
READ n, s
count ← 0
FOR a FROM 1 TO n:
    FOR b FROM a + 1 TO n:
        FOR c FROM b + 1 TO n:
            IF a + b + c = s THEN count ← count + 1
PRINT count
```

Ye sahi hai aur ispar bharosa karna aasaan hai. Par ye 3 crates ke har set par jaata hai, lagbhag `n × n × n / 6` sets. `n = 300` ke liye ye lagbhag 4.5 × 10^6 rounds hain, aur lagbhag sabka sum galat hota hai.

### Optimal

Teesre loop ki jagah `c` seedha nikaalo.

```text
READ n, s
count ← 0
FOR a FROM 1 TO n:
    FOR b FROM a + 1 TO n:
        c ← s − a − b
        IF c > b AND c ≤ n THEN count ← count + 1
PRINT count
```

Ab sirf lagbhag `n × n / 2` jodiyan dekhi jaati hain: `n = 300` ke liye lagbhag 4.5 × 10^4, jo brute force se 100 guna kam hai.

**Ek galat mod: har kram ginna.** Agar dono loops 1 se `n` tak chalein aur aap sirf ye check karo ki 3 wazan alag hain, to har set 6 baar milta hai: `1 3 6`, `1 6 3`, `3 1 6`, `3 6 1`, `6 1 3` aur `6 3 1` ki tarah. `6 10` ke liye 18 aata hai. Aap aakhir me 6 se divide kar sakte ho, par copies banana hi nahi zyada saaf hai.

**Ek aur galat mod: `c > b` bhoolna.** Agar aap sirf `1 ≤ c ≤ n` check karo, to `c`, `b` se chhota ho sakta hai, jo ek set ko doosre kram me phir gin leta hai, ya `a` ya `b` ke barabar, jo 3 alag crates nahi. `6 10` ke liye ye 12 chhapta hai.

> **Note:** Jab ek loop variable baaki variables se poori tarah tay ho, to uspar loop chalane ki jagah use nikaalo. Yahan isse 3 loops 2 ban jaate hain.

## Code likho

Submit karne se pehle ye check karo:

- Kya bahar wala loop `a` ko 1 se `n` tak chalata hai?
- Kya andar wala loop `b` ko `a + 1` se shuru karta hai, 1 ya `a` se nahi?
- Kya `c` andar wale loop me `s - a - b` ki tarah nikala jaata hai?
- Kya check `c > b` hai `>` ke saath, `>=` nahi?
- Kya `c <= n` wala check bhi hai?
- Kya `6 10` aur `5 20` par 3 aur 0 chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `6 10` par code ka dry run karte hain. Table mukhya jodiyan dikhati hai; jo jodi nahi dikhayi, wo aisa `c` deti hai jo `b` se upar nahi hai.

[[visual:triplets-dry-run]]

| a | b | c = 10 − a − b | c > b aur c ≤ 6? | count |
|---|---|---|---|---|
| 1 | 2 | 7 | nahi, bahut bada | 0 |
| 1 | 3 | 6 | haan | 1 |
| 1 | 4 | 5 | haan | 2 |
| 1 | 5 | 4 | nahi, b se upar nahi | 2 |
| 2 | 3 | 5 | haan | 3 |
| 2 | 4 | 4 | nahi, b ke barabar | 3 |

Program `3` chhapta hai.

**Time complexity (samay) kya hai?** Andar ki body lagbhag `n × n / 2` baar chalti hai, to time O(n²) hai. `n = 300` ke liye ye lagbhag 4.5 × 10^4 steps hain. 3-loop wala brute force O(n³) hai.

**Space complexity kya hai?** O(1): `n`, `s`, `a`, `b`, `c` aur count.

**Dilchasp observations.**

- `s` ka jawab `3n + 3 − s` ke jawab ke barabar hai. Har wazan `w` ko `n + 1 − w` se badalne par total `s` wala set total `3n + 3 − s` wala ban jaata hai.
- Sabse zyada choices beech me hain, `s = 3n / 2` ke paas.

**Aam galtiyan.**

- `b` ko 1 se shuru karna, to har set kai kramon me gina jaata hai.
- `c > b` ki jagah `c >= b`, jo same wazan ki 2 crates gin leta hai.
- `c <= n` bhoolna, jo aisi crates gin leta hai jo hain hi nahi.
- `c` par teesra loop, jo sahi hai par bahut dheema.

> **Note:** Counting problems me ek chhota case haath se poori list ke saath check karo, jaise `6 10` ke 3 sets. Bade cases par bharosa karne se pehle use apne program se milao.

**Related problems.** `first-product-pair` loop kram me jodiyan `a ≤ b` dhoondhta hai aur pehli par rukta hai. `grid-product-sum` poore grid ki har jodi par jaata hai. `primes-count-trial` har number ke liye andar ke test se ginta hai.

**Interview follow-up.** Agar hotel ko 4 alag crates chahiye hoti to? `a < b < c` ke liye 3 loops use karo aur `d = s − a − b − c` nikaalo, phir `d > c` aur `d ≤ n` check karo. Rule wahi hai: aakhri ko chhodkar saare numbers par loop chalao, aur aakhri wala nikaalo.

**Kram `a < b < c` tay karo, `a` aur `b` par loop chalao, `c = s − a − b` nikaalo, aur jab `b < c ≤ n` ho tab use gino.**
