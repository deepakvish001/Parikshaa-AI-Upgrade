## Samasya

**Har sawaal `n` ke liye `1 + 2 + ... + n` print karo, recursive function `sumTo(n)` se, bina loop ke.**

```text
Input    Output
2        10
4        3
2
```

4 din ke baad Riya ke paas `1 + 2 + 3 + 4 = 10` rupaye hain. 2 din ke baad `1 + 2 = 3` rupaye.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Jawab kitna bada ho sakta hai?" data type tay karta hai, aur "`n` kitna bada ho sakta hai?" tay karta hai ki recursion surakshit hai ya nahi.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **sawaal** milte hain, har line me ek `n`.
- Har ek ke liye hum **ek number** print karte hain: 1 se `n` tak saare poore numbers ka sum.
- Hume `sumTo(n)` **recursive** likhna hai: ye ek value lautata hai, aur khud ko bulata hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
int sumTo(int n) {
    // base case: n == 0
    // recursive case: use sumTo(n - 1)
}
```

Is baar function ek number **lautata** hai, to jawab return values ke zariye stack me upar wapas aata hai.

### Input ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Nahi**, `n ≥ 1`. Phir bhi hamara base case 0 hoga, kyunki `sumTo(1)` `sumTo(0)` ko bulata hai.
- `n` kitna bada ho sakta hai? **5000**, to gehraai zyada se zyada 5001 frames.
- Kitne sawaal? **1000 tak.** Yaani kul lagbhag 5 million calls tak, jo tez hai.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **12502500**, `n = 5000` ke liye. 32-bit `int` 2147483647 tak rakhta hai, to yahan **64-bit ki zaroorat nahi**.
- Har line me ek jawab, sawaalon ke kram me.

> **Note:** Sabse bada jawab jaanchna achhi aadat hai. Yahan ye batata hai ki `int` surakshit hai; factorial wali samasya me yahi jaanch batati hai ki `long long` aur modulus chahiye.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1   ->  1
```

**Kyun ye example?** Ye sabse chhota sawaal hai. `sumTo(1)` = `sumTo(0) + 1`, to ye jaanchta hai ki base case 0 lautata hai, 1 nahi.

```text
4   ->  10
```

**Kyun ye example?** Ye itna chhota hai ki har frame haath se follow ho sake, aur itna bada ki galat "`n - 1` jodo" saaf galat jawab (6) de.

```text
5000 ->  12502500
```

**Kyun ye example?** Ye sabse bada jawab aur sabse gehri recursion hai. Ye batata hai ki type aur gehraai dono surakshit hain.

Haath se chalane ke liye hum `n = 4` lenge.

Kuch observations:

- `1 + 2 + ... + n` = `(1 + 2 + ... + (n - 1)) + n`. `n` ke sum me `n - 1` ka sum **chhupa** hai.
- Kisi number ka sum nahi, to 0. `n = 0` ka yahi swaabhaavik jawab hai.
- Har call `n` ko 1 se chhota karti hai, to hum hamesha 0 tak pahunchte hain.

### Brute force

Seedha tareeka ek loop hai jo chalta hua total rakhe:

```python
total = 0
for i in range(1, n + 1):
    total += i
```

Ye sahi hai, aur asli code me behtar hai, kyunki isme stack nahi lagta. Par samasya recursion maangti hai, to chalo observation ko function me badalte hain.

### Optimal

Chalo **leap of faith** lagate hain. Maan lo `sumTo(n - 1)` pehle se `1 + ... + (n - 1)` lautata hai. To `sumTo(n)` ko bas `n` jodna hai:

```python
def sum_to(n):
    if n == 0:
        return 0
    rest = sum_to(n - 1)
    return rest + n
```

**Base case** `n == 0` hai, jo seedha 0 lautata hai. **Recursive case** usi function se `n - 1` ke baare me poochhta hai, jawab `rest` ka intezaar karta hai, aur `rest + n` lautata hai.

Chalo `n = 4` par haath se chalate hain, pehli call se shuru karke. Neeche jaate waqt har frame intezaar karta hai; wapas aate waqt har frame ek jod karta hai:

```text
sumTo(4) waits for sumTo(3)          returns 6 + 4 = 10
  sumTo(3) waits for sumTo(2)        returns 3 + 3 = 6
    sumTo(2) waits for sumTo(1)      returns 1 + 2 = 3
      sumTo(1) waits for sumTo(0)    returns 0 + 1 = 1
        sumTo(0): base case          returns 0
```

- `sumTo(0)` 0 lautata hai.
- `sumTo(1)` ko `rest = 0` milta hai aur wo 1 lautata hai.
- `sumTo(2)` ko `rest = 1` milta hai aur wo 3 lautata hai.
- `sumTo(3)` ko `rest = 3` milta hai aur wo 6 lautata hai.
- `sumTo(4)` ko `rest = 6` milta hai aur wo 10 lautata hai. Hum 10 print karte hain.

> **Note:** Neeche jaate waqt koi jod nahi hota. Har `+ n` apne frame me tab tak intezaar karta hai jab tak neeche wali call return na kare. Jawab wapas upar aate waqt banta hai.

Ek galat raasta jo dekhna chahiye: "sabse chhota sum 1 hai", to koi likhta hai `if n == 0: return 1`. Tab `sumTo(1)` = 1 + 1 = 2, aur har jawab ek zyada aata hai. **Seekh: base case ko sabse chhote input ka sahi jawab lautana chahiye. Kuch bhi na jodne ka sum 0 hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case 0 lautata hai? Haan.
- Kya recursive case `n` jodta hai, `n - 1` nahi? Haan.
- Kya har raasta value lautata hai? Haan: base case aur aakhri line.
- Kya `int` kaafi hai? Haan, sabse bada jawab 12502500 hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam samasya ki chhoti copy dhoondhne me tha.

## Jaancho aur seekho

Chalo pehle sample par code chalte dekhte hain: `sumTo(4)` ke frames ek-ek karke lautte hain, phir `sumTo(2)`.

[[visual:sum-to-dry-run]]

### Time complexity kya hai?

Ek sawaal `n + 1` calls karta hai, har ek `O(1)` kaam, to `O(n)`. Saare sawaalon ke liye time complexity `O(t · n)` hai, zyada se zyada lagbhag 5 million calls.

### Space complexity kya hai?

Stack `n + 1` frames tak rakhta hai, to `O(n)`. Loop ko `O(1)` chahiye hota.

### Dilchasp observations

- Jawab `n · (n + 1) / 2` bhi hai: 4 ke liye `4 · 5 / 2 = 10`. Formula `O(1)` me jawab deta hai, par recursion sikhata hai ki return values upar kaise aati hain.
- Recursive code bilkul ganit jaisa padhta hai: "`n` tak ka sum, `n - 1` tak ka sum plus `n` hai".
- Yahi dhaancha har "chhote jawab se banao" wali samasya me chalta hai, jaise factorial.

### Aam galtiyan

- `n == 0` par base case 1 lautaye: har jawab ek zyada.
- `n` ki jagah `n - 1` jodna: har jawab `n` kam.
- Base case bhool jaana: calls -1, -2, ... tak jaati hain jab tak stack overflow na ho.
- C++ ya Java me result `return` karna bhool jaana.

### Edge cases jo hamare tests jaanchte hain

`n = 1`, ek hi `n` kai baar poochha gaya, ulte kram me chhote values, `n = 5000` (sabse bada jawab aur sabse gehra stack), aur ek test me 1000 sawaal.

### Interview follow-ups

- "Kya `O(1)` me kar sakte ho?" `n · (n + 1) / 2` use karo.
- "`n` tak sirf even numbers jodo." Kadam badlo: even `n` ke liye `sumEven(n) = sumEven(n - 2) + n`, dhyaan se chune base case ke saath.

**Reflection naye idea ko purane se jodta hai: loop ka chalta hua total aur `sumTo(n - 1) + n` wahi numbers jodte hain, par recursion har `+ n` ko uske apne frame me intezaar karwata hai.**
