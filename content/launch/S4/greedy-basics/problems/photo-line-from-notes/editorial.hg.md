## Samasya

**`n` bachchon me se har ek ne note likha: apni height `h[i]` aur `k[i]`, line me unke aage kitne bachche kam se kam unke jitne lambe the. Line dobara banao aur aage se peeche tak bachchon ke numbers print karo.**

```
Input:
6
1520 1
1380 4
1610 0
1450 2
1610 1
1450 0

Output:
6 3 4 1 2 5
```

Aage se line `1450, 1610, 1450, 1520, 1380, 1610` hai. Bachcha 4 (1450, count 2) check karo: aage bachcha 6 (1450, same height, to ginta hai) aur bachcha 3 (1610) khade hain. Bachcha 2 (1380, count 4) check karo: wo sabse chhota hai, to aage ke saare 4 bachche ginte hain. Bachcha 5 (1610, count 1) check karo: aage sirf bachcha 3 kam se kam utna lamba hai.

## Samasya samjho

Turant code par mat koodo. Notes ek chalaak tarah ka suraag hain, to chalo theek se samjho ki har ek kya kehta hai.

- **Bachche `i` ka note** ek jodi `(h[i], k[i])` hai.
- **`k[i]` aage ke un bachchon ko ginta hai jo lambe hain ya barabar lambe.** Aage ke chhote bachche **nahi** gine jaate. Peeche wale kabhi nahi gine jaate.
- **Same height ginti hai.** 1500 height ke 2 bachche, ek doosre ke peeche: peeche wala aage wale ko ginta hai.
- **Notes sach hain.** Wo asli line se aaye hain, to hume kabhi "impossible" nahi kehna.
- **Output** bachchon ke numbers hain, 1-based, aage se peeche tak.

Ye raha Sample 1 asli line ki tarah, har bachche ke note ke saath:

| jagah | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| bachcha | 6 | 3 | 4 | 1 | 2 | 5 |
| height | 1450 | 1610 | 1450 | 1520 | 1380 | 1610 |
| count | 0 | 0 | 2 | 1 | 4 | 1 |

Counts dobara padho: bachche 1 (1520) ke aage 4 bachche hain, par sirf bachcha 3 (1610) kam se kam utna lamba hai, to uska count 1 hai. Count position nahi hai.

> **Note:** Interview me pehle poochho "kya same height ginti hai?". Agar sirf strictly lambe bachche gine jaate, to barabar heights ko ulte order me sambhalna padta, aur ek niyam ke liye likha code doosre par fail hota hai.

Hal ka dhaancha, hal jaane se pehle:

```
read the n notes -> put the children in a clever order -> place each one -> print the line
```

### Input ke sawaal

- Kitne bachche? **1 se 2000 tak.** Chhota: O(n^2) theek hai, O(n^3) kinaare par, n! bekaar.
- Kitne lambe? **1 se 3000 millimetres tak.** Kai bachche ek height share kar sakte hain.
- Count kitna bada? **0 se `n - 1` tak.** Aage wale bachche ka count hamesha 0 hai, par doosre bachchon ka count bhi 0 ho sakta hai.
- Kya 2 bachche same note likh sakte hain? **Nahi.** Aur ye apne aap hota hai: same height ke 2 bachchon me peeche wala aage wale ko ginta hai, to unke counts alag hain.
- Kya notes line ke order me hain? **Nahi.** Bachchon ke numbers kisi bhi order me diye hain.

### Output ke sawaal

- Kya jawab hamesha hai? **Haan,** notes asli line se aate hain.
- Kya 2 alag lines notes se match kar sakti hain? **Nahi.** Hum prove karenge ki line unique hai, isliye checker exact compare karta hai.
- Koi overflow? **Nahi.** Saare numbers chhote hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo notes ke kuch chhote sets ke saath khelte hain.

**Example 1:** Sample 1 → `6 3 4 1 2 5`.

**Kyun ye example?** Isme barabar heights ki 2 jodiyan hain (1610 do baar aur 1450 do baar), count 0 wala ek bachcha jo aage nahi hai (bachcha 3), aur sabse chhota bachcha, jiska count aage ke sabko ginta hai.

**Example 2:** 3 bachche, sab 1500 lambe, counts `2, 0, 1` → `2 3 1`.

