## Samasya

**Ek line `a op b`, jahan `a` aur `b` -10^9 se 10^9 tak ke poore numbers hain aur `op` `+ - * / %` me se ek hai. Result chhapo. Division aur remainder C ki tarah kaam karte hain: quotient zero ki taraf kaata jaata hai. Agar `/` ya `%` ke liye `b` 0 hai, to `ERROR` chhapo.**

```text
Input:  -7 / 2
Output: -3
```

Ye 5 buttons wala calculator hai. Ek value, `op`, ko 5 bilkul tay options se milaana hai, aur yahi `switch` ka kaam hai. Problem me 3 chhote jaal bhi hain: product 32-bit range ke paar ja sakta hai, zero se division hone se pehle pakadna hai, aur Python negative numbers ko C, C++, Java aur JavaScript se alag tarah divide karta hai.

## Samasya samjho

**Input.** Ek line me `a`, phir `op`, phir `b`, beech me single space ke saath. Starter ne `a` aur `b` ko pehle se 64-bit variables me aur `op` ko ek `char` me padh liya hai (Python aur JavaScript me 1 letter ki string).

- Kya `b` negative ho sakta hai? **Haan.** `5 - -3` ek sahi line hai, aur uska jawab 8 hai.
- Kya `+`, `-` ya `*` ke liye `b` 0 ho sakta hai? **Haan**, aur wo theek hai: `5 * 0` 0 hai. Sirf `/` aur `%` ko zero check chahiye.
- `-7 / 2` kya hai? C, C++, Java aur JavaScript me `-3`. Sahi jawab -3.5 hai, aur language point ke baad ka hissa zero ki taraf kaat deti hai.
- `-7 % 2` kya hai? `-1`. Remainder hai `a - b * (a / b)`, yaani -7 - 2 × (-3) = -1. Iska sign hamesha `a` jaisa hota hai.

**Output.** Ek line: result ek poore number ki tarah, ya capital letters me shabd `ERROR`.

> **Note:** 10^9 × 10^9 = 10^18. Ye 2^31 - 1 se bahut aage hai, jo 32-bit `int` ki chhat hai, par 64-bit integer me fit hota hai, jiski chhat lagbhag 9.2 × 10^18 hai. Sum aur difference ±2 × 10^9 ke andar rehte hain, jo abhi bhi `int` me fit hai, par product nahi.

## Hal tak pahuncho

**Udaharan 1:** `-7 / 2` → `-3`

Kyun ye example? Ye pehla sample hai. Sahi quotient -3.5 hai, aur C-style division use zero ki taraf kaat kar -3 banata hai. Python ka `-7 // 2` -4 deta hai, kyunki Python neeche, minus infinity ki taraf, round karta hai.

**Udaharan 2:** `25 % 0` → `ERROR`

Kyun ye example? Ye doosra sample hai. 0 se remainder ka koi matlab nahi. C aur C++ me program sirf galat number nahi chhapta: wo SIGFPE naam ke signal ke saath crash ho jaata hai. Java me wo `ArithmeticException` ke saath ruk jaata hai. Isliye zero check division se **pehle** aana chahiye.

**Udaharan 3:** `12 + 30` → `42`

Kyun ye example? Ye bahut aasaan lagta hai, par ye gayab `break` ko pakadta hai. Agar `case '+'` me `break` nahi hai, to program `case '-'` me gir jaata hai aur result 12 - 30 = -18 ban jaata hai.

**Udaharan 4:** `1000000000 * 1000000000` → `1000000000000000000`

Kyun ye example? Ye sabse bada product hai. 32-bit `int` ke saath multiplication overflow hota hai aur kachra chhapta hai. `long long` ya `long` ke saath ye bilkul sahi hai.

**Observations.**

- Har operator `op` ki ek bilkul tay value hai, isliye 5 `case` labels wala `switch (op)` ekdum fit baithta hai.
- Har `case` `break` par khatam hona chahiye, warna agla case bhi chal jaata hai.
- Sirf `/` aur `%` fail ho sakte hain, aur sirf jab `b == 0`.
- C-style quotient: sizes divide karo, `|a| / |b|`, phir agar `a` aur `b` me se bilkul ek negative hai to use negative bana do. C-style remainder: `a - b * quotient`.

### Brute force

Maths ko dheemi, bilkul sahi tarah se karo. Python ka `Fraction` `a / b` ko ek exact fraction ki tarah rakhta hai, aur `math.trunc` use zero ki taraf kaatta hai:

```text
READ a, op, b
IF op is + : PRINT a + b
IF op is - : PRINT a - b
IF op is * : PRINT a * b
IF op is / or % AND b = 0 : PRINT "ERROR"
q ← trunc(Fraction(a, b))
IF op is / : PRINT q
IF op is % : PRINT a - b * q
```

Ye accha checker hai kyunki ye definition ko shabd-dar-shabd follow karta hai. Par isko ek library chahiye, aur ye wo sign rule chhupa deta hai jo tumhe waise bhi samajhna hai.

### Optimal

