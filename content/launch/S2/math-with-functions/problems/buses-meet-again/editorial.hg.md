## Samasya

**Do buses ek saath depot se nikalti hain, ek har `a` minute me aur ek har `b` minute me. Print karo ki kitne minute baad wo phir ek saath niklengi: `a` aur `b` ka lcm. `lcmOf(a, b)` ko `a / gcdOf(a, b) * b` ki tarah likho.**

```text
Input     Output
3         12
4 6       35
7 5       10
10 10
```

Har 4 minute wali bus 4, 8, 12, ... par nikalti hai aur har 6 minute wali 6, 12, ... par, to dono 12 par milti hain. 7 aur 5 ka 1 ke alawa koi common divisor nahi, to wo 7 · 5 = 35 par milti hain. Ek jaise gap wali do buses hamesha saath nikalti hain, to jawab 10 hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me plan se pehle kahani ko maths me dohraao. "Wo `m` minute baad ek saath nikalti hain" ka matlab hai "`m`, `a` ka multiple bhi hai aur `b` ka bhi". Aisa sabse chhota `m` hi lcm hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **jode** milte hain, har ek me do gaps `a` aur `b`.
- Dono buses minute 0 par saath nikalti hain. Hume **agla** samay chahiye, to jawab **kam se kam 1** hai, kabhi 0 nahi.
- Jawab **dono** gaps ka multiple hona chahiye, aur **sabse chhota**.
- Har jode ke liye hum **ek number** print karte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long gcdOf(long long a, long long b) {
    // Euclid: the greatest common divisor of a and b
}

