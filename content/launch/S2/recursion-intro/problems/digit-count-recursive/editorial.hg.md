## Samasya

**0 se 10^18 tak ke har number `n` ke liye print karo ki usme kitne digits hain, recursive function `digitCount(n)` se. Number 0 me 1 digit hai.**

```text
Input    Output
3        4
2026     1
0        2
50
```

2026 me chaar digits hain, 50 me do, aur 0 ek digit, `0`, ki tarah likha jaata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "0 me kitne digits hain?" yahi sawaal yahan base case tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **numbers** milte hain, har line me ek.
- Har ek ke liye hum **ek ginti** print karte hain: number ko normal likhne par usme kitne digits hain.
- **0 me 1 digit hai.** Ye zaroori hai: jawab kabhi 0 nahi hota.
- Hume **recursion** use karna hai: `n` ki ginti ek chhote number ki ginti se aati hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
int digitCount(long long n) {
    // base case: a one-digit number
    // recursive case: cut off the last digit and count the rest
}
```

Input 64-bit number hai, par jawab chhota hai (zyada se zyada 19), to wo `int` ho sakta hai.

### Input ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Haan.** Jawab 1 hai.
- `n` kitna bada ho sakta hai? **10^18**, jisme 19 digits hain. Iske liye `long long` / `long` / `BigInt` chahiye.
- Kya number me aage zero ho sakte hain, jaise `007`? **Nahi.**
- Recursion kitni gehri hai? Har digit ki ek call, to **zyada se zyada 19**.

### Output ke baare me sawaal

- Har line me ek ginti.
- Har jawab 1 aur 19 ke beech hai.

> **Note:** Jawab ki range (1 se 19) likh lena ek jaldi wali jaanch hai. Agar tumhara code kabhi 0 ya 20 print kar sakta hai, to kuch galat hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
7    ->  1
```

**Kyun ye example?** Ye sabse aasan case hai: ek akela digit, jo base case hai.

```text
2026 ->  4
```

**Kyun ye example?** Iske beech me ek 0 hai. Hamare tareeke ko us 0 ko bhi digit ginna hai, aur jaldi nahi rukna.

```text
0    ->  1
```

**Kyun ye example?** Ye edge case hai. Agar base case "`n == 0` me koi digit nahi" hai, to ye 0 print karta hai.

Haath se chalane ke liye hum 2026 lenge.

Kuch observations:

- `n % 10` aakhri digit hai aur `n / 10` uske bina wala number. 2026 ke liye: aakhri digit 6, baaki 202.
- Agar `n` me kam se kam 2 digits hain, to `n / 10` me **theek ek digit kam** hai.
- Agar `n` 10 se chhota hai, to usme theek 1 digit hai, aur isme 0 bhi aata hai.

### Brute force

Sabse jaldi tareeka number ko text me badal kar characters ginna hai:

```python
answer = len(str(n))
```

Ye sahi hai, aur 0 ko bhi theek sambhaalta hai, kyunki `str(0)` `"0"` hai. Par ye wo idea chhupa deta hai jiska hume abhyaas karna hai, `/ 10` se digits kaatna, jo digit sum, ulta karne aur kai samasyaon me chahiye.

### Optimal

Chalo **leap of faith** lagate hain. Maan lo `digitCount(n / 10)` pehle se aakhri digit ke bina wale number ke digits ginta hai. To `n` me ek zyada hai:

```python
def digit_count(n):
    if n < 10:
        return 1
    rest = digit_count(n // 10)
    return rest + 1
```

**Base case** `n < 10` hai: ek digit, aur ye 0 ko bhi dhakta hai. **Recursive case** `n / 10` wali call par bharosa karta hai, jisme ek digit kam hai, aur kaate gaye digit ke liye 1 jodta hai.

Chalo 2026 par haath se chalate hain, pehli call se shuru karke:

```text
digitCount(2026) waits for digitCount(202)    returns 3 + 1 = 4
  digitCount(202) waits for digitCount(20)    returns 2 + 1 = 3
    digitCount(20) waits for digitCount(2)    returns 1 + 1 = 2
      digitCount(2): below 10, base case      returns 1
```

- `digitCount(2026)` 6 kaat kar 202 ke baare me poochhta hai.
- `digitCount(202)` 2 kaat kar 20 ke baare me poochhta hai.
- `digitCount(20)` 0 kaat kar 2 ke baare me poochhta hai.
- `digitCount(2)` base case hai: 1.
- Wapas upar: 20 me 2 digits, 202 me 3, 2026 me 4.

> **Note:** 2026 ka beech wala 0 baaki digits ki tarah hi gina jaata hai: 20 wala frame uske liye 1 jodta hai. Digit ki value maayne nahi rakhti, bas ye ki wo kaata gaya.

Ek galat raasta jo dekhna chahiye: bahut log base case `if n == 0: return 0` likhte hain, "khaali number me koi digit nahi". 2026 ke liye ye chalta hai: 2026, 202, 20, 2, 0, aur 0 0 lautata hai, to total 4. Par khud input 0 ke liye ye 0 print karta hai. **Seekh: base case ko samasya ke sabse chhote asli input ka sahi jawab dena chahiye, sirf bade inputs ke liye rukne ki jagah ka kaam nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case 0 ko dhakta hai? Haan, `0 < 10`.
- Kya har call `n` ko chhota karti hai? Haan, `n ≥ 10` par `n / 10 < n`.
- Kya `n` 64-bit hai? Haan, aur JavaScript me `BigInt`.
- Kya har jawab 1 aur 19 ke beech hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam `n < 10` ko base case chunne me tha.

## Jaancho aur seekho

Chalo pehle sample par code chalte dekhte hain: 2026 se 2 tak neeche aur wapas upar, phir 0, phir 50.

[[visual:digit-count-dry-run]]

### Time complexity kya hai?

Har digit ki ek call, to `d` digits wale number ke liye `O(d)`, zyada se zyada 19. Saare numbers ke liye time complexity `O(t · d)` hai.

### Space complexity kya hai?

Stack zyada se zyada 19 frames rakhta hai, to `O(d)`.

### Dilchasp observations

- 10 se divide karna ek digit hataata hai. Ye power-of-two wali samasya ke aadha karne ka decimal bhai hai.
- Yahi recursion 1 ki jagah `n % 10` jodne par lesson wala digit sum deti hai.
- Gehraai digits ki ginti hai, to ye recursion hamesha uthli hoti hai.

### Aam galtiyan

- Base case `n == 0` jo 0 lautaye: input 0 par 0 print hota hai.
- Base case `n == 0` jo 1 lautaye: har doosre number ko ek digit zyada milta hai.
- 10^18 ko 32-bit `int` me padhna.
- Base case `n <= 10` rakhna: tab 10 ek digit gina jaata hai.

### Edge cases jo hamare tests jaanchte hain

0, ek-digit numbers, 10 aur 100 ke aas-paas ke numbers, power of ten aur uske theek neeche wala number, number ke andar zero (505), sabse bada 18-digit number, aur khud 10^18.

### Interview follow-ups

- "Sirf even digits gino." 1 tabhi jodo jab `n % 10` even ho, aur base case dhyaan se rakho.
- "Base 2 me digits gino." 10 ki jagah 2 rakho: ye bits ki ginti hai.

**Reflection naye idea ko purane se jodta hai: digit loop `while n >= 10: n //= 10` aur ye recursion wahi digits kaatte hain; recursion bas unhe wapas upar aate waqt ginti hai.**
