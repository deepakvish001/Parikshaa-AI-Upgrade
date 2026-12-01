## Samasya

**`n` jobs samay `a[i]` par aate hain, har ek ko `d[i]` minute chahiye aur uski priority `p[i]` hai. Ek server ek baar me ek job chalata hai, bina roke. Khaali hone par wo intezaar karte job me sabse badi priority wala, phir sabse pehle aaya, phir sabse chhote number wala shuru karta hai; agar koi intezaar nahi karta, to agle aagman tak khaali rehta hai. Chalne ka kram aur kul waiting time print karo.**

```text
Input                 Output
5                     1 3 2 5 4
0 3 2                 5
2 2 5
1 1 5
10 2 1
10 1 4
```

Job 1 0 se 3 tak chalta hai. Job 2 aur 3 ki priority same hai, par job 3 pehle aaya, to wo agla chalta hai. Job 2 ke baad server 10 tak khaali rehta hai, jab job 4 aur 5 saath aate hain, aur job 5 zyada urgent hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me scheduling ke sawaal apni zyadatar mushkil chhote shabdon me chhupate hain: "usi pal", "aa chuka", "roka nahi ja sakta", "khaali". Kuch bhi likhne se pehle poochho ki in har pal par kya hota hai, aur jawab niyamon ki tarah likh lo.

Chalo statement ko uske **key hisson** me todte hain:

- Samay `t` par job **ready** hai agar `a[i] ≤ t` aur wo abhi chala nahi.
- Server **non-preemptive** hai: chalta job hamesha poora hota hai, chahe zyada urgent job aa jaaye.
- Khaali hone par wo ready job **teen keys** se chunta hai: priority (badi pehle), aagman (jaldi pehle), number (chhota pehle).
- Agar koi job ready nahi, to wo **agle aagman tak khaali** hai.
- Job ka **wait** `start - a[i]` hai. Hum kram aur **waits ka jod** print karte hain.
- `n` `50000` tak, aagman `2 · 10^9` tak, chalne ka samay `1000` tak, priorities `100` tak.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
vector<int> runOrder(const vector<long long>& a, const vector<long long>& d, const vector<int>& p, long long& wait);
```

Abhi tareeka nahi pata, par ye pata hai ki kya andar jaata hai aur kya bahar aata hai.

### Input ke baare me sawaal

- Kya jobs aagman ke kram me diye hain? **Nahi.** Wo kisi bhi kram me aate hain, to job numbers aagman ke baare me kuch nahi batate.
- Kya kai jobs ek hi pal aa sakte hain? **Haan.**
- Kya koi job theek tab aa sakta hai jab doosra khatam ho? **Haan.** Tab wo turant ready hai.
- Kya do jobs priority aur aagman me barabar ho sakte hain? **Haan.** Tab chhota number jeetta hai.
- Kya pehla job samay 0 ke baad aa sakta hai? **Haan.** Tab tak server khaali hai.

### Output ke baare me sawaal

- Do lines? **Haan**: kram, phir kul wait.
- Kya kul wait 0 ho sakta hai? **Haan**, agar har job aate hi shuru ho.
- Kya ye 32 bits me fit hota hai? **Nahi.** Ek saath aaye `50000` jobs, har ek `1000` minute lamba, lagbhag `1.25 · 10^12` minute ka intezaar banate hain.

### Speed ke baare me sawaal

- Server kitni baar khaali hota hai? **`n` baar**, har job ke liye ek baar.
- Kya har baar saare jobs scan kar sakte hain? **Nahi.** Wo `n²`, `2.5 · 10^9` checks hain.
- Kya ghadi ek-ek minute aage badha sakte hain? **Nahi.** Khaali gaps `2 · 10^9` minute lambe ho sakte hain.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
jobs (a d p): 1:(0 3 2) 2:(2 2 5) 3:(1 1 5) 4:(10 2 1) 5:(10 1 4)  ->  1 3 2 5 4, wait 5
```

**Kyun ye example?** Ye pehla sample hai, aur isme har niyam hai: ek job chal raha hai jab urgent jobs aate hain, priority ka tie aagman se toota (job 3 job 2 se pehle, jabki 2 chhota number hai), ek khaali gap, aur gap ke baad saath aate do jobs.

```text
jobs: 1:(0 5 1) 2:(1 1 9) 3:(2 1 9)  ->  1 2 3, wait 8
```

