## Samasya

**Raat `i` par guard ka kharcha `c[i]` hai. Raatein aise chuno ki lagaataar har `k` raaton me kam se kam ek guard ho, aur total kharcha jitna ho sake kam ho. Wo kharcha print karo.**

```text
Input          Output
6 3            5
4 2 7 5 3 6
```

Raat 2 (kharcha 2) aur raat 5 (kharcha 3) par guard kaafi hain. 3 raaton ke blocks `1-3`, `2-4`, `3-5` aur `4-6` hain. Pehle do me raat 2 hai, aakhri do me raat 5. Koi roster isse sasta nahi, to jawab 5 hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me "lagaataar har `k` me ek hona chahiye" jaisa niyam code se pehle palat kar dekhna faydemand hai. Poochho: "ye niyam do paas-paas ki **chuni hui** raaton ke baare me kya kehta hai?" Saari windows ka niyam aksar gaps ka ek kaafi saada niyam ban jaata hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hum guard ke liye **raaton ka ek set** chunte hain. Koi bhi set allowed hai, saari raatein bhi.
- **Niyam**: lagaataar `k` raaton ke har block me kam se kam ek chuni hui raat ho.
- Har chuni raat ke liye hum `c[i]` dete hain. Hume **sabse kam total** chahiye.
- Hum sirf kharcha print karte hain, raatein nahi.
- `100000` tak raatein, kharcha `100000` tak. Jawab `100000 · 100000 = 10^10` jitna bada ho sakta hai.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
long long cheapestRoster(const vector<long long>& c, int k);  // smallest total cost
```

### Input ke baare me sawaal

- Kya `k` 1 ho sakta hai? **Haan.** Tab har raat ek ka block hai, aur har raat guard chahiye.
- Kya `k` `n` ho sakta hai? **Haan.** Tab ek block hai, poori list, aur sabse sasti raat par ek guard kaafi hai.
- Kya kharcha kabhi 0 hota hai? **Nahi.** Har kharcha kam se kam 1 hai, to extra guard ka hamesha kuch kharcha hai.
- Kya jawab hamesha hota hai? **Haan.** Har raat guard rakhna niyam maanta hai.

### Output ke baare me sawaal

- Ek number? **Haan**, total kharcha.
- Kya ye 32 bits me fit hota hai? **Nahi.** `k = 1`, `n = 100000` aur har kharcha `100000` ke saath total `10^10` hai. `long long` ya `long` lo.

### Speed ke baare me sawaal

- Kitni raatein? **`100000` tak.**
- Kya raaton ke saare sets try kar sakte hain? **Nahi.** `2^n` sets hain.
- Kya har raat par `O(k)` laga sakte hain? **Nahi.** `n = 100000` aur `k = 50000` ke saath ye `5 · 10^9` steps hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
k = 3, c = 4 2 7 5 3 6   ->  nights 2 and 5, total 5
```

**Kyun ye example?** Ye pehla sample hai. Do sabse sasti raatein, 2 aur 5, theek 3 door hain, to milkar har block cover karti hain. Ye ye bhi dikhata hai ki pehli ya aakhri raat par guard zaroori nahi.

```text
k = 2, c = 9 1 9 9 1   ->  nights 2 and 4, total 10
```

**Kyun ye example?** Raat 5 sasti hai, par zyada madad nahi karti. Raatein 3 aur 4 ek block hain, to unme se ek par guard chahiye, aur dono ka kharcha 9 hai. Raat 4 ka paisa dene ke baad raat 5 ki zaroorat nahi: block `4-5` me pehle se raat 4 hai. Jo roster raat 5 par **zaroor** khatam ho, wo `1 + 9 + 1 = 11` deta hai.

```text
k = 3, c = 1 9 9 9 1   ->  night 3 alone, total 9
```

**Kyun ye example?** Do sasti raatein 1 aur 5 lubhaati hain, par wo 4 door hain, to block `2-4` khaali reh jaata. Raat 3 par ek guard 9 me teeno blocks cover karta hai. Raat 1 aur raat 5 aur "kahin ek aur" lena kam se kam `1 + 9 + 1 = 11` hai. Sasti raatein hamesha jawab nahi hoti.

### Niyam ko gaps me badlo

Chuni hui raatein kram se likho: `g1 < g2 < ... < gm`. Niyam unke baare me kya kehta hai?

