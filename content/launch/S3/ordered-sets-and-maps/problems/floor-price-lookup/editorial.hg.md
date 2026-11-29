## Samasya

**Ek dukaan me `n` items hain, har ek ki ek price. Phir `q` customers ek ek budget batate hain. Har budget ke liye wo sabse badi price print karo jo budget se zyada na ho, ya `NONE` agar har item mehenga hai.**

```
Input:
6 5
250 80 499 120 80 999
300 79 1000 120 500

Output:
250
NONE
999
120
499
```

300 ke budget me zyada se zyada 250 wala item aata hai. 79 ka budget sabse saste item, 80, se bhi kam hai.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** "Budget se zyada na ho" ka matlab hai **chhota ya barabar**. Theek 120 ka budget 120 wala item le sakta hai. Ye prices ke beech budget ka floor hai.

Statement ko tod kar dekho:

- **Prices** kabhi nahi badaltin. 2 items ki price same ho sakti hai.
- **Har budget** poochhta hai: `≤ b` wali prices me sabse badi kaunsi hai?
- **Koi price fit nahi hoti** jab har price `b` se badi ho. Tab `NONE` print karo.

Hal ka dhaancha:

```
prices -> a sorted set -> for each budget, step to the last price <= b
```

### Input ke sawaal

- Kitni prices aur budgets? **Dono 1 se 4 · 10^4.**
- Kitne bade? **1 se 10^9.** Ye 32-bit `int` me aa jata hai, aur hum values sirf compare karte hain, kabhi jodte nahi.
- Kya prices sorted hain? **Nahi.** Wo dukaan ke order me aati hain.

### Output ke sawaal

- Har budget ke liye ek line, budgets ke order me: ek price, ya shabd `NONE`.

## Hal tak pahuncho

Chalo kuch budgets haath se answer karte hain.

**Example 1:** upar wala sample → `250`, `NONE`, `999`, `120`, `499`.

**Kyun ye example?** Isme 2 prices ke beech ka budget (300), sabse neeche ka budget (79), sabse upar ka budget (1000) aur ek price ke barabar budget (120) hai.

**Example 2:** prices `1000000000`, budgets `999999999` aur `1000000000` → `NONE`, `1000000000`.

**Kyun ye example?** Ye sabse badi value hai, aur ye `≤` ko `<` se alag jaanchta hai. 1 rupaya kam wale budget ko kuch nahi milta.

**Example 3:** prices `5 5 5`, budgets `4 5 6` → `NONE`, `5`, `5`.

**Kyun ye example?** Saare items ek hi daam ke hain. Repeats se farak nahi padta: hume bas ye jaanna hai ki kaunsi prices maujood hain.

Observations:

- Agar prices sorted hotin, to jawab pehli `> b` price se theek pehle wali price hoti.
- Sorted set hume ye kadam seedha deta hai, har budget par O(log n) me.

### Brute force

Har budget ke liye har price dekho aur fit hone wali sabse badi rakho.

```
for each budget b:
    best = NONE
    for each price x:
        if x <= b and x > best: best = x
    print best
```

Ye sahi hai, par iski keemat O(n · q) hai. Limits par ye 4 · 10^4 · 4 · 10^4 = 1.6 · 10^9 comparisons hai. Python me isme seconds nahi, minutes lagte hain.

### Optimal

Prices ko ek baar ordered set me daalo, phir har budget ka floor usse poochho.

```
shelf = ordered set of all prices
for each budget b:
    f = the largest element <= b in shelf
    print f, or NONE if there is none
```

Set banana O(n log n) hai, aur har sawaal O(log n). Poora program O((n + q) log n) hai.

Ye 2 bhashayein "floor" ko bahut alag tarah likhti hain.

- **Java:** `TreeSet<Integer>` me `floor(b)` (sabse bada `≤ b`), `lower(b)` (sabse bada `< b`), `ceiling(b)` (sabse chhota `≥ b`) aur `higher(b)` (sabse chhota `> b`) hain. Har ek `Integer` lautata hai, aur **`null`** jab aisa element nahi hota.
- **C++:** `set<int>` me sirf 2 searches hain. `lower_bound(b)` pehla element `≥ b` hai, aur `upper_bound(b)` pehla element `> b`. Dono iterator lautate hain, aur `end()` jab koi nahi hota. Floor `upper_bound(b)` se theek **pehle** wala element hai. Agar `upper_bound(b)` `begin()` hai, to kuch fit nahi hota.

```
auto it = shelf.upper_bound(b);
if (it == shelf.begin()) NONE; else answer = *prev(it);
```

Sample par check karo. Set hai 80, 120, 250, 499, 999. Budget 300 ke liye `upper_bound(300)` 499 par point karta hai, aur 1 kadam peeche 250 hai. 120 ke liye `upper_bound(120)` khud 120 ko chhod kar 250 par point karta hai, to 1 kadam peeche 120 hai: barabar prices fit hoti hain. 79 ke liye `upper_bound(79)` pehle se `begin()` hai, to hum peeche jaaye bina `NONE` print karte hain.