**Kyun ye example?** Sirf barabar heights ke saath har count bas "aage kitne khade hain" hai, to counts hi positions hain. Ye dikhata hai ki barabar heights ek doosre ko ginti hain.

**Example 3:** bachcha 1 `(1610, 0)`, bachcha 2 `(1380, 2)`, bachcha 3 `(1450, 0)` → `3 1 2`.

**Kyun ye example?** 2 bachchon ka count 0 hai. Pehle kaun khada hoga? Chhota wala, bachcha 3: agar bachcha 1 (1610) bachche 3 ke aage khada hota, to bachcha 3 use ginta.

**Example 4:** bachcha 1 `(1800, 1)`, bachcha 2 `(1600, 1)`, bachcha 3 `(1900, 0)`, bachcha 4 `(1600, 0)` → `4 2 3 1`.

**Kyun ye example?** 1600 height ke 2 bachche lambe bachchon ke **aage** khade hain. Aapas me unka order unke counts se tay hai, aur jo greedy barabar heights ko galat order me sambhalta hai wo yahan toot-ta hai.

Chalo Example 1 ko sabse lambe bachche se neeche ki taraf sochte hain. Kise rakhna aasaan hai? Sabse lambe bachche, 1610. Unke counts sirf ek doosre ko dekhte hain, kyunki koi aur kam se kam 1610 lamba nahi. Bachche 3 ka count 0 hai aur bachche 5 ka count 1, to lambon me: `3, 5`.

Ab bachcha 1, 1520 lamba, count 1. Pehle se rakhe bachche (3 aur 5) lambe hain, to wo sab bachche 1 ke liye ginte hain. Bachche 1 ke aage unme se theek 1 hona chahiye: wo unke beech jaata hai, `3, 1, 5`. Aur yahi khaas baat hai: **baad me rakha har bachcha 1520 se chhota hai** (ya same height aur bada count), to wo kahin bhi khade hon, **bachcha 1 unhe kabhi nahi ginega.** Uska note sach rehta hai.

Phir bachcha 6 (1450, count 0): rakhe hue saare lambe hain, to wo aage jaata hai: `6, 3, 1, 5`. Phir bachcha 4 (1450, count 2): rakhe hue saare kam se kam 1450 lambe hain (bachche 6 ki same height hai aur wo ginta hai), to wo unme se 2 ke baad jaata hai: `6, 3, 4, 1, 5`. Aakhir me bachcha 2 (1380, count 4): rakhe hue 5 me se 4 ke baad: `6, 3, 4, 1, 2, 5`. Yahi jawab hai.

Observations:

- **Bachche ka count sirf lambe ya barabar bachchon par tika hai.** Chhote bachche use dikhte hi nahi.
- **To lambon ko pehle rakhna surakshit hai.** Baad me aane wale chhote bachche kahin bhi, aage bhi, khade ho sakte hain, bina lambon ke counts badle.
- **Jab bachcha rakha jaata hai, line me pehle se har koi uske liye ginta hai.** To uska count theek ab tak rakhe bachchon me uska index hai.
- **Barabar heights me chhota count pehle jaata hai.** Same height par bade count wale bachche ko peeche khada hona hai.

### Lalchaane wale galat greedy

Lesson kehta hai: greedy par bharosa karne se pehle use todne ki koshish hamesha karo. Ye rahe 3 natural wale.

**Galat greedy 1: sabse chhota pehle, index `k` par insert.** Ye wahi idea ulta hai, aur utna hi theek lagta hai. Example 3 par: sabse chhota bachcha 2 `(1380, 2)` hai, khaali line me insert: `2`. Phir bachcha 3 `(1450, 0)` index 0 par: `3, 2`. Phir bachcha 1 `(1610, 0)` index 0 par: `1, 3, 2`. **Lekin ye galat jawab hai!** Bachche 3 ke aage ab bachcha 1 (1610) hai, to uska count 1 hota, 0 nahi. Jawab `3 1 2` hai. Dikkat: baad me insert hua lamba bachcha pehle rakhe chhote bachchon ke **counts badal deta hai.** **Seekh: pehle unhe rakho jinke notes baad me aane walon se bigad nahi sakte.**

