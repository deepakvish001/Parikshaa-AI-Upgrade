## Samasya

**Do chai lots ka daam `a / b` aur `c / d` rupaye per gram hai (chaaron 4 numbers 1 se 10^9 tak). Agar pehla daam bada hai to `FIRST` chhapo, agar doosra bada hai to `SECOND`, aur agar dono bilkul same hain to `EQUAL`.**

```text
Input:  3 4 5 8
Output: FIRST
```

Do fractions compare karna aasaan lagta hai: divide karo, phir compare karo. Par numbers 10^9 tak jaate hain, aur `double` sirf lagbhag 16 digits rakhta hai. Division ke baad do alag daam bilkul same dikh sakte hain. Hum unhe sirf poore numbers se, cross-multiply karke compare karenge. Phir `else` ke andar ek `if` se 3 shabdon me se ek chunenge.

## Samasya samjho

**Input.** Ek line me 4 poore numbers `a b c d`. Starter ne unhe pehle se 64-bit variables me padh liya hai: C aur C++ me `long long`, Java me `long`, JavaScript me BigInt.

- Kya daam 1 rupaya per gram se zyada ho sakta hai? **Haan.** `a` `b` se bada ho sakta hai, jaise `9 2`.
- Kya `b` ya `d` 0 ho sakta hai? **Nahi.** Dono kam se kam 1 hain, isliye har fraction ka matlab banta hai.
- `a × d` kitna bada ho sakta hai? 10^9 × 10^9 = 10^18 tak. Ye `int` ki lagbhag 2.1 × 10^9 wali limit se bahut upar hai. Ye 64-bit `long long` me fit hota hai, jiski limit lagbhag 9.2 × 10^18 hai.

**Output.** Bilkul ek shabd: `FIRST`, `SECOND` ya `EQUAL`, capital letters me.

**Process.** Decide karo ki kaunsa fraction bada hai. 3 possible results hain, 2 nahi.

> **Note:** `2 6 3 9` ko `EQUAL` chhapna chahiye. Fractions alag tarah likhe hain, 2/6 aur 3/9, par dono ek tihaai hain. Hum values compare karte hain, 4 numbers nahi.

## Hal tak pahuncho

Yahan main idea hai. Jab `b` aur `d` positive hain, to `a / b > c / d` ka matlab wahi hai jo `a × d > c × b` ka. Dono taraf `b × d` se guna karo. Wo number positive hai, isliye `>` ki disha nahi badalti. Ab koi division nahi, sirf poore numbers.

**Udaharan 1:** `3 4 5 8` → `FIRST`

Kyun ye example? Ye pehla sample hai. 3/4 0.75 hai aur 5/8 0.625 hai. Cross-multiply karke: 3 × 8 = 24 aur 5 × 4 = 20. 24 > 20, isliye pehla daam bada hai.

**Udaharan 2:** `2 6 3 9` → `EQUAL`

Kyun ye example? Ye doosra sample hai. 2 × 9 = 18 aur 3 × 6 = 18. Barabar products ka matlab barabar fractions, chahe koi number doosre se match na kare.

**Udaharan 3:** `2 3 3 4` → `SECOND`

Kyun ye example? Ye teesre shabd tak pahunchta hai. 2 × 4 = 8 aur 3 × 3 = 9. 8 < 9, isliye 2/3 3/4 se chhota hai.

**Udaharan 4:** `999999999 1000000000 999999998 999999999` → `FIRST`

Kyun ye example? Ye `double` wale idea ko tod deta hai. Dono fractions 1 se zara neeche hain, aur unme lagbhag 10^-18 ka fark hai. `double` values ban kar wo bilkul ek hi number ho jaate hain, isliye `double` wala program `EQUAL` chhapta hai. Cross-multiply karne par 2 products me bilkul 1 ka fark aata hai, aur wo 1 decide karne ke liye kaafi hai.

**Observations.**

- 3 outcomes hain, par ek `if` sirf 2 raaste deta hai. Isliye pehla `if` `FIRST` ko nikaal leta hai. Uske `else` me ek doosra `if` hai jo `SECOND` ko `EQUAL` se alag karta hai.
- Jab `left > right` false ho gaya, to sirf 2 cases bache: `right > left`, ya barabar. Andar wale `if` ko `left > right` dobara check karne ki zaroorat nahi.
- Products ko 64 bits chahiye. `a`, `b`, `c` aur `d` `int` me fit hote hain, par `a × d` nahi.

### Brute force

Python `fractions` module se exact fraction rakh sakta hai. Dono banao aur compare karo:

```text
x ← Fraction(a, b)
y ← Fraction(c, d)
IF x > y: PRINT "FIRST"
ELSE:
    IF y > x: PRINT "SECOND"
    ELSE: PRINT "EQUAL"
```