- Block `1..k` me ek chuni raat honi chahiye, to **pehla guard kisi raat `<= k` par hai**.
- Block `n - k + 1..n` me ek honi chahiye, to **aakhri guard kisi raat `>= n - k + 1` par hai**.
- Do paas-paas ke guards lo, `g` aur `g'`, jinke beech koi guard nahi. Agar `g' > g + k`, to block `g + 1 .. g + k` me koi guard nahi, jo niyam todta hai. To **do padosi guards zyada se zyada `k` raat door hain**.

Aur ulta bhi: agar pehla guard `<= k` hai, aakhri `>= n - k + 1` hai, aur padosi guards zyada se zyada `k` door hain, to `k` raaton ke har block me guard hai. Jo block ek guard ke baad shuru ho aur agle se pehle khatam ho, use `k` se zyada ka gap chahiye hota.

Teeno shartein ek saath kehne ka ek saaf tareeka hai. **Raat 0 par ek pretend guard** aur ek **raat `n + 1` par** rakho, dono muft. Tab niyam bas itna hai: **har do padosi guards, pretend wale milakar, zyada se zyada `k` raat door hain.** Pehli shart "`g1 - 0 <= k`" ban jaati hai, aur aakhri "`(n + 1) - gm <= k`".

> **Note:** Dono kinaaron par pretend items ek aam trick hai. Ye "pehle aur aakhri ke liye khaas niyam" ko baaki jagah jaisa hi niyam bana dete hain, to code me koi special case nahi rehta.

### Brute force

Ab DP natural hai. Maan lo `best[i]` raatein `0..i` guard karne ka sabse sasta tareeka hai jisme raat `i` par guard hai aur har gap zyada se zyada `k` hai. `i` se pehle wala guard kisi raat `j` par hai jahan `i - k <= j <= i - 1`, aur `j >= 0`. To:

```text
best[0] = 0
best[i] = c[i] + min(best[j] for j in i - k .. i - 1, j >= 0)
answer  = best[n + 1], with c[n + 1] = 0
```

```python
best = [0] * (n + 2)
for i in range(1, n + 2):
    best[i] = cost[i] + min(best[max(0, i - k):i])
print(best[n + 1])
```

Ye sahi hai, aur chhote tests ke liye hamara brute force hai. Par har `best[i]` `k` tak pichhli values dekhta hai. `n = 100000` aur `k = 50000` ke liye ye lagbhag `5 · 10^9` steps hai. Hamare anti tests bilkul aise hi bane hain, aur is loop ka C++ version kai seconds chalta hai.

### Ek lubhaane wala greedy jo fail hota hai

DP tez karne se pehle dekhte hain ki kya iski zaroorat bhi hai. Ek natural greedy: raaton ko blocks `1..k`, `k + 1..2k`, aur aage me kaato, aur har block ki sabse sasti raat par guard rakho.

```text
k = 3, c = 1 9 9 9 1
blocks: [1 9 9] [9 1]  ->  nights 1 and 5, total 2
```

Total 2 asli jawab 9 se neeche hai, jo pakka ishaara hai ki kuch toota hai. Raatein 1 aur 5 4 door hain: block `2-4` khaali hai. Ek block ki sabse sasti raat uske shuru me aur agle block ki uske ant me ho sakti hai, `2k - 1` tak door. Greedy zyada mehnga bhi ho sakta hai: `9 1 9 9 1` par `k = 2` ke saath ye raatein 2, 3 (ya 4) aur 5 leta hai, total 11, jabki jawab 10 hai.

**Seekh: greedy ko proof chahiye. Yahan ek block ka chunaav agle block ki zaroorat badalta hai, aur ye nirbharta DP ka ishaara hai.**

### Optimal

DP phir dekho:

```text
best[i] = cost[i] + min(best[i - k .. i - 1])
```

Jaise `i` ek badhta hai, range `i - k .. i - 1` ek daayen khisakti hai: `i - 1` judta hai, aur `i - k - 1` jaata hai. Ye array `best` par ek **sliding window minimum** hai, aur lesson ka deque ise har step amortized `O(1)` me karta hai. Lesson se bas ek fark hai ki array **chalte-chalte ban raha hai**: `best[i]` window se nikalta hai, aur uske baad hi baad ki raaton ke liye deque me judta hai.

Deque wo raatein rakhta hai jinke `best` front se back tak **badhte** hain. Har `i` ke liye 1 se `n + 1` tak, isi kram me:

1. **Front hatao** agar wo `< i - k` hai. Wo raat pichhla guard banne ke liye bahut peeche hai.
2. Front **padho**: `best[i] = cost[i] + best[front]`.
3. **Back se pop karo** jab tak `best[back] >= best[i]`. Wo raatein ab kabhi `i` se behtar nahi: `i` kam se kam utni sasti hai aur window me zyada der rehti hai.
4. **`i` push karo**.

Hum deque raat 0, muft pretend guard, ke saath shuru karte hain.

```python
def cheapest_roster(c, k):
    n = len(c)
    cost = [0] + c + [0]
    best = [0] * (n + 2)
    dq = deque([0])
    for i in range(1, n + 2):
        if dq[0] < i - k:
            dq.popleft()
        best[i] = cost[i] + best[dq[0]]
        while dq and best[dq[-1]] >= best[i]:
            dq.pop()
        dq.append(i)
    return best[n + 1]
```

Padhte waqt deque kabhi khaali kyun nahi? Raat `i - 1` pichhle step me push hui thi, aur `i - 1 >= i - k` kyunki `k >= 1`, to wo kabhi bahut purani hokar nahi hatti. To window me hamesha kam se kam ek raat hai.

Chalo pehle sample par haath se chalaate hain, index 0 se, `k = 3` ke saath. `cost` hai `0 4 2 7 5 3 6 0`:

```text
i  cost  drop front?   front  best[i]       pops at back   deque after
1  4     -             0      4 + 0 = 4     -              [0, 1]
2  2     -             0      2 + 0 = 2     1 (4 >= 2)     [0, 2]
3  7     -             0      7 + 0 = 7     -              [0, 2, 3]
4  5     0 < 1: drop   2      5 + 2 = 7     3 (7 >= 7)     [2, 4]
5  3     -             2      3 + 2 = 5     4 (7 >= 5)     [2, 5]
6  6     2 < 3: drop   5      6 + 5 = 11    -              [5, 6]
7  0     -             5      0 + 5 = 5     -              done
```

Jawab `best[7] = 5` hai. Ise peeche follow karo: raat 7 ne raat 5 li, raat 5 ne raat 2, raat 2 ne raat 0. To guards raatein 2 aur 5 hain, bilkul wahi roster jo humne haath se dhoondha.

Row `i = 4` dekho. Pretend raat 0 hatti hai: raat 4 ka guard raat 0 ke guard ke baad nahi aa sakta, kyunki raatein 1, 2 aur 3 bina guard rehti. Row `i = 6` dekho. Raat 2 hatti hai: raat 2 se raat 6 tak 4 ka gap hai. Aur row `i = 7` dekho. Pretend aakhri raat raat 5 chunti hai, raat 6 nahi: jawab ko aakhri raat par guard nahi chahiye.

Chalo doosra sample bhi chalaate hain, `9 1 9 9 1` `k = 2` ke saath, kyunki ye ek barabar jodi aur ant me ek mehnga jawab dikhata hai. `cost` hai `0 9 1 9 9 1 0`:

```text
i  cost  drop front?   front  best[i]       pops at back   deque after
1  9     -             0      9 + 0 = 9     -              [0, 1]
2  1     -             0      1 + 0 = 1     1 (9 >= 1)     [0, 2]
3  9     0 < 1: drop   2      9 + 1 = 10    -              [2, 3]
4  9     -             2      9 + 1 = 10    3 (10 >= 10)   [2, 4]
5  1     2 < 3: drop   4      1 + 10 = 11   -              [4, 5]
6  0     -             4      0 + 10 = 10   -              done
```

Row `i = 4` me `best[3]` aur `best[4]` dono 10 hain, aur raat 3 pop hoti hai. Ye surakshit hai: raat 4 utni hi sasti hai aur window me ek step zyada rehti hai. Row `i = 6` me pretend raat 10 wali raat 4 leti hai, 11 wali raat 5 nahi. To sasti raat 5 best roster me **nahi** hai, jo pehli baar zyaadatar logon ko hairaan karta hai.

### Wrong turns

