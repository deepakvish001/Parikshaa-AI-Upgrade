## Samasya

**Har pair `a b` (har ek 1 se 10^9 tak) ke liye gcd aur lcm ek line me print karo. Euclid ke niyam wala `gcdOf(a, b)` aur usse bana `lcmOf(a, b)` use karo. lcm 10^18 ke kareeb ho sakta hai.**

```text
Input          Output
3              6 36
12 18          1 35
7 5            9 9
9 9
```

`12 18` ke liye dono ko baantne wala sabse bada number 6 hai, aur wo sabse chhota number jise dono baantte hain 36 hai. `7` aur `5` kuch share nahi karte, to gcd 1 hai aur lcm `7 × 5 = 35` hai. Barabar numbers se wahi number do baar milta hai.

## Samasya samjho

Turant code par mat koodo. Dono tools pichhle chapter ke hain, to yahan asli seekh unhe saath use karna aur **ek doosre se check karna** hai.

> **Note:** Interview me jab tum do aise jawab nikaalo jo ek niyam se jude hon, to niyam bolo aur use test ki tarah use karo. Yahan niyam `gcd × lcm = a × b` hai. Ye muft me kai bugs pakad leta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **pairs** milte hain, har line me do numbers.
- Har pair ke liye hum **do numbers** print karte hain: **pehle gcd**, phir **lcm**, ek space ke saath.
- lcm `gcdOf` se aana chahiye: **pehle divide, phir multiply**.
- Hum **sirf poore numbers** print karte hain. `36.0` galat jawab hai, chahe value sahi ho.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long gcdOf(long long a, long long b) {
    // Euclid's rule
}

long long lcmOf(long long a, long long b) {
    // a / gcdOf(a, b) * b
}

// in main: print gcdOf(a, b), " ", lcmOf(a, b)
```

`lcmOf` `gcdOf` ko bulata hai. To agar `gcdOf` sahi hai aur operations ka kram sahi hai, to `lcmOf` bhi sahi hai.

### Numbers ke baare me sawaal

- Kya `a` ya `b` 1 ho sakta hai? **Haan.** Tab gcd 1 hai aur lcm doosra number.
- Kya `a` aur `b` barabar ho sakte hain? **Haan.** Tab dono jawab `a` hain.
- Kya ek number doosre ko baant sakta hai? **Haan**, jaise `4 12`. Tab gcd chhota number hai aur lcm bada.
- Numbers kitne bade hain? **10^9 tak.** Har ek 32-bit `int` me aa jaata hai.

### Jawabon ke baare me sawaal

- gcd kitna bada ho sakta hai? **Zyada se zyada `min(a, b)`**, to ye `int` me aa jaata hai.
- lcm kitna bada ho sakta hai? **10^18 ke kareeb.** `1000000000 999999999` ke liye gcd 1 hai, aur lcm `999999999000000000` hai. Iske liye C++ me `long long`, Java me `long` aur JavaScript me `BigInt` chahiye.

> **Note:** Inputs `int` me aate hain, gcd `int` me aata hai, aur phir bhi ek jawab nahi aata. Overflow un values me chhupa hai jo hum nikaalte hain, un values me nahi jo hum padhte hain.

## Hal tak pahuncho

Chalo kuch examples dekhte hain.

```text
12 18  ->  6 36
```

**Kyun ye example?** Ye ek normal pair hai jo ek factor share karta hai. Dono jawab haath se check ho sakte hain: `12 = 6 × 2`, `18 = 6 × 3`, aur `36 = 12 × 3 = 18 × 2`.

```text
7 5    ->  1 35
```

**Kyun ye example?** Numbers koi factor share nahi karte, to gcd 1 hai aur lcm poora product. Ye wo case hai jisme lcm sabse bada ho sakta hai.

```text
4 12   ->  4 12
```

**Kyun ye example?** Ek number doosre ko baantta hai. gcd chhota number hai aur lcm bada. Achhe tareeke ko iske liye alag case nahi chahiye.

Haath se hum `12 18` chalayenge. Ye chhota hai aur isme ek asli common factor hai.

Kuch observations:

- `gcd(a, b) ≤ min(a, b)` aur `lcm(a, b) ≥ max(a, b)`.
- **`gcd × lcm = a × b`.** Kyun? Dono numbers ko primes me likho. Har prime ke liye gcd **chhoti** power leta hai aur lcm **badi** power. Chhoti plus badi dono powers ka jod hai, jo theek wahi hai jo `a × b` me hai.
- Is niyam se `lcm = a × b / gcd`. Aur kyunki gcd `a` ko baantta hai, hum `lcm = a / gcd × b` bhi likh sakte hain, jo bada product kabhi nahi banata.

### Brute force

gcd ke liye sabse seedha idea: `min(a, b)` se neeche 1 tak har `d` try karo, aur pehle us par ruko jo dono ko baante. lcm ke liye: `max(a, b)`, phir `2 × max`, aur aage, jab tak doosra number use na baante.

```python
d = min(a, b)
while a % d != 0 or b % d != 0:
    d -= 1
