## Samasya

**3 poore numbers `a b c`, har ek -1000000 se 1000000 tak, aur `a` 0 nahi. `TWO`, `ONE` ya `NONE` chhapo: `a*x*x + b*x + c = 0` ke alag-alag real roots ki ginti.**

```text
Input:  1 -5 6
Output: TWO
```

Humein roots khud nahi chahiye. Humein sirf ye chahiye ki kitne hain, aur discriminant `disc = b*b - 4*a*c` ye bata deta hai. Iske sign ke 3 cases hain, isliye jawab 3 rungs wali ek ladder hai. Kaam 2 jagah hai: 0 wale rung ko sahi jagah rakhna, aur `disc` ko aise type me banana jo use sambhal sake.

## Samasya samjho

**Input.** Ek line me 3 poore numbers `a b c`. Starter ne unhe pehle se `long long` variables (Java me `long`) me padh liya hai.

- Kya `a` 0 ho sakta hai? **Nahi.** Tab equation quadratic nahi rehti, isliye input me ye kabhi nahi aata.
- Kya numbers negative ho sakte hain? **Haan.** `a`, `b` aur `c` me se koi bhi negative ho sakta hai.
- `disc` kitna bada ho sakta hai? `b*b` zyada se zyada 1000000000000 hai, aur `4*a*c` kisi bhi taraf zyada se zyada 4000000000000. Isliye `disc` -4000000000000 se 5000000000000 tak hai. Ye 2147483647, yaani `int` ki chhat, se bahut aage hai, par 64 bits me aaram se fit hota hai.

**Output.** Capital letters me ek shabd: `TWO`, `ONE` ya `NONE`.

**Process.** `disc` banao. Agar ye 0 se zyada hai, to 2 alag real roots hain. Agar ye bilkul 0 hai, to dono 2 roots ek hi number hain, isliye 1 hai. Agar ye 0 se kam hai, to koi real root nahi.

> **Note:** Hum kabhi square root nahi lete. `sqrt` decimal jawab deta hai jo thoda sa galat ho sakta hai. Poore number ka sign bilkul exact hai, aur humein bas wahi chahiye.

## Hal tak pahuncho

Chalo Pankaj Sir ki homework ki kuch equations haath se check karte hain.

**Udaharan 1:** `1 -5 6` → `TWO`

Kyun ye example? Ye pehla sample hai. `disc` hai 25 - 24 = 1, jo 0 se zyada hai. Roots 2 aur 3 hain.

**Udaharan 2:** `1 -4 4` → `ONE`

Kyun ye example? Ye doosra sample hai. `disc` hai 16 - 16 = 0. Equation hai `(x - 2)*(x - 2) = 0`, isliye dono roots 2 hain, aur ye 1 alag root hai. Jo ladder `TWO` ke liye `>= 0` use karti hai wo yahan `TWO` kehti hai.

**Udaharan 3:** `1 0 1` → `NONE`

Kyun ye example? `disc` hai 0 - 4 = -4. Koi real number khud se guna hokar -1 nahi deta, isliye koi real root nahi.

**Udaharan 4:** `1 1000000 1` → `TWO`

Kyun ye example? `disc` hai 1000000000000 - 4, ek bahut bada positive number. `int` me `b*b` ghoom kar negative number ban jaata hai, aur code galti se `NONE` kehta hai.

**Observations.**

- `disc` ke sign ke bilkul 3 cases hain: 0 se zyada, 0 ke barabar, 0 se kam. Isliye 2 conditions aur ek aakhri `else` sab kuch cover karte hain.
- `disc` ko `a` ke sign se farak nahi padta. `-1 0 1` aur `1 0 -1` dono ka `disc` = 4 hai.
- `disc` sirf ek patli dhaar par 0 hota hai. Random numbers ise lagbhag kabhi nahi chhoote, isliye ise jaan-boojh kar test karna padta hai.

### Brute force

School wale formula se 2 roots nikaalo, aur unhe dekho:

```text
READ a, b, c
s  ← square root of (b*b - 4*a*c)      (a complex number when it is negative)
r1 ← (-b + s) / (2*a)
r2 ← (-b - s) / (2*a)
IF r1 or r2 has an imaginary part: PRINT "NONE"
ELSE IF r1 == r2:                  PRINT "ONE"
ELSE:                              PRINT "TWO"
```

Ye sabse seedha (literal) tareeka hai: ye sach me roots nikaalta hai. Python me `cmath.sqrt` negative number ka square root bhi le leta hai. Par ye decimals use karta hai, isliye isme dhyan chahiye, aur ye sawaal ki zaroorat se kahin zyada kaam karta hai. C aur Java me to built-in complex square root hai hi nahi.

### Optimal

```text
READ a, b, c                  (64-bit)
disc ← b*b - 4*a*c
IF disc > 0:       ans ← "TWO"
ELSE IF disc == 0: ans ← "ONE"
ELSE:              ans ← "NONE"
PRINT ans
```

