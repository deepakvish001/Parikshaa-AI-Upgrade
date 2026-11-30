## Samasya

**Har fraction `p/q` (jahan `0 ≤ p ≤ 10^12` aur `1 ≤ q ≤ 10^12`) ko lowest terms me print karo. `gcdOf(a, b)` aur ek function `printLowest(p, q)` use karo jo dono taraf ko gcd se bhaag de. Zero `0/1` print hota hai.**

```text
Input          Output
4              7/3
84 36          0/1
0 9            1/1
13 13          7/20
7 20
```

`84/36`: gcd 12 hai, to ye `7/3` ban jaata hai. `0/9`: 0 aur 9 ka gcd 9 hai, to ye `0/1` ban jaata hai. `13/13` ban jaata hai `1/1`. `7/20` pehle se lowest terms me hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me pehle ajeeb inputs ke baare me poochho: "Kya upar wala number zero ho sakta hai? Kya fraction 1 se bada ho sakta hai?" Yahan dono jawab haan hain, aur har ek code badalta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **fractions** milte hain, har ek do numbers `p q` ki tarah.
- Har ek ko hum **lowest terms** me print karte hain: 1 se bada koi number dono taraf ko nahi baantta.
- Hum **dono** taraf ko **ek hi** number, gcd, se bhaag dete hain. Sirf ek taraf ko bhaag dene se fraction ki value badal jaati hai.
- **Zero `0/1` print hota hai.** Pehli nazar me sirf yahi case ajeeb lagta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long gcdOf(long long a, long long b) {
    // Euclid's rule
}

void printLowest(long long p, long long q) {
    // g = gcdOf(p, q); print p / g, "/", q / g
}
```

`printLowest` kuch nahi lautata: wo sirf print karta hai. Isiliye wo `void` hai. Saara maths `gcdOf` ke andar hai.

### Numbers ke baare me sawaal

- Kya `p` zero ho sakta hai? **Haan.** Aur `0/9` par `0/1` print hona chahiye.
- Kya `q` zero ho sakta hai? **Nahi**, `q ≥ 1`, to input me kabhi zero se bhaag nahi hota.
- Kya `p`, `q` se bada ho sakta hai? **Haan**, jaise `20/7`. Hum ise mixed number me nahi badalte. `p` upar hi rehta hai.
- Numbers kitne bade hain? **10^12 tak.** Ye 32-bit `int` ki limit (lagbhag 2.1·10^9) se aage hai, isliye C++ me `long long` aur Java me `long` lete hain. JavaScript me normal number lagbhag 9·10^15 tak exact hai, to yahan safe hai.

> **Note:** Sawaal chhote lagte hain, par har jawab code badal sakta hai. "Kya `p` zero ho sakta hai?" tay karta hai ki ek aam gcd tareeka crash hoga ya nahi.

### Output ke baare me sawaal

- Har line me ek fraction, `a/b` ki tarah, bina space ke.
- Jawab hamesha theek ek hota hai, kyunki lowest terms ek hi hote hain.

## Hal tak pahuncho

Chalo kuch examples dekhte hain.

```text
84 36  ->  7/3
```

**Kyun ye example?** Ye normal case hai: dono taraf ek bada factor, 12, share karte hain, aur jawab saaf chhota hai.

```text
0 9    ->  0/1
```

**Kyun ye example?** Ye zero wala case hai. Har number 0 ko baantta hai, isliye 0 aur 9 dono ko baantne wala sabse bada number khud 9 hai. Bhaag dene par `0/1` milta hai.

```text
7 20   ->  7/20
```

**Kyun ye example?** Ye pehle se lowest terms me hai. gcd 1 hai, aur 1 se bhaag dene par kuch nahi badalta. Achhe tareeke ko iske liye alag case nahi chahiye.

Haath se hum `84 36` aur `0 9` chalayenge. Dono milkar normal case aur zero case dikhate hain.

Kuch observations:

- Jawab `(p / g) / (q / g)` hai jahan `g = gcd(p, q)`. Sab kuch `g` dhoondhne par tika hai.
- `g` dono taraf ko hamesha poora baantta hai, to bhaag me koi remainder nahi bachta.
- `gcd(0, q) = q`. Euclid ke liye ye alag case nahi: ye niyam se khud nikal aata hai.

### Brute force

Sabse seedha idea: `min(p, q)` se neeche 1 tak har `d` try karo. Jo pehla `d` dono taraf ko baante, wahi gcd hai.

```python
d = min(p, q)
while p % d != 0 or q % d != 0:
    d -= 1
