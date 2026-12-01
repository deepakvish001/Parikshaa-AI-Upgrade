## Samasya

**3 sorted lists di hain, `q` queries ka jawab do. Har query `p1 p2 p3 k` list 1 ki pehli `p1` values, list 2 ki pehli `p2` aur list 3 ki pehli `p3` leti hai, aur saari li gayi values me ek saath k-th sabse chhoti value poochti hai (same values alag alag gini jaati hain).**

```
Input:
4 3 5 2
3 8 8 15
5 8 20
1 9 12 30 31
2 3 4 4
4 0 2 5

Output:
8
9
```

Plan 1 heat 1 se `3 8`, heat 2 se `5 8 20` aur heat 3 se `1 9 12 30` leta hai. 1 line me ye `1 3 5 8 8 9 12 20 30` hai, aur jagah 4 par 8 hai. Plan 2 poori heat 1, heat 2 se koi nahi aur heat 3 se `1 9` leta hai: `1 3 8 8 9 15`, aur jagah 5 par 9 hai.

## Samasya samjho

Turant code par mat koodo. Ye ⭐ stretch problem hai. Ye is chapter ke 2-list problems jaisa dikhta hai bas 1 list zyada ke saath, par wo 1 zyada list badal deti hai ki kaunsa idea kaam karta hai. To chalo ise dheere padhte hain.

- **3 lists, har ek sorted.** Har timing counter times usi kram me likhta hai jisme runners khatam karte hain, isliye list kabhi neeche nahi jaati. **Same times allowed hain,** ek heat ke andar bhi aur heats ke beech bhi.
- **Plan har list ki ek shuruaat leta hai.** "Heat 1 ke pehle `p1` finishers" `T1[1..p1]` hain, beech ka koi block kabhi nahi. Koi `p` 0 ho sakta hai, tab wo heat koi runner nahi deti.
- **Jagah `k` runners ginti hai, alag times nahi.** `4 7 7 7 7 9` me jagah 2 aur jagah 5 dono par 7 hai. **Ye zaroori hai**: hum duplicates kabhi nahi hataate.
- **`k` hamesha valid hai.** `1 ≤ k ≤ p1 + p2 + p3`, isliye line kabhi khaali nahi hoti aur jagah `k` maujood hai.
- **Jawab ek time hai.** Ye ek asli chune hue runner ka time hai, beech ka koi number nahi.

> **Note:** Interview me kai lists ke k-th sabse chhote me 2 jaal hain, har ek 1 sawaal ke laayak. Poochho "kya same values alag gini jaati hain?" (yahan haan: jagah `k` runners ginti hai) aur "kya query har list ki shuruaat hai, ya koi bhi block?" (yahan shuruaat). Phir batao ki `7 7`, `7 9`, `4 7` aur `k = 2` par har padhaai me jawab kya hota: duplicates gine jaayein to 7, na gine jaayein to 9.

Program ki shakal, beech ka hissa jaanne se pehle:

```
read the 3 lists
for each plan (p1, p2, p3, k):
    find the k-th smallest among T1[1..p1], T2[1..p2], T3[1..p3]
    print it
```

Ab hume input, output aur beech me lagbhag kya hota hai, pata hai.

### Input ke baare me sawaal

- List kitni lambi hai? **1 se `10^5` times.** To ek plan `3 · 10^5` runners tak le sakta hai.
- Kitne plans? **`10^5` tak.** Jo bhi hum ek plan par karte hain, wo `10^5` baar tak hota hai.
- Kya lists sorted hain? **Haan, non-decreasing.** Neeche ka har idea isi par tika hai.
- Kya times dohra sakte hain? **Haan,** 1 list ke andar bhi aur lists ke beech bhi. Hamari gintiyon ko bilkul saaf kehna hoga "`≤`" ya "`<`".
- Time kitna bada hai? **1 se `10^9`.** Ye 32-bit `int` me aata hai. Ginti zyada se zyada `3 · 10^5` hai, wo bhi aati hai. Times ka jod nahi chahiye.
- Kya koi `p` 0 ho sakta hai? **Haan, 2 bhi.** Tab jawab sirf 1 list se aata hai.
- Kya `p` poori list ho sakta hai? **Haan,** `p1 = n1` allowed hai.

### Output ke baare me sawaal

- Kya print hota hai? **Har plan ke liye 1 integer, jagah `k` wala time.**
- Kya ye hamesha chune hue times me se 1 hai? **Haan,** kyunki line ki jagah `k` par ek chuna hua runner hai.
- Kya ye unique hai? **Haan.** Plan tay hote hi line tay hai, isliye jagah `k` par 1 time hai.

Ye sawaal chhote hain, par har ek kuch badalta hai. "Same times alag gine jaate hain" hamare comparisons tay karta hai. "Shuruaatein" ka matlab hai plan bas 3 numbers hai, aur isi se tez ginti mumkin hoti hai. "Koi `p` 0 ho sakta hai" ka matlab hai koi formula bina check ke `T[p - 1]` nahi padh sakta.

Ab hume task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch inputs haath se hal karte hain. Neeche ka har idea inhi par jaancha jaayega.