**Kyun ye example?** Job 2 aur 3 job 1 se bahut zyada urgent hain, par wo job 1 shuru hone ke baad aate hain. Job 1 ko kuch nahi rok sakta, to wo intezaar karte hain. Waits: job 1 0 intezaar karta hai, job 2 1 se 5 tak yaani 4, job 3 2 se 6 tak yaani 4.

```text
jobs: 1:(10 1 1) 2:(10 1 9) 3:(0 1 1)  ->  3 2 1, wait 1
```

**Kyun ye example?** Job 3 ke baad server 10 tak khaali hai. 10 par **do** jobs aate hain. Jo program 10 par kudkar jo pehla job dikhe use utha leta hai, wo job 1 chalata hai, par job 2 zyada urgent hai aur usi pal wahan tha.

Kuch observations:

- Server ki zindagi events ki ek list hai: job shuru hota hai, job khatam hota hai. Events ke beech kuch dilchasp nahi hota, to hum ek event se agle par kood sakte hain.
- Har shuruaat par chunaav sirf ready jobs par nirbhar hai. Jo jobs aaye nahi wo abhi maujood hi nahi.
- Ready set do tarah badalta hai: samay ke saath jobs **judte** hain, aur chuna hua job **jaata** hai. Ye aisa set hai jisme hum items jodte rehte hain aur best nikaalte rehte hain: heap.
- Samay ke saath kaun se jobs judte hain ye jaanne ke liye hume jobs **aagman ke kram** me chahiye: ek baar sort karo.

### Brute force

Sabse seedha idea: ek ghadi `t` rakho. Har baar server khaali ho, har job dekho; jo `a[i] ≤ t` wale abhi chale nahi unme teen keys se best chuno. Agar koi ready nahi, to `t` ko na chale jobs me sabse chhote aagman par set karo.

```python
for _ in range(n):
    ready = [i for i in range(n) if not ran[i] and a[i] <= t]
    if not ready:
        t = min(a[i] for i in range(n) if not ran[i])
        ready = [i for i in range(n) if not ran[i] and a[i] <= t]
    i = min(ready, key=lambda x: (-p[x], a[x], x))
    ran[i] = True
    wait += t - a[i]
    t += d[i]
```

Pehle sample par: `t = 0` par sirf job 1 ready hai; wo chalta hai, `t = 3`. Ready: job 2 aur 3, keys `(-5, 2, 2)` aur `(-5, 1, 3)`: job 3 jeetta hai, wait 2, `t = 4`. Job 2, wait 2, `t = 6`. Kuch ready nahi: 10 par kudo. Ready: job 4 aur 5; job 5 jeetta hai, wait 0, `t = 11`. Job 4, wait 1. Kram `1 3 2 5 4`, wait 5. Sahi.

Key `(-p, a, number)` teen niyamon ko ek tuple bana deti hai: sabse chhota tuple best job hai. Minus ka nishaan "badi priority pehle" ko "chhoti key pehle" me badal deta hai.

Brute force sahi hai par `n` shuruaaton me se har ek ke liye saare `n` jobs scan karta hai: `n = 50000` par `2.5 · 10^9` checks. Saare jobs jaldi aane wala hamara anti test theek itna bura hai.

### Optimal

Do badlaav ise tez banate hain:

1. **Jobs ko aagman se sort karo** (ties number se). Ek pointer `ptr` is list par chalta hai; `ptr` se pehle ka har job jud chuka hai.
2. **Ready jobs ko min-heap me rakho** key `(-p, a, number)` se. Best chunna ek pop hai.

Loop, har job ke liye ek baar:

1. Agar heap khaali hai aur agla job `t` ke baad aata hai, to **kudo**: `t = a[next]`.
2. `a ≤ t` wale har job ko **andar lo**: push karo, `ptr` badhao.
3. Best job `i` **pop** karo. Wait me `t - a[i]` jodo. `t = t + d[i]` karo. Kram me `i` likho.

```python
def run_order(a, d, p):
    n = len(a)
    order = sorted(range(n), key=lambda x: (a[x], x))
    heap = []
    t = 0
    ptr = 0
    wait = 0
    done = []
    while len(done) < n:
        if not heap and a[order[ptr]] > t:
            t = a[order[ptr]]
        while ptr < n and a[order[ptr]] <= t:
            j = order[ptr]
            heapq.heappush(heap, (-p[j], a[j], j))
            ptr += 1
        negp, arr, i = heapq.heappop(heap)
        wait += t - a[i]
        t += d[i]
        done.append(i + 1)
    return done, wait
```

