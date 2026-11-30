## Samasya

**Hume `n` dinon ki sales milti hai. Hume function `totalSales(a)` se unka total lautana hai, aur ye total 32-bit `int` ki seema se kahin bada ho sakta hai.**

```text
Input                          Output
6                              49600
4500 0 12000 7800 300 25000
```

`4500 + 0 + 12000 + 7800 + 300 + 25000 = 49600`. Day 2 par kuch nahi bika, isliye wo kuch nahi jodta.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ek sawaal, "jawab kitna bada ho sakta hai?", data type tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai, yaani **dinon ki ginti**, aur phir `n` **sales numbers**, har din ka ek.
- Hume **ek number lautana hai**: un sabka sum. Print harness karta hai.
- **Har din ginti me aata hai**, day 1 aur aakhri din bhi. Ek sira chhoot jaana sabse aam galti hai.
- Jawab **bahut bada** ho sakta hai. Is problem ka zaroori hissa yahi hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long totalSales(const vector<long long>& a) {
    long long total = 0;
    // add every box of a to total
    return total;
}
```

Loop abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array `a`), bahar kya aata hai (ek 64-bit number), aur total kahan se shuru hota hai.

### Dinon ke baare me sawaal

- Kya ek bhi din na ho, aisa ho sakta hai? **Nahi**. Kam se kam 1 din hota hai.
- Kitne din? **10^5 tak.**
- Kya kram se fark padta hai? **Nahi**. Kisi bhi kram me jodo, total wahi aata hai.

### Sales ke baare me sawaal

- Kya sale 0 ho sakti hai? **Haan**. Dheeme din kuch nahi bikta.
- Kya sale negative ho sakti hai? **Nahi**.
- Ek sale kitni badi? **10^9 tak.** Ye `int` me aa jaati hai, jo `2147483647` tak jaata hai.

### Output ke baare me sawaal

- Total kitna bada ho sakta hai? **10^5 · 10^9 = 10^14 tak.** Ye `int` me **nahi** aata. C++ me `long long` aur Java me `long` chahiye. Python ke integers khud badhte hain, aur JavaScript me `Number` lagbhag `9 · 10^15` tak exact hai, isliye `10^14` safe hai.

> **Note:** "Har value fit hoti hai, to sum bhi fit hoga" ek jaal hai. Type chunne se pehle hamesha sabse badi value ko sabse badi ginti se guna karo.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
4500 0 12000 7800 300 25000   ->  49600
```

**Kyun ye example?** Ek normal mahina: alag-alag numbers, ek zero wala din, kuch bahut bada nahi. Haath se jod sakte hain.

```text
1000000000                    ->  1000000000
```

**Kyun ye example?** Sirf ek din. Pehla din hi aakhri din hai, isliye jo loop ek box pehle shuru ya khatam ho, wo `0` print karta hai.

```text
1000000000 1000000000 1000000000   ->  3000000000
```

**Kyun ye example?** Sirf teen din, phir bhi total `2147483647` se bada ho gaya. `int` total ko todne wala ye sabse chhota tarah ka test hai.

Haath se chalane ke liye hum pehla example lenge. Isme chhe din hain, pattern dekhne ke liye kaafi, aur itna chhota ki dimaag me rah sake.

Kuch observations:

- Jawab **har** box par nirbhar hai, isliye saare `n` box dekhne padenge. `O(n)` se behtar nahi ho sakta.
- Sum ek-ek kadam me banta hai: day `k` ke baad ka total = day `k - 1` ke baad ka total + day `k`.
- Kisi din se pehle total `0` hai. Sum ke liye yahi seedha shuruaat hai.

### Brute force

Sabse seedha idea wahi hai jo dukaandaar kaagaz par karta hai: din ek-ek karke padho aur saath me running total rakho.

```python
total = 0
day = 1
while day <= n:
    total = total + int(data[day])
    day += 1
```

Ye sahi hai, aur pehle se tez bhi. Par ye din `1` se ginta hai jabki array ke box `0` se shuru hote hain, isliye ye input list ko khiske hue index se padhta hai. Jo function array leta hai, usme shuru se hi box me ginna chahiye.

### Optimal

