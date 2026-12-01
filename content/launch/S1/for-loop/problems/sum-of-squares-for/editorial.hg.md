## Samasya

**Ek santre ke pyramid me `n` square layers hain (1 ≤ n ≤ 10^6). Layer `i` me `i × i` santre hain. Kul santre, yaani 1² + 2² + … + n², ek 64-bit number ki tarah chhapo.**

```text
Input:  4
Output: 30
```

For chapter ka ye pehla counting loop hai jahan answer ka size sach me maayne rakhta hai. Loop khud 2 line ka hai. Dhyaan 3 chhote faislon me lagta hai: loop kahan se shuru hota hai, kahan rukta hai, aur dabbe kitne bade hain.

## Samasya samjho

**Input.** Ek poora number `n`, layers ki ginti. Starter ne ise pehle hi padh liya hai.

- Kya `n` 1 ho sakta hai? **Haan.** Tab sirf upar wala santra hai, aur answer 1 hai.
- Kya layer `n` shaamil hai? **Haan.** Sabse neeche wali layer `n × n` hai, aur wahi sabse badi hai. Use chhod dena yahan sabse aam bug hai.
- Answer kitna bada ho sakta hai? `n = 10^6` ke liye ye 333333833333500000 hai, lagbhag 3.3 × 10^17. Ye 2^31 − 1 = 2147483647 se bahut upar hai, jo sabse bada `int` hai.

**Output.** Ek line me ek number: kul jod. Na comma, na shabd.

**Process.** 1 se `n` tak har layer ke liye, uska square ek chalte hue total me jodo.

> **Note:** "`n` tak" ka matlab hai `n` bhi gina jaata hai. Loop likhne se pehle uske rounds gino: `for (i = 1; i <= n; i++)` `n` rounds chalta hai, har layer ka ek. `i < n` ke saath ye sirf `n − 1` chalta hai.

## Hal tak pahuncho

Chalo pehle kuch pyramids haath se jodte hain.

**Udaharan 1:** `4` → `30`

Kyun ye example? Ye pehla sample hai aur itna chhota hai ki har layer dikhe: 1 + 4 + 9 + 16 = 30. Agar tumhara loop `n` se pehle ruk jaaye, to 1 + 4 + 9 = 14 milta hai. To ye ek example hi `i < n` wali galti pakad leta hai.

**Udaharan 2:** `7` → `140`

Kyun ye example? Ye doosra sample hai. Layers 1, 4, 9, 16, 25, 36 aur 49 hain. Ek ek karke jodne par total 1, 5, 14, 30, 55, 91, 140 banta hai. Dekho ki 4 layers ke baad total phir se 30 hai: har round bas pichhle round par banta hai.

**Udaharan 3:** `1861` → `2150145431`

Kyun ye example? Ye pehla `n` hai jahan total `int` me nahi aata. `n = 1860` par total 2146682110 hai, 2147483647 se zara neeche. Ek aur layer, 1861 × 1861 = 3463321, use paar kara deti hai. Yahan `int` total ghoom kar negative number ban jaata.

**Udaharan 4:** `46341` → `33173325228471`

Kyun ye example? Yahan doosra jaal khulta hai. 64-bit total ke saath bhi, agar `i` ek `int` hai, to `i * i` pehle `int` me hi nikalta hai. Aur 46341 × 46341 = 2147488281 hai, jo 2147483647 se zara upar hai. To square khud hi jodne se pehle ghoom jaata hai.

**Observations.**

- Term number hi loop variable hai: layer `i` jodti hai `i * i`. Ye ek series hai, bilkul 1 + 2 + … + n jaisi, bas squares ke saath.
- Total sirf badhta hai, isliye overflow tabhi ho sakta hai jab total bada ho jaaye. Chhote `n` wale tests ise kabhi nahi dikhayenge.
- 32 bits 2 jagah toot sakte hain: total me, aur product `i * i` me. Dono 64-bit hone chahiye.

### Brute force

Ek bilkul seedha tareeka hai har layer ko row by row banana. Layer `i` me `i` rows hain, aur har row me `i` santre. To har layer ke liye hum total me `i` ko `i` baar jodte hain, aur kabhi guna karte hi nahi.

```text
total ← 0
FOR i FROM 1 TO n:
    FOR row FROM 1 TO i:
        total ← total + i
PRINT total
```

Ye sahi hai, par ye lagbhag n × n / 2 jod karta hai. `n = 10^6` ke liye ye 5 × 10^11 steps hain, bahut dheema. Isme loop ke andar loop bhi hai, jo agle chapter me aata hai. Hum ise sirf chhote tests par check ki tarah rakhte hain.

