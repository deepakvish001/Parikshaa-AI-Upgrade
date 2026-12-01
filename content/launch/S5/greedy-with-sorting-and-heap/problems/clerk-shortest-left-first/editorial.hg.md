## Samasya

**Request `i` minute `r[i]` par aati hai aur use `p[i]` minute typing chahiye. Clerk ek samay me ek request type karta hai par kisi bhi pal pause karke badal sakta hai. Finish minutes ka sabse chhota possible jod print karo.**

```text
Input      Output
1          34
4
0 7
2 3
3 1
10 2
```

Sabse accha plan chaaron requests ko minute 4, 6, 11 aur 13 par finish karta hai, aur `4 + 6 + 11 + 13 = 34`. Pehle aane wali lambi request (7 minute) do baar pause hoti hai: ek baar 3 minute wali request ke liye aur ek baar minute 10 par aane wali 2 minute wali request ke liye.

## Samasya samjho

Turant code par mat koodo. Is samasya ka dil statement ka ek shabd hai: **pause**. Iske bina clerk ko ek request pakad kar poori karni padti. Iske saath har minute ek naya faisla hai. Agar samajh lo ki ye aazaadi hume kya deti hai, to hal ek chhota loop hai.

> **Note:** Interview me jab scheduling samasya kahe "jobs beech me roke ja sakte hain" (ya "preempt"), to turant poochho ki badalne ki koi keemat hai kya. Yahan koi keemat nahi, aur yahi ek saaf greedy ko mumkin banata hai. Badalne ki keemat ho to samasya poori badal jaati hai.

Chalo statement ko uske **key hisson** me todte hain:

- Request `i` minute `r[i]` par **aati** hai. Usse pehle type nahi ho sakti.
- Use **kul** `p[i]` minute typing chahiye, shayad kai tukdon me.
- Ek samay me ek request. **Pause aur badalna muft hai.**
- Request ka **finish minute** wo hai jab uska aakhri tukda khatam hota hai.
- Hum saari requests ke finish minutes ka **jod** sabse chhota karte hain.
- Jod `2^31` paar kar sakta hai: **64-bit**.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def smallest_total(arrive, need):
    # arrive[i]: the minute request i arrives
    # need[i]: the minutes of typing it needs
    # return: the smallest sum of finishing minutes over all plans
    ...
```

Body abhi nahi pata. Par ye pata hai ki ye ek din leta hai aur ek number lautata hai.

### Input ke baare me sawaal

- Kya request minute 0 par aa sakti hai? **Haan.** Office minute 0 par khulta hai.
- Kya kai requests ek hi minute par aa sakti hain? **Haan.**
- Kya aise gap ho sakte hain jab koi intezaar na kar raha ho? **Haan.** Tab clerk khaali baithta hai.
- Numbers kitne bade hain? Aana **`10^9`** tak, typing **`10^6`** minute tak, aur ek file me **`4·10^4`** requests tak.

### Plan ke baare me sawaal

- Kya clerk ko shuru ki hui request poori karni padti hai? **Nahi.** Yahi to poori baat hai.
- Jab koi intezaar kar raha ho, kya khaali baithna kabhi kaam aata hai? **Nahi.** Khaali baithna sirf baad ke har tukde ko aur baad me dhakelta hai.
- Kya hum plan print karte hain? **Nahi.** Sirf sabse chhota jod.

### Jawab ke size ke baare me sawaal

- Jod kitna bada ho sakta hai? Lagbhag `4·10^4` requests, har ek lagbhag `10^9 + 4·10^4 · 10^6` tak finish, to jod `2·10^15` se neeche rehta hai. Ise **64-bit** integer chahiye, par ye aaraam se fit hota hai, aur `2^53` se bhi neeche rehta hai, to JavaScript ka `Number` exact hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
requests (arrive, need): (0, 10), (1, 1)
no pause:   first done at 10, second done at 11   ->  21
with pause: first runs 0..1, second runs 1..2 (done at 2), first done at 11   ->  13
```

**Kyun ye example?** Ye dikhata hai ki pause kyun faayde ka hai. Chhoti request lambi wali ke shuru hone ke ek minute baad aati hai. Chhoti ko 9 minute aur rokna jod me 9 jodta hai. Lambi ko pause karna use sirf 1 minute ka nuksaan deta hai.

```text
requests: (0, 5), (3, 4)
at minute 3: the first has 2 minutes LEFT, the new one needs 4
finish the first (done at 5), then the second (done at 9)   ->  14
switch to the new one (done at 7), then the first (done at 9)  ->  16
```

