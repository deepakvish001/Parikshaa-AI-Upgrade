## Samasya

**Har `n` (10^9 tak) ke liye YES print karo agar `n` aur `n + 2` dono prime hain, warna NO. `isPrime(n)` likho, aur `isTwinStart(n)` likho jo use do baar bulaye.**

```text
Input          Output
3              YES
11             NO
7              NO
1
```

11 aur 13 dono prime hain, to YES. 7 prime hai, par 9 = 3 × 3, to NO. 1 prime nahi hai, to NO, bhale hi 3 prime hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Primes wale har sawaal me pehla sawaal hamesha hai: "0 aur 1 ka kya?"

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` numbers milte hain, zyada se zyada 50.
- Har `n` ke liye hum **YES ya NO** jawab dete hain. Khud primes nahi.
- Jodi **`n` aur `n + 2`** ki hai, `n` aur `n + 1` ki nahi.
- **1 prime nahi hai.** To `n = 1` NO hai, bhale hi `1 + 2 = 3` prime hai.
- Do functions, aur ek doosre ko bulata hai. Yahi chapter ka idea hai: ek jaancha hua tool (`isPrime`) naye tool ke andar.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
bool isPrime(long long n) {
    // true if n is prime
}

bool isTwinStart(long long n) {
    // true if n and n + 2 are both prime, using isPrime
}
```

Hume pata hai ki andar kya jaata hai (ek number), bahar kya aata hai (true ya false), aur kaun kise bulata hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Aur 1 prime nahi hai.
- Kya `n` 2 ho sakta hai? **Haan.** 2 prime hai, par 4 nahi, to jawab NO hai.
- Kya `n` even ho sakta hai? **Haan.** Tab `n` sirf `n = 2` par prime hai.
- `n` kitna bada ho sakta hai? **10^9.** To `n + 2` zyada se zyada 1000000002 hai, aur loop lagbhag 31623 tak chalta hai.

> **Note:** "Kya 1 prime hai?" bachkaana sawaal lagta hai. Par yahi wo value hai jise ek chhoota hua `if` galat kar deta hai, aur hamare tests ise jaanchte hain.

### Output ke baare me sawaal

