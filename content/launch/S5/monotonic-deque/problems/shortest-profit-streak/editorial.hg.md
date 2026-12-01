## Samasya

**Ek canteen ki roz ki rakam `a[1..n]` (kuch negative) aur ek target `k` diya hai. Lagataar dinon ka sabse chhota run dhoondho jiska total kam se kam `k` ho. Uski lambai aur pehla din print karo, tie par sabse pehle wala, ya agar koi run `k` tak nahi pahunchta to `-1`. Kul milakar `10^5` din tak hain, values ka size `10^5` tak hai, aur `k` `10^10` ho sakta hai.**

```text
Input                   Output
1                       2 6
7 6
3 -5 4 1 -2 4 2
```

Din 6 aur 7 `4 + 2 = 6` dete hain. Koi akela din 6 tak nahi pahunchta, aur 6 tak pahunchne wala har doosra run lamba hai: din 3 se 6 ka total 7 hai par 4 din lagte hain. Ye bhi dekho ki kya kaam **nahi** karta: poore season ka total sirf 7 hai, aur din 2 ka 5 ka ghaata har us run ko neeche kheenchta hai jo use rakhta hai. Sabse achhe runs ghaate ke baad shuru hote hain, aur shuru karne ki sahi jagah dhoondhna hi asli samasya hai.

## Samasya samjho

Seedhe code par mat koodo. Ye samasya positive numbers ke arrays se achhi tarah jaani-pehchaani ek aasaan samasya jaisi dikhti hai, aur aasaan tareeka is par fail hota hai, isliye theek se dekhna faayde ka hai ki farak kya hai.

> **Note:** Interview me kisi bhi "subarray with sum" samasya ka pehla sawaal hai: **kya values negative ho sakti hain?** Sirf positive values ke saath lamba run hamesha bada total deta hai, aur two pointers chalte hain. Negative values ke saath ye sach nahi rehta, aur zyadatar saral tareeke toot jaate hain. Tareeka chunne se pehle poochho.

Statement ko uske **key parts** me todte hain:

- **Streak** lagataar dinon ka ek run `l..r` hai jahan `l ≤ r`.
- Uska **total** `a[l] + ... + a[r]` hai, aur values **negative** ho sakti hain (ghaate ke din).
- Hume kam se kam `k` total wala **sabse chhota** streak chahiye.
- Ties: sabse chhoti lambai wale streaks me se jo **sabse pehle shuru** ho.
- Agar koi nahi, to **`-1`** akela print karo.
- Kai **seasons** (test cases), har ek alag.

Koi bhi logic likhne se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def shortest_streak(a, k):
    # a: the net amount of each day, in order (index 0 is day 1)
    # k: the target total, k >= 1
    # return: (length, first day) of the shortest streak with total >= k,
    #         the earliest one on ties; (-1, -1) if there is none
    ...
```

### Input ke baare me sawaal

- Kitne din? **Har season me 1 se `10^5`, saare seasons me kul `10^5`.**
- Kya values? **`-10^5` se `10^5`.** Zero bhi allowed hai.
- `k` kitna bada? **1 se `10^10`.** Ye hamesha positive hai, to khaali streak kabhi nahi ginta.

### Tareeke ke baare me sawaal

- Kya har streak try kar sakte hain? **Sahi hai, par `n(n + 1) / 2` streaks**, `n = 10^5` par lagbhag `5 · 10^9`.
- Kya lamba streak hamesha bada total deta hai? **Nahi.** Yahi poori mushkil hai. Sample me din 3 se 6 ka total 7 hai, par din 3 se 5 ka sirf 3, aur din 2 se 6 ka sirf 2.
- Kya sort kar sakte hain? **Nahi.** Streaks lagataar din hain.

### Kaam ke order ke baare me sawaal

- Kya dinon ko order me dekhna zaroori hai? **Haan, baayen se daayen ek baar kaafi hai.** Har din ko hum streak ka **aakhri** din maanenge aur sabse achha pehla din poochhenge. Is tarah har streak theek ek baar, uske aakhri din se, dekha jaata hai.
- Kya har pichhla din yaad rakhna zaroori hai? **Nahi.** Kai pichhle din dobara kabhi sabse achha pehla din nahi ban sakte, aur hal ka dil yahi saaf kehna hai ki kaun se, aur unhe turant phenk dena.
- Kya seasons kuch share karte hain? **Nahi.** Har season naye prefix sums aur naye deque se shuru hota hai. Reset bhoolna multi-test samasyaon ka purana bug hai, aur hamare tests use pakadne ke liye ek file me kai seasons rakhte hain.

### Output ke baare me sawaal

- Totals `10^5 · 10^5 = 10^10` tak ja sakte hain, `2147483647` se zyada. Totals aur `k` ko **64-bit integers** chahiye. Lambai aur din 32 bits me aa jaate hain.
- Jawab do numbers hai, ya akela `-1`. Format maayne rakhta hai: `-1 -1` galat hoga.

## Hal tak pahuncho

"Run ke total" wali kisi bhi samasya ka pehla tool **prefix sums** hai. `P[0] = 0` aur `P[i] = a[1] + ... + a[i]` lo, pehle `i` dinon ka total. Tab din `l+1..r` ka total `P[r] − P[l]` hai. Ek streak **prefix indices ki jodi** `l < r` ban jaata hai, uski lambai `r − l` hai, aur pehla din `l + 1`.

Sample ke liye, `a = 3 -5 4 1 -2 4 2`:

```text
i      0   1   2   3   4   5   6   7
P[i]   0   3  -2   2   3   1   5   7
```

Ab sawaal ye hai: **`P[r] − P[l] ≥ k` wala `l < r` dhoondho jisme `r − l` jitna ho sake chhota ho.** `k = 6` ke liye jodi `l = 5, r = 7` `7 − 1 = 6` aur lambai 2 deti hai: din 6 se 7.

Yahan ka off-by-one dheere se dekhne layak hai, kyunki zyadatar galat jawab yahin se aate hain. `P[l]` din `l + 1` se **pehle** ka total hai, aur `P[r]` din `r` ke **baad** ka total. To jodi `(l, r)` din `l + 1, l + 2, ..., r` dhakti hai: ye `r − l` din hain, aur pehla din `l + 1` hai. Jodi `(5, 7)` par check karo: din 6 aur 7, do din, pehla din 6. Aur poore season par: jodi `(0, 7)` din 1 se 7 hai, saat din, total `P[7] − P[0] = 7`.

`P` ko indices par ek line ki tarah **banana** madad karta hai. Har din line ko upar (profit) ya neeche (ghaata) le jaata hai:

```text
P[i]
   7 |                                   *
   5 |                              *
   3 |     *              *
   2 |               *
   1 |                         *
   0 |*
  -2 |          *
     +----+----+----+----+----+----+----+
      0    1    2    3    4    5    6    7    i