Pehla wrong turn hai `best[n + 1]` ki jagah `best[n]` print karna. Ye natural lagta hai, kyunki raat `n` aakhri asli raat hai, par `best[n]` sabse sasta roster hai **jisme raat `n` par guard hai**. `9 1 9 9 1` par `k = 2` ke saath ye 10 ki jagah 11 deta hai. Jis test me aakhri raat bahut mehngi ho, wahan ye bahut door hai. **Seekh: shabdon me bolo ki tumhari DP value ka matlab kya hai, uski shart ke saath. "Raat `i` par guard ke saath" ek shart hai, aur jawab me ye shart nahi honi chahiye.**

Doosra wrong turn upar wala greedy hai. **Seekh: jab ek hisse ka chunaav agle hisse ki zaroorat badle, to greedy se pehle DP try karo.**

Teesra wrong turn Java ya C++ me `int` totals hain. `k = 1` par har raat guard hai, aur `100000` raatein `100000` har ek ka matlab `10^10`. `int` `2147483647` ke baad ghoom jaata hai aur galat number print karta hai, kabhi negative. **Seekh: type chunne se pehle sabse badi ginti ko sabse badi value se guna karo.**

Chautha wrong turn loop ke andar kram hai: agar tum `best[i]` nikaalne se **pehle** `i` push karte ho, to deque ek anjaani value compare karta hai. Agar purana front hataane se **pehle** `best[i]` nikaalte ho, to bahut peeche ki raat use ho sakti hai. **Seekh: hatao, padho, phir push karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `cost[0] = 0` aur `cost[n + 1] = 0` hai? Haan: dono pretend guards muft hain.
- Kya deque raat 0 se shuru hota hai? Haan.
- Kya front tab hatta hai jab wo `< i - k` ho, `best[i]` padhne se pehle? Haan. Raat `i - k` khud ab bhi allowed hai: `i - k` se `i` tak gap theek `k` hai.
- Kya `best[i]` `i` push hone se pehle nikalta hai? Haan.
- Kya jawab `best[n + 1]` hai? Haan.
- Kya `best` aur jawab 64-bit hain? Haan.

Languages par kuch notes:

- **C++**: `cost` aur `best` ke liye `vector<long long>`, raaton ke liye `deque<int>`.
- **Java**: totals ke liye `long[]`, `head` aur `tail` ke saath `int[]` deque.
- **Python**: integers kabhi overflow nahi hote; raaton ke liye `collections.deque`.
- **C**: `long long` aur `%lld`.
- **JavaScript**: totals `10^10` se neeche rehte hain, `2^53` se bahut kam, to saade numbers exact hain.

[[code-tabs]]

Code lesson ka sliding window minimum hai ek extra line ke saath: window me judne wali value khud window se nikalti hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har raat front se sabse sasta pichhla roster padhti hai, front bahut peeche ki raatein hataata hai, aur pretend aakhri raat jawab jamaa karti hai.

[[visual:night-watch-dry-run]]

### Time complexity kya hai?

0 se `n + 1` tak har raat ek baar push aur zyada se zyada ek baar pop hoti hai, front ya back se. To time complexity **O(n)** hai.

| version | work per night | worst test |
|---|---|---|
| try every set of nights | - | `2^n` sets |
| DP, scan `k` earlier nights | `O(k)` | about `5 · 10^9` steps |
| DP with a deque | amortized `O(1)` | about `2 · 10^5` pushes and pops |

Chalo anti test theek-theek ginte hain. Usme `n = 100000` aur `k = 50000` hai. Scan karne wala DP aakhri `50000` raaton me se har ek ke liye lagbhag `k` steps karta hai aur pehli raaton ke liye kam: mote taur par `50000 · 50000 + 50000 · 25000`, lagbhag `3.75 · 10^9` minimum checks. Deque zyada se zyada `100002` push aur `100002` pop karta hai.

### Space complexity kya hai?

`cost` aur `best` me `n + 2` entries hain, aur deque zyada se zyada `k + 1` raatein rakhta hai: **O(n)**. Agar memory tang hoti, to hum `best` sirf deque ke andar, pairs `(night, best)` ki tarah, rakh sakte the, kyunki koi aur value phir kabhi nahi padhi jaati.

### Deque asli minimum kyun deta hai

Raat `i` ke liye front padhte waqt deque `i - k .. i - 1` ki theek wo raatein `j` rakhta hai jinke liye us range me koi baad wali raat `best <= best[j]` wali nahi. Window ki har doosri raat kisi baad wali, sasti-ya-barabar raat se "haari" hui hai. Haari hui raat kabhi akela minimum nahi ho sakti, kyunki usko haraane wali bhi window me hai. To minimum deque ki raaton me hai, aur kyunki unke `best` front se back tak badhte hain, front par hai. Har step ise sach rakhta hai: back pops theek wahi raatein hataate hain jinhe `i` haraata hai, aur front drop wo ek raat hataata hai jo range se gayi.

