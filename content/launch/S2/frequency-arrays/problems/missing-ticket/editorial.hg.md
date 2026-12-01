## Samasya

**Tickets `1` se `n` tak bike, aur `n − 1` alag stubs wapas aaye. Wo ek ticket number print karo jo gayab hai. `findMissing(n, tickets)` likho.**

```text
Input          Output
7              4
5 2 7 1 6 3
```

Numbers `1` se `7` ka jod `28` hai, stubs ka jod `24` hai, aur `28 - 24 = 4`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me waada zor se bolo: "theek ek gayab hai, aur koi dohraya nahi". Yahan ka sabse tez tareeka **sirf** isi waade ki wajah se chalta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **poora set** pata hai jo hona chahiye: `1, 2, ..., n`.
- Hume **`n − 1` numbers** milte hain, sab **alag**, **kisi bhi kram** me.
- Poore set ka **theek ek** number gayab hai. Hum use print karte hain.
- Gayab number **`1` ya `n`** bhi ho sakta hai. Ye zaroori hai: sire hi wo jagah hain jahan code fisalta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long findMissing(int n, const vector<int>& tickets) {
    // tickets has n - 1 different numbers from 1 to n; return the missing one
}
```

Hum `long long` lautate hain, kyunki jo jod hum use karenge wo bade ho sakte hain.

### Stubs ke baare me sawaal

- Kya `n` `1` ho sakta hai? **Nahi**, `n ≥ 2`, isliye kam se kam ek stub hai.
- Kya stubs sorted hain? **Nahi**, kisi bhi kram me.
- Kya koi stub dohra sakta hai? **Nahi**, sab alag hain.
- `n` kitna bada hai? **`10^5` tak.**

### Output ke baare me sawaal

- Kya hamesha theek ek jawab hai? **Haan**.
- Kya jawab `n` ho sakta hai? **Haan**, aur `1` bhi.

> **Note:** `1 + 2 + ... + 10^5` `5000050000` hai. Ye `2^31 − 1 = 2147483647` se zyada hai, jo sabse bada `int` hai. Jab bhi bahut saare numbers jodo, "kya overflow ho sakta hai?" poochho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 2, stubs 2       ->  1
```

**Kyun ye example?** Sabse chhota case, aur gayab ticket pehla hai.

```text
n = 5, stubs 4 1 3 2 ->  5
```

**Kyun ye example?** Gayab ticket aakhri wala, `n`, hai. Jo loop `n - 1` par ruk jaaye, wo yahan fail hota hai.

```text
n = 7, stubs 5 2 7 1 6 3   ->  4
```

**Kyun ye example?** Random kram, aur khaali jagah beech me. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Hume pata hai ki kya **hona chahiye**, to hum uski tulna jo **hai** usse kar sakte hain.
- `1` se `n` tak ka har number stubs me **zyada se zyada ek baar** aata hai.
- Har number `1` aur `n` ke beech hai, isliye har ticket ke ek box wala **seen array** fit hota hai.

### Brute force

Har ticket number `t` ke liye `1` se `n` tak, saare stubs me `t` dhoondho. Pehla `t` jo na mile, wahi jawab hai.

```python
for t in range(1, n + 1):
    found = False
    for x in tickets:
        if x == t:
            found = True
            break
    if not found:
        return t
```

Ye sahi hai. Par har search saare `n − 1` stubs padh sakti hai, to `n = 10^5` par worst case lagbhag `5·10^9` tulna hai. Bahut dheema.

### Optimal

**Pehla idea: seen array.** "Kya `t` stubs me hai?" wali search hi dheemi hai. `n + 1` boxes wala seen array iska jawab ek kadam me deta hai. Har stub `x` ke liye `seen[x] = 1` mark karo, phir `t` ko `1` se **`n`** tak chalao aur pehla `t` lautao jiska `seen[t] == 0` ho. Ye `O(n)` time hai, `O(n)` extra memory ke saath. Ye ek theek jawab hai.

**Aur behtar: jod.** Hume poore set ka jod pata hai: **`1 + 2 + ... + n = n(n + 1) / 2`**. Stubs poora set hain, ek number kam. To:

```text
missing = n(n + 1) / 2 - (sum of the stubs)
```

