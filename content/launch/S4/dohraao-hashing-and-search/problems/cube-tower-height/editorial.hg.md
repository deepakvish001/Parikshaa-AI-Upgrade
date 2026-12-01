## Samasya

**`q` numbers `N` (`10^18` tak) me se har ek ke liye sabse bada `k` dhoondho jiske liye `1^3 + 2^3 + ... + k^3 ≤ N`.**

```
Input:
2
8
36

Output:
1
3
```

1 cube ko 1 block chahiye. 2 cubes ko `1 + 8 = 9` blocks chahiye, jo 8 se zyada hai, to `N = 8` ke liye jawab 1 hai. 3 cubes ko `1 + 8 + 27 = 36` blocks chahiye, theek 36, aur 4 cubes ko `36 + 64 = 100`, to `N = 36` ke liye jawab 3 hai.

## Samasya samjho

Turant code par mat koodo. Pehle jin numbers ke saath kaam kar rahe hain unhe naam dete hain.

`S(k) = 1^3 + 2^3 + ... + k^3` likho, yaani `k` cubes ki meenar ko kitne blocks chahiye. Pehli kuch values ye hain:

```
k:     1   2   3    4    5    6    7     8     9    10
S(k):  1   9  36  100  225  441  784  1296  2025  3025
```

Har order ke liye hume **sabse bada `k` chahiye jiske liye `S(k) ≤ N`**. Cube jodne se hamesha blocks badhte hain, to `S(1) < S(2) < S(3) < ...`. Fit hone wali meenarein `k = 1, 2, ...` jawab tak hain, aur har oonchi meenar fit nahi hoti.

Numbers bahut bade ho sakte hain. `N` `10^18` tak jaata hai, jo 32-bit `int` (lagbhag `2.1 · 10^9`) me nahi aata par 64-bit `long long` ya `long` (lagbhag `9.2 · 10^18`) me aata hai. `k` kitna bada ho sakta hai? Hum dekhenge ki `N = 10^18` ka jawab 44720 hai, to `k` khud chhota hai. Khatra un **beech ke numbers** me hai jo hum raaste me compute karte hain.

Program ka dhaancha:

```
read q -> for each N: find the largest k with S(k) <= N -> print k
```

> **Note:** Jab input `10^18` ke paas ho sakta hai, to apne plan ke har multiplication ko dekho aur poochho: "kya ye product `9.2 · 10^18` paar kar sakta hai?" Input 64 bits me aane ka matlab ye nahi ki tumhare formulas bhi aate hain.

### Input ke baare me sawaal

- Kitne orders? **1 se `4 · 10^4` tak.** Har ek ka jawab alag se diya jaata hai.
- `N` kitna bada? **1 se `10^18` tak.** Use 64-bit type me padho.
- Kya `N` tak hamesha theek pahuncha ja sakta hai? **Nahi.** Zyaadatar `N` `S` ki 2 values ke beech hote hain.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** `N ≥ 1 = S(1)`, to kam se kam 1 cube fit hota hai.
- Jawab kitna bada ho sakta hai? **44720,** `S(44720) = 999923121477633600` se `10^18` tak ke `N` ke liye.
- Agar `N` theek `S(k)` ho to? **Tab `k` fit hota hai.** Shart `≤` hai, `<` nahi.

## Hal tak pahuncho

Ye checkpoint problem hai, to statement nahi batata ki kaun sa tool use karna hai. Clues ki list banate hain.

- **"sabse bada `k` jiske liye ... zyada se zyada `N`"**: hume wo **aakhri** value chahiye jiske liye ek haan/na test sach hai.
- **`k` cubes ki meenar fit hoti hai, to har chhoti meenar bhi fit hoti hai**: `k` badhne par test "kya `k` fit hota hai?" **sach, sach, ..., sach, jhooth, jhooth, ...** hai. Sirf ek baar badalne wala test bilkul wahi hai jo **answer par binary search** ko chahiye.
- **"`10^18` tak bada"**: 64-bit numbers, aur chetaavni ki har product ko overflow ke liye check karo.
- **`q` `4 · 10^4` tak orders**: har order tez hona chahiye, to hum har order ke liye `k` ko ek ek karke upar nahi chala sakte, jaise hum ginenge.
- Ek jaana maana formula bhi hai: **`S(k) = (k(k + 1) / 2)^2`**, `1 + 2 + ... + k` ka square. Check karo: `S(3) = 36 = 6^2` aur `1 + 2 + 3 = 6`. Ye loop ki jagah O(1) me `S(k)` deta hai.

