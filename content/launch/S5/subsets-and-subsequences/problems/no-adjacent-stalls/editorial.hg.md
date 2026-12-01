## Samasya

**`n ≤ 30` stalls ek qataar me khade hain. Stalls ka aisa set chuno jisme koi do padosi na hon aur kul footfall kam se kam `S` ho. Aise sets gino. Khaali set sirf `S = 0` par gina jaata hai.**

```text
Input      Output
4 5        2
3 1 4 2
```

Bina padosiyon wale sets hain `{}`, `{3}`, `{1}`, `{4}`, `{2}`, `{3, 4}`, `{3, 2}` aur `{1, 2}` (footfall se likhe). Sirf `{3, 4}` (7) aur `{3, 2}` (5) 5 tak pahunchte hain.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle samasya ko ek system se samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal sabse zaroori hain: "padosi theek kya hai?" (sirf `i` aur `i + 1`; qataar ghoom kar nahi judti) aur "kya khaali set gina jaata hai?" (haan, jab `S = 0`). Dono chhote tests par jawab badal dete hain.

Chalo statement ko uske **key hisson** me todte hain:

- Stalls **ek qataar** me hain: stall `i` ke padosi `i - 1` aur `i + 1` hain. Pehla aur aakhri stall padosi **nahi** hain.
- Hum stalls ka ek **set** chunte hain, jisme **koi do padosi nahi**.
- Set ki footfall, uske stalls ka **sum**, **kam se kam `S`** honi chahiye (`≥`, `>` nahi).
- Hum sets ko **ginte** hain. Unhe print nahi karte.
- **Khaali set** ki footfall 0 hai, to wo theek tab gina jaata hai jab `S = 0`.
- Alag stalls par barabar footfall **alag** sets banati hai.

Koi logic likhne se pehle, us function ki shakal likhte hain jise hum bharenge:

```cpp
long long countWays(int i, long long need) {
    // stalls 0..i-1 are decided; need = footfall still missing
    // return how many ways to finish the choice from stall i on
}
```

Abhi body nahi pata. Par arguments pehle se batate hain ki hum kaise sochenge: stalls ko left se right tay karo, aur jo abhi kam hai use saath rakho.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab sets `{}` aur akela stall hain.
- Kya `S` 0 ho sakta hai? **Haan.** Tab bina padosiyon wala har set gina jaata hai.
- Kya `S` har pahunchne laayak total se bada ho sakta hai? **Haan.** Tab jawab 0 hai.
- Kya footfall repeat ho sakti hai? **Haan.**
- Kya footfall kabhi 0 ya negative hai? **Nahi**, 1 se `10^6` tak. Ye pruning ke liye matter karega.

### Numbers ke baare me sawaal

- Ek total kitna bada hai? **`10^6` ke zyada se zyada 15 stalls**, to `1.5 · 10^7`. Ye 32 bits me aata hai.
- Jawab kitna bada hai? `n = 30` ke liye **zyada se zyada 2178309**, jab `S = 0`. Hum dekhenge ye number kahan se aata hai.
- Kya `need` negative ho sakta hai? **Haan**, jab total `S` paar kar jaaye. Ye theek hai: negative `need` ka matlab bas "pehle hi kaafi".

### Output ke baare me sawaal

- Ek number? **Haan.**
- Kya 0 mumkin hai? **Haan**, jab koi set `S` tak na pahunche.

> **Note:** Positive values ke saath "kam se kam `S`" search ke liye achhi khabar hai: jab ek branch `S` tak pahunch gayi, to pahunchi hi rehti hai, aur jab ek branch `S` tak nahi pahunch sakti, to stalls jodne se kabhi madad nahi hogi. Dono baatein jaldi rukne ke tareeke deti hain.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Lesson ki pick/not-pick recursion ek baar me ek item tay karti hai. Yahan ek mod hai: agar hum stall `i` **pick** karein, to stall `i + 1` **mana** hai, to hum use dekhte bhi nahi aur `i + 2` par koodte hain. Agar stall `i` **skip** karein, to stall `i + 1` abhi bhi free hai, to `i + 1` par jaate hain.

