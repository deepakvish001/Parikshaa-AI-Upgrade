## Samasya

**Ek hall ka floor `a` by `b` centimetre ka hai. Sabse badi square tile ki side nikaalo jo ise theek-theek dhak de, aur batao kitni aisi tiles lagengi. Euclid ke niyam par bana function `gcdOf(a, b)` use karo.**

```text
Input       Output
3           6 6
12 18       1 35
7 5         6 1
6 6
```

12 by 18 me 6 cm ki tile ek deewar ke saath 2 baar aur doosri ke saath 3 baar aati hai, to 6 tiles. 7 by 5 me 1 cm se badi koi side dono ko divide nahi karti, to 35 chhoti tiles. 6 by 6 floor ke liye ek badi tile kaafi hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me plan banane se pehle kahani ko maths me badlo. "Square tile floor ko theek-theek dhakti hai" ban jaata hai "side, `a` aur `b` dono ko divide karti hai". Aise bolte hi samasya jaani-pehchaani lagti hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **halls** milte hain, har ek ki do sides `a` aur `b`.
- Tile ki side `s` ko `a` aur `b` **dono ko divide** karna hai. Warna deewar par tile katti hai.
- Hume aisi **sabse badi** `s` chahiye. Wahi `a` aur `b` ka **gcd** hai.
- Hum **do numbers** print karte hain: pehle side, phir tiles ki ginti.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long gcdOf(long long a, long long b) {
    // return the greatest common divisor of a and b
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (do numbers), bahar kya aata hai (ek number), aur `main` isse dono jawab nikaalega.

### Sides ke baare me sawaal

- Kya koi side 1 ho sakti hai? **Haan**. Tab tile ki side 1 hai.
- Kya `a` aur `b` barabar ho sakte hain? **Haan**. Floor square hai aur ek tile use dhak deti hai.
- Side kitni badi ho sakti hai? **10^9 tak.**
- Kya `a` hamesha bada hota hai? **Nahi**. Kram kuch bhi ho sakta hai.

### Output ke baare me sawaal

- Ginti kitni badi ho sakti hai? **Lagbhag 10^18**, do badi coprime sides ke liye. Ye 32-bit `int` me nahi aati, isliye ginti `long long` (C++) ya `long` (Java) me rakhni hogi.
- Har hall ke liye ek line: side, ek space, ginti.

> **Note:** "Jawab kitna bada ho sakta hai?" output ka sawaal hai, input ka nahi. Yahan input `int` me aa jaate hain, par ginti nahi aati. Jab bhi multiply karo, ye sawaal poochho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
12 18  ->  6 6
```

**Kyun ye example?** Ye itna chhota hai ki draw ho sake: 12 by 18 ka grid, 6 cm ke squares me kata hua, 3 ki 2 rows.

```text
7 5    ->  1 35
```

**Kyun ye example?** Sides **coprime** hain: unka gcd 1 hai. Tile sabse chhoti hai, aur ginti poora area hai.

```text
6 6    ->  6 1
```

**Kyun ye example?** Dono sides barabar hain. Jawab ek tile hai, aur ye jaanchta hai ki hamari ginti 0 na nikle.

Haath se chalane ke liye hum 12 18 lenge. Iska gcd 1 se bada hai aur kuch Euclid steps lagte hain.

Kuch observations:

- Tile ki side `gcd(a, b)` hai. Koi bhi common divisor chalega, aur sabse bada sabse kam tiles deta hai.
- `a` lambai wali deewar ke saath `a / side` tiles hain; `b` ke saath `b / side`. To **ginti = (a / side) · (b / side)**.
- gcd zyada se zyada `min(a, b)` hota hai.

### Brute force

Sabse seedha idea: `min(a, b)` se 1 tak har side try karo, aur pehli side par ruko jo dono ko divide kare.

```python
def gcd_of(a, b):
    d = min(a, b)
    while a % d != 0 or b % d != 0:
        d -= 1
    return d
```

Ye sahi hai, aur gcd bada ho to jaldi ruk jaata hai. Par do badi coprime sides, jaise 1000000000 aur 999999999, ke liye ye ek hall ke liye lagbhag ek arab sides try karta hai. 20,000 halls ke saath ye bilkul nahi chalega.

### Optimal

Lesson ne hume ek bahut tez auzaar diya: **Euclid ka niyam, gcd(a, b) = gcd(b, a % b), aur gcd(a, 0) = a.** Jo number `a` aur `b` ko divide karta hai, wo `a % b` ko bhi divide karta hai, isliye jodi `(a, b)` aur jodi `(b, a % b)` ke common divisors same hain. Har step numbers ko chhota karta hai, aur jab doosra number 0 ho jaaye, to pehla number jawab hai.

```python
def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a
```

Chalo 12 18 par haath se chalate hain, pehle step se shuru karke:

- `(12, 18)`: `12 % 18 = 12`, to jodi `(18, 12)` ban jaati hai. Pehla step bas dono ko adal-badal deta hai.
- `(18, 12)`: `18 % 12 = 6`, to jodi `(12, 6)` ban jaati hai.
- `(12, 6)`: `12 % 6 = 0`, to jodi `(6, 0)` ban jaati hai. Doosra number 0 hai, to gcd 6 hai.
- Ginti: `(12 / 6) · (18 / 6) = 2 · 3 = 6`. Hum `6 6` print karte hain.

Euclid tez hai: har do steps me numbers kam se kam aadhe ho jaate hain, isliye 10^9 tak ki sides ke liye loop 50 se kam baar chalta hai.

Ek galat raasta jo dekhna chahiye: ginti likhne ka seedha tareeka hai "floor ka area bata tile ka area", `a * b / (side * side)`. Maths me ye sahi hai. Par `int` sides wale code me `a * b` pehle `int` me hi nikalta hai, chahe result `long` me jaaye, aur `a = b = 100000` par hi overflow ho jaata hai. **Seekh: pehle divide, phir multiply. `(a / side) * (b / side)` kabhi beech ki value ko jawab se bada nahi hone deta.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `gcdOf` tab rukta hai jab `b` 0 ho, aur `a` lautata hai? Haan.
- Kya function ka naam `gcdOf` hai, `gcd` nahi? Haan. C++ me `using namespace std` ke saath `gcd` naam ka function `std::gcd` se takra sakta hai.
- Kya ginti `long long` / `long` hai, aur kya hum multiply se pehle divide karte hain? Haan.
- Kya pehle side aur phir ginti print hoti hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har Euclid step, aur jo line print hoti hai.

[[visual:tile-hall-dry-run]]

### Time complexity kya hai?

Ek hall ke liye Euclid `O(log(min(a, b)))` steps leta hai, aur ginti `O(1)` hai. To kul Time complexity `O(t · log(min(a, b)))` hai, 20,000 halls ke liye ek million se kam steps.

### Space complexity kya hai?

`O(1)` extra. Hum kuch numbers aur output ka text rakhte hain.

### Dilchasp observations

- Kahani tiles ki thi, par maths gcd ka tha. Shabdon ko "dono ko divide kare" me badalna hi asli kadam hai.
- Brute force tab tez hai jab gcd bada ho, aur tab dheema jab chhota ho. Sabse bura case coprime sides hain.
- `n` aur `n + 1` jaise padosi hamesha coprime hote hain, kyunki koi bhi common divisor unke farak, 1, ko bhi divide karega.

### Aam galtiyan

- Ginti ke liye `a * b / side` lena. Ye area ko lambai se divide karta hai, tile ke area se nahi.
- `a * b` ko `int` me nikaalna. Bade halls par ye overflow hota hai, chahe ginti 64-bit variable me rakhi ho.
- `min(a, b)` se neeche har side try karna. Sahi hai par badi coprime sides ke liye bahut dheema.
- C++ function ka naam `gcd` rakhna, jo galti se library wala chun sakta hai.

### Edge cases jo hamare tests jaanchte hain

1 wali sides, barabar sides, ek side jo doosri ko divide kare, 999999999 aur 1000000000 jaise padosi (sabse badi ginti, 999999999000000000), bade common factors, 10^9 ke paas coprime sides, aur ek test me 20,000 halls.

### Interview follow-ups

- "Agar tiles rectangle ho sakti hon to?" Tab `a` by `b` ki ek tile hi use dhak degi. Square wala niyam hi gcd ko laata hai.
- "Agar hall ki teen lambaiyan hon, ek box jise cubes se bharna ho?" Side `gcd(gcd(a, b), c)` hai.

**Reflection naye idea ko purane se jodta hai: sabse badi tile ek gcd hai, aur Euclid use remainders se dhoondhta hai, wahi `%` jo tum pehle se jaante ho.**