**Example 1:** Sample 1, plan 1: `3 8` + `5 8 20` + `1 9 12 30`, `k = 4` → `8`.

**Kyun ye example?** Saari 3 heats runners deti hain, unme se 2 time 8 deti hain, aur jawab ek tie wala time hai. Ye itna chhota hai ki dimaag me rahe aur itna bada ki har heat maayne rakhe.

**Example 2:** Sample 2: heats `7 7`, `7 9`, `4 7`, sab liye gaye, `k = 2` → `7`, aur `k = 6` → `9`.

**Kyun ye example?** 7 ki 4 copies 3 alag heats se aati hain. Jagah 2 pehla 7 hai, jagah 5 aakhri. Jo bhi ginti "`≤ 7`" ke bajaye "`< 7`" kehti hai, wo yahan galat hoti hai.

**Example 3:** Sample 1, plan 2: `3 8 8 15` + koi nahi + `1 9`, `k = 5` → `9`.

**Kyun ye example?** Heat 2 koi runner nahi deti, aur heat 3 apne 5 me se sirf 2 runners deti hai. Jo tareeka poori heats dekhta hai, wo un runners ke `5`, `8` aur `12` dekhta hai jo chune hi nahi gaye.

**Example 4:** Heats `1 2 3`, `10 20 30`, `100 200 300`, sab liye gaye: `k = 3` → `3`, `k = 4` → `10`, `k = 9` → `300`.

**Kyun ye example?** Heats aapas me nahi milti. Jawab heat 1 ke aakhir se heat 2 ki shuruaat par koodta hai, aur `k = 9` bilkul aakhri runner hai. Galat upar wale sire wali searches yahan toot jaati hain.

**Example 5:** Sample 3, plan 2: heats `10 20 30`, `5`, `1 2`, sab liye gaye, `k = 6` → `30`.

**Kyun ye example?** `k` chune hue runners ki ginti ke barabar hai, isliye jawab sabse bada chuna hua time hai. Ye jaanchta hai ki hamari search range sach me aakhir tak pahunchti hai.

Chalo Example 1 ko sabse dheeme imaandaar tareeke se hal karte hain: har chune hue hisse ki shuruaat par 1 ungli rakho, aur hamesha ungli ke neeche wala sabse chhota time lo. Ye merge sort ka merge kadam hai, 3 ungliyon ke saath.

- Ungliyan `3`, `5`, `1` par. `1` lo (heat 3). Jagah 1 par 1 hai.
- Ungliyan `3`, `5`, `9` par. `3` lo (heat 1). Jagah 2 par 3 hai.
- Ungliyan `8`, `5`, `9` par. `5` lo (heat 2). Jagah 3 par 5 hai.
- Ungliyan `8`, `8`, `9` par. Ek `8` lo (heat 1). Jagah 4 par 8 hai. Ruko: jawab 8 hai.

Jab hum ruke, humne heat 1 ke hisse ke pehle 2 runners, heat 2 ka pehla 1 aur heat 3 ka pehla 1 liya tha. Phir se shuruaatein, jaise 2-list problems me. Par ab **2 aazaad numbers** hain: jab pata ho ki heat 1 aur heat 2 se kitne aaye, to heat 3 ka hissa tay hai, par usse pehle nahi.

Observations:

- **k sabse tez chune hue runners 3 shuruaatein hain.** Wahi tark jo 2 lists ke liye: agar heat `h` ka koi runner k sabse tez me hai, to us heat ka har usse tez runner bhi hai.
- **Par ab split ke 2 aazaad numbers hain, 1 nahi.** 2-list trick 1 monotone test ke saath 1 number par search karti thi. 3 lists ke saath search karne ko koi akela number nahi.
- **Jagahon ke bajaye values dekho.** Ek time `v` ke liye `count(v)` un chune hue runners ki ginti maano jinka time `≤ v` hai. Jab `v` badhta hai, `count(v)` sirf badh sakta hai ya same reh sakta hai.
- **Jawab pehla `v` hai jahan `count(v) ≥ k`.** Jawab se neeche `k` se kam runners utne tez hain; jawab par kam se kam `k` hain.
- **Ginti aasan hai kyunki plan shuruaatein leta hai.** Heat `h` me `≤ v` time wale chune hue runners pehle `min(p_h, u_h(v))` hain, jahan `u_h(v)` batata hai ki **poori** heat ke kitne runners ka time `≤ v` hai.

### 2-list split aage kyun nahi chalta

Ye theek dekhna faayde ka hai ki 2-list idea kahan rukta hai. 2 lists ke saath guess "list 1 se `i`" sab tay kar deta tha, kyunki `j = k - i`. Guess 2 cross comparisons se jaancha jaata tha, aur unme se 1, `B'[j - 1] ≤ A'[i]`, `i` badhne par sirf aasan hota tha. Wahi 1 monotone test binary search ko chahiye.

