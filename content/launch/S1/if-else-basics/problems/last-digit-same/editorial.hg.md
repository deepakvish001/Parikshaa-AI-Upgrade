## Samasya

**Aapko 2 poore numbers `a` aur `b` milte hain (har ek -10^9 se 10^9 tak). Agar unke aakhri digits barabar hain, sign chhodkar, to `SAME` chhapo, warna `DIFFERENT` chhapo.**

```text
Input:  -472 1302
Output: SAME
```

Yahan `if` simple hai: 2 digits ka ek comparison. Jaal usse pehle wale step me hai. **Negative** number ka aakhri digit nikaalna utna aasaan nahi jitna dikhta hai, aur jo 3 languages aap jaante ho wo `-472 % 10` par ek doosre se sahmat bhi nahi.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `a` aur `b`. Starter ne unhe pehle se `int` variables me padh liya hai.

- Kya number negative ho sakta hai? **Haan.** Nuksaan minus sign ke saath likha jaata hai, jaise -472.
- Kya sign aakhri digit badalta hai? **Nahi.** -472 ka aakhri digit 2 hai, bilkul 472 jaisa.
- Kya number 0 ho sakta hai? **Haan.** 0 ka aakhri digit 0 hai.
- Kya `int` kaafi hai? **Haan.** Numbers -10^9 aur 10^9 ke beech rehte hain, aur -10^9 ka `abs` 10^9 hai, jo fit hota hai.

**Output.** Ek shabd: `SAME` ya `DIFFERENT`, capital letters me.

**Process.** Har number ka sign hatao. Har ek ka aakhri digit lo. 2 digits compare karo.

> **Note:** C, C++, Java aur JavaScript me `%` ka leftover left number ka sign leta hai: `-472 % 10` -2 hai. Python me ye right number ka sign leta hai: `-472 % 10` 8 hai. Dono me se koi bhi digit 2 nahi hai. Pehle `abs` sabko ek jaisa bana deta hai.

## Hal tak pahuncho

Chalo kuch jodiyan haath se try karte hain.

**Udaharan 1:** `-472 1302` → `SAME`

Kyun ye example? Ye pehla sample hai. Bina sign ke humare paas 472 aur 1302 hain. Dono 2 par khatam hote hain. Ye sample saadhe `a % 10` wale idea ko pehle hi tod deta hai: C++ me wo -2 aur 2 deta hai.

**Udaharan 2:** `58 -17` → `DIFFERENT`

Kyun ye example? Ye doosra sample hai. Digits 8 aur 7 hain. Yahan sign jawab nahi badalta, par humara code -17 ko phir bhi bina crash ke aur bina digit gadbad kiye sambhale.

**Udaharan 3:** `-13 3` → `SAME`

Kyun ye example? Jaal ki sabse chhoti tasveer. Insaan dekhta hai "13 aur 3, dono 3 par khatam". C++ ka `% 10` -3 aur 3 dekhta hai. Python ka `% 10` 7 aur 3 dekhta hai. Sirf `abs(x) % 10` 3 aur 3 dekhta hai.

**Udaharan 4:** `13 23` → `SAME`

Kyun ye example? 2 numbers alag hain, par aakhri digits milte hain. Jo program poore numbers compare karta hai, `a == b`, wo yahan `DIFFERENT` chhapta hai. Hum digits compare karte hain, numbers nahi.

**Observations.**

- `x` ka aakhri digit `abs(x) % 10` hai, har `x` ke liye, positive, negative ya 0.
- Jab dono digits taiyaar hon, faisla ek condition hai: `da == db`.
- `abs` casting aur math wale chapter se hai; `%` arithmetic wale chapter se. Sirf `if` naya hissa hai.

### Brute force

Har number ko text me likho, bina sign ke, aur aakhri character dekho:

```text
READ a, b
ta ← text of abs(a)
tb ← text of abs(b)
IF last character of ta == last character of tb:
    PRINT "SAME"
ELSE:
    PRINT "DIFFERENT"
```

Insaan aise hi karta hai: likhe hue number ka aakhir dekhta hai. Ye sahi hai. Ye thoda dheema hai, kyunki ye 10 characters tak ka text banata hai, aur isme string tools chahiye jo aap baad me theek se seekhoge. Maths wala tareeka chhota hai.

### Optimal

```text
READ a, b
da ← abs(a) % 10
db ← abs(b) % 10
IF da == db:
    answer ← "SAME"
ELSE:
    answer ← "DIFFERENT"
PRINT answer
```