To clues is taraf ishaara karte hain: **fit hone wale aakhri `k` ke liye binary search, `S(k) ≤ N` ke O(1), overflow-safe test ke saath**. Pehle kuch cases haath se karte hain.

**Example 1:** `N = 8` → 1 aur `N = 36` → 3.

**Kyun ye example?** 8 `S(2) = 9` se theek neeche hai, aur 36 theek `S(3)` hai. Ye `≤` ki dono taraf check karta hai.

**Example 2:** `N = 1, 9, 35, 10^18` → `1, 2, 2, 44720`.

**Kyun ye example?** Isme sabse chhota `N` hai, ek exact value, exact value se 1 kam value, aur sabse bada `N`. Aakhri wala 64-bit numbers aur 44720 tak pahunchne wali search range ko zaroori banata hai.

**Example 3:** `N = 999923121477633600` → 44720 aur `N = 999923121477633599` → 44719.

**Kyun ye example?** `10^18` ke paas 2 values me 1 ka farak hai. `double` sirf lagbhag 16 significant digits rakhta hai, to wo dono ko same number ki tarah store karta hai. Jo bhi solution floating-point square roots use karta hai wo dono ka same jawab deta hai, aur unme se 1 galat hai.

Example 1 ko sabse seedhe idea se haath se karte hain, pehle cube se:

- `N = 8`: `1^3 = 1` jodo, total 1, fit. Agla `2^3 = 8` hai, total 9 hoga, 8 se zyada. Ruko: `k = 1`.
- `N = 36`: totals 1, 9, 36, sab zyada se zyada 36. Agla `4^3 = 64` hai, total 100 hoga. Ruko: `k = 3`.

Observations:

- **`S(k)` bahut tez badhta hai,** lagbhag `k^4 / 4` ki tarah. To jawab chhota rehta hai: lagbhag `(4N)^(1/4)`, jo `N = 10^18` ke liye 44720 hai.
- **Test "fit" jawab tak sach hai aur uske baad jhooth.** Ye monotone test hai.
- **`S(k)` ek perfect square hai, `t^2` jahan `t = k(k + 1) / 2`.** `k = 44720` ke liye `t` 999961560 hai, `10^9` se kam.

Formula aata kahan se hai? Table phir se dekho: `S(1) = 1 = 1^2`, `S(2) = 9 = 3^2`, `S(3) = 36 = 6^2`, `S(4) = 100 = 10^2`. Numbers 1, 3, 6, 10 hain `1`, `1 + 2`, `1 + 2 + 3`, `1 + 2 + 3 + 4`. Induction se chhota sa proof: agar `S(k - 1) = T(k - 1)^2` jahan `T(k) = k(k + 1) / 2`, to `T(k)^2 - T(k - 1)^2 = (T(k) - T(k - 1)) · (T(k) + T(k - 1)) = k · k^2 = k^3`, kyunki `T(k) - T(k - 1) = k` aur `T(k) + T(k - 1) = k^2`. To cube `k^3` jodna `T(k - 1)^2` ko `T(k)^2` bana deta hai. Contest me ise prove karne ki zaroorat nahi, par kisi bhi formula par bharosa karne se pehle use table ki 3 ya 4 rows par check karna, jaise humne abhi kiya, achhi aadat hai.

### Brute force

Seedha tareeka cubes jodta hai jab tak agla fit na ho.

```
for each N:
    k = 0, total = 0
    while total + (k + 1)^3 <= N:
        k = k + 1
        total = total + k^3
    print k
```

Ye sahi hai: ye us pehle cube par rukta hai jo fit nahi hoga, to `k` aakhri fit hone wala hai. Numbers safe rehte hain, kyunki `total ≤ N ≤ 10^18` aur agla cube zyada se zyada lagbhag `9 · 10^13` hai.

