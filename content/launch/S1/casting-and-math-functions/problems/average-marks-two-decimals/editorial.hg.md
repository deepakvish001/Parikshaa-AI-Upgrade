## Samasya

**Ek student ne 3 tests diye aur use marks `a`, `b` aur `c` mile (har ek 0 se 100 tak). 3 marks ka average bilkul 2 decimals ke saath chhapo.**

```text
Input:  78 85 90
Output: 84.33
```

Maths aasaan hai: 3 marks jodo aur 3 se divide karo. Is problem ka asli sabak us division ka **type** hai. C, C++ aur Java me `int / int` decimal hissa kaat deta hai. Ek chhota sa badlav, `3` ki jagah `3.0`, tay karta hai ki slip par 84.33 aayega ya galat 84.00.

## Samasya samjho

**Input.** Ek line me 3 poore numbers. Starter ne unhe pehle se `int` variables `a`, `b` aur `c` me padh liya hai.

- Sum kitna bada ho sakta hai? Zyada se zyada 100 + 100 + 100 = 300. Ye `int` me aaram se fit hota hai.
- Kya koi mark 0 ho sakta hai? **Haan.** Teeno 3 marks 0 ho sakte hain, aur tab average 0.00 hai.
- Kya average poora number ho sakta hai? **Haan**, jaise `50 50 50` se 50 aata hai. Tab bhi hum ise `50.00` chhapte hain.

**Output.** Ek number jisme point ke baad bilkul 2 digits hon. Na `84.3`, na `84.333`, na `84`.

**Process.** Asli average `(a + b + c) / 3` hai, aur isme ant-heen decimals ho sakte hain, jaise 84.3333... Humein ise 2 decimals tak round karke chhapna hai: 84.33. Jab 3rd decimal 5 ya zyada ho, to 2nd decimal upar jaata hai: 70.666... ban jaata hai 70.67.

> **Note:** 2 decimals ke saath chhapna tab risky hai jab exact jawab ke 3rd decimal me 5 ho aur uske baad kuch na ho, jaise 2.675. Alag languages aise "tie" ko alag tarah round kar sakti hain. Yahan aisa kabhi nahi hota. Sum poora number hai, isliye sum ko 3 se divide karne par ant hamesha .000, .333... ya .666... hota hai. 3rd decimal 0, 3 ya 6 hota hai, kabhi akela 5 nahi. Hamara test checker bhi safety ke liye har tie ko reject karta hai.

## Hal tak pahuncho

Chalo kuch slips haath se nikaalte hain.

**Udaharan 1:** `78 85 90` → `84.33`

Kyun ye example? Ye pehla sample hai. Sum 253 hai. 253 / 3 = 84.333..., aur 3rd decimal 3 hai, isliye ye 84.33 hi rehta hai. `int` division se 253 / 3 hota hai 84, aur slip par 84.00 likha jaata.

**Udaharan 2:** `70 71 71` → `70.67`

Kyun ye example? Ye doosra sample hai. Sum 212 hai, aur 212 / 3 = 70.666... 3rd decimal 6 hai, isliye 2nd decimal upar jaata hai: 70.67. Ye dikhata hai ki "2 decimals" ka matlab rounding hai, kaatna nahi. Humein haath se round nahi karna: print format ye hamare liye karta hai.

**Udaharan 3:** `50 50 50` → `50.00`

Kyun ye example? Average poora number hai. Jo program double ko bina format ke chhapta hai, wo C++ me `50` ya Python aur Java me `50.0` dikhata hai. Dono me se koi `50.00` nahi hai.

**Udaharan 4:** `0 0 1` → `0.33`

Kyun ye example? Ye 0 ke baad sabse chhota sum hai. `int` division 0 deta hai, to slip par 0.00 aata. Ye ye bhi check karta hai ki hum point se pehle `0` chhapte hain.

**Observations.**

- Value ko division se **pehle** double banna chahiye, baad me nahi.
- Sum `int` me safe hai. Sirf division ko double chahiye.
- Rounding print format karta hai. Hamara kaam use sahi value dena hai.

### Brute force

Poore raaste poore numbers me raho. Hundredths me average `total * 100 / 3` hai. Ise nearest poore number tak round karne ke liye 3 ka aadha jodo aur phir kaato. Sab kuch double karne se aadha hat jaata hai: `(2 * total * 100 + 3) // 6`. Phir ise point se pehle wale hisse aur uske baad ke 2 digits me baanto:

```text
total      ← a + b + c
hundredths ← (2 × total × 100 + 3) // 6
PRINT hundredths // 100, ".", hundredths % 100 with 2 digits
```

253 ke liye: 50603 // 6 = 8433, isliye ye 84.33 chhapta hai. Ye lamba hai aur isme galti aasaan hai, par ye kabhi double ko nahi chhoota. Isliye ye asli solution ke liye accha checker hai.

### Optimal