```

(Stars `P` ki values `0 3 -2 2 3 1 5 7` hain.) Kam se kam `k` total wala streak ek **pehla point** aur ek **baad ka point** hai jahan baad wala kam se kam `k` **ooncha** hai. Sabse chhota streak aisi jodi hai jiske points horizontal disha me **sabse paas** hon. Is tasveer me index 5 ka neecha point aur index 7 ka ooncha point 2 door hain aur oonchai me 6 ka fark, aur koi paas ki jodi 6 nahi chadhti.

Tasveer ye bhi dikhati hai ki two pointers kyun fail hote hain. Index 0 se window 3 tak chadhti hai, phir -2 tak girti hai. Index 2 ki gehri ghaati index 0 se kahin behtar shuruaat hai, par window abhi bhi 0 se shuru hoti hai. Wo apna baayan sira ghaati me "kood" nahi sakti, kyunki baayan sira sirf tab khiskta hai jab window pehle se achhi ho.

Kuch examples dekhte hain.

```text
a = 5, k = 5      ->  1 1      (one day, exactly k)
a = 4, k = 5      ->  -1
```

**Kyun ye example?** Sabse chhote inputs. "Kam se kam `k`" me `k` khud shaamil hai, aur streak ek din ka ho sakta hai.

```text
a = 4 -10 3 4 0, k = 7
P = 0 4 -6 -3 1 1
pairs reaching 7: P[4] - P[2] = 7 (days 3..4), P[5] - P[2] = 7 (days 3..5)
answer 2 3
```

**Kyun ye example?** Sabse achha streak **bade ghaate ke theek baad** shuru hota hai. Jo tareeka din 1 se window badhata hai aur sirf tab sikodta hai jab total kam se kam `k` ho, wo 7 tak pahunchta hi nahi: uski window ka total `4, -6, -3, 1, 1` chalta hai.

```text
a = 2 2 0 2 2 0 2, k = 4
streaks of length 2 reaching 4: days 1..2, days 4..5
answer 2 1
```

**Kyun ye example?** Do sabse chhote streaks barabar hain. Pehla wala jeetta hai. Jo tareeka "kam ya barabar" par jawab badalta hai wo `2 4` print karta hai.

```text
a = 3 -6 1 2 2, k = 4
P = 0 3 -3 -2 0 2
best pairs: P[5] - P[3] = 4 (days 4..5)
answer 2 4
```

**Kyun ye example?** Pehla prefix `P[1] = 3` ooncha hai, aur baad wala prefix `P[2] = -3` neecha. Achhi shuruaat ek **neecha** prefix hai. Jo tareeka har start ko time order me rakhta hai aur pehle sirf sabse purana start check karta hai, wo `P[0] = 0` aur `P[1] = 3` ke peeche atak jaata hai, jo kabhi madad nahi karte.

Jo dikha use likh lete hain:

- Fixed end `r` ke liye start `l` tab kaam karta hai jab `P[l] ≤ P[r] − k`. Kaam karne wale starts me hume **sabse baad wala** chahiye (sabse chhota streak).
- **Neecha** prefix wala start **behtar** hai (zyada ends ke liye kaam karta hai), aur **baad** wala start **behtar** hai (chhote streaks deta hai).
- To jo start kisi doosre start se **pehle aur neecha nahi** hai, wo kabhi kaam ka nahi.

### Brute force

Prefix sums ke saath har jodi `l < r` try karo.

```python
def shortest_streak(a, k):
    n = len(a)
    pre = [0] * (n + 1)
    for i in range(n):
        pre[i + 1] = pre[i] + a[i]
    best = None
    for r in range(1, n + 1):
        for l in range(r):
            if pre[r] - pre[l] >= k:
                cand = (r - l, l + 1)
                if best is None or cand < best:
                    best = cand
    return best if best else (-1, -1)
