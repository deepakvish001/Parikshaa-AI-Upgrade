## Samasya

**`n` laddoos ka order aise boxes me jaana hai jinme sab me barabar laddoo hon, aur kuch na bache. Har order ke liye print karo ki kitne box sizes chalte hain. Size tab chalta hai jab wo `n` ko divide kare, isliye hum function `countDivisors(n)` se `n` ke divisors ginte hain.**

```text
Input          Output
3              9
36             2
7              1
1
```

36 laddoo 1, 2, 3, 4, 6, 9, 12, 18 ya 36 ke boxes me aa jaate hain: nau sizes. 7 laddoo sirf 1 ya 7 ke box me aate hain. Akela laddoo sirf 1 ke box me aata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ek sawaal, "`n` kitna bada ho sakta hai?", poora algorithm tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **orders** milte hain, har line me ek number `n`.
- Box size `s` tab chalta hai jab **`n % s == 0`** ho. To kahani asal me **divisors** ki hai.
- Hum print karte hain ki **kitne** sizes chalte hain, khud sizes nahi.
- Samasya **ek function** maangti hai: `countDivisors(n)`.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int countDivisors(long long n) {
    // return how many numbers from 1 to n divide n
}
```

Jawab chhota number hai (zyada se zyada kuch hazaar), isliye ginti ke liye `int` kaafi hai. Par khud `n` ke liye `long long` chahiye.

### n ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**. Tab sirf size 1 hai, aur jawab 1 hai.
- Kya `n` prime ho sakta hai? **Haan**. Tab jawab 2 hai.
- Kya `n` perfect square ho sakta hai, jaise 36? **Haan**, aur isi case par nazar rakhni hai.
- `n` kitna bada ho sakta hai? **10^10 tak.** Ye `int` me nahi aata, isliye `n` aur loop variable `long long` (C++) ya `long` (Java) hain.

> **Note:** "10^10 tak" is samasya ki sabse zaroori line hai. Jo loop `n` baar chale, wo ek order par 10^10 steps lega, jo bahut zyada slow hai.

### Output ke baare me sawaal

- Har order ke liye ek line, input ke kram me.
- Jawab hamesha kam se kam 1 hai, kyunki size 1 hamesha chalta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
12   ->  6     (1, 2, 3, 4, 6, 12)
```

**Kyun ye example?** Ye ek seedha number hai jo square nahi hai. Iske divisors haath se likhna aasan hai, isliye kisi bhi idea ko is par jaanch sakte hain.

```text
36   ->  9     (1, 2, 3, 4, 6, 9, 12, 18, 36)
```

**Kyun ye example?** 36 ek perfect square hai. Yahi example sabse aam bug ko pakadta hai, isliye haath se chalane ke liye hum ise lenge.

```text
7    ->  2     (1, 7)
```

**Kyun ye example?** Prime ke sirf do divisors hote hain. Ye slow case bhi dikhata hai: `n` tak ka loop 2 se `n - 1` ke beech kuch nahi paata.

Kuch observations:

- 1 aur `n` hamesha `n` ko divide karte hain.
- Agar `i`, `n` ko divide karta hai, to `n / i` bhi `n` ko divide karta hai. Divisors **pairs** me aate hain.
- Har pair me ek number √n se bada nahi hota. Agar dono √n se bade hote, to unka gunanphal `n` se bada ho jaata.

### Brute force

Sabse seedha idea: 1 se `n` tak har size try karo.

```python
def count_divisors(n):
    count = 0
    for size in range(1, n + 1):
        if n % size == 0:
            count += 1
    return count
```

Ye sahi hai. Par `n = 10^10` ke liye ek order par 10^10 steps, aur 10 orders par 10^11 steps. C++ bhi ek second me lagbhag 10^8 se 10^9 simple steps hi karta hai. Bahut slow.

### Optimal

Lesson wala key insight yahan kaam aata hai: **`i` ko sirf tab tak chalao jab tak `i * i <= n`, aur har `i` jo `n` ko divide kare, do divisors deta hai: `i` aur `n / i`.**

