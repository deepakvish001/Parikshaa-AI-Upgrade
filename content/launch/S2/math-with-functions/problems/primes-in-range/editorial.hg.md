## Samasya

**`l` se `r` tak, dono shaamil, prime numbers gino. `isPrime(n)` likho, jo divisors tab tak jaanche jab tak `i * i <= n`, aur `countPrimes(l, r)`, jo range ke har number ke liye use bulaye.**

```text
Input          Output
1 10           4
```

1 se 10 tak ke primes 2, 3, 5 aur 7 hain. Number 1 prime nahi hai, isliye jawab `4` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jawab se loop ki seemaayein aur edge cases tay hote hain, aur poochhne se dikhta hai ki tum sirf happy path nahi, poore input ke baare me sochte ho.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **do numbers** `l` aur `r` milte hain: seats ka ek block.
- **Dono sire shaamil hain.** Seat `l` aur seat `r` bhi gini jaayengi, agar prime hon.
- Prime **1 se bada** hota hai aur uske divisors sirf 1 aur wo khud hote hain. **1 prime nahi hai.**
- Hum **ek number print karte hain: kitne primes**, primes khud nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool isPrime(long long n) {
    // true if n is prime
}

long long countPrimes(long long l, long long r) {
    // how many k from l to r have isPrime(k) true
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki ek function "kya ye ek number prime hai?" ka jawab deta hai aur doosra har seat ke liye yahi sawaal poochhta hai.

### `l` aur `r` ke baare me sawaal

- Kya `l` 1 ho sakta hai? **Haan**. Aur 1 gina nahi jaana chahiye.
- Kya `l` aur `r` barabar ho sakte hain? **Haan**. Tab block me ek seat hai, aur jawab 0 ya 1 hai.
- `r` kitna bada ho sakta hai? **5·10^4 tak.** Itna chhota ki har seat ek-ek karke jaanch sakein.
- Kya hamesha `l ≤ r`? **Haan**.

> **Note:** "Kya aakhri sira shaamil hai?" sabse kaam ke sawaalon me se ek hai. "`l` se `r` tak" ka matlab `r` andar ya bahar dono ho sakta hai, aur jawab ka ek shabd tumhare loop me `<` ko `<=` bana deta hai.

### Output ke baare me sawaal

- Ek number, 0 (block me koi prime nahi) se lekar `5·10^4` tak ke saare primes ki ginti tak.
- Ye kabhi `r - l + 1`, yaani seats ki ginti, se zyada nahi hota.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1 10   ->  4
```

**Kyun ye example?** Ye sabse aasan poora block hai, aur ye 1 se shuru hota hai, wo number jo bahut logon ko prime lagta hai par hai nahi.

```text
24 28  ->  0
```

**Kyun ye example?** Isme koi prime hi nahi: 24, 26 aur 28 even hain, 25 = 5 × 5 aur 27 = 3 × 9. Jawab 0 ho sakta hai, aur 25 ek square hai, jo `i * i <= n` ki seema jaanchta hai.

```text
11 29  ->  6
```

**Kyun ye example?** Dono sire prime hain: 11, 13, 17, 19, 23 aur 29. Jo loop `r` se pehle ruk jaaye wo 5 print karega.

Haath se chalane ke liye pehla example lenge. Ye chhota hai, isme 1 wala jaal hai, aur prime aur non-prime dono hain.

Kuch observations:

- Har seat jaanchni hai: prime block me kahin bhi ho sakta hai.
- 2 se bade even numbers kabhi prime nahi hote, par yahan is trick ki zaroorat nahi.
- Asli kaam `isPrime` me hai. `countPrimes` bas counter wala ek loop hai.

### Brute force

Sabse seedha `isPrime`: 2 se `n - 1` tak har `d` aazmao. Agar koi `n` ko divide na kare, to wo prime hai.

```python
def is_prime(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True
```

Ye sahi hai. Par 5·10^4 ke paas wale prime ke liye ye lagbhag 5·10^4 divisors aazmata hai, aur bade block me hazaaron primes hain. Kul milakar lagbhag 10^8 steps: Python me kai second.

### Optimal

Lesson ka key insight yahan kaam aata hai: **divisors jodi me aate hain.** Agar `i` `n` ko divide kare, to `n / i` bhi karta hai, aur dono me se ek √n se bada nahi. To agar `n` ka 1 aur khud ke alawa koi divisor hai, to ek aisa bhi hai jisme `i * i <= n`. Wahin ruk sakte hain.

```python
def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True

def count_primes(l, r):
    count = 0
    for k in range(l, r + 1):
        if is_prime(k):
            count += 1
    return count
```

5·10^4 ke paas wale number ke liye √n lagbhag 224 hai, to har jaanch 5·10^4 ki jagah zyada se zyada lagbhag 220 steps hai.

Chalo `1 10` par haath se chalate hain, `k = 1` se shuru karke:

- `k = 1`: `1 < 2`, to prime nahi. `count = 0`.
- `k = 2`: `2 * 2 = 4 > 2`, loop chalta hi nahi, to prime. `count = 1`.
- `k = 3`: `4 > 3`, prime. `count = 2`.
- `k = 4`: `i = 2`, `4 % 2 = 0`, prime nahi.
- `k = 5`: `i = 2`, `5 % 2 = 1`; `i = 3`, `9 > 5`, ruko. Prime. `count = 3`.
- `k = 6` aur `k = 8`: 2 se divide hote hain. `k = 9`: `9 % 2 = 1`, phir `i = 3` jahan `3 * 3 = 9 <= 9`, aur `9 % 3 = 0`, prime nahi.
- `k = 7`: `7 % 2 = 1`, phir `9 > 7`, prime. `count = 4`.
- `k = 10`: 2 se divide hota hai. Loop khatam, aur hum `4` print karte hain.

> **Note:** `k = 9` dekho. Divisor 3 sirf isliye milta hai kyunki condition `i * i <= n` hai, **`<=`** ke saath. `<` ke saath loop `i = 2` par ruk jaata hai aur 9 prime lagta hai. Primes ke squares (4, 9, 25, 49) theek wahi jagah hain jahan ye galti dikhti hai.

Ek galat raasta jo dekhna chahiye: pehle `isPrime` me aksar `n < 2` wali line nahi hoti. `n = 1` ke liye loop kabhi nahi chalta, to function true lautata hai aur 1 gin liya jaata hai. Tab 1 se shuru hone wala har block ek se galat hota hai. **Seekh: chhote special cases loop se pehle likho. Jo loop kabhi nahi chalta, wo bhi kuch na kuch lautata hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `isPrime` loop se pehle `n < 2` ko mana karta hai? Haan.
- Kya condition `i * i <= n` hai, `<=` ke saath? Haan.
- Kya `countPrimes` ka loop `r` ko shaamil karta hai? Haan: C++ aur Java me `k <= r`, Python me `range(l, r + 1)`.
- Kya `count` 0 se shuru hota hai aur sirf prime par badhta hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko seat-dar-seat chalte dekhte hain: har baar prime milne par `count` badhta hai.

[[visual:primes-dry-run]]

### Time complexity kya hai?

`isPrime(k)` zyada se zyada lagbhag √k steps leta hai, aur hum use `r - l + 1` numbers ke liye bulate hain. To time complexity `O((r - l + 1) · √r)` hai. 5·10^4 tak ki poori range ke liye ye lagbhag 10^6 steps hai, jo Python me bhi tez hai.

### Space complexity kya hai?

`O(1)` extra: ek counter aur loop ke variables. Koi array nahi.

### Dilchasp observations

- Zyada tar numbers prime nahi hote, aur unme se zyada tar jaldi fail ho jaate hain: aadhe to `i = 2` par hi. Sirf primes poore √n steps chukaate hain.
- Numbers bade hone par primes kam milte hain: 100 tak 25 primes, par 49000 se 50000 tak sirf 98.
- Kaam ko `isPrime` aur `countPrimes` me baantne se har hissa alag se jaanch sakte hain.

### Aam galtiyan

- 1 ko prime ginna.
- Range wale loop ko `k < r` par rokna, jisse prime `r` chhoot jaata hai.
- `i * i < n` likhna, jisse 4, 9 aur 25 prime kehlaate hain.
- Divisor loop ko `i = 1` se shuru karna. Har number 1 se divide hota hai, to koi prime nahi bachta.

### Edge cases jo hamare tests jaanchte hain

`l = 1`, `l = r`, bina prime wala block, block jiske dono sire prime hain, `r` kisi prime ka square, aur 1 se 5·10^4 tak ki poori range.

### Interview follow-ups

- "Agar bahut saari queries hon, ya `r` 10^7 ho to?" Tab har number jaanchna bahut dheema hai. **Sieve of Eratosthenes** `r` tak ke saare primes ek hi baar mark karta hai, ek array ke saath, aur har query tez ho jaati hai. Ye aage ke chapter me aayega.
- "Kya even numbers chhod sakte ho?" Haan: 2 ko alag sambhalo, phir sirf odd `i` jaancho. Kaam aadha hota hai par complexity nahi badalti.

**Reflection naye idea ko purane se jodta hai: `countPrimes` waisa hi ginti wala loop hai jaise tumne pehle likhe, aur `isPrime` lesson ka pair idea ek chhote function me hai.**