3 lists ke saath guess ek jodi `(i1, i2)` hai, aur tab `i3 = k - i1 - i2`. Use jaanchne ke liye har aakhri liya gaya runner doosri 2 heats ke har pehle chhode gaye runner se zyada nahi hona chahiye: 6 cross comparisons. Ab poochho: "kya `i1` chhota hai?" Jawab `i2` par nirbhar hai. Example 1 par sahi split `(2, 1, 1)` hai. `i2 = 0` tay karo: tab `i1` zyada se zyada 2 ho sakta hai, isliye heat 3 ko kam se kam 2 runners dene honge, `1` aur `9`, aur `9` heat 2 ke chhode gaye `5` se slow hai. `i2 = 0` wala har guess fail hota hai, `i1` chahe jo ho, aisi wajah se jiska `i1` se koi lena dena nahi. Aisa koi akela number nahi jiska test "false, false, ..., true, true" ho.

Tum `i1` tay karke baaki ke liye 2-list problem hal kar sakte ho, aur `i1` par bahar se search kar sakte ho. Par bahar wale test ko jaanna hoga ki sabse achha andar wala split `i1` ke saath mel khaata hai ya nahi, aur ise ties aur khaali heats ke saath sahi likhna poore problem se mushkil hai. Neeche wale value view ko inme se kuch nahi chahiye.

### Ek galat raasta: pehle 2 heats merge karo

2-list problems ke baad ek seedha idea: "shuru me heat 1 aur heat 2 ko ek baar merge karo; tab har plan ek 2-list problem hai, merge ki hui list banaam heat 3". Ise Example 3 par chalao. Poori heats 1 aur 2 ka merge `3 5 8 8 8 15 20` hai. Plan 2 heats 1 aur 2 se `p1 + p2 = 4` runners leta hai, to hum merge ki hui list ke pehle 4 lete hain: `3 5 8 8`. Heat 3 ke `1 9` ke saath line `1 3 5 8 8 9` hai aur jagah 5 par 8 hai. Program **8 print karta hai. Lekin ye galat jawab hai!** Jawab 9 hai.

**Seekh: merge ki hui list ke pehle `p1 + p2` "1 list ke pehle `p1` plus doosri ke pehle `p2`" nahi hote.** Merge wali shuruaat ne heat 2 se `5` le liya, jahan plan ne koi nahi liya tha. Ek baar kiya gaya merge sirf un plans par fit hota hai jo poori lists lete hain.

### Doosra galat raasta: `<` se gino

Maan lo hum value `v` par search karte hain aur har chune hue hisse me chapter ke "pehla index jiska time `≥ v`" se ginte hain. Wo index **`< v`** wale times ki ginti hai, `≤ v` ki nahi. Ise Example 1 par chalao: `< 8` wale times `3`, `5` aur `1` hain, to `v = 8` par ginti 3 hai, `k = 4` se kam. `v = 9` par `< 9` wale times `3 8`, `5 8`, `1` hain: 5. To pehla `v` jiski ginti 4 tak pahunchti hai 9 hai. Program **9 print karta hai. Lekin ye galat jawab hai!** Jawab 8 hai.

**Seekh: k-th sabse chhota wo pehla `v` hai jahan "kitne `≤ v` hain" kam se kam `k` ho.** `< v` ginna jawab se theek upar wala pehla `v` deta hai: jab bhi jawab ek asli time ho, ye 1 se chookta hai, aur jawab hamesha asli time hai. Ginti ke liye "pehla index jiska time `> v`" wali boundary use karo.

### Teesra galat raasta: poori heat gino

Ek aur chook hai heat ke har `≤ v` time wale runner ko ginna, plan ko bhool kar. Ise Example 3 par chalao, jahan `p2 = 0` aur `p3 = 2`: `v = 8` par poori heats me `≤ 8` time wale 3, 2 aur 1 runners hain, to ginti 6 hai, kam se kam `k = 5`, aur jawab zyada se zyada 8 aata hai. Program **8 print karta hai. Lekin ye galat jawab hai!** Jawab 9 hai.

**Seekh: heat `h` me plan ki ginti `min(p_h, u_h(v))` hai.** `min` ginti ko plan ki shuruaat par kaat deta hai. Iske bina na chune gaye runners line me aa jaate hain.

### Brute force

Sabse seedha sahi idea: har plan ke liye 3 chuni hui shuruaatein 1 list me copy karo, sort karo, aur jagah `k` lo.

```
for each plan (p1, p2, p3, k):
    picked = T1[1..p1] + T2[1..p2] + T3[1..p3]
    sort picked
    print picked[k - 1]       (0-based)
```

Ye saaf sahi hai: sorting statement wali theek line bana deti hai.

Ye kitna slow hai? Ek plan `3 · 10^5` runners le sakta hai; unhe sort karna lagbhag `3 · 10^5 · 18 ≈ 5.4 · 10^6` kadam leta hai. `10^5` plans ke saath ye lagbhag `5.4 · 10^11` kadam hai. Hamare bade tests bhi, `2 · 10^4` plans aur har ek lagbhag `5 · 10^4` runners ke saath, ise `10^10` kadam se bahut zyada bana dete hain; C++ version unme se har ek par 4 second se zyada chalta hai, jabki limit 1 second hai.

Haath wale run ki 3 ungliyon wali chaal sorting se bachti hai, par phir bhi ek plan par `k` kadam leti hai, `3 · 10^5` tak, to `10^5` plans ke liye `3 · 10^10` kadam tak. Ye bhi bahut slow.

