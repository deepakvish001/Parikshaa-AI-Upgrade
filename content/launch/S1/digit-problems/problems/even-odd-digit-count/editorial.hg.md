## Samasya

**Ek poora number `n` padho, 0 se 10^18 tak. Ek line par 2 ginti chhapo: uske kitne digits even hain, aur kitne odd. Number 0 me 1 even digit hai.**

```text
Input:  52806
Output: 4 1
```

Ye phir se digit loop hai, ab uske andar ek faisle ke saath. Har round `n % 10` se aakhri digit leta hai, poochta hai "even ya odd?", sahi counter me 1 jodta hai, aur `n / 10` se digit hata deta hai. Yahan do jaal hain: digit 0, jo even hai, aur number 0, jahan loop kabhi nahi chalta.

## Samasya samjho

**Input.** Ek poora number `n`, dukaan ka wo number jo Kirti ko paint karna hai. Starter ne use pehle se `n` naam ke 64-bit variable me padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** Wo ek `0` ki tarah paint hota hai, isliye jawab `1 0` hai.
- Kya `n` 10^18 ho sakta hai? **Haan.** Wo ek 1 aur 18 zeros hai: 18 even digits aur 1 odd digit.
- Kya 0 even digit hai? **Haan.** Number even hota hai jab 2 se bhaag dene par koi remainder na bache, aur 0 / 2 = 0 hai, remainder 0.
- Kya `n` ek `int` me aata hai? **Nahi.** Usme 19 digits ho sakte hain, isliye use `long long` ya `long` chahiye.

**Output.** Ek line: even ginti, ek space, odd ginti. Ye 2 ginti milkar hamesha digits ki ginti ke barabar hoti hain.

**Process.** Agar `n` 0 hai, to jawab 1 even aur 0 odd hai. Warna, daayein se har digit `d` ke liye, `d % 2 == 0` ho to `even` me 1 jodo, aur na ho to `odd` me.

> **Note:** Test `d % 2 == 0` hi "even" ka poora niyam hai. Even digits ki list ki zaroorat nahi. 2 se bhaag dene par remainder 0, 2, 4, 6, 8 ke liye 0 aur baaki ke liye 1 hai.

## Hal tak pahuncho

Chalo kuch numbers haath se paint karte hain, ek baar me ek digit.

**Udaharan 1:** `52806` → `4 1`

Kyun ye example? Ye pehla sample hai, aur iske beech me ek 0 hai. Daayein se digits 6, 0, 8, 2, 5 hain. Inme se chaar even hain, 0 ko milakar. Sirf 5 odd hai.

**Udaharan 2:** `13579` → `0 5`

Kyun ye example? Ye doosra sample hai. Har digit odd hai, isliye even counter kabhi nahi hilta. 0 ki ginti bhi chhapti hai: output me hamesha 2 numbers hote hain.

**Udaharan 3:** `0` → `1 0`

Kyun ye example? Ye khaas case hai. Condition `n > 0` shuru me hi false hai, isliye loop 0 round chalta hai aur dono counters 0 rehte hain. Par deewar par phir bhi neele rang me ek `0` dikhta hai. Isliye sahi jawab `1 0` hai, `0 0` nahi.

**Udaharan 4:** `1000000000000000000` → `18 1`

Kyun ye example? Ye sabse bada input hai. Isme 18 zeros hain, aur har ek even hai. Jo program bhool jaaye ki 0 even hai, wo `0 19` chhapega. Jo program `n` ko `int` me padhe, use bilkul alag number milta hai.

**Observations.**

- Har digit bilkul ek counter me jaata hai, isliye `even + odd` digits ki ginti ke barabar hai.
- Digits ka kram maayne nahi rakhta; sirf har tarah ke kitne hain.
- 0 hi akela input hai jahan akela loop galat hai.
- Ginti zyada se zyada 19 hai, isliye `even` aur `odd` `int` ho sakte hain. Sirf `n` ko 64-bit hona chahiye.

### Brute force

Number ko text me likho aur har character check karo:

```text
READ n as text
even ← 0, odd ← 0
FOR each character ch:
    IF ch is one of "02468": even ← even + 1
    ELSE: odd ← odd + 1
PRINT even, odd
```

Python me `str(0)` `"0"` hai, isliye 0 ko bina khaas case ke uska ek even digit mil jaata hai. Hamara test tool ise checker ki tarah use karta hai. Par ye digit ka hisaab chhupa deta hai, aur is course me C me abhi strings nahi aayi hain.

### Optimal

```text
READ n          (64-bit)
even ← 0, odd ← 0
IF n == 0: even ← 1
WHILE n > 0:
    d ← n mod 10
    IF d mod 2 == 0: even ← even + 1
    ELSE: odd ← odd + 1
    n ← n / 10
PRINT even, odd
```

Loop se pehle wala `if` 0 ko sambhalta hai. Har doosre number ke liye wo chhoot jaata hai, aur loop har digit ko ek counter me daalta hai.