Kitna dheema? `N = 10^18` ke liye ye 44720 steps leta hai, aur `4 · 10^4` orders ho sakte hain, to lagbhag **1.8 · 10^9 steps**. C++ me ye mushkil se pass ya mushkil se fail ho sakta hai, aur Python me bahut dheema hai. Yahi hamara `brute.py` hai, jo chhote tests par chalta hai.

### Optimal

Hum **fit hone wala aakhri `k`** dhoondhte hain, closed template ke saath.

1. **Range.** Jawab kam se kam 1 hai, aur zyada se zyada `N`, kyunki `k` cubes ko kam se kam `k` blocks chahiye. Ye `2 · 10^6` se bhi kam hai, kyunki `S(2 · 10^6)` lagbhag `4 · 10^24` hai, `10^18` se bahut zyada. To `lo = 1` aur `hi = min(N, 2 · 10^6)`.
2. **Loop.** Jab tak `lo <= hi`: `mid = lo + (hi - lo) / 2` lo. Agar `mid` fit hota hai, `ans = mid` save karo aur oonchi meenar dhoondhne ke liye `lo = mid + 1` karo. Warna `hi = mid - 1` karo.
3. **Test.** `t = mid · (mid + 1) / 2`. Hume `t · t ≤ N` chahiye. Hum uski jagah integer division se **`t ≤ N / t`** test karte hain.

`t ≤ N / t` aur `t · t ≤ N` same kyun hain? Positive integers ke liye, `t · t ≤ N` ka matlab real numbers me `t ≤ N / t` hai, aur kyunki `t` poora number hai, ye `t ≤ floor(N / t)` ke barabar hai. Ulti disha me, `t ≤ floor(N / t)` deta hai `t · t ≤ t · floor(N / t) ≤ N`. To 2 tests hamesha sahmat hain, aur doosra kabhi `N` se bada number nahi banata.

Seedhe `t · t` kyun nahi compute karte? Kyunki pehle steps me `mid` `10^6` tak ho sakta hai. Tab `t` lagbhag `5 · 10^11` hai, aur `t · t` lagbhag `2.5 · 10^23`, 64-bit limit se lagbhag 30000 guna bada. Java me product ghoomkar koi bematlab value ban jaata hai, aksar chhota ya negative, aur test bahut oonchi meenar ke liye "fit" keh deta hai. C++ me signed overflow undefined behaviour hai. **Par ye galat jawab deta hai!** Ye sirf bade tests par hota hai, isiliye ise chookna aasaan hai. Seekh: **jab product overflow kar sakta ho, to 1 factor ko division ki tarah doosri taraf le jao.**

`N = 36` ke liye search chalate hain. `lo = 1`, `hi = 36`.

- `mid = 18`: `t = 171`, aur `36 / 171 = 0`, to `171 ≤ 0` jhooth. `hi = 17`.
- `mid = 9`: `t = 45`, `36 / 45 = 0`, jhooth. `hi = 8`.
- `mid = 4`: `t = 10`, `36 / 10 = 3`, jhooth. `hi = 3`.
- `mid = 2`: `t = 3`, `36 / 3 = 12`, `3 ≤ 12` sach. `ans = 2`, `lo = 3`.
- `mid = 3`: `t = 6`, `36 / 6 = 6`, `6 ≤ 6` sach. `ans = 3`, `lo = 4`.
- `lo = 4 > hi = 3`: ruko. Jawab 3 hai.

**Ye sahi kyun hai?** Har step par, jo `k < lo` humne hataye wo fit hote hain aur `ans` unme mila sabse bada hai, aur har `k > hi` fit nahi hota. Test monotone hai, to fit hone wale `mid` ke aage `lo` le jaana aur fail hone wale `mid` ke neeche `hi` le jaana kabhi jawab nahi phenkta. Loop `lo = hi + 1` par khatam hota hai, aur `ans` fit hone wala aakhri `k` hai.

Ab baaki galat mod.