**Galat greedy 2: count se sort karo.** "Aage kam log matlab aage ke paas": count se, phir height se sort karo, aur print karo. Line `1610, 1380, 1700` lo. Counts `0, 1, 0` hain. Count se sort karna `1610, 1700, 1380` deta hai. **Lekin ye galat jawab hai!** 1380 wale bachche ka count 1 hai aur wo sach me beech me, 1700 wale count 0 bachche ke aage, khada hai. Count chhote logon ke baare me kuch nahi kehta. **Seekh: count ek group (yahan lambe wale) ke hisaab se hai, to use sirf us group ke andar compare karo.**

**Galat greedy 3: sabse lamba pehle, par barabar heights me bada count pehle.** Example 4 par: bachcha 3 (1900) rakho: `3`. Bachcha 1 (1800, count 1): `3, 1`. Ab 1600 ke 2 bachche: agar bachcha 2 (count 1) pehle jaaye, to wo index 1 par jaata hai: `3, 2, 1`. Phir bachcha 4 (count 0) index 0 par: `4, 3, 2, 1`. **Lekin ye galat jawab hai!** Bachche 2 ke aage ab bachcha 4 aur bachcha 3 hain, dono kam se kam 1600 lambe: count 2, 1 nahi. Bachche 2 ka count bachche 4 ko ginta hai, jo bachcha 2 rakhte waqt line me tha hi nahi. **Seekh: jab kisi ko index `k` par rakho, to har wo insaan jise wo ginta hai pehle se line me hona chahiye.**

### Brute force

Seedha idea: `n` bachchon ka har order aazmao, aur har order me aage ke lambe ya barabar bachche gin kar har note check karo.

```
for each order of the n children:
    ok = true
    for each place j:
        front = number of places t < j with height[t] >= height[j]
        if front != count of child at j: ok = false
    if ok: print the order, stop
```

Ye sahi hai, kyunki ye theek wahi check karta hai jo notes kehte hain, aur sahi line orders me se ek hai. Ye bekaar bhi hai: `n!` orders hain. 13 bachchon ke liye hi lagbhag `6 · 10^9` orders, har ek O(n^2) me check. 2000 bachchon ke orders ki ginti me hazaaron digits hain. Hamara `next_permutation` wala C++ version lagbhag 12 se zyada bachchon wale kisi bhi test par haar maan leta hai.

Barbaadi kahan hai? Lagbhag har order kisi shuruaati jagah par fail hota hai. Hume line **banani** hai, dhoondhni nahi, aur observations batate hain kaise.

### Optimal

**Step 1: sort.** Bachchon ko height se sabse lambe se sabse chhote tak sort karo. Barabar heights me chhota count pehle rakho.

**Step 2: insert.** Sorted bachchon par chalo. Har bachche ko ab tak bani line ke index `k[i]` par insert karo.

Chalo Example 1 chalate hain. Sorted: bachcha 3 `(1610, 0)`, bachcha 5 `(1610, 1)`, bachcha 1 `(1520, 1)`, bachcha 6 `(1450, 0)`, bachcha 4 `(1450, 2)`, bachcha 2 `(1380, 4)`.

| step | bachcha | note | insert at | line |
|---|---|---|---|---|
| 1 | 3 | (1610, 0) | 0 | 3 |
| 2 | 5 | (1610, 1) | 1 | 3 5 |
| 3 | 1 | (1520, 1) | 1 | 3 1 5 |
| 4 | 6 | (1450, 0) | 0 | 6 3 1 5 |
| 5 | 4 | (1450, 2) | 2 | 6 3 4 1 5 |
| 6 | 2 | (1380, 4) | 4 | 6 3 4 1 2 5 |

Aakhri line `6 3 4 1 2 5` hai, haath wale run jaisi. Example 4 sorted: bachcha 3 `(1900, 0)`, bachcha 1 `(1800, 1)`, bachcha 4 `(1600, 0)`, bachcha 2 `(1600, 1)`. Line `3`, phir `3 1`, phir `4 3 1`, phir `4 2 3 1` badhti hai. Bachcha 2 tab insert hota hai jab bachcha 4 pehle se wahan hai, to uska count 1 bachche 4 ko dekhta hai. Galat greedy 3 theek yahi galat karta tha.

**C++.**

```cpp
vector<int> order(n);
iota(order.begin(), order.end(), 0);
sort(order.begin(), order.end(), [&](int a, int b) {
    if (h[a] != h[b]) return h[a] > h[b];
    return k[a] < k[b];
});
vector<int> line;
for (int p : order) line.insert(line.begin() + k[p], p + 1);
```

