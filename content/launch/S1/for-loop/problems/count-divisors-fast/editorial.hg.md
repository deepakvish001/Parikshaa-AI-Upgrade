## Samasya

**Tanvir ke paas `n` bulbs hain (1 ≤ n ≤ 10^12). Wo unhe `r` rows ke rectangle me tabhi laga sakta hai jab `r`, `n` ko poora divide kare. Batao `n` ke kitne divisors hain, aise loop se jo `i × i` ke `n` se bada hote hi ruk jaaye.**

```text
Input:  36
Output: 9
```

Is chapter me ye pehla loop hai jahan seedha loop bahut dheema hai. 1 se `n` tak loop chalana sahi hai, par `n = 10^12` par usme das laakh crore rounds lagte hain. Yahan trick ye hai ki loop bahut pehle rok do aur phir bhi har divisor gino.

## Samasya samjho

**Input.** Ek poora number `n`. Starter ne ise pehle hi ek 64-bit box me padh liya hai (C aur C++ me `long long`, Java me `long`).

- Kya `n` 1 ho sakta hai? **Haan.** Tab sirf 1 divisor hai, khud number 1.
- Kya `n` prime ho sakta hai, jaise 97? **Haan.** Tab jawab 2 hai: numbers 1 aur 97.
- Kya `n` perfect square ho sakta hai, jaise 36? **Haan.** Yahi case dhyan maangta hai, aage dekhenge.
- Kya `n` bahut bada ho sakta hai? Ye 10^12 tak jaata hai. Ye 32-bit `int` me nahi aata, jiski sabse badi value lagbhag 2.1 × 10^9 hai.

**Output.** Ek number: 1 se `n` tak ke kitne poore numbers `n` ko remainder 0 ke saath divide karte hain.

> **Note:** 1 aur `n` hamesha gine jaate hain. `n` bulbs ki 1 row aur 1 bulb ki `n` rows, dono Tanvir ke liye rectangle hain.

## Hal tak pahuncho

Asli baat: divisors jodiyon me aate hain. Agar `i`, `n` ko divide karta hai, to `n / i` bhi `n` ko divide karta hai, kyunki `i × (n / i) = n`. 36 ki jodiyan hain (1, 36), (2, 18), (3, 12), (4, 9) aur (6, 6). Har jodi me chhota number `n` ke square root se bada nahi hota. Isliye `i` ko sirf tab tak try karna hai jab tak `i × i ≤ n`, aur har hit ek saath 2 divisors deta hai.

**Udaharan 1:** `36` → `9`

Kyun ye example? Ye pehla sample hai, aur 36 ek perfect square hai. Hum `i` ko 1 se 6 tak try karte hain. Hits hain 1, 2, 3, 4 aur 6. Pehle 4 hits 2 divisors dete hain, yaani 8. `i = 6` wala hit (6, 6) deta hai, aur 6 sirf 1 divisor hai. Total 9. Agar har hit par 2 jodo, to 10 aata hai, jo galat hai.

**Udaharan 2:** `1000000` → `49`

Kyun ye example? Ye doosra sample hai. Loop sirf `i = 1000` tak chalta hai, das laakh tak nahi. 25 hits hain: unme se 24 hits 2 divisors dete hain aur `i = 1000` sirf 1 (kyunki 1000 × 1000 = 1000000). To 48 + 1 = 49. `n` tak wala loop yahan 1,000,000 rounds karta, aur fast loop 1,000 karta hai.

**Udaharan 3:** `97` → `2`

Kyun ye example? 97 prime hai. Hum `i` ko 1 se 9 tak try karte hain (kyunki 10 × 10 = 100 > 97). Sirf `i = 1` divide karta hai, aur wo jodi (1, 97) deta hai. Jawab 2 hai, aur loop ne sirf 9 rounds liye.

**Udaharan 4:** `1` → `1`

Kyun ye example? Sabse chhota input. `i = 1` par `1 × 1 ≤ 1`, aur 1, 1 ko divide karta hai. Saath hi `1 == 1 / 1`, to ye square root wala case hai. Hum 1 jodte hain, 2 nahi. Jawab 1 hai.

| n | Fast loop ke rounds | Hits | Square root? | Divisors |
|---|---|---|---|---|
| 1 | 1 | 1 | haan | 1 |
| 36 | 6 | 5 | haan | 9 |
| 97 | 9 | 1 | nahi | 2 |
| 1000000 | 1000 | 25 | haan | 49 |

**Observations.**

- Square root se bade har divisor `d` ka ek partner `n / d` hota hai jo square root se chhota hai. Isliye koi divisor nahi chhootta.
- Ek jodi me 2 alag numbers hote hain, bas jab `i × i = n` ho tab nahi. Tab jodi (i, i) hai, aur wo 1 divisor hai.
- Fast loop lagbhag `√n` rounds karta hai. 10^12 ke liye ye 10^6 rounds hain, jo jaldi ho jaate hain.

### Brute force

1 se `n` tak har number try karo aur jo `n` ko divide kare use gino.

```text
READ n
count ← 0
FOR d FROM 1 TO n:
    IF n MOD d = 0 THEN count ← count + 1
PRINT count
```