**Kyun ye example?** Ye dikhata hai ki kya compare karna hai. Nayi request (4 minute) purani ke **kul** kaam (5 minute) se chhoti hai, par purani ke **bache** kaam (2 minute) se lambi. Jo kaam ho chuka, wo ab ginti me nahi. Sirf bacha kaam faisla karta hai.

```text
requests: (0, 3), (0, 1), (0, 2)
shortest first: done at 1, 3, 6   ->  10
```

**Kyun ye example?** Jab sab saath aate hain, to jawab purana "shortest job first" hai. Hamara niyam usi tak simatna chahiye.

Haath se chalane ke liye hum pehla sample lenge: isme aane se hue do pause hain, ek request jo bina pause finish hoti hai, aur ek request jo do baar pause hokar aage badhti hai.

Kuch observations:

- Kisi bhi pal, jo bhi request hum 1 minute pehle finish karte hain, **jod** 1 kam hota hai. To hum bahut saari requests jaldi finish karna chahte hain, aur jo request lagbhag poori hai use finish karna sabse sasta hai.
- Do **events** (aana ya finish) ke beech kuch naya nahi hota. Intezaar karti requests ka set fixed hai. To faisle sirf events par maayne rakhte hain.
- Zyada se zyada `2n` events hain: `n` aana aur `n` finish.

Ek jaldi ki **lower bound** jawab haath se jaanchne me madad karti hai. Koi request `r[i] + p[i]` se pehle finish nahi ho sakti, chahe aate hi clerk mil jaaye. To jawab kam se kam `r[i] + p[i]` ka jod hai. Pehle sample me ye `7 + 5 + 4 + 12 = 28` hai, aur jawab 34 isse thoda upar hai, kyunki requests overlap karti hain aur kuch ko rukna padta hai. Agar tumhara jawab kabhi is bound se neeche aaye, to kuch galat hai; agar barabar aaye, to kisi ne intezaar nahi kiya.

**Same minute** par aane wali requests ka kya? Loop faisle se pehle un sabko push karta hai, kyunki wo `arrive <= time` wali har request push karta hai. To aane me tie burst wale example jaisa sambhalta hai: sabse chhoti pehle. Bache kaam me tie kisi bhi taraf ja sakta hai, aur jod ko farak nahi padta.

### Brute force

Sabse simple sahi idea hai har plan try karna. Plan har event par ye chunaav hai ki agle event tak kaunsi intezaar karti request type ho. Events ke beech kuch nahi badalta, to ye har samajhdaar plan ko cover karta hai.

```python
def best(time, left):
    if all(x == 0 for x in left):
        return 0
    ...
    for j in waiting:
        run = min(left[j], nxt - time)
        # type j for run minutes, add its finishing minute if it is done
        cost = ... + best(time + run, new_left)
        res = min(res, cost)
    return res
```

Hamara `brute.py` yahi karta hai, dekhe hue states yaad rakh kar. 6 requests ke saath ye tez hai; 20 ke saath bahut der lagti hai, kyunki finish hone ke kramon ki ginti `n!` jaisi badhti hai.

Chalo dekhte hain brute force `(0, 5)`, `(3, 4)` par kaise sochta hai. Minute 0 par sirf pehli request intezaar me hai, to ek hi chunaav hai: use agle event, minute 3, tak type karo. Minute 3 par dono intezaar me hain, pehli 2 bache ke saath aur doosri 4 ke saath. Brute force dono try karta hai. Branch A pehli ko 2 minute type karti hai (5 par done), phir doosri (9 par done): `5 + 9 = 14`. Branch B doosri ko 4 minute type karti hai (7 par done), phir pehli (9 par done): `7 + 9 = 16`. Wo 14 rakhta hai. `n` requests ke saath tree me `n!` tak leaves hain, finish ke har kram ka ek, isiliye hum ise sirf chhote tests par tez code jaanchne ke liye chalate hain.

Doosra slow idea hai sahi niyam ko **ek minute ek baar** simulate karna: har minute, sabse kam bache kaam wali request ko ek minute do. Jawab sahi aate hain, par sirf kaam hi `4·10^4 · 10^6 = 4·10^10` minute ho jaata hai, aur aana minute `10^9` jitna der se shuru hota hai. Ye C++ me bhi das-bees second hai.

### Optimal

Niyam ek line me: **hamesha us intezaar karti request ko type karo jiska kaam sabse kam bacha hai.** Operating-system ki kitaabein ise "shortest remaining time first" kehti hain.