```

Ye **`O(n^2)`** hai: `n = 10^5` par lagbhag `5 · 10^9` jodiyan. Kya andar wala loop jaldi rok sakte hain? Fixed `l` ke liye, kaam karne wale pehle `r` par ruk sakte hain, kyunki usi start se lambe streaks chhote nahi ho sakte. Tests ka hamara brute force yahi karta hai. Par jab koi streak `k` tak nahi pahunchta, ya bahut der se pahunchta hai, to rukne ki koi jagah nahi, aur phir se `O(n^2)`. Hamare anti tests me theek aise seasons hain.

Kya tez ho sakta hai? Aam dibbe dekhte hain:

- **Two pointers**: positive values ke liye classic. Yahan fail; neeche galat mod dekho.
- **Prefix sums sort karna** aur binary search: sorting indices ka order kho deti hai, aur hume `l < r` chahiye jisme `l` jitna ho sake baad me ho. Seedhe nahi.
- "Daayen se prefix minima" ka ek **monotonic stack** plus **binary search**: `O(n log n)` me chalta hai. Ise is section ke ant me dikhayenge.
- Starts ka ek **monotonic deque**: `O(n)`. Yahi tareeka hum banayenge.

**Galat mod.** Two-pointer window: `r` badhao, `a[r]` running total me jodo, aur jab tak total kam se kam `k` hai, lambai record karo aur baayen se `a[left]` hatao. Positive values ke liye ye perfect hai. Ise `4 -10 3 4 0` aur `k = 7` par chalao. Window ka total `4`, phir `-6` (ghaata), phir `-3`, `1`, `1` jaata hai. Wo kabhi 7 tak nahi pahunchta, to tareeka `-1` print karta hai. Asli jawab, din 3 se 4, ghaate ke baad shuru hota hai, par window me ab bhi din 1 aur 2 hain, aur wo sirf tab sikudti hai jab total **pehle se** kaafi bada ho. Andar ghaata ho to total **purane dinon ki wajah se** chhota reh sakta hai jinhe humein hata dena chahiye tha. **Seekh: two pointers ko "lambi window bada total" chahiye. Negative values ise todti hain, aur window ko pata nahi chalta ki nuksaan wala purana din kab hatana hai.**

**Doosra galat mod.** "To har start ko time order me ek queue me rakho, aur har `r` ke liye front se pop karo jab tak front kaam kare." Ye kareeb lagta hai, par ise `3 -6 1 2 2` aur `k = 4` par chalao: `P = 0 3 -3 -2 0 2`. `r = 5` par `P[5] = 2`, aur queue ka front `l = 0` hai `P[0] = 0` ke saath: `2 − 0 = 2 < 4`, to hum ruk jaate hain. Start `l = 2` jiska `P[2] = -3` hai kaam karta (`2 − (-3) = 5`), aur `l = 3` jiska `P[3] = -2` aur behtar kaam karta hai (`2 − (-2) = 4`, din 4 se 5), par wo bekaar oonche starts 0 aur 1 ke peeche chhupe hain. **Seekh: time order wali queue kaafi nahi; bekaar starts phenkne padte hain, taaki queue me bache starts apne prefix sums ke order me bhi hon.**

### Optimal

Do observations ko is baat ke niyamon me badalte hain ki kaun se starts rakhne hain.

**Niyam 1 (back se): neecha ya barabar prefix wala baad ka start pehle wale ko khatam karta hai.** Do starts `x < y` lo jahan `P[y] ≤ P[x]`. Kisi bhi end `r > y` ke liye: agar `x` kaam karta hai (`P[r] − P[x] ≥ k`), to `y` bhi karta hai, kyunki `P[r] − P[y] ≥ P[r] − P[x] ≥ k`, aur `y` **chhota** streak deta hai (`r − y < r − x`). To `y` ke baad ke kisi end ke liye `x` kabhi sabse achha start nahi. `y` aate hi `x` ko phenk sakte hain.

**Niyam 2 (front se): jo start ek baar kaam aa gaya, wo khatam.** Maan lo start `l` end `r` ke liye kaam karta hai, to hum lambai `r − l` record karte hain. Kya `l` baad me kisi end `r' > r` ke liye kuch behtar de sakta hai? Wo lambai `r' − l` dega, jo **lambi** hai. To `l` ke paas dene ko kuch nahi bacha. Use use karne ke turant baad phenk sakte hain.

Niyam 1 lagane ke baad, jo starts hum rakhte hain unke prefix sums time order me **strictly badhte** hain: jis start ke baad neecha ya barabar prefix wala start aaya, wo phenka ja chuka hai. Ye bilkul ek **monotonic deque** hai:

- deque **prefix indices** (starts) rakhta hai, sabse purana front par;
- unki `P` values front se back tak **badhti** hain;
- front ka prefix rakhe gaye starts me **sabse neecha** hai.

Har end `r` ke liye 1 se `n` tak:

1. **Front: kaam karne wale starts use karo.** Jab tak deque khaali nahi aur `P[r] − P[front] ≥ k`, front `l` pop karo aur lambai `r − l` try karo (Niyam 2). Kyunki prefix values front se back tak badhti hain, `r` ke liye kaam karne wale starts theek front par ek block hain: jaise hi koi start kaam nahi karta, deque ke har baad wale ka prefix ooncha hai aur wo bhi kaam nahi karta. **Aakhri** pop hua start sabse baad ka kaam karne wala hai, `r` ke liye sabse achha.
2. **Back: `r` ko aage ke liye start ki tarah jodo.** Jab tak deque khaali nahi aur `P[back] ≥ P[r]`, back pop karo (Niyam 1). Phir `r` push karo.

Deque index 0 se shuru hota hai, khaali prefix: din 1 se shuru hone wala streak `l = 0` use karta hai.

Front check `r` push karne se **pehle** kyun? Kyunki streak ko `l < r` chahiye. Agar `r` pehle se deque me hota, to front check `r` ko khud se jod sakta tha: total 0, jo `k ≥ 1` tak kabhi nahi pahunchta, to yahan galat nahi hota; par phir bhi yahi saaf order hai, aur jin variants me `k` 0 ya negative ho sakta hai unme ye maayne rakhta hai.

Pehla sample chalate hain, `k = 6`. `P = 0 3 -2 2 3 1 5 7`. Deque front se back tak `index(P)` me likha hai.

```text
r  P[r]  front pops (P[r] - P[front] >= 6)    back pops (P[back] >= P[r])   deque after      best
1  3     -                                    -                             0(0) 1(3)        -
2  -2    -                                    1(3), 0(0)                    2(-2)            -
3  2     -  (2 - (-2) = 4)                    -                             2(-2) 3(2)       -
4  3     -  (3 - (-2) = 5)                    -                             2(-2) 3(2) 4(3)  -
5  1     -  (1 - (-2) = 3)                    4(3), 3(2)                    2(-2) 5(1)       -
6  5     2(-2): 5 - (-2) = 7, length 4        -                             5(1) 6(5)        4, day 3
         5(1): 5 - 1 = 4, stop
