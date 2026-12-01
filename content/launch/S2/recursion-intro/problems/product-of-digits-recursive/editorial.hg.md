## Samasya

**Har ticket number `n` ke liye uske digits ka product print karo, recursive function `digitProduct(n)` se.**

```text
Input    Output
3        24
2341     7
7        0
105
```

`2 · 3 · 4 · 1 = 24`. 7 jaisa ek-digit ticket apna digit paata hai. 105 ke digits me ek 0 hai, to uska product 0 hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Ek-digit number ka product kya hai?" aur "product kitna bada ho sakta hai?" base case aur type tay karte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **numbers** milte hain, har line me ek.
- Har ek ke liye hum **ek number** print karte hain: uske saare digits ka guna.
- **0 digit** product ko 0 bana deta hai. **Ek-digit** number khud apna product hai.
- Hume **recursion** use karna hai: aakhri digit alag karo, aur baaki ek chhoti call ko do.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long digitProduct(long long n) {
    // base case: a one-digit number
    // recursive case: last digit times the product of the rest
}
```

Ye lesson wala digit-sum idea hai, `+` ki jagah `·` ke saath. Par base case par naye sire se sochna hoga, kyunki guna karna jodna nahi hai.

### Input ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Nahi**, `n ≥ 1`.
- `n` kitna bada ho sakta hai? **10^18**, to 64 bits chahiye.
- Recursion kitni gehri hai? Har digit ki ek call, **zyada se zyada 19**.

### Output ke baare me sawaal

- Product kitna bada ho sakta hai? Sabse bada atharah nau ka hai: **`9^18 = 150094635296999121`**. Ye `2^31 - 1` se bahut upar hai, to product ko bhi `long long` / `long` / `BigInt` chahiye.
- Kya jawab 0 ho sakta hai? **Haan**, jab bhi koi digit 0 ho.

> **Note:** 18 digits ka sum zyada se zyada 162 hai, par 18 digits ka product 10^17 se upar ja sakta hai. Jab `+` se `·` par jaao, to hamesha jaancho ki jawab kitni tezi se badhta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
7     ->  7
```

**Kyun ye example?** Ye base case hai. Ek digit ka product wahi digit hai, na 1 na 0.

```text
2341  ->  24
```

**Kyun ye example?** Iska pehla digit 2 hai, 1 nahi. Agar koi hal pehla digit gira de, to wo 12 print karega, aur galti dikh jaayegi.

```text
105   ->  0
```

**Kyun ye example?** Iske beech me 0 hai. Jis product me 0 digit ho wo 0 hai.

Haath se chalane ke liye hum 2341 lenge.

Kuch observations:

- `n % 10` aakhri digit hai, aur `n / 10` uske bina wala number.
- Saare digits ka product = (aakhri digit) · (baaki digits ka product).
- Jab `n` ek akela digit ho, to "baaki digits" nahi hote, aur jawab khud `n` hai.

### Brute force

Sabse jaldi tareeka number ke characters par chalna hai:

```python
p = 1
for ch in str(n):
    p *= int(ch)
```

Ye sahi hai. Par ye text par kaam karta hai aur digit wali chaalein chhupa deta hai. Hume recursive roop chahiye, jo pichli samasyaon ki tarah `% 10` aur `/ 10` use kare.

### Optimal

Chalo **leap of faith** lagate hain. Maan lo `digitProduct(n / 10)` pehle se aakhri ke alawa saare digits ka product lautata hai. To hum aakhri digit se guna karte hain:

```python
def digit_product(n):
    if n < 10:
        return n
    rest = digit_product(n // 10)
    return (n % 10) * rest
```

**Base case** `n < 10` hai, aur ye `n` lautata hai: ek digit, ek factor. **Recursive case** `n / 10` wali call par bharosa karta hai, jisme ek digit kam hai, aur `n % 10` se guna karta hai.

Chalo 2341 par haath se chalate hain, pehli call se shuru karke:

