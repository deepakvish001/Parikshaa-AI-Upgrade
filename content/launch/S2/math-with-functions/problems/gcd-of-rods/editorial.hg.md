## Samasya

**Ek carpenter ke paas `n` rods hain. Wo har rod ko ek hi length ke pieces me kaatta hai, bina kuch bache, aur pieces jitne lambe ho sakein utne chahta hai. Wo length print karo. `gcdOf(a, b)` likho aur rods padhte waqt ek chalta hua gcd rakho.**

```text
Input              Output
5                  3
84 36 60 90 45
```

`3` 84, 36, 60, 90 aur 45 sabko divide karta hai. Isse badi koi length paanchon ko divide nahi karti: `6` pehli chaar rods ko divide karta hai, par `45` ko nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jawab se data type aur edge cases tay hote hain, aur poochhne se dikhta hai ki tum sirf happy path nahi, poore input ke baare me sochte ho.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **`n` rods** milti hain, sab ek hi line me.
- Har rod **same length** `L` ke pieces me kat'ti hai, aur **kuch nahi bachta**. To `L` ko har length ko **divide** karna hoga.
- Hume aisa **sabse bada** `L` chahiye. "Sabse bada number jo sabko divide kare" theek saari lengths ka **gcd** hai.
- Hum **ek number** print karte hain, pieces ki ginti nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long gcdOf(long long a, long long b) {
    // Euclid: return the gcd of a and b
}