Hum bachchon ke indexes sort karte hain, notes nahi, taaki har bachche ka number pata rahe. `line.insert(line.begin() + k[p], p + 1)` index `k[p]` se bachchon ko 1 jagah peeche khisakata hai aur bachche `p + 1` ko wahan rakhta hai.

**Java.**

```java
Integer[] order = new Integer[n];
for (int p = 0; p < n; p++) order[p] = p;
Arrays.sort(order, (a, b) -> h[a] != h[b] ? Integer.compare(h[b], h[a]) : Integer.compare(k[a], k[b]));
ArrayList<Integer> line = new ArrayList<>();
for (int p : order) line.add(k[p], p + 1);
```

Comparator ko objects chahiye, to `order` ek `Integer[]` hai, `int[]` nahi. `Integer.compare(h[b], h[a])` lambe ko pehle rakhta hai. `line.add(index, value)` Java ka insert hai: baaki ko peeche khisakata hai.

### Greedy sahi kyun hai: ek exchange argument

Hume 2 cheezein chahiye: hamari banayi line har note se match karti hai, aur koi doosri line nahi karti.

**Part 1: har note sach hai.** Bachche `p` ko us pal dekho jab wo insert hota hai. Line me pehle se har bachcha sorted order me pehle aaya, to har ek lamba hai, ya same height aur chhote count wala. Dono haal me har ek kam se kam `p` jitna lamba hai aur `p` ke liye ginta hai. `p` ko index `k[p]` par insert karna unme se theek `k[p]` ko aage rakhta hai.

Ab, kya baad me kuch ise todta hai? `p` ke baad insert hua har bachcha ya to:

- **`p` se chhota hai:** wo kahin bhi utre, `p` ke aage bhi, `p` use nahi ginta. To `p` ka count `k[p]` rehta hai.
- **same height aur bada count:** us pal `p` index `k[p]` par baitha hai (uske aage har koi kam se kam utna lamba hai, aur wo `k[p]` hain). Naya bachcha apne count par jaata hai, jo `k[p]` se bada hai, to wo `p` ke **peeche** utarta hai aur `p` use kabhi nahi dekhta.

To jab line poori hoti hai, har bachche ke aage theek `k[p]` lambe-ya-barabar bachche hain. Har note sach hai.

**Part 2: koi doosri line notes se match nahi karti.** Ye exchange ka idea hai: notes se match karti koi bhi line lo, aur dikhao ki wo kadam-dar-kadam hamari se milni hi chahiye. Bachchon ko hamare sorted order me lo, aur asli line ko unme se pehle `t` tak seemit karke dekho. Hamara daava hai ki wo `t` steps ke baad hamari line ke barabar hai.

`t + 1` ke liye agla bachcha `p` dekho. Asli line me pehle `t` bachchon me se kaun `p` ke aage khade hain? Sab kam se kam `p` jitne lambe hain, to aage wala har ek ginta hai. To unme se theek `k[p]` `p` ke aage hain, aur `p` unke beech index `k[p]` par baitha hai, jahan hum use insert karte hain. Ek hi baareek case hai same height aur bade count wala bachcha: sachchi line me use `p` ke peeche khada hona hai, kyunki agar wo aage hota, to wo apne aage har us insaan ko dekhta jise `p` dekhta hai, aur `p` use bhi dekhta, to `p` ka count bada hota, chhota nahi. Ye hamare sort order se milta hai. To seemit asli line aur hamari line har step par milti hain, aur `t = n` par wo ek hi line hain.

Agar swap wali tasveer pasand hai: maan lo koi line notes se match karti hai par hamari se alag hai. Hamare sorted order me pehla bachcha dhoondho jiski jagah pehle walon ke beech alag hai. Us line me us bachche ke aage `k[p]` lambe-ya-barabar bachche hain, aur har pehle wala bachcha lamba-ya-barabar hai. To pehle walon ke beech uski jagah `k[p]` hai, hamari jaisi. Use hamari jagah swap karna kuch nahi badalta kyunki wo pehle se wahin hai: "fark" ho hi nahi sakta.

> **Note:** "Pehle un elements ko sambhalo jinka jawab baad me bigad nahi sakta" ek aam greedy order hai. Yahan lambe bachchon ke counts chhote aane walon se surakshit hain, to sabse lamba pehle har faisla pakka kar deta hai.