Ye raha pehle sample `[3, 1, 4, 2]` ka tree, bina pruning ke. Har node agla tay karne wala stall dikhata hai; left branch use skip karti hai, right branch use pick karke do jagah koodti hai.

```text
                               i=0
                 skip 3 /               \ pick 3
                 i=1                         i=2
          skip 1 /     \ pick 1       skip 4 /     \ pick 4
           i=2           i=3            i=3          i=4: {3,4}
      skip 4 /  \ pick 4   / \          /  \
        i=3    i=4:{4}  i=4  i=5      i=4   i=5
        /  \           {1}  {1,2}     {3}  {3,2}
     i=4   i=5
     {}    {2}
```

Leaves bina padosiyon wale 8 sets hain: `{}`, `{2}`, `{4}`, `{1}`, `{1, 2}`, `{3}`, `{3, 2}` aur `{3, 4}`. Unme se do 5 tak pahunchte hain.

Ab teen examples.

```text
n = 1, S = 0, a = [7]   ->  2
```

**Kyun ye example?** Sabse chhota case, aur `S = 0`. Sets `{}` aur `{7}` hain, aur dono gine jaate hain. Jo hal khaali set bhoolta hai, wo 1 print karta hai.

```text
n = 2, S = 3, a = [2, 2]   ->  0
```

**Kyun ye example?** 3 tak pahunchne ka akela tareeka dono stalls lena hai, aur wo padosi hain. Jo hal padosiyon ko allow karta hai, wo 1 print karta hai. Ye fire niyam ka sabse chhota test hai.

```text
n = 5, S = 0, a = [5, 5, 5, 5, 5]   ->  13
```

**Kyun ye example?** `S = 0` par jawab bas bina padosiyon wale sets ki ginti hai: 1 khaali, 5 akele, 6 jode (`{0,2}, {0,3}, {0,4}, {1,3}, {1,4}, {2,4}`) aur 1 teen ka `{0, 2, 4}`. Ye 13 hai, ek Fibonacci number. Ye example dikhata hai ki tree kitna bada hai.

Kuch observations:

- **Observation 1:** bina padosiyon wala set tree me ek raasta hai jahan har "pick" ke baad ek koodna hai. Har aisa set theek ek leaf hai, to leaves hi sets hain.
- **Observation 2:** `m` stalls ke liye leaves ki ginti `L(m)` lo. Pehla stall skip hota hai (baaki ke liye `L(m - 1)` tareeke) ya pick (`L(m - 2)` tareeke), to `L(m) = L(m - 1) + L(m - 2)`, `L(0) = 1` aur `L(1) = 2` ke saath. Ye Fibonacci niyam hai: `L(m) = fib(m + 2)`. 5 stalls ke liye `fib(7) = 13`.
- **Observation 3:** `fib(32) = 2178309`. To `n = 30` ke liye tree me lagbhag `2.2 · 10^6` leaves aur `4.4 · 10^6` calls hain: chalne laayak chhota. Kul `2^30 ≈ 1.07 · 10^9` subsets se milao: koodna tree ko lagbhag 500 guna chhota karta hai.
- **Observation 4:** positive footfall ke saath, agar `i` se aage ke **saare** stalls (padosi bhi) jud kar bhi kami se kam hain, to `i` se aage ki **koi** choice `S` tak nahi pahunch sakti. Wo branch turant kaati ja sakti hai.

Chalo Observation 2 ko sabse chhoti qataaron par, sets likh kar, jaanchte hain:

```text
m   sets without neighbours (stall numbers)                      L(m)
0   {}                                                           1
1   {}, {0}                                                      2
2   {}, {0}, {1}                                                 3
3   {}, {0}, {1}, {2}, {0,2}                                     5
4   {}, {0}, {1}, {2}, {3}, {0,2}, {0,3}, {1,3}                  8
```

Har row apne upar wali row hai (stall 0 skip, baaki ek se khiske) plus do upar wali row (stall 0 pick, stall 1 skip). `5 + 3 = 8`, `3 + 2 = 5`: Fibonacci niyam, haath se gina hua.

### Brute force

Sabse aasan sahi idea: stalls ka har subset ek bitmask hai; bina padosi bits wale masks rakho, unki footfall jodo aur `S` se milao.

