## Samasya

**Pemba `T` numbers bolta hai (1 ≤ T ≤ 10^5). Har number `n` −10^18 aur 10^18 ke beech hai, aur negative bhi ho sakta hai. Har ek ke liye `EVEN` ya `ODD` apni line me chhapo.**

```text
Input:  4
        7
        10
        0
        -3
Output: ODD
        EVEN
        EVEN
        ODD
```

Har case ke andar ka test code ki ek line hai. Par uske aas paas 2 jaal hain. Pehla, negative numbers par `%` ka sign. Doosra, ek loop jo ek round kam chalta hai.

## Samasya samjho

**Input.** Line 1 me `T` hai. Phir `T` lines aati hain, har ek me 1 number `n`. Starter khaali hai, isliye `T` aur har `n` aap khud padhte ho.

- Kya `n` 0 ho sakta hai? **Haan.** 0 even hai, kyunki 0 = 2 × 0.
- Kya `n` negative ho sakta hai? **Haan.** −3 odd hai aur −8 even. Sign jawab nahi badalta.
- Kya `n` ek `int` me aata hai? **Nahi.** Ye 10^18 ho sakta hai, isliye `long long` (C, C++) ya `long` (Java) chahiye. JavaScript me `BigInt` chahiye, kyunki 10^18, 2^53 se zyada hai.
- Kitni lines chhapni hain? Bilkul `T`, input ke order me.

**Output.** `T` lines, har ek me word `EVEN` ya `ODD`, capital letters me.

> **Note:** C, C++, Java aur JavaScript me `%` ka result left wale number ka sign leta hai. To `-3 % 2` ka matlab `-1` hai, `1` nahi. Python alag hai: wahan `-3 % 2` ka jawab `1` hai.

## Hal tak pahuncho

Number even tab hai jab 2 se divide karne par koi remainder na bache. To `n % 2 == 0` test karo. Agar ye true hai to `EVEN` chhapo, warna `ODD`. Ye test negative numbers ke liye bhi safe hai: `-8 % 2` ka jawab `0` hai aur `-3 % 2` ka `-1`, jo 0 nahi hai.

Test ko usi skeleton me rakho: `T` padho, phir `T` baar dohraao.

**Udaharan 1:** `T = 4`, numbers `7 10 0 -3` → `ODD EVEN EVEN ODD`

Kyun ye example? Ye pehla sample hai. Isme 0 hai, jo even hai, aur −3, ek negative odd number. Jo program `n % 2 == 1` test karta hai, wo −3 ke liye `EVEN` chhaapta hai, kyunki wahan `n % 2` ka jawab `-1` hai.

**Udaharan 2:** `T = 3`, numbers `1000000000000000000`, `-999999999999999999`, `-8` → `EVEN ODD EVEN`

Kyun ye example? Ye doosra sample hai. Pehle 2 numbers bounds ke kinare par hain aur 64 bits maangte hain. −8 dikhata hai ki negative even number ka remainder 0 aata hai.

**Udaharan 3:** `T = 1`, number `-1` → `ODD`

Kyun ye example? Ye size me sabse chhota negative odd number hai. `T = 1` ke saath, jo loop `T − 1` baar chalta hai wo bilkul nahi chalta aur kuch nahi chhaapta.

| n | C++ me `n % 2` | Python me `n % 2` | Jawab |
|---|---|---|---|
| 7 | 1 | 1 | ODD |
| 0 | 0 | 0 | EVEN |
| -3 | -1 | 1 | ODD |
| -8 | 0 | 0 | EVEN |

**Observations.**

- Test `n % 2 == 0` har language me same result deta hai. Test `n % 2 == 1` nahi deta.
- Sirf aakhri digit faisla karta hai. 1000000000000000000 ka aakhri digit 0 hai, isliye ye even hai.
- Har case 1 number aur 1 word hai, to har case ka kaam same aur chhota hai.

### Brute force

Text ko number me badlo hi mat. Uska aakhri character dekho. Agar wo `0 2 4 6 8` me se ek hai, to number even hai; warna odd. Minus sign hamesha aage hota hai, isliye wo kabhi beech me nahi aata.

```text
READ T
REPEAT T TIMES:
    READ the line s
    last ← the last character of s
    IF last is 0, 2, 4, 6 or 8 THEN PRINT "EVEN"
    ELSE PRINT "ODD"
```

Ye sahi hai aur kabhi overflow nahi hota. Par ye numbers par nahi, text par kaam karta hai, aur line ke end ke spaces ka dhyaan rakhna padta hai.