### Better

Ab observations ka use karte hain: jawab ki **value** par search karo.

**Predicate.** `good(v)` = "`count(v) ≥ k`", jahan `count(v) = min(p1, u1(v)) + min(p2, u2(v)) + min(p3, u3(v))`. Har `u_h(v)` heat `h` par 1 boundary search hai: pehla index jiska time `> v` hai. `v` badhne par har `u_h(v)` sirf badh sakta hai, to har `min` sirf badh sakta hai, to `count(v)` sirf badh sakta hai. To `v = 1, 2, 3, ...` par `good` `false ... false true ... true` jaisa dikhta hai: ek first true search.

**Bounds.** Hume ek `lo` chahiye jisse jawab chhota na ho sake aur ek `hi` jahan `good` pakka true ho.

- `lo = 1`: har time kam se kam 1 hai, to jawab kam se kam 1 hai.
- `hi = 10^9`: har time zyada se zyada `10^9` hai, to `count(10^9) = p1 + p2 + p3 ≥ k`, aur `good(10^9)` true hai. Yahi `ans` ka safe default bhi hai.

Tang bounds bhi kaam karte hain, par unme saavdhaani lagti hai. Sabse tang hain sabse chhota chuna hua time, yaani `p_h > 0` wali heats par `T_h[0]` ka minimum, aur sabse bada chuna hua time, yaani unhi heats par `T_h[p_h - 1]` ka maximum. Dono ko `p_h = 0` wali har heat ke liye check chahiye, kyunki tab `T_h[p_h - 1]` `T_h[-1]` ho jaata: C++ me ye undefined behaviour hai, Java me exception, aur Python me chupchaap poori heat ka **aakhri** time. Tay bounds `1` aur `10^9` ek plan par lagbhag 4 extra kadam lete hain aur saare 3 khatre ek saath hata dete hain. **Jo bound constraints se saabit ho sake, wo us bound se behtar hai jise nikaalna pade.**

**Pehla true `v` ek asli chuna hua time hai.** `v*` ko pehla true maano. Tab `count(v* - 1) < k ≤ count(v*)`, to `count` `v* - 1` aur `v*` ke beech badha. Ye badhne ka akela tareeka ye hai ki kisi chune hue runner ka time theek `v*` ho. To `v*` ek chuna hua time hai. Aur jagah `k` par `v*` hai: `v*` se tez chune hue runners `k` se kam hain (wo `count(v* - 1)` me gine gaye), aur kam se kam `k` `v*` se zyada nahi. To jagah `k` wale runner ka time theek `v*` hai.

Pseudocode me, 1 plan ke liye:

```
lo = 1, hi = 10^9, ans = 10^9
while lo <= hi:
    mid = lo + (hi - lo) / 2
    have = 0
    for each heat h:
        have += first index in T_h[0 .. p_h - 1] with time > mid     (that many are <= mid)
    if have >= k: ans = mid; hi = mid - 1
    else: lo = mid + 1
answer = ans
```

Andar wala "pehla index jiska time `> mid`" chune hue hisse `T_h[0 .. p_h - 1]` par chapter ka first true search hai, default `p_h` ke saath: agar koi chuna hua time `mid` se upar nahi, to saare `p_h` `mid` se zyada nahi. Jab `p_h = 0`, hissa khaali hai aur default 0 turant laut aata hai.

Chalo Example 1 (plan `2 3 4`, `k = 4`) par range ko sikudte dekhte hain. Pehle `lo = 1` aur `hi = 10^9`. `mid = 500000000`: saare 9 chune hue runners usse zyada nahi, `have = 9 ≥ 4`, to `hi = 499999999`. Jab tak `mid` har time se kaafi upar hai, har kadam range aadhi karta hai: `250000000`, `125000000`, aur aage, har ek `have = 9` ke saath. Sirf kadam 25 par, `mid = 29`, ginti pehli baar 9 se neeche jaati hai (8 par, kyunki time 30 ab `mid` se upar hai). Phir `mid = 14` 7 deta hai, `mid = 7` 3 deta hai (false, `lo = 8`), `mid = 10` 6 deta hai, aur `mid = 8` 5 deta hai: true, `hi = 7`, `ans = 8` ke saath ruko. Ye 29 kadam hain, aur unme se pehle 24 kuch naya nahi seekhte, kyunki range zyaadatar khaali numbers hai jo kisi ka time nahi.

Doosri tarah dekho to sirf 2 gintiyan jawab tay karti hain: `count(7) = 1 + 1 + 1 = 3`: false. `count(8) = 2 + 2 + 1 = 5`: true. To pehla true `v* = 8` hai, jo jagah 4 ka time hai.

**Ye kitna tez hai?** Range `1..10^9` ke liye lagbhag 30 kadam, aur har kadam lagbhag 17 kadam ki 3 boundary searches karta hai: ek plan par lagbhag `30 · 3 · 17 = 1530` kadam. `10^5` plans ke liye ye lagbhag `1.5 · 10^8` saade kadam hain. C++ me ye limit me aata hai; Python me ye bahut slow hai, lagbhag ek minute. To chalo kuch halka dhoondhte hain.

