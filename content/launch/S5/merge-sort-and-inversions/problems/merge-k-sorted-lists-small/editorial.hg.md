## Samasya

**`k` sorted lists (kul `N` numbers) ko ek sorted list me rounds me merge karo: har round list 1 aur 2, 3 aur 4, aur aage merge karta hai, aur odd aakhri list muft me agle round ke aakhir me intezaar karti hai. `p` aur `q` numbers ke merge ka kharcha `p + q` moves hai. Aakhri list aur kul moves print karo.**

```text
Input          Output
5              1 2 3 4 4 5 6 7 8 9 10
2 3 9          29
3 1 4 4
1 7
3 2 8 10
2 5 6
```

Round 1 ka kharcha `5 + 4`, round 2 ka `9`, round 3 ka `11`: `29` moves.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhenge, to baad me galtiyan kam hongi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal zaroori hain: "move theek-theek kya ginta hai?" aur "jis list ka saathi nahi, uska kya hota hai?". Aakhri list kai tareekon se sahi mil jaati hai; move ginti tabhi sahi hai jab rounds bilkul theek chalaye jaayein.

Statement ko uske **key hisson** me todte hain:

- Hume `k` lists milti hain, har ek **pehle se sorted**, halke se bhaari ki taraf. Kuch **khaali** ho sakti hain.
- Hum unhe **jodiyon ke rounds** me merge karte hain, maujooda kram me: (1, 2), (3, 4), ...
- **Odd aakhri list intezaar karti hai**: bina badle agle round ki lists ke **aakhir** me jaati hai, aur kharcha **0**.
- `p` aur `q` numbers ke merge ka kharcha **`p + q`** hai: nayi list me likha har number ek move hai.
- Hum **do lines** print karte hain: aakhri sorted list, phir kul moves.

Koi bhi logic se pehle, un functions ka dhaancha likhte hain jinhe hum bharenge:

```cpp
vector<int> mergeTwo(const vector<int>& a, const vector<int>& b) {
    // two pointers: the usual merge of two sorted lists
}

vector<int> mergeRounds(vector<vector<int>> lists, long long& moves) {
    // while more than one list: one round of pairs, the odd list waits at the end
    // add p + q to moves for every merge
}
```

Abhi har line nahi pata. Par ye dikhta hai ki samasya ke do hisse alag-alag galat ho sakte hain: merge khud, aur rounds ka hisaab-kitaab.

### Input ke baare me sawaal

- Kitni lists? **1000 tak.**
- Kul kitne numbers? **`7 · 10^4` tak.**
- Kya list khaali ho sakti hai? **Haan.** Wo rounds me baaki lists ki tarah hissa leti hai.
- Kya vazan dohraaye ja sakte hain? **Haan**, ek list ke andar bhi aur lists ke beech bhi.
- Kya har list sorted hai? **Haan**, halke se bhaari ki taraf. Kisi ek list ko sort karne ki zaroorat nahi.

### Tareeke ke baare me sawaal

- Kya jodiyan tay hain? **Haan.** List 1 aur 2, phir 3 aur 4, us round ke maujooda kram me. Hum "do sabse chhoti lists" nahi chun sakte.
- Intezaar wali list kahan jaati hai? Agle round ki lists ke **aakhir** me.
- Kya `k = 1` ko round chahiye? **Nahi.** Zero rounds, zero moves.
- Kya moves vazan par tike hain? **Nahi, sirf sizes par.** `p` aur `q` numbers ka merge hamesha `p + q` likhta hai, values chahe jo hon.

### Kharche ke baare me sawaal

- Kya comparison ka kharcha hai? **Nahi.** Sirf likhna ginta hai. 2 aur 3 numbers ka merge 4 ya kam comparisons kar sakta hai, par hamesha 5 numbers likhta hai.
- Kya aakhri list aakhir me ek baar aur "likhi" jaati hai? **Nahi.** Aakhri merge ne use bana diya; print karna move nahi hai.
- Kya khaali list ke saath merge ka kharcha hai? **Haan, doosri list ka size**, kyunki uske saare numbers nayi list me likhe jaate hain.
- Kya kai rounds tak intezaar karne wali list kuch deti hai? **Nahi**, kabhi nahi, chahe kitni baar intezaar kare.

