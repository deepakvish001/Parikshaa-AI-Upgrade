## Samasya

**Ek bill records ki list hai: name, price aur qty. Bill ka total print karo, yaani har line ka `price · qty` jod kar, aur us item ka naam jiski line cost sabse badi hai (tie par pehla). `billTotal` aur `biggestLineIndex` likho.**

```text
Input              Output
4                  1130
Rice 60 5          Notebook
Pen 10 12
Notebook 45 8
Bag 350 1
```

Line costs `300`, `120`, `360` aur `350` hain. Inka jod `1130` hai. Bag ki price sabse badi hai, par notebooks ki line cost sabse badi hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ek sawaal, "ek line kitni badi ho sakti hai?", poore hal ka data type tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **lines** milti hain. Har line **ek record** hai jisme teen fields hain: `name`, `price` aur `qty`.
- Ek line ki cost **`price · qty`** hai, akeli price nahi. Ye zaroori hai.
- Hum **do jawab** print karte hain: pehle total, phir ek naam.
- Sabse badi line par tie ho to **pehli** line print hoti hai.
- **Do kaam** hain, isliye **do functions** hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
struct Item {
    string name;
    long long price;
    int qty;
};

long long billTotal(const vector<Item>& bill) {
    // return the sum of price * qty over every line
}

int biggestLineIndex(const vector<Item>& bill) {
    // return the index of the line with the biggest price * qty
}
```

Andar ka code abhi nahi pata. Par inputs, outputs, aur ye ki `price` `long long` kyun hai, ye pata hai.

### Bill ke baare me sawaal

- Kya bill khaali ho sakta hai? **Nahi**. Kam se kam `1` line hoti hai.
- Kitni lines? **2·10^4 tak.**
- Kya do lines ki cost barabar ho sakti hai? **Haan**, alag prices ke saath bhi: `20 · 6` aur `40 · 3` dono `120` hain.

### Fields ke baare me sawaal

- Price kitni badi? **10^9 tak.** Qty kitni badi? **1000 tak.**
- Ek line kitni badi? **10^12 tak.** 32-bit `int` lagbhag `2.1·10^9` par ruk jaata hai, isliye ek line hi use overflow kar sakti hai.
- Total kitna bada? **2·10^4 · 10^12 = 2·10^16 tak.** Ye 64-bit (lagbhag `9.2·10^18`) me aa jaata hai.

> **Note:** C++ aur Java me `int * int` `int` me hi calculate hota hai, chahe result `long long` me rakho. Guna se **pehle** ek taraf ko 64-bit banao. `price` ko `long long` (ya `long`) rakhne se har line ke liye ye ho jaata hai.

### Output ke baare me sawaal

- Do lines: pehle total, phir naam.
- Jawab hamesha hota hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Chalk 20 6, Duster 40 3   ->  240, Chalk
```

**Kyun ye example?** Do lines ki cost barabar hai, `120`. Tie ka niyam kehta hai pehli, yaani Chalk.

```text
Watch 5000 1, Soap 30 200   ->  11000, Soap
```

**Kyun ye example?** Watch ki price badi hai, par `30 · 200 = 6000` `5000` se zyada hai. Ye prices ki tulna wali galti pakadta hai.

```text
Rice 60 5, Pen 10 12, Notebook 45 8, Bag 350 1   ->  1130, Notebook
```

**Kyun ye example?** Chaar lines, sabse badi price ka jaal (bag), aur jawab beech me. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Total ke liye **har** line ek baar chahiye.
- Sabse badi line ke liye bhi **har** line ek baar chahiye, usi chalte-hue-best loop ke saath jo topper me lagaya tha.
- Dono kaam har line ke liye **ek hi number** lete hain: `price · qty`.

### Brute force

Seedha idea: pehle saari line costs ki ek alag list banao, phir use jodo, phir dekho uski sabse badi value pehli baar kahan aati hai.

```python
costs = [it.price * it.qty for it in bill]
total = sum(costs)
best = costs.index(max(costs))
```

Ye sahi hai. Par ye har cost ko ek doosri list me copy karta hai, aur C++ ya Java me us list ko bhi 64-bit banana yaad rakhna padta hai.