```python
count = 0
for mask in range(1 << n):
    if mask & (mask >> 1):
        continue  # two neighbours are both chosen
    total = sum(a[i] for i in range(n) if mask >> i & 1)
    if total >= s:
        count += 1
```

Test `mask & (mask >> 1)` bitmask lesson ki ek pyaari bit trick hai: mask ko ek se khiskane par har bit apne padosi ke saath line me aa jaati hai, aur AND theek tab non-zero hai jab do padosi dono set hon. Pehle sample par `mask = 0b0101` (stalls 0 aur 2, footfall 3 + 4) paas hota hai aur gina jaata hai; `mask = 0b0011` (stalls 0 aur 1) phenk diya jaata hai.

Ye sahi hai, par ye saare `2^n` masks dekhta hai, aur `n = 30` ke liye ye lagbhag `1.07 · 10^9` hain, zyadatar phenke hue. **Seekh: jab niyam zyadatar subsets ko mana kare, to sab ko filter karne ki jagah sirf allowed wale banao.** Do kadam koodne wali recursion theek yahi karti hai.

### Optimal

Hum `need` saath rakhte hain, jo `S` minus ab tak pick hui footfall hai. Frame `countWays(i, need)` jawab deta hai: "`i` se aage ke stalls kitne tareekon se chune ja sakte hain, bina padosiyon ke, taaki wo kam se kam `need` jodein?"

1. **Prune.** Agar `need > suffix[i]`, jahan `suffix[i] = a[i] + a[i+1] + ... + a[n-1]`, to 0 lautao.
2. **Base case.** Agar `i ≥ n`, koi stall nahi bacha. Choice poori hai; ye tab gini jaati hai jab `need ≤ 0`: 1 ya 0 lautao.
3. **Do bharose wali calls.** Stall `i` skip: `countWays(i + 1, need)`. Stall `i` pick: `countWays(i + 2, need - a[i])`. Sum lautao.

```python
def count_ways(i, need):
    if need > suffix[i]:
        return 0
    if i >= n:
        return 1 if need <= 0 else 0
    skip = count_ways(i + 1, need)
    pick = count_ways(i + 2, need - a[i])
    return skip + pick
```

Pehli call `count_ways(0, S)` hai. **Khaali set** ke liye koi khaas code nahi chahiye: ye wo raasta hai jo har stall skip karta hai, aur uski leaf theek tab 1 lautati hai jab `need = S ≤ 0`, yaani jab `S = 0`.

Ab tak pick hua total kyun nahi, `need` kyun saath rakhein? Dono chalte hain. Chalte `total` ke saath leaf test `total >= S` hai aur prune `total + suffix[i] < S`. `need = S - total` ke saath dono tests ek argument ko ek number se milate hain: `need <= 0` aur `need > suffix[i]`. Kam hilte hisse matlab off-by-one ki kam jagah, aur frame seedha dikhata hai ki wo lakshya se kitna door hai. Ye wahi choice hai jo lesson ne "abhi pahunchna baaki sum" ke saath ki thi.

`i == n` kyun nahi, `i ≥ n` kyun? **Aakhri** stall `i = n - 1` par pick `i + 2 = n + 1` par koodta hai. Wo call bhi ek leaf honi chahiye. Isi wajah se table `suffix` ko `n + 1` tak entries chahiye, dono 0:

```python
suffix = [0] * (n + 2)
for i in range(n - 1, -1, -1):
    suffix[i] = suffix[i + 1] + a[i]
```

#### Prune surakshit kyun hai

Prune ek branch phenk deta hai, to hume pakka hona chahiye ki us branch me `S` tak pahunchne wala **koi** sahi set nahi. Stall `i` se poora karne ka koi bhi sahi tareeka lo: wo `i..n-1` me se kuch stalls pick karta hai, to uski footfall un sab ki footfall, `suffix[i]`, se zyada nahi (saari values positive hain, to stalls chhodne se sum kabhi nahi badhta). Agar `need > suffix[i]`, to har tareeka kam padta hai. To branch me 0 achhe sets hain, aur 0 lautana bilkul sahi hai.

Dhyan do ki bound fire niyam ko nazarandaaz karta hai: ye padosi stalls bhi jodta hai. Isse ye asli sabse achhe ant se kamzor hai, par ye **hamesha** ek upper bound hai, aur iska kharcha ek table lookup hai. Tez bound zyada kaatta, par use nikaalne me zyada kaam lagta.

