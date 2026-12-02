## Samasya

**Har pair `a b` (10^18 tak, dono ek saath 0 nahi) ke liye `gcd(a, b)` print karo, Euclid ke niyam wale recursive function `gcdOf(a, b)` se.**

```text
Input     Output
3         6
48 18     7
7 0       9
0 9
```

48 laddoo aur 18 barfi 6 boxes me aate hain, har box me 8 laddoo aur 3 barfi. Barfi na ho to 7 laddoo se 7 box. Laddoo na ho to 9 barfi se 9 box.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya koi number 0 ho sakta hai?" gcd ke liye bahut maayne rakhta hai, kyunki `% 0` program crash kar deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **pairs** milte hain, har line me do numbers.
- Har ek ke liye hum **ek number** print karte hain: sabse bada number jo dono ko divide kare.
- Koi number **0** ho sakta hai, par **dono nahi**. `gcd(a, 0) = a`, kyunki har number 0 ko divide karta hai.
- Hume Euclid ke niyam ke saath **recursion** use karna hai, function ka naam **`gcdOf`**.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long gcdOf(long long a, long long b) {
    // base case: b == 0
    // recursive case: a smaller pair with the same gcd
}
```

Hum ise `gcdOf` kehte hain, `gcd` nahi, kyunki C++ me `using namespace std` ki wajah se call hamare function ki jagah library ka `std::gcd` chun sakti hai.

### Input ke baare me sawaal

- Kya `a` ya `b` 0 ho sakta hai? **Haan**, unme se ek. Dono kabhi nahi.
- Kya `a` `b` se chhota ho sakta hai? **Haan.** Hum dekhenge ki Euclid ise khud sambhaal leta hai.
- Wo kitne bade ho sakte hain? **10^18**: `long long` / `long` / `BigInt`.

### Output ke baare me sawaal

- Jawab 1 aur 10^18 ke beech hai.
- Har line me ek jawab.

> **Note:** Euclid ka niyam tez hai: doosra number har do calls me kam se kam aadha hota hai, to 10^18 ko bhi 100 se kam calls chahiye. Yahan stack ki gehraai koi masla nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
7 0     ->  7
```

**Kyun ye example?** Ye base case hai, karne ko kuch nahi. Ye ye bhi dikhata hai ki jawab `a` hai, 1 nahi.

```text
48 18   ->  6
```

**Kyun ye example?** Ye ek normal pair hai jisme asli common factor hai, aur ise teen kadam lagte hain, to hum har frame follow kar sakte hain.

```text
0 9     ->  9
```

**Kyun ye example?** Yahan `a` chhota hai, aur wo 0 hai. Hum dekhenge ki ek kadam pair ko palat kar base case me le aata hai.

Haath se chalane ke liye hum 48 18 lenge.

Kuch observations:

- Agar `d` `a` aur `b` dono ko divide kare, to `d` `a % b` ko bhi divide karta hai, kyunki `a % b` `a` me se `b` ka koi multiple ghataane par aata hai. Aur ulta bhi: `b` aur `a % b` ka divisor `a` ko bhi divide karta hai.
- To **pair `(a, b)` aur pair `(b, a % b)` ke common divisors bilkul same hain**, aur gcd bhi same.
- `a % b` hamesha `b` se chhota hai. To doosra number har call me chhota hota hai, aur use 0 tak pahunchna hi hai.

### Brute force

Sabse seedha idea: `min(a, b)` se 1 tak har `d` aazmao, aur pehle wale par ruko jo dono ko divide kare.

```python
d = min(a, b)
while a % d != 0 or b % d != 0:
    d -= 1
```

Ye chhote numbers ke liye sahi hai (aur jab ek number 0 ho to alag case chahiye). Par 10^18 ke liye ye lagbhag 10^18 values aazma sakta hai. Hume kuch bahut tez chahiye.

### Optimal

Chalo **leap of faith** lagate hain. Maan lo `gcdOf` har us pair ke liye pehle se kaam karta hai jiska doosra number `b` se chhota ho. Pair `(b, a % b)` aisa hi pair hai, aur uska gcd same hai. To:

```python
def gcd_of(a, b):
    if b == 0:
        return a
    r = a % b
    return gcd_of(b, r)
```

**Base case** `b == 0` hai: jawab `a` hai. **Recursive case** chhota pair `(b, a % b)` banata hai aur wahi lautata hai jo wo call lautati hai.

Chalo 48 18 par haath se chalate hain, pehli call se shuru karke:

```text
gcdOf(48, 18): 48 % 18 = 12, ask gcdOf(18, 12)
  gcdOf(18, 12): 18 % 12 = 6, ask gcdOf(12, 6)
    gcdOf(12, 6): 12 % 6 = 0, ask gcdOf(6, 0)
      gcdOf(6, 0): base case, return 6
```

- 48 % 18 = 12, to hum (18, 12) ke baare me poochhte hain.
- 18 % 12 = 6, to hum (12, 6) ke baare me poochhte hain.
- 12 % 6 = 0, to hum (6, 0) ke baare me poochhte hain.
- `b == 0`: jawab 6 hai, aur ye har frame se bina badle upar jaata hai.

`0 9` ke liye: `0 % 9 = 0`, to agli call `gcdOf(9, 0)` hai, jo 9 lautati hai. **Jab `a < b` ho, pehla kadam bas dono ko palat deta hai.**

> **Note:** Arguments ka kram hi poori trick hai. `gcdOf(b, a % b)` chhote number ko doosri jagah rakhta hai, isliye doosra number chhota hota rehta hai.

Ek galat raasta jo dekhna chahiye: `gcdOf(a % b, b)` likhna. 48 18 ke liye ye `gcdOf(12, 18)` bulata hai, phir dobara `gcdOf(12, 18)`, hamesha, kyunki `b` kabhi nahi badalta. Stack overflow ho jaata hai. **Seekh: jaancho ki har call sach me base case ki taraf badhti hai. Yahan base case `b` par hai, to `b` ko chhota hona chahiye.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case `b == 0` hai, jo `a` lautata hai? Haan.
- Kya call `gcdOf(b, a % b)` hai, isi kram me? Haan.
- Kya hum kabhi `% 0` karte hain? Nahi: `a % b` hum `b != 0` jaanchne ke baad hi lete hain.
- Kya values 64-bit hain, aur C++ function ka naam `gcdOf` hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam niyam aur arguments ke kram me tha.

## Jaancho aur seekho

Chalo pehle sample par code chalte dekhte hain: 48 18 ke teen kadam, 7 0 ka turant base case, aur 0 9 ka ek palatne wala kadam.

[[visual:gcd-recursive-dry-run]]

### Time complexity kya hai?

Har do calls me doosra number kam se kam aadha hota hai, to ek pair `O(log min(a, b))` calls leta hai, 10^18 ke liye 100 se kam. Saare pairs ke liye time complexity `O(t · log 10^18)` hai.

### Space complexity kya hai?

Stack zyada se zyada lagbhag 90 frames rakhta hai (padosi Fibonacci numbers ke liye, sabse bura case), to `O(log min(a, b))`.

### Dilchasp observations

- Jawab stack ke sabse neeche milta hai aur bina badle upar jaata hai, jaise power-of-two wali samasya me.
- Sabse gehri chains padosi Fibonacci numbers se aati hain, jaise 832040 aur 514229: har kadam `b` ki sirf ek copy hataata hai.
- Recursive code bilkul niyam jaisa padhta hai. Math chapter ka loop version `a, b = b, a % b` se wahi kadam karta hai.

### Aam galtiyan

- `gcdOf(a % b, b)` bulana: `b` kabhi chhota nahi hota, aur stack overflow hota hai.
- Base case me `a` ki jagah 1 lautana.
- C++ function ka naam `gcd` rakhna, jo galti se `std::gcd` bula sakta hai.
- 10^18 tak ki values ke liye 32-bit `int` lena.

### Edge cases jo hamare tests jaanchte hain

Kisi bhi taraf 0 wale pairs, barabar numbers, ek number jo doosre ko divide kare, ek hi pair ke dono kram, do primes, 10^18 se neeche padosi Fibonacci numbers (sabse gehri chain), aur 10^18 khud ke saath.

### Interview follow-ups

- "lcm bhi nikaalo." `lcm(a, b) = a / gcd(a, b) · b`, pehle divide karke taaki overflow na ho.
- "`b` har do kadam me kam se kam aadha kyun hota hai?" Agar `b ≤ a / 2`, to `a % b < b ≤ a / 2`; warna `a % b = a - b < a / 2`.

**Reflection naye idea ko purane se jodta hai: math chapter ka gcd loop aur ye recursion bilkul wahi kadam lete hain; recursion bas niyam `gcd(a, b) = gcd(b, a % b)` ko jaisa hai waisa likh deti hai.**
