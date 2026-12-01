## Samasya

**Har number `n` (10^12 tak) ke liye wo sabse bada prime print karo jo use divide karta hai. Ek function `largestPrimeFactor(n)` likho jo `n` ko primes me tode aur sabse bada rakhe.**

```text
Input          Output
3              13
26             3
12             7
49
```

26 = 2 × 13, to jawab `13` hai. 12 = 2 × 2 × 3, to jawab `3` hai. 49 = 7 × 7, to jawab `7` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ek jawab, "`n` kitna bada hai?", data type aur tareeka dono tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` numbers milte hain, har line me ek. Zyada se zyada 5.
- Har `n` ke liye hum **ek prime print karte hain**: primes me todne par mila sabse bada.
- Agar `n` khud prime hai, to jawab **`n` khud** hai.
- `n` **10^12** tak bada ho sakta hai. Ye 32-bit `int` me nahi aata, isliye `long long` / `long` chahiye.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long largestPrimeFactor(long long n) {
    // break n into primes and return the biggest one
}
```

Hume pata hai ki andar kya jaata hai (ek bada number), bahar kya aata hai (ek prime), aur `solve()` ise har number ke liye ek baar bulaayega.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Nahi.** Ye kam se kam 2 hai, to jawab hamesha hai.
- Kya `n` prime ho sakta hai? **Haan.** Tab jawab `n` hai.
- Kya ek prime kai baar aa sakta hai, jaise 2 × 2 × 2 me? **Haan.**
- `n` kitna bada ho sakta hai? **10^12.** Iska square root 10^6 hai.

> **Note:** Sabse bade input ka square root batata hai ki divisor loop kitni door tak chalega. Yahan wo 10^6 hai, aur 5 numbers × 10^6 steps theek hai.

### Output ke baare me sawaal

- Har line me ek prime, input ke kram me.
- Jawab `2` jitna chhota (2, 4, 1024, ... ke liye) aur `n` jitna bada ho sakta hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
360  ->  5
```

**Kyun ye example?** Isme factors baar-baar aate hain (2 teen baar, 3 do baar), aur sabse bada prime 5 aakhir me bacha hua hissa hai. Haath se chalane ke liye yahi example hai.

```text
26  ->  13
```

**Kyun ye example?** 2 nikaalne ke baad 13 bachta hai, aur 13 har us `i` se bada hai jo humne aazmaya. Jo code "jo bacha" bhool jaata hai wo 2 print karta hai.

```text
49  ->  7
```

**Kyun ye example?** Ye ek prime ka square hai. Factor 7 theek square root hai, isliye loop ko `i * i == n` allow karna hoga.

Kuch observations:

- Agar har chhota factor **poora** divide karke nikaal do, to agla mila factor hamesha prime hota hai. 4 jaisa composite kabhi divide nahi kar sakta, kyunki uske 2 pehle hi nikal chuke.
- Ek number ka square root se bada prime factor zyada se zyada ek hota hai. To loop ke baad **jo bacha wo ya to 1 hai ya ek bada prime**.
- Divide karte-karte `n` chhota hota jaata hai, to condition `i * i <= n` jaldi toot'ti hai, aur loop jaldi khatam hota hai.

### Brute force

Sabse seedha idea: 2 se upar har `d` aazmao, aur jab tak wo `n` ko divide kare, divide karte raho. Jab `n` 1 ho jaaye, ruk jao. Jis aakhri `d` ne divide kiya wahi jawab hai.

```python
d = 2
while n > 1:
    if n % d == 0:
        n //= d
        last = d
    else:
        d += 1
```

Ye sahi hai. Par jab `n` 999999999989 jaisa bada prime ho, to `d` ko `n` tak chadhna padta hai. Ye lagbhag 10^12 steps hai: bahut zyada dheema.

### Optimal

Hum brute force ka idea rakhte hain aur chapter ka ek rule jodte hain: **jab `i * i > n` ho jaaye, ruk jao**. Agar square root tak koi `i` bache hue hisse ko divide nahi karta, to bacha hua hissa prime hai.

Ek aur chhota speed-up: saare 2 nikal jaane ke baad `n` odd hai, to even `i` use kabhi divide nahi kar sakta. Hum pehle 2 aazmaate hain, phir sirf 3, 5, 7, 9, ...

```python
def largest_prime_factor(n):
    answer = 1
    while n % 2 == 0:
        answer = 2
        n //= 2
    i = 3
    while i * i <= n:
        while n % i == 0:
            answer = i
            n //= i
        i += 2
    if n > 1:
        answer = n
    return answer