7  7     5(1): 7 - 1 = 6, length 2            -                             6(5) 7(7)        2, day 6
         6(5): 7 - 5 = 2, stop
```

Jawab din 6 se lambai 2 hai. `r = 2` dekho: din 2 ka ghaata `P[2] = -2` banata hai, jo `P[0]` aur `P[1]` dono se neecha hai, to dono back se phenke jaate hain. Uske baad din 1 ya din 2 se shuru hone wala streak kabhi nahi socha jaata, jo sahi hai: ghaate ke baad shuru karna hamesha kam se kam utna achha hai. `r = 5` dekho: `P[5] = 1` ki dip starts 3 aur 4 ko phenk deti hai. Theek isi se `r = 7` start 5 aur chhota streak dhoondh paata hai.

Ab doosra sample, season 2: `a = 2 2 -9 2 2`, `k = 4`. `P = 0 2 4 -5 -3 -1`.

```text
r  P[r]  front pops                 back pops        deque after   best
1  2     -                          -                0(0) 1(2)     -
2  4     0(0): 4 - 0 = 4, length 2  -                1(2) 2(4)     2, day 1
         1(2): 4 - 2 = 2, stop
3  -5    -                          2(4), 1(2)       3(-5)         2, day 1
4  -3    -  (-3 - (-5) = 2)         -                3(-5) 4(-3)   2, day 1
5  -1    3(-5): -1 + 5 = 4, length 2   -             4(-3) 5(-1)   2, day 1  (tie, not replaced)
         4(-3): 2, stop
