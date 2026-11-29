## Samasya

**Har `n` ko binary me print karo, aise recursive function se jo apni call ke baad aakhri digit jodta hai.**

```text
Input    Output
3        110
6        0
0        1001
9
```

`6 = 4 + 2`, to ye `110` hai. `9 = 8 + 1`, to ye `1001` hai. Aur `0` ko `0` likhte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me pehle sabse chhote input ke baare me poochho. "0 kya print kare?" ka jawab yahan ek shabd hai, `0`, aur yahi input sabse zyada binary code todta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **numbers** milte hain, har line me ek.
- Har ek ke liye hum uska **binary roop** print karte hain, **shuru me koi faltu zero nahi**.
- `0` **`0`** print karta hai, khaali line nahi. Ye zaroori hai.
- Digits ek **recursive function** se aate hain, aur aakhri digit call ke **baad** juda jaata hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
void toBinary(long long n, string& bits) {
    // if n >= 2: first the bits of n / 2
    // then add the last bit, n % 2
}
```

Idea hume lesson ke hal kiye udaharan se pata hai. Yahan hum use ek poore program me badalte hain jo kai numbers padhta hai.

### Input ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Haan.** Ye `0` print karta hai.
- `n` kitna bada ho sakta hai? **10^18**, isliye **64-bit** chahiye.
- Kitne numbers? **10^4 tak.**

### Output ke baare me sawaal

- Ek line kitni lambi hai? **Zyada se zyada 60 digits**, kyunki `2^60` `10^18` se thoda hi upar hai.
- Recursion kitni gehri hai? **Zyada se zyada 60 calls**: har call `n` ko aadha karti hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1   ->  1
```

**Kyun ye example?** Ye sabse aasan hai: ek call, koi recursion nahi, digit `1 % 2 = 1` hai.

```text
6   ->  110
```

**Kyun ye example?** Iska binary roop ulta padhne par alag hai (`011`), to ye turant dikha deta hai agar digits galat kram me aa rahe hon.

```text
0   ->  0
```

**Kyun ye example?** Edge case. Jis code ka base case "`n == 0`, kuch print mat karo" hai wo yahan khaali line print karta hai.

Haath se chalane ke liye hum `n = 6` lenge.

Kuch observations:

- `n % 2` **aakhri** digit hai, `n / 2` use hata deta hai. To divide karne se digits **daayein se baayein** milte hain.
- Hume unhe **baayein se daayein** print karna hai. Kisi cheez ko kram ulta karna padega.
- Jab function apni recursive call ke **baad** print karta hai, to sabse gehri call pehle print karti hai. Sabse gehri call ke paas pehla digit hota hai.

### Brute force

Loop wala tareeka: digits daayein se baayein nikaalo, rakh lo, phir ulte kram me print karo.

```python
digits = []
while True:
    digits.append(n % 2)
    n //= 2
    if n == 0:
        break
print("".join(str(d) for d in reversed(digits)))
```

Ye chalta hai, par isme ulta karne ka extra kadam chahiye, aur `break` wala `while True` sirf isliye hai ki `0` ko bhi ek digit mile.

### Optimal

Chalo recursion aur **leap of faith** use karte hain. Bharosa karo ki `toBinary(n / 2, bits)` `n / 2` ke saare digits sahi kram me jod deta hai. Tab `n` ke digits wahi hain, aur unke baad ek aur digit, `n % 2`.

```python
def to_binary(n, bits):
    if n >= 2:
        to_binary(n // 2, bits)
    bit = n % 2
    bits.append(str(bit))
```

**Base case** `n < 2` hai, yaani `0` ya `1`: koi call nahi, aur akela digit `n % 2` khud number hi hai. To `0` bina kisi khaas code ke `0` deta hai. **Recursive case** `n ≥ 2` hai: pehle call, baad me jodo.

Chalo `n = 6` par haath se chalate hain, pehli call se shuru karke:

```text
toBinary(6) calls toBinary(3)          then adds 6 % 2 = 0  -> 110
  toBinary(3) calls toBinary(1)        then adds 3 % 2 = 1  -> 11
    toBinary(1): base case, adds 1 % 2 = 1                  -> 1
```

- `toBinary(6)` `toBinary(3)` ka intezaar karta hai, jo `toBinary(1)` ka intezaar karta hai.
- `toBinary(1)` base case hai. Ye `1` jodta hai. Bits `1` hain.
- Wapas `toBinary(3)` me: ye `1` jodta hai. Bits `11` hain.
- Wapas `toBinary(6)` me: ye `0` jodta hai. Bits `110` hain. Hum `110` print karte hain.

> **Note:** Neeche jaate waqt digits `0, 1, 1` (daayein se baayein) mile, par wapas aate waqt `1, 1, 0` kram me jude. Call stack ne ulta karne ka kaam khud kar diya, wahi "call ke baad print" wali trick jaise ginti wapas upar aati hai.

Ek galat raasta jo dekhna chahiye: digit call se **pehle** jodo. Code lagbhag same dikhta hai, par `6` ke liye ye `011` banata hai. `5 = 101` ya `9 = 1001` jaise numbers dono taraf se same padhe jaate hain, to jaldi wala test ise chhod sakta hai. **Seekh: aise number se test karo jiska jawab ulta padhne par alag ho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya digit recursive call ke **baad** juda? Haan.
- Kya `0` digit jodne wali line tak pahunchta hai? Haan, wo call chhod kar `0` jodta hai.
- Kya `n` 64-bit hai? Haan: `long long`, `long`, aur JavaScript me `BigInt`, kyunki normal JS number `2^53` se upar har integer nahi rakh sakta.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam do lines ke kram me tha.

## Jaancho aur seekho

Chalo pehle sample par code chalte dekhte hain: `6` ke digits wapas aate waqt jude, phir `0`, phir `9`.

[[visual:binary-of-number-dry-run]]

### Time complexity kya hai?

Har call `n` ko aadha karti hai, to ek number lagbhag `log2(n) + 1` calls karta hai, zyada se zyada 60. Time complexity `O(t · log n)` hai.

### Space complexity kya hai?

Stack me zyada se zyada 60 frames hote hain, to `O(log n)`, aur line me bhi utne hi digits.

### Dilchasp observations

- Is recursion ki gehraai digits ki ginti hai, number khud nahi. Isiliye `10^18` surakshit hai.
- Yahi code kisi bhi base `b` me print karta hai: `n % b` aur `n / b` lo.
- Call se pehle print karne par digits daayein se baayein aate hain. Kabhi-kabhi wahi chahiye hota hai, jaise kisi number ko ulta karne ke liye.

### Aam galtiyan

- Digit call se pehle jodna: jawab ulta aata hai.
- Base case `n == 0` jisme kuch print nahi: `0` khaali line deta hai.
- `n` ke liye 32-bit `int`, ya JS `Number`: bade inputs kho jaate hain ya round ho jaate hain.

### Edge cases jo hamare tests jaanchte hain

`0` aur `1`, `1024` jaise do ki power (ek `1` aur bahut saare `0`), `2^k - 1` jaise numbers (saare `1`), `10^18`, `10^18` se thode chhote numbers jinhe JS `Number` round kar deta hai, aur bahut saare numbers jinka binary roop palindrome nahi hai.

### Interview follow-ups

- "Ise base 8 ya base 16 me print karo." Wahi recursion `% 8` ya `% 16` ke saath, aur 10 se 15 ke liye letters `a` se `f`.
- "Digits print karne ki jagah `1` wale digits gino." `n % 2 + count(n / 2)` lautao, `n = 0` par 0.

**Reflection naye idea ko purane se jodta hai: jis stack ne pichhle chapter me countdown ko wapas upar laaya tha, wahi ab binary digits ko bina ulta kiye sahi kram me rakhta hai.**