36 ke pairs (1, 36), (2, 18), (3, 12), (4, 9) aur (6, 6) hain. Chaar pairs se 8 sizes milte hain. Aakhri pair jaal hai: 6 aur 6 ek hi box size hain. **Jab `i == n / i` ho, to ek hi baar gino.**

```python
def count_divisors(n):
    count = 0
    i = 1
    while i * i <= n:
        if n % i == 0:
            partner = n // i
            if i == partner:
                count += 1
            else:
                count += 2
        i += 1
    return count
```

Chalo 36 par haath se chalate hain, `i = 1` se shuru karke:

- `i = 1`: 36 % 1 = 0, partner 36, alag hai, to `count = 2`.
- `i = 2`: partner 18, `count = 4`.
- `i = 3`: partner 12, `count = 6`.
- `i = 4`: partner 9, `count = 8`.
- `i = 5`: 36 % 5 = 1, kuch nahi.
- `i = 6`: partner 6, wahi number, to `count = 9`.
- `i = 7`: 7 × 7 = 49 > 36, to loop ruk jaata hai. Jawab 9 hai.

> **Note:** Hum `i * i <= n` likhte hain, `i <= sqrt(n)` nahi. `sqrt` decimals me kaam karta hai aur bade `n` par ek se chook sakta hai. Poore numbers hamesha exact hote hain.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar har divide karne wale `i` par bina kisi check ke 2 jod dete hain. 12 par 6 aur 7 par 2 aata hai, to sahi lagta hai. Phir 36 par 10 aata hai. **Seekh: jab pairs me gino, to poochho ki pair ke dono hisse ek hi number hon to kya hoga.**

`n = 10^10` ke liye √n 10^5 hai. To loop har order par 10^10 ki jagah lagbhag 10^5 baar chalta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `n` aur `i` 64-bit hain? Haan: C++ me `long long`, Java me `long`. `i * i` overflow nahi hona chahiye.
- Kya loop `i * i == n` ko shaamil karta hai? Haan, condition `<=` hai, to 36 ke liye 6 bhi check hota hai.
- Kya `n = 1` chalta hai? `i = 1`, partner 1, wahi, to jawab 1.
- Kya function har raaste par count lautata hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har mila hua pair, ek baar gina gaya root, aur har print hua jawab.

[[visual:divisor-count-dry-run]]

### Time complexity kya hai?

Loop har order par lagbhag √n baar chalta hai, to Time complexity har order par `O(√n)` aur kul `O(t·√n)` hai. 10^10 wale 10 orders ke liye ye lagbhag 10^6 steps hain.

### Space complexity kya hai?

`O(1)` extra. Hum sirf `i`, `partner` aur `count` rakhte hain.

### Dilchasp observations

- Yahi pair wala idea `isPrime` deta hai: number prime hai jab loop ko sirf pair (1, n) mile.
- Jawab theek tab odd hota hai jab `n` perfect square ho, kyunki sirf root ka koi alag partner nahi hota.
- `count += 2` ki jagah `i + partner` jodo, to ye divisors ka sum ban jaata hai. Wahi chapter ka agla problem hai.

### Aam galtiyan

- Perfect square par square root ko do baar ginna.
- `n` tak loop chalana. Chhote tests pass hote hain aur bade tests par time khatam ho jaata hai.
- `n` ya `i` ke liye `int` lena. `n` 10^10 ho sakta hai, jo `int` me nahi aata.
- `i * i <= n` ki jagah decimals wala `i <= sqrt(n)` likhna.

### Edge cases jo hamare tests jaanchte hain

`n = 1`, chhote aur bade primes, primes ke squares (theek 3 divisors), 2 ki powers, 10^10 ke paas perfect squares, sabse bada `n`, aur 6983776800, jiske 2304 divisors hain, 10^10 tak kisi bhi `n` me sabse zyada.

### Interview follow-ups

- "Divisors badhte kram me print karo." Loop me har `i` print karo, har partner ko rakh lo, aur loop ke baad partners ulte kram me print karo.
- "Kin numbers ke theek 3 divisors hote hain?" Sirf primes ke squares. Pair wale idea se socho kyun.

**Reflection naye idea ko purane se jodta hai: jis pair trick ne `isPrime` ko tez banaya, wahi ginti ko bhi tez banati hai, bas square root ke liye ek extra check chahiye.**
