## Samasya

**Hume ek array me `n` heights milti hain jiske end par ek khaali box hai, ek jagah `p` jo 1 se ginti hai, aur ek nayi height `x`. `insertAt(a, size, p, x)` ke andar hume jagah `p` se aage ki har height ko ek box right khiskana hai aur khaali jagah me `x` rakhna hai, sab usi array me.**

```text
Input                Output
6                    12 99 30 25 8 40 17
12 30 25 8 40 17
2 99
```

`99` ko 2nd pot hona hai, isliye wo box `1` me jaata hai. Uske baad ke paanchon pots ek-ek box right khisakte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- `a` me `size + 1` boxes hain. Pehle `size` me heights hain; **aakhri box khaali hai**.
- `p` ek **jagah hai jo 1 se ginti hai**, box number nahi. Box `p - 1` hai. Ye zaroori hai.
- Jagah `p` se aage sab kuch **ek box right** jaata hai. Usse pehle ka sab wahi rehta hai.
- Hum `a` ko **in place** badalte hain aur kuch return nahi karte. Harness saare `size + 1` boxes print karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void insertAt(vector<int>& a, int size, int p, int x) {
    int pos = p - 1;
    // move a[pos .. size - 1] one box to the right
    a[pos] = x;
}
```

Aakhri line hume pehle se pata hai. Sawaal sirf ye hai ki bina kuch khoye chhed kaise banayein.

### Bench ke baare me sawaal

- Kya ye khaali ho sakti hai? **Nahi**. Kam se kam 1 pot hota hai, to `size ≥ 1`.
- Kitni lambi ho sakti hai? **10^5 pots tak.**
- Kya do heights barabar ho sakti hain? **Haan**.

### `p` aur `x` ke baare me sawaal

- Sabse chhota `p`? **1**, left end. Tab har pot hilta hai.
- Sabse bada `p`? **`n + 1`**, aakhri pot ke baad. Tab kuch nahi hilta.
- Kya `x` kisi maujooda height ke barabar ho sakta hai? **Haan**. Wo phir bhi theek jagah `p` par jaata hai.

> **Note:** Jab statement "`p`-th" kahe, turant poochho: ginti 0 se hai ya 1 se? Yahan 1 se hai, aur iska jawab loop ka har index badal deta hai.

### Output ke baare me sawaal

- Ek line me `n + 1` numbers. Harness unhe print karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
12 30 25 8 40 17,  p = 2, x = 99  ->  12 99 30 25 8 40 17
```

**Kyun ye example?** Naya pot aage ki taraf jaata hai, isliye paanch pots hilane padte hain. Galti ke kaafi mauke, aur phir bhi itna chhota ki follow ho sake.

```text
5 5 9,  p = 4, x = 1000000        ->  5 5 9 1000000
```

**Kyun ye example?** `p = n + 1`. Kuch nahi hilta; `x` seedha khaali box le leta hai. Yahan hamara loop zero baar chalna chahiye.

```text
1 2 3 4 5,  p = 1, x = 9          ->  9 1 2 3 4 5
```

**Kyun ye example?** `p = 1`. Har pot hilta hai, sabse zyada kaam.

Haath se chalane ke liye hum pehla example lenge.

Kuch observations:

- `x` box `pos = p - 1` me khatam hota hai.
- Boxes `pos .. size - 1` me se har ek agle box me jaata hai, to inme aakhri wala box `size` me pahunchta hai, jo khaali hai.
- Agar hum koi value aise box me daalein jisme abhi zaroori value hai, to wo value kho jaati hai. Isliye moves ka **kram** maayne rakhta hai.

### Brute force

Pehla idea: khiskao hi mat. Teen tukdon se ek nayi list banao.

```python
b = []
for i in range(p - 1):
    b.append(a[i])
b.append(x)
for i in range(p - 1, n):
    b.append(a[i])
```

Ye sahi hai aur `O(n)` hai, par isme size `n + 1` ka doosra array lagta hai, jabki `a` me pehle se wo khaali box hai jo hume chahiye. Chalo `a` ke andar hi khiskaate hain.

### Optimal

Pehle kaunsi value hile? Khaali box **right end** par hai, isliye aakhri height bina kisi ko nuksaan pahunchaye usme ja sakti hai. Phir uska purana box khaali hai, aur usse pehle wali height wahan ja sakti hai. Hum **end se `pos` ki taraf** chalte hain:

