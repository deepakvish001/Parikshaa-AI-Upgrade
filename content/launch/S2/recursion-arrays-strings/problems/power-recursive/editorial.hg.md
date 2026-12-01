## Samasya

**Har jode `b e` ke liye (base `b` negative ho sakta hai), `b^e % 1000000007` ko `0` se `1000000006` tak ke number ki tarah print karo, ek recursive function `powMod(b, e)` se jo har call me ek baar `b` se multiply karta hai.**

```text
Input    Output
2        81
3 4      999999999
-2 3
```

`3^4 = 81`. `(-2)^3 = -8`, aur `0 .. 1000000006` range me `-8` ka remainder `1000000007 - 8 = 999999999` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Modulus ke saath poochho "jawab kis range me hona chahiye?" Yahan `0 .. 1000000006` hai, to negative print galat hai, chahe wo "modulo m me wahi number" ho.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **jode** `b e` milte hain.
- `b` **negative** ho sakta hai; `e` 0 se 5000 tak hai.
- Hum **`b^e` modulo `1000000007`** print karte hain, kabhi negative nahi.
- `powMod(b, e)` **plain recursion** hai: `e` ke har kadam ke liye ek call, har multiply ke baad `%`.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long powMod(long long b, int e) {
    // base case: e == 0
    // recursive case: b times powMod(b, e - 1), then % 1000000007
}
```

Aur `main` me, pehli call se **pehle** ek line: `b` ko `0 .. 1000000006` me laao.

### Input ke baare me sawaal

- Kya `b` negative ho sakta hai? **Haan**, `-10^9` tak.
- Kya `b` 0 ho sakta hai? **Haan.**
- Kya `e` 0 ho sakta hai? **Haan**, aur tab jawab 1 hai, `b = 0` ke liye bhi.
- `e` kitna bada hai? **5000**, to recursion zyada se zyada 5001 calls gehri hai.

### Numbers ke baare me sawaal

- Kya `b · rest` 64 bits me aata hai? Mapping ke baad `b` aur `rest` dono `1000000007` se chhote hain, to product lagbhag `1.0 · 10^18` se chhota hai. **Haan**, `long long` / `long` me. JavaScript me ye normal number me nahi aata, isliye hum `BigInt` lete hain.
- C++ ya Java me `-2 % 1000000007` kya hai? **`-2`.** `%` ka sign left wale ka hota hai. Sirf Python `1000000005` deta hai.

> **Note:** `(b % m + m) % m` har language me har `b` ke liye chalta hai: `b % m` `-(m - 1)` aur `m - 1` ke beech hai, `m` jodne se ye positive ho jaata hai, aur aakhri `% m` positive `b` ko wapas `m` se neeche le aata hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
7 0    ->  1
```

**Kyun ye example?** Ye base case hai. `7^0 = 1`. Jo base case `b` lautata hai wo 7 deta hai.

```text
3 4    ->  81
```

**Kyun ye example?** Chhota aur positive, to hum `%` ya sign ki fikr kiye bina har call ka peecha kar sakte hain.

```text
-2 3   ->  999999999
```

**Kyun ye example?** Negative base aur odd power, to asli nateeja `-8` negative hai. Mapping ke bina C++ aur Java `-8` print karte hain. Hum pehle `3 4` aur phir ise haath se chalayenge.

Kuch observations:

- `b^e = b · b^(e - 1)`. `e` ka jawab `e - 1` ke jawab se banta hai.
- Har call `e` ko 1 kam karti hai, to calls hamesha `e = 0` tak pahunchti hain.
- Har multiply ke baad `%` lene se har value `1000000007` se neeche rehti hai, aur remainder wahi aata hai jo end me ek baar lene par aata.

### Brute force

Python me hum exact power nikaal kar ek baar reduce kar sakte hain:

```python
answer = (b ** e) % 1000000007
```

Python me ye sahi hai, aur Python ka `%` sign bhi theek kar deta hai. Par `(10^9)^5000` me lagbhag 45,000 digits hain, aur C++ ya Java me exact value usse bahut pehle overflow ho jaati hai. Hume poore raaste chhote numbers chahiye.

### Optimal

Hum **leap of faith** lagate hain. Maan lo `powMod(b, e - 1)` pehle se `b^(e - 1) % 1000000007` lautata hai. To ek aur multiply kaam poora kar deta hai:

```python
def pow_mod(b, e):
    if e == 0:
        return 1
    rest = pow_mod(b, e - 1)
    return b * rest % MOD
```

**Base case** `e == 0` hai: 1 lautao. **Recursive case** `e - 1` wali call par bharosa karta hai, `b` se multiply karta hai aur reduce karta hai. Aur `main` ise `b = (b % MOD + MOD) % MOD` ke saath bulata hai.

Chalo ise `3 4` par haath se chalate hain:

```text
powMod(3, 4) waits for powMod(3, 3)      returns 3 · 27 % MOD = 81
  powMod(3, 3) waits for powMod(3, 2)    returns 3 · 9 % MOD = 27
    powMod(3, 2) waits for powMod(3, 1)  returns 3 · 3 % MOD = 9
      powMod(3, 1) waits for powMod(3, 0)   returns 3 · 1 % MOD = 3
        powMod(3, 0): base case          returns 1
```

Ab `-2 3`. Pehle mapping: `-2 % MOD = -2`, plus `MOD` `1000000005` hai. Phir:

- `powMod(1000000005, 0)` 1 lautata hai.
- `powMod(1000000005, 1)` `1000000005` lautata hai, jo `-2` ki jagah hai.
- `powMod(1000000005, 2)` `1000000005 · 1000000005 % MOD = 4` lautata hai. Sach me `(-2)^2 = 4`.
- `powMod(1000000005, 3)` `1000000005 · 4 % MOD = 999999999` lautata hai, jo `-8` ki jagah hai.

> **Note:** Mapped base `1000000005` `%` ke saath bilkul `-2` jaisa vyavhaar karta hai: har nateeja asli power hai, bas `0 .. 1000000006` me khiska hua. Isiliye hum shuru me ek baar map karke sign ke baare me phir kabhi nahi sochte.

Ek galat raasta jo dekhna chahiye: aam base case `if e <= 1: return b` hai, kyunki "`b^1 = b`, aur ek call bach jaati hai". Ye `e = 1` ke liye sahi hai, aur `e ≥ 1` wala har test pass hota hai. Par `e = 0` ke liye ye 1 ki jagah `b` lautata hai. **Seekh: base case ko us sabse chhote input par jaancho jo problem allow karti hai, us par nahi jo tumhe sabse pehle yaad aaye. Yahan wo `e = 0` hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya pehli call se pehle `b` ko `(b % MOD + MOD) % MOD` se map kiya? Haan.
- Kya base case `e == 0` ke liye 1 lautata hai? Haan, `b = 0` hone par bhi.
- Kya **har** multiply ke baad `%` liya? Haan, return me.
- Kya `b` aur `rest` 64-bit hain, taaki `b * rest` overflow na ho? Haan. JavaScript me ye `BigInt` hain.
- Kya gehraai surakshit hai? Zyada se zyada 5001 frames.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam mapping aur base case me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: `powMod(3, 4)` 3, 9, 27, 81 lekar wapas aata hai, phir negative base apni khiski hui values lekar wapas aata hai.

[[visual:power-recursive-dry-run]]

### Time complexity kya hai?

Ek joda `e + 1` calls karta hai, har ek `O(1)`, to `O(e)`. Saare jodon ke liye `O(t · e)`, zyada se zyada lagbhag ek million calls.

### Space complexity kya hai?

Stack me `e + 1` frames tak hote hain, to `O(e)`.

### Dilchasp observations

- Input ko ek baar map karna recursion ke andar sign theek karne se aasan hai. Bahut se modular problems aise hi shuru hote hain.
- Ye recursion `e` calls karta hai. Agli problem, fast power, har call me `e` ko aadha karti hai aur use sirf lagbhag `log2(e)` calls chahiye: `e = 10^9` ke liye ek billion ki jagah 30.
- `(-1)^e` even `e` ke liye 1 aur odd `e` ke liye `1000000006` hai. Hamare tests ise use karte hain.

### Aam galtiyan

- Negative `b` ko waisa hi chhodna: C++ aur Java negative numbers print karte hain.
- Base case `e <= 1` jo `b` lautata hai: `b^0` `b` ban jaata hai.
- `%` sirf end me lena: exact power kuch hi kadmon me 64 bits se overflow ho jaati hai.
- 32-bit `int` me multiply karna: `b * rest` `10^18` tak hai.

### Edge cases jo hamare tests jaanchte hain

`e = 0` (`b = 0` ke saath bhi), `e = 1`, `b = 0`, `b = ±1`, odd aur even power ke saath negative bases, modulus aur `int` limit ke aas-paas `2^30` aur `2^31`, `b = ±10^9`, aur `e = 5000`, sabse gehri recursion.

### Interview follow-ups

- "Ab `e` `10^18` tak ho sakta hai." Plain recursion bahut dheemi aur bahut gehri hai; fast power lo, `b^e = (b^(e/2))²`, aur agar `e` odd ho to `b` se multiply.
- "`1000000007` kyun?" Ye prime hai, aur isse chhoti do values ka product `2^63` se kam hota hai.

**Reflection naye idea ko purane se jodta hai: pichhle chapter ka factorial wapas aate waqt `n` se multiply karta tha; power wahi ek fixed `b` ke saath karta hai, aur naya kadam sirf itna hai ki pehli call se pehle negative `b` ko range me laao.**