Step 1 aur 2 ka kram maayne rakhta hai. Hum pehle koodte hain, aur sirf tab naye `t` tak aaye **sabko** andar lete hain. Is tarah khaali gap ke baad saath aaye jobs chunaav se pehle sab heap me hote hain.

Step 3 par heap kabhi khaali kyun nahi ho sakta? Agar step 1 par khaali tha, to hum agle aagman par kude, to kam se kam wo job step 2 me judta hai. Agar khaali nahi tha, to ab bhi nahi.

Chalo pehle sample par haath se chalate hain, index 0 se. Aagman se sorted, jobs (0 se indices) `0, 2, 1, 3, 4` hain, aagman `0, 1, 2, 10, 10` ke saath:

```text
t before  jump?     joins               heap after joins (key: -p, a, idx)      run   wait   t after
0         no        idx 0               (-2,0,0)                                 1     0      3
3         no        idx 2, idx 1        (-5,1,2) (-5,2,1)                        3     2      4
4         no        -                   (-5,2,1)                                 2     2      6
6         yes: 10   idx 3, idx 4        (-4,10,4) (-1,10,3)                      5     0      11
11        no        -                   (-1,10,3)                                4     1      13
```

Kram `1 3 2 5 4` hai aur kul wait `0 + 2 + 2 + 0 + 1 = 5`. Row 2 tie dikhati hai: dono keys `-5` se shuru hoti hain, aur doosri key, aagman `1` banaam `2`, job 3 ko pehle rakhti hai. Row 4 kood dikhati hai: `t = 6` par heap khaali tha, to `t` 10 bana, aur 10 par aaye dono jobs pop se pehle jud gaye.

Ab doosra sample: jobs `1:(1000000000 5 1)`, `2:(1000000000 5 9)`, `3:(999999999 1 1)`. `t = 0` par heap khaali hai aur pehla aagman 999999999 hai: kudo. Job 3 judta hai aur chalta hai, wait 0, `t = 1000000000`. Job 1 aur 2 judte hain; job 2 ki priority 9 hai aur wo chalta hai, wait 0, `t = 1000000005`. Job 1 chalta hai, wait 5. Kram `3 2 1`, wait 5.

### Har tie niyam ke saath ek haath ka run

Samples aagman wala niyam use karte hain par aakhri niyam, "chhota number pehle", kabhi nahi. Chalo ek case chalate hain jahan teeno keys chahiye: `1:(0 4 1)`, `2:(1 1 3)`, `3:(2 1 3)`, `4:(1 1 3)`, `5:(1 1 5)`.

```text
t before  joins (by arrival, then idx)   heap keys after joins                     run   wait   t after
0         idx 0                          (-1,0,0)                                  1     0      4
4         idx 1, idx 3, idx 4, idx 2     (-5,1,4) (-3,1,1) (-3,1,3) (-3,2,2)       5     3      5
5         -                              (-3,1,1) (-3,1,3) (-3,2,2)                2     4      6
6         -                              (-3,1,3) (-3,2,2)                         4     5      7
7         -                              (-3,2,2)                                  3     5      8
```

Job 5 sirf priority se jeetta hai. Job 2, 4 aur 3 sabki priority 3 hai. Job 2 aur 4 1 par aaye aur job 3 2 par, to job 3 aakhri hai. Job 2 aur 4 me number ke alawa sab barabar hai, to job 2 pehle jaata hai. Kram `1 5 2 4 3` hai, aur kul wait `0 + 3 + 4 + 5 + 5 = 17`. Agar tumhari key teen me se koi ek hissa chhod de, to in lines me se ek badal jaati hai.

> **Note:** Ye "ghadi plus heap" loop lesson ka event-loop simulation hai. Ghadi kabhi chhote steps me nahi chalti: wo ya to job ke ant par (`t += d`) jaati hai ya agle aagman par (`t = a[next]`). Sirf yahi pal hain jab kuch badal sakta hai.

### Galat raaste

