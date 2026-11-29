## Samasya

**Kshitij tokens n, n + 1, n + 2, ... deta hai (1 ≤ n ≤ 10^9). Ek token lucky hai jab uska digit sum 10 ka multiple ho. Pehla lucky token `m` chhapo jisme `m ≥ n` ho, aise loop se jo ek lucky token milte hi `break` se ruk jaaye.**

```text
Input:  76
Output: 82
```

Ye problem 2 aisi cheezein jodta hai jo aap pehle se jaante ho. Digit chapter ka digit loop ek number ke digits jodta hai. Is chapter ka `break` search ko pehle hit par rok deta hai. Digit loop ko ek search loop ke andar rakho, aur poora program taiyaar hai.

## Samasya samjho

**Input.** Ek poora number `n`, agla token. Starter ne ise pehle hi ek `int` me padh liya hai.

- Kya `n` khud lucky ho sakta hai? **Haan.** 19 ka digit sum 10 hai, to 19 ka jawab 19 hai. Statement `m ≥ n` kehta hai, `m > n` nahi.
- Kya walk lambi ho sakti hai? Ye zyada se zyada 18 steps ki hai, aage dekhenge. To loop zyada se zyada 19 tries karta hai.
- Kya jawab 10^9 se aage ja sakta hai? **Haan**, thoda sa. `n = 10^9` ka jawab 1000000009 hai. Ye ab bhi `int` ki limit 2147483647 se bahut neeche hai.
- Kya digit sum 20 lucky hai? **Haan.** 20, 10 ka multiple hai. Waise hi 30, 40 aur aage, 80 tak.

**Output.** Ek number: pehla lucky token.

> **Note:** "10 ka multiple" ka matlab `s % 10 == 0` hai. Iska matlab `s == 10` nahi hai. Token 299 ka digit sum 20 hai, aur wo lucky hai.

## Hal tak pahuncho

Hume pehle se nahi pata ki kitne tokens try karne padenge. Yahi kaam "milne tak" chalne wale loop ka hai: `m = n` se shuru karo, `m` check karo, aur agar lucky nahi hai to `m + 1` par jao. Jab check safal ho, `break` karo.

**Udaharan 1:** `76` → `82`

Kyun ye example? Ye pehla sample hai, aur walk ek carry paar karti hai. 76 se 79 tak digit sums 13, 14, 15, 16 hain. Phir 80 ka digit sum 8 hai, kyunki 9 ban gaya 0 aur 7 ban gaya 8. Uske baad 81 deta hai 9 aur 82 deta hai 10. Hum 82 par break karte hain. Digit sum hamesha 1 se nahi badhta, isliye kisi formula se seedha jawab par nahi kood sakte; har token try karte hain.

**Udaharan 2:** `19` → `19`

Kyun ye example? Ye doosra sample hai. Sabse pehli try hi lucky hai. Jo loop `n + 1` se shuru ho, wo ise chhod dega aur 28 chhapega.

**Udaharan 3:** `1` → `19`

Kyun ye example? Ye sabse lambi walk hai. Tokens 1 se 9 ke digit sums 1 se 9 hain, token 10 ka digit sum phir se 1 hai, aur sums 10 tak sirf 19 par pahunchte hain. Ye 18 steps hain, is problem me sabse zyada.

**Udaharan 4:** `299` → `299`

Kyun ye example? Digit sum 20 hai, 10 nahi. Jo program `s == 10` check kare, wo 307 tak chalta rehta hai aur galat token chhapta hai.

| n | Tries | Dekhe gaye digit sums | Jawab |
|---|---|---|---|
| 76 | 7 | 13, 14, 15, 16, 8, 9, 10 | 82 |
| 19 | 1 | 10 | 19 |
| 1 | 19 | 1 se 9, 1 se 10 | 19 |
| 299 | 1 | 20 | 299 |

**Zyada se zyada 18 steps kyun?** `n` se, zyada se zyada 9 steps me hum aise token par pahunchte hain jo 0 par khatam hota hai. Use `b` kaho. 10 tokens `b`, `b + 1`, ..., `b + 9` sirf aakhri digit badalte hain, isliye unke digit sums lagataar 10 numbers hain. Kinhi bhi lagataar 10 numbers me se ek 10 ka multiple hota hai. To jawab zyada se zyada `b + 9` hai, jo zyada se zyada `n + 18` hai.

**Observations.**

- Search hamesha khatam hoti hai, upar wale bound ki wajah se. Yahan `while (true)` loop safe hai.
- Loop ke baad hume `m` chahiye, use chhapne ke liye. Isliye digit loop ko `m` ki copy par kaam karna chahiye.
- Har try me digit loop ke zyada se zyada 10 steps lagte hain, kyunki tokens me zyada se zyada 10 digits hain.

### Brute force

`n` se `n + 18` tak ke saare 19 tokens ek fixed `for` loop se dekho. Har ek ke digits jodo, aur pehla lucky rakh lo.

```text
READ n
answer ← -1
FOR m FROM n TO n + 18:
    s ← digit sum of m
    IF s MOD 10 = 0 AND answer = -1 THEN answer ← m
PRINT answer
```

