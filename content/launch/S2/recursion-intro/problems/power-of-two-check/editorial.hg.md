## Samasya

**Har `n` ke liye `YES` print karo agar `n` power of two (1, 2, 4, 8, ...) hai, warna `NO`, recursive function `isPowerOfTwo(n)` se.**

```text
Input    Output
3        YES
8        YES
1        NO
12
```

8 teams ka knockout 8, 4, 2, 1 chalta hai: koi bye nahi. 1 team ho to wahi champion hai. 12 teams ke rounds 12, 6, 3 chalte hain, aur 3 teams ki jodi nahi banti.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya 1 power of two hai?" bachkana lagta hai, par jawab (haan, `2^0`) base case badal deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **numbers** milte hain, har line me ek.
- Har ek ke liye hum **`YES` ya `NO`** print karte hain, bilkul yahi shabd capitals me.
- Power of two matlab **1, 2, 4, 8, 16, ...**, aur **1 bhi ginta hai**.
- Hume **recursion** use karna hai: `n` ka jawab kisi chhote number ke jawab se aata hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
bool isPowerOfTwo(long long n) {
    // base cases: when do we know the answer at once?
    // recursive case: which smaller number has the same answer?
}
```

Ye function **true ya false** lautata hai. Recursion ko hamesha number lautana zaroori nahi.

### Input ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Nahi**, `n ≥ 1`. Achha hai, kyunki 0 ko aadha karte rehne se kabhi 1 nahi aata.
- `n` kitna bada ho sakta hai? **10^18.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`, JavaScript me `BigInt`.
- Recursion kitni gehri jaati hai? Har call `n` ko aadha karti hai, aur `2^60` 10^18 se upar hai, to **zyada se zyada 60 calls**.

> **Note:** Jo recursion input ko aadha karti hai wo bahut uthli hoti hai. 10^18 ko bhi sirf lagbhag 60 frames chahiye, to yahan stack ki koi fikr nahi.

### Output ke baare me sawaal

- Har line me ek shabd, `YES` ya `NO`.
- Har number ka jawab hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1   ->  YES
```

**Kyun ye example?** Ye sabse chhota input aur ek base case hai. Jo code powers ko 2 se shuru karta hai wo ise galat karta hai.

```text
8   ->  YES     (8, 4, 2, 1)
```

**Kyun ye example?** Ye power of two hai jise 1 tak pahunchne me kuch baar aadha hona padta hai, to ye recursive case jaanchta hai.

```text
12  ->  NO      (12, 6, 3)
```

**Kyun ye example?** 12 even hai, to jaldi wala "kya even hai?" check haan bolta hai. Do baar aadha karne ke baad hi odd number 3 aata hai. Ye shortcut ko pakad leta hai.

Haath se chalane ke liye hum pehla sample, 8, 1 aur 12, lenge.

Kuch observations:

- Agar `n` even hai, to `n` power of two **tabhi** hai jab `n / 2` ho. `n` teams wala tournament theek hai agar agla round, `n / 2` teams wala, theek hai.
- Agar `n` odd hai aur 1 se bada, to wo power of two **ho hi nahi sakta**: 1 se upar har power of two even hai.
- `n = 1` aakhri hai: champion.

### Brute force

10^18 tak sirf 60 powers of two hain, to hum sabki list bana kar `n` dhoondh sakte hain:

```python
powers = []
p = 1
while p <= 10**18:
    powers.append(p)
    p *= 2
answer = n in powers
```

Ye sahi aur tez hai. Par ye table banata hai, aur samasya ka idea use nahi karta: ek baar me ek round.

### Optimal

Chalo **leap of faith** lagate hain. Maan lo `isPowerOfTwo` chhote numbers ke liye pehle se kaam karta hai. Even `n` ke liye jawab bas `isPowerOfTwo(n / 2)` hai. Hume sirf ye jaanna hai ki kab rukna hai:

```python
def is_power_of_two(n):
    if n == 1:
        return True
    if n % 2 == 1:
        return False
    half = n // 2
    return is_power_of_two(half)
