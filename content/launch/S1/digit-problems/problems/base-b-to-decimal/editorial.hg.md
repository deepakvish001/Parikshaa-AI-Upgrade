## Samasya

**Ek base `b` padho, 2 se 10 tak, aur us base me likha ek number `x`, zyada se zyada 18 digits ka. Base 10 me `x` ki value chhapo.**

```text
Input:  2 1101
Output: 13
```

Lesson ek hands-on task par khatam hua tha: `1101` jaise binary number ko 13 banao. Ye problem wahi task hai, 2 se 10 tak ke kisi bhi base ke liye. Tool wahi digit loop hai jo tum jaante ho: `x % 10` aakhri digit deta hai aur `x / 10` use hataata hai. Naya hissa sirf **place value** hai, jo har round 10 ki jagah `b` guna badhti hai.

## Samasya samjho

**Input.** Ek line me 2 poore numbers. Starter ne unhe `b` aur `x` me padh liya hai.

- `x` kya hai? Card ke digits, ek normal number ki tarah padhe hue. Base 2 ka card `1101` decimal number 1101 (ek hazaar ek sau ek) ki tarah padha jaata hai. Uske decimal digits 1, 1, 0, 1 hain, jo bilkul card ke digits hain. Isliye `x % 10` ab bhi card ka aakhri digit deta hai.
- Kya koi digit `b` ya usse bada ho sakta hai? **Nahi.** Base 8 me digits 0 se 7 hain, base 2 me sirf 0 aur 1. Input iska vaada karta hai.
- Kya `x` 0 ho sakta hai? **Haan.** Uski value 0 hai.
- Kya `x` ek `int` me aata hai? **Nahi.** Usme 18 digits ho sakte hain. C aur C++ me `long long`, Java me `long` use karo.

**Output.** Ek poora number: base 10 me value.

**Kya jawab 64 bits me aata hai?** Haan. Base `b` me 18 digit wale number ki value `b` ki power 18 se kam hoti hai. Sabse bada base 10 hai, aur 10^18 64-bit ki seema, lagbhag 9.2 × 10^18, se kaafi neeche hai. Isliye sabse bada jawab base 10 se aata hai: `999999999999999999`.

> **Note:** Kisi bhi base me, har jagah apne daayein wali jagah se `b` guna ki hoti hai. Base 10 me jagahen 1, 10, 100 hain. Base 2 me 1, 2, 4, 8. Base 8 me 1, 8, 64. Sirf guna karne wala number badalta hai.

## Hal tak pahuncho

Chalo kuch cards haath se, daayein se, hal karte hain.

**Udaharan 1:** `2 1101` → `13`

Kyun ye example? Ye pehla sample hai aur lesson ka apna task. Daayein se digits 1, 0, 1, 1 hain aur jagahen 1, 2, 4, 8. Isliye 1 + 0 + 4 + 8 = 13. 0 kuch nahi jodta, par uski jagah phir bhi ginti hai: agli jagah 4 hai, 2 nahi.

**Udaharan 2:** `8 375` → `253`

Kyun ye example? Ye doosra sample hai, 2 ke alaawa kisi base ke saath. Jagahen 1, 8, 64: 5 × 1 + 7 × 8 + 3 × 64 = 5 + 56 + 192 = 253.

**Udaharan 3:** `10 405` → `405`

Kyun ye example? Base 10 me jawab khud `x` hai. Ye ek jaldi wala sanity check hai: hamara loop 405 hi wapas de, kyunki jagahen 1, 10, 100 normal wali hain.

**Udaharan 4:** `3 210` → `21`

Kyun ye example? Aakhri digit 0 hai. Loop use pehle leta hai, 0 jodta hai, aur phir bhi place ko 1 se 3 karta hai. Phir 1 × 3 + 2 × 9 = 21. Aakhir ka zero bhoolna aasaan hai, par uski jagah aage badhni chahiye.

**Observations.**

- Digits daayein se nikalte hain, aur sabse daayein digit ke liye place 1 se shuru hota hai. Isliye har digit ko place se guna karke jodte hain.
- Har digit ke baad place ko `b` se guna karte hain.
- Loop `x` ke har digit ke liye ek baar chalta hai, isliye zyada se zyada 18 round.
- `x` = 0 ke liye loop nahi chalta, aur `value` 0 rehta hai. Wahi sahi jawab hai, isliye yahan 0 ko alag case nahi chahiye.

### Brute force

Python kisi bhi base ka text padh sakta hai: `int("1101", 2)` 13 hai. Isliye poori problem ek line ki hai:

```text
READ b, text of x
PRINT int(text, b)
```

Hamara test tool ise reference check karne ke liye use karta hai. Par ye wo idea chhupa deta hai jo interview me chahiye, aur C me number ke digits ke liye aisa bana-banaya tool nahi hai. Hum loop khud likhte hain.

### Optimal

```text
READ b, x       (64-bit)
value ← 0
place ← 1
WHILE x > 0:
    d ← x % 10
    value ← value + d × place
    place ← place × b
    x ← x / 10
PRINT value
```