> **Note:** Pruning niyam ek chhota proof hai: "is branch me kuch bhi jawab nahi ho sakta". `if` likhne se pehle proof likho, ek vaakya me hi sahi. Yahan proof ko positive values chahiye: negative footfall ke saath stall chhodne se sum badh sakta hai, `suffix[i]` upper bound nahi rehta, aur niyam badalna padta.

#### Prune kitna bachata hai?

`10^6` tak ki footfall wale 30 stalls ki ek random qataar par bina padosiyon ka sabse achha total `8906219` tha. Ye raha ki alag targets ke liye recursion ne prune ke saath aur bina kitni calls ki:

```text
S as a share of the best   answer     calls without prune   calls with prune
0%  (S = 0)                2178309    4356617               4356617
50%                        904729     4356617               2717701
75%                        21950      4356617               381473
90%                        165        4356617               76073
100% (S = best)            1          4356617               26067
```

Chhote `S` par lagbhag har set gina jaata hai, aur kuch kaata nahi ja sakta: jawab khud millions me hai, aur hum har gini leaf par jaate hain. Bade `S` par prune 90% ya usse zyada kaam hata deta hai. Sabse bura case `S = 0` hai, aur tab bhi lagbhag `4.4 · 10^6` calls yahan har language me ek second se kaafi kam me chalti hain; Python sabse dheema hai, aur uske paas bhi jagah bachi hai.

#### Doosra prune: pehle hi kaafi

Upar wala prune us branch ko rokta hai jo `S` tak **kabhi** nahi pahunch sakti. Iski ek parchhai hai: wo branch jo **pehle hi** `S` tak pahunch chuki. Agar stall `i` par `need ≤ 0`, to har sahi ant gina jaata hai, chahe wo kuch bhi pick kare, kyunki footfall sirf judti hai. Stalls `i..n-1` ke sahi ant ki ginti `m = n - i` stalls me bina padosiyon wale sets ki ginti hai, jo Observation 2 se `fib(m + 2)` hai. Fibonacci numbers ki ek table ise ek kadam me batati hai:

```python
if need <= 0:
    return fib_table[n - i + 2]   # every finish counts
```

Is doosre niyam ke saath `S = 0` ek hi call leta hai. References ise use nahi karte, do wajah se: `n ≤ 30` ke liye seedha search pehle hi kaafi tez hai, aur pehla niyam wo hai jo har search samasya ko chahiye, jabki doosra sirf isliye chalta hai kyunki yahan hum **saare** ant ginte hain. Hum ise dikhate hain kyunki ye har node par poochhne wale do sawaalon ka achha udaharan hai: "kya ye branch abhi bhi safal ho sakti hai?" aur "kya ye pehle hi safal ho chuki?"

#### Index 0 se haath se chalao

Chalo pehla sample chalate hain: `a = [3, 1, 4, 2]`, `S = 5`, to `suffix = [10, 7, 6, 2, 0, 0]`.

```text
countWays(0, 5)          5 <= 10: go on
  countWays(1, 5)        skip 3.  5 <= 7: go on
    countWays(2, 5)      skip 1.  5 <= 6: go on
      countWays(3, 5)    skip 4.  5 > 2: prune, return 0
      countWays(4, 1)    pick 4.  1 > 0: prune, return 0
    countWays(2, 5)      returns 0 + 0 = 0
    countWays(3, 4)      pick 1.  4 > 2: prune, return 0
  countWays(1, 5)        returns 0 + 0 = 0
  countWays(2, 2)        pick 3.  2 <= 6: go on
    countWays(3, 2)      skip 4.  2 <= 2: go on
      countWays(4, 2)    skip 2.  2 > 0: prune, return 0
      countWays(5, 0)    pick 2.  0 <= 0, and i >= n: a leaf, need <= 0, return 1
    countWays(3, 2)      returns 0 + 1 = 1
    countWays(4, -2)     pick 4.  -2 <= 0, i >= n: a leaf, return 1
  countWays(2, 2)        returns 1 + 1 = 2
countWays(0, 5)          returns 0 + 2 = 2
```

