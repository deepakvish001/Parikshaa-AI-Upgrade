## Samasya

**Har receipt line "item qty price" hai, jisme price ke theek do decimals hain. Total ko paise me ek integer ki tarah print karo, phir wahi total rupees me theek do decimals ke saath. Jawab bilkul sahi hona chahiye, isliye price ko text ki tarah padhte hain, decimal number ki tarah nahi.**

```text
Input              Output
4                  41725
rice 2 45.50       417.25
dal 1 120.00
soap 3 32.75
milk 4 27.00
```

Lines ki keemat `9100`, `12000`, `9825` aur `10800` paise hai. Inka jod `41725` paise hai, jo `417.25` rupees hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye revision problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. "Exact" aur "dot ke baad do digits" hi ishaara hain: decimal number type exact nahi hota.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **lines** milti hain, har ek me teen words: item ka naam, quantity aur price.
- Price me **dot ke baad theek do digits** hain. To `45.50` matlab `4550` paise, ek poori sankhya.
- Line ka total **qty guna price** hai, aur jawab **lines ka jod** hai.
- Total **do baar** print hota hai: paise ki tarah, aur rupees ki tarah **do digit wale paise** ke saath.

Poora program hum khud likhte hain, to pehle uska dhaancha likh lete hain:

```cpp
int main() {
    // read n
    // for each line: read item, qty and the price as a string
    //     turn the price string into whole paise
    //     add qty * paise to a 64-bit total
    // print total, then total / 100, a dot, and total % 100 with two digits
    return 0;
}
```

### Input ke baare me sawaal

- Price kitna bada ho sakta hai? **100000.00 tak**, yaani `10^7` paise tak.
- Ek line kitni badi ho sakti hai? `1000 · 10^7 = 10^10` paise. Ye `int` ki had se zyada hai.
- Aur poori receipt? `2·10^4` lines, to `2·10^14` paise tak. Hume `long long` / `long` chahiye.
- Kya price `0.00` ho sakta hai? **Haan**. Tab line kuch nahi jodti.

### Output ke baare me sawaal

- Line 1 ek saada integer hai, paise.
- Line 2 rupees, ek dot aur **do** digits hai: `55.05`, kabhi `55.5` nahi.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
rice 2 45.50     ->  9100 paise
```

**Kyun ye example?** Seedha case: `45.50` matlab `4550` paise, guna 2.

```text
salt 1 0.29      ->  29 paise
```

**Kyun ye example?** Ye aasan lagta hai, par `double` `0.29` ko bilkul sahi nahi rakh sakta. Wo kuch `0.28999999999999998` jaisa rakhta hai. 100 se guna karke fraction kaato, to `28` milta hai.

```text
pen 5 10.01, toffee 4 0.50, eraser 1 3.00   ->  5505 paise  ->  55.05
```

**Kyun ye example?** Total ka paise wala hissa `5` hai. Ise `05` print karna hai, warna bill kehta hai 55 rupees 50 paise.

Kuch observations:

- Do decimals wala paisa asal me **paise ki ek poori sankhya** hai. Poori sankhyaayein exact hoti hain.
- Price pehle se text hai. Text ko number banana digit loop hai: `x = x * 10 + (c − '0')`.
- Paise wala hissa hamesha dot ke baad ke theek do characters hain.

### Brute force

Ek seedha idea jo phir bhi exact hai: dot hata kar paise lo, phir price ko `qty` baar jodo, ek-ek unit karke, jaise cashier karta.

```python
paise = int(price.replace(".", ""))
for _ in range(qty):
    total += paise
```

Ye sahi hai. Par receipt me `2·10^4` lines ho sakti hain aur har line me 1000 tak units, to ye `2·10^7` tak jod karta hai jahan har line par ek guna kaafi hai.

### Optimal

Lines par ek pass. Har price ke liye:

1. Dot dhoondho.
2. `rupees = 0`, phir dot se pehle ke characters par digit loop.
3. `paise = 10 · (dot ke baad pehla digit) + (doosra digit)`.
4. `price_paise = rupees · 100 + paise`.

Phir `total += qty · price_paise`, 64 bits me. Ant me `total` print karo, phir `total / 100`, ek dot aur `total % 100`, aur 10 se kam ho to aage `0` jodo.

Chalo pehle sample par haath se chalate hain, line 0 se shuru karke:

- `45.50`: rupees `45`, paise `50`, to `4550`. `total = 2 · 4550 = 9100`.
- `120.00`: `12000`. `total = 21100`.
- `32.75`: `3275`. `total = 21100 + 9825 = 30925`.
- `27.00`: `2700`. `total = 30925 + 10800 = 41725`.
- `41725` print karo, phir `417` aur `25`: `417.25`.

> **Note:** C++ aur Java me `qty * pricePaise` uske operands ke type me nikalta hai. Agar dono `int` hain, to guna `long long` total tak pahunchne se **pehle** hi overflow ho jaata hai. Kam se kam ek ko 64-bit banao.

Ek galat raasta jo dekhna chahiye: pehla idea aksar `double price; cin >> price; total += qty * price;` hota hai aur phir `(long long)(total * 100)`. Ye kai machines par samples pass kar leta hai. Phir `0.29` ya `1.15` wali receipt aati hai, aur paise ka total ek kam aata hai, kyunki `0.29 · 100` asal me `28.999…` hai aur cast use `28` kar deta hai. **Seekh: jab jawab exact chahiye, to paisa poore paise me rakho, aur price ko text ki tarah padho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya price string ki tarah padha, `double` ki tarah nahi? Haan.
- Kya total `long long` / `long` hai, aur kya guna bhi 64-bit hai? Haan.
- Kya output ke paise wale hisse me hamesha do digits hain? Haan, 10 se kam par aage `0` judta hai.
- Total `0` ho to kya `0` aur `0.00` print hota hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har price paise banta hai, aur total badhta hai.

[[visual:shop-receipt-total-dry-run]]

### Time complexity kya hai?

Har price me zyada se zyada 9 characters hain, to har line `O(1)` hai aur kul Time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: ek total aur abhi ki line.

### Dilchasp observations

- Input pehle se exact value text me deta hai. Use `double` banana hi use kho deta hai.
- Sabse chhoti unit (paise) me kaam karne se decimal wali samasya integer wali ban jaati hai.
- Print karna parse karne ka ulta hai: `/ 100` se rupees, `% 100` se paise.

### Aam galtiyan

- Price ko `double` ki tarah parse karna.
- `55.05` ki jagah `55.5` print karna.
- `int` total ya `int` guna jo overflow ho jaaye.
- `0.00` ka price ya 0 ka total bhool jaana.

### Edge cases jo hamare tests jaanchte hain

Aise prices jinhe `double` theek se nahi rakhta (`0.29`, `1.15`, `0.57`), aise totals jinka paise wala hissa 10 se kam hai, `0.00` ke prices, har price `0.00`, ek akeli line, har line par sabse bada price sabse badi quantity ke saath, aur 20,000 lines.

### Interview follow-ups

- "Agar prices me teen decimals hote to?" Wahi idea, `1/1000` rupee ki units me.
- "Agar total `10^18` se aage ja sakta to?" Numbers ko strings ki tarah, digit-dar-digit jodo, long addition jaisa.

**Reflection naye idea ko purane se jodta hai: jo digit loop string se bada number padhta hai, wahi paisa bhi bilkul sahi padhta hai, bas paise me gino.**
