## Samasya

**Meera ke free slots aur Kabir ke free slots half-open intervals `[l, r)` ki do saaf lists hain. Har wo slot print karo jisme dono kam se kam 1 minute free hon, time ke order me: pehle ginti, phir slots.**

```text
Input          Output
2              5
3 3            5 10
0 10           15 20
15 25          22 25
30 40          30 33
5 20           38 40
22 33          0
38 50
1 1
0 5
5 9
```

Pehle Sunday ko slots ka har overlap karne wala pair ek common slot deta hai, aur aise 5 hain. Doosre Sunday ko Meera `[0, 5)` ke dauraan free hai aur Kabir `[5, 9)` ke dauraan. Wo sirf minute 5 par touch karte hain, to koi common time nahi: jawab `0` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan kaam ke sawaal lists ke baare me hain: "kya wo sorted hain?", "kya ek insaan ke do slots overlap kar sakte hain?", aur "kya sirf touch karne wala slot common slot hai?". Statement teeno ka jawab deta hai, aur har jawab ya to kaam kam karta hai ya ek niyam jodta hai.

Chalo statement ko uske **key hisson** me todte hain:

- **Do lists** hain: Meera ke slots `a` aur Kabir ke slots `b`.
- Ek slot **`[l, r)`** hai: minute `l` andar, minute `r` bahar.
- Har list **saaf** hai: time se sorted, aur ek insaan ke slots kabhi overlap ya touch nahi karte.
- Common slot wo time hai jab **dono** free hon, aur usme **kam se kam 1 minute** hona chahiye.
- Hum **pehle ginti** print karte hain, phir slots **time ke order me**.
- Agar koi common time nahi, to sirf **`0`** print karte hain.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def common_slots(a, b):
    # a: Meera's clean list of (l, r), in time order
    # b: Kabir's clean list of (l, r), in time order
    # return: the list of common slots (lo, hi), in time order
    ...
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki ye do lists leta hai aur ek list lautata hai.

### Input ke baare me sawaal

- Kya koi list khaali ho sakti hai? **Nahi**, dono me kam se kam 1 slot hai.
- Kya lists sorted hain? **Haan**, har ek time ke order me.
- Kya ek insaan ke do slots overlap ya touch kar sakte hain? **Nahi**, hamesha gap hota hai.
- Kya Meera ka slot Kabir ke slot ke barabar ho sakta hai? **Haan.**
- Numbers kitne bade hain? **`10^9` tak.**
- Kitne slots? **Saari lists me milakar `4 · 10^4` tak.**

### Output ke baare me sawaal

- Kya jawab khaali ho sakta hai? **Haan**, tab hum `0` print karte hain.
- Kya do common slots ek-doosre ko touch kar sakte hain? **Nahi.** Neeche dekhenge kyun; iska matlab hume apne jawab kabhi jodne nahi padte.
- Kitne common slots ho sakte hain? **Zyada se zyada `n + m - 1`**, kyunki neeche wale tareeke ka har kadam ek slot khatam karta hai.

> **Note:** "Saaf" samasya ka tohfa hai. Saaf list pehle se merged aur sorted hai, to hume kuch sort ya merge nahi karna. Jab samasya tumhe extra order de, to khud se poochho use kaise use karein, kyunki aksar iska matlab hai ki ek tez tareeka maujood hai.