Ye surakshit kyun hai? Ye raha ek **exchange argument** jo tukda-tukda kaam karta hai. Koi bhi plan `P` lo, aur wo pehla pal `T` jab `P` kisi request `y` ko type karta hai jabki intezaar karti request `x` ka **kaam kam bacha** hai (`left[x] < left[y]`). `T` se aage, `x` aur `y` milkar minutes ka koi set `S` use karte hain: theek `left[x] + left[y]` minute, shayad bikhre hue, shayad doosri requests ke saath mile hue.

Ab sirf un minutes ko **dobara baanto**. `S` ke pehle `left[x]` minute `x` ko do, aur `S` ka baaki `y` ko. Har doosri request apne minute rakhti hai, to uska finish minute nahi badalta. `x` aur `y` dono `T` par pehle se intezaar me hain, aur `S` ka har minute `T` ya uske baad hai, to naya plan valid hai. `x` aur `y` ka kya hota hai?

- Naye plan me `y` `S` ke **aakhri** minute par finish hota hai. Purane plan me bhi `x` aur `y` me se ek `S` ke aakhri minute par finish hua tha. To baad wala finish wahi hai.
- Naye plan me `x` `S` ke `left[x]`-ve minute par finish hota hai. Purane plan me dono me se jo pehle finish hua, use `S` ke kam se kam `left[x]` minute chahiye the (`x` ko `left[x]` chahiye, aur `y` ko `left[y] > left[x]`). To pehla finish sirf aur pehle aa sakta hai.

Do finish minutes ka jod nahi badhta, aur kuch aur nahi badalta. Har us pal par ye dohraao jahan `P` niyam todta hai, aur `P` bina kabhi bura hue greedy plan ban jaata hai. To greedy plan ek best plan hai.

Ye raha dobara baantna ek chhoti picture par. Minute `T = 3` se, request `x` ke 2 minute bache hain aur `y` ke 4. Purana plan `P` pehle `y` type karta hai; ek aur request `z` ko bhi minute 5 milta hai.

```text
minute:      3  4  5  6  7  8  9
plan P:      y  y  z  y  y  x  x      x done at 10, y done at 8
minutes S:   *  *     *  *  *  *      the six minutes used by x and y
new plan:    x  x  z  y  y  y  y      x done at 5,  y done at 10
```

`z` minute 5 rakhta hai, to uske liye kuch nahi badalta. Chhe star wale minutes dobara baante jaate hain: pehle do `x` ko, aakhri chaar `y` ko. Purane finish minutes 10 aur 8 the (jod 18); naye 5 aur 10 hain (jod 15). Baad wala finish aakhri star wale minute par hi raha, aur pehla finish 8 se neeche 5 par aa gaya.

> **Note:** Ye proof **minutes** badalta hai, poore jobs nahi. Pause yahi allow karta hai. Jab pause allowed nahi, to job ko tukdon me nahi kaat sakte, proof toot jaata hai, aur asal me koi simple greedy kaam karta nahi dikhta: bina pause wali samasya mushkil samasyaon me se ek hai.

Ab niyam "har pal" ki baat karta hai, par hum har minute nahi dekh sakte. "Sabse kam bacha kaam kiska hai?" ka jawab kab badal sakta hai?

- Jab abhi wali request **finish** hoti hai: wo jaati hai, aur agli sabse chhoti aati hai.
- Jab nayi request **aati** hai: uska kaam abhi wali ke bache kaam se kam ho sakta hai.
- Beech me abhi wali request ka bacha kaam sirf **kam** hota hai, to wo sabse chhoti rehti hai.

To hume sirf aane aur finish par rukna hai. Ye hai **ek key se sort, doosri se heap**: requests ko aane ke minute se sort karo, aur intezaar karti requests ke liye **bache kaam ka min-heap** rakho. Loop:

```python
while i < n or left:
    if not left and time < arrive[order[i]]:
        time = arrive[order[i]]
    while i < n and arrive[order[i]] <= time:
        heapq.heappush(left, need[order[i]])
        i += 1
    rem = heapq.heappop(left)
    nxt = arrive[order[i]] if i < n else None
    if nxt is None or time + rem <= nxt:
        time += rem
        total += time
    else:
        rem -= nxt - time
        time = nxt
        heapq.heappush(left, rem)
```