Pehla galat raasta idle loop `t += 1` hai. Jab koi intezaar nahi kar raha, code ghadi ek minute badhata hai aur phir jaanchta hai. Ye sahi hai, aur chhote tests par theek, par akele doosre sample me `999999999` minute ka khaali gap hai. **Seekh: simulation me seedhe agle event par kudo; khaali samay me kabhi mat chalo.**

Doosra galat raasta priority ke ties ko sirf job number se todna hai. Job numbers aagman ke kram me nahi, to pehle sample par ye job 2 ko job 3 se pehle chalata hai, `1 2 3 5 4` deta hai. **Seekh: jab statement kai tie niyam de, to har ek ko key me daalo, diye gaye kram me.**

Teesra galat raasta agle aagman par kood kar **sirf wahi job** andar lena hai, phir pop. `1:(10 1 1) 2:(10 1 9) 3:(0 1 1)` par job 3 ke baad code 10 par koodta hai, job 1 (sorted kram me pehla) andar leta hai aur use chalata hai, jabki job 2, zyada urgent, usi pal aaya tha. **Seekh: kood ke baad naye samay tak aaye sabko andar lo, phir chuno.**

Chautha galat raasta `int` kul wait hai. Hamare dense tests me `50000` jobs pehle `2000` minute me aate hain aur har ek lagbhag `750` minute chalta hai; kul wait `10^12` ke kareeb hai. **Seekh: kai waits ke jod ko 64 bits chahiye, chahe har wait 32 me fit ho.**

Paanchva galat raasta khud brute force hai, `O(n²)`, jiska unhi dense tests par time khatam ho jaata hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya jobs aagman se sorted hain, ties number se? Haan.
- Kya heap key `(-p, a, number)` hai, sabse chhota pehle? Haan, ya ek comparator jo yahi kare.
- Kya hum sirf tab koodte hain jab heap khaali ho **aur** agla aagman `t` ke baad ho? Haan.
- Kood ke baad kya hum `a ≤ t` wale har job ko andar lete hain, `while` se, `if` se nahi? Haan.
- Kya wait `t` badalne se pehle juda? Haan: job `t` par shuru hota hai.
- Kya kul wait 64-bit hai? Haan.

Languages par kuch notes:

- **C++**: `(-p, a, i)` ke saath `priority_queue<tuple<int, long long, int>, vector<...>, greater<...>>`. Tuples baayen se daayen compare hote hain, to teen niyamon ko comparator nahi chahiye.
- **Java**: job indices ka `PriorityQueue<Integer>` ek comparator ke saath jo `p` ulta compare kare, phir `a`, phir index, har ek `Integer.compare` ya `Long.compare` se. Kabhi `p[y] - p[x]` nahi; yahan overflow nahi hota, par yahi aadat doosri problems todti hai.
- **Python**: `heapq` me tuple `(-p[j], a[j], j)` sab kar deta hai.
- **C**: indices ka heap ek `first(i, j)` function ke saath jisme teen niyam hain, aur aagman kram ke liye `qsort`.
- **JavaScript**: `first` function ke saath wahi array heap. Saare samay `2^53` se bahut neeche rehte hain.

[[code-tabs]]

Har version ke loop me wahi teen hisse hain: khaali ho to kudo, aaye hue sabko andar lo, best chalao.

## Jaancho aur seekho

Chalo code ko pehle sample par step by step dekhte hain: ghadi unke aagman paar karti hai to jobs waiting room me judte hain, best chalta hai, aur ghadi khaali gap ke upar se koodti hai.

[[visual:server-queue-dry-run]]

### Time complexity kya hai?

Jobs sort karna `O(n log n)` hai. Har job ek baar push aur ek baar pop hota hai, har ek `O(log n)`. Kood aur pointer kul milakar zyada se zyada `n` baar chalte hain. To Time complexity **O(n log n)** hai.

| method | time | dense anti test, `n = 50000` |
|---|---|---|
| scan all jobs at each start | `O(n²)` | `2.5 · 10^9` checks: TLE |
| heap, but `t += 1` while idle | `O(n log n + T)` | up to `2 · 10^9` idle steps: TLE |
| heap with jumps | `O(n log n)` | about `50000 · 16 · 2 = 1.6 · 10^6` heap steps |

Yahan `T` sabse bada aagman samay hai. Jo hal busy tests par tez hai wo shaant tests par phir bhi fail ho sakta hai, aur idle-step bug yahi karta hai.

### Space complexity kya hai?

Sorted kram, heap aur jawab har ek zyada se zyada `n` items rakhte hain: **O(n)**.

