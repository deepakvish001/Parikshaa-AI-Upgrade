## Samasya

**Coach `n` players ke squad me se `r` players ki team chunta hai, aur kram zaroori nahi. Har sawaal ke liye function `nCr(n, r)` se C(n, r), yaani alag-alag teams ki ginti, print karo. `n` 60 tak jaata hai, isliye bade factorials use nahi kar sakte.**

```text
Input          Output
3              10
5 2            15
6 4            1
0 0
```

5 players se 10 alag pairs bante hain. 6 me se 4 chunna wahi hai jo 2 ko bahar chhodna, to jawab 15 hai. Jab chunne ko koi nahi aur team 0 ki ho, to theek 1 tareeka hai: kisi ko mat chuno.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Ginti wale problems me hamesha poochho ki jawab kitna bada ho sakta hai. Usse data type tay hota hai, aur yahan formula bhi.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **sawaal** milte hain, har ek me do numbers `n` aur `r`.
- Team ek **group hai, line nahi**. Arjun-Bela wahi team hai jo Bela-Arjun.
- Hum **har sawaal ke liye ek number print karte hain: C(n, r)**.
- Samasya **ek function** maangti hai: `nCr(n, r)`.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long nCr(int n, int r) {
    // return the number of ways to pick r things out of n
}
```

`n` aur `r` chhote hain, isliye `int` hain. Jawab bada hai, isliye `long long` hai.

### n aur r ke baare me sawaal

- Kya `r` 0 ho sakta hai? **Haan**. Kisi ko na chunna 1 tareeka hai, to C(n, 0) = 1.
- Kya `r` aur `n` barabar ho sakte hain? **Haan**. Sabko chunna bhi 1 tareeka hai.
- Kya `n` 0 ho sakta hai? **Haan**, aur tab `r` bhi 0 hai. C(0, 0) = 1.
- `n` kitna bada ho sakta hai? **60 tak.**

### Jawab ke baare me sawaal

- Ye kitna bada ho sakta hai? **C(60, 30) = 118264581564861424 tak**, lagbhag 1.18·10^17. Ye `int` se bahut upar hai, par lagbhag 9.2·10^18 ki 64-bit seema se neeche.
- Kya ye hamesha poora number hai? **Haan**. Ye teams ginta hai.

> **Note:** Jawab 64 bits me aa jaata hai, par factorials nahi aate. 20! = 2432902008176640000 abhi bhi aata hai, aur 21! nahi. To kitaab wala formula jawab se bahut pehle toot jaata hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
5 2    ->  10
```

**Kyun ye example?** Ye itna chhota hai ki haath se list ho jaaye: AB, AC, AD, AE, BC, BD, BE, CD, CE, DE. Das teams.

```text
6 4    ->  15
```

**Kyun ye example?** Yahan `r`, `n` ke aadhe se zyada hai. 4 ko khilane ke liye chunna wahi hai jo 2 ko bithane ke liye chunna, to C(6, 4) = C(6, 2). Haath se chalane ke liye hum ise lenge.

```text
60 30  ->  118264581564861424
```

**Kyun ye example?** Ye sabse bada jawab hai. Jo bhi idea chunein, use ye bina overflow ke jhelna hoga.

Kuch observations:

- C(n, r) = C(n, n − r). Team chunna wahi hai jo ye chunna ki bahar kaun rahega.
- C(n, 0) = C(n, n) = 1, aur C(n, 1) = n.
- n ≤ 60 ke liye jawab 64 bits me aata hai, par `n!` nahi.

### Brute force

Sabse seedha idea school wala formula hai: `n! / (r! × (n − r)!)`.

```python
def ncr(n, r):
    return factorial(n) // (factorial(r) * factorial(n - r))
```

Python me ye sahi hai, kyunki Python ke integers zaroorat jitne bade ho jaate hain. C++ aur Java me `n > 20` par ye galat hai: 60! me 82 digits hain, aur `long long` sirf 19 rakhta hai. Factorials overflow ho jaate hain aur division kachra deta hai, C(21, 1) = 21 jaise chhote jawab par bhi.

### Optimal

Lesson wala key insight yahan kaam aata hai: **jawab ko kadam-kadam banao, `c = c * (n − i) / (i + 1)`, `i` ko 0 se `r − 1` tak chalakar. Har step ke baad `c` theek C(n, i + 1) hai.**

Division exact kyun hai? Kyunki `c * (n − i) / (i + 1)` agla C value hai, aur C value hamesha poora number hota hai. To hum kuch nahi khote, bas shart ye hai ki **pehle multiply karo aur baad me divide**.

