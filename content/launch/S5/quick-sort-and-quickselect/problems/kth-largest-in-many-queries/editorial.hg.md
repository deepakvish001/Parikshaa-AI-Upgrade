## Samasya

**`n` dinon ki kamaai `a[1..n]` aur `q` sawaal diye hain, har sawaal dinon ki ek range `l..r` aur ek number `k`. Har range ki `k`-vi sabse badi kamaai print karo. `n` `2 · 10^4` tak aur `q` `50` tak ho sakta hai.**

```text
Input                   Output
7 3                     70
40 15 90 15 60 25 70    15
1 7 2                   90
2 4 3
3 6 1
```

Din 1 se 7 sabse bade se neeche `90 70 60 40 25 15 15` hain, to jagah 2 par 70 hai. Din 2 se 4 `15 90 15` hain, aur upar se jagah 3 par 15 hai. Din 3 se 6 me sabse bada 90 hai.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhenge, to baad me galtiyan kam hongi.

> **Note:** "k-vi sabse badi" aur "k-vi sabse chhoti" ek doosre ki parchhaai hain, aur is samasya ki zyaadatar galtiyan inhe mila dene se aati hain. Kuch bhi likhne se pehle indexes ka **ek** niyam tay karo aur sab kuch usi me badlo. Yahan hum quickselect se hamesha badhte kram ka 0-based index maangenge.

Statement ko uske **key hisson** me todte hain:

- Har sawaal din **`l` se `r`** ke baare me hai, dono shaamil, 1 se gine hue.
- Hume **`k`-vi sabse badi** chahiye: `k = 1` sabse badi hai, `k = r − l + 1` sabse chhoti.
- **Dohraav gine jaate hain**: `50 50 20 50 10 30` me teeno 50 jagah 1, 2 aur 3 lete hain.
- Sawaal **alag-alag** hain: har ek asli dinon ki apni range dekhta hai.
- Har sawaal ke liye ek number print karte hain.

Koi bhi logic se pehle, un functions ka dhaancha likhte hain jinhe hum bharenge:

```cpp
long long quickselect(vector<long long>& b, int idx) {
    // return the item that would sit at index idx if b were sorted (rising)
}

long long kthLargest(const vector<long long>& a, int l, int r, int k) {
    // copy a[l..r], then ask quickselect for the right index
}
```

Abhi har line nahi pata. Par dhaancha hi do kaam alag kar deta hai: `kthLargest` range aur `k` ka matlab sambhalta hai, aur `quickselect` sirf "sorted kram me index `idx` wala item" jaanta hai.

### Input ke baare me sawaal

- Kya kamaai dohra sakti hai? **Haan**, kai baar.
- Kya kamaai 0 ho sakti hai? **Haan.**
- Kamaai kitni badi? **`10^9` tak**: 32-bit `int` me aa jaati hai.
- Range kitni lambi ho sakti hai? **`2 · 10^4` din tak.**
- Kitne sawaal? **50 tak**, to saari ranges milakar zyada se zyada `10^6` din.
- Kya kamaai sorted, ulti ya sab barabar ho sakti hai? **Haan**, aur hidden tests theek yahi use karte hain.

### Tareeke ke baare me sawaal

- Kya array badal sakte hain? Hum ek **copy** badal sakte hain. Agle sawaal ko asli din apni jagah par chahiye, isliye `quickselect` ko `a[l..r]` ki copy par kaam karna hai.
- Kya poori range kram me chahiye? **Nahi**, uski sirf ek jagah. Yahi sorting se tez kuch ka darwaza hai.
- Kya recursion chahiye? **Nahi.** Quickselect sirf ek side rakhta hai, to `lo` aur `hi` khiskane wala ek `while` loop kaafi hai.

### Output ke baare me sawaal

- Kya print karein? Jagah `k` ki **value**, uska din nahi.
- Kya kisi sawaal ka jawab na ho? **Nahi.** Hamesha `1 ≤ k ≤ r − l + 1`.