Ye sahi hai, aur tez bhi. Par isme 2 kamzoriyan hain. Ise shuru se pehle bound 18 chahiye, aur wo bound hume sirf upar wale proof ki wajah se pata hai. Aur jawab milne ke baad bhi ye loop chalata rehta hai, jo bekaar kaam hai. Hamara Python brute check bilkul yahi karta hai, aur digits text ki tarah jodta hai.

### Optimal

```text
READ n
m ← n
LOOP FOREVER:
    t ← m
    s ← 0
    WHILE t > 0:
        s ← s + (t MOD 10)
        t ← t / 10
    IF s MOD 10 = 0 THEN BREAK
    m ← m + 1
PRINT m
```

Bahar wale loop ki apni koi condition nahi hai. Bahar nikalne ka ek hi raasta `break` hai, aur wo pehle lucky token par hota hai. Kyunki `break` sirf usi loop ko chhodta hai jisme wo likha hai, use bahar wale loop me hona chahiye, digit loop khatam hone ke baad, digit loop ke andar nahi.

**Ek galat mod: digits `m` se nikaalna.** `while (m > 0) { s += m % 10; m /= 10; }` likhne ka mann karta hai. Ye digits sahi jodta hai, par `m` ko 0 par chhod deta hai. 19 par program phir break karke 0 chhapta hai. 76 par aur bura hai: `m` 0 banta hai, phir 1, phir dobara 0, aur loop ko kabhi lucky token nahi milta. Hamesha pehle copy banao: `t = m`.

**Ek aur galat mod: `n + 1` se shuru karna.** "Agla token" sunke lagta hai "`n` ke baad wala". Par statement kehta hai token `n` ginti me hai. 64 ka jawab 64 hai, 73 nahi.

> **Note:** Ise `do-while` se bhi likh sakte ho: do { `m` ke liye `s` nikaalo; lucky nahi to `m++` } while (lucky nahi). `break` ke saath `while (true)` padhne me aasaan hai, kyunki test sirf ek baar likha jaata hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `m`, `n` se shuru hota hai, `n + 1` se nahi?
- Kya digit loop copy `t` use karta hai, taaki `m` safe rahe?
- Kya har naye token ke liye `s` wapas 0 hota hai?
- Kya test `s % 10 == 0` hai, `s == 10` nahi?
- Kya `break` bahar wale loop me hai, digit loop ke baad?
- Kya `76` par 82, `19` par 19 aur `1` par 19 chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `76` par code ka dry run karte hain.

[[visual:lucky-token-dry-run]]

| m | s | s % 10 | Kya hota hai |
|---|---|---|---|
| 76 | 13 | 3 | m banta hai 77 |
| 77 | 14 | 4 | m banta hai 78 |
| 78 | 15 | 5 | m banta hai 79 |
| 79 | 16 | 6 | m banta hai 80 |
| 80 | 8 | 8 | m banta hai 81 |
| 81 | 9 | 9 | m banta hai 82 |
| 82 | 10 | 0 | break |

Break ke baad program 82 chhapta hai.

**Time complexity (samay) kya hai?** Zyada se zyada 19 tries, aur har try me digit loop zyada se zyada 10 baar chalta hai. To ye O(19 × 10) hai, jo ek constant hai: `n = 10^9` par bhi program turant chalta hai.

**Space complexity kya hai?** O(1): bas `n`, `m`, `t` aur `s`.

**Dilchasp observations.**

- Agar har token ke liye `s` wapas 0 na ho, to sums jama hote jaate hain, aur program galat token par break karta hai.
- Bade tokens ke digit sums aksar 30 ya 40 hote hain. Isiliye `s == 10` zyada tar bade tests par fail hota hai, sirf kuch rare tests par nahi.

**Aam galtiyan.**

- `n + 1` se shuru karna, to lucky `n` chhoot jaata hai.
- Digits khud `m` se nikaalna, to chhapte waqt `m` 0 hota hai.
- `s % 10 == 0` ki jagah `s == 10` check karna.
- Bahar wale loop ke andar `s = 0` bhool jaana.
- `break` ko digit loop ke andar rakhna, jo sirf digit loop khatam karta hai.

> **Note:** Jab loop ke andar "copy karo aur mitao" wala hissa ho, to poochho: iske baad mujhe kaunsa variable abhi bhi chahiye? Sirf copy ko mitao.

**Related problems.** `add-until-limit` ek aur loop hai jo `break` se tab rukta hai jab koi condition pehli baar sach ho. `first-equal-neighbours` bhi pehle hit par rukta hai, par wahan hit har value ko uske pichhle value se compare karke milta hai.

**Interview follow-up.** Agar rule hota "digit sum `k` ka multiple hai", jahan `k` 50 tak ho? Upar wala proof ab chhota bound nahi deta, to aap fixed count par nahi, `break` par bharosa karoge. Dhoondho ki `k = 20` ke liye sabse lambi walk kitni lambi ho sakti hai.

**`m = n` se shuru karo, `m` ki copy ke digits jodo, aur pehle aise `m` par `break` karo jiska digit sum 10 ka multiple ho; wo kabhi 18 steps se zyada door nahi hota.**
