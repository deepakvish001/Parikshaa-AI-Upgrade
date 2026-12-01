## Samasya

**Ek parivaar ke paas `n` bills aur `k` coupons hain. Ek coupon ek bill ko aadha karta hai, neeche round karke, aur ek hi bill par kai coupons lag sakte hain. Sabse kam kul rakam print karo jo parivaar de sakta hai.**

```text
Input      Output
1          19
3 3
10 7 30
```

Pehla coupon 30 par jaata hai, jo 15 ban jaata hai. Doosra 15 par jaata hai, wahi bill phir se, jo 7 ban jaata hai. Teesra 10 par jaata hai, jo 5 ban jaata hai. Ab bills 5, 7 aur 7 hain, aur kul 19 hai. Har bill par ek coupon lagane se `5 + 3 + 15 = 23` bachta.

## Samasya samjho

Seedhe code par mat koodo. Heap wali problem pehli nazar me aksar sorting wali lagti hai, aur farq statement ke ek chhote shabd me chhupa hota hai. Yahan wo shabd hai "ek ke upar ek". Agar pehle ek system se problem samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me poochho: "kya ek bill par ek se zyada coupon lag sakta hai?" Yahan jawab haan hai, aur ye ek baar ke sort ko baar-baar ke chunaav me badal deta hai jise heap chahiye.

Statement ko uske **key parts** me todte hain:

- **`n` bills** aur **`k` coupons** hain.
- Coupon `x` ke bill ko **`x / 2` neeche round** karta hai. Code me: Python me `x // 2`, C, C++, Java me integers par `x / 2`, aur JavaScript me `Math.floor(x / 2)`.
- Coupons **ek ke upar ek** lagte hain: ek bill ko 2, 3 ya zyada coupons mil sakte hain, ek ke baad ek.
- **0 ka bill 0 hi** rehta hai, to us par coupon bekaar hai.
- Coupons **bina use kiye chhod sakte** hain.
- Hume bills ka **sabse kam kul** chahiye.
- `t` parivaar, har ek alag.

Kisi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```python
def least_total(prices, k):
    # prices[i]: the i-th bill in rupees
    # k:         the number of coupons
    # return:    the smallest total to pay
    ...
```

Body abhi nahi pata. Par itna pata hai ki ise ek parivaar milta hai aur ye ek number lautata hai.

### Input ke baare me sawaal

- Kitne bills? **1 se `10^5`**, aur poori file me `10^5`.
- Kitne coupons? **0 se `10^5`**, aur poori file me `10^5`. **0 ho sakta hai.**
- Kya `k`, `n` se bada ho sakta hai? **Haan.** Tab kisi bill ko ek se zyada coupon milna chahiye, ya kuch coupons bina use ke rahenge.
- Kya bills sorted hain? **Nahi.** Kya do bills barabar ho sakte hain? **Haan.**
- Ek bill kitna bada? **1 se `10^9`** rupaye.

### Coupon ke baare me sawaal

- `x` ke bill par coupon kitna bachata hai? **`x - x / 2`**, jo `x / 2` **upar** round kiya hua hai. 30 par 15 bachata hai; 7 par 4; 1 par 1; 0 par kuch nahi.
- Kya usi bill par doosra coupon pehle jitna bachata hai? **Nahi, kabhi zyada nahi.** 30 par: pehla 15 bachata hai, doosra 8, teesra 4.
- Kya coupons ke use ka kram aakhri bills ke liye maayne rakhta hai? **Nahi.** Sirf ye maayne rakhta hai ki har bill ko kitne coupons mile: `c` coupons wala bill `x` ban jaata hai `x` ko `c` baar right shift, `x >> c`.

### Output ke baare me sawaal

- Kam se kam 0 (saare bills 0 tak ja sakte hain), zyada se zyada seedha jod.
- `10^9` ke `10^5` bills ka seedha jod `10^14` hai, `2147483647` se bahut aage. **64 bits lo.**
- Kya jawab hamesha hai? **Haan.**