Sabse kam bache kaam wali request lo. Agar wo agle aane se pehle finish ho sakti hai, to finish karo aur uska finish minute jodo. Warna use agle aane tak type karo, kam bache kaam ke saath wapas rakho (ek **pause**), aur loop ke agle chakkar ko naye aane wale ke heap me hote hue phir se tay karne do. Agar naya aane wala bache kaam se lamba hai, to pause hui request seedhe top par wapas aati hai, aur "pause" ki koi keemat nahi.

Jaise, `(0, 5)` aur `(1, 7)` ke saath: minute 0 par loop pehli request ko minute 1 tak type karta hai aur 4 bache ke saath wapas push karta hai. Minute 1 par heap me 4 aur 7 hain, to wahi request phir top par hai aur 5 par finish hoti hai; naya aane wala 12 par finish hota hai. Wo "pause" sirf naye aane wale ko dekhne ka ek thehraav tha. Ek extra tulna se ise bacha sakte the, par simple loop pehle se `O(n log n)` hai, aur kam special cases ka matlab kam bugs.

Kitne chakkar? Har chakkar ya ek request finish karta hai (zyada se zyada `n` baar) ya kisi aane par rukta hai (har aana loop ko zyada se zyada ek baar rokta hai, kyunki rukne ke baad wo aana push ho jaata hai). To zyada se zyada `2n` chakkar, har ek me `O(log n)` heap ka kaam.

Chalo pehle sample par haath se chalate hain. Aane se sort: `(0, 7)`, `(2, 3)`, `(3, 1)`, `(10, 2)`.

```text
time  heap (left)  take  next arrival  what happens                    total
0     7            7     2             7 > 2 minutes: type 2, pause    0
2     3 5          3     3             3 > 1 minute: type 1, pause     0
3     1 2 5        1     10            done at 4                       4
4     2 5          2     10            done at 6                       10
6     5            5     10            5 > 4 minutes: type 4, pause    10
10    1 2          1     -             done at 11                      21
11    2            2     -             done at 13                      34
```

Jod 34 hai. Request `(0, 7)` ko dekho. Ye minute 2 par 5 bache ke saath pause hoti hai, chhoti wali finish hone tak rukti hai, minute 6 se 10 tak chalti hai, 1 bache ke saath phir pause hoti hai, aur phir naye aane wale `(10, 2)` se **pehle** 11 par finish hoti hai, kyunki 1 minute bacha 2 minute chahiye se behtar hai.

Ab doosra sample. Din 1, `(0, 10)` aur `(1, 1)`:

```text
time  heap (left)  take  next arrival  what happens                    total
0     10           10    1             type 1, pause with 9 left       0
1     1 9          1     -             done at 2                       2
2     9            9     -             done at 11                      13
```

Din 2, `(0, 5)` aur `(3, 4)`:

```text
time  heap (left)  take  next arrival  what happens                    total
0     5            5     3             type 3, pause with 2 left       0
3     2 4          2     -             done at 5                       5
5     4            4     -             done at 9                       14
```

Din 2 par minute 3 ka "pause" aakhir me kuch nahi badalta: pause hui request ke sirf 2 minute bache hain, wo seedhe top par wapas aati hai, aur finish hoti hai. Code ko iske liye koi special case nahi chahiye.

Din 3 me `10^6` minute ki teen requests hain, sab minute `10^9` par aati hain. Wo `1001000000`, `1002000000` aur `1003000000` par finish hoti hain, aur jod `3006000000` hai, jo `2147483647` se zyada hai. 32-bit total yahan ghoom jaata.

Ek **galat mod** dekhne laayak hai: "shortest pehle, par ek baar shuru kiya to poora karo". Ye sabse jaana-pehchana niyam hai, aur jab sab saath aate hain tab sahi hai. Bikhre aane ke saath ye `(0, 10)`, `(1, 1)` par fail hota hai: clerk minute 0 par lambi request shuru karta hai kyunki wahi akeli hai, aur chhoti 10 tak rukti hai. 13 ki jagah jod 21. **Seekh: jab badalna muft hai, to ek event par liya faisla vaada nahi hai; har aane par phir se tay karo.**

Doosra galat mod: "pause aur badlo, par har request ki **kul** typing compare karo". Ye `(0, 5)` ko hamesha 5 minute ki request maanta hai, to jab `(3, 4)` aati hai to badal deta hai, 7 aur 9 par finish karke 14 ki jagah 16 ka jod. **Seekh: jo kaam ho gaya wo gaya. Bacha kaam compare karo, aur har pause par use update karo.**

Teesra, chhota: jod ko 32-bit `int` me rakhna. Doosre sample ka din 3 hi `2147483647` paar kar jaata hai.

