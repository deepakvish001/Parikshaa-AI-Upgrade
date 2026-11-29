## Samasya

**Do ticket numbers `a` aur `b` friendly pair hain jab 1 se bada koi number dono ko divide na kare, yaani jab `gcdOf(a, b) == 1` ho. Har pair ke liye `YES` ya `NO` print karo. Numbers 10^12 tak jaate hain.**

```text
Input          Output
3              NO
84 36          YES
17 5           YES
1 1
```

84 aur 36 dono 12 se divide hote hain, isliye wo friendly nahi hain. 17 aur 5 sirf 1 share karte hain. Aur 1 har number ke saath sirf 1 share karta hai, khud ke saath bhi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Friendly pair" kahani ka shabd hai. Poochho ki math me iska matlab kya hai, aur tumhe zaroori auzaar mil jaata hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **pairs** milte hain, har line me do numbers.
- Pair friendly hai jab **1 se bada koi number dono ko divide na kare**. Dono ko divide karne wala sabse bada number **gcd** hai, to friendly ka matlab **gcd = 1**. Aise numbers ko **coprime** kehte hain.
- Hum **`YES` ya `NO`** print karte hain, capital letters me, har pair ke liye ek line.
- Samasya **ek function** maangti hai: `gcdOf(a, b)`.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long gcdOf(long long a, long long b) {
    // return the greatest common divisor of a and b
}
```

Phir ek pair ka jawab bas `gcdOf(a, b) == 1 ? "YES" : "NO"` hai.

### Numbers ke baare me sawaal

- Kya koi number 1 ho sakta hai? **Haan**. Har `x` ke liye gcd(1, x) = 1, to jawab `YES` hai.
- Kya dono numbers barabar ho sakte hain? **Haan**. gcd(a, a) = a, to ye sirf 1 1 ke liye `YES` hai.
- Kya ek number doosre ko divide kar sakta hai? **Haan**, jaise 5 aur 100. Tab gcd chhota wala number hai.
- Wo kitne bade ho sakte hain? **10^12 tak.** Ye 32-bit `int` me nahi aata, isliye hum `long long` (C++) aur `long` (Java) lete hain.
- Kya koi number 0 ho sakta hai? **Nahi**. Har ticket number kam se kam 1 hai.

> **Note:** 10^12 wo line hai jo seedhe loop ko rok deti hai. Chhote number tak har `d` try karne me ek pair par 10^12 steps lag sakte hain.

### Output ke baare me sawaal

- Theek capitals me `YES` ya `NO`.
- 10^4 tak lines, isliye hum output jod kar ek baar print karte hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
17 5     ->  YES   (gcd 1)
```

**Kyun ye example?** Do primes. Ye sabse aasan friendly pair hai, aur Euclid is par teen chhote steps leta hai.

```text
84 36    ->  NO    (gcd 12)
```

**Kyun ye example?** Ye lesson wala example hai: common factor 12 turant nahi dikhta, par Euclid use do steps me dhoondh leta hai.

```text
4 6      ->  NO    (gcd 2)
```

**Kyun ye example?** Koi bhi number doosre ko divide nahi karta, phir bhi dono me factor 2 hai. Ye ek aam galat idea ko pakadta hai, jaise hum aage dekhenge.

Haath se chalane ke liye hum 17 5 lenge, kyunki ye gcd 1 tak pahunchta hai aur har step dikhata hai.

Kuch observations:

- Jawab sirf `gcdOf(a, b)` par nirbhar hai.
- `a` aur `b` ka kram zaroori nahi: gcd(a, b) = gcd(b, a).
- Agar dono numbers even hain, to jawab pakka `NO` hai. Par odd numbers bhi factor share kar sakte hain, jaise 9 aur 15.

### Brute force

Sabse seedha idea: 2 se lekar chhote number tak har `d` try karo, aur pehle aise `d` par ruk jao jo dono ko divide kare.

```python
def is_friendly(a, b):
    for d in range(2, min(a, b) + 1):
        if a % d == 0 and b % d == 0:
            return False
    return True
```

Ye sahi hai. Jab numbers me koi chhota factor common ho, to ye jaldi ruk jaata hai. Par 10^12 ke paas do friendly numbers par, jaise 1000000000000 aur 999999999999, ye lagbhag 10^12 baar chalta hai. Bahut zyada slow.

### Optimal

