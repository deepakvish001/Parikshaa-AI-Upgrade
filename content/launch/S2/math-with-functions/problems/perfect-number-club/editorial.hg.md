## Samasya

**`n` ke proper divisors (khud `n` ko chhodkar har divisor) jodo. Agar sum `n` ke barabar ho to `PERFECT`, bada ho to `ABUNDANT`, aur chhota ho to `DEFICIENT` print karo. 10^10 tak ke `n` ke liye do functions, `properDivisorSum(n)` aur `classify(n)`, use karo.**

```text
Input          Output
4              PERFECT
6              ABUNDANT
12             DEFICIENT
16             DEFICIENT
1
```

6 = 1 + 2 + 3, isliye 6 perfect hai. 12 ke liye 1 + 2 + 3 + 4 + 6 = 16, jo 12 se zyada hai. 16 ke liye 1 + 2 + 4 + 8 = 15, ek kam. Aur 1 ka koi proper divisor nahi, isliye uska sum 0 hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Proper divisor" aasan lagta hai, par poochho: kya 1 shaamil hai? Kya `n` shaamil hai? Dono jawab sum badal dete hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` numbers milte hain, har line me ek.
- `n` ke **proper divisors** uske saare divisors hain **khud `n` ko chhodkar**. 1 shaamil hai (`n > 1` ke liye).
- Hum **sum** ko `n` se compare karte hain aur capitals me **teen me se ek shabd** print karte hain.
- Samasya **do functions** maangti hai: `properDivisorSum(n)` maths karta hai, aur `classify(n)` sirf compare karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long properDivisorSum(long long n) {
    // sum of the divisors of n that are smaller than n
}

string classify(long long n) {
    // compare properDivisorSum(n) with n
}
```

Jab `properDivisorSum` chal jaaye, to `classify` teen lines ka hai. Saari saavdhani sum me lagti hai.

### n ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**. Iska koi proper divisor nahi, to sum 0 aur jawab `DEFICIENT` hai.
- Kya `n` prime ho sakta hai? **Haan**. Iska akela proper divisor 1 hai, to ye hamesha `DEFICIENT` hai.
- Kya `n` perfect square ho sakta hai? **Haan**, aur tab root ek hi baar judna chahiye.
- `n` kitna bada ho sakta hai? **10^10 tak.** `n` aur sum ko `long long` (C++) ya `long` (Java) chahiye. Sum khud `n` se bada ho sakta hai.

> **Note:** Perfect numbers kam milte hain. 10^10 tak sirf chhe hain: 6, 28, 496, 8128, 33550336 aur 8589869056. Hamare tests me ye sab hain.

### Output ke baare me sawaal

- Har line me ek shabd: `PERFECT`, `ABUNDANT` ya `DEFICIENT`.
- Har `n` ko theek ek shabd milta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
6    ->  1 + 2 + 3 = 6           PERFECT
```

**Kyun ye example?** Ye sabse chhota perfect number hai, aur iska har divisor aasani se dikhta hai.

```text
16   ->  1 + 2 + 4 + 8 = 15      DEFICIENT
```

**Kyun ye example?** 16 ek perfect square hai. Agar iska root 4 do baar jodein, to sum 19 ho jaata hai aur jawab palat kar `ABUNDANT` ho jaata hai. Haath se chalane ke liye hum ise lenge.

```text
1    ->  (nothing) = 0           DEFICIENT
```

**Kyun ye example?** Ye akela number hai jahan "sum 1 se shuru karo" galat hai.

Kuch observations:

- Ye lesson wala divisor pair loop hai, bas ginne ki jagah hum **jodte** hain.
- 1 har `n > 1` ka proper divisor hai, aur `n` kabhi nahi. To pair (1, `n`) se sirf 1 milta hai.
- Isiliye loop `i = 2` se shuru ho sakta hai, jab sum pehle se 1 ho.

### Brute force

Sabse seedha idea: 1 se `n − 1` tak har `d` try karo.

```python
def proper_divisor_sum(n):
    s = 0
    for d in range(1, n):
        if n % d == 0:
            s += d
    return s
```

Ye sahi hai, aur `n = 1` ko bhi sambhal leta hai (loop khaali hai). Par `n = 10^10` ke liye ek number par 10^10 steps lagte hain. Bahut slow.

### Optimal