```

Yahan **do base cases** hain: `n == 1` true deta hai, aur odd `n` false deta hai. Kram zaroori hai: 1 bhi odd hai, isliye `n == 1` **pehle** jaanchna hai. **Recursive case** `n` ko aadha karta hai, jo hamesha 1 ya kisi odd number ki taraf le jaata hai.

Chalo 12 par haath se chalate hain, pehli call se shuru karke:

```text
isPowerOfTwo(12): even, ask isPowerOfTwo(6)
  isPowerOfTwo(6): even, ask isPowerOfTwo(3)
    isPowerOfTwo(3): odd, base case -> false
  isPowerOfTwo(6) returns false
isPowerOfTwo(12) returns false -> NO
```

- `isPowerOfTwo(12)`: 12 na 1 hai na odd, to wo 6 ke baare me poochhta hai.
- `isPowerOfTwo(6)`: wo 3 ke baare me poochhta hai.
- `isPowerOfTwo(3)`: 3 odd hai, to turant false lautata hai.
- False bina badle upar wapas jaata hai, aur hum `NO` print karte hain.

8 ke liye calls 8, 4, 2, 1 chalti hain, aur base case `n == 1` true lautata hai, jo upar wapas jaata hai: `YES`.

> **Note:** Yahan frames wapas aate waqt koi kaam nahi karte. Har ek bas wahi lautata hai jo uske neeche wali call ne lautaya. Jawab stack ke sabse neeche tay hota hai.

Ek galat raasta jo dekhna chahiye: "power of two even hota hai", to koi likhta hai `return n % 2 == 0`. Ye 12 ke liye `YES` aur 1 ke liye `NO` bolta hai. **Seekh: jab property `n` ke saare aadhe hisson par depend kare, to `n` par ek check kaafi nahi. Recursion hume har round jaanchne deti hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `n == 1` odd check se pehle jaancha? Haan.
- Kya har raasta true ya false lautata hai? Haan: do base cases aur recursive return.
- Kya `n` 64-bit hai (JavaScript me `BigInt`)? Haan.
- Kya bilkul `YES` / `NO` print karte hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam do base cases aur unka kram chunne me tha.

## Jaancho aur seekho

Chalo pehle sample par code chalte dekhte hain: 8 aadha hote-hote 1 tak, 1 base case, aur 12 3 par ruk jaata hai.

[[visual:power-of-two-dry-run]]

### Time complexity kya hai?

Har call `n` ko aadha karti hai, to ek number `O(log n)` calls leta hai, zyada se zyada 60. Saare numbers ke liye time complexity `O(t · log n)` hai.

### Space complexity kya hai?

Stack zyada se zyada lagbhag 60 frames rakhta hai, to `O(log n)`, jo bahut chhota hai.

### Dilchasp observations

- Recursion me **ek se zyada** base cases ho sakte hain, aur unka kram maayne rakh sakta hai.
- Aadha karna input chhota karne ka sabse tez tareeka hai: 10^18 60 kadam me 1 ban jaata hai. Ise `n - 1` wali recursion se milao, jise 10^18 frames chahiye hote.
- Jawab bina badle upar jaata hai. Har recursion wapas aate waqt results nahi jodti.

### Aam galtiyan

- Ye kehna ki 1 power of two nahi hai (base case `n == 2` par).
- "Even" sirf ek baar jaanchna, bina recursion ke.
- `n == 1` se pehle odd jaanchna, jisse 1 false lautata hai.
- 10^18 ko 32-bit `int` me, ya normal JavaScript number me padhna.

### Edge cases jo hamare tests jaanchte hain

`n = 1`, 2 aur 3, even numbers jo powers nahi (6, 12, 24, 768), powers ke theek paas ke numbers (1023, 1025), `2^58`, `2^59`, aur khud 10^18.

### Interview follow-ups

- "Ise `O(1)` me karo." Power of two me theek ek 1-bit hota hai, to `n ≥ 1` ke liye `n & (n - 1) == 0`.
- "Wo exponent `k` lautao jisse `n = 2^k`, ya -1." Wapas upar aate waqt aadha karne ki ginti karo.

**Reflection naye idea ko purane se jodta hai: "jab tak even hai aadha karte raho" ek loop hai jo tum likh sakte ho, par recursion niyam seedha kehti hai: `n` power of two tabhi hai jab `n / 2` ho.**