Jawab 2 hai: leaf `countWays(5, 0)` set `{3, 2}` hai (stalls 0 aur 3), aur `countWays(4, -2)` `{3, 4}` hai (stalls 0 aur 2). Teen baatein dekho. Poori "skip 3" taraf kuch hi calls ke baad kat gayi, kyunki stall 0 ke bina zyada se zyada 7 bachta hai aur gehre frames 5 tak nahi pahunch sakte the. Call `countWays(5, 0)` `n + 1` wala case hai: ye aakhri stall par pick se aayi. Aur `countWays(4, 1)` `suffix[4] = 0` se prune hui: koi stall nahi bacha, par 1 abhi bhi kam hai.

#### Doosre sample par haath se chalao

`a = [5, 5, 5, 5, 5]`, `S = 0`. Prune kabhi nahi chalta, kyunki har jagah `need ≤ 0 ≤ suffix[i]`. Har leaf 1 lautati hai, to recursion leaves ginti hai: `L(5) = L(4) + L(3) = 8 + 5 = 13`. Frames me: `countWays(0, 0)` = `countWays(1, 0)` (8 leaves, stalls 1..4 ke sets) + `countWays(2, -5)` (5 leaves, stalls 2..4 ke sets, har ek me stall 0 juda).

#### Ek aur haath ka run: beech me ek strong stall

`a = [1, 1000000, 1]`, `S = 1000000`, `suffix = [1000002, 1000001, 1, 0, 0]`.

```text
countWays(0, 1000000)        go on
  countWays(1, 1000000)      skip stall 0.  go on
    countWays(2, 1000000)    skip stall 1.  1000000 > 1: prune, 0
    countWays(3, 0)          pick stall 1.  a leaf, need <= 0: 1
  countWays(1, ...)          returns 1
  countWays(2, 999999)       pick stall 0 (and skip stall 1).  999999 > 1: prune, 0
countWays(0, ...)            returns 1
```

Sirf akela `{1000000}` chalta hai: stall 0 pick karna stall 1 ko mana karta hai, aur uske baad sirf 1 visitor bachta hai, jo prune turant dekh leta hai. Jawab 1 hai.

#### Kya do calls ka kram matter karta hai?

Ginne ke liye nahi: `skip + pick` aur `pick + skip` same number hain. Kram sirf ye tay karta hai ki **kaunsi** leaves pehle aati hain. Ye tab matter karta hai jab hum sets print karein (lines ka kram badalta hai) ya pehle sahi set par ruk jaayein, jaise lesson ke "ek dhoondho aur ruko" wale version me. Tab "pehle pick" aksar bada total jaldi dhoondhta hai, kyunki wo stalls jaldi leta hai.

#### Dekhne laayak galat raaste

**Galat raasta 1: pick ke baad `i + 1` par jaana.** Ye lesson ka seedha pick/not-pick tree hai. Ye padosiyon ko allow karta hai, to kaafi footfall wala har subset ginta hai. Pehle sample par ye `{3, 1, 4}`, `{1, 4}` aur dooson ko bhi ginta hai, aur 2 ki jagah 9 print karta hai. `n = 30` aur `S = 0` par ye `2^31` calls bhi karega. **Seekh: "koi do padosi nahi" jaisa niyam recursion ki shakal me aata hai (agli call kahan jaati hai), aakhir ke check me nahi.**

**Galat raasta 2: "show ko kam se kam ek stall chahiye".** Kuch hal leaf ko sirf tab ginte hain jab kuch pick hua ho. Statement kehta hai ki `S = 0` par khaali set gina jaata hai, to doosre sample par wo 13 ki jagah 12 print karte hain. Har `S ≥ 1` par wo sahi hain, isiliye ye bug kai tests me bach jaata hai. **Seekh: khaali case ke niyam utne hi dhyan se padho jitna main niyam, aur `S = 0` jaan-boojh kar test karo.**

**Galat raasta 3: base case `i == n`.** Sirf `i == n` base case ho to stall `n - 1` par pick `countWays(n + 1, ...)` call karta hai, jo pakdi nahi jaati. Ye `suffix[n + 1]` padhta hai (agar table me `n + 1` entries hain to range ke bahar) aur phir `a[n + 1]`. Java aur Python me ye exception hai; C++ me undefined behaviour. **Seekh: jab call do se kood sakti hai, to base case `i >= n` hona chahiye, aur jo bhi table wo padhe wo `n + 1` ke liye kaafi lambi honi chahiye.**

