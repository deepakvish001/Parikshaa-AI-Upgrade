## Samasya

**Do amounts `a` (Aman) aur `b` (Bina) `m` dinon me badalte hain: `S` unhe badalta hai, `A x` `a` me jodta hai, `B x` `b` me jodta hai. Aakhri `a` aur `b` print karo, ek aise swap helper se jo sach me caller ke variables badle.**

```text
Input        Output
2            126 50
100 50 5     40 0
A 20
S
B 5
S
A 1
0 30 2
S
A 10
```

Test 1: `a` 120 banta hai, swap se `a = 50, b = 120`, phir `b = 125`, swap se `a = 125, b = 50`, phir `a = 126`. Test 2: swap se `a = 30, b = 0`, phir `a = 40`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan asli sawaal paison ka hai hi nahi: "jab mera helper apne parameters badalta hai, kya caller ko dikhta hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Hum **do numbers** rakhte hain: Aman ke haath wale gullak ke paise aur Bina ke haath wale ke.
- `S` do numbers ko **badal deta hai**.
- `A x` aur `B x` unme se ek me **jodte hain**.
- Swap ek **helper function** se hona chahiye, aur helper ko **caller ke** variables badalne chahiye.
- Totals `2^31 - 1` paar kar sakte hain.

Koi logic likhne se pehle, chalo helper ka dhaancha likh lete hain jise hum bharenge:

```cpp
void swapGullaks(long long& a, long long& b) {
    // after this call, the caller's a holds the old b, and the caller's b holds the old a
}
```

Har line abhi nahi pata, par sabse zaroori hissa pata hai: parameter list me `&`.

### Input ke baare me sawaal

- Kya gullak khaali shuru ho sakta hai? **Haan**, `a` ya `b` 0 ho sakta hai.
- Kya deposit 0 ho sakta hai? **Nahi**, `x ≥ 1`.
- Kul kitne din? Saare tests milakar **50000 tak**.
- Ek amount kitna bada ho sakta hai? **Lagbhag `5 · 10^13`.**

### Output ke baare me sawaal

