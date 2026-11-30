## Samasya

**Har pair `a b` ke liye sirf jod se `a × b` print karo, ek recursive function `multiply(a, b) = a + multiply(a, b − 1)` se.**

```text
Input    Output
2        21
7 3      0
5 0
```

`7 × 3 = 7 + 7 + 7 = 21`. `5 × 0 = 0`: koi thali nahi, koi paisa nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Recursion ke liye hamesha poochho "sabse chhota input kya hai?", kyunki base case ko use sambhalna hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **din** milte hain; har din ek pair `a b` hai.
- Hum **`a × b`** print karte hain, har din ki ek line.
- Hum **sirf jod** sakte hain. Product ke liye `*` nahi.
- `multiply` **recursive** hona chahiye, aur `b` wo number hai jo chhota hota hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long multiply(long long a, int b) {
    // base case: the smallest b
    // recursive case: a plus a smaller product
}
```

Har line abhi nahi pata. Par ye pata hai ki ye do numbers leta hai, ek lautata hai, aur chhote `b` ke saath khud ko bulata hai.

### Input ke baare me sawaal

- Kya `b` 0 ho sakta hai? **Haan**. Bina bikri wala din allowed hai.
- Kya `a` 0 ho sakta hai? **Haan**. Tyohaar par muft thali kisi bhi `b` ke liye 0 deti hai.
- `a` kitna bada hai? **10^9 tak.**
- `b` kitna bada hai? **5000 tak**, to recursion zyada se zyada 5001 frames gehri hai.

### Output ke baare me sawaal

- `a × b` kitna bada ho sakta hai? **`5 · 10^12` tak**. Ye 32-bit `int` (lagbhag `2.1 · 10^9`) me **nahi** aata, isliye `long long` / `long` chahiye.
- Kya jawab 0 ho sakta hai? **Haan**, jab `a = 0` ya `b = 0`.

> **Note:** Yahan do chhote sawaal, "kya `b` 0 ho sakta hai?" aur "jawab kitna bada hai?", code ki ek-ek line tay karte hain: base case aur data type.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
7 3   ->  7 + 7 + 7 = 21
```

**Kyun ye example?** Ye chhota aur aam hai. Ye idea dikhata hai: `a` ki `b` copies, jodi hui.

```text
5 0   ->  0
```

**Kyun ye example?** Ye sabse chhota `b` hai. Yahi base case tay karta hai.

```text
1000000000 5000   ->  5000000000000
```

**Kyun ye example?** Ye sabse bada jawab hai. Ye data type aur sabse gehri recursion jaanchta hai.

Haath se chalane ke liye hum `7 3` lenge: stack dekhne layak gehra, aur samajhne layak chhota.

Kuch observations:

- `7 × 3 = 7 + (7 × 2)`. `b` wala product = `a` + `b − 1` wala product. Yahi chhoti copy hai.
- Har call `b` me se 1 ghatati hai, to `b` 0 tak pahunchega hi.
- `a` kabhi nahi badalta; sirf `b` chhota hota hai.

### Brute force

Sabse seedha idea ek loop hai jo `a` ko `b` baar jodta hai:

```python
total = 0
for _ in range(b):
    total += a
```

Ye sahi hai. Jo recursion hum chahte hain wo bilkul yahi jod karta hai; farq ye hai ki ginti kaun rakhta hai. Loop me loop variable; recursion me intezaar karte frames ka stack.

### Optimal

Chalo **leap of faith** lete hain. Maan lo `multiply(a, b − 1)` pehle se `b − 1` thaliyon ka paisa lautata hai. Ek aur thali `a` jodti hai. To:

- **Base case:** `b == 0`. `0` lautao.
- **Recursive case:** `a + multiply(a, b − 1)` lautao.

```python
def multiply(a, b):
    if b == 0:
        return 0
    return a + multiply(a, b - 1)
```

Chalo `7 3` par haath se chalate hain aur call stack banate hain:

```text
multiply(7, 3)  waits
  multiply(7, 2)  waits
    multiply(7, 1)  waits
      multiply(7, 0)  base case, returns 0
    multiply(7, 1)  returns 7 + 0 = 7
  multiply(7, 2)  returns 7 + 7 = 14
multiply(7, 3)  returns 7 + 14 = 21
```

Jod **wapas upar aate waqt** hote hain. Har frame ko ek thali kam ka jawab milta hai aur wo ek `a` aur jodta hai.

> **Note:** Sabse gehra frame `multiply(7, 0)` hai. Yahi akela frame hai jo kisi se poochhe bina jawab deta hai. Baaki har frame iska intezaar karta hai.

Ek galat raasta jo dekhna chahiye: bahut log base case aise likhte hain "ek thali `a` rupaye laati hai".

```python
def multiply(a, b):
    if b == 1:
        return a
    return a + multiply(a, b - 1)
```

`7 3` ke liye ye 21 deta hai, to sahi lagta hai. Par `5 0` ke liye call `b = −1, −2, −3, ...` par jaati hai aur kabhi `b == 1` se nahi milti. Stack bhar jaata hai aur program crash hota hai (C++ me optimiser ise ek loop bhi bana sakta hai jo ek bahut bada galat number print kare). **Seekh: base case wo sabse chhota input hona chahiye jo samasya allow karti hai, yahan `b = 0`, wo nahi jo tumhe sabse chhota laga.**

Doosra jaal type ka hai. Agar total `int` hai, to `10^9 × 3` hi `2147483647` ke paar ghoom jaata hai aur galat, negative tak, number print hota hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case **`b == 0`** hai? Haan, to input me `b = 0` chalta hai.
- Kya har call `b` ko chhota karti hai? Haan, `b − 1`.
- Kya return type **64-bit** hai? Haan, `long long` / `long`. JavaScript me `Number` `2^53` tak exact hai, jo `5 · 10^12` se bahut upar hai.
- Kya hum `*` se bache? Haan, sirf `+`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: calls `b = 0` tak neeche jaati hain, phir har frame wapas aate waqt `a` jodta hai.

[[visual:multiply-dry-run]]

### Time complexity kya hai?

`b + 1` calls, har ek me ek jod: har din `O(b)`. Kul Time complexity `O(t · b)` hai, 5000 thaliyon wale 500 din ke liye zyada se zyada lagbhag 2.5 million calls.

### Space complexity kya hai?

Sabse gehri jagah par stack me `b + 1` frames, to `O(b)`.

### Dilchasp observations

- Recursion aur loop wahi jod karte hain. Yahan recursion tez nahi hai; ye "dohraao" kehne ka naya tareeka hai.
- Jawab kram par nirbhar nahi: `a + (a + (a + 0))` wahi hai jo `((0 + a) + a) + a`.
- Agar `b` `10^9` ho sakta, to is recursion ko `10^9` frames chahiye hote: bahut zyada gehra. Ek smart tareeka har baar `b` ko aadha karta hai; ye idea agle chapter me fast power ke roop me milega.

### Aam galtiyan

- Base case `b == 1`: `b = 0` par kabhi nahi rukta.
- Total ke liye `int`: product `2147483647` paar karte hi galat jawab.
- `b` ki jagah `a` ko chhota karna: `a` `10^9` ho sakta hai, bahut zyada gehra.

### Edge cases jo hamare tests jaanchte hain

`b = 0`, `a = 0`, `b = 1`, `a = 1`, `2^31` se thoda upar ke products, sabse bada product `5 · 10^12`, aur ek saath 500 din.

### Interview follow-ups

- "Kya ise negative `b` ke liye chala sakte ho?" `b < 0` par `−multiply(a, −b)` lautao.
- "Kya ise tez kar sakte ho?" Even `b` ke liye `a × b = 2 · (a × (b / 2))` use karo, aur odd `b` ke liye ek `a` aur. Gehraai `b` se ghat kar lagbhag `log b` ho jaati hai.

**Reflection naye idea ko purane se jodta hai: guna baar-baar ka jod hai, aur base case `b = 0` wahi niyam `a × 0 = 0` hai jo tumne school me seekha.**