### Optimal

```text
READ T
REPEAT T TIMES:
    READ n              (64-bit)
    IF n % 2 == 0 THEN PRINT "EVEN"
    ELSE PRINT "ODD"
```

**Ek galat mod: `if (n % 2 == 1) ODD else EVEN`.** Ye samples ke har number par chalta hai, sirf −3 ko chhod kar. −3 ke liye C++ me `n % 2` ka jawab `-1` hai, to test fail hota hai aur program `EVEN` chhaapta hai. Har negative odd number isi tarah galat hota hai. Test ulta karo aur `n % 2 == 0` poochho, ya odd ke liye `n % 2 != 0`.

**Ek aur galat mod: `for (int tc = 1; tc < t; tc++)`.** Ye 2 loop styles mila deta hai. 1 se shuru karne par `<= t` chahiye; 0 se shuru karne par `< t`. 1 aur `< t` ke saath loop `T − 1` baar chalta hai. Aakhri number kabhi padha nahi jaata aur aakhri line gayab hoti hai.

> **Note:** Ek loop form chuno aur har jagah wahi use karo: `for (int tc = 1; tc <= t; tc++)` ya `while (t--)` (Java: `while (t-- > 0)`). Phir use `T = 1` se check karo: ise bilkul ek baar chalna chahiye.

## Code likho

Submit karne se pehle ye check karo:

- Kya `n` 64-bit hai (`long long`, `long`, `BigInt`)?
- Kya test `n % 2 == 0` (ya `!= 0`) hai, kabhi `== 1` nahi?
- Kya loop bilkul `T` baar chalta hai? Dimaag me `T = 1` ke saath chala kar dekho.
- Kya words capital letters me hain, `EVEN` aur `ODD`, har line me ek?
- C++ me, kya aapne 2 fast I/O lines jodi aur `"\n"` use kiya? `T = 10^5` par ye maayne rakhta hai.
- Kya 2 samples 4 lines aur 3 lines chhaapte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:even-odd-dry-run]]

| tc | n | `n % 2` | Chhapa |
|---|---|---|---|
| 1 | 7 | 1 | ODD |
| 2 | 10 | 0 | EVEN |
| 3 | 0 | 0 | EVEN |
| 4 | -3 | -1 | ODD |

Python me aakhri row me `n % 2` ka jawab 1 hai, par test `== 0` wahi jawab deta hai.

**Time complexity (samay) kya hai?** O(T): har case me ek read, ek `%` aur ek print. Brute force bhi O(T) hai, kyunki line padhne ke baad wo har case me ek character dekhta hai.

**Space complexity kya hai?** Input ke alawa O(1). Ek case se agle case tak kuch nahi rakha jaata.

**Interesting observations.**

- C aur C++ me `n & 1` bhi odd aur even me fark batata hai, aur har odd number ke liye 1 deta hai, negative ke liye bhi. Bit tricks baad ke chapter me aayenge; yahan `n % 2 == 0` kaafi saaf hai.
- Worst case me input lagbhag 2 MB ka ho sakta hai, isliye dheema reading (Java `Scanner`, fast I/O lines ke bina C++) asli time le sakta hai.

**Common mistakes.**

- Odd ke liye `n % 2 == 1`, jo negative numbers par fail hota hai.
- Aisa loop jo `T − 1` ya `T + 1` baar chale.
- `int n`, jo 10^18 nahi rakh sakta.
- `EVEN` ki jagah `Even` ya `even` chhaapna.

> **Note:** Apne tests me hamesha ek negative odd number jodo. Sabse common galti isi case ko galat karti hai.

**Related problems.** `even-or-odd-token` pichhle chapter se is idea ka ek-case wala version hai. `t-cases-rectangle-area` wahi `T` shape use karti hai, andar ek product ke saath. `t-cases-sum-of-list` har case ko numbers ki ek list deti hai.

**Interview follow-up.** C++ me `n` ka 2 se remainder 0 ya 1 ke roop me kaise chhapoge, negative `n` ke liye bhi? `((n % 2) + 2) % 2` use karo. Ye `-1` ko `1` bana deta hai aur 0 aur 1 ko waisa hi chhodta hai. Yahi trick kisi bhi divisor ke liye chalti hai.

**`n % 2 == 0` test karo, kabhi `n % 2 == 1` nahi, `n` ko 64 bits me rakho, aur loop bilkul `T` baar chalao.**