```

Chalo `360` par haath se chalate hain, 2 se shuru karke:

- `360 % 2 = 0`: `answer = 2`, `n = 180`. Phir: `n = 90`. Phir: `n = 45`. `45` odd hai, to ruk jaate hain.
- `i = 3`: `9 <= 45`. `45 % 3 = 0`: `answer = 3`, `n = 15`. Phir: `n = 5`. `5 % 3` 0 nahi hai.
- `i = 5`: `25 <= 5`? Nahi. Loop khatam.
- `n = 5 > 1`, to `answer = 5`. Hum `5` print karte hain.

> **Note:** `if n > 1` wali line hi poori chaal hai. Loop square root par ruk jaata hai, to bada prime factor `i` se kabhi "milta" nahi. Wo bas bacha hua hissa hota hai.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar `while` ki jagah `if` se divide karte hain. 12 par ye 2 se ek hi baar divide karta hai, to 6 bachta hai. Phir `i = 3` aur `9 <= 6` false hai, to loop ruk jaata hai aur 6 lautta hai. Par 6 prime nahi hai! **Seekh: aage badhne se pehle factor ko poora nikaalo, warna "bacha hua prime hai" wala rule toot jaata hai.**

Ek aur jaal: `i < sqrt(n)` likhna. 49 ke liye `sqrt(49) = 7`, to `i` 6 par ruk jaata hai aur 49 lautta hai. `i * i <= n` me hum sirf poore numbers use karte hain aur `i * i == n` wala case bhi shaamil hota hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `n`, `i` aur answer rakhne wala har variable `long long` / `long` hai? Haan. `i * i` lagbhag 10^12 tak hai, jo fit hota hai.
- Kya divide karte waqt `if` nahi, `while` use kiya? Haan.
- Kya loop ke baad `n > 1` check kiya? Haan.
- Kya loop `i * i <= n` me `<=` use karta hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har nikla hua factor, bacha hua hissa, aur har jawab.

[[visual:largest-prime-factor-dry-run]]

### Time complexity kya hai?

Loop tab tak chalta hai jab tak `i * i <= n`, to zyada se zyada lagbhag `√n / 2` odd values of `i`. Time complexity har number ke liye `O(√n)` hai, sabse bade primes ke liye lagbhag 5 × 10^5 steps, aur kul `O(t · √n)`.

### Space complexity kya hai?

`O(1)` extra: sirf `n`, `i` aur `answer`.

### Dilchasp observations

- Ye loop pichhle chapter ka `isPrime` loop hai, ek badlaav ke saath: jab `i` divide kare, to rukne ki jagah hum use divide karke nikaal dete hain.
- Kai chhote factors wale numbers tez chalte hain, kyunki `n` jaldi chhota hota hai. Sabse dheema input bada prime hai, ya 10^6 ke paas ke do primes ka gunanfal.
- Loop ke andar mila har factor prime hai, bina `isPrime` bulaaye.

### Aam galtiyan

- Bacha hua hissa bhool jaana, jisse 26 ka jawab 2 aata hai aur prime `n` ka 1.
- `while` ki jagah `if` lagana, jisse 6 jaisa non-prime lautta hai.
- `i < sqrt(n)` lagana, jo 49 jaise prime squares chhod deta hai.
- `int` lena, jo 10^12 nahi rakh sakta.

### Edge cases jo hamare tests jaanchte hain

`n = 2`, 2^39 jaise 2 ke powers, 49 aur 999983^2 jaise prime squares, 2 × prime jaise numbers, 10^12 se chhota sabse bada prime, khud 10^12, aur 10^6 ke paas ke do primes ke gunanfal.

### Interview follow-ups

- "Sirf sabse bada nahi, saare prime factors print karo." Har baar jab `i` divide kare use print karo, phir bacha hua hissa.
- "`n` ke divisors gino." Yahi loop har prime aur uski power deta hai, aur ginti (power + 1) ka gunanfal hai.

**Reflection naye idea ko purane se jodta hai: number ko primes me todna wahi `isPrime` loop hai jo divisor milne ke baad bhi chalta rehta hai.**