Proof ke alawa bharosa kaise badhaya? Humne brute force aur tez code ko hazaaron random dinon par saath-saath chalaya, 7 requests tak, aana 30 tak aur typing 20 minute tak, aur ek aur bhi simple checker ke khilaaf jo har ek minute try karta hai. Teeno har din milte hain. Upar ke dono galat niyam kuch darjan dinon me hi brute force se alag ho jaate hain, aur waise hi unke chhote counter-examples mile. Ye aadat, "pehle brute force, phir milao", is chapter ki kisi bhi ek trick se zyada keemti hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya heap **bache kaam** ka **min-heap** hai, kul kaam ka nahi? Haan.
- Pause ke baad kya hum **ghata hua** kaam wapas push karte hain? Haan.
- Jab request agle aane par **theek** khatam hoti hai (`time + rem <= nxt`), kya hum use finish karte hain? Haan. Dono chunaav same jod dete hain, par finish karna bekaar pause bachata hai.
- Kya hum `time` ko agle aane par sirf tab jump karate hain jab koi intezaar me na ho? Haan.
- Kya `time` aur `total` 64-bit (`long long` / `long`) hain? Haan.

[[code-tabs]]

C version apna min-heap khud likhta hai, kyunki C me priority queue nahi hai, aur JavaScript version ek chhoti heap class use karta hai. JavaScript me jod `2^53` se neeche rehta hai, to simple `Number` exact hai.

Kuch details languages me alag hain. C++ me `priority_queue` default me max-heap hai, to min-heap banane ke liye hum `greater<long long>` dete hain. Java me `PriorityQueue<Long>` pehle se min-heap hai, aur `poll()` sabse chhota lautata hai. Python me `heapq` ek simple list par chalta hai aur min-heap hai. Har language me requests ek baar aane se sort hoti hain, aur ek index `i` agli na aayi request ko mark karta hai. Input tez padhna bhi maayne rakhta hai: ek file me `4·10^4` requests ho sakti hain, aur Java me `Scanner` ya Python me har line par `input()` time limit ka bada hissa kha jaayega.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har frame ya to pause hai (top wali request agle aane tak type hoti hai aur kam bache kaam ke saath wapas jaati hai) ya finish (uska finish minute jod me judta hai).

[[visual:clerk-dry-run]]

Frames padhte waqt do numbers par nazar rakho: top wali request ka bacha kaam, aur agla aana. Pause frame hamesha theek kisi aane ke minute par khatam hota hai; finish frame naya `time` `total` me jodta hai. Frames ke beech `time` sirf aage badhta hai, aur heap me kabhi aisi request nahi hoti jo abhi aayi na ho.

### Time complexity kya hai?

Sorting `O(n log n)` hai. Loop zyada se zyada `2n` chakkar lagata hai, har ek me constant heap operations, har ek `O(log n)`. To Time complexity har din ke liye `O(n log n)` hai, aur file par `O(N log N)`, jahan `N ≤ 4·10^4`. Ye minutes kitne bade hain is par nirbhar nahi.

### Space complexity kya hai?

Sorted order aur heap: `O(n)`.

### Dilchasp observations

- Pause ki ginti zyada se zyada aane ki ginti hai. Har aana abhi wali request ko zyada se zyada ek baar rokta hai.
- Pause hui request ko kabhi wo request **overtake** nahi karti jo pause se pehle aayi thi aur jiska kaam zyada tha: heap ka kram sirf naye aane par badalta hai.
- Jab saare `r[i] = 0`, loop kabhi pause nahi karta aur niyam ban jaata hai "`p` se sort karo aur usi kram me chalao". Ye shortest-job-first niyam hai, aur lesson ka ratio niyam `t / w` jab saare weights 1 hon.
- **Finish minutes ka jod** aur **intezaar minutes ka jod** (`finish - arrive`) me `sum of r[i]` ka farak hai, ek fixed number. To ek hi plan dono ko sabse chhota karta hai. Isiliye kahani intezaar ki baat kar sakti hai.
- Same bache kaam wali do requests kisi bhi kram me serve ho sakti hain: jod same rehta hai.
- Niyam intezaar karti request ke **aane ka samay** kabhi nahi dekhta. Ghanton se ruki request ko kam kaam wale naye aane wale par koi priority nahi milti. Jod ke liye ye accha hai, par asli office me ye na-insaafi lag sakti hai, isiliye asli systems is niyam ko intezaar ki ek limit ke saath milate hain.