### Simulation sahi kyun hai

Loop ek vaada nibhaata hai: **har round ke upar, heap me theek wo jobs hain jo `t` tak aa chuke hain aur chale nahi**. Shuru me `t = 0` aur heap khaali, aur pehla round 0 wale jobs andar leta hai. Round me kood sirf tab hoti hai jab heap khaali ho, to koi ready job nahi chhootta; `while` phir `a ≤ t` wale har job ko andar leta hai, jo naye `t` ke liye vaada nibhaata hai. Pop chalne wale job ko hataata hai. `t` ko `t + d` par le jaana sahi hai kyunki job roka nahi ja sakta; uske dauraan aane wala har job agle round ki shuruaat me, agle chunaav se pehle, andar aata hai. To har chunaav theek sahi jobs me se, theek sahi key ke saath hota hai.

### Kul wait ka ek jaldi check

Apne output ki doosri line haath se jaanchne ka ek sasta tareeka. Har wait `start - a[i]` hai, to kul wait **start samayon ka jod minus aagman samayon ka jod** hai. Pehle sample me jobs `0, 3, 4, 10, 11` par shuru hote hain (chalne ke kram me) aur `0, 1, 2, 10, 10` par aate hain. Starts ka jod 28 hai, aagman ka 23, aur `28 - 23 = 5`, expected total. Agar tumhara total galat hai, to start samay print karo aur haath ke run se milao; bug lagbhag hamesha ek galat start hota hai, aur jahan galat hota hai wahi dikhata hai ki tumhara code kaunsa niyam todta hai.

### Code ko ek baar aur padho

Loop ko teen vaakyon me padho. "Agar yahan koi nahi, to agle aadmi ke andar aane ka intezaar karo." "Darwaaze par khade sabko andar lo." "Sabse urgent ko serve karo, aur ghadi uske samay se aage badhti hai." Pehla vaakya kood hai, doosra sorted aagman par pointer, aur teesra heap. Contests me lagbhag har event simulation ka yahi shape hai: aane wale events ki sorted list, abhi ready cheezon ka heap, aur ek ghadi jo koodti hai.

### Asli duniya me ye kahan dikhta hai

Asli operating systems theek aisa loop chalate hain, aur niyamon ke saath. College office ka print server priority ke saath print jobs leta hai (student ke notes se pehle principal ka notice) aur page ko beech me nahi rok sakta. Hospital ka X-ray room intezaar karne walon me sabse gambheer case leta hai, aur table par lete mareez ko naya aane par bheja nahi jaata. Software company ka build server sabse urgent build pehle chalata hai aur kabhi build beech me nahi maarta. In sab me is problem ke sawaal wapas aate hain: do requests tie karein to kya, koi intezaar na kare to kya, aur niyam kul kitna intezaar karwata hai? Heap "agla kaun?" ka jawab `O(log n)` me deta hai, aur ghadi koodti hai taaki shaant ghante kuch kharch na karein.

### Dilchasp observations

- Priority ka niyam urgency ke baare me hai, sabse kam kul wait ke baare me nahi. Ek lamba urgent job kai chhote jobs ko intezaar karwa sakta hai. Agar lakshya sabse kam kul wait hota, to lesson ka shortest-job-first niyam sahi hota.
- Agar saari priorities barabar hain, to kram bas "pehle aao, pehle pao" hai, ties number se.
- Agar saare jobs samay 0 par aate hain, to koi khaali samay nahi aur kram bas key se sorted jobs hai.
- Server khaali ho tab koi job intezaar nahi karta: khaali samay sirf tab hota hai jab heap khaali ho.
- Job numbers sirf poore ties me maayne rakhte hain. Same priority aur aagman wale do jobs sirf apne numbers se alag pehchaane jaate hain.
- Server apna aakhri job hamesha `max(a) + sum(d)` tak khatam kar leta hai: aakhri aagman ke baad wo phir kabhi khaali nahi hota.

### Apna code kaise jaancho

Submit karne se pehle ye chhote cases haath se try karo:

- Pehla sample: `1 3 2 5 4` aur `5` print hona chahiye. Number se ties `1 2 3 5 4` print karta hai.
- `1:(10 1 1) 2:(10 1 9) 3:(0 1 1)`: `3 2 1` aur `1` print hona chahiye. Kood ke baad ek job andar lena `3 1 2` print karta hai.
- `1:(0 5 1) 2:(1 1 9) 3:(2 1 9)`: `1 2 3` aur `8` print hona chahiye.
- `1:(0 1000 1) 2:(1000 1 100)`: `1 2` aur `0` print hona chahiye. Job 2 theek tab aata hai jab server khaali hota hai.
- Chaar ek jaise jobs `(3 2 5)`: `1 2 3 4` aur `12` print hona chahiye.

Phir 0 se 12 tak aagman, 1 se 4 tak chalne ka samay aur 1 se 4 tak priorities wale kuch sau random tests par brute force se milao. Chhote numbers se kai jobs saath aate hain aur kai priorities barabar hoti hain, jo teeno tie niyam jaanchta hai.

### Hamare anti tests kaise bane hain

Ek anti test `50000` jobs pehle `2000` minute me bhar deta hai: sab-scan hal `2.5 · 10^9` jobs jaanchta hai aur kul wait `2^31` paar karta hai. Doosra `40000` jobs `2 · 10^9` minute par failaata hai, to server zyadatar khaali hai, aur ek-ek minute chalti ghadi kabhi khatam nahi hoti. Teesra 1 se 3 tak priorities aur 0 se 50 tak aagman leta hai, to ties har jagah hain aur har tie niyam use hota hai. Aakhri jobs ko jhundon me bhejta hai jo lambe khaali gaps ke baad ek hi pal aate hain, jo "kood ke baad ek job andar lo" bug pakadta hai.

### Aam galtiyaan

Inme se zyadatar heap ki galtiyaan hain hi nahi. Ye samay ki galtiyaan hain: ghadi kab chalti hai, kitni, aur har pal kaun andar aata hai. Loop ke teen niyam pehle comments ki tarah likho, phir unke neeche code.

- Khaali hone par ghadi 1 se badhana.
- Agle aagman par `if` se koodna jo sirf ek job andar le.
- Aagman key bhoolna, ya keys galat kram me rakhna.
- Priority ka max-heap jo aagman key ulatna bhool jaaye: "badi priority pehle" par saath me "**jaldi** aagman pehle".
- Job ko sirf `a < t` par andar lena `a ≤ t` ki jagah, to jo job server khaali hone ke pal aata hai wo chhoot jaata hai.
- `t` badalne ke baad wait jodna, jo job ke apne chalne ke samay ko intezaar gin leta hai.
- `int` kul wait.

### Hamare tests kaun se edge cases jaanchte hain

Samay 0 par ek job aur `2 · 10^9` par ek; ek pal par do jobs; ek urgent job jise chalte job ka intezaar karna pade; chaar ek jaise jobs; khaali gap ke baad saath aate do jobs; barabar priorities jahan aagman aur number alag baat kahein; theek server khaali hone par aata job; har jode ke beech khaali samay; ek saath qatar me `50000` jobs jinka kul wait `10^12` ke paas; aur lambe khaali gaps.

### Interview follow-ups

- "Server zyada urgent job aane par chalta job **rok** sakta hai." Ab events me run ke dauraan aagman bhi hain. Har job ka bacha samay rakho; har aagman par chalte job ko heap ke top se compare karo, aur agar wo haare to use wapas push karo.
- "`m` ek jaise servers hain." Servers ka ek doosra heap rakho, kab khaali honge us samay se. Agla event "ek server khaali hota hai" aur "ek job aata hai" me se sabse jaldi wala hai.
- "Har job ka start samay print karo." Pop ke pal `t` record karo.
- "Intezaar karte job ki priority badhti hai (ageing), taaki koi job hamesha intezaar na kare." Key ab samay ke saath badalti hai. Ek aasan tareeka: priority = `p + (t - a) / K`, aur kyunki har intezaar karta job ek hi dar se budha hota hai, `p - a / K` compare karna kisi bhi `t` par wahi kram deta hai, to key phir fixed hai.
- "Iski jagah kul waiting time sabse kam karo." Tab niyam shortest-job-first hona chahiye, aur priorities nazarandaaz; ye lesson ki print shop hai.

**Seekh: event simulation aane wali cheezon ki sorted list hai, abhi ready cheezon ka heap hai, aur ek ghadi jo event se event koodti hai. Har tie niyam heap ki key me daalo, aur chunne se pehle aaye hue sabko andar lo.**