### Output ke baare me sawaal

- Moves kitne bade ho sakte hain? Har round har number ko zyada se zyada ek baar likhta hai, aur `k ≤ 1000` ke liye zyada se zyada 10 rounds hain, to zyada se zyada **`7 · 10^5`**. Ye `int` me aa jaata hai; 64-bit counter se nuksaan nahi.
- Sabse chhota jawab? **0**, jab `k = 1`.

> **Note:** "Moves sirf sizes par tike hain" wala observation bahut kaam ka hai. Ye doosri line nikaalne ka ek doosra, alag tareeka deta hai: rounds ko sirf list sizes par chalao, bina koi merge kiye. Hamara brute force theek yahi karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
k = 1: [4, 4, 9]          ->  4 4 9,   0 moves
```

**Kyun ye example?** Ye sabse chhota case hai. Koi saathi nahi, koi round nahi. Jo loop "hamesha ek round karta hai", wo yahan galat hoga.

```text
k = 2: [], [1, 2, 3, 4]   ->  1 2 3 4, 4 moves
```

**Kyun ye example?** Khaali list bhi jodi banati hai. Merge doosri list ke 4 numbers likhta hai, to kharcha 4 hai. Khaali list round se pehle "gaayab" nahi hoti.

```text
k = 3: [1, 5], [2, 6], [3, 7]
round 1: [1, 5] + [2, 6] -> [1, 2, 5, 6]   cost 4;  [3, 7] waits
round 2: [1, 2, 5, 6] + [3, 7]              cost 6
total = 10
```

**Kyun ye example?** Sabse chhoti odd ginti. Teesri list ek baar muft me intezaar karti hai, aur phir round 2 me judti hai.

Pehle sample ko apna main example chunte hain. Isme 5 lists hain, to intezaar ka niyam do baar dikhta hai (round 1 aur 2 me), sizes alag hain (2, 3, 1, 3, 2), aur ye haath se karne layak chhota hai. Lists ko statement ki tarah 1 se number dete hain, aur sizes bracket me likhte hain:

```text
start:    A=[3, 9](2)   B=[1, 4, 4](3)   C=[7](1)   D=[2, 8, 10](3)   E=[5, 6](2)
round 1:  A+B -> [1, 3, 4, 4, 9](5)      cost 5
          C+D -> [2, 7, 8, 10](4)        cost 4
          E waits                         cost 0
          lists now: AB(5)  CD(4)  E(2)            moves = 9
round 2:  AB+CD -> [1, 2, 3, 4, 4, 7, 8, 9, 10](9)  cost 9
          E waits                         cost 0
          lists now: ABCD(9)  E(2)                 moves = 18
round 3:  ABCD+E -> [1, 2, 3, 4, 4, 5, 6, 7, 8, 9, 10](11)   cost 11
          lists now: one list                     moves = 29
```

Kuch observations:

- **Har round har number ko zyada se zyada ek baar likhta hai.** Merge hui jodi ka number ek baar likha jaata hai; intezaar wali list ka number bilkul nahi.
- **Lists ki ginti `5 → 3 → 2 → 1` chalti hai.** Har round `m` lists ko `⌈m / 2⌉` banata hai. To lagbhag `log2 k` rounds hain.
- **List `E` ne do baar intezaar kiya aur sirf ek baar likhi gayi**, bilkul aakhir me. Intezaar wali list ke liye intezaar sasta hai.

### Brute force

Sabse seedha pehla idea ek-ek karke merge karna hai: list 1 se shuru karo, usme list 2 merge karo, phir list 3, aur aage.

```python
acc = lists[0]
moves = 0
for t in range(1, k):
    moves += len(acc) + len(lists[t])
    acc = merge_two(acc, lists[t])