Ab lalchaane wala galat mod. Naam `lower_bound` sunne me "b ke neeche ki seema" lagta hai, to student likhta hai `*shelf.lower_bound(b)`. **Lekin ye galat jawab deta hai!** `lower_bound` **upar** jata hai: ye pehli price `≥ b` hai. 300 ke budget ke liye ye 499 lautata hai, aisa item jiske paise customer ke paas nahi hain. 1000 ke liye ye `end()` lautata hai, aur program `NONE` print karta hai jahan 999 sahi tha.

> **Note:** C++ me `lower_bound` Java ka `ceiling` hai, aur `upper_bound` Java ka `higher`. Java ka `floor` chahiye to `upper_bound` lo aur 1 kadam peeche jao. Java ka `lower` chahiye to `lower_bound` lo aur 1 kadam peeche jao. Peeche jaane se pehle hamesha `begin()` check karo.

Doosra galat mod Java me hai. `floor` ek `Integer` lautata hai, aur student likhta hai `int best = shelf.floor(b);`. Ye compile ho jata hai, kyunki Java `Integer` ko khud `int` me unbox kar deta hai. Jab budget 79 hai, `floor` `null` lautata hai, aur `null` ko unbox karna `NullPointerException` throw karta hai. Program pehle sample par runtime error ke saath crash hota hai.

> **Note:** `floor`, `ceiling`, `lower` aur `higher` ka result `Integer` me rakho, use `null` se compare karo, aur tabhi number ki tarah use karo. Yahi baat `TreeMap.floorKey` aur uske saathiyon par bhi lagti hai.

## Code likho

Pehle sanity checks:

- Kya price ke barabar budget ko wahi price milti hai?
- Kya sabse sasti price se kam budget `NONE` print karta hai, bina crash ke?
- Kya sabse mehngi price se upar ka budget sabse mehngi price paata hai?

[[code-tabs]]

C++ `upper_bound` aur `prev` ke saath `set<int>` use karta hai. Java `floor` aur `null` check ke saath `TreeSet<Integer>` use karta hai. Python aur JavaScript me sorted set nahi hai, par prices kabhi nahi badaltin, to binary search wali sorted list wahi kaam karti hai: Python ka `bisect_right(prices, b)` `≤ b` wali prices ginta hai. C `qsort` se sort karta hai aur wahi binary search haath se likhta hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain. Set me 5 alag prices hain: 80, 120, 250, 499 aur 999.

[[visual:floor-price-dry-run]]

**Time complexity:** O((n + q) log n): set banane ke liye n inserts, phir har budget par 1 search. Brute force O(n · q) tha.

**Space complexity:** set ke liye O(n).

Dilchasp observations:

- **Sorted set "sabse paas" wale sawaalon ka jawab deta hai, sirf "kya wo hai?" ka nahi.** Hash set sab kuch dekhe bina 300 se neeche ki sabse badi price nahi dhoondh sakta.
- **Har padosi search lower_bound ya upper_bound hai, shayad 1 kadam peeche ke saath.** Java ke 4 naam aur unke C++ roop ek table ki tarah yaad karo.
- **Java ka null "kuch nahi mila" ka signal hai.** Use C++ ke `end()` ki tarah samjho: value use karne se pehle check karo.

Aam galtiyan:

- Sawaal ≤ maange tab `lower_bound` (≥) use karna.
- `begin()` se peeche jana, jo C++ me undefined behaviour hai.
- `floor` se aaye `null` ko `int` me unbox karna, jo `NullPointerException` throw karta hai.

Is chapter ke related problems: `next-free-seat` (ceiling, jahan seats lene par hat jaati hain) aur `closest-value-queries` (sabse paas ki value ke liye floor aur ceiling saath me).

Interview follow-ups:

- **Agar dukaan customers ke beech items jode aur hataye?** `TreeSet` / `set` rakho aur `add` / `insert` aur `remove` / `erase` call karo. Har badlaav O(log n) hai, to sorted list kaafi nahi rehti, par set ab bhi hai.
- **Agar customer ko wo sabse sasta item chahiye jo kam se kam budget jitna ho?** Wo Java me `ceiling(b)` aur C++ me `lower_bound(b)` hai, bina peeche ke kadam ke.

**Revision card:** sabse badi price `≤ b`: Java `TreeSet.floor(b)` `null` check ke saath, C++ `prev(upper_bound(b))` jab tak wo `begin()` na ho. O((n + q) log n). `lower_bound` `≥` deta hai (WA), `int x = floor(b)` `null` par crash hota hai (RE), har budget par scan O(n · q) hai (TLE).

**Floor matlab upper_bound aur 1 kadam peeche, aur Java ka null matlab "none".**