- Kya print karna hai? **Har test ke do numbers**: pehle Aman ka gullak, phir Bina ka.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a = 0, b = 30, days: S, A 10   ->  40 0
```

**Kyun ye example?** Ye sabse chhota case hai jahan swap maayne rakhta hai: `S` ke baad Aman ke paas 30 hai, to uske 10 rupaye 30 ke upar judte hain.

```text
a = 100, b = 50, days: A 20, S, B 5, S, A 1   ->  126 50
```

**Kyun ye example?** Do swaps, beech me deposits. Agar swap chupchaap kuch nahi karta, to jawab `121 55` ban jaata hai.

```text
a = b = 1000000000, days: A 1000000000, A 1000000000, S, B 1000000000   ->  1000000000 4000000000
```

**Kyun ye example?** Numbers `2147483647` paar karte hain. `int` gullak galat, aksar negative, amount deta hai.

Kuch observations:

- Har din ek chhota sa step hai. Poori samasya dinon par ek loop hai.
- Sirf swap wali line mushkil hai, aur wo bhi sirf isliye ki **parameters kaise bheje jaate hain**.

### Brute force

Sabse seedha model objects use karta hai. Do `Gullak` objects banao. Aman aur Bina dono me se ek-ek ka **reference** pakadte hain. `S` din do references ko badalta hai, aur deposit us object me jaata hai jo insaan pakde hai:

```python
aman, bina = Gullak(a), Gullak(b)
# S day:
aman, bina = bina, aman
# A x day:
aman.money += x
```

Ye bilkul kahani hai: gullak haathon ke beech ghoomte hain. Ye sahi hai, aur yahi hamara `brute.py` hai.

### Optimal

Hume objects nahi chahiye; do numbers kaafi hain. Swap ko ek temporary ke saath teen steps chahiye, kyunki `a = b` purana `a` mita deta hai:

```cpp
void swapGullaks(long long& a, long long& b) {
    long long temp = a;
    a = b;
    b = temp;
}
```

Ab asli baat. `long long& a` `a` ko caller ke variable ka **doosra naam** bana deta hai, to teen lines caller ke apne paise badalti hain. `&` ke bina function ko copies milti hain, wo copies swap karta hai, aur lautte hi copies khatam ho jaati hain. Har language ise alag tarah kehti hai:

- **C** me references nahi hain, to addresses bhejo: `swap_gullaks(&a, &b)` aur `*a` se unme likho.
- **Java** har argument by value bhejta hai. Jo method do `long` values leta hai wo kabhi apne caller ke variables swap nahi kar sakta. To dono amounts ek holder object, `long[] g`, me rakho. Method ko usi array ke **reference** ki copy milti hai, aur `g[0]` aur `g[1]` caller ke numbers hain.
- **Python aur JavaScript** bhi caller ke naamon me nahi likh sakte. Pair lautao aur caller ko assign karne do: `a, b = swap_gullaks(a, b)`.

Chalo pehle sample ke test 1 par, pehle din se, haath se chalate hain:

```text
start      a = 100   b = 50
A 20       a = 120   b = 50
S          a = 50    b = 120    swapGullaks(a, b)
B 5        a = 50    b = 125
S          a = 125   b = 50     swapGullaks(a, b)
A 1        a = 126   b = 50
```

> **Note:** Swap sabse chhota program hai jo "copy badalna" aur "asli badalna" ka fark dikhata hai. Ye wahi fark hai jo pointer parameter hilane aur uske node ko badalne ke beech hai.

Ek galat raasta jo dekhna chahiye: bina temporary ka swap.

```cpp
a = b;
b = a;
```

Pehli line ke baad dono me purana `b` hai; doosri line use wapas copy karti hai. Test 1 par pehle `S` din ye `a = 50, b = 50` deta hai. **Seekh: swap ko ek jagah chahiye jahan ek value rakhi rahe jab doosri hilti hai.**

Doosra galat raasta Java helper `swapGullaks(long a, long b)` hai. Ye compile hota hai, chalta hai, apni copies swap karta hai, aur kuch nahi badalta. **Seekh: Java me caller ka data badalne ke liye, aisa object badlo jise caller bhi dekh sake, ya nayi values lautao.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya helper caller ke variables badalta hai (`&`, pointers, ek holder, ya lautaya hua pair)? Haan.
- Kya wo temporary use karta hai? Haan.
- Kya amounts 64-bit hain? Haan. JavaScript ke numbers `2^53` tak exact hain, jo kaafi hai.
- Kya `A` hamesha pehle number me aur `B` doosre me jaata hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har `S` din helper se `a` aur `b` badalta hai, aur har deposit ek taraf judta hai.

[[visual:gullak-dry-run]]

### Time complexity kya hai?

Har din `O(1)` hai, to Time complexity `O(sum of m)` hai, lagbhag 50000 steps.

### Space complexity kya hai?

Input padhne ke alawa `O(1)`: do numbers aur ek temporary.

### Dilchasp observations

- C++ me `std::swap(a, b)` bhi hai, jo bilkul yahi karta hai. Ek baar apna likho taaki dikhe ki use references kyun chahiye.
- Pointers ka swap (`Node*& p, Node*& q`) ek level upar yahi idea hai, aur list problems me tum ise use karoge.
- Java ki "holder" trick recursion me bhi aam hai: result jamaa karne ke liye ek element wala array bhejo.

### Aam galtiyan

- By value swap: har `S` din kho jaata hai.
- Temporary nahi: dono taraf ek hi amount.
- Python helper jo local naam swap karta hai aur kuch nahi lautata.
- `int` amounts: teen bade deposits ke baad overflow.

### Edge cases jo hamare tests jaanchte hain

Sirf `S` din wale tests, even aur odd ginti ke swaps, khaali gullak, `10^9` ke deposits jo `2^31` paar karte hain, bahut alag shuruaati amounts, aur ek input me 10000 tests.

### Interview follow-ups

- "Bina temporary ke swap karo." `a = a + b; b = a - b; a = a - b;` chalta hai par overflow ho sakta hai; XOR integers par chalta hai par tab fail hota hai jab dono naam ek hi variable hon.
- "Java ek method me do `Integer` objects swap kyun nahi kar sakta?" Method references ki apni copies swap karta hai; caller ke references wahin rehte hain.

**Reflection: jab bhi kisi function ko apne caller ke liye kuch badalna ho, poochho ki use asal me kya mila: khud cheez, uska address, ya ek copy.**
