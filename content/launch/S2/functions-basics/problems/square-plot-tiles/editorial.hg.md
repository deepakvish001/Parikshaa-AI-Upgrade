## Samasya

**Do square plots ki sides `a` aur `b` hain, har ek `10^9` tak. Har tile `1` by `1` hai. Har jode ke liye kul tiles `a × a + b × b` print karo, aur iske liye function `square(x)` ka use karo jo 64-bit value lautata hai.**

```text
Input       Output
3           25
3 4         2
1 1         725
10 25
```

Jode 1 me plots ko `3 × 3 = 9` aur `4 × 4 = 16` tiles chahiye, to kul `25`. Jode 2 me har plot ko `1` tile chahiye. Jode 3 me `100 + 625 = 725`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle numbers ke size ke baare me poochho. Jawab se data type tay hota hai, aur galat data type bina kisi error message ke galat jawab deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **jode** milte hain, har line me ek.
- Har jode me **do sides** hain, `a` aur `b`. Dono positive hain.
- Har jode ke liye hum **ek number print karte hain: kul tiles**, yaani `a × a + b × b`.
- Samasya ek function `square(x)` maangti hai jo **64-bit value lautata hai**. "64-bit" shabd hi yahan asli seekh hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long square(long long x) {
    // return the tiles on a square plot with side x
}
```

Andar ka code abhi nahi likha, par andaaza lagana mushkil nahi. Dilchasp hissa type hai: andar kya jaata hai (`long long`) aur bahar kya aata hai (`long long`).

### Sides ke baare me sawaal

- Kya side zero ya negative ho sakti hai? **Nahi**. Har side kam se kam `1` hai.
- Side kitni badi ho sakti hai? **10^9 tak.** Akeli side 32-bit `int` me aa jaati hai, jo `2147483647` par rukta hai.
- Ek square kitna bada ho sakta hai? **10^18 tak.** Ye `int` me **nahi** aata. Ye 64-bit `long long` me aata hai, jo lagbhag `9.2·10^18` tak jaata hai.
- Kul jawab kitna bada ho sakta hai? **2·10^18 tak.** Ye bhi `long long` me aa jaata hai.

> **Note:** 32-bit `int` me `x × x` tabhi aata hai jab `x ≤ 46340` ho, kyunki `46340 × 46340 = 2147395600` aur `46341 × 46341 = 2147488281` bahut bada hai. Side `50000` pehle hi us hadd ke paar hai.

### Output ke baare me sawaal

- Har line me ek number, jodon ke usi kram me.
- Kya jawab zero ho sakta hai? **Nahi**. Dono sides kam se kam `1` hain, isliye sabse chhota jawab `2` hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
3 4   ->  25
```

**Kyun ye example?** Do alag sides wala ye sabse aasan case hai. Ise kaagaz par banakar tiles gin sakte hain.

```text
50000 1   ->  2500000001
```

**Kyun ye example?** Side `50000` `int` me aa jaati hai, par uska square `2500000000` nahi aata. 32-bit solution sabse pehle yahin tootta hai.

```text
1000000000 1000000000   ->  2000000000000000000
```

**Kyun ye example?** Ye sabse bada allowed jawab hai. Agar hamare types ye jhel gaye, to har test jhel lenge.

Haath se chalane ke liye hum pehla sample lenge: `3 4`, `1 1`, `10 25`. Numbers chhote hain, isliye har kadam dimaag me jaanch sakte hain.

Kuch observations:

- Side `x` wale square plot me `x` rows hain, aur har row me `x` tiles. To usme `x × x` tiles hain.
- Dono plots alag hain. Pehle har ek ki tiles nikaalo, phir jodo.
- **Kram se farak nahi padta**: `3 4` aur `4 3` ko utni hi tiles chahiye.
- Hisaab aasan hai. Khatra sirf result ke **size** me hai.

### Brute force

Sabse seedha idea waise ginna hai jaise koi aadmi tiles bichhata hai: row-dar-row chalo aur har ek `x` row ke liye `x` tiles jodo.

```python
def square(x):
    tiles = 0
    for row in range(x):
        tiles += x
    return tiles
```

Ye sahi hai. Par side `10^9` ke liye ye loop sirf ek plot ke liye ek arab baar chalta hai. `2·10^4` jodon ke saath ye kabhi khatam nahi hoga. Multiplication wahi ginti ek kadam me kar deta hai.

### Optimal

To `square` ek line ka hai:

```python
def square(x):
    return x * x
```

Python me bas itna hi, kyunki Python ke integers zaroorat jitne bade ho jaate hain. C++ aur Java me poori kahani type ki hai. **Value multiplication se pehle 64-bit honi chahiye, baad me nahi.** Ye do C++ lines dekho:

