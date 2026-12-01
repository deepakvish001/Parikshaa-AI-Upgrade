## Samasya

**Rehana ke paas ek ticket number `n` hai (0 ≤ n ≤ 10^18). `n` me sabse zyada baar aane wala digit chhaapo, aur wo kitni baar aata hai. Tie par chhota digit chhaapo. Number 0 me ek digit hai, isliye `n = 0` ka jawab `0 1` hai.**

```text
Input:  5155121
Output: 1 3
```

Ye problem module ke 2 loops ko jodti hai: 10 digits par ek `for` loop, aur uske andar `% 10` aur `/ 10` wala digit loop. Naya idea chhota hai par chhootna aasan hai: andar wala loop apna number kha jaata hai, isliye bahar ke har round ko nayi copy chahiye.

## Samasya samjho

**Input.** Ek poora number `n`, starter me pehle se padha hua.

- Kya `n` ek `int` se bada ho sakta hai? **Haan.** 10^18 2^31 − 1 se bahut upar hai. `n` ko `long long` (C, C++) ya `long` (Java) me rakho. JavaScript me ye `BigInt` hai.
- Kya jo digit aata hi nahi, wo maayne rakhta hai? **Nahi.** Uska count 0 hai, isliye wo kabhi nahi jeetta, jab tak saare counts 0 na hon, aur aisa ho nahi sakta.
- `n = 0` ka kya? Ye ek digit, `0`, se likha jaata hai. Seedha `while (m > 0)` loop iske liye 0 baar chalta hai aur kuch nahi ginta. Jawab `0 1` hona chahiye.
- Tie kya hai? 2 ya zyada digits jinka count barabar aur sabse bada ho. Tab chhota digit chhapta hai.

**Output.** Ek line: digit, ek space, aur uska count.

> **Note:** Aapne abhi lists nahi padhi hain, aur yahan list ki zarurat bhi nahi. 10 alag counters chal jaate, par code lamba ho jaata aur aasani se toot-ta. Ek counter, har digit ke liye dobara use kiya hua, kaafi hai.

## Hal tak pahuncho

Socho Rehana haath se kaise karti. Wo ek saath 10 tallies nahi rakhti. Wo pehle ticket me 0 dhoondhti, phir 1, phir 2, aise aage, aur ab tak ka best digit yaad rakhti. Ye `d` par 0 se 9 tak ek bahar wala loop hai, aur uske andar digit chapter ka "ek digit gino" loop.

**Udaharan 1:** `n = 5155121` → `1 3`

Kyun ye example? Ye pehla sample hai. Digits 1 aur 5 dono 3 baar aate hain. Loop 5 se pehle 1 se milta hai, isliye strict `>` ke saath 1 hi rehta hai. `>=` ke saath 5 jagah le leta hai aur jawab `5 3` ban jaata hai.

**Udaharan 2:** `n = 1000000000000000000` → `0 18`

Kyun ye example? Ye doosra sample aur sabse bada input hai. Isme 64 bits chahiye. Ye ye bhi dikhata hai ki number ke beech aur end ke zero bhi baaki digits ki tarah gine jaate hain.

**Udaharan 3:** `n = 0` → `0 1`

Kyun ye example? Ye sabse chhota input hai. `while (m > 0)` ke saath andar wala loop kabhi nahi chalta, har count 0 rehta hai, aur code `0 0` chhaapta hai. Do-while loop pehle aakhri digit dekhta hai aur test baad me karta hai, isliye 0 ko uska ek digit milta hai.

**Udaharan 4:** `n = 7070707` → `7 4`

Kyun ye example? Digit 0 pehle gina jaata hai aur 3 baar aata hai. Agar copy `m` sirf ek baar bane, to 0 wala loop use 0 bana deta hai, aur baad ka koi digit nahi milta. Jawab galti se `0 3` hi reh jaata.

| d | 5155121 me count | is d ke baad best |
|---|---|---|
| 0 | 0 | 0, 0 |
| 1 | 3 | 1, 3 |
| 2 | 1 | 1, 3 |
| 5 | 3 | 1, 3 (tie, zyada nahi) |

**Observations.**

- Andar wala loop `n` ke har digit ke liye ek baar chalta hai, yaani zyada se zyada 19 baar. Bahar wala loop 10 baar chalta hai. Kul milakar 200 se kam steps.
- Bahar wala loop 0 se upar jaata hai, isliye "pehla best rakho" aur "chhota digit rakho" ka matlab ek hi hai.
- `best_c` ko `-1` se shuru karne se digit 0 pehla best ban sakta hai, chahe uska count 0 ho.

### Brute force