> **Note:** Yahan size ki seemayen ek mazboot ishaara deti hain. 20000 dinon ke 50 sawaal kul `10^6` items hain. `O(len log len)` tareeka bhi sirf lagbhag `1.5 · 10^7` steps hai. To ye samasya kisi bhi keemat par pass hone ki nahi hai; ye **surakshit** pass hone ki hai, aise tareeke se jiski raftaar data ki shape par nirbhar na ho.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
days: 50 50 20 50 10 30
k = 1 -> 50     k = 3 -> 50     k = 4 -> 30     k = 6 -> 10
```

**Kyun ye example?** Ye dikhata hai ki **dohraav** kaise bartaav karte hain. Teeno 50 jagah 1, 2 aur 3 bharte hain, to `k = 3` abhi bhi 50 hai aur `k = 4` seedha 30 par koodta hai. Jo tareeka pehle duplicates hata de, wo `k = 4` par 10 print karega, jo galat hai.

```text
days: 1 2 3 4 100      question: days 4 to 5, k = 1   ->  100
```

**Kyun ye example?** Jawab range ka **aakhri** din hai. Jo copy ek din pehle ruk jaaye, ek classic off-by-one, wo theek jawab hi kho deti hai.

```text
days: 5 3 8 1 9        question: days 1 to 5, k = 3   ->  5
```

**Kyun ye example?** 5 ki range me upar se jagah 3 neeche se bhi jagah 3 hai. Yahan k-vi sabse badi aur k-vi sabse chhoti **ek hi** hain, to ye test un dono ko mila dene wale solution ko nahi pakad sakta. Achhe tests ko `k = 1` aur `k = len` bhi poochhna chahiye.

Pehle sample ke pehle sawaal ko apna main example lete hain: din 1 se 7, `k = 2`. Isme ek dohraav hai, jawab kisi sire par nahi hai, aur ye haath se follow karne layak chhota hai.

Range copy karo: `b = 40 15 90 15 60 25 70`, `len = 7`. Index 0 se shuru karke, badhte kram me sort karne par ye hoga:

```text
index:   0   1   2   3   4   5   6
sorted: 15  15  25  40  60  70  90
```

2nd sabse badi daayen sire se 2nd hai, index `len − k = 7 − 2 = 5`: value 70. Aam taur par:

```text
k-th largest  =  item at index len - k  in rising order (0-based)
k-th smallest =  item at index k - 1
```

Kuch observations:

- **Hume ek jagah chahiye, poora kram nahi.** Sorting ek jagah padhne ke liye saari 7 jagahen dhoondhta hai.
- **Ek partition pehle hi ek item ki jagah dhoondh leta hai.** Pivot ke aas-paas partition ke baad, pivot (ya uski copies ka block) theek wahan baithta hai jahan wo sorted kram me hota.
- **Baaki jagahon ka kram me hona zaroori nahi**, bas sahi side par. Yahi quickselect hai.

### Brute force

Pehla idea shabdon ke peeche chalta hai: range copy karo, sabse bade se neeche sort karo, jagah `k` padho.

```python
for each question (l, r, k):
    b = sorted(a[l - 1:r], reverse=True)
    print(b[k - 1])
```

Ye sahi hai aur bahut chhota. Har sawaal par iska kharcha `O(len log len)` hai. 20000 dinon ke 50 sawaalon ke liye ye lagbhag `50 · 20000 · 14.3 ≈ 1.4 · 10^7` comparisons hai. Ye **pass hota hai**, aur hum ise fast solution ke referee ki tarah rakhte hain.

Ek doosra seedha idea **pass nahi** hota: sabse bada dhoondho, hatao, `k` baar dohraao. Ye har sawaal par `O(len · k)` hai. `k = 20000` ke saath ye ek sawaal ke liye `4 · 10^8` steps aur 50 ke liye `2 · 10^10` hai. Is idea ki seekh: jab `k` range jitna bada ho sakta hai, to "`k` baar dohraao" bhes badla hua quadratic tareeka hai.

Isse behtar kya hoga? Complexity ke dabbe:

- **`O(len log len)`**: sorting. Ye yahan chalta hai.
- **Expected `O(len)`**: ek baar partition karo, ek side rakho, chhoti hoti range par dohraao. Ye quickselect ka dabba hai.
- Har sawaal par **`O(log n)`** ke liye saare dinon par ek baar bana data structure chahiye (merge sort tree ya persistent tree). Ye is chapter se bahut aage hai, aur `q ≤ 50` ke saath iski zaroorat nahi.

### Optimal

Quickselect matlab partition plus "ek side rakho". Ye wala version hum use karte hain, **three-way** split ke saath:

```text
quickselect(b, idx):
    lo = 0, hi = len(b) - 1
    loop:
        v = b[random index in lo..hi]
        three-way pass: b[lo..lt-1] < v, b[lt..gt] == v, b[gt+1..hi] > v
        if idx < lt:   hi = lt - 1          (the answer is smaller than v)
        elif idx <= gt: return v            (idx falls on a copy of v)
        else:          lo = gt + 1          (the answer is bigger than v)