**Ek aur sahi tareeka: aage se bharo.** Ek doosra greedy hai jo line jagah-dar-jagah banata hai, aur pehle wale ka accha check hai. Har na rakhe bachche ke liye `cnt` rakho = rakhe hue kitne bachche kam se kam utne lambe hain. Agli jagah us bachche ko milni chahiye jiska `cnt` pehle se uske count ke barabar hai: koi aur galat count ke saath khatam hoga. Agar kai bachche qualify karein, to unme **sabse chhota** pehle jaana chahiye, kyunki lambe ko pehle rakhna chhote ke `cnt` me 1 jod dega aur use hamesha ke liye note se aage dhakel dega. Bachcha rakhne ke baad har us na rakhe bachche ka `cnt` 1 badhao jo lamba nahi hai. Example 3 par: shuru me bachcha 1 `(1610, 0)` aur bachcha 3 `(1450, 0)` dono qualify karte hain, chhota bachcha 3 pehle jaata hai; phir bachche 1 ka `cnt = 0` abhi bhi hai aur wo agla jaata hai; phir bachche 2 ka `cnt = 2` hai aur wo aakhir me jaata hai: `3 1 2`. Ye tareeka bhi O(n^2) hai, aur hamara brute force checker yahi use karta hai. Phir bhi hum sabse-lamba-pehle inserts pasand karte hain: sort ek baar sochne ka kaam karta hai, aur loop ke andar koi search nahi.

Example 2 main tareeke ke tie niyam ka accha check hai. Saare 3 bachche 1500 lambe hain, to sort unhe count se order karta hai: bachcha 2 (0), bachcha 3 (1), bachcha 1 (2). Inserts index 0, 1, 2 par jaate hain, to line `2 3 1` hai. Same height ka har naya bachcha pehle walon ke peeche utarta hai, theek jaisa Part 1 vaada karta hai.

**Complexity ke dabbe.** Brute force O(n! · n^2) hai. Sorting O(n log n) leti hai. `n` tak elements ki list me har insert `n` tak elements khisakata hai, to saare `n` inserts worst case me O(n^2) lete hain. `n = 2000` ke saath ye zyada se zyada lagbhag `2 · 10^6` element moves hain, jo kuch milliseconds lete hain. Ek tez O(n log n) tareeka hai (follow-ups dekho), par limits aisi chuni hain ki seedhe inserts kaafi hain.

## Code likho

Agar table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya sort height se **ghat-te** order me hai?
- Barabar heights me kya **chhota** count pehle hai?
- Kya sort bachchon ke indexes khisakata hai, taaki output bachchon ke numbers print kar sake?
- Kya har bachcha index `k[p]` par insert hota hai, append nahi?
- Kya print hue numbers 1-based (`p + 1`) hain?
- 1 bachche ke saath kya output `1` hai?

**Java sorting par ek note.** Comparator ke saath `Integer[]` par `Arrays.sort` ek object sort hai. Ye `int[]` sort karne se thoda slow hai, par 2000 bachchon ke saath farak nahi padta. Dhyaan rakho ki comparator saaf negative, 0 ya positive number lautaye: `Integer.compare` yahi karta hai, aur heights ghatana bhi yahan chalta hai kyunki heights chhoti hain, par `Integer.compare` rakhne wali aadat hai.

**Brute force ke saath test karo.** Stress test ek random line bana sakta hai, notes nikaal sakta hai, bachchon ke numbers shuffle kar sakta hai, aur check kar sakta hai ki code wahi line dobara banata hai. Sirf 2 ya 3 alag heights wali random lines sabse kaam ki hain, kyunki wo bahut ties banati hain, aur ties wahi hain jahan galat greedy 3 fail hota hai. Saari alag heights wali lines tie niyam kabhi test nahi karti.

[[code-tabs]]

C++, Java aur Python code kadam-kadam milte hain: notes padho, bachchon ke indexes sort karo, phir insert. C version bachchon ke indexes par comparator ke saath `qsort` se sort karta hai, aur `memmove` se insert karta hai, jo array ki poonchh ko 1 jagah khisakata hai. JavaScript version `splice(k[p], 0, p + 1)` use karta hai, array ka insert.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum dekhte hain ki har bachcha apne count par insert hote hue line kaise badhti hai.

[[visual:photo-line-dry-run]]