### Optimal

Better idea me 2 cheezein barbaad hoti hain.

1. **Hum `10^9` values par search karte hain, par jawab hamesha `N = n1 + n2 + n3` times me se 1 hai.** To saare times 1 sorted array `G` me rakho aur iske bajaye `G` ke index `t` par search karo. Ye lagbhag 19 kadam hai, 30 nahi.
2. **Hum har kadam par, har plan ke liye, `u_h(v)` naye boundary search se phir ginte hain.** Par `u_h(G[t])`, "poori heat `h` ke kitne runners ka time `≤ G[t]` hai", plan par bilkul nirbhar nahi. Ise **ek baar**, har `t` ke liye, arrays `c1`, `c2`, `c3` me nikaal lo. Tab `t` par plan ki ginti 3 lookups aur 3 `min` hai: O(1).

**`G` aur `c` arrays banana.** Saare `N` times `G` me sort karo. Phir `t` ko 0 se `N - 1` tak har heat ki 1 ungli ke saath chalao: `c1[t]` padhne se pehle heat 1 ki ungli aage badhao jab tak uska time `≤ G[t]` hai. Ungli sirf aage jaati hai, isliye saari 3 ungliyan milkar zyada se zyada `N` baar chalti hain. Sort ke baad ye O(N) hai.

Example 1 ke liye `G = 1 3 5 8 8 8 9 12 15 20 30 31` (`N = 12`):

| t | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| G[t] | 1 | 3 | 5 | 8 | 8 | 8 | 9 | 12 | 15 | 20 | 30 | 31 |
| c1[t] | 0 | 1 | 1 | 3 | 3 | 3 | 3 | 3 | 4 | 4 | 4 | 4 |
| c2[t] | 0 | 0 | 1 | 2 | 2 | 2 | 2 | 2 | 2 | 3 | 3 | 3 |
| c3[t] | 1 | 1 | 1 | 1 | 1 | 1 | 2 | 3 | 3 | 3 | 4 | 5 |

`G` ki same values ko same `c` values milti hain, kyunki har `c` "`≤ G[t]`" ginta hai, aur `G[3] = G[4] = G[5] = 8`.

1 column ko ek vaakya ki tarah padho. `t = 7` par `G[7] = 12`: heat 1 me 12 se zyada nahi wale 3 runners hain (`3 8 8`), heat 2 me 2 (`5 8`) aur heat 3 me 3 (`1 9 12`). Plan `(2, 3, 4)` unme se `min(2, 3) = 2`, `min(3, 2) = 2` aur `min(4, 3) = 3` dekhta hai, to uske 7 chune hue runners 12 se zyada nahi. Column poori heats ke baare me tathya rakhta hai; `min` unhe 1 plan ke tathya bana deta hai.

**`t` par predicate.** `good(t)` = "`have(t) ≥ k`", jahan

```
have(t) = min(p1, c1[t]) + min(p2, c2[t]) + min(p3, c3[t])
```

`G` sorted hai, isliye `t` badhne par `c1[t]`, `c2[t]`, `c3[t]` kabhi neeche nahi jaate, aur na hi `have(t)`. Aur `good(N - 1)` hamesha true hai: `G[N - 1]` sabse bada time hai, isliye `c_h[N - 1] = n_h` aur `have(N - 1) = p1 + p2 + p3 ≥ k`. To hum `t` ko `[0, N - 1]` par default `ans = N - 1` ke saath search karte hain, aur jawab `G[ans]` hai.

**`G[ans]` sahi kyun hai, ties ke saath bhi.** `have(t)` theek better idea ka `count(G[t])` hai. `t*` ko pehla true maano. Agar `t* > 0` aur `G[t* - 1] = G[t*]`, to `have(t* - 1) = have(t*)`, jo `t* - 1` ko bhi true bana deta: **pehle** true ke liye namumkin. To ya to `t* = 0` ya `G[t* - 1] < G[t*]`. Dono haalat me `G[t*]` se neeche ka har time `G[t* - 1]` se zyada nahi (ya koi hai hi nahi), isliye `G[t*]` se tez chune hue runners `k` se kam hain, jabki kam se kam `k` `G[t*]` se zyada nahi. Yahi theek ye baat hai ki jagah `k` par `G[t*]` hai. Index par search wahi `v*` dhoondhti hai jo values par search, bas kam kadamon me.

Chalo Example 1 ka plan 1 chalate hain: `p = (2, 3, 4)`, `k = 4`. `lo = 0`, `hi = 11`, `ans = 11`.

- `mid = 5`, `G[5] = 8`: `have = min(2, 3) + min(3, 2) + min(4, 1) = 2 + 2 + 1 = 5 ≥ 4`. True: `ans = 5`, `hi = 4`.
- `mid = 2`, `G[2] = 5`: `have = 1 + 1 + 1 = 3`. False: `lo = 3`.
- `mid = 3`, `G[3] = 8`: `have = 2 + 2 + 1 = 5`. True: `ans = 3`, `hi = 2`.
- `lo = 3 > hi = 2`: ruko. Jawab `G[3] = 8` hai.