Lesson wala key insight yahan kaam aata hai: **Euclid ka niyam, gcd(a, b) = gcd(b, a % b), aur gcd(a, 0) = a.** Jo number `a` aur `b` dono ko divide kare, wo `a % b` ko bhi divide karta hai, isliye pair `(b, a % b)` ke common divisors wahi hain. Har step numbers ko chhota karta hai, aur jab doosra number 0 ho jaaye, to pehla number hi gcd hai.

```python
def gcd_of(a, b):
    while b != 0:
        r = a % b
        a = b
        b = r
    return a
```

Chalo 17 5 par haath se chalate hain, pehle step se shuru karke:

- `a = 17, b = 5`: `r = 17 % 5 = 2`, to pair (5, 2) banta hai.
- `a = 5, b = 2`: `r = 5 % 2 = 1`, to pair (2, 1) banta hai.
- `a = 2, b = 1`: `r = 2 % 1 = 0`, to pair (1, 0) banta hai.
- `b = 0`, to loop ruk jaata hai aur gcd 1 hai. Hum `YES` print karte hain.

> **Note:** Agar shuru me `a < b` ho, to pehla step bas dono ko adal-badal deta hai: 5 % 17 = 5, to (5, 17) ban jaata hai (17, 5). Koi alag case nahi chahiye.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar kehte hain "friendly matlab koi number doosre ko divide nahi karta". Ye 3 9 sahi deta hai (`NO`) aur 17 5 bhi sahi (`YES`). Par 4 6 me 2 common hai aur koi doosre ko divide nahi karta, to ye galat `YES` print karta hai. Aur 1 1 khud ko divide karta hai, to ye galat `NO` print karta hai. **Seekh: code se pehle kahani ke shabd ko ek exact math niyam me badlo. "Koi factor share nahi" gcd hai, divisibility nahi.**

Euclid tez hai: har do steps me numbers kam se kam aadhe ho jaate hain, isliye 10^12 ke liye bhi loop 100 se kam baar chalta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `a`, `b` aur `r` 64-bit hain? Haan: C++ me `long long`, Java me `long`. 10^12 ke liye ye chahiye.
- Kya loop rukta hai? Haan: `b` har step par chhota hota hai aur 0 tak pahunchta hai.
- Kya hum 1 se compare karte hain, 0 se nahi? Haan: `gcdOf(a, b) == 1`.
- Kya function ka naam `gcdOf` rakha, `gcd` nahi? Haan. C++ me `gcd` ka `std::gcd` se takraav ho sakta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har Euclid step, gcd, aur har jawab.

[[visual:coprime-dry-run]]

### Time complexity kya hai?

Euclid `O(log min(a, b))` steps chalta hai, 10^12 ke liye 100 se kam. To kul Time complexity `O(t·log(min(a, b)))` hai, 10^4 pairs ke liye zyada se zyada lagbhag 10^6 steps.

### Space complexity kya hai?

Logic ke liye `O(1)` extra, aur output text ke liye `O(t)`.

### Dilchasp observations

- 99 aur 100 jaise do padosi hamesha coprime hote hain: common divisor unke fark, 1, ko bhi divide karega.
- Euclid ke liye sabse slow pairs do padosi Fibonacci numbers hain, jaise 89 aur 55. Unhe bhi 10^12 ke liye 60 se kam steps chahiye.
- Yahi `gcdOf` deta hai `lcmOf(a, b) = a / gcdOf(a, b) * b`, jo is chapter ke bus wale problems ka auzaar hai.

### Aam galtiyan

- gcd ki jagah "koi doosre ko divide nahi karta" check karna.
- Numbers ko `int` me rakhna. 10^12 nahi aata, aur Java padhte waqt crash ho jaata hai.
- C++ function ka naam `gcd` rakhna, jo galti se library wala bula sakta hai.
- gcd ko 1 ki jagah 0 se compare karna.

### Edge cases jo hamare tests jaanchte hain

1 wale pairs, barabar numbers, ek number doosre ko divide kare, bina division ke common factor, padosi, do primes, sabse badi values 10^12, prime 999999999989, aur Fibonacci pairs jo Euclid se sabse zyada kaam karwate hain.

### Interview follow-ups

- "Kya teen numbers pairwise coprime hain?" Teeno pairs ke liye `gcdOf` check karo.
- "Kya `gcdOf` recursion se likh sakte ho?" `gcdOf(a, b) = b == 0 ? a : gcdOf(b, a % b)`.

**Reflection naye idea ko purane se jodta hai: Euclid bas pehle chapter wala `%` operator hai, jo baar-baar tab tak chalta hai jab tak remainder 0 na ho jaaye.**