Ye "divisor" ka seedha matlab hai, isliye chhote `n` ke liye achha check hai. Par ye `n` rounds karta hai. `n = 10^12` par ye lagbhag 10^12 rounds hain, aur tez computer ko bhi kai minute lagte hain. Judge ise 1 second ke baad rok deta hai.

### Optimal

```text
READ n
count ← 0
FOR i FROM 1 WHILE i × i ≤ n:
    IF n MOD i = 0 THEN
        IF i = n / i THEN count ← count + 1
        ELSE count ← count + 2
PRINT count
```

`for` loop ki condition `i * i <= n` hai, `i <= n` nahi. Bas is ek badlav se sabse bade input par loop das laakh guna chhota ho jaata hai.

**Ek galat mod: hamesha 2 jodna.** Har hit par `count += 2` likhne ka mann karta hai, kyunki "divisors jodiyon me aate hain". 36 par ye 10 deta hai, kyunki jodi (6, 6) ko 2 numbers gin liya. Har perfect square is code ko tod deta hai, aur 1 bhi perfect square hai.

**Ek aur galat mod: `int` loop variable.** Agar `i` ek `int` hai, to `i * i` bhi `int` me hi nikalta hai. `i = 46341` par product 2,147,488,281 hai, jo `int` ki limit ke paar hai. Ye ghoom kar negative ban jaata hai, aur negative number hamesha `≤ n` hota hai. To bade `n` par loop kabhi nahi rukta. `i` ko `long long` banao (Java me `long`).

> **Note:** Python me `for i in range(...)` ko shuru hone se pehle apna end chahiye. Yahan end hai "jab tak `i * i <= n`", isliye Python code wahi loop `while` se likhta hai aur har round ke end me `i` me 1 jodta hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `n` ek 64-bit box me padha gaya hai?
- Kya loop variable `i` bhi 64-bit hai, taaki `i * i` overflow na ho?
- Kya loop 1 se shuru hota hai, 0 se nahi? (`n % 0` crash karta hai.)
- Kya condition `i * i <= n` hai, `<=` ke saath taaki square root bhi try ho?
- Kya `i == n / i` par 1 jodte ho, aur baaki par 2?
- Kya `36` par 9 chhapta hai, aur `1` par 1?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `36` par code ka dry run karte hain.

[[visual:divisors-dry-run]]

| i | i × i | 36 % i | Jodi | count |
|---|---|---|---|---|
| 1 | 1 | 0 | (1, 36) | 2 |
| 2 | 4 | 0 | (2, 18) | 4 |
| 3 | 9 | 0 | (3, 12) | 6 |
| 4 | 16 | 0 | (4, 9) | 8 |
| 5 | 25 | 1 | – | 8 |
| 6 | 36 | 0 | (6, 6) | 9 |

`i = 7` par `7 × 7 = 49 > 36`, to loop khatam hota hai aur 9 chhapta hai.

**Time complexity (samay) kya hai?** O(√n): loop lagbhag `√n` baar chalta hai, yaani 10^12 ke liye zyada se zyada 10^6 rounds. Brute force O(n) hai.

**Space complexity kya hai?** O(1): bas `n`, `i` aur `count`.

**Dilchasp observations.**

- Kisi number ke divisors ki ginti odd tabhi hoti hai jab wo perfect square ho. (i, i) hi aisi jodi hai jisme 1 member hai.
- `n ≤ 10^12` ke liye sabse badi ginti 6720 hai, 963761198400 ki. To `count` khud aaraam se `int` me aa jaata hai. Sirf `n` aur `i` ko 64 bits chahiye.

**Aam galtiyan.**

- Square root ke liye 2 jodna, to 36 par 10 aata hai.
- `n` tak loop chalana, jo sahi hai par bahut dheema.
- `i` ke liye `int` lena, to `i * i` overflow hota hai aur loop kabhi nahi rukta.
- Loop 0 se shuru karna, jo 0 se divide karta hai.
- `i * i < n` likhna, jo square root chhod deta hai, to 36 par 8 aata hai.

> **Note:** Ye loop jab bhi likho, ek perfect square zaroor test karo: 1, 36 aur 10^12 sab squares hain. Yahan zyada tar bugs (i, i) jodi me chhupe hote hain.

**Related problems.** `perfect-number-check` wahi jodiyan use karta hai, par divisors ginne ki jagah unhe jodta hai. `arithmetic-steps-list` ek aur `for` loop hai jahan start, step aur stop dhyan se chunne padte hain.

**Interview follow-up.** Saare divisors badhte order me kaise chhapoge? Har chhota `i` jaise hi loop use paaye, chhaap do. Bade partners `n / i` ghatte order me nikalte hain, to unhe save karo aur loop ke baad ulte order me chhapo. Iske liye array chahiye, jo agle chapter me aata hai.

**Divisors jodiyon (i, n / i) me aate hain, isliye 64-bit `i` ke saath loop sirf tab tak chalao jab tak `i * i <= n`, har jodi ke 2 jodo aur `i == n / i` par 1.**