Aur plan 2, Example 3: `p = (4, 0, 2)`, `k = 5`.

- `mid = 5`, `G[5] = 8`: `have = min(4, 3) + min(0, 2) + min(2, 1) = 3 + 0 + 1 = 4`. False: `lo = 6`.
- `mid = 8`, `G[8] = 15`: `have = 4 + 0 + 2 = 6`. True: `ans = 8`, `hi = 7`.
- `mid = 6`, `G[6] = 9`: `have = 3 + 0 + 2 = 5`. True: `ans = 6`, `hi = 5`.
- Ruko. Jawab `G[6] = 9` hai.

`min(0, 2) = 0` wahi jagah hai jahan plan ki khaali heat 2 aati hai, aur `min(2, ...)` heat 3 ke doosre ke baad wale runners ko bahar rakhta hai. Yahi wo 2 cheezein hain jo teesra galat raasta bhool gaya.

Example 2 ties jaanchta hai: `G = 4 7 7 7 7 9`, aur saare runners lene par `t = 0..5` ke liye `have` `1, 5, 5, 5, 5, 6` hai. `k = 2` ke liye pehla true `t = 1` hai, `G[1] = 7`. `k = 6` ke liye `t = 5`, `G[5] = 9`. `c` arrays `≤` ginte hain, isliye 7 ki saari 4 copies pehle 7 par hi gin li jaati hain.

Example 5, aakhri jagah: `G = 1 2 5 10 20 30`, sab liye gaye, `k = 6`. `have(t) = t + 1`, to sirf `t = 5` true hai: default `ans = N - 1 = 5` `G[5] = 30` deta hai. Search `t = 2` (false), `t = 4` (false) aur `t = 5` (true) probe karti hai, aur `ans = 5` default wala hi index hai: aakhri jagah tak pahuncha jaata hai, kabhi chhoota nahi.

**Ye raha program ka core C++ me.** Pehle precomputation, phir 1 plan.

```cpp
vector<int> G;
G.insert(G.end(), L1.begin(), L1.end());
G.insert(G.end(), L2.begin(), L2.end());
G.insert(G.end(), L3.begin(), L3.end());
sort(G.begin(), G.end());
int N = (int)G.size();
vector<int> c1(N), c2(N), c3(N);
int x1 = 0, x2 = 0, x3 = 0;
for (int t = 0; t < N; t++) {
    int v = G[t];
    while (x1 < n1 && L1[x1] <= v) x1++;
    while (x2 < n2 && L2[x2] <= v) x2++;
    while (x3 < n3 && L3[x3] <= v) x3++;
    c1[t] = x1;
    c2[t] = x2;
    c3[t] = x3;
}
// 1 plan (p1, p2, p3, k):
int lo = 0, hi = N - 1, ans = N - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int have = min(p1, c1[mid]) + min(p2, c2[mid]) + min(p3, c3[mid]);
    if (have >= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
// the answer is G[ans]
```

**Aur Java me.**

```java
int N = n1 + n2 + n3;
int[] G = new int[N];
System.arraycopy(L1, 0, G, 0, n1);
System.arraycopy(L2, 0, G, n1, n2);
System.arraycopy(L3, 0, G, n1 + n2, n3);
Arrays.sort(G);
int[] c1 = new int[N], c2 = new int[N], c3 = new int[N];
int x1 = 0, x2 = 0, x3 = 0;
for (int t = 0; t < N; t++) {
    int v = G[t];
    while (x1 < n1 && L1[x1] <= v) x1++;
    while (x2 < n2 && L2[x2] <= v) x2++;
    while (x3 < n3 && L3[x3] <= v) x3++;
    c1[t] = x1;
    c2[t] = x2;
    c3[t] = x3;
}
// 1 plan (p1, p2, p3, k):
int lo = 0, hi = N - 1, ans = N - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int have = Math.min(p1, c1[mid]) + Math.min(p2, c2[mid]) + Math.min(p3, c3[mid]);
    if (have >= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
// the answer is G[ans]
```

Yahan `int[]` par `Arrays.sort` theek hai: times input se aate hain, aur sort ek baar chalta hai.

> **Note:** Lesson me first true likhne ka doosra tareeka half-open range `[lo, hi)` par `lo < hi` use karta hai. Is problem me wo `[0, N)` par search karta aur `ans` variable chhod sakta tha, kyunki aakhri index hamesha true hai. Hum closed form `lo <= hi` saaf `ans = N - 1` ke saath rakhte hain, wahi template jo is chapter ki har doosri search me hai.

**Ye kitna kaam hai?** `N ≤ 3 · 10^5` times ko ek baar sort karna: lagbhag `5.5 · 10^6` kadam. `c1`, `c2`, `c3` ki chaal: lagbhag `N` ungli ki chaalein. Phir har plan par lagbhag 19 O(1) probes: `10^5` plans ke liye lagbhag `1.9 · 10^6` probes. Kul kuch million kadam, jabki better idea ke `1.5 · 10^8` aur brute force ke `10^10` se bahut zyada.