### Optimal

Ek loop, har layer par ek guna:

```text
READ n
total ← 0                      (64-bit)
FOR i FROM 1 TO n:             (i is 64-bit too)
    total ← total + i × i
PRINT total
```

Ye `n` rounds hain, yaani zyada se zyada 10^6 rounds. Python bhi ye ek second se kaafi kam me kar leta hai.

**Ek galat mod: `int` total.** Ye dono samples paas kar leta hai, aur `n = 1860` tak har test bhi. Phir chupchaap kachra chhaapta hai. `2000` ke liye sahi answer 2668667000 hai, par `int` total ek negative number chhaapta hai. Chhote samples tumhe iske baare me kabhi chetaavni nahi de sakte. Sirf constraints padhna de sakta hai.

**Ek aur galat mod: `i < n`.** Loop lagbhag waisa hi dikhta hai, par sabse neeche wali, sabse badi layer kho jaati hai. `4` ke liye tum 30 nahi, 14 chhaapte ho.

**Teesra galat mod: `long` total ke saath `int` counter.** Java me `long total` ke saath `for (int i = 1; ...)` aur `total += i * i` safe lagta hai. Par right side ek `int` guna `int` hai, isliye ye 32 bits me nikalta hai, ghoom jaata hai, aur uske baad hi `long` banta hai. Counter ko `long` banao (ya `(long) i * i` likho).

> **Note:** 64-bit dabba tabhi madad karta hai jab number nikalte waqt bhi 64-bit ho. `int i` ke saath `long total = i * i;` abhi bhi 32 bits me guna karta hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `total` 0 se shuru hota hai, 1 se nahi?
- Kya loop `i = 1` se shuru hota hai aur `i <= n` use karta hai?
- Kya `total` ek `long long` (C, C++) ya `long` (Java) hai?
- Kya `i * i` 64 bits me nikalta hai, 64-bit `i` ya cast ke saath?
- C me kya tum `%lld` se chhaapte ho? JavaScript me kya tum `BigInt` use karte ho, kyunki answer 2^53 paar karta hai?
- Kya `4` par 30, aur `1861` par 2150145431 chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `4`, par code ka dry run karte hain.

[[visual:sum-squares-dry-run]]

| Step | i | i × i | total |
|---|---|---|---|
| start | – | – | 0 |
| add | 1 | 1 | 1 |
| add | 2 | 4 | 5 |
| add | 3 | 9 | 14 |
| add | 4 | 16 | 30 |

`i = 4` ke baad check `5 <= 4` false hai, loop khatam hota hai, aur 30 chhapta hai.

**Time complexity (samay) kya hai?** O(n): har layer ka ek round, har round me ek guna aur ek jod. Brute force O(n²) hai.

**Space complexity kya hai?** O(1): bas `n`, `i` aur `total`, `n` kitna bhi bada ho.

**Dilchasp observations.**

- Ek seedha formula bhi hai, n × (n + 1) × (2n + 1) / 6. `n = 4` ke liye ye 4 × 5 × 9 / 6 = 30 deta hai. Loop ko check karne ka ye achha tareeka hai, par ye chapter loop hi sikhata hai.
- `n` ka answer `n − 1` ka answer plus `n × n` hai. Isiliye chalta hua total kaam karta hai: har round ko bas pichhla total chahiye.

**Aam galtiyan.**

- `int` total, jo `n = 1861` se tootta hai.
- `i * i` me `int` counter, jo `i = 46341` se tootta hai.
- `i < n`, jo sabse neeche wali layer gira deta hai.
- `total` ko 1 se shuru karna, jo ek extra santra jod deta hai.
- C me `long long` value ke liye `%d`.

> **Note:** Har loop sum ke liye, sabse bade input ka size ek baar haath se socho: answer lagbhag kitna bada ho sakta hai? Use 2147483647 se, aur JavaScript ke liye 2^53 se milao.

**Related problems.** `odd-numbers-between` bhi ek range par loop chalata hai, par 2 ke step aur dhyaan se chune start ke saath. `count-multiples-range` ek range par loop chala kar `if` se ginta hai.

**Interview follow-up.** 1³ + 2³ + … + n³ ka kya? Loop wahi hai, bas `i * i * i` ke saath. Par `n = 10^6` par answer lagbhag 2.5 × 10^23 hai, jo 64 bits me bhi nahi aata. Tab tumhe bade numbers chahiye, ya ek modulus. Hamesha poochho ki answer kitna bada ho sakta hai.

**Total 0 se shuru karo, `<=` ke saath 1 se `n` tak loop chalao, aur total aur square `i * i` dono 64 bits me rakho.**