```

Dono loops sahi hain, par `1000000000 999999999` ke liye gcd wala loop lagbhag 10^9 baar chalta hai aur lcm wala bhi. Bahut dheema. School wala tareeka (dono numbers ko primes me todo, gcd ke liye chhoti power aur lcm ke liye badi lo) sahi hai aur 10^9 ke liye kaafi tez bhi, aur hamara checker yahi use karta hai, par Euclid chhota aur tez hai.

### Optimal

**Euclid ka niyam**: `gcd(a, b) = gcd(b, a % b)`, aur `gcd(a, 0) = a`.

```python
def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a


def lcm_of(a, b):
    return a // gcd_of(a, b) * b
```

Chalo `12 18` ko haath se chalate hain, loop ke pehle round se:

- `a = 12, b = 18`: `12 % 18 = 12`, to ab `a = 18, b = 12`.
- `a = 18, b = 12`: `18 % 12 = 6`, to ab `a = 12, b = 6`.
- `a = 12, b = 6`: `12 % 6 = 0`, to ab `a = 6, b = 0`. `gcd_of` 6 lautata hai.
- `lcm_of(12, 18)`: `12 // 6 = 2`, aur `2 * 18 = 36`.
- Check: `6 × 36 = 216` aur `12 × 18 = 216`. Dono milte hain. Hum `6 36` print karte hain.

Ek galat raasta jo dekhna chahiye: Python me bahut log `a * b / gcd` likhte hain. Value sahi hai, par `/` hamesha float deta hai, to program `36.0` print karta hai. Bade pairs ke liye float digits bhi kho deta hai: `999999999000000000` `9.99999999e+17` ban kar aata hai. **Seekh: Python me `/` ka matlab float division hai. Poore numbers ke liye `//` use karo.**

Isi jaal ka C++ aur Java roop type hai: `int` values ke saath `a * b` 2147483647 se aage overflow ho jaata hai, chahe nateeja `long long` me jaaye. **Seekh: multiplication ka type uske hisson se tay hota hai, us variable se nahi jo use leta hai. Pehle divide karo, aur hisson ko 64-bit rakho.**

> **Note:** Test karte waqt check `gcd × lcm = a × b` use karo. Kuch pairs ke liye dono taraf print karo. Agar kabhi alag hon, to tumhare do me se ek function galat hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `gcdOf` loop ke baad `a` lautata hai, `b` nahi? Haan: loop khatam hone par `b` hamesha 0 hota hai.
- Kya `lcmOf` multiply se pehle divide karta hai? Haan.
- Kya lcm aur uske hisse 64-bit hain? Haan, C++, Java aur C me; JavaScript me `BigInt`.
- Kya output `g l` hai, pehle gcd, ek space ke saath? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam operations ke kram aur types me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har pair ka gcd, lcm, aur print hui line.

[[visual:gcd-lcm-dry-run]]

### Time complexity kya hai?

Euclid `O(log(min(a, b)))` rounds leta hai, 10^9 tak ki values ke liye zyada se zyada lagbhag 45. `lcmOf` use ek baar aur bulata hai. To har pair `O(log 10^9)` hai, aur kul Time complexity `O(t · log 10^9)` hai.

### Space complexity kya hai?

Logic ke liye `O(1)` extra, aur output ka text.

### Dilchasp observations

- Dono jawab ek doosre ko check karte hain: `gcd × lcm = a × b`.
- gcd 1 wale do numbers ka lcm sabse bada hota hai: unka product.
- `lcmOf` ka apna koi loop nahi. Wo `gcdOf` dobara use karta hai, to ek sahi tool do jawab deta hai.

### Aam galtiyan

- Division se pehle `a * b` ko `int` me nikaalna.
- Python me `/` use karna aur `36.0` print karna.
- Euclid ke end me `a` ki jagah `b` lautana, jisse gcd 0 aata hai aur `lcmOf` me zero se bhaag hota hai.
- lcm pehle print karna, ya bina space ke.

### Edge cases jo hamare tests jaanchte hain

1 wale pairs, barabar pairs, aise pairs jahan ek doosre ko baante, 10^9 ke paas gcd 1 wale pairs (lcm 10^18 ke kareeb), aise pairs jinka product `2^31` se aage jaata hai par lcm chhota hai, padosi Fibonacci numbers, aur ek input me 20,000 pairs.

### Interview follow-ups

- "`n` numbers ka gcd aur lcm kaise nikaaloge?" List ko fold karo: har naye `x` ke liye `g = gcdOf(g, x)` aur `l = lcmOf(l, x)`.
- "Agar `a`, `b` aur gcd pata ho, to kya bina loop ke lcm mil sakta hai?" Haan: `a / gcd × b`.

**Reflection naye idea ko purane se jodta hai: jab do jawab ek niyam se bandhe hon, to niyam ek muft test hai, aur yahan usi ne doosre jawab ka formula bhi diya.**