> **Note:** Sawaal chhote hain par zaroori; ek jawab badla to hal badal jaata hai. Agar ek bill par sirf ek coupon lag sakta, to ek sort kaafi hota: `k` sabse bade bills aadhe karo. Ek ke upar ek lagna hi problem ko badalta hai.

Ab hum input aur output samajh gaye. Chalo hal ki taraf badhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
k = 0:  5 9        ->  14
```

**Kyun ye example?** Coupon nahi ho to jawab seedha jod hai. Hamara loop zero baar chale aur phir bhi bills jode.

```text
k = 5:  7          ->  0
```

**Kyun ye example?** Ek bill, kai coupons. 7 se 3, phir 1, phir 0. 3 coupons ke baad bill 0 hai, aur aakhri 2 coupons kuch nahi bachate. Jab sabse bada bill 0 ho, tab hamara code hamesha ke liye loop na kare aur crash na ho.

```text
k = 2:  9 9        ->  8
```

**Kyun ye example?** Neeche round karna. Har 9 se 4 banta hai, 4.5 nahi aur 5 nahi. Upar round karne wala code 10 print karta hai.

```text
k = 3:  100 3 3 3  ->  21
```

**Kyun ye example?** Ek bahut bada bill aur teen chhote. Teeno coupons bade bill par jaate hain: 100, 50, 25, 12. Kul `12 + 3 + 3 + 3 = 21` hai. Teen sabse bade bills par ek-ek coupon `50 + 1 + 1 + 3 = 55` deta hai. Yahi case "ek baar sort" ko todta hai.

Haath se chalane ke liye hum pehla sample lenge, bills `10 7 30` aur 3 coupons. Ye chhota hai, aur isme ek hi bill ko 2 coupons milte hain, jo problem ka dil hai.

Kuch observations:

- Coupon **`x - x / 2`** bachata hai, jo `x` ke saath badhta hai. **Bada bill hamesha badi bachat deta hai** (ya barabar).
- Ek bill par coupons ki bachat **kabhi nahi badhti**: 30 ke bill ke liye 15, 8, 4, 2, 1, 1, 0.
- To coupon ke baad bill ab bhi sabse bada ho sakta hai. Hum sab kuch ek sort se tay nahi kar sakte.
- Aakhri bills sirf is par nirbhar hain ki **har bill ko kitne coupons mile**.

### Brute force

Index 0 se shuru karte hain, jaise kaagaz par. Brute force coupons baantne ka har tareeka aazmata hai: bill 1 ko `c1` coupons, bill 2 ko `c2`, aur aise hi, jahan `c1 + c2 + ... ≤ k`. `c` coupons wala bill `x`, `x >> c` ka padta hai. Hum ye bantwaare ek chhoti table se aazma sakte hain:

```python
@lru_cache(maxsize=None)
def best(i, left):
    # the smallest total of bills i, i + 1, ... using at most `left` coupons
    if i == n:
        return 0
    res = None
    for c in range(left + 1):
        v = (prices[i] >> c) + best(i + 1, left - c)
        if res is None or v < res:
            res = v
    return res
