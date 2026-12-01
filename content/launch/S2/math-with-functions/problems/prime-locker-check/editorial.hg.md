## Samasya

**Har locker number `n` ke liye `YES` print karo agar `n` prime hai, aur `NO` agar nahi. Ek function `isPrime(n)` likho jo divisors sirf tab tak try kare jab tak `i * i <= n`.**

```text
Input    Output
5        NO
1        YES
2        NO
15       YES
29       NO
49
```

1 prime nahi hai. 2 prime hai. 15 = 3 · 5. 29 ka 1 aur 29 ke alawa koi divisor nahi. 49 = 7 · 7, isliye ye prime nahi hai, chahe odd ho.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me sabse pehle sabse chhote input ke baare me poochho. Yahan "kya `n` 1 ho sakta hai?" ka jawab function ki ek line tay karta hai, aur wahi line log bhool jaate hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **locker numbers** milte hain, har line me ek.
- Har number ke liye hum **ek shabd print karte hain: `YES` ya `NO`**. `true` nahi, `1` nahi, `Yes` bhi nahi.
- Prime **1 se bada** hota hai aur uske **theek do divisors** hote hain: 1 aur khud wo number.
- Numbers **10^9** tak jaate hain, isliye check ki speed maayne rakhti hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool isPrime(long long n) {
    // return true if n is prime, false if not
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki ek number andar jaata hai, aur ek haan-ya-na jawab bahar aata hai. `main` bas us jawab ko `YES` ya `NO` me badalta hai.

### Numbers ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**. Aur 1 prime **nahi** hai.
- Kya `n` 2 ho sakta hai? **Haan**. Ye sabse chhota prime hai aur akela even prime.
- `n` kitna bada ho sakta hai? **10^9 tak.** Ye 32-bit `int` me aa jaata hai, par hum `i` ke liye `long long` lete hain taaki `i * i` hamesha surakshit rahe.
- Kya `n` 49 jaisa perfect square ho sakta hai? **Haan**, aur is case me dhyan chahiye.

### Output ke baare me sawaal

- Har line me ek shabd, input ke kram me.
- Har number ka jawab hota hai. "Pata nahi" jaisa kuch nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
15   ->  NO   (15 = 3 * 5)
```

**Kyun ye example?** Ye sabse chhota odd composite number hai. Jo check sirf "kya ye even hai?" dekhta hai, wo yahan galat ho jaayega.

```text
29   ->  YES
```

**Kyun ye example?** Ye prime hai, to function ko har candidate try karna padega aur kuch nahi milega. Isse dikhta hai ki loop kahan ruk sakta hai.

```text
49   ->  NO   (49 = 7 * 7)
```

**Kyun ye example?** 1 aur 49 ke beech iska akela divisor 7 hai, aur 7 · 7 theek 49 hai. Ye loop ki condition ka kinara jaanchta hai: `<=` ya `<`.

Haath se chalane ke liye hum 29 lenge, kyunki prime par loop poora aakhir tak chalta hai.

Kuch observations:

- Composite number apne **sabse chhote divisor** se pakda jaata hai, aur wo divisor chhota hota hai.
- Prime dheema case hai: `YES` kehne se pehle loop ko sab kuch try karna padta hai.
- 1 aur 2 khaas hain. 1 ka ek hi divisor hai; 2 prime hai aur usme try karne ko kuch nahi.

### Brute force

Sabse seedha idea definition se aata hai: 2 se `n − 1` tak har `i` try karo. Agar koi bhi `i`, `n` ko divide kare, to prime nahi.

```python
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, n):
        if n % i == 0:
            return False
    return True
```

Ye sahi hai. Par 10^9 ke paas wale prime ke liye loop ek locker ke liye lagbhag **ek arab** baar chalta hai. Aise 50 lockers ho to 50 arab divisions. Bahut dheema.

### Optimal

Lesson ki key insight yahan kaam aati hai: **divisors jodon me aate hain.** Agar `i`, `n` ko divide karta hai, to `n / i` bhi `n` ko divide karta hai. 36 ke jode hain `1 · 36`, `2 · 18`, `3 · 12`, `4 · 9` aur `6 · 6`. Har jode me ek number √n se bada nahi hota. To **agar `n` ka 1 aur khud ke alawa koi divisor hai, to ek aisa divisor zaroor hai jiske liye `i * i <= n`.**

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
```