**Ek galat mod: even digits ki list banana.** Kuch log `if (d == 2 || d == 4 || d == 6 || d == 8)` likhte hain. Ye poora dikhta hai, kyunki log yahi even digits sochte hain. Par 0 gaayab hai, isliye har 0 `odd` me jaata hai. Tab sample 52806 `3 2` chhapta hai. `% 2` test koi digit nahi bhool sakta, isliye wo behtar hai.

**Ek aur galat mod: 0 bhoolna.** `if` ke bina program har positive number ke liye sahi hai. `n` = 0 ke liye wo `0 0` chhapta hai, jaise deewar khaali ho. Ek hidden test ise pakadta hai.

**Teesra galat mod: `int` me padhna.** Loop bilkul sahi hai, par `n` ek `int` hai. 10^18 ke liye read fail hota hai, `cin` 2147483647 rakh deta hai, aur program us number ke digits ginta hai: `6 4`.

> **Note:** Jab tum cases ki list banakar check likhte ho, to poochho ki kya chhoot gaya. `d % 2 == 0` jaisa niyam har digit ko ek saath dhak leta hai, isliye wo list se zyada surakshit hai.

## Code likho

Submit se pehle ye check karo:

- Kya `n` ek `long long` (C, C++) ya `long` (Java) hai? C me, kya wo `%lld` se padha gaya hai?
- Kya program `n` = 0 ke liye `1 0` chhapta hai?
- Kya even test `d % 2 == 0` hai, taaki 0 even gina jaaye?
- Kya har digit bilkul ek counter me jaata hai?
- Kya pehle even ginti, phir ek space, phir odd ginti chhapti hai?
- Kya line ek baar, loop ke baad, chhapti hai?

[[code-tabs]]

JavaScript me code `BigInt` use karta hai, kyunki 10^18 `Number` ki sahi range se aage hai. `BigInt` ke saath har constant ko ek `n` chahiye: `10n`, `2n` aur `0n`.

## Jaancho aur seekho

Chalo code ko pehle sample, `52806`, par dry-run karte hain.

[[visual:parity-dry-run]]

| Round | pehle n | d | baad me even | baad me odd | baad me n |
|---|---|---|---|---|---|
| 1 | 52806 | 6 | 1 | 0 | 5280 |
| 2 | 5280 | 0 | 2 | 0 | 528 |
| 3 | 528 | 8 | 3 | 0 | 52 |
| 4 | 52 | 2 | 4 | 0 | 5 |
| 5 | 5 | 5 | 4 | 1 | 0 |

Ab `n` 0 hai, aur loop rukta hai. Program `4 1` chhapta hai. Round 2 sabse zaroori hai: 0 `even` me gaya.

**Time complexity (samay) kya hai?** O(d), jahan `d` digits ki ginti hai: zyada se zyada 19 round. Har round ek remainder, ek test aur ek division hai.

**Space complexity kya hai?** O(1): bas `n`, `d` aur 2 counters.

**Dilchasp observations.**

- Ek jaldi self-check: `even + odd` digits ki ginti ke barabar hona chahiye. 52806 ke liye ye 4 + 1 = 5 hai.
- Tests jaalon par nishana lagate hain: khud 0, zeros se bhare numbers, saare even aur saare odd numbers, aur `int` ke liye bahut bade numbers.
- Yahi "loop ke andar test" wala vichaar kisi bhi tarah ke digit gin sakta hai: 5 se bade digits, 7 ke barabar digits, waghera.

**Aam galtiyan.**

- `n` = 0 ke liye `0 0` chhapna.
- Digit 0 ko odd maanna, ya dono me se koi nahi.
- Odd ginti pehle chhapna.
- Space bhoolna, jisse `4 1` `41` ban jaata hai.
- `n` ko `int` me padhna.
- `d = n % 10` se pehle `n = n / 10` karna, jisse aakhri digit chhoot jaata hai aur aakhir me ek nakli 0 gina jaata hai.

> **Note:** Loop ke andar kram maayne rakhta hai: pehle digit lo, phir use use karo, phir hatao. Agar pehle hataoge, to round 1 aakhri digit kabhi nahi dekhta, aur aakhri round ek aisa 0 dekhta hai jo hai hi nahi.

**Related problems.** `product-of-digits` wahi loop use karta hai par digits ka guna karta hai. `decimal-to-binary` aise digits banata hai jo sirf 0 ya 1 hain, aur use bhi `n` = 0 ko dhyaan se sambhalna padta hai.

**Interview follow-up.** Un digits ko kaise gino jo apne daayein wale digit se bade hain? Chalte-chalte pichhla digit ek variable me rakho. Phir poochho: 1 digit wala number kya de, aur 0 kya de?

**Digit loop ke andar har digit ko `d % 2 == 0` se chhaanto, `n` ko 64 bits me rakho, aur number 0 ke liye, jahan loop kabhi nahi chalta, `1 0` chhapo.**