```

`r = 5` par streak din 4 se 5 ki lambai bhi 2 hai, par jawab me pehle se din 1 se lambai 2 hai. Hum jawab sirf **strictly chhoti** lambai par badalte hain, to din 1 rehta hai. Output `2 1` hai, jaisa chahiye.

Ab doosre galat mod ka jaal, `3 -6 1 2 2` aur `k = 4`, `P = 0 3 -3 -2 0 2`, ye dekhne ke liye ki Niyam 1 use kaise bachata hai:

```text
r  P[r]  front pops                    back pops          deque after        best
1  3     -  (3 - 0 = 3)                -                  0(0) 1(3)          -
2  -3    -                             1(3), 0(0)         2(-3)              -
3  -2    -  (-2 + 3 = 1)               -                  2(-3) 3(-2)        -
4  0     -  (0 + 3 = 3)                -                  2(-3) 3(-2) 4(0)   -
5  2     2(-3): 2 + 3 = 5, length 3    -                  4(0) 5(2)          3, day 3
         3(-2): 2 + 2 = 4, length 2                                          2, day 4
         4(0): 2 - 0 = 2, stop
```

`r = 2` par neecha prefix `-3` dono oonche starts phenk deta hai. To `r = 5` par front ghaati hai, aur do starts ek ke baad ek kaam karte hain: pehle lambai 3, phir baad wala start lambai 2 deta hai. Jawab `2 4` hai. Doosre galat mod ki saadi queue ne 0 aur 1 ko aage rakha aur kuch nahi mila.

**Front par aakhri pop hua start `r` ke liye sabse achha kyun hai?** Deque ke starts `P` me aur index me saath-saath badhte hain. `r` ke liye kaam karne wale wo hain jinke liye `P[l] ≤ P[r] − k`, front par ek block. Unme **sabse bade index** wala sabse chhota streak deta hai, aur front block me sabse bada index uska **aakhri** element hai. To aakhri pop `r` ke liye sabse achha hai. Hamare code ki tarah har pop par jawab update karna wahi nateeja deta hai, kyunki har agle pop ki lambai pichhle se chhoti hai.

**Kya dono niyam chahiye?** Har ek ko akele try karo:

- **Sirf Niyam 2** (start kaam kare to front par pop, par back par kabhi nahi) doosra galat mod hai: queue time order me hai, par `P` ke order me nahi, to kaam karne wala start na kaam karne wale ke peeche chhup sakta hai. Galat jawab.
- **Sirf Niyam 1** (back par pop, front par kabhi nahi) deque ko `P` aur index dono se sorted rakhta hai, to ye sahi hai agar har `r` ke liye hum `P[l] ≤ P[r] − k` wala aakhri start **binary search** se dhoondhein. Yahi neeche wala `O(n log n)` tareeka hai. Search ke bina front se chalna har `r` ke liye poore deque jitna lag sakta hai, worst case me `O(n^2)`.
- **Dono niyam** front ki walk ko apni keemat khud chukane dete hain: walk jo bhi start paar karti hai wo hat jaata hai, to dobara paar nahi hota.

**"Strictly chhota" sabse pehla start kyun deta hai?** Hum ends `r` ko badhte order me dekhte hain. Maan lo sabse chhoti lambai `L` hai. Pehli baar hum lambai `L` **sabse chhote** end `r` par record karte hain jisme lambai `L` ka streak hai, aur wo streak `r − L + 1` par shuru hota hai, lambai `L` wale streaks me sabse chhota sambhav start (usi lambai ka chhota start pehle khatam hota). Par kya pakka hai ki hum us `r` par use **record** karte hain? Sabse pehla sabse chhota streak lo, start index `l` aur end `r` ke saath (to `P[r] − P[l] ≥ k`, `r − l = L`). Check karna hai ki `r` aane par `l` abhi deque me hai:

- Agar `l` ko back se kisi `y` ne phenka hota jahan `l < y < r` aur `P[y] ≤ P[l]`, to `P[r] − P[y] ≥ k` aur `r − y < L`: ek chhota streak, jo is baat ke khilaaf hai ki `L` sabse chhota hai. (Agar `y = r`, to back pop `r` par front check ke **baad** hota hai, to maayne rakhne ke liye bahut der ho chuki.)
- Agar `l` kisi end `r' < r` par front se pop hua hota, to `P[r'] − P[l] ≥ k` aur `r' − l < L`: phir chhota, virodh.

To `r` par `l` deque me hai, front pops us tak pahunchte hain (uske aage sabka prefix neecha hai aur wo bhi kaam karte hain), aur `r` par aakhri pop zyada se zyada `L` lambai deta hai, to theek `L`. Jawab sahi `r` par record hota hai.

**Sirf best nahi, har jawab sahi kyun hai?** Wahi do bullets aur bhi dikhate hain: har end `r` ke liye, `r` ke liye kaam karne wala **sabse baad ka** start ya to `r` aane par deque me hai, ya kahin aur ek behtar jodi hai (ek chhota streak). To hum sabse chhota streak kabhi nahi chhodte. Aur kabhi kuch galat record nahi karte: har record ki gayi jodi me sach me `P[r] − P[l] ≥ k` hai.

