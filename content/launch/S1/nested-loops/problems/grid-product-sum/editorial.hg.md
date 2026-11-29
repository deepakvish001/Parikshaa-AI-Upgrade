## Samasya

**Yashoda ke paas kursiyon ki `n` rows hain, har row me `m` kursiyan (1 ≤ n, m ≤ 3000). Row `i` me jagah `j` wali kursi ko `i × j` genda milte hain. Kul genda chhapo. Rows ke liye bahar wala loop, jagahon ke liye andar wala loop, aur 64-bit total use karo.**

```text
Input:  2 3
Output: 18
```

Ye chapter ki pehli problem hai, aur 2 loops ki sabse saaf tasveer hai, ek doosre ke andar. Bahar wala loop ek row chunta hai. Us ek row ke liye andar wala loop har kursi par chalta hai. Phir bahar wala loop agli row par jaata hai, aur andar wala loop phir se kursi 1 se shuru hota hai.

## Samasya samjho

**Input.** 2 poore numbers `n` aur `m`, aapke liye pehle se padhe hue.

- Kya grid hamesha square hai? **Nahi.** `n` aur `m` alag ho sakte hain, jaise `2 3` ya `300 2`. Har row me `m` kursiyan hain, `n` nahi.
- Kul kitni kursiyan hain? `n × m`, zyada se zyada 3000 × 3000 = 9 × 10^6. Har ek par jaane me ek second se bahut kam lagta hai.
- Total kitna bada ho sakta hai? `3000 3000` ke liye ye 20263502250000 hai, lagbhag 2 × 10^13. 32-bit `int` 2147483647 par ruk jaata hai, lagbhag 2 × 10^9. To total ko 64-bit variable chahiye.
- Kya ek akeli kursi overflow kar sakti hai? Nahi. Sabse badi kursi ko 3000 × 3000 = 9 × 10^6 phool milte hain, jo `int` me aaram se samata hai. Sirf total bada hai.

**Output.** Total wali 1 line.

> **Note:** Type chunne se pehle poochho "jawab kitna bada ho sakta hai?" Yahan har akela number chhota hai, par aise 9 × 10^6 numbers jodne se total bahut bada ban jaata hai.

## Hal tak pahuncho

Socho Yashoda sach me kaise ginegi. Wo row 1 par khadi hokar kursi 1 se kursi `m` tak chalti hai, aur chalte-chalte phool jodti hai. Phir row 2 par jaakar row phir se chalti hai. Wo chalna andar wala loop hai, aur "agli row par jao" bahar wala loop.

**Udaharan 1:** `2 3` → `18`

Kyun ye example? Ye pehla sample hai, aur isme `n`, `m` ke barabar nahi. Row 1 se 1 + 2 + 3 = 6 aur row 2 se 2 + 4 + 6 = 12 milte hain. Agar andar wala loop galti se `n = 2` par ruk jaata, to har row me 2 kursiyan hotin aur jawab 3 + 6 = 9 aata.

**Udaharan 2:** `4 1` → `10`

Kyun ye example? Ye doosra sample hai. Har row me 1 kursi ke saath, andar wala loop bahar wale loop ke har round me bilkul ek baar chalta hai. Jawab bas 1 + 2 + 3 + 4 hai.

**Udaharan 3:** `5 5` → `225`

Kyun ye example? Square grid, jahan dono loops ka size same hai. Har row `i` me `i × 15` hai, kyunki 1 + 2 + 3 + 4 + 5 = 15, to total 15 + 30 + 45 + 60 + 75 = 225 hai. Dhyan do ki 225 = 15 × 15.

**Udaharan 4:** `3000 3000` → `20263502250000`

Kyun ye example? Ye sabse bada input hai. Total 2147483647 ko tab hi paar kar leta hai jab lagbhag paanchva hissa rows hi hui hoti hain, isliye `int` total kachra deta hai.

| Input | Row totals | Total |
|---|---|---|
| 2 3 | 6, 12 | 18 |
| 4 1 | 1, 2, 3, 4 | 10 |
| 5 5 | 15, 30, 45, 60, 75 | 225 |

**Observations.**

- Har row total, wahi sum 1 + 2 + ... + m ka `i` guna hai. Row 2 bilkul row 1 ka 2 guna hai.
- Jodne ka kram fark nahi daalta. Pehle rows ya pehle columns, total same hai.
- Total ek baar banta hai aur sirf badhta hai. Wo kabhi reset nahi hota.

### Brute force

Har kursi par jao. Problem yahi tareeka maangti hai, aur ye kaafi tez hai: zyada se zyada 9 × 10^6 additions.

```text
READ n, m
total ← 0                      (64-bit)
FOR i FROM 1 TO n:
    FOR j FROM 1 TO m:
        total ← total + i × j
PRINT total
```