```

Pehle sample ke liye kuch values haath se bharte hain, bills `10 7 30`, 3 coupons. Akele aakhri bill ke liye, `best(2, left)` hai `30 >> left`: `left` = 0, 1, 2, 3 ke liye 30, 15, 7, 3. Aakhri do bills ke liye, 3 coupons ke saath:

```text
7 gets 0, 30 gets 3:   7 + 3  = 10
7 gets 1, 30 gets 2:   3 + 7  = 10
7 gets 2, 30 gets 1:   1 + 15 = 16
7 gets 3, 30 gets 0:   0 + 30 = 30
best(1, 3) = 10
```

Aur teeno bills ke liye, 3 coupons ke saath, sabse achha bantwaara hai: 10 ko 1, aur aakhri do bills 2 coupons sabse achhe tareeke se baantein, `best(1, 2)`. `best(1, 2)` hai `min(7 + 7, 3 + 15, 1 + 30) = 14`. To `5 + 14 = 19`. Baaki bantwaare zyada dete hain: 10 ko 0 dene se `10 + best(1, 3) = 20`. Jawab 19 hai.

Ye hamara `solutions/brute.py` hai. Sahi hai, par har bill `k` tak har sankhya ke coupons aazmata hai: lagbhag `n · k^2` kadam. `10^5` bills aur `10^5` coupons ke liye ye `10^15` hai, bekaar.

Ab **complexity ke dabbe** dekhte hain:

- `O(n log n)`: ek sort. Akele kaafi nahi, kyunki coupon ke baad bhi bill sabse bada reh sakta hai.
- `O(k log n)`: `k` chunaav, har ek `O(log n)`. Ye heap hai: "mujhe sabse bada bill do" baar-baar.
- `O(n · k^2)`: jo abhi hamare paas hai.

> **Note:** Abhi mat socho kaunsa observation kaam aayega; sab dekho. Inme se do milkar, "bada bill badi bachat deta hai" aur "ek bill par bachat kabhi nahi badhti", greedy ka poora proof hain.

### Optimal

Pehle sabse natural greedy aazmate hain.

**Galat raasta: "bills sort karo, aur `k` sabse bade bills ko ek-ek baar aadha karo".** Ise `100 3 3 3` par 3 coupons ke saath chalao: 100 se 50, do 3 se 1, aur kul 55. **Lekin ye galat jawab hai!** Jawab 21 hai. Pehle coupon ke baad 100 ka bill 50 bana, jo ab bhi 3 se bahut bada hai. Doosra coupon us par 25 bachata hai, par 3 par sirf 2. Hamare auzaar ke thaile ke liye seekh: **jab chunaav item ko badal de, to har chunaav ke baad "sabse bada" phir se dhoondhna padta hai.**

To coupons **ek-ek karke** dete hain, har ek **us pal ke** sabse bade bill ko. Iske liye "sabse bada lo" aur "chhoti value wapas rakho" baar-baar chahiye: ek **max-heap**.

Ye sahi kyun hai? Ek exchange argument lagate hain, do kadam me.

**Kadam 1: har bill ko bachaton ki list ki tarah likho.** Bill `x` bachatein deta hai `s1 ≥ s2 ≥ s3 ≥ ...`: pehla coupon `s1` bachata hai, doosra `s2`, aur aise hi. 30 ke liye list 15, 8, 4, 2, 1, 0 hai. Har list **ghat-ti (ya barabar)** hai, kyunki coupon abhi ki value `y` par `y - y / 2` bachata hai, aur `y` sirf chhota hota hai. Koi bhi plan har list se ek **prefix** chunta hai: us bill ki pehli `c` bachatein. Kul bachat saari chuni values ka jod hai, aur jawab seedha jod minus kul bachat hai.

**Kadam 2: greedy saari lists ko milakar `k` sabse badi values chunta hai.** Har baar, har list ki agli value uski sabse badi bachi value hai (lists ghat-ti hain). Sabse bade bill ki agli bachat sabse badi hai, kyunki `y - y / 2`, `y` ke saath badhta hai. To har coupon **kahin bhi bachi sabse badi value** leta hai. `k` sabse badi values lena kisi bhi plan ka sabse achha hai, aur kyunki har list ghat-ti hai, `k` sabse badi values hamesha prefixes banati hain, to greedy ka chunaav ek asli plan hai.

Maan lo koi plan chhote bill `y` ko coupon deta hai jabki bade bill `x` (jahan `x ≥ y`) ka agla coupon bina use ke hai. Wo coupon `y` se `x` par le jao. Bachat `y - y / 2` se `x - x / 2` ho jaati hai, jo kam se kam utni hi badi hai. Ise tab tak dohraao jab tak plan greedy jaisa na ho jaaye. Kul kabhi nahi badhta.

Ek **recap**:

1. Saare bills ek max-heap me daalo.
2. `k` baar dohraao: sabse bada bill `x` pop karo; agar wo 0 hai, ruk jao; warna `x / 2` push karo.
3. Jawab heap ka jod hai, 64 bits me.

Ye raha pseudocode:

```text
heap = max-heap of all bills
repeat k times:
    big = top of heap
    if big == 0: stop
    pop big, push big / 2