```text
READ a, op, b
IF (op is / OR op is %) AND b = 0:
    PRINT "ERROR"
ELSE:
    SWITCH op:
        CASE '+': res ← a + b; BREAK
        CASE '-': res ← a - b; BREAK
        CASE '*': res ← a * b; BREAK
        CASE '/': res ← a / b; BREAK
        CASE '%': res ← a % b; BREAK
    PRINT res
```

C, C++, Java aur JavaScript (`BigInt` ke saath) me `a / b` aur `a % b` pehle se C wala rule follow karte hain. Python me rule khud likho: `q = abs(a) // abs(b)`, phir signs alag hon to `q = -q`, aur remainder hai `a - b * q`. Python me classic `switch` nahi hai, isliye reference `op` par ek `if-elif` chain use karta hai, jo wahi kaam karti hai.

**Ek galat mod: gayab `break`.** `case '+': res = a + b;` likh kar seedha agli line par chale jaana aasaan hai. `break` ke bina program `case '-'` me chalta rehta hai aur `res` ko `a - b` se badal deta hai. Tab har addition galat hai, bas jab `b` 0 ho tab nahi.

**Ek aur galat mod: pehle divide, baad me check.** Kuch code `a / b` nikalta hai aur uske baad poochhta hai ki `b` 0 tha kya. Tab tak der ho chuki hai: C++ program crash ho chuka hai, aur Java throw kar chuki hai. Check ko division ki raksha karni chahiye.

**Teesra galat mod: Python ke `//` aur `%` par bharosa.** Python me `-7 // 2` -4 hai aur `-7 % 2` 1 hai. Dono C ke jawabon, -3 aur -1, se alag hain. Ye sirf tab milte hain jab `a` aur `b` ka sign same ho.

> **Note:** C aur C++ me signed integer overflow undefined hai, isliye bade product ke liye `int` code kuch bhi chhap sakta hai. Java me `int` overflow chupchaap ghoom jaata hai. Dono me se koi sahi jawab nahi deta, isliye shuru se 64 bits chuno.

## Code likho

Submit se pehle ye check karo:

- Kya `a`, `b` aur result 64-bit hain (`long long` ya `long`)?
- Kya har `case` `break` par khatam hota hai?
- Kya zero check kisi bhi `/` ya `%` se pehle hota hai?
- Kya check sirf `/` aur `%` ke liye hai, taaki `5 * 0` ab bhi 0 chhape?
- Python me, kya tum quotient ko zero ki taraf kaatte ho, aur usi se remainder banate ho?
- Kya tum `ERROR` capital letters me chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `-7 / 2`, par dry-run karte hain.

[[visual:calc-dry-run]]

| Step | a | op | b | ans |
|---|---|---|---|---|
| read | -7 | / | 2 | – |
| zero | -7 | / | 2 | – |
| switch | -7 | / | 2 | -3 |
| print | -7 | / | 2 | -3 |

Zero check false hai, kyunki `b` 2 hai. Switch `/` wale case par koodta hai. Sizes 7 / 2 = 3 dete hain, aur kyunki bilkul ek sign negative hai, quotient -3 hai.

**Time complexity (samay) kya hai?** O(1): ek check aur ek jump, numbers kuch bhi hon. Brute force bhi O(1) hai, par ek fraction banata hai.

**Space complexity kya hai?** O(1): 3 inputs aur 1 result.

**Dilchasp observations.**

- Quotient aur remainder hamesha saath fit hote hain: `(a / b) * b + (a % b) == a`, har language me. Bas quotient ka chunaav alag hai.
- `-1000000000 / -1` 1000000000 hai aur fit hota hai. Sirf ek division 64-bit integer ko overflow karta hai, sabse chhoti 64-bit value ko -1 se divide karna, jise hamare bounds door rakhte hain.
- `char` par `switch` ek tez jump me compile hota hai, par uska asli tohfa saaf-safai hai: har operator apni line par baitha hai.

**Aam galtiyan.**

- `break` bhoolna, jisse ek case agle me gir jaata hai.
- 0 check karne se pehle division kar dena.
- Har operator ke liye `b == 0` check karna, jisse `5 * 0` galti se `ERROR` chhapta hai.
- Product ke liye 32-bit `int` use karna.
- Negative numbers ke liye Python ke `//` aur `%` use karna.

> **Note:** Har operator ko kam se kam ek baar test karo, `/` aur `%` ke liye har sign ka mel (`7 / -2`, `-7 / 2`, `-7 / -2`), saare 5 operators ke liye zero `b`, aur sabse bada product.

**Related problems.** `income-tax-slab` else-if ladder use karta hai aur use bhi 64-bit rakam chahiye. `max-of-three-ternary` `switch` ki jagah ternary operator se ek value chunta hai.

**Interview follow-up.** Ek power button, `^`, kaise jodoge, jahan `a ^ b` ka matlab hai `a` ko khud se `b` baar multiply karna? Ek aur `case` jodo, par pehle socho: 10^9 tak ke `b` ke liye result bahut bada hai, isliye tumhe `b` par ek limit chahiye, ya kisi number ke modulo me jawab. Uske liye loops chahiye, jo aage aate hain.

**Jab ek value bilkul tay options me se chune to `switch` use karo, har `case` `break` par khatam karo, divide karne se pehle `/` aur `%` ko 0 se bachao, aur result 64 bits me rakho.**