Andar wala loop har `i` ke liye poora chalta hai. To line `total ← total + i × j` kul `n × m` baar chalti hai.

### Optimal

Pehla observation use karo. Row `i` me `i × S` hai, jahan `S = 1 + 2 + ... + m = m(m + 1) / 2`. Saari rows jodne par `(1 + 2 + ... + n) × S` milta hai, yaani

```text
total = n(n + 1) / 2 × m(m + 1) / 2
```

`2 3` ke liye: 3 × 6 = 18. `3000 3000` ke liye: 4501500 × 4501500 = 20263502250000. Isme koi loop nahi chahiye, aur ye aapke loop wale jawab ka badhiya check hai. Par is chapter ki baat loop ke andar loop hai, isliye neeche ka code 2 loops use karta hai.

**Ek galat mod: total ko galat jagah reset karna.** Kuch log bahar wale loop ki shuruaat me `total = 0` likh dete hain, "har row naye sire se shuru karne ke liye". Par tab har nayi row apne se pehle ki saari rows phenk deti hai. `2 3` ke liye program 12 chhapta hai, sirf aakhri row. Bahar wale loop ke andar ki line har row me ek baar chalti hai; dono loops se pehle wali line kul ek baar. Total doosri tarah ka hona chahiye.

> **Note:** Nested loop ki har line ke liye poochho "ye kitni baar chalti hai?" Dono loops se pehle: ek baar. Bahar wale loop me: `n` baar. Andar wale loop me: `n × m` baar.

## Code likho

Submit karne se pehle ye check karo:

- Kya `total` 64-bit type hai (C aur C++ me `long long`, Java me `long`)?
- Kya `total = 0` ek baar, dono loops se pehle, likha hai?
- Kya bahar wala loop `i` ko 1 se `n` tak `<=` ke saath chalata hai?
- Kya andar wala loop `j` ko 1 se `m` tak chalata hai, `n` tak nahi?
- Kya print dono loops ke baad hai, unke andar nahi?
- Kya `2 3` aur `4 1` par 18 aur 10 chhapta hai?

C me `long long` ko `%lld` se chhapo. JavaScript me normal Number chalega, kyunki 2 × 10^13, 2^53 se bahut neeche hai.

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `2 3` par code ka dry run karte hain.

[[visual:grid-product-dry-run]]

| i | j | i × j | total |
|---|---|---|---|
| 1 | 1 | 1 | 1 |
| 1 | 2 | 2 | 3 |
| 1 | 3 | 3 | 6 |
| 2 | 1 | 2 | 8 |
| 2 | 2 | 4 | 12 |
| 2 | 3 | 6 | 18 |

Program `18` chhapta hai. Dekho kaise `i` ke 2 hote hi `j` wapas 1 par aa jaata hai: andar wala loop har row ke liye phir se shuru hota hai.

**Time complexity (samay) kya hai?** Andar ki line `n × m` baar chalti hai, to time O(n × m) hai. Zyada se zyada ye 9 × 10^6 steps hain, jo Python me bhi ek second se bahut kam lete hain. Shortcut O(1) hai.

**Space complexity kya hai?** O(1): bas `n`, `m`, `i`, `j` aur total.

**Dilchasp observations.**

- `n m` ka total `m n` ke total ke barabar hai. Rows aur jagahon ko badalne se sum nahi badalta.
- Total hamesha 2 triangle numbers ka product hota hai, jaise 1, 3, 6, 10, 15.

**Aam galtiyan.**

- `int` total, jo bade grids par wrap ho jaata hai.
- Andar wala loop `m` ki jagah `n` par rukna. Ye har square test pass karta hai aur baaki me fail.
- Bahar wale loop ke andar `total = 0`, to sirf aakhri row ginti me aati hai.
- Andar wale loop me print karna, jo har kursi par running total chhap deta hai.

> **Note:** Hamesha aisa grid test karo jisme `n` aur `m` alag hon. Square grid 2 sizes ki koi bhi gadbad chhupa leta hai.

**Related problems.** `sum-of-squares-for` 1 loop par jodta hai. `row-sums-times-table` 1 grand total ki jagah har row ka total chhapta hai. `triplets-fixed-sum` choices ginne ke liye 2 loops use karta hai.

**Interview follow-up.** Agar har kursi ko `i + j` phool milte to? Loop wahi rahega, andar `i + j` ke saath. Shortcut ke liye, row `i` ki har `m` jagah `i` ek baar jodti hai, aur har row 1 + 2 + ... + m ek baar jodti hai, to total `m × n(n + 1) / 2 + n × m(m + 1) / 2` hai.

**Total ko dono loops se pehle ek baar banao, `m` tak chalne wale andar ke loop me `i × j` jodo, aur total ko 64-bit variable me rakho.**