kthLargest(a, l, r, k):
    b = copy of a[l..r]
    return quickselect(b, len(b) - k)
```

Ye sahi kyun hai? Three-way pass ke baad, `b[lo..lt-1]` ka har item `v` se chhota hai, `b[lt..gt]` ka har item `v` ke barabar, aur `b[gt+1..hi]` ka har item bada. To `b[lo..hi]` ke sorted kram me chhote items theek pehli `lt − lo` jagahen lete hain, `v` ki copies agli, aur bade items baaki. Agar `idx` beech wale block me pade, to sorted kram me `idx` wala item **`v` hi hai**. Agar pehle pade, to jawab chhote items me hai, aur uska index wahi rehta hai kyunki range array me apni jagah par rehti hai. Agar baad me pade, to jawab bade items me hai. Har round `lo..hi` ko chhota karta hai aur jawab ko andar rakhta hai: yahi loop ka invariant hai.

> **Note:** In-place version me index `idx` kabhi nahi badalta, kyunki rakha hua hissa array me wahin rehta hai: hum sirf `lo` aur `hi` khiskate hain. Python reference me rakha hua hissa ek **nayi** list me copy hota hai, isliye wahan index khiskana padta hai: bada hissa rakhne par `idx -= len(less) + equal`.

Chalo main example par haath se chalate hain: `b = 40 15 90 15 60 25 70`, `idx = 5`. Pivots random hain; ye ek mumkin run hai, wahi jo neeche dry run me hai. Python reference ki tarah, jo hissa abhi khoja ja raha hai use nayi list ki tarah dikhate hain:

```text
round 1: pivot 15. smaller: none, equal: 2 (15 15), bigger: 40 90 60 25 70
         idx 5 >= 0 + 2, so keep the bigger part, idx = 5 - 2 = 3
round 2: pivot 90. smaller: 40 60 25 70, equal: 1, bigger: none
         idx 3 < 4, so keep the smaller part, idx stays 3
round 3: pivot 25. smaller: none, equal: 1, bigger: 40 60 70
         idx 3 >= 1, keep the bigger part, idx = 3 - 1 = 2
round 4: pivot 40. smaller: none, equal: 1, bigger: 60 70
         keep the bigger part, idx = 2 - 1 = 1
round 5: pivot 70. smaller: 60, equal: 1
         idx 1 is in 1 .. 1: found, the answer is 70