```cpp
long long square(int x) { return x * x; }        // wrong: int * int, then widened
long long square(long long x) { return x * x; }  // right: long long * long long
```

Pehli line me `x * x` ek `int` guna `int` hai, isliye machine ise 32 bits me karti hai. Ye overflow hota hai, aur tab jaakar toota hua result `long long` me badalta hai. Doosri line me parameter pehle se 64-bit hai, isliye guna bhi 64-bit hota hai.

Chalo sahi version ko pehle sample par haath se chalate hain, jode ke index 0 se shuru karke:

- Joda `3 4`: `square(3) = 9`, `square(4) = 16`, kul `9 + 16 = 25`. `25` print karo.
- Joda `1 1`: `square(1) = 1`, `square(1) = 1`, kul `2`. `2` print karo.
- Joda `10 25`: `square(10) = 100`, `square(25) = 625`, kul `725`. `725` print karo.

> **Note:** `main` har jode ke liye `square` ko do baar bulata hai, ek baar `a` ke saath aur ek baar `b` ke saath. Ek chhota function, baar-baar use hokar, code ko chhota rakhta hai. Agar kabhi ek plot ka niyam badle, to hum use ek hi jagah badalte hain.

Ek galat raasta jo dekhna chahiye: bahut se naye log "x ka square" ke liye `x ^ 2` likhte hain. C++, Java, Python aur JavaScript me `^` **bitwise XOR** hai, power nahi. To `3 ^ 2` ka jawab `1` hai, aur sample `3 4` `25` ki jagah `7` print karta hai. **Seekh: number ka square karna ho to use khud se guna karo. Code me `^` ko power ka nishaan kabhi mat samjho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `square` ka **parameter** 64-bit hai, sirf return type nahi? Haan: C++ me `long long x`, Java me `long x`.
- Kya `a` aur `b` 64-bit variables me padhe? Haan.
- Kya jod bhi 64-bit variable me rakha? Haan: `total` `long long` / `long` hai.
- JavaScript me kya `BigInt` use kiya? Haan. Saadharan number sirf lagbhag 15 ya 16 digits theek rakhta hai, aur hamare jawab me 19 ho sakte hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam size ke baare me sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: `square` ki har call, kya wapas aaya, aur kaunsa total print hua.

[[visual:square-tiles-dry-run]]

### Time complexity kya hai?

`square` ek multiplication karta hai, to wo `O(1)` hai. Har joda use do baar bulata hai, to kul time complexity `O(t)` hai. Row-dar-row wala brute force har jode par `O(a + b)` hota, yaani `2·10^9` kadam tak.

### Space complexity kya hai?

Logic ke liye `O(1)` extra. Hum output ka text rakhte hain, jo `O(t)` characters hai.

### Dilchasp observations

- Sirf return type tumhe nahi bachata. Multiplication ke **inputs** tay karte hain ki wo kitne bits me hoga.
- Python overflow ko poori tarah chhupa deta hai. Ye achha hai, par iska matlab hai ki Python me pass hua solution C++ me usi idea ke baare me kuch nahi batata.
- `46340` yaad rakhne layak number hai: ye sabse badi side hai jiska square `int` me aata hai.

### Aam galtiyan

- Sides ya result ke liye `int` lena. Ye `46340` se badi kisi bhi side par fail hota hai.
- Sirf return type `long long` karna par parameter `int` rehne dena. Guna widen hone se pehle hi overflow ho jaata hai.
- `x ^ 2` likhna. Wo XOR hai, square nahi.
- Do `int` squares jodna: `46340` aur `46340` ka jod bhi `4294791200` hai, jo `int` ke liye bahut bada hai.

### Edge cases jo hamare tests jaanchte hain

Sides `46340` aur `46341` (aakhri square jo `int` me aata hai aur pehla jo nahi aata), side `65536` (jiska square 32 bits me theek `0` ban jaata hai), `10^9` ki do sides (sabse bada jawab), `1` ki sides, ek hi joda dono kram me, aur badi sides wale 20,000 jode.

### Interview follow-ups

- "Agar side `10^10` tak ho sakti to?" Tab `x × x` `10^20` tak hoga, jo `long long` se zyada hai. C++ me `__int128`, Java me `BigInteger`, ya Python chahiye.
- "`cube(x)` likho." Size wala sawaal phir poochho: `x` `10^9` tak ho to cube `10^27` hai, isliye 64 bits kaafi nahi.

**Reflection naye idea ko purane se jodta hai: jo overflow tumne stage S1 me dekha, wo ab function ke andar rehta hai, aur function ka parameter type tay karta hai ki wo hoga ya nahi.**
