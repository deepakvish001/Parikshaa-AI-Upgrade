## Samasya

**Navdeep ke paas bilkul `a` rupaye hain (0 ≤ a ≤ 10^6). Ek kulfi `x` ki hai aur gol gappe ki ek plate `y` ki. Poore numbers ki wo jodiyan `(p, q)` gino, 0 ya zyada, jinme `p × x + q × y = a` ho.**

```text
Input:  10 2 3
Output: 2
```

Ye chapter nested loops ke baare me hai, aur ye problem ye jaanne ke baare me hai ki kab nest **nahi** karna. Seedha idea, ek loop `p` ke liye aur ek `q` ke liye, sahi hai par 10^12 steps tak le sakta hai. Ek chhota observation andar wala loop poori tarah hata deta hai.

## Samasya samjho

**Input.** 3 poore numbers `a`, `x` aur `y`, aapke liye pehle se padhe hue.

- Kya `p` ya `q` 0 ho sakte hain? **Haan.** Sirf plates, ya sirf kulfi, paise kharch karne ke theek tareeke hain.
- `a = 0` ka kya? Tab `p = 0, q = 0` ek tareeka hai. Jawab 1 hai, 0 nahi.
- Jab `x = y` ho, kya `(1, 0)` aur `(0, 1)` alag hain? **Haan.** Ek kulfi aur ek plate alag khareed hain.
- Kya jawab 0 ho sakta hai? **Haan.** `7 2 4` ke liye har khareed even rakam ki hai, aur 7 odd hai.
- Kitne `p` ho sakte hain? `p × x ≤ a`, to `p` 0 se `a / x` tak jaata hai. Ye zyada se zyada 10^6 + 1 values hain.

**Output.** Ek number: jodiyon ki ginti.

> **Note:** Jab `p` chun liya, to plates ko bacha hissa, `a − p × x`, bilkul chukana hai. To har `p` ke liye ya to bilkul ek `q` hai ya koi nahi. Yahi ek baat poora hal hai.

## Hal tak pahuncho

**Udaharan 1:** `10 2 3` → `2`

Kyun ye example? Ye pehla sample hai. Jaise `p` 0, 1, 2, 3, 4, 5 jaata hai, bacha hissa 10, 8, 6, 4, 2, 0 hota hai. Sirf 6 aur 0, 3 ke multiples hain, jisse `(2, 2)` aur `(5, 0)` milte hain. Doosre tareeke me `q = 0` hai.

**Udaharan 2:** `12 4 6` → `2`

Kyun ye example? Ye doosra sample hai. `p = 0` se 12 = 2 plates bachte hain, to bina kulfi wala tareeka ginta hai. `p = 1` se shuru hone wala loop ise chhod deta hai aur 1 chhapta hai.

**Udaharan 3:** `0 5 7` → `1`

Kyun ye example? Bina paison ke loop sirf `p = 0` ke liye chalta hai. Bacha hissa 0 hai, aur 0 har `y` ka multiple hai, to hum ek tareeka dhoondhte hain, "kuch mat khareedo".

**Udaharan 4:** `1000000 1 1` → `1000001`

Kyun ye example? 0 se 10^6 tak har `p` chalta hai. 2 poore loops yahan lagbhag 10^6 × 10^6 jodiyan try karenge. Ek loop wala version 10^6 + 1 rounds leta hai.

| a x y | Try kiye p | y ke multiple wale bache hisse | Ginti |
|---|---|---|---|
| 10 2 3 | 0 se 5 | 6, 0 | 2 |
| 12 4 6 | 0 se 3 | 12, 0 | 2 |
| 0 5 7 | 0 | 0 | 1 |
| 7 2 4 | 0 se 3 | koi nahi | 0 |

**Observations.**

- Bacha hissa har round me `x` se ghatta hai, `a` se lekar `x` se chhoti kisi value tak.
- Ginti kabhi `a / x + 1` se zyada nahi ho sakti, kyunki har `p` ke liye zyada se zyada ek `q` hai.
- 2 keematein aapas me badal do to bhi ginti wahi rehti hai.

### Brute force

"Jodiyan gino" ka seedha roop 2 nested loops hain, `dice-pair-total` ki tarah.

```text
READ a, x, y
count ← 0
FOR p FROM 0 WHILE p × x ≤ a:
    FOR q FROM 0 WHILE q × y ≤ a:
        IF p × x + q × y = a THEN count ← count + 1
PRINT count
```

Ye sahi hai. Par kaam waise gino jaise lesson ne sikhaya: bahar wala loop lagbhag `a / x` baar chalta hai aur andar wala lagbhag `a / y` baar, to check lagbhag `(a / x) × (a / y)` baar chalta hai. `1000000 1 1` ke liye ye 10^12 hai. Judge ek second me lagbhag 10^8 simple steps karta hai, to isme ghante lagenge: TLE.