**Ek partition idea bhi hai.** 2 lists ke liye humne seedha split par search kiya. 3 lists ke liye ek jaana maana "ek tihaai phenk do" tareeka hai: har heat ka `(k/3)`-th chuna hua time compare karo, sabse chhote wali heat ke pehle `k/3` runners hata do, `k` ghatao, aur dohraao. Ye sahi hai aur lagbhag `log_{3/2} k` rounds leta hai, par har round ko `k/3` se chhoti heats aur same times sambhaalne padte hain, aur har case bug ka ek mauka hai. Value search ko aise koi cases nahi chahiye: 1 monotone ginti aur 1 template.

## Code likho

Agar ginti, uske `min` aur default saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `G` sorted hai, saare `N = n1 + n2 + n3` times ke saath?
- Kya `c` ki chaal ungli tab tak badhati hai jab tak time `≤ G[t]` hai (`<` nahi)?
- Kya har plan ki ginti saari 3 heats ke liye `min(p_h, c_h[t])` use karti hai?
- Kya search `[0, N - 1]` par hai, default `ans = N - 1` ke saath?
- Kya hum `G[ans]`, ek time, print karte hain, aur `ans`, ek index, nahi?
- Kya sample 1 8 aur 9 deta hai, aur sample 2 7, 9, 4?

**Memory ke baare me.** `G` aur 3 `c` arrays `3 · 10^5` tak ints ke 4 arrays hain, lagbhag 4.8 MB. 3 input lists 1.2 MB aur jodti hain. 256 MB limit se bahut neeche.