**Galat raasta 4: galat sign se prune.** `need > suffix[i]` ki jagah `need >= suffix[i]` likhne se wo branches phenk di jaati hain jinhe **theek** bacha hua sab chahiye. Ek stall bacha ho aur `need` uski footfall ke barabar ho, to wo akela stall `S` tak pahunchta, aur prune use kho deta. **Seekh: pruning niyam ka off-by-one chupchaap jawab kho deta hai; wo case test karo jahan bound theek pahunchta hai.**

#### Ye sahi kyun hai: ek chhota proof

Leap of faith se maano ki har bade `i` ke liye `countWays` sahi hai. Agar prune chale, to upar ke tark se jawab 0 hai. Agar `i ≥ n`, to poora karne ka ek tareeka hai (aur kuch nahi chunna), aur wo theek tab achha hai jab `need ≤ 0`. Warna har sahi ant ya to stall `i` skip karta hai (tab baaki `i + 1` se same `need` ke saath koi sahi ant hai) ya use pick karta hai (tab stall `i + 1` skip hona chahiye, aur baaki `i + 2` se `need - a[i]` ke saath koi sahi ant hai). Ye do group overlap nahi karte aur har ant cover karte hain, to sum hi ginti hai.

#### Kitni gehri?

Har call `i` ko 1 ya 2 aage badhati hai, to stack zyada se zyada `n + 1 = 31` frames gehra hai. Yahan kisi language ko bada stack nahi chahiye.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya pick `i + 2` par koodta hai, aur skip `i + 1` par jaata hai? Haan.
- Kya base case `i >= n` hai, taaki `i = n + 1` bhi leaf ho? Haan.
- Kya `suffix` me `n + 2` entries hain, `suffix[n] = suffix[n + 1] = 0` ke saath? Haan.
- Kya prune `need > suffix[i]` (strict) hai, base case se pehle jaancha gaya? Haan. Leaf par `suffix[i] = 0`, to `need > 0` wali leaf prune hoti hai, aur `need ≤ 0` wali gini jaati hai.
- Kya pehli call `need = S` use karti hai, taaki khaali set sirf `S = 0` par gina jaaye? Haan.
- Kya ginti aise type me hai jo 2178309 rakh sake? Haan, `int` bhi rakhta hai; references phir bhi 64 bits use karte hain.

Python, C++ aur Java references `ok`, `skip`, `pick` aur `total` ko naam wale variables me rakhte hain, taaki dry run har frame ka nateeja dikha sake.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Dekho stall pick hone par `need` kaise ghatta hai, prune un branches ko kaise kaatta hai jo 5 tak nahi pahunch sakti, aur ginti wapas upar kaise aati hai.

[[visual:stalls-dry-run]]

### Time complexity kya hai?

Prune ke bina tree me `fib(n + 2)` leaves aur lagbhag do guna calls hain, har ek `O(1)`. To Time complexity `O(fib(n + 2))` hai, lagbhag `O(1.62^n)`: `n = 30` ke liye `4.4 · 10^6` calls. Prune kabhi kaam nahi badhata aur aksar zyadatar hata deta hai. Brute force `O(2^n · n)` hai.

### Space complexity kya hai?

Recursion zyada se zyada `n + 1` frames gehri hai, aur suffix table me `n + 2` entries hain: `O(n)`.

### Dilchasp observations