```

Aakhri list sahi hai. Par sample par iske moves index 0 se gino:

```text
acc = A(2)
+ B(3):  acc has 5, cost 5
+ C(1):  acc has 6, cost 6
+ D(3):  acc has 9, cost 9
+ E(2):  acc has 11, cost 11
total = 31
```

**Lekin ye galat jawab hai!** Statement 29 maangta hai, rounds ka kharcha. Ek-ek wala tareeka alag prakriya hai, to uska kharcha alag hai. Ye dheema bhi hai: badhta result har kadam me dobara likha jaata hai. Agar saari lists ka size `N / k` ho, to kadam `t` lagbhag `t · N / k` numbers likhta hai, aur kul lagbhag `N · k / 2` hai. `k = 1000` aur `N = 7 · 10^4` par ye lagbhag `3.5 · 10^7` writes hain: Python me kai second.

**Seekh: jab samasya kharcha tay karti hai, to prakriya jawab ka hissa hai. Ek hi list dene wale do tareekon ke kharche bahut alag ho sakte hain, aur maanga sirf ek gaya hai.**

Behtar kya hoga? Dabbe dekho:

- **`O(N log k)`**: aadha hote jaane wali prakriya ke har level par har number ek baar likha jaata hai, aur `log2 k` levels hain.
- **`O(N log N)`**: saare numbers ikattha karke sort karo. List ke liye kaafi tez, par koi move ginti nahi deta, aur ye bhool jaata hai ki lists pehle se sorted hain.
- **`O(N · k)`**: ek-ek wala tareeka, ya har baar `k` fronts me se sabse chhota chunna.

Rounds theek `O(N log k)` wala dabba hain, to chalo unhe dhyaan se likhte hain.

### Optimal

Rounds **lists par bottom-up merge sort** hain. Bottom-up merge sort me width 1 ke runs jodiyon me merge hokar width 2 ke runs bante hain, phir 4, aur aage, aur jis run ka saathi nahi wo agle pass ka intezaar karta hai. Yahan "runs" di gayi lists hain, pehle se sorted, to hum seedhe merging se shuru karte hain.

**Kadam 1: do sorted lists merge karo.** Ye lesson ka merge hai: two pointers, chhota front lo, aur ek list khatam hone par baaki copy karo.

```python
def merge_two(a, b):
    out = []
    i, j = 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i]); i += 1
        else:
            out.append(b[j]); j += 1
    out += a[i:]
    out += b[j:]
    return out
```

Ye theek `len(a) + len(b)` numbers likhta hai, to ek merge ka kharcha bas sizes ka jod hai. Agar `a` khaali hai, to loop kuch nahi karta aur poora `b` copy hota hai: phir bhi `len(b)` writes.

**Kadam 2: ek round.** Lists par 2 ke kadam se chalo. Har jodi `(t, t + 1)` ko merge karo, kharcha jodo, aur result agle round ki list me rakho. Agar ginti odd hai, to aakhri list ka saathi nahi: use bina badle agle round ke aakhir me rakho, aur kuch mat jodo.

```text
mergeRounds(lists):
    moves = 0
    while number of lists > 1:
        nxt = empty
        for t = 0, 2, 4, ... while t + 1 < number of lists:
            nxt.append(mergeTwo(lists[t], lists[t + 1]))
            moves += size(lists[t]) + size(lists[t + 1])
        if number of lists is odd:
            nxt.append(last list)          # waits, costs 0
        lists = nxt
    return lists[0], moves
