## Samasya

**Tumhe litres me `n` paani ke changes milte hain (1 ≤ n ≤ 50000), har ek −1000000000 se 1000000000 tak. Har change ke baad ab tak ke saare changes ka total chhapo, har line me ek total. Total ko 64-bit dibbe me rakho.**

```text
Input:  5
        300 -120 0 450 -700
Output: 300
        180
        180
        630
        -70
```

Ye classic running total hai, par har round me ek print ke saath. Loop ek change jodta hai aur turant naya total dikhata hai. 2 jaal hain: "jodo" aur "chhapo" ka order, aur total ka size.

## Samasya samjho

**Input.** Pehli line me `n` hai. Starter ne ise pehle hi padh liya hai. Doosri line me `n` changes hain, jinhe tum loop ke andar padhte ho, har round me ek.

- Kya koi change 0 ho sakta hai? **Haan.** Tab total waisa hi rehta hai, aur tum wahi number phir se chhapte ho.
- Kya total negative ho sakta hai? **Haan.** Agar aane se zyada paani jaata hai, to total 0 se neeche hai. Use minus sign ke saath chhapo.
- Total kitna bada ho sakta hai? Size me 50000 × 1000000000 = 5 × 10^13 tak. Sabse bada `int` 2147483647 hai, lagbhag 2.1 × 10^9. Isliye total ko `long long` (Java me `long`) chahiye.

**Output.** Bilkul `n` lines. Line `k` pehle `k` changes ka sum hai.

**Process.** `total` ko 0 se shuru karo. Har change ke liye: use jodo, phir `total` chhapo.

> **Note:** Har akela change `int` me aa jaata hai, par total nahi. Total ka dibba 64-bit hona chahiye, tab bhi jab padhe jaane wale numbers 32 bits ke liye kaafi chhote hon.

## Hal tak pahuncho

Chalo kuch lists haath se nikaalte hain.

**Udaharan 1:** `300 -120 0 450 -700` → `300`, `180`, `180`, `630`, `-70`

Kyun ye example? Ye pehla sample hai aur isme har tarah ka change hai. 300 aata hai, 120 jaata hai, kuch nahi hilta, 450 aata hai, aur 700 jaata hai. Total −70 par khatam hota hai, start se neeche. 0 ki wajah se lagatar 2 barabar lines aati hain, jo sahi hai.

**Udaharan 2:** `1000000000 1000000000 1000000000` → `1000000000`, `2000000000`, `3000000000`

Kyun ye example? Ye doosra sample hai, aur ye size ke baare me hai. 2000000000 abhi bhi `int` me aata hai, par 3000000000 nahi. `int` total wala program 3rd line par ek galat, negative number chhapta hai. `long long` ke saath ye 3000000000 chhapta hai.

**Udaharan 3:** `-5` → `-5`

Kyun ye example? 1 change par 1 line hai. Jo program jodne se pehle chhapta hai wo yahan 0 chhapega, yaani kisi bhi change se pehle ka total.

**Udaharan 4:** `1000000000 -1000000000 1000000000 -1000000000` → `1000000000`, `0`, `1000000000`, `0`

Kyun ye example? Total sabse bade amount se upar neeche koodta hai. Ye kabhi bada nahi hota, isliye ye size nahi, signs test karta hai. Ye check karta hai ki tum negative numbers sahi jodte ho.

Yahan Udaharan 1 ka trace hai.

| hour | x | total after | printed |
|---|---|---|---|
| 1 | 300 | 300 | 300 |
| 2 | -120 | 180 | 180 |
| 3 | 0 | 180 | 180 |
| 4 | 450 | 630 | 630 |
| 5 | -700 | -70 | -70 |

**Observations.**

- Hour `k` ke baad ka total, hour `k − 1` ke baad ka total plus change `k` hai. Isliye har line ko sirf pichhla total aur ek naya number chahiye.
- Har change ki bilkul ek line hai, isliye output me `n` lines hain. Shuru me 0 ki koi extra line nahi, end me koi line gayab nahi.
- Aakhri line saare changes ka sum hai. Agar tum sirf wahi chhapte, to wo seedha sum wala problem hota.

### Brute force

Seedha tareeka har line ka matlab follow karta hai: "pehle `k` changes ka sum". Har `k` ke liye changes 1 se `k` tak shuru se phir jodo.

```text
READ n and the n changes
FOR k FROM 1 TO n:
    s ← 0
    FOR j FROM 1 TO k:
        s ← s + change j
    PRINT s
```