Line `3`, `3 5`, `3 1 5`, `6 3 1 5`, `6 3 4 1 5`, `6 3 4 1 2 5` badhti hai. Print hui line `6 3 4 1 2 5` hai.

**Time complexity:** O(n^2). Sort O(n log n) hai, aur `n` inserts har ek `n` tak elements khisakate hain. `n = 2000` ke liye ye lagbhag `2 · 10^6` moves hain, brute force ke `n!` orders ke muqaable.

**Space complexity:** order aur line ke liye O(n).

Dilchasp observations:

- **Faislon ka order hi poori chaal hai.** Sahi order (sabse lamba pehle) ke saath har insert pakka aur seedha hai. Galat order (sabse chhota pehle) ke saath har insert pehle walon ko bigaad sakta hai.
- **Count bhes badla hua index hai.** Jis pal bachcha rakha jaata hai, uska count theek ab tak rakhe bachchon me uska index hai.
- **Ties ko apna niyam chahiye.** Main sort key height hai; tie key (chhota count pehle) hi "pehle se rakha har koi gina jaata hai" ko sach banati hai.
- **Jawab unique hai.** Proof dikhata hai ki har step zaroori hai, to doosri line ki chinta kabhi nahi.
- **Greedy sirf chunaav nahi, nirmaan ke baare me bhi ho sakta hai.** Yahan greedy tay karta hai ki kis order me banana hai, aur exchange argument dikhata hai ki har sahi line usse milti hai.

Humne kaise test kiya:

- Brute force (aage se line bharo, hamesha wo sabse chhota bachcha lo jiska count match kare) ne har test check kiya.
- Example 3 aur mixed heights wale tests sabse chhota pehle rakhna pakadte hain.
- Example 4 aur "few heights" tests galat tie order pakadte hain.
- Jin lines me chhote bachche lambon ke aage khade hain wo count se sort karna pakadti hain.
- Saari barabar heights, chadhti lines aur girti lines extreme counts check karti hain (sab 0, ya `0, 1, 2, ...`).
- 2000 bachche n! brute force pakadte hain, jo 13 bachche bhi poore nahi kar sakta.

Aam galtiyan:

- Sabse chhota pehle sort karna.
- Ties ko bade count pehle se todna.
- Notes sort karna aur bachchon ke numbers kho dena.
- Index `k` par insert ki jagah append karna.
- "Kam se kam utna lamba" ko "lamba" padhna, jo tie niyam badal deta hai.

Is chapter ke related problems: `kabaddi-lineup-most-wins` (sort, phir ek greedy jo har item ko sabse acche partner se milata hai), `letter-boxes-split` (ek greedy jiska jawab unique hai, "stays ahead" se prove) aur `toffees-by-rank-in-line` (line ko baante numbers, "kam se kam itna, aur itna kaafi hai" se prove).

Interview follow-ups:

- **Agar `n` `10^5` ho?** O(n^2) inserts bahut slow ho jaate hain. `n` khaali jagahon ki line me **sabse chhote** ko pehle process karo: count `k` wala bachcha `(k + 1)`-th abhi tak khaali jagah par jaata hai, kyunki khaali jagahein baad me lambe ya barabar bachche bharenge. Barabar heights me **bada** count pehle process karo. `(k + 1)`-th khaali jagah Fenwick tree ya segment tree se jaldi milti hai: O(n log n).
- **Agar sirf strictly lambe bachche gine jaayein?** Tab barabar heights ek doosre ko nahi ginti, aur sabse-lamba-pehle tareeke me barabar heights me **bada** count pehle jaata hai. Idea wahi rehta hai; sirf tie niyam palat-ta hai.
- **Agar kuch notes jhoothe ho sakte hain?** Insert karte waqt check karo: ab tak ki line se bada count impossible hai. Banane ke baad har note O(n^2) me dobara gino aur pehla mismatch batao.
- **Agar numbers ki jagah heights print karni hon?** Wahi line, `p + 1` ki jagah `h` print karke.

**Revision card:** sabse lamba pehle sort, barabar heights chhote count se; har ek ko index `k` par insert; O(n^2); rakha hua har koi gina jaata hai, baad wala koi nahi dikhta, to har note sach hai aur line unique hai; barabar heights aur aage khade chhote bachche test karo.

**Jab baad ke chunaav pehle walon ko bigaad sakte hain, wo order dhoondho jisme wo nahi bigaad sakte: tab har greedy kadam pakka hai.**