**Ek aur tareeka: binary search, `O(n log n)`.** Har end `r` ke liye hume `P[l] ≤ P[r] − k` wala **sabse bada** `l < r` chahiye. Niyam 1 se bache starts ko badhte `P` wali list me rakho (ek monotonic stack, baayen se bhara). Kyunki list ek saath `P` aur index dono se sorted hai, ek binary search `P[l] ≤ P[r] − k` wala aakhri start `O(log n)` me dhoondh leti hai. Ye Niyam 2 chhod deta hai aur exam me achha jawab hai. Deque wahi list hai, plus Niyam 2, jo binary search ko front par aisi walk me badal deta hai jo kabhi peeche nahi jaati.

**Back par `≥` par pop kyun, barabar prefixes bhi?** Do starts `x < y` jahan `P[x] = P[y]` theek same ends ke liye kaam karte hain, aur `y` hamesha chhota streak deta hai. To `y` ke hote hue `x` bekaar hai, aur use pop karna deque ko strictly badhta rakhta hai. Agar sirf `>` par pop karte, to dono rehte; front walk pehle `x` pop karti phir `y`, aur kyunki hum sabse chhoti lambai rakhte hain, `y` phir bhi jeetta. To `>` yahan galat nahi, bas thoda dheema. Barabar prefixes tab hote hain jab dinon ka koi run 0 jodta hai, jaise 4 ka profit aur phir 4 ka ghaata, ya 0 rakam wala din.

**Kitne steps?** Har prefix index `0..n` ek baar push hota hai, aur zyada se zyada ek baar pop, ya to front par (wo kaam aaya) ya back par (wo haara). To poora season **`O(n)`** hai, bhale hi ek end kai starts pop kare.

Pseudocode:

```text
P[0] = 0; P[i] = P[i - 1] + a[i]           (64-bit)
deque = [0]
best = none
for r = 1 .. n:
    while deque not empty and P[r] - P[front] >= k:
        l = pop front
        if best is none or r - l < best.length: best = (r - l, l + 1)
    while deque not empty and P[back] >= P[r]: pop back
    push r
print best, or -1
```

> **Note:** Step 1 me deque **khaali** ho sakta hai: har start kaam aakar khatam ho sakta hai. Isiliye dono loops pehle "khaali nahi" check karte hain. Sample me `r = 7` par deque me ab bhi index 6 hai, par `a = 10` aur `k = 1` ke saath akela start 0 pop hota hai aur 1 push hone tak deque khaali rehta hai.

## Code likho

Likhne se pehle kuch sanity checks:

- Kya `P` ki lambai `n + 1` hai, `P[0] = 0` ke saath, 64 bits me? Haan.
- Kya deque index 0 se shuru hota hai? Haan; ye din 1 se shuru hone wala streak hai.
- Kya front loop back loop se **pehle** hai? Haan: pehle purane starts use karo, phir `r` jodo.
- Kya front loop `while` hai, aur jawab uske andar update hota hai? Haan. Aakhri pop `r` ke liye sabse achhi lambai deta hai, par har pop par update karna saral hai aur phir bhi sahi.
- Kya jawab sirf **strictly** chhoti lambai par badalta hai? Haan; ye sabse pehla start rakhta hai.
- Kya pehla din `l + 1` hai? Haan: prefix index `l` ka matlab "`l` dinon ke baad", to streak din `l + 1` par shuru hota hai.
- Kya deque **har season ke liye naya** hai? Haan, har call apna banati hai.
- Kya `-1` akela print hota hai? Haan.

C++, Java, C aur JavaScript me hum size `n + 1` ka **`head` aur `tail` wala `int[]` deque** use karte hain (`n + 1` prefix indices hain). JavaScript me prefix sums ek `Float64Array` me rehte hain: totals `10^10` se neeche rehte hain, `2^53` se bahut neeche, to har value exact hai. Java me prefix array `long[]` hai, aur `k` `nextLong()` se padha jaata hai. C me reference teen buffers (din, prefix sums, deque) sabse bade season ke liye ek baar allocate karta hai aur unhe `shortest_streak` ko deta hai; har call apne `head` aur `tail` 0 se shuru karti hai, to ek season se doosre me kuch nahi rista. Python reference `collections.deque` use karta hai aur ek tuple lautata hai; caller `(-1, -1)` ko akele shabd `-1` me badalta hai.

C++ function ek `pair<int, int>` lautata hai, aur Java lambai 2 ka `int[]`. Dono lambai me "abhi koi streak nahi" ke liye `-1` use karte hain, to check `bestLen == -1 || r - l < bestLen` sahaj padhta hai: pehla kaam karne wala start hamesha jawab banta hai, aur uske baad sirf strictly chhota use badalta hai.

[[code-tabs]]

> **Note:** Ek baareek overflow sirf sums me nahi, comparison me chhupa hai. Java me agar prefix sums `int` hote aur tum `long k` ke saath `pre[r] − pre[front] >= k` likhte, to ghatana phir bhi `int` me hota aur comparison se pehle ghoom sakta tha. Poora prefix array 64 bits me rakho, sirf nateeja nahi.