- `YES` ya `NO`, capital letters me, har line me ek.
- Har `n` ka hamesha jawab hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
11  ->  YES
```

**Kyun ye example?** Ye aasan case hai: 11 aur 13 dono prime hain. Ye dikhata hai ki YES kaisa dikhta hai.

```text
23  ->  NO
```

**Kyun ye example?** 23 prime hai, par 25 = 5 × 5. Divisor 5 theek square root hai, to jo code `i * i < n` par rukta hai wo ise chhod deta hai aur YES bolta hai.

```text
1  ->  NO
```

**Kyun ye example?** Ye edge case hai. 3 prime hai, to jawab sirf is baat par tika hai ki 1 prime nahi hai.

Haath se chalane ke liye hum `23` lenge, kyunki ye `isPrime` ki sabse zaroori line jaanchta hai.

Kuch observations:

- Agar `n` prime nahi hai, to `n + 2` ko dekhne ki zaroorat hi nahi.
- 2 ke alawa har prime odd hai. To 2 check karne ke baad sirf odd divisors aazmaane hain.
- Divisor jodi `a × b = n` me ek taraf hamesha `√n` se chhoti ya barabar hoti hai. Isiliye `i * i <= n` kaafi hai.

### Brute force

Sabse seedha idea: number prime hai agar 2 se `n - 1` tak koi `d` use divide nahi karta.

```python
def is_prime(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True
```

Ye sahi hai. Par 10^9 ke paas ke prime ke liye ye lagbhag 10^9 divisors aazmaata hai, do baar, 50 numbers me se har ek ke liye. Ye bahut zyada dheema hai.

### Optimal

Hum pichhle chapter ka `isPrime` lete hain, square-root rule aur ek chhote speed-up ke saath: pehle even numbers sambhaalo, phir sirf odd `i` aazmao.

```python
def is_prime(n):
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    i = 3
    while i * i <= n:
        if n % i == 0:
            return False
        i += 2
    return True


def is_twin_start(n):
    return is_prime(n) and is_prime(n + 2)
```

Chalo `23` par haath se chalate hain, pehli call se shuru karke:

- `is_prime(23)`: 2 se chhota nahi, aur `23 % 2 = 1`. `i = 3`: `9 <= 23`, `23 % 3 = 2`. `i = 5`: `25 <= 23`? Nahi. True lautao.
- `is_prime(25)`: 2 se chhota nahi, aur `25 % 2 = 1`. `i = 3`: `9 <= 25`, `25 % 3 = 1`. `i = 5`: `25 <= 25`, `25 % 5 = 0`. False lautao.
- `is_twin_start(23)` hai `true and false`, jo false hai. Hum `NO` print karte hain.

> **Note:** `and` (C++ aur Java me `&&`) jaldi ruk jaata hai. Agar `is_prime(n)` false hai, to `is_prime(n + 2)` kabhi bulaya hi nahi jaata. Ye "short-circuit" muft me kaam bachaata hai.

Ek galat raasta jo dekhna chahiye: kai log loop ko `while i * i < n` likhte hain. Ye 11, 13, 17 aur kai aur pass kar leta hai. Phir 25 aata hai: `5 * 5 < 25` false hai, to 5 kabhi aazmaaya nahi jaata aur 25 prime maan liya jaata hai. **Seekh: square root khud bhi divisor ho sakta hai. Hamesha 9, 25 ya 49 jaisa perfect square test karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `isPrime` 0 aur 1 ke liye false lautata hai? Haan: `n < 2`.
- Kya ye 2 ke liye true lautata hai? Haan: even check me `n == 2`.
- Kya loop `i * i <= n` hai, `<=` ke saath? Haan.
- Kya hum `n + 2` check karte hain, `n + 1` nahi? Haan.
- Kya `long long` / `long` use kiya, taaki `n + 2` aur `i * i` surakshit rahein? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: `isPrime` ki har call, wo kaise khatam hoti hai, aur har jawab.

[[visual:twin-prime-check-dry-run]]

### Time complexity kya hai?

`isPrime(n)` zyada se zyada lagbhag `√n / 2` odd values aazmaata hai, to ye `O(√n)` hai. Har number ise zyada se zyada do baar bulata hai, to Time complexity `O(t · √n)` hai, worst case me lagbhag 50 × 2 × 15811 steps.

### Space complexity kya hai?

`O(1)` extra: sirf `n` aur `i`.

### Dilchasp observations

- `isPrime` pichhle chapter se badla nahi. Humne bas use do baar bulaya aur jawabon ko `and` se joda.
- `n` aur `n + 1` dono sirf 2 aur 3 ke liye prime ho sakte hain, kyunki do padosiyon me ek hamesha even hota hai. Isiliye jodi `n + 2` use karti hai.
- Sabse dheema input 10^9 ke paas ki asli twin jodi hai, kyunki dono loops aakhir tak chalte hain.

### Aam galtiyan

- 1 ko prime maan lena, jisse `n = 1` YES print karta hai.
- `n` aur `n + 2` ki jagah `n` aur `n + 1` check karna.
- `i * i < n` lagana, jisse 25 aur 49 jaise squares prime maan liye jaate hain.
- Even numbers chhodte waqt bhool jaana ki 2 prime hai.

### Edge cases jo hamare tests jaanchte hain

`n = 1`, `n = 2`, `n = 3`, even numbers, aise prime `n` jahan `n + 2` kisi prime ka square hai (23, 47, 79, 167), 10^9 se chhoti sabse badi twin jodi, aur 10^9 ke paas ki 50 twin jodiyan.

### Interview follow-ups

- "`N` tak twin jodiyan gino." `N` tak har odd `n` ke liye `isTwinStart` bulao, ya `N` bada ho to sieve use karo.
- "(3, 5) ke baad har twin jodi 6k - 1, 6k + 1 ki shakal me kyun hoti hai?" Unke beech ka number even bhi hai aur 3 ka multiple bhi.

**Reflection naye idea ko purane se jodta hai: primes ka naya sawaal aksar purana `isPrime` hi hota hai, bas do baar bulaya hua.**
