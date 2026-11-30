## Samasya

**Har `n` ke liye `n! % 1000000007` print karo, recursive function `factMod(n)` se jo har multiply ke baad `%` leta hai.**

```text
Input    Output
3        24
4        1
0        1
1
```

`4! = 4 · 3 · 2 · 1 = 24`. `0` aur `1` ke liye jawab 1 hai: koi patang na ho to ek hi kram hai, aur ek patang ho to bhi ek hi kram.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya `n` 0 ho sakta hai?" aur "`%` se pehle value kitni badi hoti hai?" yahi do sawaal zyaadatar factorial code todte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **sawaal** milte hain, har line me ek `n`.
- Har ek ke liye hum **`n!` modulo `1000000007`** print karte hain, yaani remainder, poora number nahi.
- `n` **0** ho sakta hai, aur `0! = 1`. Ye zaroori hai.
- Hume `factMod(n)` **recursive** likhna hai, **har multiply ke baad** `%` ke saath.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long factMod(long long n) {
    // base case: n <= 1
    // recursive case: n times factMod(n - 1), then % 1000000007
}
```

Lesson ke factorial se dhaancha pata hai. Naya hissa modulus aur type hai.

### Input ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Haan.** Jawab 1 hai.
- `n` kitna bada ho sakta hai? **5000**, to recursion zyada se zyada 5000 frames gehri.
- Kitne sawaal? **200 tak**, to zyada se zyada lagbhag ek million calls.

### Numbers ke baare me sawaal

- Kya `5000!` 64 bits me aata hai? **Nahi.** `21!` bhi nahi aata. Isiliye hum remainder print karte hain.
- Kya `n · factMod(n - 1)` aata hai? `factMod(n - 1)` `1000000007` se chhota hai aur `n ≤ 5000`, to product lagbhag `5.1 · 10^12` se chhota hai. Ye **64-bit** me aata hai, 32-bit `int` me nahi.

> **Note:** Product ka remainder sirf remainders par depend karta hai: `(a · b) % m = ((a % m) · (b % m)) % m`. To har kadam par `%` lena theek wahi jawab deta hai jo aakhir me ek baar lene se, par numbers chhote rehte hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
0   ->  1
```

**Kyun ye example?** Ye sabse chaalaak chhota input hai. Jo base case `n` lautata hai wo yahan 0 deta hai.

```text
4   ->  24
```

**Kyun ye example?** Ye haath se follow karne layak chhota hai, aur remainder khud number hi hai, to `%` ki fikr kiye bina recursion jaanch sakte hain.

```text
21  ->  72847302
```

**Kyun ye example?** `21!` pehla factorial hai jo 64 bits me nahi aata. Jo code sirf aakhir me `%` leta hai wo theek yahin galat hota hai.

Haath se chalane ke liye hum `n = 4` lenge.

Kuch observations:

- `n! = n · (n - 1)!`. `n` ka jawab `n - 1` ke jawab se banta hai.
- `0!` aur `1!` dono 1 hain, to base case `n ≤ 1` dono sabse chhote inputs dhakta hai.
- Har call `n` ko 1 se chhota karti hai, to calls hamesha base case tak pahunchti hain.

### Brute force

Python me integers kabhi overflow nahi hote, to hum poora `n!` nikaal kar ek baar `%` le sakte hain:

```python
f = 1
for i in range(2, n + 1):
    f *= i
answer = f % 1000000007
```

Ye sahi hai, par `5000!` me 16,000 se zyada digits hain, to har multiply dheema hai, aur C++ ya Java me yahi code `20!` ke baad overflow hota hai. Hume numbers chhote rakhne ka tareeka chahiye.

### Optimal

Chalo **leap of faith** lagate hain. Maan lo `factMod(n - 1)` pehle se `(n - 1)! % 1000000007` lautata hai. To `factMod(n)` `n` se multiply karke phir `%` leta hai:

```python
def fact_mod(n):
    if n <= 1:
        return 1
    rest = fact_mod(n - 1)
    return n * rest % MOD
```