**Input ke baare me.** `3 · 10^5` tak times aur `4 · 10^5` plan numbers. C++ me `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karo aur output 1 string me banao; Java me `In` class aur ek `StringBuilder`; Python me sab kuch `sys.stdin.buffer.read().split()` se padho aur jawab aakhir me ek baar likho.

**Har version kya karta hai.** Python `L1 + L2 + L3` sort karta hai aur saade loops me ungliyan chalata hai; wo 3 `min` conditional expressions ki tarah likhta hai, jo tight loop me `min` call karne se saste hain. C version 3 lists aur 3 `c` arrays pointers ke arrays me rakhta hai aur `qsort` se sort karta hai. JavaScript `Int32Array` use karta hai, jiska `sort` numeric hai (saade array ka `sort` times ko strings ki tarah compare karta, aur `10` `9` se pehle aa jaata).

**Ek doosri jaanch jo muft hai.** Better idea, yaani `1..10^9` par value search, slow hai par bilkul alag code use karta hai: na `G`, na `c` arrays, sirf 3 boundary searches. Ise random tests par optimal program ke bagal me chalana precomputation jaanchta hai: agar `c` ki chaal me `≤` ki jagah `<` hai, ya koi index 1 se khiska hai, to 2 programs tie wale pehle test par hi alag jawab dete hain.

**Ise brute force ke saamne jaancho.** 1 se 6 runners ki heats, sirf 3 se 7 values me se times, kuch `p = 0` wale random plans, aur 1 se kul tak `k` ke saath ek stress loop upar ka har galat raasta kuch koshishon me pakad leta hai. Kam alag times jaan bujh kar chuno: `<` banaam `≤` wala bug sirf tab dikhta hai jab times tie hon.

[[code-tabs]]

Saare 5 versions saare times ek baar sort karte hain, 1 ungli wali chaal se 3 ginti arrays banate hain, aur har plan ka jawab `G` ke index par wahi closed first true search se dete hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur har probe aur har jawab dekhte hain.

[[visual:three-counters-dry-run]]

Plan 1 `G[5] = 8` (8 se zyada nahi wale 5 chune hue runners: true), `G[2] = 5` (3: false) aur `G[3] = 8` (5: true) probe karta hai, aur `G[3] = 8` jawab deta hai. Plan 2 `G[5] = 8` (4: false), `G[8] = 15` (6: true) aur `G[6] = 9` (5: true) probe karta hai, aur 9 jawab deta hai. Har probe 3 lookups aur 3 `min` hai.

**Time complexity:** `N = n1 + n2 + n3` times sort karne ke liye ek baar O(N log N), 3 ginti arrays ke liye O(N), phir har plan par O(log N): lagbhag 19 probes, har ek O(1). Kul O(N log N + q log N).

**Space complexity:** `G`, `c1`, `c2` aur `c3` ke liye O(N), aur har plan par O(1) extra.

Dilchasp observations:

- **3 lists ke saath split ke 2 aazaad numbers hain,** isliye 2 lists wali split search aage nahi chalti. Value par search me phir se 1 aazaad number hai.
- **Value ke saath badhne wali ginti hi poori chaabi hai.** `count(v)` kabhi neeche nahi jaati, isliye k-th sabse chhota pehla `v` hai jahan `count(v) ≥ k`.
- **Pehli true value hamesha ek asli element hai,** kyunki ginti sirf asli elements par badhti hai. Isiliye hum `1..10^9` ke bajaye `G` par search kar sakte hain.
- **"Shuruaatein" ginti ko sasta banati hain.** Kyunki plan heat ke pehle `p` leta hai, uski ginti `min(p, c[t])` hai: ek value jo plan par nirbhar nahi, plan ke `p` par kaati gayi.
- **Yahi trick 2-shelf problem bhi hal kar deti.** `median-of-two-shelves-segments` me har hissa ek block `l..r` hai, aur block me ginti `clamp(c[t], l - 1, r) - (l - 1)` hai, jo phir bhi pehle se nikale `c[t]` ka function hai. To "pehle se nikali gintiyon ke saath `G` par search" wahan bhi kaam karti hai; 2 lists ke liye split search bas chhoti hai.
- **Jo query par nirbhar nahi, use pehle se nikaal lo.** `c1[t]`, `c2[t]`, `c3[t]` saare `10^5` plans ke liye same hain, isliye unhe ek baar nikaalna har probe ki 3 boundary searches ko 3 lookups bana deta hai.

Humne kaise test kiya:

- Brute force, copy aur sort karke, ne har chhota test jaancha.
- Bahut saare same times wali heats, andar bhi aur beech bhi (jaise `2 2 9`, `2 9 9`, `1 2 9`), `<` se ginti ko pakadti hain.
- Lambi heats par chhote `p` wale plans, aur 2 `p` 0 wale plans, poori heats ginne ko pakadte hain.
- Na milne wali heats, dono kram me, jawab ko 1 heat ke aakhir ya agli ki shuruaat par rakhti hain.
- `k = 1` aur `k = p1 + p2 + p3` search ke dono sire jaanchte hain, aur times `1` aur `10^9` extreme values jaanchte hain.
- `n1 = n2 = n3 = 10^5` wale tests, `10^5` plans wala ek test, aur lambi shuruaaton par `2 · 10^4` plans wale bade tests limits jaanchte hain aur copy-and-sort brute force ko pakadte hain.

Aam galtiyan:

- `≤ v` ke bajaye `< v` wale times ginna (pehla index jiska time `≥ v`): jawab 1 zyada aata hai, ya 1 alag time zyada.
- `min(p, c[t])` bhool jaana, jisse na chune gaye runners line me aa jaate hain.
- 2 heats ek baar merge karke har plan ko 2-list problem maan lena.
- `t` ko sirf `N - 2` tak search karna, ya `ans` aise index se shuru karna jo hamesha true nahi.
- Time `G[ans]` ke bajaye index `ans` print karna.
- JavaScript me numbers ka saada array bina compare function ke sort karna.

Is chapter ke related problems: `median-of-two-shelves-segments` (2 lists, har ek ka koi bhi hissa, split search se hal), `last-affordable-day` (1 sorted list par last true), `admission-cutoff-ties` (1 list ka k-th aur uske ties) aur `first-and-last-roll-call` (2 boundaries `≥` aur `>`). Pichhle chapter se `kth-of-two-sorted-lists` is problem ka 2-list version hai.

Interview follow-ups:

- **Agar 3 ke bajaye `m` lists hon?** Wahi search `m` ginti arrays ke saath kaam karti hai: har probe par O(m), kul O(q · m · log N), aur O(m · N) memory. Bade `m` ke liye memory bachaane ko value par search karo aur har list par 1 boundary search se gino.
- **Agar plan har heat ka koi bhi block `l..r` le, shuruaat nahi?** Heat `h` me ginti `clamp(c_h[t], l - 1, r) - (l - 1)` ban jaati hai: jagah `l..r` me `≤ G[t]` wale runners. Ye phir bhi `t` ke saath badhti hai, isliye wahi search kaam karti hai.
- **Agar k-th sabse bada chahiye?** Wo `(p1 + p2 + p3 - k + 1)`-th sabse chhota hai.
- **Agar times bahut bade hon, `10^18` tak?** Tab value search ko lagbhag 60 kadam aur 64-bit types (`long long`, `long`) chahiye, par `G` par search lagbhag 19 kadam hi rehti hai.
- **Agar saare plans pehle se pata hon?** Tab unhe `k` se sort kiya ja sakta hai, ya kisi bhi kram me jawab diya ja sakta hai; yahan isse madad nahi milti, kyunki har probe pehle se O(1) hai. Offline tricks tab kaam aati hain jab probe mehenga ho.
- **Agar plans ke beech lists badlein?** `c` arrays phir se banane padenge. Kabhi kabhaar badlaav ho to ye theek hai; baar baar ho to compress kiye times par Fenwick tree har badlaav ke baad "kitne `≤ v`" ka jawab deta hai.

**Revision card:** k-th sabse chhota pehla `v` hai jahan `count(v) ≥ k`, aur `count(v) = Σ min(p_h, c_h(v))`; jawab hamesha asli time hai, isliye saare times ke sorted array `G` par search karo, pehle se nikale `c1`, `c2`, `c3` (`≤ G[t]` ki gintiyan) ke saath, default `ans = N - 1`; O(N log N + q log N).

**Jab split me search karne ko bahut zyada aazaad numbers hon, to jawab ki value par search karo: sirf badhne wali ginti "k-th element" ko "pehli value jiski ginti k tak pahunche" me badal deti hai, aur jo query par nirbhar nahi use pehle se nikaalna har probe ko O(1) bana deta hai.**
