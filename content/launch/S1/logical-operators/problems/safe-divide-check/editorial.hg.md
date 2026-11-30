## Samasya

**2 poore numbers `a` aur `b` (har ek −10^9 se 10^9 tak, aur `b` 0 ho sakta hai). Agar `b != 0 && a % b == 0` to `YES` chhapo, warna `NO` chhapo.**

```text
Input:  84 7
Output: YES
```

Check `a % b == 0` aasaan hai. Mushkil hissa wo ek input hai jahan ye kabhi nahi chalna chahiye: `b = 0`. Ye problem **short-circuit** ke baare me hai. `A && B` me, agar `A` false hai, to `B` chalta hi nahi. Isliye 2 hisson ka order style ki baat nahi hai. Ek order safe hai, aur doosra order crash karta hai.

## Samasya samjho

**Input.** Ek line me 2 poore numbers. Starter ne unhe pehle se `int` variables `a` aur `b` me padh liya hai.

- "b a ko divide karta hai" ka matlab kya hai? `a`, `b` guna koi poora number hai. Tab remainder `a % b` 0 hai.
- Agar `b` 0 ho to? 0 se divide karne ka koi jawab nahi hai. C aur C++ me `a % 0` program ko ek signal se maar deta hai. Java me ye `ArithmeticException` throw karta hai. Statement kehta hai: `b = 0` ke liye `NO` chhapo.
- Agar `a` 0 ho aur `b` na ho to? Tab jawab `YES` hai. 0 = `b` × 0, aur `0 % b` 0 hai.
- Negative numbers ka kya? `-12 % 4` 0 hai (JavaScript me `-0`, jo phir bhi 0 ke barabar hai). `-35 % 6` kisi bhi language me 0 nahi hai. Non-zero remainder ka sign languages me badalta hai, par wo 0 hai ya nahi, ye nahi badalta.

**Output.** Ek line par ek shabd: `YES` ya `NO`.

**Process.** Pehle pakka karo ki `b` 0 nahi hai. Sirf tab remainder lo aur use 0 se compare karo.

> **Note:** Jo check agle check ki hifazat kare use **guard** kehte hain. Yahan guard `b != 0` hai, aur ye `a % b` ki hifazat karta hai. Guard `&&` ke baayein jaata hai, taaki wo pehle chale.

## Hal tak pahuncho

Chalo checker ko haath se try karte hain.

**Udaharan 1:** `84 7` → `YES`

Kyun ye example? Ye pehla sample hai. Guard `7 != 0` true hai, isliye `84 % 7` chalta hai. 84 = 7 × 12, isliye remainder 0 hai. Dono hisse true hain.

**Udaharan 2:** `50 0` → `NO`

Kyun ye example? Ye doosra sample hai, aur isi ke liye ye problem hai. Guard `0 != 0` false hai. `&&` ko pehle se pata hai ki jawab false hai, isliye wo ruk jaata hai. `50 % 0` kabhi nikalta hi nahi. Koi crash nahi.

**Udaharan 3:** `-35 6` → `NO`

Kyun ye example? Ek negative `a` jo multiple nahi hai. C++ aur Java me `-35 % 6` `-5` hai. Python me ye 1 hai. Alag numbers, par koi bhi 0 nahi, isliye har language `NO` kehti hai.

**Udaharan 4:** `0 0` → `NO`

Kyun ye example? Ye aisa case lagta hai jahan "0, 0 ko divide karta hai" true ho sakta hai. Rule ko fark nahi padta: `b` 0 hai, isliye guard false hai, aur jawab `NO` hai. Ye test galat jagah guard wale program ko bhi pakadta hai.

**Observations.**

- Rule 2 hisson ka ek `&&` hai, aur hisson ka sirf ek order safe hai.
- Jab guard false ho, jawab pehle se pata hai: `NO`.
- Sirf "kya remainder 0 hai?" matter karta hai, isliye negative numbers ke liye `%` ke sign ke niyam jawab nahi badalte.

### Brute force

`b = 0` ko apne `if` se sambhalo, phir wapas guna karke division check karo:

```text
READ a, b
IF b == 0:
    PRINT "NO"
ELSE:
    q ← a / b        (whole-number division)
    IF q × b == a:
        PRINT "YES"
    ELSE:
        PRINT "NO"
```

Ye safe hai, kyunki division `else` ke andar baitha hai. Ye guard ka lamba roop hai: bahar wala `if` wahi karta hai jo `&&` ek line me karta hai. Ye chalta hai, par isme `if` ke 2 level aur ek extra variable lagta hai.

### Optimal

```text
READ a, b
nonzero ← (b != 0)
ok      ← nonzero AND (a % b == 0)     (stop if nonzero is false)
IF ok:
    PRINT "YES"
ELSE:
    PRINT "NO"
```