Ab hume input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
a: 0 10          b: 0 10          ->  1 slot: 0 10
```

**Kyun ye example?** Jawab wala sabse aasan case: dono lists me ek hi slot. Common hissa khud wahi slot hai.

```text
a: 10 20 | 30 40          b: 0 100          ->  2 slots: 10 20, 30 40
```

**Kyun ye example?** Kabir ka ek lamba slot Meera ke **do** slots se milta hai. Ye chetavni deta hai ki ek slot ek se zyada baar use ho sakta hai, to use jaldi phenkna nahi hai.

```text
a: 0 5          b: 5 9          ->  0
```

**Kyun ye example?** Dono slots sirf touch karte hain. Unka "common hissa" `[5, 5)` hoga, jisme koi minute nahi. Yahi wo case hai jahan galat sign ek aisa slot print karta hai jo hai hi nahi.

Haath se chalane ke liye hum pehla sample lenge: usme paanch overlaps hain, aise slots jo do baar use hote hain, aur doosre Sunday me ek touch wala case.

Kuch observations:

- Do slots `[a1, a2)` aur `[b1, b2)` ka common hissa `[max(a1, b1), min(a2, b2))` hai. Ye asli slot tabhi hai jab `max(a1, b1) < min(a2, b2)`.
- Half-open slots me test **strict** hai: `lo < hi`. `lo == hi` par slots sirf touch karte hain.
- Har common slot Meera ke theek **ek** slot aur Kabir ke theek **ek** slot ka common hissa hai, kyunki ek list ke andar slots gaps se alag hain.

### Brute force

Chalo index 0 se shuru karke seedha kaam karte hain: Meera ke har slot ko Kabir ke har slot se milao.

```text
a[0] = 0 10   with b[0] = 5 20:   lo = max(0, 5) = 5,   hi = min(10, 20) = 10  -> 5 10
a[0] = 0 10   with b[1] = 22 33:  lo = 22, hi = 10                          -> none
a[0] = 0 10   with b[2] = 38 50:  lo = 38, hi = 10                          -> none
a[1] = 15 25  with b[0] = 5 20:   lo = 15, hi = 20                          -> 15 20
a[1] = 15 25  with b[1] = 22 33:  lo = 22, hi = 25                          -> 22 25
a[1] = 15 25  with b[2] = 38 50:  lo = 38, hi = 25                          -> none
a[2] = 30 40  with b[0] = 5 20:   lo = 30, hi = 20                          -> none
a[2] = 30 40  with b[1] = 22 33:  lo = 30, hi = 33                          -> 30 33
a[2] = 30 40  with b[2] = 38 50:  lo = 38, hi = 40                          -> 38 40
```

Paanch common slots, expected output jaise hi. Phir hum unhe `lo` se sort karte hain (yahan wo pehle se sorted nikle, par hamesha nahi).

```python
res = []
for (l1, r1) in a:
    for (l2, r2) in b:
        lo, hi = max(l1, l2), min(r1, r2)
        if lo < hi:
            res.append((lo, hi))
