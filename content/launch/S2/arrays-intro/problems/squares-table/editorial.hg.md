## Samasya

**Size `n` ka array `sq` aise bharo ki box `i` me `(i + 1) × (i + 1)` ho, 64-bit numbers ke saath. Phir `q` sawaal "block `k` me kitne students hain?" ka jawab table ke box `k - 1` ko padh kar do.**

```text
Input          Output
5 3            9
3 1 5          1
               25
```

`n = 5` ki table `1 4 9 16 25` hai. Block 3 box 2 me hai, jisme `9` hai. Block 1 box 0 me hai, jisme `1` hai. Block 5 box 4 me hai, jisme `25` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Jawab kitna bada ho sakta hai?" yahi sawaal yahan data type chunta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai, yaani **blocks ki ginti**, aur `q`, yaani **sawaalon ki ginti**.
- Hum **table ek baar bharte hain**: box `i` ko block `i + 1` ka size milta hai.
- Har sawaal ek **block number `k`** hai, jo **1 se** gina jaata hai. Jawab table se dete hain, naye hisaab se nahi.
- **Blocks 1 se shuru, boxes 0 se.** Yahi line `k - 1` tay karti hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void fillSquares(vector<long long>& sq) {
    // box i gets (i + 1) * (i + 1)
}

