## Samasya

**Har order me `n` mithaiyan hain. Packer pehle 12 wale dibbe bharta hai, phir 6 wale, phir har bachi mithai ko ek single cup me rakhta hai. Har order ke liye hume `packOrders(orders)` se chaar ginti (12s, 6s, singles, kul) lautani hain.**

```text
Input          Output
3              2 1 0 3
30 47 5        3 1 5 9
               0 0 5 5
```

`47` mithaiyan: 12 wale `3` dibbe `36` lete hain, to `11` bachti hain. 6 wala `1` dibba `6` leta hai, to `5` cups ke liye `5` bachti hain. Kul `3 + 1 + 5 = 9` dibbe.

## Samasya samjho

Turant code par mat koodo. Kahani hume tareeka pehle hi bata deti hai ("sabse bada dibba pehle"), isliye hamara kaam use dhyaan se padhna aur constraints ke numbers jaanchna hai.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- **Input:** `t`, phir ek line me `t` orders ke size.
- **Output:** `t` lines, har ek me **chaar** numbers: 12s, 6s, singles, kul.
- **Rule 1:** **sabse bada** dibba pehle bharo. Dibbon ka kram maayne rakhta hai.
- **Rule 2:** dibba hamesha bhara hota hai. Aadha dibba nahi.
- **Rule 3:** kul me **har** dibba gina jaata hai, cups bhi.

Dukaan, Kolkata aur tyohaar sajaavat hain. Koi bhi logic likhne se pehle, code ka dhaancha likhte hain:

```cpp
struct Packing { long long dozen, half, single, boxes; };

vector<Packing> packOrders(const vector<long long>& orders) {
    // for every order n: dozen, then half, then single, then the total
}
```

Chaar formulas abhi nahi pata. Par ye pata hai ki hum har order ka ek chhota record lautate hain, aur har record me chaar fields hain.

### Orders ke baare me sawaal

- Kitne orders? **10^4 tak.**
- Kya order `0` ho sakta hai? **Haan**. Tab jawab `0 0 0 0` hai.
- Order kitna bada ho sakta hai? **10^18 tak.**

### Types ke baare me sawaal

- Kya `10^18` `int` me aata hai? **Nahi**. `int` lagbhag `2.1 × 10^9` par ruk jaata hai.
- Kya ye `long long` / `long` me aata hai? **Haan**. Ye lagbhag `9.2 × 10^18` tak jaate hain.
- JavaScript? Normal number sirf lagbhag `9 × 10^15` tak exact hai, isliye hum `BigInt` lete hain.

> **Note:** Java me `1000000000000000000` ko `Integer.parseInt` se padhne par galat number nahi milta: exception aata hai aur program crash ho jaata hai. Constraint `10^18` hi wo line hai jo batati hai ki `nextLong` se padho.

### Output ke baare me sawaal

- Har order ki ek line, single spaces ke saath chaar numbers. Harness hamare records print karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch orders haath se pack karte hain.

```text
n = 30   ->  12s: 2 (24)  left 6   ->  6s: 1  left 0  ->  cups 0  ->  2 1 0 3
```

**Kyun ye example?** 12s ke baad bachi mithaiyan theek ek 6 wala dibba hain. "6 pehle" wali galti isi case ko sabse zyaada galat karti hai.

```text
n = 47   ->  12s: 3 (36)  left 11  ->  6s: 1  left 5  ->  cups 5  ->  3 1 5 9
```

**Kyun ye example?** Isme har tarah ka dibba lagta hai, aur bachi `11` sabse badi bachat hai jo 12 wala dibba chhod sakta hai.

```text
n = 5    ->  12s: 0       left 5   ->  6s: 0  left 5  ->  cups 5  ->  0 0 5 5
```

**Kyun ye example?** Ye dono bade dibbon se chhota hai, isliye sirf cups lagte hain. `0` ginti ek normal jawab hai.

Haath se chalaane ke liye pehla sample lenge: ye teen orders har tarah ki bachat ko dhak lete hain.

Kuch observations:

- "12 ke kitne poore dibbe" poore number wala division hai: `n / 12`.
- "Kitni mithaiyan bachi" remainder hai: `n % 12`. Ye hamesha `0` se `11` hai.
- To bachat me **zyaada se zyaada ek** 6 wala dibba aata hai, aur uske baad cups ke liye `0` se `5` mithaiyan bachti hain.

### Brute force

Sabse seedha idea ek aam greedy packer hai: sizes `12`, `6`, `1` par chalo, aur har ek ke jitne poore dibbe aa sakein utne lo.

