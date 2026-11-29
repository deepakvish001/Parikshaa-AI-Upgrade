## Samasya

**Har `n` ke liye uske saare divisors badhte kram me ek line me print karo. `printDivisors(n)` do loops se aur bina array ke likho: ek loop upar jaata hai aur chhote divisors print karta hai, doosra wapas neeche aata hai aur unke bade partners print karta hai, square root ko chhod kar.**

```text
Input          Output
2              1 2 4 8 16
16             1 2 3 6
6
```

16 ke divisors 1, 2, 4, 8 aur 16 hain. Number 4 square root hai, aur wo sirf ek baar print hota hai. 6 ke divisors 1, 2, 3 aur 6 hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jawab se data type, loop ki seemaayein aur edge cases tay hote hain, aur poochhne se dikhta hai ki tum sirf happy path nahi, poore input ke baare me sochte ho.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` numbers milte hain, har ek apni line me.
- Har ek ke liye hum **har divisor** print karte hain, 1 se lekar `n` tak.
- Kram **badhta hua** hona chahiye. Yahi asli mushkil hai.
- Divisors ko array me **store** nahi karna. Jaise hi koi mile, use print karo.
- Jo divisor square root hai, wo **ek baar** aana chahiye.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void printDivisors(long long n) {
    // loop 1: i goes up while i * i <= n, print the small divisors
    // loop 2: i comes back down, print the partners n / i
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki function ek poori line print karta hai, aur ek tay kram me do loops hain.

### `n` ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**. Tab sirf ek divisor hai, 1.
- `n` kitna bada ho sakta hai? **10^10 tak.** Ye `int` me nahi aata, aur `i * i` bhi 10^10 tak pahunch sakta hai, isliye `n`, `i` aur `i * i` sab `long long` (C++) ya `long` (Java) hain.
- Kya `n` perfect square ho sakta hai? **Haan**, jaise 16 ya 10^10. Tab ek divisor apna hi partner hota hai.
- Kya `n` prime ho sakta hai? **Haan**. Tab line `1 n` hai.

> **Note:** 36 jaise square ke liye lesson pehle hi bata chuka hai: jodiyan (1, 36), (2, 18), (3, 12), (4, 9) aur (6, 6) hain, to 9 divisors hain, 10 nahi. Ye jodi (6, 6) yaad rakho: isi samasya ka jaal yahi hai.

### Output ke baare me sawaal

- Har `n` ke liye ek line, numbers ke beech ek-ek space.
- Pehla number hamesha 1 hai aur aakhri hamesha `n`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
6   ->  1 2 3 6
```

**Kyun ye example?** Ye do asli jodiyon wala sabse aasan case hai: (1, 6) aur (2, 3). Koi square root nahi.

```text
16  ->  1 2 4 8 16
```

**Kyun ye example?** 16 perfect square hai. Jodi (4, 4) ek divisor deti hai, do nahi, to ye example do baar chhape gaye 4 ko pakad leta hai.

```text
1   ->  1
```

**Kyun ye example?** Sabse chhota input. Jodi (1, 1) hai, to yahan bhi square root ka niyam kaam aata hai.

```text
36  ->  1 2 3 4 6 9 12 18 36
```

**Kyun ye example?** Isme paanch jodiyan hain, ek square root (6), aur itne bade partners ki unka kram dikh sake. Haath se chalane ke liye yahi lenge.

Kuch observations:

- **Chhote** divisors (`i * i <= n`) badhte kram me aate hain agar `i` upar jaaye.
- Har chhote divisor `i` ka ek **bada** partner `n / i` hai. Jab `i` **bada** hota hai, `n / i` **chhota** hota hai.
- To agar chhote divisors par **ulta** chalein, to unke partners **badhte** kram me aate hain. Aur har bada partner har chhote divisor se bada hai, to bade wale chhoton ke baad aate hain.

### Brute force

1 se `n` tak har `d` aazmao, aur jab `d` `n` ko divide kare to use print karo. Kram apne aap sahi hai.

```python
for d in range(1, n + 1):
    if n % d == 0:
        print(d)
```

Sahi hai, par `n = 10^10` ke liye ek number par 10^10 steps. Bahut dheema.

Lesson se ek behtar idea: sirf `i * i <= n` tak chalo aur `i` aur `n / i` ek saath print karo. Ye tez hai, par 36 ke liye `1 36 2 18 3 12 4 9 6` print karta hai. Har divisor hai, par **kram galat hai**. Ise theek karne ke liye unhe store karke sort karna padega, aur hume array nahi chahiye.

### Optimal

Yahan key insight hai: **unhi `i` values par do baar chalo: pehle upar jaate hue, phir wapas neeche aate hue.**

