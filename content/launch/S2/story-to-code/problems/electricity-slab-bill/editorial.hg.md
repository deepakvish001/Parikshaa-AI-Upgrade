## Samasya

**Har meter `u` units dikhata hai. Pehle 100 units 3 prati unit, agle 200 units 5 prati unit, 300 ke baad ka har unit 8 ka, aur har meter fixed 50 jodta hai. Hume `allBills(units)` se har meter ka bill lautana hai, ek helper `billFor(u)` ki madad se.**

```text
Input                     Output
6                         170 350 750 1350 2550 6950
40 100 180 300 450 1000
```

180 units ke liye: `100` units rate `3` par aur `80` units rate `5` par, to `300 + 400 + 50 = 750`.

## Samasya samjho

Turant code par mat koodo. Slab wali kahani aasan dikhti hai, par zyaadatar galat jawab ek rule ko jaldi me padhne se aate hain. Isliye pehle input, output aur rules nikaalte hain.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- **Input:** `n`, phir ek line me `n` readings.
- **Output:** ek line me `n` bills, **usi kram** me.
- **Rule 1:** har rate **sirf apne slab ke andar ke units** ke liye hai. Ye zaroori hai: 180 units sab 5 par charge nahi hote.
- **Rule 2:** slabs hain units `1..100`, `101..300` aur `301` se aage.
- **Rule 3:** fixed `50` **har** bill me judta hai, `0` units wale bill me bhi.

Market ki gali, aata chakki aur clerk sajaavat hain. Koi bhi logic likhne se pehle, code ka dhaancha likhte hain:

```cpp
long long billFor(long long u) {
    // 50 + the units in slab 1 at 3 + slab 2 at 5 + slab 3 at 8
}

vector<long long> allBills(const vector<long long>& units) {
    // one call of billFor for every meter
}
```

Formula abhi nahi pata. Par ye pata hai ki kaam do hisson me bantta hai: ek meter ke liye ek chhota function, aur sab meters ke liye ek loop.

### Meters ke baare me sawaal

- Kya list khaali ho sakti hai? **Nahi**. Kam se kam 1 meter.
- Kitne? **5 · 10^4 tak.**

### Readings ke baare me sawaal

- Kya reading `0` ho sakti hai? **Haan**. Tab bill sirf `50` hai.
- Kitni badi? **10^9 tak.**
- Kya bill `int` me aata hai? **Nahi**. `8 × 10^9` `2.1 × 10^9` se kaafi upar hai.

> **Note:** Type chunne se pehle hamesha sabse badi value ko sabse badi rate se guna karo. Yahan `8 × 10^9` batata hai ki bill C++ me `long long` aur Java me `long` hona chahiye.

### Output ke baare me sawaal

- Ek line, single spaces. Harness wo array print karta hai jo `allBills` lautata hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch readings haath se, slab-ba-slab, hal karte hain.

```text
u = 40    ->  3*40                    + 50 = 170
```

**Kyun ye example?** Sab kuch pehle slab ke andar rehta hai. Shuru karne ke liye sabse aasan case.

```text
u = 180   ->  3*100 + 5*80            + 50 = 750
```

**Kyun ye example?** Ye ek edge paar karta hai. Ye dikhata hai ki sirf 100 ke upar ke 80 units oonchi rate dete hain.

```text
u = 300   ->  3*100 + 5*200           + 50 = 1350
u = 301   ->  3*100 + 5*200 + 8*1     + 50 = 1358
```

**Kyun ye example?** Ye theek doosre edge par baithe hain. Ek unit aur, aur hum teesre slab me pahunch jaate hain, aur bill theek `8` badhta hai.

Haath se chalaane ke liye pehla sample lenge. Isme har slab me ek reading hai aur do readings theek edges par hain (`100` aur `300`).

Kuch observations:

- Slab 1 me `min(u, 100)` units aate hain.
- Slab 2 me `min(u, 300) - 100` units aate hain, par sirf jab `u > 100`.
- Slab 3 me `u - 300` units aate hain, par sirf jab `u > 300`.
- Teeno hisse milkar `u` banate hain. Ye ek muft ki jaanch hai.

### Brute force

Sabse seedha idea kahani ki nakal karta hai: har meter ke liye slabs par kram se chalo. Bache units me se jitne slab me aa sakte hain utne lo, unka paisa lagao, aur agle slab par jao.

```python
slabs = [(100, 3), (200, 5), (10**18, 8)]
for size, rate in slabs:
    take = size if left > size else left
    bill += take * rate
    left -= take
```