```python
for size in [12, 6, 1]:
    counts.append(left // size)
    left -= counts[-1] * size
```

Ye sahi hai aur sizes ki kisi bhi list ke liye chalta hai, jab tak list sabse bade se shuru ho. Hamare teen tay sizes ke liye hum har kadam alag likh sakte hain aur saaf dekh sakte hain ki kya hota hai.

### Optimal

Division aur remainder do baar use karo. Pehle sample par index 0 se shuru karte hain:

- `orders[0] = 30`: `dozen = 30 / 12 = 2`, `rest = 30 % 12 = 6`, `half = 6 / 6 = 1`, `single = 6 % 6 = 0`. Kul `3`.
- `orders[1] = 47`: `dozen = 3`, `rest = 11`, `half = 1`, `single = 5`. Kul `9`.
- `orders[2] = 5`: `dozen = 0`, `rest = 5`, `half = 0`, `single = 5`. Kul `5`.

```python
def pack_orders(orders):
    result = []
    for i in range(len(orders)):
        n = orders[i]
        dozen = n // 12
        rest = n % 12
        half = rest // 6
        single = rest % 6
        result.append((dozen, half, single, dozen + half + single))
    return result
```

Ek galat raasta jo dekhne laayak hai: kuch log 6s pehle pack karte hain, kyunki 6 "pehla dibba hai jo fit hota hai". Tab `30` mithaiyan 6 wale `5` dibbe ban jaati hain, aur 12 wale dibbe kabhi use nahi hote: `2 1 0 3` ki jagah `0 5 0 5`. Kahani ne kaha tha "sabse bada dibba pehle". **Seekh: jab kahani kadamon ka kram deti hai, to wo kram ek rule hai, sajaavat nahi. Use aise example par jaancho jahan doosra kram doosra jawab de.**

## Code likho

Agar examples aur formulas ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `n` aur chaaron ginti 64-bit hain? Haan, `long long` / `long` / `BigInt`.
- Kya hum pehle `12` se aur phir `6` se divide karte hain? Haan.
- Kya `single` `rest` ka remainder hai? Haan, `rest % 6`.
- Kya kul me teeno tarah jude? Haan, `dozen + half + single`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam "sabse bada dibba pehle" aur size ki limit padhne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte hue dekhte hain: har order ke liye 12 wale dibbe, phir bachat ka 6s aur cups me batna dikhta hai.

[[visual:sweet-box-dry-run]]

### Time complexity kya hai?

Har order chaar arithmetic kadam leta hai, isliye `t` orders ke liye Time complexity `O(t)` hai. `n` ka size maayne nahi rakhta, `10^18` bhi.

### Space complexity kya hai?

Lautaye jaane wale records ke liye `O(t)`.

### Dilchasp observations

- `n / k` aur `n % k` milkar `n` ko "poore group" aur "bacha hua" me baant dete hain. Zyaadatar packing aur grouping wali kahaniyan isi jodi tak aa jaati hain.
- Ek jaanch jo hamesha chalti hai: `12 × dozen + 6 × half + single = n`.
- Ek loop jo baar-baar `12` ghataye wo bhi sahi hoga, par `n = 10^18` par kabhi khatam nahi hoga. Division ye ek kadam me karta hai.

### Aam galtiyan

- `n` ko `int` me padhna (Java me crash, C aur C++ me kachra).
- 12s se pehle 6s pack karna.
- Poori bachat ko cups me daal dena: bachi `11` `1` dibba 6 wala aur `5` cups ki jagah `11` cups ban jaati hain.
- Kul me cups bhool jaana.

### Hamare tests kaunse edge cases jaanchte hain

Orders `0` aur `1`, `1` se `12` tak har order, `6`, `12` aur `18` ke theek fit, sabse bada `int` aur usse ek zyaada, aur `10^18` tak ke orders.

### Interview follow-ups

- "Ab 10, 6 aur 1 ke dibbe hain, aur sabse kam dibbe lagao." Ab sabse bada pehle fail hota hai: `12` mithaiyan `10 + 1 + 1` deti hain, yaani `3` dibbe, par `6 + 6` sirf `2` hain. Ye sawaal dynamic programming ki taraf le jaata hai.
- "Har order ke liye sabse kam dibbe print karo." 12, 6 aur 1 ke liye greedy jawab pehle se sabse kam hai.

**Reflection naye idea ko purane se jodta hai: division poore group deta hai, remainder bacha hua deta hai, aur jo kahani "sabse bada pehle" kehti hai wo theek yahi jodi maang rahi hai.**