- "Koi do padosi nahi" niyam ne `2^n` leaves wale binary tree ko `fib(n + 2)` leaves wale Fibonacci tree me badal diya, bas ek call me `i + 1` ko `i + 2` karke.
- Bina padosiyon wale sets ki ginti usi wajah se Fibonacci niyam maanti hai jis wajah se recursion: "pehla skip karo" ya "use pick karo aur doosra skip karo".
- Prune isliye chalta hai kyunki footfall positive hai. Positive values "baaki zyada se zyada `suffix[i]` jod sakte hain" ko sach banati hain.
- `S = 1` ka jawab `S = 0` ke jawab se 1 kam hai, kyunki sirf khaali set bahar hota hai (har footfall kam se kam 1 hai). Hamare edge tests is jode ko jaldi self-check ki tarah use karte hain: 16 stalls ke liye 2584 aur 2583.
- `S = 0` par jawab ek Fibonacci number hai aur kuch prune nahi ho sakta: kaam jawab jitna bada hai, kyunki recursion apni leaves ek-ek karke ginti hai.
- Same subproblem `countWays(i, need)` same arguments ke saath kai baar aa sakta hai. Un jawabon ko yaad rakhna agle stage ka idea hai, jahan `S = 0` ki ginti 30 steps ka ek loop ban jaati hai.

### Aam galtiyan

- Pick ke baad `i + 1` par jaana, jo padosiyon ko allow karta hai.
- `S = 0` par khaali set chhodna, ya `S > 0` par use ginna.
- Base case `i == n` (aakhri stall par pick `n + 1` tak pahunchta hai).
- `n + 1` entries ki suffix table.
- `>` ki jagah `>=` se prune.
- Aise bound se prune jo asli upper bound nahi, jaise sirf stall `i` ki footfall.
- Pehle aur aakhri stall ko padosi maanna: qataar ghoom kar nahi judti.
- Shared counter ko galat reset karna: agar ginti lautane ki jagah global variable me rakhi hai, to pehli call se pehle 0 se shuru ho aur uske khatam hone ke baad hi padhi jaaye.

### Hamare tests kaunse edge cases jaanchte hain

`n = 1` jahan target 0, pahuncha hua ya chhoota hua hai; do padosi jo sirf saath me `S` tak pahunchte; `S = 0` (khaali set gina jaata hai, aur jawab Fibonacci number hai: 16 stalls ke liye 2584, 30 ke liye 2178309); `S = 1` (khaali ke alawa sab); `S` sabse achhe total ke barabar aur usse ek zyada; saari footfall barabar; do kamzor stalls ke beech ek strong stall; aur chhote aur bade targets ke saath `n = 30` tak ki random qataarein.

### Interview follow-ups

- "Bina padosiyon wala set sabse zyada kitni footfall tak pahunch sakta hai?" `+` ki jagah `max` ke saath wahi tree; tez version do chalti values rakhta hai, "aakhri stall liya to sabse achha" aur "nahi liya to sabse achha", jaise hamara test generator karta hai.
- "Stalls ek circle me hain, to pehla aur aakhri bhi padosi hain." Do baar hal karo: ek baar aakhri stall ke bina, ek baar pehle ke bina, aur ginti dhyan se jodo (jo set dono me se koi use nahi karta wo dono me gina jaata hai).
- "Zyada se zyada `k` shows." Ek aur argument rakho, ab tak ke shows ki ginti, aur jab wo `k` tak pahunche to prune karo.
- "Agar `n` 100 ho?" `fib(102)` bahut zyada leaves hain. Har `(i, need)` jode ka jawab yaad rakho, ya `S = 0` ke liye bas Fibonacci niyam se gino. Yahi dynamic programming ki shuruaat hai.
- "Har sahi set print karo." Chune hue stalls ko push aur pop wali list me rakho; tree wahi hai, aur output jawab jitna bada hai.
- "Har show ka paisa bhi lagta hai, aur budget `B` hai." Kharch hua paisa doosre argument ki tarah rakho aur jab wo `B` paar kare to prune karo. Har nayi limit ek aur argument aur ek aur check hai, jabki tree apni do-kadam wali shakal rakhta hai.
- "Footfall negative ho sakti hai (aisa stall jo logon ko bhagata hai)." Suffix prune ab sahi nahi. Bound ki jagah `i` se aage ki **positive** values ka sum lo: wo phir bhi kisi bhi ant ka upper bound hai.

**Reflection naye idea ko purane se jodta hai: lesson ka pick/not-pick tree "skip karke ek kadam, ya pick karke do kadam" ban jaata hai, aur uski leaves pehle chapter ke Fibonacci numbers ban jaati hain. Prune lesson ka "ek dhoondho aur jaldi ruko" wala idea ulta karke hai: jab kuch mil hi nahi sakta to jaldi ruko.**