`n = 10^9` ke liye √n lagbhag 31,623 hai. Ye brute force se lagbhag 30,000 guna kam kaam hai.

Chalo 29 par haath se chalate hain, pehle candidate se shuru karke:

- `29 < 2`? Nahi, to aage badho.
- `i = 2`: `2 * 2 = 4 <= 29`, aur `29 % 2 = 1`. Divisor nahi.
- `i = 3`: `9 <= 29`, `29 % 3 = 2`. `i = 4`: `16 <= 29`, `29 % 4 = 1`. `i = 5`: `25 <= 29`, `29 % 5 = 4`.
- `i = 6`: `6 * 6 = 36 > 29`. Loop ruk jaata hai. Hum true lautate hain, to `YES` print hota hai.

> **Note:** Hum `i * i <= n` likhte hain, `i <= sqrt(n)` nahi. `sqrt` decimals me kaam karta hai, aur bade numbers par uski rounding ek se chook sakti hai. `i * i <= n` sirf poore numbers use karta hai, isliye hamesha sahi hai.

Ek galat raasta jo dekhna chahiye: bahut log `i * i < n` likhte hain. Ise 49 par aazmao. Loop `i = 2` se `6` tak chalta hai, kyunki `i = 7` par `49 < 49` false hai. To 7 kabhi try nahi hota, aur 49 ko prime bol diya jaata hai. **Seekh: jab loop kisi seema par rukta hai, to wo number jaancho jo theek seema par baitha hai.** Yahan wo prime ka square hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `isPrime` loop se pehle `n = 1` sambhalta hai? Haan: `n < 2` false lautata hai.
- Kya condition `i * i <= n` hai, `<=` ke saath? Haan.
- Kya C++ aur Java me `i` ek `long long` / `long` hai? Haan, taaki `i * i` overflow na ho.
- Kya har raaste par value lautti hai? Haan: loop ke andar bhi, aur uske baad bhi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har check kahan rukta hai, aur kya print hota hai.

[[visual:prime-locker-dry-run]]

### Time complexity kya hai?

Ek number ke liye loop zyada se zyada lagbhag √n baar chalta hai, to ye `O(√n)` hai. `t` numbers ke liye Time complexity `O(t · √n)` hai: lagbhag 50 · 31,623, jo 2 million steps se kam hai.

### Space complexity kya hai?

`O(1)` extra. Hum sirf `n`, `i` aur output ka text rakhte hain.

### Dilchasp observations

- Dheeme inputs **bade primes** hain, bade numbers nahi. 10^9 khud `i = 2` par pakda jaata hai.
- Sabse bure composite numbers primes ke squares aur do paas-paas ke primes ke gunaa hain, jaise 999634589 = 31607 · 31627. Divisor milne se pehle loop ko lagbhag poora chalna padta hai.
- Jode wala idea ek auzaar hai jo dobara kaam aayega: divisors ki list banana aur ginna isi loop se hota hai.

### Aam galtiyan

- 1 ko prime kehna. `n < 2` check ke bina, 1 ke liye loop chalta hi nahi aur function true lautata hai.
- `n − 1` tak loop chalana. Jawab sahi hai par bade primes ke liye bahut dheema.
- `i * i < n` likhna. Har prime ka square, jaise 4, 9, 25 ya 49, prime bol diya jaata hai.
- `int i` lena jab `n` lagbhag 2 · 10^9 se bada ho sakta ho. Tab `i * i` overflow hota hai. Yahan `n` zyada se zyada 10^9 hai, par `long long` surakshit aadat hai.

### Edge cases jo hamare tests jaanchte hain

`n = 1` akela aur kai baar, `n = 2` aur `3`, even numbers, 999002449 = 31607² tak ke primes ke squares, do paas-paas ke primes ke gunaa, 561 jaise Carmichael numbers, 10^9 se neeche ke sabse bade primes, aur ek test me 50 bade primes.

### Interview follow-ups

- "Kya aadha kaam bacha sakte ho?" 2 ek baar check karo, phir sirf odd `i` try karo.
- "Agar 10^6 tak ke saare primes chahiye to?" Har number ko alag check karna dheema hai; sieve ye bahut tez karta hai. Wo aage milega.

**Reflection naye idea ko purane se jodta hai: prime check ek divisor ki khoj hai jo jaldi ruk jaati hai, aur jode wala idea batata hai ki kahan rukna hai.**