Har round card ka ek digit sambhalta hai, daayein se. `place` abhi wali jagah ki keemat rakhta hai. Wo 1 se shuru hota hai aur `b`, `b` × `b`, aur aage banta hai.

**Ek galat mod: `place = place * 10`.** Base 10 ka digit loop itna jaana-pehchana hai ki haath phir se 10 likh deta hai. Tab har jagah ki keemat base 10 wali ho jaati hai, aur program bas `x` wapas chhap deta hai: 13 ki jagah `1101`. Base 10 wala test phir bhi pass hota hai, isliye ye bug aasaani se chhoot jaata hai. Hamesha base 2 se test karo.

**Ek aur galat mod: reverse wala step.** Lesson value ko **baayein** se `value = value * b + digit` se banata hai. Ye step tab sahi hai jab digits baayein se daayein aate hain. Hamare digits daayein se baayein aate hain. Agar wahi step lagao, to order ulat jaata hai. `1101` ke liye digits 1, 0, 1, 1 aate hain, aur step 1, 2, 5, 11 deta hai. Ye 13 ki jagah 11 chhapta hai, jo `1011` ki value hai.

> **Note:** Do sahi loops hain. Daayein se, badhte `place` ke saath `value + d × place` use karo. Baayein se, `value × b + d` use karo. Inhe milao mat: `% 10` se aaye digits hamesha daayein se aate hain.

## Code likho

Submit se pehle ye check karo:

- Kya `x`, `value` aur `place` teeno 64-bit (`long long` ya `long`) hain? C me, kya `x` `%lld` se padha gaya hai?
- Kya `place` 1 se shuru hokar `b` se badhta hai, 10 se nahi?
- Kya digit `x % 10` se liya gaya hai, bhale base `b` ho? Card ke digits `x` ke decimal digits hi hain.
- Kya har round `x / 10` se digit hataata hai?
- Kya value ek baar, loop ke baad, chhapti hai?

[[code-tabs]]

JavaScript me `x` me 18 digits ho sakte hain, jo ek `Number` bilkul sahi nahi rakh paata, isliye code `BigInt` use karta hai. Constants ko `0n`, `1n` aur `10n` likho.

Kya `place` overflow se surakshit hai? Aakhri digit ke baad wo `b` ki power digits ki ginti ban jaata hai, zyada se zyada 10^18. Wo ab bhi 64 bits me aata hai, isliye aakhri faltu guna nuksaan nahi karta.

## Jaancho aur seekho

Chalo code ko pehle sample, `2 1101`, par dry-run karte hain.

[[visual:base-b-dry-run]]

| Round | pehle x | d | baad me value | baad me place |
|---|---|---|---|---|
| 1 | 1101 | 1 | 1 | 2 |
| 2 | 110 | 0 | 1 | 4 |
| 3 | 11 | 1 | 5 | 8 |
| 4 | 1 | 1 | 13 | 16 |

Round 4 ke baad `x` 0 hai aur loop rukta hai. Program 13 chhapta hai. Round 2 dekho: digit 0 hai, `value` nahi badalta, par `place` phir bhi dugna hota hai.

**Time complexity (samay) kya hai?** O(d), jahan `d` `x` ke digits ki ginti hai: zyada se zyada 18 round. **Space** O(1) hai: bas `x`, `d`, `value` aur `place`.

**Dilchasp observations.**

- Yahi loop 2 se 10 tak har base ke liye chalta hai. Sirf `place` ka guna `b` par nirbhar hai.
- Base 2 me 1 ke baad `k` zeros, 2 ki power `k` hai. Bade binary cards chhote jawab dete hain: base 2 me 18 ones sirf 262143 hai.
- Base 10 akela base hai jahan jawab `x` ke barabar hai. Isliye sirf base 10 wala test `place * 10` bug nahi pakad sakta.

**Aam galtiyan.**

- `place` ko `b` ki jagah 10 se guna karna.
- Daayein se aaye digits ke saath `value = value * b + d` use karna.
- `x` ko `int` me padhna, jisse 18 digit wale cards toot jaate hain.
- Digit 0 hone par `place` aage na badhana.
- `double` wala `pow(b, i)` use karna: badi powers ke liye wo thoda galat ho sakta hai. Loop me guna karo.

> **Note:** Aise tests chuno jo har galat idea tod dein: base 2 `place * 10` todta hai, `1011` jaisa card ulta order todta hai, aur 18 digit ka card `int` todta hai.

**Related problems.** `strong-number-check` bhi daayein se digits leta hai aur har ek ke saath kuch kaam karta hai. `palindromes-in-range` ek range ke har number ke liye digit loop chalata hai.

**Interview follow-up.** Ulti disha me kaise jaoge, base 10 se base `b`, aur bina array ke digits baayein se daayein kaise chhapoge? Lesson ye pehle `b` ki wo sabse badi power dhoondh kar karta hai jo number se zyada na ho.

**Digits daayein se `% 10` se lo, `digit × place` jodo, aur har round `place` ko `b` se guna karo; sab kuch 64 bits me rakho.**