### Chaar steps ka yahi kram kyun

Chaar steps hain hatao, padho, pop, push, aur har doosra kram kuch todta hai:

- **Hataane se pehle padhna**: front `k` se zyada peeche ki raat ho sakti hai. Pehle sample par raat 4 raat 0 padhti aur `best[4] = 5` paati, ek roster jisme raatein 1, 2 aur 3 sab bina guard hain.
- **Padhne se pehle push**: `best[i]` abhi pata nahi, to back pops ek aisi value se compare karte hain jo abhi 0 hai. Python me ye shuru se 0 hai, to har purani raat pop ho jaati, aur front khud raat `i` hoti.
- **Padhne se pehle back pop**: wahi samasya, `best[i]` pata nahi.

Yaad rakhne ka niyam: **raat `i` ki window `i` se pehle ki raaton se bani hai.** To `i` tabhi judti hai jab uska jawab mil jaaye. Lesson ke saade window maximum me naya item apni hi window ka hissa hai, isliye pehle push hota hai. Yahan nahi hai, isliye aakhir me push hota hai.

### Kya deque hi akela tez tareeka hai?

Nahi, par sabse saada hai. `(best, night)` pairs ka balanced tree ya heap bhi window minimum deta hai, har step `O(log n)` me: har naya pair push karo, aur padhte waqt wo pairs phenko jinki raat bahut purani hai. Ye kul `O(n log n)` hai aur yahan kaafi tez hai. `best` par segment tree bhi chalta hai. Deque jeet-ta hai kyunki har raat sirf do baar chhui jaati hai aur code das lines ka hai. Heap version jaanna phir bhi madad karta hai: jab window saadi sliding range na ho, jaise jab wo kharchon par nirbhar ho, tab heap shayad wo tool hai jo phir bhi chalta hai.

### Dilchasp observations

- Kharcha nikaalne ke liye DP ko kabhi jaanna nahi padta ki **kaun si** raatein chuni gayi. Agar roster bhi chahiye, to har `i` ke liye wo raat `j` rakho jo usne front se li, aur `n + 1` se peeche chalo.
- Jab `k = 1`, deque hamesha ek raat rakhta hai, aur jawab saare kharchon ka jod hai.
- Jab `k = n`, har asli raat ke liye `best[i] = c[i]`, aur jawab sabse chhota kharcha hai.
- Values `best[i]` aam taur par sorted nahi hoti. Sirf deque me rakhi hui hain.
- Kyunki saare kharche positive hain, best roster me do guards bina wajah zaroorat se paas nahi hote. Par DP ko ye tathya nahi chahiye: wo bas sabse sasta chunaav leta hai.

### Roster wapas nikaalna

Secretary ko roster par naam chahiye honge, sirf total nahi. Ek array jodo, `from`, aur jab `best[i]` nikaalo, `from[i] = front` rakho. Loop ke baad raat `n + 1` se shuru karo aur koodo: `n + 1`, `from[n + 1]`, `from[from[n + 1]]`, aur aage, jab tak raat 0 na aa jaaye. Jis asli raat par utro wo guard hai. Pehle sample par kood `7 -> 5 -> 2 -> 0` hai, to guards raatein 5 aur 2 hain. Extra array `O(n)` memory leta hai aur koi extra time nahi. Kisi bhi "best value" DP ko "best chunaav" output me badalne ka yahi aam tareeka hai: yaad rakho ki kaun si pichhli state ne best diya, aur peeche chalo.

### Code ko ek baar phir padho

Loop ko chaar sentences ki tarah padho. "`k` se zyada peeche ki raat mera pichhla guard nahi ho sakti." "Mera best mera kharcha plus sabse sasta pichhla guard hai." "Mere peeche ki jo raatein mujhse sasti nahi, wo ab se bekaar hain." "Main ab baad ki raaton ke liye ek mumkin pichhla guard hoon." Agar har sentence saaf hai, to code saaf hai. Pretend raatein 0 aur `n + 1` pehle aur aakhri sentence ko har raat ke liye sach banati hain, bina kisi special case ke.

### Apna code kaise test karo