Isme loop ke andar loop hai, jo agle chapter me aata hai. Ye lagbhag `n × n / 2` additions karta hai, jo `n = 50000` par 1.25 × 10^9 hai. Bahut zyada dheema. Par ye kabhi total dobara use nahi karta, isliye chhote inputs ke liye achha alag check hai.

### Optimal

```text
READ n
total ← 0
FOR i FROM 1 TO n:
    READ x
    total ← total + x
    PRINT total
```

Har round ek change padhta hai, jodta hai, aur chhapta hai. Purana total dobara use hota hai, isliye har line ka kharcha sirf ek addition hai.

**Ek galat mod: jodne se pehle chhapna.** Agar 2 lines ki jagah badal jaye, to pehli chhapi line 0 hoti hai, kuch hone se pehle ka total. Har line ek ghanta late hoti hai, aur asli aakhri total kabhi chhapta hi nahi. Pehle sample par ye `0`, `300`, `180`, `180`, `630` chhapta hai.

**Ek aur galat mod: `int` total.** Ye pehla sample aur bahut saare chhote tests pass kar leta hai. Par jaise hi total 2147483647 paar karta hai, wo ghoom kar ek bada negative number ban jaata hai. Doosre sample par 3rd line 3000000000 ki jagah −1294967296 ban jaati hai.

> **Note:** Loop ke andar order hai: padho, jodo, chhapo. 3 lines type karte waqt ise bol kar dohraao. Jodo aur chhapo ki jagah badalna running-total problems ka sabse aam bug hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `total` `long long` (Java `long`) hai aur 0 se shuru hota hai?
- Kya loop bilkul `n` rounds chalta hai?
- Kya har change loop ke andar padha jaata hai?
- Kya total chhapne se pehle change joda jaata hai?
- Kya har total apni alag line me hai?
- C me, kya total `%lld` se chhapta hai?
- Java me speed ke liye, kya lines ek `StringBuilder` me jama karke ek baar chhapi jaati hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:running-total-dry-run]]

| Step | i | x | total | printed so far |
|---|---|---|---|---|
| start | – | – | 0 | – |
| round 1 | 1 | 300 | 300 | 300 |
| round 2 | 2 | -120 | 180 | 300, 180 |
| round 5 | 5 | -700 | -70 | 5 lines |

5 rounds ke baad 5 lines chhap chuki hain, aur aakhri −70 hai.

**Time complexity (samay) kya hai?** O(n): har round me ek read, ek addition aur ek print. Brute force O(n²) hai.

**Space complexity kya hai?** Numbers ke liye O(1): bas `total` aur `x`. (Output me khud `n` lines hain, par hum changes ko rakhte nahi.)

**Dilchasp observations.**

- In totals ka ek naam hai: prefix sums. Baad me jab tum arrays seekhoge, to inhe store karoge, aur tab kisi bhi ghanton ke hisse ka sum sirf ek subtraction hoga.
- Agar tumhe 2 chhapi lines pata hain, to tum ek change wapas nikaal sakte ho: change `k` = line `k` − line `k − 1`. Running total aur changes me ek hi jaankari hai.

**Aam galtiyan.**

- Jodne se pehle chhapna.
- `int` total use karna.
- Saare totals ek line me chhapna, har line me ek ki jagah.
- `total` ko pehle change se shuru karna aur phir loop me use dobara jodna, jisse pehla change do baar gina jaata hai.
- C me `long long` ko `%d` se chhapna.

> **Note:** Hamesha bade positive changes ki list test karo, jaise 1000000000 ke 3 changes. Agar 3rd line 3000000000 nahi hai, to tumhara total ka dibba chhota hai.

**Related problems.** `alternating-sum-n` bhi total rakhta hai, palatne wale sign ke saath. `arithmetic-steps-list` bhi har round me ek nayi value chhapta hai, jo pichhli value se banti hai.

**Interview follow-up.** Saare totals ki jagah, kisi bhi ghante me dikha sabse bada total kaise chhapoge? Ek doosra variable `best` rakho, use pehle total se shuru karo, aur har addition ke baad `best = max(best, total)` karo. Loop O(n) hi rehta hai, aur output ek number ban jaata hai.

**Ek change padho, use 64-bit total me jodo, phir chhapo: isi order me, har round me ek baar, taaki line `k` pehle `k` changes ka sum ho.**