```

Loop ki shart `t + 1 < number of lists` dekho. Ye akeli aakhri list se pehle ruk jaati hai, bilkul lesson ke bottom-up merge sort ki shart `lo + width < n` ki tarah.

Ab, ye kitna tez hai? Example me dikhi do baatein saabit karte hain.

**Baat 1: ek round zyada se zyada `N` numbers likhta hai.** Har number theek ek list ka hai. Agar wo list merge hoti hai, to number ek baar likha jaata hai; agar intezaar karti hai, to nahi. To ek round ka kharcha zyada se zyada `N` hai.

**Baat 2: `⌈log2 k⌉` rounds hain.** Ek round `m` lists ko `⌈m / 2⌉` lists banata hai. `k ≤ 1000` se shuru karke: `1000 → 500 → 250 → 125 → 63 → 32 → 16 → 8 → 4 → 2 → 1`, yaani 10 rounds. Aam taur par `r` rounds ke baad zyada se zyada `⌈k / 2^r⌉` lists bachti hain, to `r = ⌈log2 k⌉` rounds kaafi hain.

Dono milkar: **kul kaam aur kul moves zyada se zyada `N · ⌈log2 k⌉` hain**, zyada se zyada `7 · 10^4 · 10 = 7 · 10^5`. Ise ek-ek wale `3.5 · 10^7` se milao.

> **Note:** Ye merge sort jaisi hi ginti hai: tree ka ek level zyada se zyada `n` items likhta hai, aur lagbhag `log2` levels hain. Ek-ek number wali `k = N` lists ke saath hamare rounds **hi** bottom-up merge sort hain, aur moves theek uske kul writes hain.

Sample par baat 1 jaancho: round 1 ne 11 me se 9 numbers likhe (E ne intezaar kiya), round 2 ne 9 (E ne phir intezaar kiya), round 3 ne saare 11. Har round ne zyada se zyada 11 likhe. Theek. Aur kul, `9 + 9 + 11 = 29`, phir se jawab hai, doosre tareeke se gina hua.

Ab merge khud, haath se, round 1 ki pehli jodi ke liye, `A = [3, 9]` aur `B = [1, 4, 4]`:

```text
i=0 (3), j=0 (1):  1 < 3, take 1 from B     out = [1]
i=0 (3), j=1 (4):  3 <= 4, take 3 from A    out = [1, 3]
i=1 (9), j=1 (4):  4 < 9, take 4 from B     out = [1, 3, 4]
i=1 (9), j=2 (4):  4 < 9, take 4 from B     out = [1, 3, 4, 4]
B is empty: copy the rest of A              out = [1, 3, 4, 4, 9]
written: 5 = 2 + 3
```

**Kyun ye example?** Ye dikhata hai ki kharcha is par nahi tika ki pointers kaise chalte hain. Chaar kadmon me comparison tha aur aakhri ek seedhi copy thi, par paanchon numbers theek ek baar likhe gaye.

Ab doosra sample, ek khaali list ke saath: `[5]`, `[]`, `[1, 2]`, `[3]`.

```text
round 1:  [5] + []      -> [5]          cost 1
          [1, 2] + [3]  -> [1, 2, 3]    cost 3
          lists now: (1) (3), even, nobody waits      moves = 4
round 2:  [5] + [1, 2, 3] -> [1, 2, 3, 5]   cost 4    moves = 8
```

**Kyun ye example?** Khaali list kisi bhi list ki tarah `[5]` ke saath jodi banati hai, aur merge apne saathi ka ek number likhta hai. Agar hum shuru me khaali lists hata dete, to lists `[5], [1, 2], [3]` hotin, jodiyan badal jaatin, aur kharcha 8 ki jagah `3 + 4 = 7` hota. Is prakriya me khaali lists asli lists hain.

Kyunki kharcha sirf sizes par tika hai, hum rounds sirf sizes par bhi chala sakte hain. Ye ek-ek number wali saat lists ka edge test hai:

```text
sizes:   1 1 1 1 1 1 1          (7 lists)
round 1: 2 2 2, 1 waits         cost 6     (4 lists)
round 2: 4, 3                   cost 7     (2 lists: the 1 joined the 2 at the end)
round 3: 7                      cost 7     (1 list)
total = 20
```

Round 2 dekho: lists `2, 2, 2, 1` thi, even ginti, to round 1 ki intezaar wali list ko turant saathi mil gaya. List zyada se zyada tab tak intezaar karti hai jab tak lists ki ginti even na ho jaaye, aur wo hamesha aakhir me rehti hai, to uski jodi hamesha pichhle round ki aakhri merge hui list se banti hai.

Ab tak ka recap:

1. `mergeTwo` two-pointer merge hai; ye `p + q` numbers likhta hai.
2. Ek round jodiyan `(0, 1), (2, 3), ...` merge karta hai aur odd aakhri list ko bina badle, muft, agle round ke aakhir me bhejta hai.
3. Har round zyada se zyada `N` numbers likhta hai, aur `⌈log2 k⌉` rounds hain: `O(N log k)`.

Ab galat raaste. Pehla: odd list bhool jaana.

```cpp
for (size_t t = 0; t + 1 < lists.size(); t += 2)
    nxt.push_back(mergeTwo(lists[t], lists[t + 1]));