## Jaancho aur seekho

Pehla sample dekhte hain: har end `r` apne prefix total ke saath, kaam karne wale starts aur unka diya streak, aur wo pal jab har end deque me judta hai.

[[visual:profit-streak-dry-run]]

### Time complexity kya hai?

Prefix sums `n` steps lete hain. Har prefix index ek baar push aur zyada se zyada ek baar pop hota hai. To ek season ki keemat **`O(n)`** hai, aur saare seasons milkar dinon ki kul ginti me linear hain. Brute force ki Time complexity `O(n^2)` hai, aur binary search wale tareeke ki `O(n log n)`.

```text
method                        n = 10^5
all pairs                     about 5 * 10^9 steps
stack + binary search         about 1.7 * 10^6 steps
monotonic deque               about 3 * 10^5 steps
```

### Space complexity kya hai?

`O(n)`: prefix sums aur deque. Deque sabse lamba tab hota hai jab prefix sums sirf badhte hain (har din profit aur `k` pahunch se bahut bada): tab kisi bhi sire se kuch pop nahi hota aur saare `n + 1` starts rehte hain. Wahi season hai jahan jawab `-1` hai, aur hamare tests me shaamil hai.

Hum prefix array hata kar sirf deque ke andar indices ke saath prefix values bhi rakh sakte the, kyunki tareeka kabhi aisa purana `P[l]` nahi dekhta jo deque me na ho. Isse memory bachti hai par code padhna thoda mushkil hota hai, isliye references saada array rakhte hain.

### Dilchasp baatein

- Sirf **non-negative** values ke saath prefix sums kabhi neeche nahi jaate, Niyam 1 kabhi kuch pop nahi karta, aur deque bas "saare starts order me" hai: tareeka saadi two-pointer window ban jaata hai. Deque negative values ke liye **marammat ki hui** two-pointer window hai.
- Ghaate ka din sirf use rakhne wale streaks ke liye bura nahi: wo uske theek baad shuru hone wale har streak ki **madad** karta hai, kyunki neecha prefix banata hai. Deque ye khud pata kar leta hai jab neecha prefix pehle ke oonche prefixes ko back se bahar dhakelta hai.
- Agar saare dinon ka total kam se kam `k` hai, to jawab maujood hai; par ulta sach nahi. Ek season ka total negative ho sakta hai aur phir bhi beech me ek chhota achha streak ho sakta hai.
- Agar kisi akele din ka `a[i] ≥ k`, to jawab ki lambai 1 hai, aur aisa sabse pehla din jawab hai. Kisi bhi output par ek jaldi ka check.
- `P` par deque lesson ke window minimum jaisa hi structure hai, par window fixed nahi: uska baayan kinara doori se nahi, Niyam 2 ("ek baar kaam aaya, khatam") se tay hota hai.
- Shabdon me, deque kisi bhi pal "wo starts jo kisi aane wale end ke liye ab bhi jawab ban sakte hain" rakhta hai: har ek apne pehle walon se baad ka **aur** apne baad walon se neecha hai. Start back se tab nikalta hai jab ek baad ka, neecha start use bekaar bana de, aur front se tab jab wo use ho chuka ho.
- Tareeka har end ke liye sirf sabse achha start dhoondhta hai; wo kabhi saare achhe streaks list nahi karta. Isiliye ye tab bhi linear hai jab `n^2 / 2` achhe streaks hon.

### Aam galtiyan

- Two-pointer window use karna: sirf non-negative values ke liye sahi.
- Prefix sums 32 bits me rakhna: wo `10^10` tak jaate hain.
- Back se pop na karna: oonche pehle starts neeche baad wale starts ko chhupa dete hain, aur achhe streaks chhoot jaate hain.
- `≤` par jawab update karna: ties sabse pehle ki jagah sabse aakhri streak print karte hain.
- Pehle din ki jagah prefix index `l` print karna, `l + 1` nahi.
- Deque ko index 0 ki jagah khaali shuru karna: din 1 se shuru hone wale streaks chhoot jaate hain.
- Front par `while` ki jagah `if`: har end ke liye sirf ek start try hota hai, aur aakhri (sabse achha) shayad na pahunche.
- Koi streak na ho to `-1 -1` print karna.

**Tests galat solutions par kaise nishaana lagate hain.** Sirf random seasons kaafi nahi, isliye generator me har galti ke liye modes hain. **trap** mode chhote profits ko kabhi-kabhi bade ghaaton ke saath milata hai: sabse achhe streaks ghaate ke theek baad shuru hote hain, jo two-pointer window nahi dekh sakti. **big** mode me sirf bade profits hain, to prefix sums lagbhag `2 · 10^4` dinon ke baad `2^31` paar karte hain, aur arabon wale `k` ke saath jawab ka streak das hazaaron din lamba hai: `int` prefix beech me ghoom jaata hai. **wave** mode ek chhota pattern dohrata hai, to kai streaks sabse chhoti lambai par tie karte hain, aur `≤` update galat print karta hai. **zigzag** mode `+x` aur `−(x − 1)` badal-badal kar deta hai: total har do dinon me lagbhag ek chadhta hai, har chadhaai ke baad ek dip ke saath, to back pops lagataar hote hain aur unke bina deque bahut peeche reh jaata hai. Aakhir me, bina jawab wale seasons (`k` saare profits ke jod se upar) aur lambe seasons all-pairs tareeke ka time khatam karte hain, kyunki wo kabhi jaldi ruk nahi sakta.