Submit karne se pehle ye chhote cases haath se try karo:

- `5 2` ke saath `9 1 9 9 1`: `10` print hona chahiye. Ye `best[n]` pakadta hai.
- `5 3` ke saath `1 9 9 9 1`: `9` print hona chahiye. Ye block greedy pakadta hai.
- `4 2` ke saath `1 1 1 100000`: `2` print hona chahiye. Aakhri raat zabardasti nahi honi chahiye.
- `6 1` ke saath `3 1 4 1 5 9`: `23` print hona chahiye, jod.
- `k = 1` aur har kharcha `100000` wala bada test: `10000000000` print hona chahiye.

Phir upar wala brute force likho aur `n` 12 tak aur 1 se 10 tak ke kharchon wale kuch sau random tests par compare karo. Chhote kharche kai barabar totals banaate hain, jahan kram aur tie ke bugs chhupte hain.

### Asli duniya me ye kahan dikhta hai

"Har `k` me kam se kam ek" niyam planning me har jagah hain. Ek factory ko har `k` ghanton me kam se kam ek quality check chahiye. Ek bus route ko har `k` kilometre me kam se kam ek refuelling stop chahiye. Hospital ward ko har `k` shifts me kam se kam ek baar senior doctor chahiye. Paani ki pipe ko har `k` metre par pressure valve chahiye. Har chunaav ka kharcha hai, aur sabse sasta plan bilkul yahi DP hai. Jab `k` bada ho, deque ise "dheema par sahi" se "tez aur sahi" bana deta hai.

### Aam galtiyan

- `best[n]` print karna, jo aakhri raat par guard zabardasti rakhta hai.
- Pretend raat 0 bhoolna, jisse pehla guard raat `k` ke baad bhi allowed ho jaata hai.
- Front ko `<= i - k` se hataana, jo theek `k` ka gap mana kar deta hai.
- `best[i]` nikaalne se pehle `i` push karna.
- `int` totals use karna.
- `k` ke har block ki sabse sasti raat par guard rakhna.
- Har raat ke liye aakhri `k` raatein scan karna: sahi, par bahut dheema.

### Hamare tests ke edge cases

Ek raat, `k = 1` (har raat guard), `k = n` (ek guard), saare kharche barabar, do sasti raatein jo thodi zyada door hain, theek `k` door sasti raatein, bahut mehngi aakhri raat, beech ka ek guard jo sab cover karta hai, slow scan ke khilaaf `k = 50000` aur `k = 60000` wale bade tests, aur `int` ke khilaaf `10^10` ka total.

### Interview follow-ups

- "Chuni hui raatein bhi print karo." `best[i]` nikaalte waqt `from[i] = front` rakho, phir `n + 1` se 0 tak `from` peeche follow karo.
- "Kuch raaton par koi guard milta hi nahi." Aisi raat deque me kabhi push mat karo, aur uska `best` kabhi mat nikaalo. Agar kisi raat ko zaroorat ke waqt deque khaali mile, to koi roster niyam nahi maanta, to `-1` print karo.
- "Har `k` raaton me do guards chahiye." State ko aakhri do guards yaad rakhne honge, aur saada window minimum ab kaafi nahi. Discuss karne layak sawaal, das minute me code karne layak nahi.
- "Mahine me kharche badalte hain, aur har badlaav ke baad secretary phir poochhti hain." Har sawaal par dobara nikaalna `O(n)` hai. Tez updates ke liye DP par segment tree chahiye, jo baad ka topic hai.
- "Do guard wali raatein paas-paas nahi ho sakti: agency ko beech me ek raat ki chhutti chahiye." Tab pichhla guard raaton `i - k .. i - 2` me se kisi par hai. Window ab bhi sliding range hai, bas khiski hui: raat `i - 1` ko nikaalte hi nahi, balki step `i + 1` par deque me push karo.
- "Ulta maximise karo: har guard ek inaam laata hai jo negative ho sakta hai, aur hume zyada se zyada `k` ke gaps ke saath sabse zyada inaam chahiye." Tab ye window **maximum** hai, aur pretend kinaare wahi rehte hain.

**Reflection: har window ka niyam padosiyon ke beech gaps ka niyam ban gaya, dono kinaaron ke pretend guards ne special cases hata diye, aur DP ka "aakhri `k` ka best" ek sliding window minimum hai jiska jawab deque amortized O(1) me deta hai.**