```

`84 36` par ye theek lagta hai: ye 36, 35, ... try karta hai, aur 12 par rukta hai. **Par ye do tarah se tootta hai.** Pehla, `0 9` ke liye `min(0, 9) = 0`, to pehla kadam `p % 0` hai, zero se bhaag, aur program crash ho jaata hai. Doosra, `999999999989 1000000000000` ke liye gcd 1 hai, to loop lagbhag 10^12 baar chalta hai. Ye ek second nahi, kai minute hain.

**Seekh: loop par bharosa karne se pehle poochho "pehli value kya hai?" aur "ye kitni baar chal sakta hai?". Yahan pehli value 0 ho sakti hai, aur ginti 10^12 ho sakti hai.**

### Optimal

Hum pichhle chapter ka **Euclid ka niyam** use karte hain: `gcd(a, b) = gcd(b, a % b)`, aur `gcd(a, 0) = a`.

```python
def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a
```

Phir `printLowest` bas do bhaag hai:

```python
def print_lowest(p, q, out):
    g = gcd_of(p, q)
    out.append(str(p // g) + "/" + str(q // g))
```

Chalo `84 36` ko haath se chalate hain, loop ke pehle round se:

- `a = 84, b = 36`: `84 % 36 = 12`, to ab `a = 36, b = 12`.
- `a = 36, b = 12`: `36 % 12 = 0`, to ab `a = 12, b = 0`.
- `b` 0 hai, to `gcdOf` 12 lautata hai. Hum `84 / 12 = 7` aur `36 / 12 = 3` print karte hain: `7/3`.

Aur `0 9`:

- `a = 0, b = 9`: `0 % 9 = 0`, to ab `a = 9, b = 0`.
- `b` 0 hai, to `gcdOf` 9 lautata hai. Hum `0 / 9 = 0` aur `9 / 9 = 1` print karte hain: `0/1`.

Zero ke liye koi `if` nahi chahiye tha. Euclid ka pehla kadam bas numbers ki jagah badal deta hai.

> **Note:** Euclid tez hai kyunki numbers bahut jaldi chhote hote hain. 10^12 ke paas ki values ke liye bhi use zyada se zyada lagbhag 60 rounds chahiye.

Ek galat raasta jo dekhna chahiye: kuch log `if p == 0: print "0/" + q` jod dete hain, ye sochkar ki zero "pehle se simple" hai. Par `0/9` lowest terms me nahi hai: 9 dono taraf ko baantta hai. **Seekh: alag case jodne se pehle check karo ki kya general niyam use pehle se sambhaal leta hai. Yahan sambhaalta hai, aur alag case hi bug hai.**

## Code likho

Agar plan ho gaya, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum `p` aur `q` **dono** ko `g` se bhaag dete hain? Haan.
- Kya `p`, `q` aur `g` 64-bit hain? Haan, C++, Java aur C me.
- Kya `0 q` chalta hai? `gcdOf(0, q) = q`, to hum `0/1` print karte hain.
- Kya output theek `a/b` hai, bina space ke? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam zero ke baare me sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har fraction ka gcd, phir print hua fraction.

[[visual:lowest-terms-dry-run]]

### Time complexity kya hai?

Euclid ko `O(log(min(p, q)))` rounds chahiye, yahan zyada se zyada lagbhag 60. To har fraction `O(log 10^12)` hai aur kul Time complexity `O(t · log 10^12)` hai.

### Space complexity kya hai?

Logic ke liye `O(1)` extra, aur output ka text.

### Dilchasp observations

- `gcd(0, q) = q` hi zero ko chalata hai. Niyam edge case ko hamare liye sambhaal leta hai.
- Jawab ek hi hai, to chunne ko kuch nahi: ek fraction, ek lowest roop.
- `printLowest` `void` hai. Wo ek kaam karta hai, print karna, aur maths `gcdOf` par chhodta hai.

### Aam galtiyan

- `min(p, q)` se neeche divisors try karna: `p = 0` par crash hota hai aur bade coprime numbers ke liye bahut dheema hai.
- Sirf ek taraf ko bhaag dena, jaise `84/36` ke liye `7/36`.
- Zero ke liye `0/1` ki jagah `0/q` print karna.
- `int` use karna, jo `10^12` ko rakh bhi nahi sakta.

### Edge cases jo hamare tests jaanchte hain

Kai alag `q` ke saath `p = 0`, `q = 1`, `p = q`, 1 se bade fractions, pehle se lowest terms wale fractions, padosi Fibonacci numbers (Euclid ke liye sabse dheema case), sabse badi values `10^12`, aur ek input me 20,000 fractions.

### Interview follow-ups

- "Do fractions ko jodkar jawab lowest terms me kaise rakhoge?" `a/b + c/d = (a·d + c·b) / (b·d)` use karo, phir gcd se bhaag do.
- "Agar fraction negative ho sakta ho to?" Sign upar rakho, aur gcd absolute values par chalao.

**Reflection naye idea ko purane se jodta hai: Euclid jaisa achha general niyam aksar edge case ko khud sambhaal leta hai, aur jo alag case hum haath se jodte hain, bug wahin chhupa hota hai.**