Koi array nahi, bas ek chalta hua total.

```python
def find_missing(n, tickets):
    expected = n * (n + 1) // 2
    total = 0
    for i in range(len(tickets)):
        total += tickets[i]
    missing = expected - total
    return missing
```

Chalo `n = 7` aur `5 2 7 1 6 3` par index 0 se haath se chalate hain. Pehle, `expected = 7 · 8 / 2 = 28`.

- `i = 0`: `total = 0 + 5 = 5`.
- `i = 1`: `total = 5 + 2 = 7`.
- `i = 2`: `total = 7 + 7 = 14`.
- `i = 3`: `total = 14 + 1 = 15`.
- `i = 4`: `total = 15 + 6 = 21`.
- `i = 5`: `total = 21 + 3 = 24`.

`missing = 28 - 24 = 4`.

Ek galat raasta jo dekhna chahiye: Java me `int expected = n * (n + 1) / 2;` likh do. Chhote `n` par ye chalta hai. Par `n = 46341` se, guna `n * (n + 1)` `2147483647` ko paar karta hai aur division se **pehle** hi **ghoom kar** negative number ban jaata hai. `46341` se `65535` tak ke har `n` par jawab galat aata hai. Kuch bade `n` par ghoomna sanyog se cancel ho jaata hai, jisse bug dikhna aur mushkil ho jaata hai. Ilaaj hai guna karne se **pehle** 64-bit banana: `(long) n * (n + 1) / 2`. `long expected = n * (n + 1) / 2;` likhna kaafi nahi, kyunki guna phir bhi `int` me hota hai. **Seekh: result ka type hisaab ko nahi bachata; pehle ek operand cast karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya C++ aur Java me `expected` aur `total` 64-bit hain? Haan.
- Kya guna se **pehle** `n` 64-bit me cast hua? Haan.
- Kya loop saare `n − 1` stubs padhta hai? Haan.
- Kya tareeka tab bhi chalta hai jab gayab ticket `1` ya `n` ho? Haan; jod ko farak nahi padta ki khaali jagah kahan hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: chalta hua total, phir ghatana.

[[visual:missing-ticket-dry-run]]

### Time complexity kya hai?

`n − 1` stubs par ek pass, to time complexity `O(n)` hai. Seen array wala tareeka bhi `O(n)` hai.

### Space complexity kya hai?

Jod wale tareeke me `O(1)` extra. Seen array wale ko `O(n)` chahiye.

### Dilchasp observations

- Brute force har number ko dhoondhta tha. Seen array ne **yaad rakha** ki kaunse numbers aaye. Jod ne wo saari yaad ek number me **sameit** di.
- Jod wala tareeka sirf isliye chalta hai kyunki theek ek number gayab hai aur kuch nahi dohrata. Agar ek gayab **aur** ek dohraya ho, to akela jod dono ko alag nahi kar sakta, par seen array ab bhi kar sakta hai.
- Dono tareeke sire `1` aur `n` ko baaki numbers jaisa hi maante hain, bas seen walk `n` tak jaani chahiye.

### Aam galtiyan

- Jod ke liye `int` lena. Ye `n = 46341` se toot sakta hai.
- Guna ke pehle ki jagah baad me cast karna.
- `1` se `n − 1` tak seen walk, jo ticket `n` chhod deti hai.
- Size `n` ka seen array, to `seen[n]` range ke bahar hai.

### Edge cases jo hamare tests jaanchte hain

`n = 2` jisme koi bhi ticket khoya, ticket `1` khoya, ticket `n` khoya, sorted aur ulte stubs, `n = 46341` (pehla `n` jahan `int` guna ghoom jaata hai), aur `n = 10^5`.

### Interview follow-ups

- "Kya jod ke bina, phir bhi `O(1)` memory me kar sakte ho?" Haan, XOR se, jo bit tricks me milega.
- "Do numbers gayab hain. Ab kya?" Seen array seedha chalta hai; akela jod kaafi nahi.

**Reflection naye idea ko purane se jodta hai: jod wala trick wahi chalta hua total hai jo tum jaante ho, bas ek aise total se tulna jo tum khud nikaal sakte ho.**