### Optimal

Chalo dono functions seedhe records par likhte hain. `billTotal` har line ki cost ko 64-bit total me jodta hai:

```python
def bill_total(bill):
    total = 0
    for i in range(len(bill)):
        line = bill[i].price * bill[i].qty
        total += line
    return total
```

`biggestLineIndex` `best` rakhta hai, ab tak ki sabse mehengi line ka index, `0` se shuru, aur sirf **strictly** badi cost par badalta hai:

```python
def biggest_line_index(bill):
    best = 0
    for i in range(1, len(bill)):
        cost = bill[i].price * bill[i].qty
        best_cost = bill[best].price * bill[best].qty
        if cost > best_cost:
            best = i
    return best
```

Chalo teesre example par haath se chalate hain, index `0` se shuru karke:

- Total: `0 + 300 = 300`, `300 + 120 = 420`, `420 + 360 = 780`, `780 + 350 = 1130`.
- Sabse badi: `best = 0` (Rice, `300`).
- `i = 1`: Pen ki cost `120`. Kya `120 > 300`? Nahi.
- `i = 2`: Notebook ki cost `360`. Kya `360 > 300`? Haan. `best = 2`.
- `i = 3`: Bag ki cost `350`. Kya `350 > 360`? Nahi.
- Hum `1130` aur `Notebook` print karte hain.

Ek galat raasta jo dekhna chahiye: Java me pehli koshish me aksar `int price` hota hai aur `int cost = price * qty` likha jaata hai, phir `cost` ko `long total` me joda jaata hai. `long` total surakshit lagta hai, par `1000000000 · 3` pehle hi `int` me calculate hokar `-1294967296` ban chuka hai. **Seekh: overflow wahan hota hai jahan guna hota hai, wahan nahi jahan result rakhte ho. Fields ko 64-bit banao, to guna bhi 64-bit hoga.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `price` `long long` (C++) ya `long` (Java) hai, aur total 64-bit hai? Haan.
- Kya hum `price · qty` ki tulna karte hain, `price` ki nahi? Haan.
- Kya `best` `0` se shuru hota hai, aur tulna strict `>` hai? Haan.
- JavaScript me kya total ek `BigInt` hai? Haan: `2·10^16` `2^53` se aage hai, jahan normal `Number` digits kho deta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: total line-dar-line badhta hai, phir sabse badi line ki khoj.

[[visual:bill-items-dry-run]]

### Time complexity kya hai?

Har function har line ko ek baar dekhta hai, isliye time complexity `O(n)` hai.

### Space complexity kya hai?

Bill `O(n)` leta hai. Dono functions ko sirf `O(1)` extra chahiye.

### Dilchasp observations

- Do chhote functions, har ek ka ek kaam, ek aise loop se aasani se jaanch me aate hain jo sab kuch karta hai.
- Record me do se **zyada** fields ho sakti hain. "Kis field ki tulna karun?" asli sawaal ban jaata hai: yahan wo koi field hai hi nahi, balki `price · qty` hai.
- Ek field (`price`) ka type 64-bit karne se har jagah jahan wo use hoti hai, overflow theek ho jaata hai.

### Aam galtiyan

- `int * int` overflow, 64-bit total ke saath bhi.
- Line cost ki jagah price ki tulna.
- `>=` lagana, jisse tie wali aakhri line jeet jaati hai.
- JavaScript me bade totals ko `Number` me jodna aur aakhri digits kho dena.

### Edge cases jo hamare tests jaanchte hain

Ek line, saari lines ki cost barabar, sasti line par sabse badi price, `2^31 - 1` se thoda aage ki lines, `2·10^16` ka total, `20` letters wale naam, aur `2·10^4` lines.

### Interview follow-ups

- "Kisi cost se upar ki lines par `10%` discount do." Ek chhota function `lineCost(item)` banao aur dono jagah use karo.
- "Sabse badi cost wali har line print karo." Pehle sabse badi cost dhoondho, phir dobara chalo aur har match print karo.

**Reflection naye idea ko purane se jodta hai: bill wahi chalta-hua-jod loop aur chalta-hua-best loop hai, records par, arithmetic problems wali 64-bit aadat ke saath.**