int main() {
    // read n, then each length, and keep g = the gcd of the rods read so far
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai, bahar kya aata hai, aur ek chhota function hisaab karta hai.

### Rods ke baare me sawaal

- Kya sirf ek rod ho sakti hai? **Haan**. Tab jawab uski apni length hai.
- Kya length 1 ho sakti hai? **Haan**. Tab jawab 1 hai.
- Rod kitni lambi ho sakti hai? **10^12 tak.** Ye `int` se bahut bada hai, isliye har length aur chalta hua gcd `long long` (C++) ya `long` (Java) me rakhte hain.
- Kya do rods ki length same ho sakti hai? **Haan**.
- Kya saari lengths rakhni padengi? **Nahi**. Ye jawab plan badal deta hai, aage dekhenge.

> **Note:** "Kya mujhe sab store karna padega?" bahut achha sawaal hai. Kuch jawab ek-ek value se jod kar ban jaate hain, jaise chalta hua sum. Tab koi array nahi chahiye.

### Output ke baare me sawaal

- Ek number. Ye hamesha kam se kam 1 hai, kyunki 1 sabko divide karta hai.
- Ye kabhi sabse chhoti rod se bada nahi hota, kyunki piece apni rod se lamba nahi ho sakta.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
12 18      ->  6
```

**Kyun ye example?** Ye sabse aasan case hai: do rods, aur jawab bas lesson wala `gcdOf(12, 18)` hai.

```text
6 10 15    ->  1
```

**Kyun ye example?** Har jodi ka koi common factor hai: 6 aur 10 me 2, 10 aur 15 me 5, 6 aur 15 me 3. Par 1 se bada koi number teeno ko divide nahi karta. To sirf jodiyan dekhna kaafi nahi; jawab ko **har** rod dekhni hogi.

```text
84 36 60 90 45  ->  3
```

**Kyun ye example?** Jawab kadam-kadam chhota hota hai, aur **aakhri rod use badal deti hai**: `45` se pehle gcd `6` hai. Jo loop ek rod pehle ruk jaaye wo `6` print karega. Haath se chalane ke liye yahi example lenge.

Kuch observations:

- Jawab har rod ko divide karta hai, isliye wo sabse chhoti rod se bada nahi.
- **`gcd(a, b, c) = gcd(gcd(a, b), c)`.** Koi number `a`, `b` aur `c` ko tabhi divide karta hai jab wo `gcd(a, b)` aur `c` ko divide kare. Ye wahi trick hai jaise `maxOfTwo` se `maxOfThree` banaya tha.
- Lesson se: `gcdOf(0, x) = x`.

### Brute force

Har sahi length pehli rod ko divide karti hai. To lesson wali pair walk se pehli rod ke divisors nikaalo, har ek ko saari rods par jaancho, aur sabse bada jo chale wo rakho.

```python
best = 1
i = 1
while i * i <= first:
    if first % i == 0:
        for d in (i, first // i):
            if d > best and all(r % d == 0 for r in rods):
                best = d
    i += 1
```

Ye sahi hai, par iski do keemat hain. Isse **saari rods store** karni padti hain taaki unhe baar-baar jaanch sake, aur 10^12 ke paas wali pehli rod ke liye sirf pair walk hi 10^6 steps hai, upar se hazaaron divisors ko 5·10^4 rods par jaanchna. Aur bhi seedha idea, sabse chhoti rod se 1 tak har length aazmaana, 10^12 steps le sakta hai.

### Optimal

Yahan key insight hai: **bahut saare numbers ka gcd do-do karke ban sakta hai.** Ek variable `g` rakho: ab tak padhi rods ka gcd. Nayi rod aaye to `g = gcdOf(g, length)`. Loop khatam hone par `g` saari rods ka gcd hai.

Pehli rod se pehle `g` kya ho? Aisi shuruaat chahiye jo pehla jawab na badle. Lesson se, `gcdOf(0, x) = x`, isliye **`g = 0`** chalta hai: pehli rod ke baad `g` usi rod ki length ban jaata hai. Pehli rod se hi shuru karna bhi sahi hai.

```python
def gcd_of(a, b):
    while b != 0:
        r = a % b
        a = b
        b = r
    return a

g = 0
for k in range(n):
    g = gcd_of(g, length)
```

Chalo `84 36 60 90 45` par haath se chalate hain, index 0 se shuru karke:

- Rod 0 `84` hai: `gcd_of(0, 84)`. `0 % 84 = 0`, to hum (84, 0) par jaate hain aur `84` lautate hain. Ab `g = 84`.
- Rod 1 `36` hai: `84 % 36 = 12`, phir (36, 12), phir `36 % 12 = 0`, to `g = 12`.
- Rod 2 `60` hai: `12 % 60 = 12`, to hum (60, 12) par jaate hain, phir `60 % 12 = 0`, to `g = 12`.
- Rod 3 `90` hai: `12 % 90 = 12`, phir (90, 12), `90 % 12 = 6`, phir (12, 6), `12 % 6 = 0`, to `g = 6`.
- Rod 4 `45` hai: `6 % 45 = 6`, phir (45, 6), `45 % 6 = 3`, phir (6, 3), `6 % 3 = 0`, to `g = 3`.

> **Note:** Rod 2 dekho. Humne `gcd_of(12, 60)` chhote number ko pehle rakh kar bulaya, aur Euclid ne khud theek kar diya: `12 % 60 = 12`, to pehla kadam bas dono ki jagah badal deta hai. `a` aur `b` ko pehle sort karne ki kabhi zaroorat nahi.

Ek galat raasta jo dekhna chahiye: bahut log `g = 1` se shuru karte hain, jaise product 1 se shuru hota hai. Par `gcdOf(1, x)` hamesha 1 hai, to program har input par 1 print karta hai. **Seekh: shuruaati value jawab nahi badalni chahiye. Sum ke liye wo 0 hai, product ke liye 1, aur gcd ke liye 0 (ya pehli value).**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har length aur `g` 64-bit hain? Haan: C++ me `long long`, Java me `long`.
- Kya loop **saari** `n` rods padhta hai, aakhri bhi? Haan, ye `n` baar chalta hai.
- Kya `gcdOf` `b` ke 0 hone par `a` lautata hai? Haan.
- Agar `n = 1` ho to? `g = gcdOf(0, length) = length`. Sahi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko rod-dar-rod chalte dekhte hain: `g` kaise chhota hota hai, aur kya print hota hai.

[[visual:rods-gcd-dry-run]]

### Time complexity kya hai?

Har `gcdOf` call Euclid hai, aur lesson ne bataya ki 10^18 ke paas wale numbers ke liye bhi ye 100 se kam steps leta hai. To time complexity `O(n log M)` hai, jahan `M` sabse lambi rod hai. Asal me ye `O(n)` ke kareeb hai: jab `g` chhota ho jaata hai, har call kuch hi steps me khatam ho jaati hai.

### Space complexity kya hai?

`O(1)` extra. Hum ek rod padhte hain, use `g` me jodte hain, aur bhool jaate hain. Koi array nahi.

### Dilchasp observations

- Chalta hua gcd bilkul chalte hue sum ya chalte hue maximum jaisa hai: ek variable, har value par ek update.
- Jaise-jaise rods aati hain, gcd sirf ghat sakta hai ya wahi reh sakta hai. Ek baar 1 ho gaya, to 1 hi rehta hai.
- Kram se fark nahi padta: `gcd(gcd(a, b), c)` wahi hai jo `gcd(a, gcd(b, c))`.

### Aam galtiyan

- `g` ko 1 se shuru karna. Jawab hamesha 1 aata hai.
- `g` ko pehli rod se shuru karke loop ek rod kam chalana, jisse aakhri rod kabhi use nahi hoti.
- Lengths ko `int` me rakhna. 10^12 ki rod usme nahi aati.
- C++ function ka naam `gcd` rakhna. Hamara `gcdOf` kabhi `std::gcd` se nahi takraata.

### Edge cases jo hamare tests jaanchte hain

Ek rod, 1 length wali rods, saari rods barabar, aakhri rod jo jawab ghata de, jodiyan jinme common factor hai par poore set me nahi, 10^12 ki rods, aur ek line me 5·10^4 rods.

### Interview follow-ups

- "Use kitne pieces milenge?" Har rod ke liye `length / g` jodo. Iske liye doosra pass chahiye, ya kul length jod kar rakho aur aakhir me `g` se divide karo.
- "Agar use sabse chhoti length chahiye jise har rod ki length divide kare?" Wo lcm hai, isi tarah `lcmOf` se banta hai, par overflow ka dhyaan rakho.

**Reflection naye idea ko purane se jodta hai: chalta hua gcd bas baar-baar bulaya gaya `gcdOf` hai, jaise chalta hua maximum baar-baar bulaya gaya `maxOfTwo` hai.**