**Base case** `n <= 1` 0 aur 1 dono ke liye 1 lautata hai. **Recursive case** `n - 1` wali call par bharosa karta hai, multiply karta hai, aur chhota karta hai. Har lautai gayi value `1000000007` se chhoti hai.

Chalo `n = 4` par haath se chalate hain, pehli call se shuru karke:

```text
factMod(4) waits for factMod(3)      returns 4 · 6 % MOD = 24
  factMod(3) waits for factMod(2)    returns 3 · 2 % MOD = 6
    factMod(2) waits for factMod(1)  returns 2 · 1 % MOD = 2
      factMod(1): base case          returns 1
```

- `factMod(1)` base case hai aur 1 lautata hai.
- `factMod(2)` ko `rest = 1` milta hai aur wo 2 lautata hai.
- `factMod(3)` ko `rest = 2` milta hai aur wo 6 lautata hai.
- `factMod(4)` ko `rest = 6` milta hai aur wo 24 lautata hai. Hum 24 print karte hain.

> **Note:** Yahan stack sirf 4 frames gehra hai, par `n = 5000` ke liye 5000 frames. Ye hamari har bhasha me surakshit hai, par isi wajah se seema 5000 hai, 10^6 nahi.

Ek galat raasta jo dekhna chahiye: base case `if n <= 1: return n`. Saaf dikhta hai, aur `1! = 1` ke liye sahi hai. Par `0!` ke liye 0 lautata hai. **Seekh: base case ko har sabse chhote input par alag se jaancho. Yahan matlab 0 aur 1 dono, sirf 1 nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case 0 aur 1 dono ke liye 1 lautata hai? Haan.
- Kya **har** multiply ke baad `%` liya? Haan, return ke andar.
- Kya `n` aur `rest` 64-bit (`long long` / `long`) hain? Haan, to `n * rest` overflow nahi hota.
- JavaScript me kya product exact hai? Haan, `5.1 · 10^12` se kam, `2^53` se bahut neeche.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam type aur base case me tha.

## Jaancho aur seekho

Chalo pehle sample par code chalte dekhte hain: `factMod(4)` 2, 6, 24 lautata hai, phir do base-case wale sawaal.

[[visual:factorial-mod-dry-run]]

### Time complexity kya hai?

Ek sawaal `n` calls karta hai, har ek `O(1)` kaam, to `O(n)`. Saare sawaalon ke liye time complexity `O(t · n)` hai, zyada se zyada lagbhag ek million calls.

### Space complexity kya hai?

Stack `n` frames tak rakhta hai, to `O(n)`.

### Dilchasp observations

- Har kadam par `%` bahut bade counts ke saath kaam karne ka standard tareeka hai. Ye combinatorics aur DP me phir kaam aayega.
- 64-bit type jawab ke liye **nahi** chahiye (wo 10^9 + 7 se chhota hai), balki `%` se **pehle** wale product ke liye.
- Poore `66!` me 2 ke 64 factors hain, to 64-bit `long` me wo ghoom kar theek 0 ban jaata hai. Hamare tests ise use karte hain.

### Aam galtiyan

- `n` lautane wale base case se `0! = 0`.
- `%` sirf aakhir me lena: `21!` se 64-bit values ghoom jaati hain.
- `int` me multiply: `n * rest` `n = 5000` se bahut pehle overflow hota hai.
- Sirf `n == 1` wala base case: `factMod(0)` `factMod(-1)` bulata hai aur kabhi nahi rukta.

### Edge cases jo hamare tests jaanchte hain

`n = 0` aur `n = 1`, `int` ki seema ke paas `12!` aur `13!`, 64-bit seema ke paas `20!` aur `21!`, `66!`, aur `n = 5000`, sabse gehri recursion.

### Interview follow-ups

- "`n` up to 10^6 ke saath 10^5 sawaalon ka jawab do." Saare factorials ek baar loop me nikaal lo aur dekh lo.
- "`1000000007` hi kyun?" Ye prime hai, aur isse chhoti do values ka product 64 bits me aata hai.

**Reflection naye idea ko purane se jodta hai: lesson ka factorial bade `n` ke liye surakshit ban jaata hai jab har return value stack me upar jaane se pehle `%` se chhoti kar di jaaye.**
