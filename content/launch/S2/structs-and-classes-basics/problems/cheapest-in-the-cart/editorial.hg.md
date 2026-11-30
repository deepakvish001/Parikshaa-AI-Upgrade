## Samasya

**Ek shopping cart me items records ki tarah likhe hain: naam aur price. Sabse saste item ka naam aur price print karo. Agar sabse kam price barabar ho, to jo item pehle aata hai use print karo. `cheapestIndex` likho, jo us item ka index lautata hai.**

```text
Input          Output
6              Sugar 48
Atta 320
Ghee 540
Rice 95
Sugar 48
Dal 130
Salt 48
```

Sabse kam price `48` hai. Sugar aur Salt dono `48` ke hain, aur cart me Sugar pehle hai, isliye hum Sugar print karte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jawab se shuruaati value, tulna ka chinh aur data type tay hote hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **items** milte hain, har line me ek, cart ke kram me.
- Har item **ek record** hai jisme do fields hain: `name` aur `price`.
- Hum **ek hi item ka naam aur price** print karte hain: sabse saste wale ka.
- Tie par sabse kam price wala **pehla** item print hota hai.
- Function ek **index** lautata hai, taaki `main` us ek item ki dono fields print kar sake.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
struct Item {
    string name;
    int price;
};

int cheapestIndex(const vector<Item>& cart) {
    // return the index of the item with the lowest price
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (records ki list) aur bahar kya aata hai (ek index).

### Cart ke baare me sawaal

- Kya cart khaali ho sakta hai? **Nahi**. Kam se kam `1` item hota hai.
- Kitne items? **2·10^4 tak.**
- Kya ye price ke hisaab se sorted hai? **Nahi**.
- Kya do items ki price barabar ho sakti hai? **Haan**.

### Fields ke baare me sawaal

- Kya price `0` ya negative ho sakti hai? **Nahi**. Ye kam se kam `1` hai.
- Price kitni badi ho sakti hai? **10^9 tak.** Ye 32-bit `int` me aa jaati hai (uski hadd lagbhag `2.1·10^9` hai), isliye yahan `int` kaafi hai.
- Kya naam me space ho sakta hai? **Nahi**. `1` se `20` letters ka ek shabd.

> **Note:** Minimum ke liye "sabse chhoti mumkin value kya hai?" bahut zaroori sawaal hai. Har price kam se kam `1` hai, isliye `0` wali shuruaati value pehle se hi har asli price se kam hai.

### Output ke baare me sawaal

- Ek line: naam, ek space, price.
- Jawab hamesha hota hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Kaju 450, Badam 600, Pista 900   ->  Kaju 450
```

**Kyun ye example?** Sabse sasta item pehla hai. Agar code index `0` se shuru hota hai, to jawab pehle se haath me hai.

```text
Soap 40, Bread 35, Eggs 7   ->  Eggs 7
```

**Kyun ye example?** Prices lagaataar girti hain, isliye `best` ko har kadam par hilna padta hai, aakhri item tak.

```text
Atta 320, Ghee 540, Rice 95, Sugar 48, Dal 130, Salt 48   ->  Sugar 48
```

**Kyun ye example?** Minimum do baar badalta hai, phir baad ka ek item usse barabar ho jaata hai. Ye tie ka niyam jaanchta hai, aur ye bhi ki print hua naam sabse saste item ka hi ho.

Haath se chalane ke liye hum aakhri example lenge.

Kuch observations:

- Hume **har** item dekhna hai. Sabse sasta kahin bhi ho sakta hai.
- Sabse saste item ka **index** rakhne se uska naam aur price saath milte hain.
- Tie par pehla item rukna chahiye, isliye baad wala item `best` ko tabhi badle jab wo **strictly** sasta ho.

### Brute force

Seedha idea do pass leta hai: sabse kam price dhoondho, phir us price wala pehla item dhoondho.

```python
def cheapest_index(cart):
    low = min(it.price for it in cart)
    for i in range(len(cart)):
        if cart[i].price == low:
            return i
```

Ye sahi hai, par cart ko do baar padhta hai.

### Optimal

Ek pass kaafi hai. `best` rakho, ab tak ke sabse saste item ka index. **Ise ek asli item, index `0`, se shuru karo.** Phir har agle item ke liye poochho: kya `cart[i].price < cart[best].price`?

```python
def cheapest_index(cart):
    best = 0
    for i in range(1, len(cart)):
        cur = cart[i].price
        best_price = cart[best].price
        if cur < best_price:
            best = i
    return best
```

Chalo teesre example par haath se chalate hain, index `0` se shuru karke:

- `best = 0`: Atta, `320`.
- `i = 1`: Ghee, `540`. Kya `540 < 320`? Nahi.
- `i = 2`: Rice, `95`. Kya `95 < 320`? Haan. `best = 2`.
- `i = 3`: Sugar, `48`. Kya `48 < 95`? Haan. `best = 3`.
- `i = 4`: Dal, `130`. Kya `130 < 48`? Nahi.
- `i = 5`: Salt, `48`. Kya `48 < 48`? Nahi. `best` `3` hi rehta hai: tie Sugar ko rakhta hai.
- Function `3` lautata hai, aur `main` `Sugar 48` print karta hai.

Ek galat raasta jo dekhna chahiye: bahut log `low = 0` likhte hain aur phir `if (price < low)`. Har price kam se kam `1` hai, isliye condition kabhi true nahi hoti. Code pehle item ka naam price `0` ke saath print karta hai, jo cart me koi price hai hi nahi. **Seekh: minimum ko input ki kisi asli value se shuru karo, ya kisi aisi value se jo har mumkin value se badi ho. Pehla record sabse surakshit chunaav hai.**

> **Note:** Java me `new Item[n]` `n` khaali slots banata hai jinme `null` hota hai, `n` items nahi. Har ek ke liye `cart[i] = new Item(name, price)` likhna padta hai. Khaali slot me `cart[i].price = ...` likhne par `NullPointerException` aata hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `best` index `0`, ek asli item, se shuru hota hai? Haan, price `0` se kabhi nahi.
- Kya tulna strict `<` hai? Haan, isliye tie par pehla item rukta hai.
- Kya loop `n - 1` tak pahunchta hai? Haan.
- Java me kya har slot `new Item(...)` se bhara? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har item, `best` kahan hai, aur kya print hua.

[[visual:cheapest-cart-dry-run]]

### Time complexity kya hai?

Har item par ek tulna, isliye time complexity `O(n)` hai.

### Space complexity kya hai?

Cart `O(n)` leta hai. Search ko `O(1)` extra chahiye.

### Dilchasp observations

- Ye topper wala problem ulta kar diya gaya hai: `>` ban gaya `<`. Loop, index aur tie ka niyam wahi rehte hain.
- Pehle record se shuru karne par "kaafi badi shuruaati value kya hai?" wala sawaal hi khatam ho jaata hai.
- `10^9` tak ki prices `int` me aa jaati hain; bill wala problem prices ko guna karega aur use 64-bit chahiye hoga.

### Aam galtiyan

- Minimum ko `0` se shuru karna, jisse kuch bhi kabhi kam nahi hota.
- `<=` lagana, jisse tie wale items me aakhri jeet jaata hai.
- Java me har item ke liye `new` bhool jaana, jisse `NullPointerException` aata hai.
- Loop ke baad `cart[best].name` ki jagah `cart[i].name` print karna.

### Edge cases jo hamare tests jaanchte hain

Ek item, saari prices barabar, sabse sasta pehla, sabse sasta aakhri, beech me teen items ka tie, `10^9` ki prices, `20` letters wale naam, aur `2·10^4` items.

### Interview follow-ups

- "Sabse sasta aur sabse mehenga dono item lautao." Usi loop me do indexes rakho.
- "Agar cart khaali ho sake to?" Tab koi jawab nahi; `-1` lautao aur bulane wale ko message print karne do.

**Reflection naye idea ko purane se jodta hai: records par minimum wahi chalta-hua-best loop hai jo maximum ka hai, bas chinh ulta hai aur shuruaat ek asli record se hoti hai.**
