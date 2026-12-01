## Samasya

**Hume `n` din ke nateeje milte hain, kuch negative. Average se strictly upar wali values ki nayi list unke kram me lautao. Theek-theek tulna karo, `x · n > total` ki tarah. List ka size aur list print karo.**

```text
Input              Output
5                  2
12 -4 7 30 -10     12 30
```

Total `35` hai, to average `35 / 5 = 7` hai. Sirf `12` aur `30` `7` se upar hain. Khud `7` average ke barabar hai aur nahi ginta.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya average poora number hai?" Aksar nahi hota, aur fraction ko kaise sambhaalte ho, yahi tay karta hai ki jawab sahi hai ya nahi.

Chalo statement ko uske **key hisson** me todte hain:

- Kisi ek value ko parakhne se pehle hume saari `n` values ka **total** chahiye.
- Hum average se **strictly upar** wali values rakhte hain. **Barabar nahi ginta.**
- Test hai **`x · n > total`**, 64-bit integers me.
- Function input ke kram me ek **nayi list** lautata hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<long long> aboveAverage(const vector<long long>& v) {
    // 1. add up the total
    // 2. keep each x with x * n > total
}
```

Andar ka code abhi nahi pata, par do pass abhi se dikh rahe hain: ek jodne ke liye, ek chunne ke liye.

### Values ke baare me sawaal

- Kya value negative ho sakti hai? **Haan**: nuksaan.
- Kya total negative ho sakta hai? **Haan.**
- Total kitna bada ho sakta hai? `10^5 · 10^9 = 10^14` tak. Ye 32-bit `int` me **nahi aata**, isliye total `long long` / `long` hai.
- Aur `x · n`? Ye bhi `10^14` tak, ye bhi 64 bits.

> **Note:** `x > total / n` ki jagah `x · n > total` kyun? Kyunki `n` positive hai, dono taraf `n` se guna karne par `>` ki disha wahi rehti hai. Ab dono taraf poore numbers hain, aur kabhi kuch round nahi hota.

### Output ke baare me sawaal

- Kya koi bhi average se upar na ho, aisa ho sakta hai? **Haan**: jab saari values barabar hon. Tab `0` aur ek khaali line print karo.
- Kya sab average se upar ho sakte hain? **Nahi.** Koi na koi value hamesha average par ya usse neeche hoti hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
12 -4 7 30 -10   ->  2 / 12 30
```

**Kyun ye example?** Average `7` poora number hai aur ek value theek uske barabar hai, to ye "barabar nahi ginta" wala niyam jaanchta hai.

```text
-1 0 0   ->  2 / 0 0
```

**Kyun ye example?** Average `-1/3` hai, 0 se neeche ek fraction. Dono `0` values usse upar hain. Yahin integer division galat ho jaata hai.

```text
6 6 6 6   ->  0 / (empty line)
```

**Kyun ye example?** Har value average ke barabar hai, to jawab khaali list hai.

Haath se chalane ke liye hum pehla example lenge.

Kuch observations:

- Jawab **saari** values par nirbhar hai, isliye total nikaalne wala pass pehle aana chahiye.
- Uske baad har value ko **akele** parakhte hain, `O(1)` me.
- Kitni values paas hongi ye aakhir tak pata nahi, isliye badhti list theek baithti hai.

### Brute force

Seedha idea: average ko real number ki tarah nikaalo aur tulna karo.

```python
avg = sum(v) / n
above = [x for x in v if x > avg]
```

Python me exact fraction ke saath ye sahi hai. Par `double` ke saath bahut bade totals apne aakhri digits kho sakte hain. Aur C++ ya Java me "seedha" roop, `long long avg = total / n;`, **integer** division hai, jo fraction phenk deta hai.

### Optimal

Chalo bhaag dena poori tarah chhod dete hain. Pehla pass, total:

```cpp
long long n = v.size();
long long total = 0;
for (long long x : v) total += x;
```

Doosra pass, chunav:

```cpp
vector<long long> above;
for (long long x : v)
    if (x * n > total) above.push_back(x);
```

Chalo `12 -4 7 30 -10` par haath se chalate hain. `n = 5` aur `total = 35`. Box 0 se shuru karke:

- `12 × 5 = 60 > 35`: rakho. `above = [12]`.
- `-4 × 5 = -20`, `35` se zyada nahi: chhodo.
- `7 × 5 = 35`, `35` se **zyada nahi**: chhodo. Yahi barabar wala case hai.
- `30 × 5 = 150 > 35`: rakho. `above = [12, 30]`.
- `-10 × 5 = -50`: chhodo.

> **Note:** C++ aur Java me integer division **0 ki taraf** round karta hai. To `-1 / 3` `0` hai, `-1` nahi. Negative total par round kiya average asli se **bada** hota hai, aur asli average se thoda upar wali values chhoot jaati hain.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar likhte hain `avg = total / n; keep x > avg`. `-1 0 0` par `avg = -1 / 3 = 0`, aur `0 > 0` false hai, to ye `0` print karta hai. Sahi jawab `2` hai. **Seekh: jab fraction se tulna karo, to bhaag dene ki jagah guna karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya total `long long` / `long` hai? Haan, ye `10^14` tak ja sakta hai.
- Kya `x * n` me `n` `long long` hai? Haan, to guna 64-bit hai.
- Kya test strict hai, `>`? Haan, to barabar values bahar rehti hain.
- Kya khaali jawab surakshit hai? Haan: line 2 khaali hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par doosre pass ko kadam-kadam dekhte hain: har value, uska guna, aur faisla.

[[visual:above-average-dry-run]]

### Time complexity kya hai?

`n` values par do pass, har ek par `O(1)` kaam, to time complexity `O(n)` hai.

### Space complexity kya hai?

Sabse bure case me nayi list ke liye `O(n)` extra.

### Dilchasp observations

- Kuch jawabon ke liye pehle poora input chahiye. Yahan kisi bhi chunav se pehle total aata hai, isliye list par do baar chalna **padta** hai.
- `x > total / n` ko `x · n > total` banane se rounding hamesha ke liye hat jaati hai. Yahi tarkeeb fraction se kisi bhi tulna par chalti hai.
- Strict `>` bina extra code ke "barabar nahi ginta" ka niyam de deta hai.

### Aam galtiyan

- Integer division ke saath `avg = total / n`, jo negative totals par galat hai.
- `>` ki jagah `>=`.
- `int` total, jo values 10^9 tak pahunchne par overflow hota hai.
- C++ me `x * n` ke saath `int n`: yahan `x` `long long` hai, to ab bhi surakshit hai, par `int * int` overflow kar jaata.

### Edge cases jo hamare tests jaanchte hain

Saari values barabar, ek value, fraction average wale negative totals, average ke barabar value, `10^9` ke paas ki values jinka total `2^31 - 1` paar karta hai, aur 10^5 tak values wale lambe inputs.

### Interview follow-ups

- "Kya ek pass me kar sakte ho?" Total ke bina nahi. Values rakh kar baad me tay kar sakte ho, par wo bhi wahi do pass hain.
- "Median se upar wali values ka kya?" Uske liye sorting chahiye, jo S3 me aati hai.

**Reflection naye idea ko purane se jodta hai: fraction ko guna karke hatana wahi chaal hai jo school maths me cross-multiply karte waqt chalte the, ab program ko exact rakhne ke liye.**