Pehle sample par: `abs(-472)` 472 hai, aur 472 % 10 = 2. `abs(1302)` 1302 hai, aur 1302 % 10 = 2. Condition `2 == 2` true hai, isliye jawab `SAME` hai. Doosre sample par: 8 aur 7, condition false hai, aur `else` block `DIFFERENT` deta hai.

**Ek galat mod: `abs` nahi.** `if (a % 10 == b % 10)`. Ye tab chalta hai jab dono numbers positive hon, aur tab bhi jab dono negative hon, kyunki dono leftovers ko minus sign milta hai. Ye tab fail hota hai jab sign alag hon: `-472 1302` -2 ko 2 se compare karta hai.

**Python me wahi galat mod.** Python me `a % 10` kabhi negative number nahi deta, isliye safe dikhta hai. Par `-472 % 10` 8 hai, kyunki Python division ko neeche -48 tak round karta hai, aur -472 - (-48 × 10) = 8. Isliye `-472 1302` 8 aur 2 deta hai. Aur `-3 7` 7 aur 7 deta hai, jo `SAME` kehta hai jabki asli digits 3 aur 7 hain.

> **Note:** Jab number negative ho sakta hai, to poochho: "meri language me `%` minus sign ke saath kya karta hai?" Agar pakka nahi pata, to pehle `abs` use karo. `abs(x) % 10` har language me wahi digit deta hai.

**Ek aur galat mod.** Poore numbers compare karna, `a == b`. Ye sawaal bahut jaldi padhta hai. Statement me "same" sirf aakhri digit ke baare me hai.

## Code likho

Submit se pehle ye check karo:

- Kya main dono numbers ke liye `abs(x) % 10` use karta hoon (Java aur JavaScript me `Math.abs`)?
- C me, kya maine `abs` ke liye `stdlib.h` include kiya? C++ me, `cstdlib`?
- Kya main 2 digits ko `==` se compare karta hoon?
- Kya shabd `SAME` aur `DIFFERENT` capitals me sahi likhe hain?
- Kya maine alag signs wali jodi test ki, jaise `-13 3`?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `-472 1302` par dry-run karte hain.

[[visual:last-digit-dry-run]]

| Step | a | b | da | db | answer |
|---|---|---|---|---|---|
| read | -472 | 1302 | – | – | – |
| da | -472 | 1302 | 2 | – | – |
| db | -472 | 1302 | 2 | 2 | – |
| check | -472 | 1302 | 2 | 2 | SAME |

Phir `SAME` chhapta hai.

**Time complexity (samay) kya hai?** O(1). `abs` ke 2 calls, `%` ke 2 use, ek comparison aur ek print. Brute force O(digits) hai, har number ke zyada se zyada 10 characters.

**Space complexity kya hai?** Optimal ke liye O(1): 4 chhote numbers. Brute force 2 chhoti strings rakhta hai.

**Dilchasp observations.**

- `x` aur `-x` ka aakhri digit hamesha ek hi hota hai. `abs` bilkul yahi kehta hai.
- Jawab sirf 2 digits par tika hai, isliye input ki bas 10 × 10 = 100 kismein hain. Unme se sirf 10 `SAME` hain.
- Agar 2 numbers ka aakhri digit ek hai, to unka difference 0 par khatam hota hai, jab dono ka sign ek ho. Alag signs ke saath, unka sum dekho: -472 + 1302 = 830.

**Aam galtiyan.**

- Kisi bhi language me `abs` ke bina `a % 10`.
- `abs(a % 10)`: C++ aur Java me sahi, par Python me galat, jahan `-472 % 10` pehle se 8 hai.
- Khud `a` aur `b` ko compare karna.
- C me `abs` ka header bhool jaana.

> **Note:** Sign wale number puzzles ke liye hamesha 3 tests rakho: dono positive, dono negative, aur ek-ek. Sign wala bug aksar mixed case me chhupa hota hai.

**Related problems.** `water-level-alert` bhi ek gap chhapta hai jo kabhi negative nahi hona chahiye. `atm-withdraw-check` bade numbers par ek condition use karta hai, jahan type utna hi zaroori hai jitna `if`.

**Interview follow-up.** Kaise check karoge ki **pehle** digits milte hain? Iske liye `% 10` nahi le sakte. Aapko baar-baar 10 se divide karna padega jab tak ek digit na bache, jisme loop chahiye. Wo loops wale chapters me aata hai.

**Kisi bhi poore number ke aakhri digit ke liye, pehle sign hatao: `abs(x) % 10`.**