```text
READ a, b, c
total ← a + b + c          (int)
avg   ← total / 3.0        (double division)
PRINT avg with 2 decimals
```

**Ek galat mod.** `double avg = (a + b + c) / 3;`. Ye safe lagta hai, kyunki `avg` double hai. Par right side pehle nikalti hai, aur wahan dono taraf `int` hai. To 253 / 3 ban jaata hai 84, aur uske baad hi 84 double box me 84.0 ki tarah jaata hai. Slip par 84.00 aata hai. Box ka type division ka type nahi badalta.

**Ek aur galat mod.** `(double) ((a + b + c) / 3)`. Cast hai, par bahut der se. Brackets ki wajah se `int` division pehle chalta hai, aur kaat pehle hi ho chuka hai. Divide se pehle sum ko cast karo, `(double) (a + b + c) / 3`, ya seedha `3.0` se divide karo.

**Teesra galat mod.** Python me `print((a + b + c) / 3)`. Value sahi hai, par print nahi: ye `84.33333333333333` ya `50.0` dikhata hai. Judge text compare karta hai, isliye format utna hi zaroori hai jitni value.

> **Note:** Division me ek double kaafi hai. `total / 3.0` isliye chalta hai kyunki `3.0` double hai, to `total` pehle bada (widen) ho jaata hai. Ye lesson wala implicit casting hai.

## Code likho

Submit se pehle ye check karo:

- Kya division ke **andar** koi double hai, jaise `3.0`?
- Kya sum `int` me rakha hai? Ye zyada se zyada 300 hai.
- Kya main 2 decimals ke fixed format se chhapta hoon?
- Kya maine `70 71 71` (70.67) aur `50 50 50` (50.00) test kiya?

Har language bilkul 2 decimals kaise chhapti hai:

- C++: `cout << fixed << setprecision(2) << avg;`, `#include <iomanip>` ke saath.
- Java: `System.out.printf("%.2f%n", avg);`.
- C: `printf("%.2f\n", avg);`.
- Python: `print(f"{avg:.2f}")`.
- JavaScript: `console.log(avg.toFixed(2));`. JavaScript me `/` kabhi nahi kaatta, isliye `total / 3` pehle se sahi hai.

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `78 85 90` par dry-run karte hain.

[[visual:average-slip-dry-run]]

| Step | a | b | c | total | avg |
|---|---|---|---|---|---|
| read | 78 | 85 | 90 | – | – |
| sum | 78 | 85 | 90 | 253 | – |
| average | 78 | 85 | 90 | 253 | 84.333... |

Phir `84.33` chhapta hai. `/ 3.0` ki jagah `/ 3` hota, to aakhri row me 84.0 dikhta, aur slip par 84.00 aata.

**Time complexity (samay) kya hai?** O(1). Do additions, ek division aur ek print. Brute force bhi O(1) hai, bas zyada steps ke saath.

**Space complexity kya hai?** O(1): 3 marks, 1 sum aur 1 double.

**Dilchasp observations.**

- Yahi niyam kisi bhi ginti ke liye chalta hai: `n` values ka average `total / (double) n` hai. Jab loops seekhoge, tab pehle bahut si values jodoge aur end me ek baar divide karoge.
- Rounding sirf print me hoti hai. Double `avg` me abhi bhi 84.333... hai, isliye aage ki maths kaafi exact rehti hai.
- Agar problem neeche kata hua poore number wala average maangti, to `int` me `total / 3` hi sahi jawab hota. Hamesha padho ki output kya chahta hai.

**Aam galtiyan.**

- `double avg = (a + b + c) / 3;`, jo 84.00 chhapta hai.
- `(double) ((a + b + c) / 3)`, kaat ke baad cast.
- Bina format ke chhapna, jaise `84.33333333333333` ya `50.0`.
- Har mark ko `int` me 3 se divide karke jodna: `78 / 3 + 85 / 3 + 90 / 3` = 26 + 28 + 30 = 84, jo 3 baar ek hissa kho deta hai.

> **Note:** Agar kabhi 2-decimal print par aapke C++ aur Java jawab 0.01 se alag hon, to check karo ki exact jawab ke 3rd decimal me akela 5 to nahi. Wo rounding tie hai, aur acchi problems usse bachti hain.

**Related problems.** `bus-count-ceil` sirf `int` maths se **upar** round karta hai, bina kisi double ke. `percentage-two-decimals` percentage ke liye yahi "divide se pehle double banao" idea use karta hai.

**Interview follow-up.** Agar har mark 10^9 tak ho sakta? Tab 3 marks ka sum 3 × 10^9 tak ja sakta hai, jo `int` me fit nahi hota. Aap sum ko `long long` / `long` me rakhoge aur phir `3.0` se divide karoge. Double aisa sum exact rakh sakta hai, kyunki double lagbhag 9 × 10^15 tak ke poore numbers ke liye exact hai.

**Divide se pehle double banao, phir print format ko 2 decimals tak round karne do.**