Hum lesson ka **sum pattern** lete hain: `total = 0` se shuru karo, `i` ko `0` se `n - 1` tak chalao, aur har baar `a[i]` jodo.

```python
def total_sales(a):
    total = 0
    for i in range(len(a)):
        total += a[i]
    return total
```

C++ aur Java me yahi loop `for (int i = 0; i < n; i++) total += a[i];` hai, jahan `total` `long long` ya `long` hai. Chalo `4500 0 12000 7800 300 25000` par haath se chalate hain, index 0 se:

- `i = 0`: `total = 0 + 4500 = 4500`.
- `i = 1`: `total = 4500 + 0 = 4500`. Zero wala din kuch nahi badalta.
- `i = 2`: `total = 4500 + 12000 = 16500`.
- `i = 3`: `total = 16500 + 7800 = 24300`.
- `i = 4`: `total = 24300 + 300 = 24600`.
- `i = 5`: `total = 24600 + 25000 = 49600`. Ab `i` `6` ban jaata hai, aur `i < 6` false hai, to loop ruk jaata hai.

Jawab `49600` hai.

Ek galat raasta jo dekhna chahiye: hum `int total = 0;` likhte hain kyunki har sale `int` me aa jaati hai. Pehle sample par ye chal jaata hai. `1000000000 1000000000 1000000000` par asli total `3000000000` hai, par `int` use rakh nahi sakta. Java me ye ghoom kar `-1294967296` print karta hai. C++ me signed overflow undefined behaviour hai, to jo print ho us par bharosa bhi nahi kar sakte. **Seekh: type sabse bade mumkin jawab se chuno, sabse badi akeli value se nahi.**

Doosra galat raasta: loop `i = 1` se shuru karna, jaise box 0 kuch khaas ho. Tab day 1 kabhi nahi judta. Pehle sample par `49600` ki jagah `45100` aata hai, theek `a[0] = 4500` kam.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `total` 64-bit type (`long long` / `long`) hai? Haan.
- Kya `total` `0` se shuru hota hai? Haan.
- Kya loop `0` se shuru hota hai aur `i < n` tak chalta hai, taaki dono sire jude? Haan.
- Kya hum `total` lautate hain, function ke andar print nahi karte? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam jawab ke size ke baare me sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par kadam-kadam dekhte hain: kaunsa box judta hai aur total kaise badhta hai.

[[visual:sum-of-sales-dry-run]]

### Time complexity kya hai?

Loop har din ke liye ek baar chalta hai aur har kadam ek jod hai, isliye Time complexity `O(n)` hai. Input padhna bhi `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: total ke liye ek variable. Array khud input hai.

### Dilchasp observations

- Sum ek running total hai: kadam `i` ke baad `total` ki value pehle `i + 1` dinon ka sum hai.
- Sum me zero nuksaan nahi karte. Ye achha test hain ki kuch chhoota ya do baar to nahi juda.
- Data type hal ka hissa hai. Loop har bhasha me ek jaisa hai; sirf C++ aur Java me 64 bits ke baare me sochna padta hai.

### Aam galtiyan

- `int` total. Chhote tests pass karta hai aur jaise hi sum `2147483647` ke paar jaaye, fail ho jaata hai.
- Loop `1` se shuru karna, jo day 1 chhod deta hai.
- `long long total = a[0] + a[1] + ...` haath se likhna, ya der se cast karna: C++ me `int x = 1000000000; long long s = x + x;` value `s` tak pahunchne se pehle hi overflow ho jaati hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek din `0` ke saath, ek din `1000000000` ke saath, saare zero, total theek `2147483647` aur theek `2147483648`, badi sale pehle ya aakhri din, aur `100000` dinon tak ke lambe inputs.

### Interview follow-ups

- "Average sale bhi print karo." 64-bit total ko `n` se bhaag do, aur interviewer se tay karo ki neeche round karna hai ya decimal rakhna hai.
- "Agar sales 10^18 tak ho sakti to?" Tab 64 bits bhi overflow ho sakte hain, aur big-number type ya modulus chahiye hoga.

**Reflection se seekh purane idea se judti hai: sum ek aisa loop hai jo tum pehle se jaante ho, bas ek sawaal ke saath ki jawab kitna bada ho sakta hai.**