return sum of heap
```

Pehle sample par haath se chalate hain, shuru se. Heap me `{30, 10, 7}` hai.

```text
coupon 1:  pick 30   push 15   heap {15, 10, 7}   saved 15
coupon 2:  pick 15   push 7    heap {10, 7, 7}    saved 8
coupon 3:  pick 10   push 5    heap {7, 7, 5}     saved 5
answer: 7 + 7 + 5 = 19
```

Ye 19 hai, table jaisa hi. Coupon 2 dekho: wo coupon 1 wale **usi** bill par gaya, kyunki 15 ab bhi sabse bada tha. Yahi chaal "ek baar sort" kabhi nahi chal sakta.

Ab bada bill, `100 3 3 3` aur 3 coupons:

```text
coupon 1:  pick 100  push 50   heap {50, 3, 3, 3}
coupon 2:  pick 50   push 25   heap {25, 3, 3, 3}
coupon 3:  pick 25   push 12   heap {12, 3, 3, 3}
answer: 12 + 3 + 3 + 3 = 21
```

Aur 7 ka ek bill 5 coupons ke saath:

```text
coupon 1:  pick 7    push 3    heap {3}
coupon 2:  pick 3    push 1    heap {1}
coupon 3:  pick 1    push 0    heap {0}
coupon 4:  top is 0: stop
answer: 0
```

**Bacha masla #1: rounding.** Aadha karna **neeche** round karta hai: integer division me `7 / 2 = 3`. Jo code `(x + 1) / 2` likhta hai wo upar round karta hai aur har odd bill par 1 rupaya zyada deta hai.

**Bacha masla #2: 0 par rukna.** Agar har bill 0 hai, to agla coupon kuch nahi bachata. Yahan rukna sirf speed ke liye hai (0 ka aadha 0 hai), par ye bahut bade `k` par loop ko chhota bhi rakhta hai.

**Bacha masla #3: kul ka size.** Bills ko 64-bit variable me jodo. `3 · 10^9` hi `int` me nahi aata.

**Bacha masla #4: Python aur Java ke heaps.** Python ka `heapq` aur Java ka `PriorityQueue` **min-heaps** hain. Python me hum `-x` push karte hain; Java me `Collections.reverseOrder()` dete hain. C++ ka `priority_queue` pehle se max-heap hai. C aur JavaScript ko ek chhota haath se likha heap chahiye.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya heap **max-heap** hai? Haan, har language me.
- Kya hum **`x / 2` neeche round** karke wapas push karte hain? Haan.
- Kya hum **zyada se zyada `k`** coupons use karte hain aur top 0 hone par rukte hain? Haan.
- Kya `k = 0` chalta hai? Haan: loop zero baar chalta hai.
- Kya kul **64-bit** hai? Haan.
- Kya har parivaar ke liye naya heap banta hai? Haan: wo function ke andar rehta hai.

[[code-tabs]]

> **Note:** Dekho loop kitna chhota hai: pop, aadha, push. Asli kaam proof tha: ek bill par bachat kabhi nahi badhti, aur bada bill zyada bachata hai. Jab ye dono baatein sach hon, to "abhi sabse achha lo, baar-baar" bilkul sahi hai.

> **Note:** Jab heap greedy par shak ho, to brute force wali chhoti table likho aur kuch hazaar chhote parivaaron par tulna karo. Agar "ek baar sort" tumhara idea hota, to ek bade bill wala pehla hi parivaar kami dikha deta.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain. Har coupon heap ka sabse bada bill chunta hai, use aadha karta hai, aur wapas push karta hai.

[[visual:coupons-dry-run]]

### Time complexity kya hai?

Heap banana `O(n)` (`heapify`) ya `O(n log n)` (ek-ek push karke) leta hai. Har coupon ek pop aur ek push hai: `O(log n)`. Time complexity har parivaar `O(n + k log n)` hai, aur file me `n` ka jod aur `k` ka jod dono zyada se zyada `10^5` hain: kuch million kadam.

Kaam par ek aur seema hai: `10^9` ka bill 30 coupons ke baad 0 ho jaata hai. To zyada se zyada `30 · n` coupons hi kuch karte hain, aur 0 par rukna loop ko wahin kaat deta hai.

### Space complexity kya hai?

Heap me theek `n` values rehti hain: `O(n)`. Isse zyada kabhi nahi chahiye, kyunki har pop ke baad ek push hota hai.

### Dilchasp observations

- Heap sahi auzaar isliye hai kyunki chuna hua item **badalta hai aur wapas jaata hai**. Har bill par ek coupon hota, to sort kaafi tha.
- Ek bill ki bachaton ki list, 30 ke liye 15, 8, 4, 2, 1, **ghat-ti (ya barabar)** hai. Yahi ek gun "abhi sabse achha" ko "kul milakar sabse achha" banata hai. Agar doosra coupon pehle se zyada bacha sakta, to greedy toot jaata.
- Jawab sirf is par nirbhar hai ki har bill ko kitne coupons mile, `x >> c`, use ke kram par nahi. Greedy ginti ek-ek coupon karke chunta hai.
- Ye wahi pattern hai jo kai "ek operation `k` baar lagao" problems me hota hai: har kadam, heap wo item deta hai jahan operation sabse zyada madad karta hai.
- Neeche round karne se bachatein thodi asmaan ho jaati hain: 7 par 4 bachta hai par 6 par 3. Proof phir bhi chalta hai kyunki `y - y / 2`, `y` badhne par kabhi nahi ghat-ta.

### Aam galtiyan

- **Har bill par ek coupon.** Ek baar sort karke `k` sabse bade bills aadhe karna ek ke upar ek lagna chhod deta hai. Hamare `giant` tests chhote bills ke beech ek bahut bada bill rakhte hain.
- **Upar round karna.** `(x + 1) / 2` har odd bill ko 1 rupaya bada karta hai. Hamare `odd` tests me sirf odd bills hain.
- **`int` total.** `10^9` ke teen bills `2147483647` paar karte hain.
- **Galti se min-heap.** Sabse chhota bill aadha karna lagbhag kuch nahi bachata.
- **0 par hamesha loop.** Yahan bug nahi (0 ka aadha 0), par zeros ke heap par `10^5` coupons ka loop time barbaad karta hai; top 0 ho to ruko.
- **`double` use karna.** `x / 2.0`, 7 ke liye 3.5 deta hai, aur extra rounding ka kadam phisalne ki ek aur jagah hai; integers ke saath raho.

### Hamare tests kaunse edge cases dekhte hain

Bina coupon ek bill, 1 ka bill jo 0 banta hai, `k = 0`, `2147483647` se aage kul, `10^9` ke ek bill par `10^5` coupons, chhote bills ke beech ek bahut bada bill, odd bills, zaroorat se zyada coupons taaki har bill 0 ho jaaye, barabar bills, aur ek file me `2000` chhote parivaar.

### Interview follow-ups

- "Har coupon iski jagah fixed 10 rupaye kam karta hai." Tab har coupon barabar bachata hai, jab tak bill kam se kam 10 ho; kram mushkil se maayne rakhta hai, aur heap zaroorat se zyada hai.
- "Coupon 10% kam karta hai, neeche round." Bachat ab bhi bill ke saath badhti hai aur ek bill par ghat-ti hai, to wahi max-heap chalta hai.
- "Har bill par zyada se zyada 2 coupons." Har bill ko ek counter ke saath push karo; jab bill 2 use kar le, use wapas push mat karo.
- "Batao kis bill ko kaunsa coupon mila." Heap me `(value, index)` rakho aur har pop ka index likho.
- "`k`, `10^18` tak hai." Tab sirf tab tak simulate karo jab tak har bill 0 na ho, zyada se zyada `30 · n` coupons, aur baaki chhod do.

**Reflection naye idea ko purane se jodta hai: max-heap baar-baar sabse achha item deta hai, aur jab har item ka faayda sirf ghat-ta ho, to "abhi sabse achha" hi "kul milakar sabse achha" hai; ye wahi "sabse achhe ko upar rakho" idea hai jo is chapter ke har heap greedy me hai.**