lists = nxt;   // the last list of an odd round is gone
```

Sample par `E = [5, 6]` round 1 me gaayab ho jaati hai, aur aakhri list me sirf 9 numbers hain. **Seekh: jab cheezon ki jodiyan banao, hamesha poochho "aur agar ginti odd hai to?". Loop ki shart `t + 1 < size` chupchaap aakhri item chhod deti hai, to use loop ke turant baad sambhaalna padta hai.**

Doosra galat raasta: intezaar wali list agle round ke **aage** jaati hai. Aakhri list phir bhi sahi hai, kyunki aakhir me sab merge hota hi hai. Par jodiyan badal jaati hain. Sample par round 2 `E(2), AB(5), CD(4)` se shuru hota hai: wo `E + AB` 7 me merge karta hai, aur `CD` intezaar karti hai; round 3 `CD + EAB` 11 me merge karta hai. Kul `9 + 7 + 11 = 27`, 29 nahi. **Seekh: tay kharche wali prakriya me items ka kram paribhasha ka hissa hai. "Aakhir me" chhoti baat nahi.**

Teesra galat raasta: intezaar ka kharcha lagana. Learner sochta hai "intezaar wali list agle round me copy hoti hai, to uske numbers likhe jaate hain". Par statement kehta hai intezaar wali list **bina badle** aage jaati hai aur kuch kharcha nahi; code me hum bas uska reference khiskaate hain, uske numbers nahi likhte. Sample par ye `E` ke do intezaaron ke liye `2 + 2 = 4` jod deta hai, aur 33 print karta hai. **Seekh: theek wahi gino jise statement move kehta hai, wo nahi jo tumhara code sanyog se karta hai.**

Chautha galat raasta brute force wala ek-ek tareeka hai: list sahi, kharcha galat, aur `k = 1000` ke liye bahut dheema.

Ek aur lalchaata roop hai: lists par **recursive** divide and conquer. Lists `0..mid` ko recursively merge karo, lists `mid + 1..k − 1` ko recursively, phir dono results merge karo. Ye bhi `O(N log k)` hai aur aakhri list wahi deta hai. Par iski jodiyan alag hain! Hamare sample par, `mid = 2` ke saath, ye `A + B` (5), phir use `C` ke saath (6), phir `D + E` (5), phir dono aadhe (11) merge karta hai: kul `27`. **Kyun ye example?** Ye dikhata hai ki do `O(N log k)` tareeke bhi kharche par alag ho sakte hain. Top-down beech se kaatta hai; bottom-up left se padosiyon ki jodi banata hai. Hamara statement bottom-up rounds tay karta hai, to hum wahi likhte hain. Koi recursion nahi, bas ek loop.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `mergeTwo` loop ke baad **dono** lists ka baaki copy karta hai? Haan, do tail loops.
- Kya `mergeTwo` me khaali list chalti hai? Haan: loop chhoot jaata hai aur doosri list copy hoti hai.
- Kya kharcha har merge par ek baar `size(a) + size(b)` jud raha hai? Haan.
- Kya round loop `t + 1 < size` hai, 2 ke kadam se? Haan.
- Loop ke baad, agar size odd hai, kya aakhri list **aakhir** me, **bina** kharche ke judti hai? Haan.
- Kya bahari loop ek list bachne par rukta hai, taaki `k = 1` par koi round na ho? Haan.
- Kya output do lines hai: spaces se alag numbers, phir moves? Haan.

Input padhne me ek chhoti si saavdhaani chahiye. Har list ki line uske size `m` se shuru hoti hai, aur khaali list wo line hai jisme sirf `0` hai. Agar saare tokens ek stream me padhte ho, to `m` padho aur phir theek `m` numbers; kabhi lines se tod kar ye mat maano ki har line me kam se kam ek vazan hai. Python me `sys.stdin.buffer.read().split()` se saare tokens ek saath padhna aur ek position pointer chalana aasan bhi hai aur tez bhi.

Print karna bhi speed ke liye maayne rakhta hai: output ki ek line me `7 · 10^4` numbers ho sakte hain. Line ek baar banao (Python aur JavaScript me `join`, Java me `StringBuilder`, C++ me `string`) aur ek call me print karo.

[[code-tabs]]

Dekho rounds ko kitna kam code chahiye: ek loop, ek `if`. Saavdhaani move ki paribhasha aur intezaar wali list ki jagah me lagi.

> **Note:** C me badhne wali lists nahi hoti, to reference pointers ka ek array `lists` aur sizes ka ek array `size` rakhta hai. Har merge theek `p + q` numbers ki jagah leta hai, do purani lists free karta hai, aur naya pointer unhi arrays ke aage wale hisse me wapas likhta hai. Intezaar wali list ka pointer bas khiskaya jaata hai, kabhi copy nahi hota.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain. Har merge apni banayi list aur uska kharcha dikhata hai; har intezaar wo list dikhata hai jo muft aage jaati hai.

[[visual:merge-rounds-dry-run]]

### Time complexity kya hai?

Har round zyada se zyada `N` numbers likhta hai, aur merges har likhe number par ek comparison ya ek copy karte hain. `⌈log2 k⌉` rounds hain. To time complexity **`O(N log k)`** hai, yahan zyada se zyada lagbhag `7 · 10^5` kadam. Ek-ek wala `O(N · k)` hota.

```text
k       rounds    worst moves (N = 7 * 10^4)    one by one (about N * k / 2)
2       1         70000                          70000
16      4         280000                         560000
1000    10        700000                         35000000
```

`N log k` kitna achha hai? Ek number ke moves socho. Har round me number ya to ek baar likha jaata hai ya intezaar karta hai. Jab saari `k = 2^r` lists ka size same ho, kisi round me odd ginti nahi hoti, to har number `r` rounds me se har ek me likha jaata hai. To same sizes aur `k` do ki ghaat ho to moves theek `N · log2 k` hain, aur hamari seema chhoo li jaati hai. Baaki cases me intezaar wali lists thoda bachaati hain, jaise sample me `E` ne kiya: wo teen ki jagah ek baar likhi gayi.

### Space complexity kya hai?

`O(N)`: maujooda round ki lists aur agle round ke liye ban rahi lists. Purani lists merge hote hi free ki ja sakti hain.

### Dilchasp observations

- Moves sirf lists ke sizes par tike hain, values par kabhi nahi. Program bina kuch merge kiye doosri line nikaal sakta hai.
- Ek-ek number wali `k = N` lists ke saath rounds theek bottom-up merge sort hain, aur moves uske kul writes.
- Intezaar wali list baaki se kam baar likhi jaati hai. Odd ginti wale round me aakhri list har number par ek write bachaati hai.
- Rounds jodi tay karne ke liye values kabhi nahi dekhte. Isiliye kharcha merging shuru hone se pehle pata hota hai, aur galat jodi aakhri list me kabhi nahi dikhti, sirf ginti me.
- Ek hi aakhri list kai prakriyaon se nikal sakti hai (rounds, ek-ek, top-down, heap). Sirf kharcha unhe alag karta hai.
- Har round lists ki ginti kam se kam aadhi karta hai, sizes chahe jo hon. Isiliye rounds ki ginti sirf `k` par tiki hai.

### Aam galtiyan

- Odd aakhri list chhod dena.
- Intezaar wali list ko agle round ke aage rakhna.
- Intezaar wali list ka size moves me jodna.
- Badhte result me ek-ek karke merge karna: alag moves aur `O(N · k)`.
- Writes ki jagah comparisons ginna: merge zyada se zyada `p + q − 1` comparisons karta hai par hamesha `p + q` writes.
- `k = 1` par bhi ek round karna, ya jodiyan banane se pehle khaali lists hata dena (jisse jodiyan badal jaati hain).
- `mergeTwo` me tail copy bhoolna, jisse lambi list ke aakhri numbers kho jaate hain.

Yahan achha **stress test** do alag programs ko milata hai: asli rounds, aur brute force jo library se saare numbers sort karta hai aur rounds sirf sizes par chalata hai. Dono ka koi code saanjha nahi, to jodi ya merge ka bug fark ki tarah dikh jaata hai.

### Hamare tests kaunse edge cases jaanchte hain

`k = 1` (koi round nahi), do barabar vazan, bhari lists ke paas khaali lists, kai khaali lists me sirf ek bhari list, kai rounds me odd ginti (`k = 3, 5, 7, 513, 997, 999`), saare vazan barabar, pehle se global kram wali lists, kai chhoti lists ke paas ek badi list, ek-ek number wali 1000 lists (bottom-up merge sort), aur `7 · 10^4` numbers wali `k = 1000` lists, jahan Python me ek-ek karke merge ka time khatam ho jaata hai.

### Interview follow-ups

- "Agar har baar kaunsi do lists merge karni hain ye chun sakte ho, taaki kharcha sabse kam ho?" Tab hamesha do **sabse chhoti** lists merge karo. Ye Huffman code banane wala hi greedy hai, sizes ke min-heap se, aur wo baad ka chapter hai.
- "Kya saari `k` lists ek saath merge kar sakte ho?" Haan, `k` fronts ko min-heap me rakho aur har baar sabse chhota lo: ye bhi `O(N log k)`, aur har number theek ek baar likha jaata hai. Iske "moves" bas `N` honge.
- "Kya recursively kar sakte ho?" Haan, lists ko aadhon me baanto aur dono results merge karo. Wahi complexity, par alag jodiyan, to alag kharcha: hamare sample par 29 ki jagah 27.
- "Agar lists memory se badi hon to?" Jodiyon ke rounds se hi badi files disk par sort hoti hain: har round sab kuch ek baar padhta aur likhta hai, to rounds ki ginti hi kharcha hai, aur ek round me do se zyada lists merge karne se rounds ghatte hain.
- "Kya kai log ek saath merging kar sakte hain?" Haan, aur ye rounds ki asli taakat hai. Ek round ke merges alag lists chhoote hain, to Bhavna har jodi alag clerk ko de sakti hai. Kaafi clerks ho to ek round utna samay leta hai jitna uska sabse bada merge, aur sirf `⌈log2 k⌉` rounds hain. Ek-ek wala tareeka baanta hi nahi ja sakta: har kadam ko pichhle kadam ka result chahiye.
- "Agar har list sorted na ho to?" Pehle har list sort karo (merge sort se, `m` size ki list ke liye `O(m log m)`), phir rounds chalao. Kul milakar ye phir bhi `O(N log N)` hai.
- "`k` `10^6` tak ho, sirf moves print karo?" Sirf sizes par chalao. Har round `O(number of lists)` hai, aur lists aadhi hoti jaati hain, to poora kaam `O(k)` hai.

**Reflection naye idea ko purane se jodta hai: rounds bottom-up merge sort hain, us level se shuru jahan runs di gayi lists hain; do sorted lists ka merge aur "odd run agle pass ka intezaar karta hai" wala niyam lesson jaisa hi hai, aur ye kharcha `N · k` se ghata kar `N log k` kar dete hain.**