Upar ka dry run padhna bhi ek achha self-test hai. Har frame se pehle andaaza lagao ki front se kaun se starts pop honge aur back se kaun se. Agar `r = 5` ke liye tumhara andaaza "front par kuch nahi, back par do" tha, to tumhe tareeka aa gaya.

Kitna pakka ho sakte hain? Brute force ke saath ek **stress test**: hazaaron random seasons jinme 15 din tak, values `-10` se `10` tak (aur bade ghaaton, ties ke liye waves, aur zigzags wale patterns), `k` kisi random streak ke total se liya taaki jawab maujood ho, aur kabhi `k` bahut bada taaki jawab `-1` ho. Upar ka har galat solution pehle kuch darjan seasons me fail hota hai.

### Hamare tests kaunse edge cases check karte hain

Ek din jo theek `k` tak pahunchta hai, kam padta hai, ya ghaata hai; ek din ke saath sabse bada `k`; sabse chhoti aur sabse badi values; barabar din jinme kai barabar sabse chhote streaks; bade ghaate ke theek baad streak; sabse chhote streaks me ties; ek ooncha pehla start jo neeche baad wale start ko chhupata hai; sirf ghaate; sirf poora season `k` tak pahunchta hai; jawab ke aas-paas zero din; ek file me kai seasons; dips ke saath dheere chadhta total; akele bade din; `10^5` bade profit ke din jinke sums `2^31` paar karte hain; bina jawab wale seasons, jahan saari jodiyan try karne me time khatam ho jaata hai.

### Interview follow-ups

- "Iske bajaye **zyada se zyada** `k` total wala sabse lamba streak." Alag structure: har `r` ke liye `P[l] ≥ P[r] − k` wala sabse pehla `l`. Baayen se prefix **maxima** rakho (running maximum pehle se monotonic hai) aur binary search, `O(n log n)`.
- "**Theek** `k` total wala sabse chhota streak." Koi monotonic trick nahi; prefix value se uske sabse naye index tak ek hashmap use karo, expected `O(n)`.
- "Kam se kam `k` total wale streaks gino." Har `r` ke liye `P[l] ≤ P[r] − k` wale `l < r` gino: ek order-statistics sawaal, compressed prefix values par Fenwick tree se, `O(n log n)`.
- "Season circular hai (aakhri din ke baad pehla aata hai)." Array double karo aur wahi tareeka chalao, sirf zyada se zyada `n` lambai wale streaks maano (front par `r − n` se purane starts hatao); double array me ghoom kar aane wala har streak pehle se hai.
- "Har din ka staff hours me kharch bhi hai; dinon ki jagah hours kam karo." Agar hours positive hain, to "lambai" ko "`l` aur `r` ke beech ke hours" (ek aur prefix sum) se badlo, aur dominance niyam ab bhi tikte hain, kyunki baad ke starts ab bhi kam hours dete hain.
- "Agar `k` 0 ya negative ho sake to?" Tab khaali streak bhi use 'pahunch' jaayega, to statement ko kehna hoga ki streaks me kam se kam ek din ho, aur front check `r` push karne se pehle chalna chahiye (jaise hamara chalta hai), warna start khud se jud sakta hai. `k ≤ 0` aur non-empty streaks ke saath, jab bhi kisi din `a[i] ≥ k` ho, jawab ki lambai 1 hai; pehle wahi check karo.
- "Sabse pehle wale ki jagah, sabse chhote streaks me sabse bade total wala lautao." Fixed lambai ke liye us lambai ke saare streaks ke totals ek sliding window sum se aate hain; deque se sabse chhoti lambai `L` milne ke baad, lambai `L` ki windows par ek aur pass sabse achha total chun leta hai.
- "`q` alag targets `k` ka jawab do." Har query binary-search wale tareeke ka stack dobara use kar sakti hai: ek baar banao, phir har `k` ka jawab `O(n log n)` me; ya agar queries me structure ho to unhe sort karo.

**Reflection naye idea ko purane se jodta hai: prefix sums ek streak ko starts aur ends ki jodi me badal dete hain, aur monotonic deque sirf wo starts rakhta hai jo maayne rakhne ke liye kaafi baad ke aur kaafi neeche hain, to positive arrays wali two-pointer window marammat hokar wapas aati hai, un arrays ke liye jahan ek ghaata lambe streak ko chhota bana sakta hai.**
