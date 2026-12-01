## Samasya

**Har `n` (10^9 tak) ke liye YES print karo agar uske digits ke factorials ka sum `n` ke barabar hai, warna NO. Ise teen functions se banao: `factorial(d)`, `digitFactorialSum(n)` aur `isStrong(n)`.**

```text
Input          Output
3              YES
145            NO
7              YES
2
```

1! + 4! + 5! = 1 + 24 + 120 = 145, to YES. 7! = 5040, jo 7 nahi hai, to NO. 2! = 2, to YES.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse kaam ka sawaal ek akele digit ke baare me hai: "0! kya hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` numbers milte hain, 2·10^4 tak.
- `n` ke har digit `d` ke liye hume **`d!`** chahiye, `d` nahi.
- Hum ye factorials jodte hain aur **sum ko khud `n` se compare karte hain**.
- **`0! = 1`.** Zero digit 1 jodta hai, 0 nahi.
- Teen functions, har ek ka ek kaam. Ye chapter ka idea apni sabse saaf shakal me hai: ek tool agle ko khilaata hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long factorial(int d) {
    // return d! for one digit d
}

long long digitFactorialSum(long long n) {
    // add factorial(d) for every digit d of n
}

bool isStrong(long long n) {
    // true if digitFactorialSum(n) == n
}
```

Hume har ek ka andar-bahar pata hai, aur calls ka kram bhi: `isStrong` `digitFactorialSum` ko bulata hai, jo `factorial` ko bulata hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** 1! = 1, to 1 strong hai.
- Kya `n` me digit 0 ho sakta hai? **Haan.** 40585 me hai, aur wo strong hai.
- `n` kitna bada ho sakta hai? **10^9.** Isme zyada se zyada 10 digits hain.
- Sum kitna bada ho sakta hai? **Zyada se zyada 10 × 9! = 3628800.** Ye `int` me aaraam se aata hai, par aadat ke liye hum `long long` / `long` rakhte hain.

> **Note:** Ek jaldi wali seema samay bachaati hai: kisi digit ka sabse bada factorial 9! = 362880 hai. Ise ek baar likh lo, aur pata chal jaata hai ki overflow nahi ho sakta.

### Output ke baare me sawaal

- `YES` ya `NO` capital letters me, har line me ek.
- Har number ka jawab hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
145  ->  YES
```

**Kyun ye example?** Ye mashhoor strong number hai, aur isme teen alag digits hain. Haath se chalane ke liye yahi example hai.

```text
40585  ->  YES
```

**Kyun ye example?** Isme ek 0 digit hai. 0! = 1 ke saath sum 24 + 1 + 120 + 40320 + 120 = 40585 hai. Agar 0! 0 hota, to sum ek kam hota aur hum NO print karte.

```text
7  ->  NO
```

**Kyun ye example?** Ek digit ka number. 7! = 5040, 7 nahi. Jo code factorials ki jagah khud digits jodta hai wo yahan YES bolta hai.

Kuch observations:

- Digits right se `n % 10` aur `n / 10` se nikaale ja sakte hain, wahi loop jo digit sum me tha.
- Sirf das values 0! se 9! tak ki kabhi zaroorat padti hai.
- Number ko sum se tab compare karna hai **jab tak** digit loop use khatam na kar de, ya aise function ke andar jise apni copy mili ho.

### Brute force

Python me sabse seedha idea: number ko text ki tarah padho, aur har character par library ka factorial lagao.

```python
import math

def is_strong(s):
    return sum(math.factorial(int(c)) for c in s) == int(s)
```

Ye sahi hai. Par ye dono tools chhupa deta hai jinka hume abhyaas karna hai, aur C++ me bulaane ko `math.factorial` hai hi nahi.

### Optimal

Hum har tool khud likhte hain. Pehle ek digit ka factorial. Loop 2 se shuru hota hai, to 0 aur 1 ke liye ye chalta hi nahi aur `result` 1 rehta hai:

```python
def factorial(d):
    result = 1
    for k in range(2, d + 1):
        result *= k
    return result
```

Phir digit loop, jo har digit ke liye `factorial` bulata hai:

```python
def digit_factorial_sum(n):
    total = 0
    while n > 0:
        d = n % 10
        total += factorial(d)
        n //= 10
    return total


def is_strong(n):
    return digit_factorial_sum(n) == n
```

Chalo `145` par haath se chalate hain, `total = 0` se shuru karke:

- `d = 145 % 10 = 5`: `factorial(5) = 120`, `total = 120`, `n = 14`.
- `d = 14 % 10 = 4`: `factorial(4) = 24`, `total = 144`, `n = 1`.
- `d = 1 % 10 = 1`: `factorial(1) = 1`, `total = 145`, `n = 0`.
- Loop khatam. `is_strong` `145 == 145` compare karta hai: true. Hum `YES` print karte hain.

> **Note:** `digit_factorial_sum` ke andar local `n` 0 ban jaata hai. Par `is_strong` ke paas abhi bhi apna `n = 145` hai, kyunki function ko copy mili thi. Isiliye comparison `is_strong` me hai, digit loop ke aakhir me nahi.

Ek galat raasta jo dekhna chahiye: aam pehla version digit loop aur comparison ek hi function me rakhta hai aur aakhir me `return total == n` likhta hai. Tab tak `n` 0 ho chuka hota hai, to jawab hamesha NO aata hai. **Seekh: jo loop number ko kha jaata hai wo use badal deta hai. Asli value bacha ke rakho, ya khaane ka kaam alag function ko do.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `factorial(0)` 1 lautata hai? Haan: loop 2 se shuru hota hai.
- Kya hum `factorial(d)` jodte hain, `d` nahi? Haan.
- Kya comparison asli `n` se hota hai? Haan, `isStrong` me.
- Kya har number ke liye ek line print hoti hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har digit aur uska factorial, aur har jawab.

[[visual:strong-number-helpers-dry-run]]

### Time complexity kya hai?

Ek number me zyada se zyada 10 digits hain, aur har `factorial(d)` zyada se zyada 8 multiplications karta hai. To har number apne `d` digits ke liye `O(d)` hai, aur kul Time complexity `O(t · d)` hai: lagbhag 2·10^4 × 10 calls.

### Space complexity kya hai?

`O(1)` extra: sirf `n`, `d` aur `total`.

### Dilchasp observations

- 10^9 tak sirf chaar numbers strong hain: 1, 2, 145 aur 40585. Hamare tests chaaron ko aur unke padosiyon ko use karte hain.
- Digits ke factorials ek baar 10 values ki chhoti table me rakhe ja sakte hain. Yahan har baar `factorial` bulana kaafi tez hai, aur zyada saaf bhi.
- Yahi digit loop pichhle problems me digit sum deta tha. Sirf uske andar ki line badli.

### Aam galtiyan

- 0! ko 0 maan lena, jisse 40585 NO print karta hai.
- Factorials ki jagah digits jodna, jisse har ek digit wala number strong lagta hai.
- Sum ko `n` se tab compare karna jab loop `n` ko zero bana chuka ho.
- Factorial ka product 0 se shuru karna, jisse har factorial 0 aata hai.

### Edge cases jo hamare tests jaanchte hain

Chaaron strong numbers, har ek digit wala number, kai zeros wale numbers, 145 ya 40585 ke digits doosre kram me, 144 aur 146 jaise padosi, aur 10^9.

### Interview follow-ups

- "8 ya zyada digits wale strong numbers kyun nahi hote?" 8 digit ka number kam se kam 10^7 hai, par uske digit factorials zyada se zyada 8 × 9! = 2903040 tak judte hain.
- "Das factorials ek baar store karo." Koi input padhne se pehle ek chhoti table `fact[0..9]` bhar lo.

**Reflection naye idea ko purane se jodta hai: digits ki nayi jaanch wahi purana digit loop hai, bas andar ek alag tool bulaya gaya.**