long long lcmOf(long long a, long long b) {
    // the least common multiple of a and b, using gcdOf
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki `lcmOf`, `gcdOf` ko bulayega, waise hi jaise pichhle chapter me `maxOfThree` ne `maxOfTwo` ko bulaya tha.

### Gaps ke baare me sawaal

- Kya gap 1 ho sakta hai? **Haan**. Har minute wali bus doosri bus se uske apne gap par milti hai.
- Kya `a` aur `b` barabar ho sakte hain? **Haan**. Tab jawab `a` hai.
- Gap kitna bada ho sakta hai? **10^9 tak.**
- Kya gaps coprime hain? **Kabhi-kabhi**. Tab jawab poora gunaa hai.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **10^18 ke paas**, do bade coprime gaps ke liye. Ye `int` me nahi aata. Hume `long long` (C++) ya `long` (Java) chahiye.
- Har jode ke liye ek line.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
4 6     ->  12
```

**Kyun ye example?** Ye sabse aasan jodi hai jahan jawab gunaa **nahi** hai. 4 · 6 = 24 ek common samay hai, par 12 pehle aata hai.

```text
7 5     ->  35
```

**Kyun ye example?** Gaps coprime hain, to jawab gunaa hai. Galat idea bhi ise pass kar sakta hai, isliye akela ye kaafi nahi.

```text
1000000000 999999999  ->  999999999000000000
```

**Kyun ye example?** Ye input ka sabse bada jawab hai. Ye hamare logic ko nahi, hamare data types ko jaanchta hai.

Haath se chalane ke liye hum 4 6 lenge, kyunki iska gcd 1 se bada hai aur formula asli kaam karta hai.

Kuch observations:

- Jawab zyada se zyada `a · b` hai, kyunki `a · b` hamesha ek common multiple hai.
- Jawab kam se kam `max(a, b)` hai.
- Lesson ne hume jod diya tha: **gcd(a, b) × lcm(a, b) = a × b.** To lcm `a × b / gcd` hai.

### Brute force

Sabse seedha idea: pehli bus ke samay likho, `a`, `2a`, `3a`, ... aur pehle us samay par ruko jise `b` divide kare.

```python
def lcm_of(a, b):
    m = a
    while m % b != 0:
        m += a
    return m
```

Ye sahi hai. Par do bade coprime gaps ke liye loop `b` baar chalta hai, ek jode ke liye lagbhag ek arab. 20,000 jodon ke saath ye bahut dheema hai.

### Optimal

Lesson wala jod use karo. Euclid se gcd tez nikaalna hum jaante hain, to lcm ek line hai. Surakshit kram hai **pehle divide, phir multiply**:

```python
def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a


def lcm_of(a, b):
    g = gcd_of(a, b)
    return a // g * b
```

`a / g` hamesha poora number hai, kyunki `g`, `a` ko divide karta hai. Aur ye `a` se bada nahi, isliye beech ki value kabhi aakhri jawab se aage nahi badhti.

Chalo 4 6 par haath se chalate hain, pehli call se shuru karke:

- `gcdOf(4, 6)`: jodi chalti hai `(4, 6)`, `(6, 4)`, `(4, 2)`, `(2, 0)`. To `g = 2`.
- `4 / 2 = 2`, phir `2 · 6 = 12`.
- `lcmOf` 12 lautata hai, aur hum use print karte hain.

> **Note:** `a, b ≤ 10^9` ke saath `a * b` bhi `long long` me aa jaata hai, to yahan `a * b / g` bhi chal jaata. Par thode bade inputs par wo overflow ho jaata hai jabki lcm phir bhi fit hota hai. "Pehle divide" ka koi kharcha nahi aur ye hamesha surakshit hai, to ise aadat banao.

Ek galat raasta jo dekhna chahiye: pehla andaaza hota hai "wo `a · b` minute baad milti hain". Ye 7 5 pass karta hai aur 4 6 par fail hota hai, jahan 24 print karta hai. **Seekh: common multiple hamesha sabse chhota nahi hota. Aisi jodi test karo jinka koi divisor common ho.**

Doosra galat raasta: formula sahi hai, par variables `int` hain. 65536 aur 65537 ka lcm 4295032832 hai, jo `int` ki seema 2147483647 se aage hai, aur jawab ghoom kar galat number ban jaata hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya C++ function ka naam `lcmOf` hai, `lcm` nahi? Haan. `using namespace std` ke saath do `int` values par `lcm(a, b)` call library ka `std::lcm<int>` chun sakti hai, jo `int` me kaam karta hai aur overflow hota hai.
- Kya hum multiply se pehle divide karte hain? Haan: `a / g * b`.
- Kya har value `long long` / `long` hai? Haan, padhte waqt bhi.
- Har line me ek jawab? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: gcd, lcm aur kya print hua.

[[visual:buses-meet-dry-run]]

### Time complexity kya hai?

Euclid `O(log(min(a, b)))` steps leta hai, aur divide aur multiply `O(1)` hain. To Time complexity `O(t · log(min(a, b)))` hai.

### Space complexity kya hai?

`O(1)` extra, aur output ka text.

### Dilchasp observations

- Ek chhota function, `gcdOf`, ab do problems chala raha hai: tile wala aur ye.
- Coprime gaps ke liye lcm gunaa hai, aur gunaa sabse bada mumkin jawab hai.
- `a * b / g` ki jagah `a / g * b` likhne se maths me kuch nahi badalta, par fixed-size numbers wale computer me bahut kuch badalta hai.

### Aam galtiyan

- `a * b` print karna. Ye ek common samay hai, par pehla nahi.
- Numbers ko `int` me rakhna. 2147483647 se upar ka har jawab galat aata hai.
- C++ functions ka naam `gcd` aur `lcm` rakhna. Tumhare functions ki jagah library wale chun liye ja sakte hain.
- Fixed-size numbers wali language me pehle multiply karna, jab inputs yahan se bade hon.

### Edge cases jo hamare tests jaanchte hain

1 ka gap, barabar gaps, ek gap jo doosre ko divide kare, 999999999 aur 1000000000 jaise coprime padosi (sabse bada jawab), `int` ki seema se theek aage ke jawab, bade common factors, aur ek test me 20,000 jode.

### Interview follow-ups

- "Teen buses?" Tab `lcmOf(lcmOf(a, b), c)`, aur jaanchna hoga ki wo ab bhi fit hota hai.
- "Kya gcd ke bina lcm nikaal sakte ho?" Haan, prime factors se: har prime ko uski badi power ke saath lo. Ye likhne aur chalne me dheema hai.

**Reflection naye idea ko purane se jodta hai: lcm koi naya algorithm nahi, ye wahi gcd hai jo tumhare paas hai, surakshit kram me use kiya hua.**