### Sirf aana aur finish kyun maayne rakhte hain, ek baar aur

Maan lo clerk request `x` type kar raha hai, jiska kaam sabse kam bacha hai, aur kuch der koi nahi aata. Har minute `left[x]` 1 kam hota hai aur har doosri request ka kaam wahi rehta hai. To `x` finish hone tak ya kisi naye ke aane tak sabse chhota rehta hai. Isiliye loop event se event par jump kar sakta hai, aur din `10^9` minute lamba ho tab bhi zyada se zyada `2n` faisle leta hai.

### "Greedy" shabd par ek baat

Ye niyam kam door ki sochne wala lagta hai: ise sirf abhi top wali request ki parwah hai. Phir bhi proof dikhata hai ki ye poore din me sabse accha hai. Sahi greedy ki yahi khaas baat hai: ek local chunaav jise kabhi undo nahi karna padta. Is chapter ki trading aur slab wali samasyaon me tum aise greedy niyam dekhoge jinhe undo chahiye; yahan pause ki aazaadi hi wo kaam kar deti hai.

### Aam galtiyan

- Kabhi pause na karna (non-preemptive shortest first): `(0, 10)`, `(1, 1)` 13 ki jagah 21 deta hai.
- Bache kaam ki jagah kul kaam compare karna: `(0, 5)`, `(3, 4)` 14 ki jagah 16 deta hai.
- Pause ke baad bacha hua kam kaam nahi, original `p` wapas push karna.
- 32-bit jod: minute `10^9` ke baad finish hone wali teen requests hi overflow kar deti hain.
- Minute-dar-minute chalna: bade tests par lagbhag `4·10^10` steps.
- Khaali gap par jump bhool jaana, to `time` kisi aane se peeche rehta hai aur loop khaali heap se pop karta hai.

### Tests har galti ko kaise pakadte hain

Anti tests jaan-boojh kar bane hain. Chhoti requests ki bheed se ek minute pehle aane wali lambi requests "kabhi pause nahi" niyam ko saza deti hain. Medium request aane par lagbhag poori ho chuki lambi requests "kul kaam compare karo" ko saza deti hain. `10^9` ke paas der se aane aur lambi typing jod ko `2^31` se bahut aage le jaati hai. Aur `10^6` minute ki requests wale bade din minute-dar-minute simulation ko kai second tak chalate hain.

### Edge cases jo hamare tests jaanchte hain

Ek akeli request; saath aane wali do requests; ek request jo theek tab aati hai jab doosri finish hoti hai; aane ke beech lambe khaali gap; sab minute 0 par aana; minute `10^9` par aana; ek hi din me 1 minute aur `10^6` minute ki requests; aur ek file me hazaaron chhote din.

### Interview follow-ups

- "Requests kis kram me finish hoti hain, print karo." Heap me bache kaam ke saath request ka number rakho, aur har finish par use print karo.
- "Har request ki ek importance `w` hai, `w` guna finish minute ka jod sabse chhota karo." Pause aur aane ke saath ye weighted version mushkil samasya hai: koi tez exact tareeka nahi pata. Bina aane ke (sab minute 0 par) ye lesson ka `t / w` niyam hai.
- "Pause allowed nahi." Aane ke saath ye bhi mushkil samasya hai. Interview me accha jawab hai ye kehna, aur greedy ko ek heuristic ki tarah dena.
- "Do clerks." Pause ke saath do clerk wale version ko bhi zyada dhyan chahiye; batao ki ek clerk ka proof ek hi timeline par minutes badalta hai aur seedha aage nahi jaata.
- "Jod ki jagah sabse bada intezaar sabse chhota karo." Ye alag lakshya hai: sabse bada `finish - arrive` chhota karne ke liye aane ke kram me serve karo (pehle aao, pehle pao).
- "Requests live aati hain, aur tumhe bhavishya nahi pata." Hamara loop kisi request ko aane se pehle kabhi nahi dekhta; use sirf agle aane ka samay chahiye taaki thehraav plan kar sake, aur uske bina bhi wo har aane par, jaise hi wo hota hai, ruk sakta hai. To niyam online chalta hai, isiliye operating systems ise use kar sakte hain.

**Reflection: jab kaam ko muft me tukdon me kaata ja sake, to exchange argument poore jobs ki jagah ek-ek minute badal sakta hai, aur sabse accha niyam ban jaata hai "sabse kam bacha kaam pehle"; bache kaam ka heap aur har aane par thehraav ise `O(n log n)` me chalate hain.**