Doosra rung maan sakta hai ki `disc > 0` false tha. Isliye wo sirf `disc == 0` par chalta hai, aur `else` ko jo bacha wo milta hai: `disc < 0`.

**Ek galat mod: `TWO` ke liye `>= 0`.** "Real roots tab hain jab `disc >= 0`" maths ka ek sach fact hai. Par agar pehla rung `disc >= 0` ho, to wo `disc == 0` ko bhi pakad leta hai, aur uske neeche wala `ONE` rung kabhi nahi aata. Sample `1 -4 4` `TWO` chhapta hai.

**Ek aur galat mod: sirf 2 cases.** Kuch code `if (disc > 0) TWO else NONE` likhta hai aur beech wala case bhool jaata hai. Tab `1 -4 4` `NONE` chhapta hai. Sign ke 3 cases hain, aur ladder ko saare 3 chahiye.

**Teesra galat mod: `long` sirf left side par.** Java me `int` variables ke saath `long disc = b * b - 4 * a * c;` safe lagta hai. Hai nahi. Java pehle `b * b` ko `int` me banata hai, wo ghoom jaata hai, aur sirf toota hua result `long` me copy hota hai. `1 1000000 1` ke liye code `NONE` chhapta hai.

> **Note:** Kisi calculation ka type uske hisson se aata hai, us variable se nahi jisme tum use rakhte ho. Pehle inputs ko `long long` (ya `long`) banao, phir unse bana har product 64-bit hoga.

## Code likho

Submit se pehle ye check karo:

- Kya `a`, `b` aur `c` C aur C++ me `long long` hain, aur Java me `long`?
- Kya `disc` bilkul `b*b - 4*a*c` hai, `4` ke saath?
- Kya pehla rung `disc > 0` hai, `>` ke saath, `>=` nahi?
- Kya `disc == 0` ka rung hai jo `ONE` chhapta hai?
- Kya aakhri `else` `NONE` chhapta hai?
- Kya kahin bhi `sqrt` ya decimal number nahi hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `1 -5 6`, par dry-run karte hain.

[[visual:roots-dry-run]]

| Step | a | b | c | disc | ans |
|---|---|---|---|---|---|
| read | 1 | -5 | 6 | – | – |
| disc | 1 | -5 | 6 | 1 | – |
| rung | 1 | -5 | 6 | 1 | TWO |

Phir `TWO` chhapta hai. Pehla rung `disc > 0` pehle hi true tha, isliye ladder wahin ruk gayi aur baaki 2 rungs kabhi poochhe hi nahi gaye.

**Time complexity (samay) kya hai?** O(1): 3 guna, 1 ghatana aur zyada se zyada 2 comparisons. Brute force bhi O(1) hai, par uska har step complex decimals ke saath kaam karta hai.

**Space complexity kya hai?** O(1): 3 numbers, `disc` aur jawab.

**Dilchasp observations.**

- `disc` bilkul tab 0 hota hai jab `a*x*x + b*x + c`, `a` guna ek perfect square ho, jaise `2 4 2` ke liye `2*(x + 1)*(x + 1)`.
- Jab `a` aur `c` ke sign alag hon, to `-4*a*c` positive hai, isliye `disc` 0 se zyada hai aur jawab hamesha `TWO` hai.
- JavaScript har number ko decimal ki tarah rakhta hai, par poore numbers 9007199254740991 tak exact rehte hain. Hamara `disc` usse bahut neeche hai, isliye saadha `Number` kaafi hai.

**Aam galtiyan.**

- Pehle rung me `>= 0`, jisse `ONE` kabhi nahi chhapta.
- `disc == 0` ka koi rung nahi.
- `disc` ke liye, ya `a`, `b` aur `c` ke liye `int`.
- `sqrt` use karna aur decimals compare karna.
- `b*b - 4*a + c` likh dena, ek chhoti chook jo jawab badal deti hai.

> **Note:** Sign par bani ladder ke liye hamesha 3 cases test karo: ek positive, ek negative, aur bilkul 0. 0 wala case hi random tests se chhoot jaata hai.

**Related problems.** `triangle-type` ek aur ladder hai jahan ek rung agle rung ka tang case hai, aur tang wala pehle aana chahiye. `movie-ticket-price` umar ke bands par ladder hai, jahan rungs ka order aur edges bhi jawab tay karte hain.

**Interview follow-up.** Jab `disc` perfect square ho to roots kaise chhapoge? Poore numbers se aisa `s` dhoondo ki `s*s == disc`, phir check karo ki `-b + s` aur `-b - s` `2*a` se poora divide hote hain ya nahi. Tum poore samay poore numbers me rehte ho, isliye kuch bhi thoda sa galat nahi hota.

**Roots ko 64 bits me `b*b - 4*a*c` ke sign se gino, aur bilkul 0 ko `> 0` aur aakhri `else` ke beech apna alag rung do.**