**Doubles ke saath closed form.** `(k(k + 1) / 2)^2 ≤ N` ko seedhe hal karo: `k(k + 1) / 2 ≤ sqrt(N)`, to `k = floor((sqrt(8 · sqrt(N) + 1) - 1) / 2)`. Ye O(1) hai aur zyaadatar tests pass karta hai. Par `double` me 53 bits hain, lagbhag 16 digits. `999923121477633599` aur `999923121477633600` same `double` ban jaate hain, to formula dono ke liye 44720 deta hai, aur pehle ka 44719 hona chahiye. Agar formula chahiye, to exact integer square root nikaalo aur use integer checks se theek karo, `while (r · r > N) r--`, jisme galti karna aasaan hai. Binary search ko floating point bilkul nahi chahiye.

**`ans` ki jagah `lo` print karna.** Jab loop rukta hai, `lo` pehla `k` hai jo fit **nahi** hota, jawab se 1 zyada. Isiliye template alag answer variable rakhta hai: jaise hi pata chale ki `mid` fit hota hai, tum use save kar lete ho, aur tumhe kabhi sochna nahi padta ki `lo` aur `hi` kahan khatam hue.

**Bahut chhoti upari seema.** "`S(k)` lagbhag `k^4` hai, to `k ≤ N^(1/4) = 31623`." Par `S(k)` lagbhag `k^4 / 4` hai, to `k` lagbhag `1.41 · N^(1/4) = 44720` tak pahunchta hai. `hi = 31623` ke saath 31623 se upar ka har jawab kat jaata hai. Jab pakka na ho, `2 · 10^6` jaisi khuli seema chuno aur pakka karo ki wahan test safe rahe; range double karne par search me sirf 1 step badhta hai.

> **Note:** Binary search me dheeli upari seema lagbhag kuch nahi leti: range double karne par 1 step badhta hai. Bahut chhoti tight seema jawab tod deti hai. Safe, khuli `hi` chuno, aur check karo ki us `hi` par tumhara test overflow nahi kar sakta.

**C++: division test ke saath closed search.**

```cpp
long long lo = 1, hi = min(n, 2000000LL), ans = 0;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    long long t = mid * (mid + 1) / 2;
    if (t <= n / t) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
cout << ans << "\n";
```

`mid * (mid + 1)` zyada se zyada lagbhag `4 · 10^12` hai, `long long` me safe. `n / t` safe hai kyunki `t ≥ 1`.

**Java: wahi `long` ke saath.**

```java
long lo = 1, hi = Math.min(n, 2000000L), ans = 0;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    long t = mid * (mid + 1) / 2;
    if (t <= n / t) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
out.append(ans).append('\n');
```

`N` ko `nextLong()` se padho, aur `2000000L` ko `L` ke saath likho, taaki `Math.min` 2 `long` values compare kare.

## Code likho

Submit karne se pehle sanity checks:

- Kya `N` 64-bit type me padha gaya hai?
- Kya range `lo = 1`, `hi = min(N, 2 · 10^6)` hai, taaki jawab 44720 uske andar ho?
- Kya loop `while (lo <= hi)` hai, `mid = lo + (hi - lo) / 2` ke saath?
- Kya tum fit par `ans = mid` save karte ho aur `ans` print karte ho, `lo` nahi?
- Kya test `t <= N / t` hai, kahin bhi `t * t` ke bina?
- Kya program me koi `double`, `sqrt` ya `pow` nahi hai?
- Bahut orders ke saath, kya tum buffer se print karte ho, har line par 1 flush nahi?

[[code-tabs]]

Saare 5 programs har order ke liye wahi closed search chalate hain. C++, Java aur C 64-bit integers use karte hain. Python ke integers kabhi overflow nahi hote, par wo wahi division test use karta hai taaki code baaki se match kare. JavaScript numbers sirf `2^53` tak exact hain, lagbhag `9 · 10^15`, to wo `N` aur search ki har value ke liye `BigInt` use karta hai. Java aur C++ jawab ikattha karke ek baar print karte hain.

## Jaancho aur seekho

Program ko Example 1 par chalate hain aur dekhte hain ki har order ke liye search jawab ki taraf kaise sikudta hai.

[[visual:cube-tower-dry-run]]

`N = 8` ke liye tries 4 aur 2 bahut zyada hain, aur 1 fit hota hai: jawab 1 hai. `N = 36` ke liye tries 18, 9 aur 4 bahut zyada hain, phir 2 aur 3 fit hote hain: jawab 3 hai.