```

Yahi run in-place code ki nazar se. Array dobara copy nahi hota; sirf `lo` aur `hi` khiskte hain, aur `idx` 5 hi rehta hai. (Har pass ke baad array ke andar ka kram swaps par nirbhar hai, to hum sirf seemayen aur blocks dikhate hain.)

```text
round   pivot   lo..hi   smaller   equal    bigger    idx 5 is in
1       15      0..6     0..-1     0..1     2..6      bigger: lo = 2
2       90      2..6     2..5      6..6     7..6      smaller: hi = 5
3       25      2..5     2..1      2..2     3..5      bigger: lo = 3
4       40      3..5     3..2      3..3     4..5      bigger: lo = 4
5       70      4..5     4..4      5..5     6..5      equal: return 70
```

Rakhi hui range dono siron se index 5 ki taraf sikudti hai aur tab rukti hai jab copies ka ek block use dhak le. Ye table loop ki poori state hai: do numbers. Isiliye quickselect ko recursion nahi chahiye. Quick sort ko doosri side ke liye wapas aana padta hai, to use stack par yaad rakhna padta hai; quickselect doosri side phenk deta hai, to yaad rakhne ko kuch nahi.

Paanch rounds, aur khoja jaane wala hissa 7, 5, 4, 3, 2 raha. Ye run thoda bad-kismat tha: pivot 15 aur pivot 25 apne hisson ke sabse chhote items the. Behtar pehla pivot, maano 60, turant sirf `90 70` rakh deta.

Doosra sawaal, din 2 se 4 `k = 3` ke saath: `b = 15 90 15`, `idx = 3 − 3 = 0`. Maano pivot 15 hai: chhote koi nahi, barabar 2, to index 0 15 ki copies me padta hai. Ek round me mil gaya. **Three-way** split ne madad ki: dono 15 saath me nipat gaye.

Ab khud in-place pass, teesre sawaal par: din 3 se 6, `b = 90 15 60 25`, `k = 1`, to `idx = 3`. Pivot `v = 60` lo:

```text
start: lt = 0, i = 0, gt = 3        90 15 60 25
b[0] = 90 > v: swap with b[3], gt = 2       25 15 60 90
b[0] = 25 < v: swap with b[lt], lt = 1, i = 1   25 15 60 90
b[1] = 15 < v: lt = 2, i = 2         25 15 60 90
b[2] = 60 == v: i = 3                25 15 60 90
i > gt: stop. smaller 0..1, equal 2..2, bigger 3..3
idx = 3 > gt = 2: lo = 3. Next round: one item, pivot 90, found.
```

**Kyun ye example?** Ye niyam dikhata hai ki "`b[gt]` se swap ke baad `i` mat hilao": index 0 par aaya 25 abhi check hona baaki tha, aur wo chhota nikla.

**Ye tez kyun hai?** Lesson ka tark: random pivot 1/2 sambhavna se "achha" hota hai, yaani apne hisse ke beech wale aadhe me girta hai, aur tab rakha hua hissa size me zyada se zyada 3/4 hota hai. To expected kaam zyada se zyada lagbhag `len + (3/4) len + (3/4)^2 len + ... = 4 len` hai, aur dhyaan se ginein to lagbhag `2` se `3.4 · len` comparisons. 20000 dinon ke ek sawaal ke liye ye `7 · 10^4` steps se kam hai; saare 50 sawaalon ke liye lagbhag `3 · 10^6`. Sorting lagbhag paanch guna zyada leta hai.

Chalo "expected `O(len)`" ke daave ko is samasya ke numbers se thos banate hain. Pivot ko **achha** kaho agar hisse ka kam se kam ek chauthai usse chhota ho aur kam se kam ek chauthai usse bada. Tab jo bhi side rakhein, usme hisse ka zyada se zyada 3/4 hota hai. Aadhe items achhe pivots hain, to random chunaav 1/2 sambhavna se achha hai, aur average me achhe pivot ke liye 2 rounds intezaar karte hain. Rounds ko phases me baanto: ek phase achhe pivot par khatam hota hai. Phase 0 me hisse me zyada se zyada 20000 items hain, phase 1 me zyada se zyada 15000, phase 2 me zyada se zyada 11250, aur aise hi. Har phase me lagbhag 2 rounds hain, aur har round ka kharcha zyada se zyada hisse ka size hai. To expected kharcha zyada se zyada hai

```text
2 * (20000 + 15000 + 11250 + 8438 + ...) = 2 * 20000 * 4 = 160000 steps
```

Ye ek surakshit upper bound hai; asli average kam hai, `idx` beech me ho to lagbhag `3.4 · 20000 ≈ 68000` comparisons, aur sire ke paas ho to lagbhag `2 · 20000`. Dono tarah ye range ki lambai ka chhota multiple hai, data kaisa bhi dikhe.

**Khatra kahan hai?** Random data me nahi. Data ki un shapes me jo tests jaan-boojhkar use karte hain.

Lalchaane wala galat mod hai **fixed pivot**, hisse ka aakhri item, lesson ke Lomuto split ke saath. Random dinon par ye theek hai. Ab ek **sorted** range lo aur sabse chhoti maango, `k = len`, to `idx = 0`:

```text
range 1 2 3 4 5 6, idx = 0
round 1: pivot 6 (last). 5 items smaller. 6 lands at index 5. idx 0 < 5: keep 0..4
round 2: pivot 5. 4 smaller. lands at 4. keep 0..3
round 3: pivot 4. keep 0..2
round 4: pivot 3. keep 0..1
round 5: pivot 2. keep 0..0
round 6: pivot 1, found
comparisons: 5 + 4 + 3 + 2 + 1 = 15 = 6 * 5 / 2
```

Har round sirf ek item hatata hai. 20000 sorted dinon ke liye ye **ek** sawaal ke liye `20000 · 19999 / 2 ≈ 2 · 10^8` comparisons hai, aur 50 ke liye `10^10`. Time limit ek second hai. **Seekh: fixed pivot sorted data ko sabse bura case bana deta hai. Asli data aksar sorted hota hai, to sabse bura case durlabh nahi.**

Doosra galat mod zyada baareek hai: pivot random hai, par split **two-way** hai (Lomuto: `< v` baayen, baaki sab daayen). Random dinon par ye perfect hai. Ab saare 20000 din ek jaisi kamaai karein:

```text
range 7 7 7 7 7 7, idx = 3
round 1: pivot 7 (any choice is 7). no item is < 7, the pivot lands at index 0. keep 1..5
round 2: pivot 7. lands at 1. keep 2..5
round 3: pivot 7. lands at 2. keep 3..5
round 4: pivot 7. lands at 3: found
```

Phir se har round ek item. Randomness madad nahi kar sakti, kyunki har chunaav ek hi value hai. 20000 barabar dinon aur door ke sire ke paas `idx` ke saath, ye phir se har sawaal par lagbhag `2 · 10^8` steps hai. **Seekh: random pivot bure kram se bachata hai, three-way split kai barabar values se bachata hai. Dono chahiye.**

Three-way split ke saath wahi barabar range **ek** round me khatam hoti hai: chhahon 7 beech ke block me jaate hain, aur koi bhi `idx` usi me padta hai.

Teesra galat mod `k` ka matlab hai. Learner `quickselect(b, k - 1)` call karta hai. Ye `k`-vi sabse **chhoti** hai. Pehle sample ke pehle sawaal par ye 70 ki jagah 15 print karta hai. Ye tabhi pass hota hai jab dono matlab ek ho jaayen, jaise odd range ki beech wali jagah ya barabar values ki range, aur theek isiliye hamare tests me `k = 1` aur `k = len` hain.

Chautha galat mod copy hai. Java me `Arrays.copyOfRange(a, from, to)` `a[from..to-1]` copy karta hai: end **exclusive** hai. Din `l..r` (1-based) `a[l-1..r-1]` (0-based) hain, to call `copyOfRange(a, l - 1, r)` hai. End me `r - 1` likhne se range ka aakhri din kho jaata hai. `1 2 3 4 100` par sawaal "din 4 se 5, `k = 1`" me copy sirf `4` hai, aur code 100 ki jagah 4 print karta hai. Ek din ki range me copy khaali hoti hai aur program crash ho jaata hai. C++ me wahi jaal `vector<long long> b(a.begin() + (l - 1), a.begin() + r)` hai: end iterator bhi aakhri item ke ek aage point karta hai, to `+ r` sahi hai aur `+ (r - 1)` bug hai. Python me `a[l - 1:r]`.

**Seekh: har library ka ranges ke liye ek niyam hota hai, lagbhag hamesha "shuruaat shaamil, ant bahar". Ek chhote case, jaise `l = r = 1`, ke liye range likho aur check karo ki uski lambai 1 hai.**

Paanchva galat mod memory bachane ke liye copy chhod deta hai: wo in-place quickselect seedha `a[l-1..r-1]` par chalata hai. Pehla jawab sahi hai. Par pass ne un dinon ka kram badal diya hai, aur agla sawaal us range ka sirf ek hissa dhak sakta hai. Uski range me ab input se alag din hain. Pehle sample par pehla sawaal saare 7 din pher deta hai, aur doosra sawaal, din 2 se 4, wahan jo bhi teen values pahunchi hon unhe dekhega. **Seekh: jo algorithm apna input badalta hai, use apni copy chahiye jab input baad me dobara padha jaaye.**

Kisi bhi jawab `x` ko haath se check karne ka ek seedha tareeka, test karte waqt kaam ka: range me gino kitni kamaai `x` se **badi** hai aur kitni `x` ke **barabar ya badi**. Tab `x` theek tab `k`-vi sabse badi hai jab

```text
count(bigger than x) < k <= count(at least x)
```

Main example ke liye, `x = 70`: ek din (90) bada hai, do din (90 aur 70) kam se kam 70 hain, aur `1 < 2 ≤ 2`. Doosre sample ke liye, `x = 50` aur `k = 3`: koi din bada nahi, teen din kam se kam 50 hain, aur `0 < 3 ≤ 3`. Ye test dohraav ko bhi samjhata hai: `count(bigger) + 1` se `count(at least)` tak ke saare `k` ka jawab ek hi hai.

Kitni memory aur stack? Har sawaal par range ki ek copy, `O(len)`. Recursion bilkul nahi: loop sirf `lo` aur `hi` khiskata hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya copy `a[l-1..r-1]` hai, lambai `r − l + 1`? Haan: `copyOfRange(a, l - 1, r)`, `a.begin() + (l - 1)` se `a.begin() + r`, `a[l - 1:r]`.
- Kya chahiye index `len − k` hai, `0` aur `len − 1` ke beech? `k = 1` ke liye ye `len − 1` hai, sabse bada; `k = len` ke liye 0. Haan.
- Kya pivot `lo..hi` ke andar random hai? Haan.
- `b[gt]` se swap ke baad kya `i` rukta hai? Haan.
- Teen cases: `idx < lt` baayan rakho, `idx <= gt` `v` lautao, warna daayan rakho. Haan.
- Kya loop hamesha khatam hota hai? Har round ya to lautata hai ya kam se kam pivot ka block hatata hai, jo kabhi khaali nahi hota. Haan.

[[code-tabs]]

Python reference in-place swaps ki jagah rakhe hue hisse ko list comprehensions se nayi list me copy karta hai. Python swaps ke loop se comprehension bahut tez chalata hai, aur kul kaam phir bhi expected `O(len)` hai. Ye ek fixed seed, `random.Random(2024)`, bhi use karta hai taaki dry run har baar ek jaisa rahe; tests pehle se likhe gaye the, to koi test us seed ko nishana nahi banata. Jis judge par doosre log tumhare code ke khilaaf tests bhej sakte hain, wahan clock se seed karo.

> **Note:** C++ me ye pehle se bana hai: `nth_element(b.begin(), b.begin() + idx, b.end())` sahi item ko `idx` par rakhta hai, usse pehle chhote ya barabar items aur baad me bade ya barabar items, average me `O(len)` me. Yahan ye surakshit chunaav hai. Ek baar khud quickselect likhna hi wo tareeka hai jisse tum seekhte ho ki `nth_element` kya wada karta hai aur kyun.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: har round pivot dikhata hai, kitne items chhote hain, aur kaunsa hissa rakha gaya.

[[visual:kth-dry-run]]

### Time complexity kya hai?

Har sawaal apni range copy karta hai, `O(len)`, aur quickselect chalata hai, expected `O(len)`: har item par lagbhag 2 se 3.4 comparisons. Time complexity har sawaal par expected **`O(len)`** hai, aur saare sawaalon par expected **`O(total length)`**: `10^6` dinon ke liye lagbhag `3 · 10^6` steps. Sabse bura case abhi bhi `O(len^2)` hai, par sirf tab jab random pivots round dar round bure hon, jo 20000 items ke liye vyavahaar me kabhi nahi hota.

```text
method                          one question, 20000 days      50 questions
sort the range                  about 2.9 * 10^5              about 1.4 * 10^7
largest k times (k = 20000)     about 2 * 10^8                about 10^10
fixed last pivot, sorted        about 2 * 10^8                about 10^10
random pivot, two-way, equal    about 2 * 10^8                about 10^10
random pivot, three-way         about 4 * 10^4 to 7 * 10^4    about 3 * 10^6
```

### Space complexity kya hai?

Ek range ki copy ke liye `O(len)`, sawaal dar sawaal dobara use hoti hai. Recursion nahi, to `O(1)` stack.

### Dilchasp observations

- Quickselect wo quick sort hai jise **jaldi rukne** aur **ek side ko andekha** karne ki ijaazat hai. Bas itna farak hai, aur wo `O(n log n)` ko expected `O(n)` bana deta hai.
- Quickselect lautne ke baad copy jawab ke aas-paas partitioned hoti hai: index `idx` se pehle sab chhota ya barabar, baad me sab bada ya barabar. To range ke `k` sabse bade din copy ke aakhir me baithte hain, bina kram ke. Ye muft ki extra jaankari hai.
- Three-way split kai dohraavon ko **achha** case bana deta hai: barabar values ka bada block khoj ko tabhi khatam kar deta hai jab `idx` usme pade.
- Dono suraksha do alag hamlon ka jawab hain. Random pivot "bure kram" (sorted, ulta) ka jawab hai. Three-way split "buri values" (kai barabar) ka jawab hai. Koi ek doosre ki jagah nahi le sakta.
- Jawab hamesha range ki kamaaiyon me se ek hota hai. Quickselect kabhi value nahi gadhta; wo bas tay karta hai ki chahi gayi jagah par kaunsi maujood value baithti hai. Isiliye galat index ek vishwasniya galat jawab deta hai, aur sirf jaane hue jawabon wale tests use pakadte hain.
- Sirf 50 sawaalon ke saath har range sort karna bhi pass hota hai. Quickselect version lagbhag paanch guna tez hai, aur usse bhi zaroori, wahi version badhta hai: 500 sawaalon par sorting chubhne lagegi.

### Aam galtiyan

- Index `k − 1` maangna: wo `k`-vi sabse chhoti hai.
- `a[l-1..r-2]` copy karna: exclusive end ko inclusive samajhna.
- Fixed pivot (pehla ya aakhri item): sorted ya ulti ranges par `O(len^2)`.
- Two-way split: saari values barabar hon to `O(len^2)`, random pivot ke saath bhi.
- `b[gt]` se swap ke baad `i` hilana: `gt` se aaya item kabhi check nahi hota.
- Copy ki jagah seedha `a` par quickselect chalana: agla sawaal din fere hue dekhta hai.
- Pehle duplicates hatana: dohraav alag jagahon ki tarah gine jaate hain.

Fast solution par bharosa karne se pehle, use chhoti value ranges (taaki dohraav aam hon) wale kai chhote random tests par, aur `k = 1`, `k = len` aur beech wale `k` ke saath, sorting wale brute force se milao. Ye **stress test** k-vi sabse chhoti wali galti aur copy wali galti ek saath pakad leta hai.

### Edge cases jo hamare tests check karte hain

Ek din, dono `k` ke saath do din, 0 ki kamaai, sabse badi value do baar, saare din barabar, `k` lambai ke barabar, odd range ki beech wali jagah, range ke aakhri din par jawab, sorted aur girti ranges, aur 20000 dinon par 50 sawaal jo sorted hain (sabse chhoti chahiye), girte hain (sabse badi chahiye), sab barabar hain, aur sirf teen values se bane hain, jahan fixed pivot ya two-way split time se bahar chala jaata hai.

### Interview follow-ups

- "Ab `q` `10^5` hai." Har range copy karna bahut dheema hai. Ek baar structure banao: merge sort tree (har node apni range sorted rakhta hai) value par binary search se har sawaal `O(log^3 n)` me answer karta hai; persistent segment tree `O(log n)` me. Wo baad ka chapter hai.
- "Sirf `k`-vi nahi, `k` sabse bade din lautao?" Index `len − k` ke liye quickselect chalao; copy ke aakhri `k` items jawab hain. Agar kram me chahiye to sirf un `k` ko sort karo.
- "Kamaai ek-ek karke aati hai aur sawaal hamesha ab tak ki `k`-vi sabse badi hai?" `k` sabse bade ko size `k` ke min-heap me rakho: top jawab hai. Heaps is stage me aage aate hain.
- "Har range ka median kya hai?" Ye `k = ⌈len / 2⌉` wali `k`-vi sabse badi hai (ya even lambai me do jagahon ka average, agar samasya aisa kahe). Wahi code.
- "Kya quickselect ko sabse bure case me `O(n)` bana sakte ho?" Haan, "median of medians" pivot se: 5 ke group, har ek ka median, aur un medians ka median recursion se. Ye pakka linear hai, par iska constant bada hai, isliye vyavahaar me random pivots jeet jaate hain.

**Seekh: hume sorted kram ki ek jagah chahiye thi, poora kram nahi. Partition ek value ko uski aakhri jagah par rakhta hai; sirf chahe gaye index wali side rakhna expected linear time deta hai, random pivot ise data ke har kram ke liye sach banata hai, aur three-way split har maatra ke dohraav ke liye.**
