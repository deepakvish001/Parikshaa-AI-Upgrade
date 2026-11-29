## Samasya

**Ek recipe me `a` cups chawal aur `b` cups dal lagti hai. Wahi ratio lowest terms me, `p:q` ki tarah print karo. `gcdOf(a, b)` likho aur dono taraf ko usse divide karo.**

```text
Input          Output
4              3:2
6 4            2:3
10 15          1:1
7 7            5:3
5 3
```

`6:4` aur `3:2` ek hi ratio hain: dono taraf ko `2` se divide kiya gaya. `10:15` `5` se divide karne par `2:3` banta hai. `7:7` `1:1` hai. `5:3` pehle se lowest terms me hai, to waisa hi rehta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jawab se data type aur edge cases tay hote hain, aur poochhne se dikhta hai ki tum sirf happy path nahi, poore input ke baare me sochte ho.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **recipes** milti hain, har line me ek, har ek me do numbers `a` aur `b`.
- "Lowest terms" ka matlab hai **1 se bada koi number dono taraf ko divide nahi karta**.
- Ratio **wahi** rehna chahiye. To ek taraf ko jis number se divide karo, doosri taraf ko bhi usi number se karna hoga.
- Hum **`p:q`** print karte hain, colon ke saath aur bina space, pehle chawal.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long gcdOf(long long a, long long b) {
    // Euclid: return the gcd of a and b
}

// for each recipe: g = gcdOf(a, b), then print a / g, ":", b / g
```

`gcdOf` ka andar ka code abhi nahi pata. Par ye pata hai ki wo do numbers leta hai aur ek lautata hai, aur main loop sirf divide aur print karta hai.

### Numbers ke baare me sawaal

- Kya `a` ya `b` 0 ho sakta hai? **Nahi**. Dono kam se kam 1 hain, to hum kabhi 0 se divide nahi karte.
- Kitne bade? **10^12 tak.** Ye `int` me nahi aata, isliye hum `long long` (C++) aur `long` (Java) lete hain.
- Kya `a` aur `b` barabar ho sakte hain? **Haan**. Tab jawab `1:1` hai.
- Kya `a` `b` se chhota ho sakta hai? **Haan**, aur kram bachana hai: `10 15` `2:3` print karta hai, `3:2` nahi.

> **Note:** "Kya kram fixed hai?" poochhne me bahut aasan lagta hai. Par agar tum `a` ko bada banane ke liye dono taraf badal do, to galat recipe print hogi. Chhote sawaal chhoti galtiyon se bachate hain.

### Output ke baare me sawaal

- Har recipe ke liye ek line, input ke kram me.
- Agar ratio pehle se lowest terms me hai, to use bina badle print karte hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
6 4    ->  3:2
```

**Kyun ye example?** Ye sabse aasan case hai jisme kaam karna padta hai: ek common factor, `2`.

```text
5 3    ->  5:3
```

**Kyun ye example?** Kaatne ko kuch nahi. Achha hal aise ratio ko chhed'ta nahi, aur yahan gcd `1` hai.

```text
14 21  ->  2:3
```

**Kyun ye example?** Common factor `7` hai. School me hum aksar sirf 2, 3 aur 5 se kaatte hain. Ye example dikhata hai ki koi bhi factor common ho sakta hai, isliye aisa tareeka chahiye jo **poora** common hissa ek saath dhoondhe.

```text
84 36  ->  7:3
```

**Kyun ye example?** Common hissa `12 = 2 × 2 × 3` kai factors se bana hai. Haath se chalane ke liye yahi lenge, kyunki ispar Euclid do asli kadam leta hai.

Kuch observations:

- Agar `d` `a` aur `b` dono ko divide karta hai, to `a/d : b/d` wahi ratio hai.
- **Ek** kadam me lowest terms tak pahunchne ke liye hum **sabse bade** aise `d` se divide karte hain. Wahi gcd hai.
- Gcd se divide karne ke baad dono taraf ka koi factor common nahi rehta. Agar koi `e > 1` common hota, to `g × e` dono ko divide karta, aur gcd `g` se bada hota.

### Brute force

Candidates aazma kar wo sabse bada number dhoondho jo dono taraf ko divide kare. Har common divisor `a` ko divide karta hai, to hum `a` ke divisor pairs par chalte hain (lesson wala pair idea) aur sabse bada rakhte hain jo `b` ko bhi divide kare.

```python
best = 1
i = 1
while i * i <= a:
    if a % i == 0:
        for d in (i, a // i):
            if d > best and b % d == 0:
                best = d
    i += 1
```