**Time complexity:** O(q · log(2 · 10^6)), har order par lagbhag 21 steps, to `4 · 10^4` orders ke liye `10^6` se kam steps, brute force ke lagbhag `1.8 · 10^9` ke mukable.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Monotone test ke saath "sabse bada `k` jiske liye ..." answer par binary search hai,** chahe koi array nazar na aaye.
- **`S(k)` ka formula har test ko O(1) banata hai.** Uske bina har test ek loop hota.
- **Overflow test me chhupta hai, input me nahi.** `N` 64 bits me aata hai; `t · t` nahi.
- **`10^18` ke paas floating point exact nahi hai.** Integers aur division test exact hain.
- **Answer variable template ko safe banata hai:** `ans` aakhri safalta rakhta hai, aur `lo` kabhi print nahi hota.

Humne ise kaise test kiya:

- Brute force ne, jo cubes ek ek karke jodta hai, har chhota test check kiya.
- Kai `k` ke liye, khaaskar 44720 ke paas, values `S(k) - 1`, `S(k)` aur `S(k) + 1` off-by-one galtiyon aur `double` formula ko pakadti hain.
- Har jagah bade `N` `t * t` overflow ko pakadte hain, kyunki pehla `mid` `10^6` ke paas hai.
- `S(31624)` se upar ki values 31623 ki search seema ko pakadti hain.
- `N = 1`, `2` aur `9` sabse chhote jawab check karte hain.
- `10^18` ke paas `N` wale `4 · 10^4` orders speed check karte hain.

Aam galtiyan:

- `t * t` ya `mid * mid * mid` banana.
- Doubles par `sqrt`, `cbrt` ya `pow` use karna.
- Save kiye jawab ki jagah `lo` ya `hi` print karna.
- Bahut chhoti search seema, ya `N` ke liye default `int` type.
- `mid = (lo + hi) / 2` likhna: yahan ye safe hai, kyunki `lo + hi ≤ 4 · 10^6`, par `lo + (hi - lo) / 2` hamesha safe hai, to use aadat banao.

Is chapter ki related problems: `kth-free-locker` (monotone test pass karne wali aakhri position), `name-boards-from-letter-stock` (counting check ke saath answer par binary search) aur `least-frequent-badge` (1-pass counting ka revision).

Interview follow-ups:

- **Agar `N` `10^36` tak ho sakta?** Jawab lagbhag `1.4 · 10^9` tak pahunchta hai, aur `t` lagbhag `10^18` tak, ab bhi 64 bits me, par `N` ko khud 128 bits ya big-integer type chahiye. Division test ab bhi kaam karta hai.
- **Agar formula se, O(1) me jawab dena ho?** Integer square root se exact `r = floor(sqrt(N))` nikaalo, phir sabse bada `k` jiske liye `k(k + 1) / 2 ≤ r`, phir se exact integer root ke saath. Dono ko kisi bhi floating-point andaaze ke baad integer corrections chahiye.
- **Agar cubes ki jagah squares hote, `1^2 + ... + k^2`?** Wahi search `S(k) = k(k + 1)(2k + 1) / 6` ke saath, overflow se bachne ke liye step by step divide karke test kiya hua.
- **Agar `q` `10^6` hota?** `S(1..44720)` ek baar array me precompute karo aur har order ka jawab us sorted array par binary search se do, ya orders sort karke dono par saath chalo.
- **Agar Lakshmamma chahti ki meenar theek `N` blocks use kare?** Check karo ki `S(ans) == N` hai ya nahi; ye sirf tab hota hai jab `N` kisi triangular number ka perfect square ho.

**Revision card:** aakhri `k` jiske liye `S(k) = (k(k + 1) / 2)^2 ≤ N`: closed binary search `lo = 1`, `hi = min(N, 2 · 10^6)`, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, test `t <= N / t`, fit par `ans = mid`; har order par O(log). Koi `t * t` nahi, koi `double` nahi, `ans` print karo.

**Jab haan/na test ek baar badalta hai, to badlaav ki jagah search karo; aur jab product fit na ho sake, to guna karne ki jagah bhaag do.**