long long kthSquare(const vector<long long>& sq, int k) {
    // read the answer for block k
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki `fillSquares` mile hue array ko badalta hai (isliye `vector<long long>&` leta hai), aur `kthSquare` sirf ek box padhta hai.

### Blocks ke baare me sawaal

- Kitne blocks? **1 se 10^5 tak.**
- Kitne sawaal? **1 se 5·10^4 tak.**
- Kya har `k` ek asli block hai? **Haan**: `1 ≤ k ≤ n`.
- Kya ek hi block do baar poochha ja sakta hai? **Haan**. Table banane ki wajah yahi hai.

### Jawab ke baare me sawaal

- Jawab kitna bada ho sakta hai? **10^10 tak.** Sabse bada block `100000 × 100000 = 10000000000` hai.
- Kya ye 32-bit `int` me aata hai? **Nahi**. `int` `2147483647` par ruk jaata hai, aur `46341 × 46341 = 2147488281` pehle hi bahut bada hai.

> **Note:** Type chunne se pehle "sabse bada jawab" ka hisaab kar lo. C++ me `long long` aur Java me `long` lagbhag `9 × 10^18` tak rakhte hain, to `10^10` surakshit hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 5, k = 3      ->  9
```

**Kyun ye example?** Ye sabse aasan case hai. 3 rows bana kar, har row me 3 students, 9 gin sakte hain.

```text
n = 5, k = 1 and k = 5  ->  1 and 25
```

**Kyun ye example?** Ye table ke dono sire hain: box `0` aur box `n - 1`. Off-by-one sabse pehle siron par dikhta hai.

```text
n = 100000, k = 46341   ->  2147488281
```

**Kyun ye example?** Ye pehla block hai jiska size `int` me nahi aata. `int` wala program yahan negative number print karta hai.

Haath se chalane ke liye hum pehla sample lenge: `n = 5` aur sawaal `3 1 5`.

Kuch observations:

- Block `k` ka size `k × k` hai. Box ki bhasha me, box `i` me `(i + 1) × (i + 1)` hai.
- Table **ek baar** bharti hai, `O(n)` me. Uske baad har sawaal ek box padhna hai.
- Boxes ka type utna hi zaroori hai jitna formula.

### Brute force

Sabse seedha idea: table bhool jao. Har sawaal ke liye block `k` ko phir se gino, `k` rows ke `k` students jod kar.

```python
total = 0
for row in range(k):
    total += k
```

Ye sahi hai, par block `100000` ke sawaal par `100000` jod lagte hain, aur `5·10^4` sawaal ho sakte hain. Ye `5 × 10^9` kadam tak hai, bahut dheema. Har baar `k * k` nikaalna bhi wahi kaam dohraata hai jo table me pehle se rakha hai.

### Optimal

Hum lesson wale normal loop se table bharte hain, phir usse padhte hain:

```python
def fill_squares(sq):
    n = len(sq)
    for i in range(n):
        side = i + 1
        sq[i] = side * side

def kth_square(sq, k):
    return sq[k - 1]
```

C++ aur Java me `side` `long long` / `long` hai, to `side * side` 64 bits me nikalta hai. Chalo `n = 5` par haath se chalate hain, index 0 se shuru karke:

- `i = 0`: `side = 1`, `sq[0] = 1`.
- `i = 1`: `side = 2`, `sq[1] = 4`.
- `i = 2`: `side = 3`, `sq[2] = 9`.
- `i = 3`: `side = 4`, `sq[3] = 16`.
- `i = 4`: `side = 5`, `sq[4] = 25`. Ab `i = 5` `< 5` nahi hai, to loop ruk jaata hai.

Sawaal: `k = 3` `sq[2] = 9` padhta hai; `k = 1` `sq[0] = 1` padhta hai; `k = 5` `sq[4] = 25` padhta hai. Output `9`, `1`, `25` hai.

Ek galat raasta jo dekhna chahiye: `return sq[k]` natural lagta hai, kyunki sawaal "block `k`" kehta hai. `k = 3` par ye `sq[3] = 16` lautata hai, jo block 4 ka size hai. `k = 5` par ye box `5` padhta hai, jo hai hi nahi. Doosra jaal type ka hai: `int side` ke saath block `46341` `2147488281` deta hai, jo ghoom kar `-2147479015` ban jaata hai. **Seekh: jab story 1 se ginti hai aur array 0 se, to `- 1` ek hi jagah likho aur use `k = 1` aur `k = n` par jaancho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya array `long long` / `long` type ka hai, aur kya guna se pehle `side` 64-bit hai? Haan.
- Kya fill loop `i = 0` se `n - 1` tak `i < n` ke saath chalta hai? Haan.
- Kya `kthSquare` box `k - 1` padhta hai? Haan.
- Kya hum table sawaalon se pehle ek baar bharte hain? Haan, `main` pehle `fillSquares` bulata hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: pehle table bharti hai, phir har sawaal ek box padhta hai.

[[visual:squares-table-dry-run]]

### Time complexity kya hai?

Table bharna `O(n)` hai. Har sawaal ek box padhna hai, `O(1)`, to saare sawaal `O(q)`. Kul time complexity `O(n + q)` hai.

### Space complexity kya hai?

Table ke liye `O(n)`, har box ke 8 bytes.

### Dilchasp observations

- Table dohraaye hue kaam ko ek lookup bana deti hai. Hum ek baar `O(n)` dete hain, aur baad ka har sawaal muft hai.
- `- 1` **ek** hi jagah rehta hai, `kthSquare` me. Baaki code story numbers ke baare me sochta hi nahi.
- Overflow sirf box ke type ka nahi, **guna** ke type ka masla hai. C++ me `int side` guna `int side` `long long` box tak pahunchne se pehle hi overflow ho jaata hai.

### Aam galtiyan

- `sq[k - 1]` ki jagah `sq[k]` lautana.
- `int` array lena, ya do `int` ka guna karna, jisse block `46341` se aage jawab galat aate hain.
- `(i + 1) * (i + 1)` ki jagah `i * i` bharna, yaani box number ka square.

### Edge cases jo hamare tests jaanchte hain

`n = 1`, pehla aur aakhri block, ek hi block kai baar poochhna, `int` ki seema ke dono taraf blocks `46340` aur `46341`, block `65536` (jiska square `int` me ghoom kar `0` ban jaata hai) aur sabse bada block `100000`.

### Interview follow-ups

- "Blocks 1 se `k` tak ke kul students batao." Running totals ki ek doosri table rakho.
- "Kya bina table ke jawab de sakte ho?" Haan, 64 bits me `k * k`. Table wala idea tab kaam aata hai jab har box nikaalna mehnga ho.

**Reflection naye idea ko purane se jodta hai: array ek table hai jise hum ek baar loop se bharte hain aur phir index se jitni baar chahe padhte hain.**