Ye sahi hai aur bill ki tarah hi padhta hai. Par ye edges ko ek loop ke andar chhupa deta hai, aur slab list sahi banani padti hai. Kyunki sirf teen slabs hain, chalo har ek ko alag se likhte hain.

### Optimal

Teeno slab hisse seedhe likho. Pehle sample par index 0 se shuru karte hain:

- `units[0] = 40`: `3 × 40 + 50 = 170`.
- `units[1] = 100`: `3 × 100 + 50 = 350`. Slab 2 khaali hai, kyunki `100 > 100` false hai.
- `units[2] = 180`: `300 + 5 × (180 - 100) + 50 = 750`.
- `units[3] = 300`: `300 + 5 × 200 + 50 = 1350`.
- `units[4] = 450`: `300 + 1000 + 8 × 150 + 50 = 2550`.
- `units[5] = 1000`: `300 + 1000 + 8 × 700 + 50 = 6950`.

```python
def bill_for(u):
    bill = 50
    bill += 3 * min(u, 100)
    if u > 100:
        bill += 5 * (min(u, 300) - 100)
    if u > 300:
        bill += 8 * (u - 300)
    return bill
```

Ek galat raasta jo dekhne laayak hai: pehli koshish aksar top slab dhoondhti hai aur **saare** units usi rate par charge karti hai. `180` ke liye isse `5 × 180 + 50 = 950` aata hai, `750` ki jagah. Doosri fisalan hai "doosra slab unit 101 se shuru hota hai, to 101 ghatao". Par units `101` se `180` tak `180 - 100 = 80` units hain, `79` nahi. Wo bill `5` kam aata hai. **Seekh: `a + 1` se `b` tak ke units ki range me ginti `b - a` hai. Sabse chhote case par jaancho: akela unit `101` `101 - 100 = 1` unit hai.**

## Code likho

Agar examples aur formula ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har meter ke liye `50` juda, `0` units par bhi? Haan, bill `50` se shuru hota hai.
- Kya slab 2 `min(u, 300) - 100` use karta hai, taaki wo kabhi `200` se zyaada na rakhe? Haan.
- Kya har guna 64 bits me hai? Haan, `u` `long long` hai.
- Kya `allBills` har meter ke liye ek baar `billFor` call karta hai aur kram bachata hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam units ko slabs me baantne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte hue dekhte hain: har meter ke liye teeno slab hisse aur `bills` me jaane wala bill dikhta hai.

[[visual:electricity-slab-dry-run]]

### Time complexity kya hai?

`billFor` ek tay maatra ka kaam karta hai, isliye wo `O(1)` hai. Loop use `n` baar call karta hai, isliye Time complexity `O(n)` hai.

### Space complexity kya hai?

Lautaye jaane wale bills ke array ke liye `O(n)`. Khud `billFor` `O(1)` use karta hai.

### Dilchasp observations

- Slab bill tukdon ka jod hai, har slab ka ek tukda. Har tukda `rate × slab ke andar ke units` hai.
- `min` tukde ko slab ke size par rok deta hai, aur `if` khaali tukde ko negative hone se bachata hai.
- Bill dheere-dheere badhta hai: ek unit aur `3`, `5` ya `8` jodta hai, kabhi chhalaang nahi.

### Aam galtiyan

- Saare units ko pahunche hue top rate par charge karna.
- Slab ko `u - 100` ki jagah `u - 101` ginna.
- Bill ko 32-bit `int` me rakhna: lagbhag `2.7 · 10^8` units se `8 × (u - 300)` ghoom jaata hai.
- `0` dikhane wale meter ke liye fixed `50` bhool jaana.

### Hamare tests kaunse edge cases jaanchte hain

Readings `0` aur `1`, edges `100` aur `300` ke dono taraf, wo reading jahan bill `2^31 - 1` paar karta hai, sabse badi reading `10^9`, aur `5 · 10^4` meters.

### Interview follow-ups

- "Office ek chautha slab jodta hai." Slabs ko sizes aur rates ke array me rakho aur brute-force wala loop use karo; ab wo kaam aata hai.
- "Bill diya hai, units nikaalo." Bill `u` ke saath badhta hai, isliye hum slabs ko sabse saste se ek-ek karke ulta kar sakte hain.

**Reflection naye idea ko purane se jodta hai: slab bas ek range hai, aur `a + 1` se `b` tak ki range ki ginti hamesha `b - a` hoti hai.**