```text
digitProduct(2341) waits for digitProduct(234)    returns 1 · 24 = 24
  digitProduct(234) waits for digitProduct(23)    returns 4 · 6 = 24
    digitProduct(23) waits for digitProduct(2)    returns 3 · 2 = 6
      digitProduct(2): one digit, base case       returns 2
```

- `digitProduct(2)` base case hai aur 2 lautata hai.
- `digitProduct(23)` ko `rest = 2` milta hai aur wo `3 · 2 = 6` lautata hai.
- `digitProduct(234)` ko `rest = 6` milta hai aur wo `4 · 6 = 24` lautata hai.
- `digitProduct(2341)` ko `rest = 24` milta hai aur wo `1 · 24 = 24` lautata hai. Hum 24 print karte hain.

> **Note:** Guna wapas upar aate waqt hota hai, `n` ke pehle digit se aakhri tak. Har frame apna `n` rakhta hai, isliye neeche wali call lautne par bhi use apna aakhri digit yaad hai.

Ek galat raasta jo dekhna chahiye: digit sum ka base case copy karna, `if n == 0: return 0`. Sum ke liye ye sahi hai, kyunki 0 jodne se kuch nahi badalta. Product ke liye aakhri call hamesha 0 lautati hai, aur **har** jawab 0 ban jaata hai. Doosra galat raasta `if n < 10: return 1` hai, "khaali product 1 hai", jo bhool jaata hai ki ek-digit `n` asli digit hai: 2341 12 deta hai. **Seekh: base case ko sabse chhote asli input ka jawab lautana chahiye, yahan khud wo digit.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case `n` lautata hai? Haan.
- Kya har call `n` ko ek digit chhota karti hai? Haan, `n / 10`.
- Kya product 64-bit hai? Haan, `long long` / `long`, aur JavaScript me `BigInt`.
- Kya 0 digit 0 deta hai? Haan, `0 · rest = 0`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam base case aur type me tha.

## Jaancho aur seekho

Chalo pehle sample par code chalte dekhte hain: 2341 se 2 tak neeche aur wapas upar, phir 7, phir 105.

[[visual:product-of-digits-recursive-dry-run]]

### Time complexity kya hai?

Har digit ki ek call, to `d` digits ke liye `O(d)`, zyada se zyada 19. Saare numbers ke liye time complexity `O(t · d)` hai.

### Space complexity kya hai?

Stack par zyada se zyada 19 frames, to `O(d)`.

### Dilchasp observations

- Yahi dhaancha digit sum, digit count aur digit product deta hai. Sirf base case aur jodne wala kadam badalta hai: `+ n % 10`, `+ 1`, `· n % 10`.
- Product ke liye "kuch mat karo" wali value 1 hai, par yahan base case ek-digit number hai, isliye wo `n` lautata hai, 1 nahi.
- Ek baar koi digit 0 ho, jawab 0 hai. Tez version jaldi ruk sakta hai, par seedhi recursion pehle se sirf 19 calls hai.

### Aam galtiyan

- Base case `n == 0` jo 0 lautaye: har jawab 0.
- Base case `n < 10` jo 1 lautaye: pehla digit kho jaata hai.
- `int` product: das ya zyada bade digits wale numbers par wrap hota hai.
- `n` ko 32-bit `int` me padhna.

### Edge cases jo hamare tests jaanchte hain

Sirf ones wale numbers, beech me aur aakhir me zero, pehla digit 1 aur 1 nahi, das-digit numbers jinka product `2^31` se upar hai, atharah nau (sabse bada jawab), aur 10^18.

### Interview follow-ups

- "Digits ka guna tab tak karte raho jab tak ek digit na bache. Kitne round?" `digitProduct` ko uske apne jawab par phir bulao, aur gino.
- "Sum aur product saath me lautao." Har call se dono lautao, ya do functions use karo.

**Reflection naye idea ko purane se jodta hai: digit sum aur digit product ek hi recursion hain, aur bas ek dhyaan wala chunaav hai ki base case kya lautaye.**