### Optimal

Tay `p` ke liye andar wala loop aisa `q` dhoondh raha hai jisme `q × y = a − p × x` ho. Dhoondhne ki zaroorat nahi: wo `q` bilkul tab hai jab bacha hissa `y` ka multiple ho.

```text
READ a, x, y
count ← 0
p ← 0
WHILE p × x ≤ a:
    rest ← a - p × x
    IF rest MOD y = 0 THEN count ← count + 1      (q = rest / y)
    p ← p + 1
PRINT count
```

Ye zyada se zyada 10^6 + 1 rounds hain, jo Python me bhi tez hai.

**Ek galat mod: remainder check bhool jaana.** `q = (a − p × x) / y` likhkar use ginna lalchata hai. Par integer division neeche round karta hai. `10 2 3` aur `p = 1` ke liye `8 / 3` hai 2, aur 2 plates 6 ki hain, 8 ki nahi. Ye jodi asli tareeka nahi, par gin li jaati hai, aur har `p` gin liya jaata hai. Check `rest % y == 0` hi `q` ko sahi banata hai.

**Ek aur galat mod: `p = 1` se shuru karna.** "Kam se kam 1 kulfi" problem me nahi hai. Sirf plates wala tareeka `p = 0` hai, aur 1 se shuru karne par wo kho jaata hai.

> **Note:** Jab 2 nested loops dikhein, poochho: bahar ki tay value ke liye, andar ki kitni values chal sakti hain? Agar jawab "zyada se zyada ek, aur main use nikaal sakta hoon" hai, to andar wala loop hat sakta hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `p` 0 se shuru hota hai?
- Kya loop `p * x <= a` tak chalta hai, `<=` ke saath?
- Kya test `(a - p * x) % y == 0` hai?
- Kya `count` loop se pehle ek baar 0 set hota hai aur uske baad ek baar chhapta hai?
- Kya `10 2 3`, `12 4 6` aur `0 5 7` par 2, 2 aur 1 chhapta hai?

[[code-tabs]]

Saari values lagbhag 2 × 10^6 se neeche rehti hain, to har language me `int` kaafi hai.

## Jaancho aur seekho

Chalo pehle sample `10 2 3` par code ka dry run karte hain.

[[visual:coins-dry-run]]

| p | p × x | rest | rest % 3 | count |
|---|---|---|---|---|
| 0 | 0 | 10 | 1 | 0 |
| 1 | 2 | 8 | 2 | 0 |
| 2 | 4 | 6 | 0 | 1 |
| 3 | 6 | 4 | 1 | 1 |
| 4 | 8 | 2 | 2 | 1 |
| 5 | 10 | 0 | 0 | 2 |

`p = 6` par `p × x = 12`, 10 se zyada hai, to loop rukta hai aur 2 chhapta hai.

**Time complexity (samay) kya hai?** Loop `a / x + 1` baar chalta hai: O(a / x), zyada se zyada lagbhag 10^6. Nested brute force O((a / x) × (a / y)) hai, lagbhag 10^12 tak.

**Space complexity kya hai?** O(1).

**Dilchasp observations.**

- Saste item par loop chalana bura choice hai: usme zyada rounds hain. Agar `x < y`, to `q` par loop chhota hoga. Jawab dono tarah wahi hai.
- Jab `y = 1`, to har bacha hissa `y` ka multiple hai, to jawab bas `a / x + 1` hai.

**Aam galtiyan.**

- `p` ko 1 se shuru karna, jo "sirf plates" wala tareeka kho deta hai.
- Remainder check hata dena, jo har `p` gin leta hai.
- 2 poore nested loops, jo sahi jawab bahut zyada dheere dete hain.
- `<=` ki jagah `p * x < a`, jo "sirf kulfi" wala tareeka kho deta hai jab wo bilkul `a` kharch kare.

> **Note:** Nested loops submit karne se pehle, sabse bade input ke liye 2 loop sizes ka guna karo. Agar guna 10^8 se bahut upar hai, to andar ka jawab seedha nikaalne ka tareeka dhoondho.

**Related problems.** `dice-pair-total` me bhi "sirf ek saathi chalta hai" wala shape hai, itne chhote sizes ke saath ki nested version theek hai. `pythagorean-triples-up-to` bhi teesre number ki khoj ko seedhe check se badalta hai.

**Interview follow-up.** Agar `x`, `y` aur `z` keemat wale 3 items hon to? `p` aur `q` par 2 loops chalao, aur check karo ki bacha hissa `z` ka multiple hai ya nahi. Items ki ginti se ek kam loop aam pattern hai.

**0 se har `p` ke liye jab tak `p × x ≤ a`, plates ko bilkul bacha hissa chukana hai, to jab `(a − p × x) % y == 0` ho tab `p` gino: ek loop, 2 nahi.**