Lesson wala key insight yahan kaam aata hai: **divisors pairs `(i, n / i)` me aate hain, aur har pair me ek √n se bada nahi hota.** To `i` ko 2 se tab tak chalao jab tak `i * i <= n`, aur har pair ke dono hisse jodo. Pair (1, `n`) ko sum 1 se shuru karke sambhaal lete hain.

```python
def proper_divisor_sum(n):
    if n == 1:
        return 0
    total = 1
    i = 2
    while i * i <= n:
        if n % i == 0:
            partner = n // i
            if i == partner:
                total += i
            else:
                total += i + partner
        i += 1
    return total
```

Chalo 16 par haath se chalate hain, `i = 2` se shuru karke:

- `n` 1 nahi hai, to `total = 1`.
- `i = 2`: 16 % 2 = 0, partner 8, to `total = 1 + 2 + 8 = 11`.
- `i = 3`: 16 % 3 = 1, kuch nahi.
- `i = 4`: partner 4, wahi number, to `total = 11 + 4 = 15`.
- `i = 5`: 5 × 5 = 25 > 16, to loop ruk jaata hai. Sum 15 hai, aur 15 < 16, to `DEFICIENT`.

> **Note:** Hamare code me naam `total` hai kyunki Python me `sum` ek built-in function hai. C++ aur Java me ise `sum` bhi keh sakte ho, par har bhasha me ek naam se code compare karna aasan hota hai.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar divisor-count wala loop copy karke `i = 1` se shuru karte hain. Tab pehla pair (1, `n`) hai, aur ye khud `n` jod deta hai. 6 ke liye sum 12 ho jaata hai, to 6 `ABUNDANT` dikhta hai; asal me har `n > 1` `ABUNDANT` dikhta hai. **Seekh: jab koi loop dobara use karo, to dekho uska pehla step kya karta hai. Yahan pehle pair me wahi divisor hai jise chhodna hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `n = 1` loop se pehle sambhla? Haan, ye 0 lautata hai.
- Kya sum 1 se aur loop 2 se shuru hota hai? Haan, to `n` kabhi nahi judta.
- Kya root ek baar judta hai? Haan, `if i == partner` wali shaakha.
- Kya `n`, `i` aur `total` 64-bit hain? Haan. 10^10 ka sum 14987792457 hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har juda hua pair, ek baar juda root, aur har print hua shabd.

[[visual:perfect-number-dry-run]]

### Time complexity kya hai?

Loop lagbhag √n baar chalta hai, to Time complexity har number par `O(√n)` aur kul `O(t·√n)` hai. 10^10 ke paas 10 numbers ke liye ye lagbhag 10^6 steps hain.

### Space complexity kya hai?

`O(1)` extra. Hum sirf `i`, `partner` aur `total` rakhte hain.

### Dilchasp observations

- Har prime `DEFICIENT` hai aur uska sum theek 1 hai.
- 2 ki har power `DEFICIENT` hai aur uska sum `n − 1` hai (16 se 15). Jab wo square bhi ho (4 ki power), to root do baar jodne se jawab palat jaata hai.
- Zyaadatar abundant numbers even hain. Sabse chhota odd wala 945 hai.

### Aam galtiyan

- Loop 1 se shuru karke khud `n` jod dena.
- `n = 1` bhoolna. Sum 1 se shuru karne par 1 `PERFECT` dikhta hai.
- Perfect squares par square root do baar jodna.
- Sum ke liye `int` lena. 10^10 ke paas ke `n` ka sum 10^10 se upar ja sakta hai.

### Edge cases jo hamare tests jaanchte hain

`n = 1`, primes, 4294967296 tak 4 ki powers, 10^10 tak ke saare chhe perfect numbers, chhote aur odd abundant numbers, sabse bada `n`, aur bahut saare divisors wale numbers.

### Interview follow-ups

- "10^4 tak ke saare perfect numbers dhoondho." Har `n` ke liye `classify` bulao: lagbhag 10^4 × 100 steps.
- "Do numbers amicable hain jab har ek ka proper divisor sum doosra ho (220 aur 284). Ek pair check karo." `properDivisorSum` do baar bulao.

**Reflection naye idea ko purane se jodta hai: divisors ginna, unhe jodna aur prime check karna, sab ek hi pair loop hain. Sirf `if` ke andar ki line badalti hai.**