Hum `r = min(r, n − r)` bhi lete hain. Isse loop chhota hota hai aur beech ki values chhoti rehti hain.

```python
def ncr(n, r):
    if r > n - r:
        r = n - r
    c = 1
    for i in range(r):
        c = c * (n - i) // (i + 1)
    return c
```

Chalo 6 4 par haath se chalate hain, upar se shuru karke:

- `r = 4`, `6 − 4 = 2` se zyada hai, to `r = 2`.
- `c = 1`.
- `i = 0`: `c = 1 × 6 / 1 = 6`. Ye C(6, 1) hai.
- `i = 1`: `c = 6 × 5 / 2 = 30 / 2 = 15`. Ye C(6, 2) hai.
- Loop khatam, aur jawab 15 hai.

Kya beech ki value surakshit hai? Division se pehle `c * (n − i)` = C(n, i + 1) × (i + 1). `n = 60` ke liye aisi sabse badi value lagbhag 3.5·10^18 hai, jo abhi bhi 9.2·10^18 se neeche hai. To `long long` kaafi hai.

> **Note:** `0 0` ke liye loop zero baar chalta hai aur `c` 1 hi rehta hai. `c` ko 0 ki jagah 1 se shuru karne par khaali team apne aap sambhal jaati hai.

Ek galat raasta jo dekhna chahiye: numbers chhote rakhne ke liye log aksar pehle divide karte hain: `c = c / (i + 1) * (n − i)`. 5 2 par ye `c = 1 / 1 × 5 = 5` deta hai, phir `c = 5 / 2 × 4`. Par integer division me 5 / 2 = 2 hai, to `c = 8`, 10 nahi. **Seekh: integer division tabhi exact hai jab number sach me divide ho. Pehle multiply karo, taaki division hamesha exact rahe.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `c` 64-bit hai? Haan: C++ me `long long`, Java me `long`, JavaScript me `BigInt` (JavaScript ka Number sirf 2^53 tak exact hai, aur C(60, 30) usse bada hai).
- Kya hum divide se pehle multiply karte hain? Haan: `c * (n − i) / (i + 1)`.
- Kya `c` 1 se shuru hota hai? Haan, to C(n, 0) = 1.
- Kya `n − r` chhota ho to hum use lete hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har multiply-aur-divide step aur usse bana C value.

[[visual:ncr-dry-run]]

### Time complexity kya hai?

Loop `min(r, n − r)` baar chalta hai, zyada se zyada 30. To Time complexity har sawaal par `O(min(r, n − r))` aur kul `O(t·min(r, n − r))` hai, 10^4 sawaalon ke liye lagbhag 3·10^5 steps.

### Space complexity kya hai?

Logic ke liye `O(1)` extra, aur output text ke liye `O(t)`.

### Dilchasp observations

- Har beech wali value khud ek jawab hai: loop C(n, 1), C(n, 2), ..., C(n, r) se hokar guzarta hai.
- Symmetry C(n, r) = C(n, n − r) sirf speed ki trick nahi hai. `r = 50` aur `n = 60` par chhota loop numbers ko bhi chhota rakhta hai.
- Python ka brute force sirf isliye chalta hai kyunki Python integers kabhi overflow nahi hote. Wahi code C++ me fail hota hai.

### Aam galtiyan

- `long long` me factorials lena. 21! overflow hota hai.
- Multiply se pehle divide karna, jo value ka hissa phenk deta hai.
- `c` ko `int` me rakhna. C(34, 17) = 2333606220 pehle hi bahut bada hai.
- `c` ko 0 se shuru karna, jisse har jawab 0 ho jaata hai.

### Edge cases jo hamare tests jaanchte hain

`r = 0`, `r = n`, `n = 0`, `r = 1` aur `r = n − 1`, `n / 2` se bade `r`, 20 aur 21 ke aas-paas `n` jahan factorials aana band hote hain, `int` seema se thoda upar ke jawab, aur sabse bade jawab ke saath `n = 60`.

### Interview follow-ups

- "Agar `n` 10^6 tak ho aur C(n, r) mod 10^9 + 7 chahiye to?" Tab modular inverses chahiye, jo aage ka topic hai.
- "Captain aur team chunne ke kitne tareeke?" Pehle team chuno, phir usme se captain: C(n, r) × r.

**Reflection naye idea ko purane se jodta hai: `lcmOf` ki tarah, jahan chhota rehne ke liye pehle divide karte hain, yahan `*` aur `/` ka kram tay karta hai ki jawab sahi hai ya nahi. Niyam badalta hai, par sawaal wahi hai: kaunsa kram har beech wali value ko poora aur seema me rakhta hai?**