res.sort()
```

Ye sahi hai. Par ye `n · m` comparisons karta hai. `n = m = 2 · 10^4` ke saath ye `4 · 10^8` comparisons hain, aur unme zyaadatar bekaar pairs hain jaise `a[0]` ke saath `b[2]`, jo time me door hain. Bahut dheema, aur fizool.

Table ko ek baar aur dekho aur gino. 9 comparisons me se sirf 5 ko kuch mila, aur 4 khaali wale sab aise the jahan ek slot doosre ke shuru hone se pehle khatam ho gaya. Hazaaron slots wale asli din par lagbhag har pair aisa hi hota hai: Meera ke subah ke slot ka Kabir ke shaam ke slot se koi lena-dena nahi. Tez tareeke ko aise pairs ko dekhna bhi nahi chahiye.

Kaunse tez dabbe ka nishana le sakte hain?

- `O(n log n)`: **sorting**. Par lists pehle se sorted hain.
- `O(n + m)`: **ek pass**, ya **two pointers** jo har ek apni list par ek baar chalte hain.

Dono lists sorted hain, to two pointers swabhavik andaaza hai. Chalo dekhte hain ye chalta hai ya nahi.

### Optimal

Brute force ki table phir se dekho. Zyaadatar rows "none" hain, aur ek aasan wajah se: ek slot doosre ke shuru hone se bahut pehle khatam ho gaya. Kya hum un pairs ko bina dekhe chhod sakte hain?

Meera ki list par ek pointer `i` aur Kabir ki list par ek pointer `j` rakho. Har kadam par hum sirf pair `a[i]`, `b[j]` dekhte hain:

1. `lo = max(a[i].l, b[j].l)` aur `hi = min(a[i].r, b[j].r)` nikaalo. Agar `lo < hi`, to ye common slot hai: ise jodo.
2. Ab **jo slot pehle khatam hota hai uske aage badho**. Agar `a[i].r < b[j].r`, to `i` badhao; warna `j` badhao.

Kadam 2 surakshit kyun hai? Maan lo Meera ka slot pehle khatam hota hai, `a[i].r` par. Kabir ka har baad wala slot `b[j].r` ke baad shuru hota hai (Kabir ki list saaf hai), aur `b[j].r ≥ a[i].r`. To Kabir ka koi baad wala slot `a[i]` se nahi mil sakta, jo tab tak khatam ho chuka hai. Slot `a[i]` ke paas dene ko kuch nahi bacha, aur hum use chhod sakte hain. Jo slot `b[j]` baad me khatam hota hai wo Meera ke agle slot se mil sakta hai, to use rakhte hain.

Ye theek doosre example wala jaal hai: Kabir ka lamba slot `0 100` **ruka rehna** chahiye jab Meera ke slots `10 20` aur `30 40` usme se guzarte hain.

Chalo pehle Sunday par index 0 se haath se chalaate hain:

```text
i  j   a[i]    b[j]    lo  hi   common?     ends first   move
0  0   0 10    5 20    5   10   5 10        a (10 < 20)  i = 1
1  0   15 25   5 20    15  20   15 20       b (25 > 20)  j = 1
1  1   15 25   22 33   22  25   22 25       a (25 < 33)  i = 2
2  1   30 40   22 33   30  33   30 33       b (40 > 33)  j = 2
2  2   30 40   38 50   38  40   38 40       a (40 < 50)  i = 3, stop
```

Paanch kadam, paanch common slots. Aur doosre Sunday par:

```text
i  j   a[i]    b[j]    lo  hi   common?     ends first   move
0  0   0 5     5 9     5   5    no (5 = 5)  a (5 < 9)    i = 1, stop
```

`lo = hi = 5`: slots sirf touch karte hain, to print karne ko koi slot nahi. Jawab `0` hai.

```python
def common_slots(a, b):
    i = j = 0
    res = []
    while i < len(a) and j < len(b):
        lo = max(a[i][0], b[j][0])
        hi = min(a[i][1], b[j][1])
        if lo < hi:
            res.append((lo, hi))
        if a[i][1] < b[j][1]:
            i += 1
        else:
            j += 1
    return res