Ye sahi hai. Par 10^12 ke paas wale `a` ke liye ye walk **ek** recipe par 10^6 steps leta hai, aur recipes 2·10^4 tak hain: kul milakar lagbhag 2·10^10 steps. Bahut dheema.

### Optimal

Yahan key insight hai: **hume theek `gcd(a, b)` chahiye, aur Euclid use kuch dozen steps me dhoondh leta hai.** Phir dono taraf ko usse divide karte hain.

```python
def gcd_of(a, b):
    while b != 0:
        r = a % b
        a = b
        b = r
    return a

g = gcd_of(a, b)
p = a // g
q = b // g
```

Chalo `84 36` par haath se, kadam-kadam chalate hain:

- `gcd_of(84, 36)`: `84 % 36 = 12`, to jodi (36, 12) ban jaati hai.
- `36 % 12 = 0`, to jodi (12, 0) ban jaati hai. `b` 0 hai, to hum `12` lautate hain.
- `p = 84 // 12 = 7` aur `q = 36 // 12 = 3`. Hum `7:3` print karte hain.

Jaancho: `7` aur `3` ka koi factor common nahi, aur `7 × 12 = 84`, `3 × 12 = 36`. Ratio nahi badla.

> **Note:** `gcd_of` ke andar `a` aur `b` badalte hain. Par wo function ki apni copies hain. `main` me hamare `a` aur `b` divide karte waqt bhi `84` aur `36` hi hain. Function ko values milti hain, variables khud nahi.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar likhte hain "dono taraf ko chhote number se divide karo". `12 4` par ye chalta hai: `3:1`. Par `6 4` par ye `6 / 4 = 1` aur `4 / 4 = 1` deta hai, yaani `1:1`, jo alag recipe hai. Integer division ne remainder phenk diya. **Seekh: sirf us number se divide karo jo dono taraf ko poora divide kare. Gcd aisa sabse bada number hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum `a` aur `b` **dono** ko `g` se divide karte hain? Haan, `p = a / g` aur `q = b / g`.
- Kya `g` kam se kam 1 hai? Haan, kyunki `a` aur `b` kam se kam 1 hain. 0 se divide nahi.
- Kya `a`, `b`, `g`, `p`, `q` 64-bit hain? Haan.
- Kya colon bina space ke print hota hai? Haan: `p:q`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko recipe-dar-recipe chalte dekhte hain: gcd, phir print hua ratio.

[[visual:ratio-dry-run]]

### Time complexity kya hai?

Euclid 10^18 ke paas wale numbers ke liye bhi 100 se kam steps leta hai (har do kadam me numbers kam se kam aadhe ho jaate hain). To ek recipe `O(log M)` hai, jahan `M` badi value hai, aur kul time complexity `O(t log M)` hai.

### Space complexity kya hai?

Logic ke liye `O(1)` extra, aur jo output text hum banate hain.

### Dilchasp observations

- Gcd wo **ek** number hai jo ek hi division me ratio ko lowest terms tak le aata hai. Koi chhota common factor kaam adhoora chhodta hai.
- `gcdOf(a, b)` ko `a` aur `b` ke kram se fark nahi padta. Hamari printing ko padta hai.
- Fractions bhi aise hi chalte hain: `84/36` lowest terms me `7/3` hai.

### Aam galtiyan

- Sirf ek taraf divide karna. Ratio badal jaata hai.
- Chhote number se divide karna. Jab wo dono ko divide na kare, integer division galat ratio deta hai.
- School wale niyam se sirf 2, 3 aur 5 kaatna. Common 7 ya 101 chhoot jaata hai.
- `int` lena. 10^12 tak ki values overflow hoti hain.

### Edge cases jo hamare tests jaanchte hain

Barabar dono taraf, pehle se lowest terms wala ratio, ek taraf doosri ko divide kare, kram `a < b`, 7, 11 aur 1000003 jaise common factors, 1 aur 10^12 wali taraf, aur 2·10^4 recipes.

### Interview follow-ups

- "Do recipes, `a:b` aur `c:d`. Kya dono same hain?" Dono ko lowest terms me laao aur milao, ya `a × d = b × c` jaancho (overflow ka dhyaan rakho).
- "Teen cheezein, chawal, dal aur ghee?" Teeno ko `gcd(gcd(a, b), c)` se divide karo.

**Reflection naye idea ko purane se jodta hai: lowest terms, jo school ka topic hai, bas `gcdOf` ki ek call aur do divisions hai.**