```python
def insert_at(a, size, p, x):
    pos = p - 1
    for i in range(size, pos, -1):
        a[i] = a[i - 1]
    a[pos] = x
```

Chalo `12 30 25 8 40 17 _` par haath se chalate hain, jahan `size = 6`, `p = 2`, to `pos = 1`. `_` khaali box hai. Hum sabse upar wale index `i = 6` se shuru karte hain:

- `i = 6`: `a[6] = a[5] = 17`. Ab `12 30 25 8 40 17 17`.
- `i = 5`: `a[5] = a[4] = 40`. Ab `12 30 25 8 40 40 17`.
- `i = 4`: `a[4] = a[3] = 8`. Ab `12 30 25 8 8 40 17`.
- `i = 3`: `a[3] = a[2] = 25`. Ab `12 30 25 25 8 40 17`.
- `i = 2`: `a[2] = a[1] = 30`. Ab `12 30 30 25 8 40 17`.
- `i = 1` `> pos` nahi hai, to loop ruk jaata hai. `a[1] = 99`.

Jawab `12 99 30 25 8 40 17` hai. Beech ke har kadam me ek value do baar dikhti hai; ye theek hai, kyunki left wali copy agle kadam me overwrite ho jaati hai.

Ek galat raasta jo dekhna chahiye: "Kyun na left se khiskayein, `for i from pos up: a[i + 1] = a[i]`?" Pehla kadam box `2` me `30` likhta hai aur `25` ko hilne se pehle hi **mita** deta hai. Agla kadam wahi `30` phir copy karta hai, aur hum `12 99 30 30 30 30 30` par khatam karte hain. Doosri galti hai `p` ko hi box number maan lena: `99` box `2` me jaata hai, ek jagah zyada door, aur `p = n + 1` par code array ke end ke paar likhta hai. **Seekh: chhed banane ke liye end se khiskao, aur 1-based jagah ko upar hi ek baar `- 1` se box me badlo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `pos = p - 1` ek baar nikaalte hain? Haan.
- Kya `i` `size` se, yaani khaali box se, shuru hota hai, `size - 1` se nahi? Haan.
- Kya loop `pos` se pehle rukta hai (`i > pos`)? Haan.
- `p = size + 1` par kya loop zero baar chalta hai? Haan, `size > size` false hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: values ek-ek karke right khisakti hain, phir `99` chhed me girta hai.

[[visual:insert-position-dry-run]]

### Time complexity kya hai?

Loop `size - pos` values hilaata hai, `p = 1` par zyada se zyada `n`. To time complexity `O(n)` hai. End par insert, `p = n + 1`, `O(1)` hai.

### Space complexity kya hai?

`O(1)` extra: sirf `pos` aur `i`. Khaali box hume diya gaya tha.

### Dilchasp observations

- Shift ki disha chhed ke peeche chalti hai: right me jagah banani ho to right se shuru karo.
- Khiskaate waqt ek value thodi der ke liye do baar dikhti hai. Ye normal beech ki halat hai, bug nahi.
- Aage ki taraf insert sabse dheema case hai. Isiliye beech me kai inserts ke liye arrays dheeme hain.

### Aam galtiyan

- Left se khiskana, jisse ek value har box me copy ho jaati hai.
- `size - 1` se shuru karna, jisse aakhri height overwrite hoti hai aur khaali box khaali hi rehta hai.
- `p - 1` bhoolna.
- Aise program me `size++` bhoolna jo insert ke baad bhi array use karta hai.

### Edge cases jo hamare tests jaanchte hain

`p = 1`, `p = n`, `p = n + 1`, 1 pot wali bench, har height barabar, padosiyon ke barabar `x`, aur `p = 1` ke saath `10^5` pots wali benches.

### Interview follow-ups

- "`x` ko aise daalo ki sorted bench sorted hi rahe." Pehle `x` se badi pehli height dhoondho; wahi jagah hai. Phir wahi shift.
- "Kai pots daalo." Har insert `O(n)` hai, to `q` inserts `O(n · q)` lete hain. Aage ke structures ise theek karte hain.

**Reflection naye idea ko purane se jodta hai: insert wahi rotate-by-one wala shift hai jo hum jaante hain, bas `p` ke baad ke boxes tak, aur end se kiya gaya.**