```

> **Note:** Har kadam ek pointer ko ek aage badhata hai. To loop zyada se zyada `n + m - 1` baar chalta hai, aur har baar constant kaam karta hai. Tareeka `O(n + m)` hai, jisse behtar ki ummeed nahi, kyunki har slot kam se kam padhna to padega.

Aur **tie** ka kya, jab dono slots ek hi minute par khatam hon? Tab code `j` badhata hai (`else` branch). Kya ye surakshit hai? Dono slots ek hi pal khatam hote hain, to koi bhi baad me kisi se nahi mil sakta. Kisi ko bhi chhodna theek hai; agla kadam doosre ko ek naye slot se milaayega, koi overlap nahi paayega (naya slot gap ke baad shuru hota hai), aur use bhi chhod dega. Jawab nahi badalta.

Chalo khud ko yakeen bhi dila dein ki tareeka **kabhi** koi common slot **nahi chhodta**. Koi bhi pair `a[x]`, `b[y]` lo jo sach me overlap karta hai. Kisi pal ek pointer apne slot par pehle pahunchta hai; maan lo `i` `x` par pahunchta hai jab `j` abhi kisi `j ≤ y` par hai. `b[y]` se pehle ke har slot `b[j]`, `b[j+1]`, ..., `b[y-1]` `b[y]` ke shuru hone se pehle khatam hote hain, to wo `a[x]` ke khatam hone se pehle khatam hote hain (kyunki `a[x]` `b[y]` se overlap karta hai). To Kabir ke wo saare slots pehle khatam hote hain aur ek-ek karke chhode jaate hain, jab tak `i` `x` par intezaar karta hai. Phir `j` `y` par pahunchta hai jab `i` abhi bhi `x` par hai, aur pair milaaya jaata hai. Role badalkar bhi yahi tark chalta hai. To har overlap wala pair theek ek baar milaaya jaata hai, aur koi pair do baar nahi, kyunki pointer kabhi peeche nahi jaata.

Is tarah ka tark, "ek pointer intezaar karta hai jab tak doosra pahunch na jaaye", har two-pointer proof ka dil hai. Ise ek baar apne shabdon me bol lena faayde ka hai; uske baad two-pointer tareeke jaadu jaise nahi lagte.

Jawab bina sort ke **time ke order me** kyun aate hain? Har common slot `a[i]` ke andar bhi hai aur `b[j]` ke andar bhi. Pointers sirf aage badhte hain, to jo pairs hum dekhte hain wo time me aage badhte hain, aur unke common hisse bhi. Aur wo ek-doosre ko kabhi touch nahi karte: do lagataar jawabon ke liye ek hi list me ek slot ka minute `x` par khatam hona aur doosre ka minute `x` par shuru hona chahiye, jo saaf list me ho nahi sakta.

Ab kuch galat raaste dekhte hain, kyunki har ek wo galti hai jo seekhne wale sach me karte hain.

**Galat raasta 1: `lo < hi` ki jagah `lo <= hi`.** Doosre Sunday par ye `1` aur phir `5 5` print karta hai. Us slot me koi minute nahi; usme koi khel nahi sakta. **Seekh: half-open intervals me "touch" ka matlab "koi common time nahi", aur test strict hai.**

**Galat raasta 2: har kadam ke baad dono pointers badhao.** Ye saaf-suthra lagta hai: "ye pair use ho gaya, agle pair par chalo". Example `a: 10 20 | 30 40`, `b: 0 100` par ye `10 20` ko `0 100` se milaata hai, phir dono badhata hai aur ruk jaata hai, kyunki Kabir ki list me doosra slot nahi. Ye sirf `10 20` print karta hai, aur `30 40` kho jaata hai. **Seekh: ek slot kai common slots me hissa le sakta hai; sirf wahi slot chhodo jo aage kisi se nahi mil sakta.**

**Galat raasta 3: jo slot pehle shuru hota hai use badhao.** Ye "pehle khatam" jaisa sunta hai, par alag niyam hai. Pehle Sunday ke pehle kadam par `a[0] = 0 10` `b[0] = 5 20` se pehle shuru hota hai, to ye niyam `i` badhata hai, jo sanyog se sahi hai. Doosre kadam par `a[1] = 15 25` aur `b[0] = 5 20`: Kabir ka slot pehle shuru hota hai, niyam `j` badhata hai, theek. Par `a: 0 100`, `b: 10 20 | 30 40` lo. Meera ka slot pehle shuru hota hai, to niyam pehle comparison ke baad `0 100` chhod deta hai aur `30 40` kabhi nahi dekhta. **Seekh: slot khatam hua ya nahi, ye end tay karta hai, start nahi.**

**Galat raasta 4: dono lists ko ek sorted list me merge karke overlaps dhoondho.** Isse wo time milta hai jab **kam se kam ek** insaan free hai, yaani union, common time nahi. **Seekh: auzaar chunne se pehle shabdon me kaho ki kya chahiye, "dono free" ya "koi free".**

Chalo jo mila uska recap karte hain:

1. Do slots ka common hissa: `[max(l), min(r))`, asli tabhi jab `lo < hi`.
2. Two pointers, har list ke liye ek; har comparison ke baad jo slot pehle khatam hota hai use chhodo.
3. `O(n + m)` kadam, jawab pehle se time ke order me, na sort chahiye na merge.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop tab rukta hai jab **koi bhi** list khatam ho? **Haan**: `i < n and j < m`.
- Kya test strict hai, `lo < hi`? **Haan.**
- Kya har kadam par theek **ek** pointer badhta hai, jiska slot pehle khatam hota hai? **Haan.**
- Kya pehle ginti, phir slots print karte hain? **Haan**, aur koi na ho to akela `0`.
- Kya values 32-bit `int` me surakshit hain? **Haan**, wo zyada se zyada `10^9` hain, par `long long` me kuch kharch nahi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte hue dekhte hain. Har frame `i` ke neeche wale slot ka `j` ke neeche wale slot se ek comparison hai, aur asli overlap ke baad wale frames dikhate hain ki common slot rakha gaya.

[[visual:badminton-dry-run]]

### Time complexity kya hai?

Har kadam ek pointer badhata hai, to constant kaam ke zyada se zyada `n + m - 1` kadam hain. Time complexity har Sunday ke liye `O(n + m)` hai, aur poore input par `O(S)`, jahan `S ≤ 4 · 10^4` slots ki kul ginti hai.

### Space complexity kya hai?

Jawab ki list ke alawa sirf do pointers: `O(1)` extra space. Jawab me khud zyada se zyada `n + m - 1` slots hain.

### Dilchasp observations

- Brute force ne saare pairs milaaye. Two-pointer tareeka sirf **time me padosi** pairs milaata hai, aur lists ka order pakka karta hai ki koi aur pair overlap nahi kar sakta.
- "Jo pehle khatam ho use chhodo" wahi niyam hai jo tumne do sorted arrays merge karne me use kiya: chhota head chhodo. Yahan slot ki "value" uska end hai.
- Do saaf lists ke intersection ka jawab phir se ek saaf list hai. To teen ya zyada lists ka intersection do-do karke nikaal sakte ho.
- Agar lists saaf na hoti (ek list ke andar overlap wale slots), to pehle har list ko merge karte, jaise `mess-stove-total-minutes` me, aur phir wahi two pointers chalaate.

### Aam galtiyan

- `lo <= hi`: jab do slots sirf touch karte hain, to `5 5` jaise khaali slots print hote hain.
- Dono pointers badhana: lamba slot sirf ek baar use hota hai.
- Pehle shuru hone wala slot badhana: lamba jaldi wala slot bahut jaldi chhoot jaata hai.
- Jawab sort karna ya jodna: zaroorat nahi, aur jodna samasya ke doosre roop me un slots ko bhi chipka sakta hai jo alag rehne chahiye.
- Koi common slot na ho to `0` print karna bhool jaana.

### Hamare tests kaunse edge cases jaanchte hain

Sirf ek minute par touch karne wale slots; ek lamba slot jo kai chhote slots se milta hai (har insaan ke liye); do barabar lists; aisi lists jahan Kabir ka har slot Meera ke gap me baitha hai (jawab `0`); range ke bilkul kinaron par akele slots, `[0, 3)` aur `[999999999, 10^9)`; aur `2 · 10^4` slots wali lists.

> **Note:** Two-pointer code test karte waqt hamesha ek aisa case aazmao jahan ek item kai kadam tak rukna chahiye (lamba slot) aur ek aisa jahan dono items saath khatam hote hain (tie). Ye do cases zyaadatar galat versions tod dete hain.

### Interview follow-ups

- "2 nahi, `k` log hain." Lists ka ek-ek karke intersection karo: `common(common(a, b), c)` aur aage. Har kadam sizes me linear hai.
- "Sirf sabse lamba common slot print karo." Chalte hue sabse accha `hi - lo` rakho; lists store karne ki zaroorat nahi.
- "Unki lists saaf nahi hain." Pehle har list merge karo (sort plus ek pass), phir intersection.
- "Wo time dhoondho jab unme se kam se kam ek free ho." Ye union hai: dono lists ko saath merge karo, jaise `mess-stove-total-minutes` me.
- "Dono ko lagataar kam se kam `d` minute free hona chahiye." Sirf wo common slots rakho jinme `hi - lo ≥ d`. Chalna wahi hai; sirf filter badalta hai.
- Is chapter ke related problems: `mess-stove-total-minutes` (ek list merge karo), `teachers-common-free-gaps` (kai logon ka common free time) aur `warden-fewest-rounds` (aise pal chuno jo har slot ko chhu lein).

**Reflection nayi seekh ko purane idea se jodta hai: do saaf lists ka intersection merge sort ka merge step hi hai naye kapdon me; jis pointer ka slot pehle khatam hota hai wo badhta hai, bilkul chhote head wale pointer ki tarah.**