Ye exact hai, isliye accha checker hai. Par ye pehle har fraction ko greatest common divisor se chhota karta hai, jo 2 multiplications se zyada kaam hai. Saath hi, C, C++ aur Java me koi built-in fraction type nahi hai.

### Optimal

```text
READ a, b, c, d          (64-bit)
left  ← a × d
right ← c × b
IF left > right:
    PRINT "FIRST"
ELSE:
    IF right > left:
        PRINT "SECOND"
    ELSE:
        PRINT "EQUAL"
```

**Ek galat mod: divide karke doubles compare karna.** `(double) a / b` ko `(double) c / d` se compare karna imaandaar tareeka lagta hai. Chhote numbers ke liye ye chalta hai, aur dono samples pass hote hain. Isi liye ye safe lagta hai. Udaharan 4 par ye fail hota hai: `double` 10^-18 ka fark nahi dekh paata, isliye `FIRST` ki jagah `EQUAL` chhapta hai.

**Ek aur galat mod: `int` me products.** Java me `int` inputs ke saath `int left = a * d` koi error nahi deta. Ye chupchaap wrap ho jaata hai. `1000000000 1 2 3` ke liye asli `left` 3 × 10^9 hai. `int` use negative number bana deta hai, isliye program `SECOND` kehta hai.

**Teesra galat mod: shabd ulat dena.** Pehle block me `SECOND` aur andar wale me `FIRST` likh dena. Sample `3 4 5 8` ise turant pakad leta hai. Isi liye hum submit se pehle hamesha samples chalate hain.

> **Note:** Cross-multiply `>` ki disha sirf isliye bachaata hai kyunki `b` aur `d` positive hain. Agar neeche wala number negative ho sakta, to usse guna karne par comparison ulta ho jaata, aur trick ko zyada dhyaan chahiye hota.

## Code likho

Submit se pehle ye check karo:

- Kya products 64-bit hain (`long long`, `long`, ya JavaScript me BigInt)?
- Kya ye `a × d` ke saamne `c × b` hai, har upar wala number doosre neeche wale ke saath?
- Kya bahar wala `if` `FIRST` chhapta hai, aur andar wala `if` `SECOND`?
- Kya `EQUAL` ke liye aakhri `else` hai, aur kya har block me braces hain?
- Kya shabd capital letters me hain, bilkul jaise maange gaye?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `3 4 5 8` par dry-run karte hain.

[[visual:fractions-dry-run]]

| Step | a | b | c | d | left | right |
|---|---|---|---|---|---|---|
| read | 3 | 4 | 5 | 8 | – | – |
| left | 3 | 4 | 5 | 8 | 24 | – |
| right | 3 | 4 | 5 | 8 | 24 | 20 |

`left > right` true hai, isliye `FIRST` chhapta hai. Poora `else` block, andar wale `if` ke saath, skip ho jaata hai.

**Time complexity (samay) kya hai?** O(1): 2 multiplications aur zyada se zyada 2 comparisons. `Fraction` wala brute force bhi yahan tez hai, par wo pehle har fraction ko chhota karne ka extra kaam karta hai.

**Space complexity kya hai?** O(1): 6 number boxes.

**Dilchasp observations.**

- Yahi trick bina division ke check karti hai "kya `a / b` kam se kam 75 percent hai?": `a * 100 >= 75 * b` test karo.
- Barabar fractions ke liye barabar numbers zaroori nahi. `5 10 1 2` `EQUAL` hai.
- Agar andar wala `if` `right >= left` hota, to `EQUAL` kabhi nahi chhapta. Har comparison tie par bilkul sahi hona chahiye.

**Aam galtiyan.**

- `double` values compare karna, jo 2 alag fractions ko barabar bata sakti hain.
- `int` me guna karna, jo 10^9 ke paas overflow hota hai.
- Galat jodon ko cross karna, jaise `a × c` ke saamne `b × d`.
- `EQUAL` case bhool jaana aur har tie par `SECOND` chhapna.

> **Note:** Jab problem ke 3 possible jawab hon, to teeno 3 test karo. Yahan samples `FIRST` aur `EQUAL` dete hain. `SECOND` dekhne ke liye khud `2 3 3 4` try karo.

**Related problems.** `clock-12-hour` bhi ek value ko cases me baantta hai, ek block ke andar `if` rakh kar. `parking-fee-hours` ek `if` use karta hai jiske `else` me upar round karne wala formula hai.

**Interview follow-up.** Agar numbers 10^18 tak ho sakte? Tab `a × d` 10^36 tak pahunch sakta hai, jo 64 bits me bhi fit nahi hota. Aap 128-bit type (C++ me `__int128`), Python ke bade integers, ya Java me `BigInteger` use kar sakte ho. Ek aur tareeka hai pehle poore hisse `a / b` aur `c / d` compare karna, aur phir bache hue hisse compare karna.

**Fractions ko exact compare karne ke liye 64 bits me cross-multiply karo: `a × d` ke saamne `c × b`, bina kisi division ke.**