C++ ya Java ki ek line me: `if (b != 0 && a % b == 0)`. `84 7` par dono hisse true hain. `50 0` par baayein hissa false hai aur daayein hissa chhoot jaata hai.

**Ek galat mod: guard aakhir me.** Wahi 2 hisse, ulte order me:

```text
if (a % b == 0 && b != 0)
```

Maths ki tarah padho to iska matlab wahi hai. Par code baayein se daayein chalta hai. `13 0` ke liye `13 % 0` pehle chalta hai. C++ me program signal SIGFPE se maar diya jaata hai ("floating point exception", bhale hi koi decimal nahi hai). Java me ye `ArithmeticException: / by zero` ke saath ruk jaata hai. Sample `50 0` hi ye bug dikha deta hai. Us sample ke bina, program `b != 0` wale har test ko pass kar leta.

> **Note:** C aur C++ me 0 se divide karna undefined behaviour hai. Zyaadatar computers par ye crash karta hai, par language iska wada nahi karti. Crash par kabhi bharosa mat karo. Guard par bharosa karo.

**Ek aur galat mod: `||`.** `b != 0 || a % b == 0` paas lagta hai. Par `||` pehle true par ruk jaata hai. Isliye kisi bhi `b` ke liye jo 0 nahi hai, poori condition true hai, aur `-15 4` `YES` chhapta hai. Aur jab `b` 0 ho, baayein side false hai, isliye `||` aage `a % 0` tak jaata hai. C++ aur Java me ye crash karta hai. JavaScript me `-15 % 0` `NaN` hai, isliye ye chupchaap `NO` chhap deta hai.

## Code likho

Submit se pehle ye check karo:

- Kya `b != 0` `&&` ke **baayein** hai?
- Kya jod `&&` hai, `||` nahi?
- Kya aap remainder ko `== 0` se 0 ke saath compare karte ho, 1 ya `-1` se nahi?
- Kya `0 0` `NO` chhapta hai, aur `0 5` `YES`?
- Kya aap `YES` aur `NO` capital letters me chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `84 7` par dry-run karte hain.

[[visual:divide-dry-run]]

| Step | a | b | nonzero | ok |
|---|---|---|---|---|
| read | 84 | 7 | – | – |
| guard | 84 | 7 | true | – |
| check | 84 | 7 | true | true |

Phir `YES` chhapta hai. Doosre sample `50 0` par guard wali row false dikhati hai, aur check wali row bina koi `%` kiye false rehti hai.

**Time complexity (samay) kya hai?** O(1). Ek comparison aur zyada se zyada ek remainder. Brute force bhi O(1) hai.

**Space complexity kya hai?** O(1): 2 numbers aur 2 flags.

**Dilchasp observations.**

- Short-circuit sirf speed ki trick nahi hai. Yahan ye tay karta hai ki program crash hoga ya nahi.
- `||` ki bhi yahi aadat hai: `A || B` me, agar `A` true hai, `B` chhoot jaata hai. Isliye `NO` ka test bhi safe likha ja sakta hai: `b == 0 || a % b != 0`. Ye hamare test ka De Morgan wala ulta roop hai, aur guard ab bhi baayein hai.
- `b = -1` aur `b = 1` har number ko divide karte hain, aur hamare rule se `b = 0` kisi ko nahi.

**Aam galtiyan.**

- Guard daayein: `a % b == 0 && b != 0`.
- `&&` ki jagah `||`.
- "Divide nahi hota" ke liye remainder ko `== 1` ya `> 0` se test karna, jo negative numbers par toot jaata hai.
- Guard bilkul bhool jaana, jisse har `b = 0` crash karta hai.

> **Note:** Jab bhi aap input se aane wale divisor ke saath `/` ya `%` likho, poochho: "kya ye 0 ho sakta hai?". Agar haan, to `&&` ke saath guard aage rakho. S2 me aap yahi idea array padhne se pehle ye check karne ke liye use karoge ki index array ke andar hai.

**Related problems.** `same-parity-both` `% 2` aur negative remainders ka sign wala jaal use karta hai. `intervals-overlap` 2 comparisons ko `&&` se jodkar test karta hai ki 2 ranges milti hain ya nahi.

**Interview follow-up.** Kaise check karoge ki `b` `a` ko divide karta hai **aur** quotient `a / b` even hai? Guard pehle, phir divisibility check, phir even check: `b != 0 && a % b == 0 && (a / b) % 2 == 0`. Har hissa tabhi chalta hai jab uske baayein ke saare hisse true hon.

**Guard `b != 0` pehle rakho, taaki short-circuit kabhi `a % 0` ko chalne na de.**