```python
i = 1
while i * i <= n:
    if n % i == 0:
        print(i)
    i += 1
i -= 1
while i >= 1:
    if n % i == 0 and i * i != n:
        print(n // i)
    i -= 1
```

Dono loops ke beech `i -= 1` kyun? Loop 1 pehle us `i` par rukta hai jahan `i * i > n`. Ek kadam peeche aakhri wo `i` milta hai jahan `i * i <= n`, to loop 2 sabse bade chhote divisor ki jagah se shuru hota hai.

Chalo `36` par haath se chalate hain, `i = 1` se shuru karke:

- Loop 1: `i = 1` divide karta hai, `1` print. `i = 2`, `2` print. `i = 3`, `3` print. `i = 4`, `4` print. `i = 5`: `36 % 5 = 1`, chhodo. `i = 6`: `6 * 6 = 36 <= 36`, divide karta hai, `6` print. `i = 7`: `49 > 36`, ruko.
- Ek kadam peeche: `i = 6`.
- Loop 2: `i = 6` divide karta hai, par `6 * 6 = 36`, to ye square root hai: chhodo. `i = 5`: nahi. `i = 4`: `36 / 4 = 9` print. `i = 3`: `12` print. `i = 2`: `18` print. `i = 1`: `36` print.

Line hai `1 2 3 4 6 9 12 18 36`: nau divisors, kram me, aur 6 sirf ek baar.

> **Note:** Loop ki seema `i * i <= n` hai, `i <= sqrt(n)` nahi. `sqrt` decimals me kaam karta hai aur bade `n` par ek se chook sakta hai. `i * i <= n` sirf poore numbers use karta hai. 10^10 ke paas wale `n` ke liye `i * i` bhi 10^10 ke paas hai, isliye `i` 64-bit hona chahiye.

Ek galat raasta jo dekhna chahiye: loop 2 ke pehle version me aksar sirf `if n % i == 0` hota hai. 16 ke liye ye `1 2 4 4 8 16` print karta hai: loop 1 ne 4 print kiya, aur loop 2 ne `16 / 4 = 4` phir se. **Seekh: jab jodiyan print karo, to hamesha poochho ki jab jodi ke dono hisse ek hi cheez hon tab kya hoga.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `n` aur `i` 64-bit hain? Haan.
- Kya dono loops ke beech `i` ko ek kadam peeche karte hain? Haan.
- Kya loop 2 `i * i == n` ko chhodta hai? Haan.
- Spaces: 1 hamesha pehle aata hai, to har doosre number se pehle ek space print karte hain. Shuru ya aakhir me koi space nahi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: chhote divisors upar jaate hue, phir partners wapas neeche aate hue.

[[visual:divisors-dry-run]]

### Time complexity kya hai?

Har loop lagbhag √n baar chalta hai, to ek number lagbhag 2√n steps leta hai: `O(√n)`. `n = 10^10` ke liye ye lagbhag 2·10^5 steps hai, aur 5 numbers tak ke saath time complexity `O(t·√n)` hai, kul lagbhag 10^6 steps.

### Space complexity kya hai?

`O(1)` extra. Hum sirf `n` aur `i` rakhte hain; har divisor print hota hai aur bhula diya jaata hai.

### Dilchasp observations

- Wahi `i` values jawab ke dono hisse deti hain: upar jaane par chhota hissa, neeche aane par bada hissa.
- Kisi number ke divisors ki ginti odd theek tab hoti hai jab wo perfect square ho: square root ka alag partner nahi hota.
- Bahut divisors wala number bhi, jaise 6983776800 jiske 2304 divisors hain, sirf lagbhag 2·10^5 loop steps leta hai.

### Aam galtiyan

- Square root ko do baar print karna.
- Har jodi ko ek saath print karna, jisse kram galat ho jaata hai.
- Loop 2 ko phir se upar chalana, jisse bade partners sabse bade se pehle aate hain.
- Ek kadam peeche jaana bhoolna, ya `i` ke liye `int` lena, jisse `i * i` overflow hota hai.

### Edge cases jo hamare tests jaanchte hain

`n = 1`, `n = 2`, primes, 49 jaise primes ke squares, 36 aur 10^10 jaise perfect squares, 2 ki powers, saikdon divisors wale numbers, aur 10^10 ke paas wale paanch numbers.

### Interview follow-ups

- "Sirf divisors gin'ne hain?" Ek loop kaafi hai: har jodi ke liye 2 jodo, square root ke liye 1. Yahi lesson ka `countDivisors` hai.
- "Sabse bade se pehle print karne hain?" Dono loops ki jagah badlo: upar jaate hue `n / i` print karo, phir neeche aate hue `i`.

**Reflection naye idea ko purane se jodta hai: `isPrime` aur `countDivisors` wali pair walk, pehle aage aur phir peeche chalakar, bina kisi array ke har divisor kram me deti hai.**