`n` ko text me badlo, aur `0` se `9` tak har character ke liye language ke count function se gino ki wo kitni baar aata hai. Best ko strict `>` se rakho.

```text
s ← n written as text
best ← none
FOR each character ch from "0" to "9":
    c ← how many times ch appears in s
    IF best is none OR c > count of best:
        best ← (ch, c)
PRINT best
```

Ye sahi aur chhota hai. Par isme text tools lagte hain, jo course me baad me aate hain. Hum ise sirf asli solution jaanchne ke liye use karte hain.

### Optimal

```text
best_d ← 0
best_c ← -1
FOR d FROM 0 TO 9:
    m ← n                    (a fresh copy for this digit)
    c ← 0
    DO:
        IF m % 10 = d: c ← c + 1
        m ← m / 10
    WHILE m > 0
    IF c > best_c:
        best_d ← d
        best_c ← c
PRINT best_d, best_c
```

**Ek galat mod: `m = n` ko `for` loop ke upar likhna.** Pehla round, digit 0 ke liye, sahi hai. Par wo `m` ko 0 par chhod deta hai. Uske baad do-while 0 ko ek baar dekhta hai aur kuch nahi paata. Program tab 0 aur zero ki ginti chhaapta hai. Bina zero wala ticket, jaise pehla sample, `0 0` deta hai.

> **Note:** Har variable se poochho: "ye bahar wale loop ke ek round ka hai, ya poore program ka?" `m` aur `c` ek round ke hain, isliye wo us round ki shuruaat me set hote hain. `best_d` aur `best_c` poore program ke hain, isliye wo loop ke upar ek baar set hote hain.

## Code likho

Submit karne se pehle ye jaancho:

- Kya `n` aur `m` 64-bit hain (`long long`, `long`, JavaScript me `BigInt`)?
- Kya `m = n` `d` loop ke andar, `c = 0` ke paas likha hai?
- Kya andar wala loop do-while hai, taaki `n = 0` ek digit gine?
- Kya update `c > best_c` hai, `c >= best_c` nahi?
- Kya `best_c` `-1` se shuru hota hai?
- Kya samples `1 3` aur `0 18` chhaapte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:lucky-digit-dry-run]]

| d | shuruaat me m | end me c | best_d, best_c |
|---|---|---|---|
| 0 | 5155121 | 0 | 0, 0 |
| 1 | 5155121 | 3 | 1, 3 |
| 5 | 5155121 | 3 | 1, 3 |
| 9 | 5155121 | 0 | 1, 3 |

"Shuruaat me m" wala column har row me same hai. Yahi nayi copy ka kaam hai.

**Time complexity (samay) kya hai?** O(10 × digits): 10 digits me se har ek ke liye andar wala loop `n` ke har digit par ek baar chalta hai. Zyada se zyada 19 digits ke saath ye lagbhag 190 steps hain. Space O(1) hai: sirf `m`, `c`, `best_d` aur `best_c`.

**Mazedaar observations.**

- Number ke daayein end se ginna (`% 10` se) kisi count ko nahi badalta. Yahan digits ka order maayne nahi rakhta.
- Jawab wala count hamesha kam se kam 1 hota hai, kyunki lucky digit `n` me aata hai.
- Jis ticket me har digit alag ho, jaise 9876543210, har count 1 hai aur tie rule 0 deta hai.

**Aam galtiyan.**

- Copy `m = n` sirf ek baar banana.
- `>=` use karna aur tie par bade digit ko jeetne dena.
- `while (m > 0)` use karna aur `n = 0` ke liye `0 0` chhaapna.
- `n` ko `int` me padhna, jo 3000000000 nahi rakh sakta.

> **Note:** Jab loop kisi variable ko badalta hai, jaise `m /= 10`, to poochho ki loop khatam hone par usme kya hai. Yahan 0 hai. Baad ka koi bhi code jise number dobara chahiye, use `n` se shuru karna hoga, `m` se nahi.

**Related problems.** `count-a-digit` ek diya hua digit ginta hai, jo hamara andar wala loop hai. `largest-and-smallest-digit` digits par chalte hue ek best value rakhta hai. `digits-last-to-first` `% 10` aur `/ 10` wali chaal akele dikhata hai.

**Interview follow-up.** Agar ticket 10^5 digits tak ka text ho to? Tab wo kisi number type me nahi aata. Aap characters par chaloge, aur har digit ka ek counter rakhoge, aur 10 counters ki list isi ke liye hoti hai. Lists aap jald hi padhoge.

**Har round ek counter, har round nayi copy `m = n`, number 0 ke liye do-while, aur tie rule ke liye strict `>`.**
