## Samasya

**`k` ghanton ka ek graph Wi-Fi log par khisakta hai. Har jagah wo ek peak hour mark karta hai: sabse zyada usage wala ghanta, tie par sabse pehla. Print karo ki kitne alag ghante kabhi mark hue, aur unhe badhte kram me likho.**

```text
Input                   Output
6 3                     3
99 10 50 50 10 70       1 3 6
```

Graphs ghante 1-3, 2-4, 3-5 aur 4-6 cover karte hain. Unke peak hours 1, 3, 3 aur 6 hain. Ghante 3 aur 4 dono ne 50 MB use kiye, aur pehla wala, ghanta 3, mark hota hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me dhyaan do ki samasya sirf **kya** nahi, balki **kahan** bhi poochh rahi hai. "Har window me sabse zyada usage" ek number hai. "Har window ka peak hour" ek position hai, aur position ko tie ka niyam chahiye. Code se pehle ties ke baare me poochho.

Chalo statement ko uske **key hisson** me todte hain:

- **Graph** lagaataar theek `k` ghanton ki window hai.
- Uska **peak hour** usme **sabse zyada** usage wala ghanta hai.
- Ek graph ke andar tie par **sabse pehla** ghanta jeet-ta hai.
- Hum **saare** graphs ke peak hours jamaa karte hain, aur har ghanta **ek baar** ginte hain.
- Output ginti hai, phir ghante **badhte** kram me, 1 se numbered.
- `100000` tak ghante, usage `0` se `1000` tak.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
vector<int> windowPeaks(const vector<int>& u, int k);  // 0-based peak index of every window
```

Isme `n - k + 1` entries hain. Entry `j` us window ke peak hour ka index hai jo index `j` se shuru hoti hai.

### Input ke baare me sawaal

- Kya `k` 1 ho sakta hai? **Haan.** Tab har ghanta apna graph hai, aur har ghanta mark hota hai.
- Kya `k` `n` ho sakta hai? **Haan.** Tab ek graph aur theek ek mark hua ghanta.
- Kya usage dohra sakta hai? **Haan**, aur aksar. Usage zyada se zyada `1000` hai, to barabar ghante aam hain.
- Kya usage 0 ho sakta hai? **Haan.** Zeros ke graph ka bhi peak hour hai: uska pehla ghanta.

### Output ke baare me sawaal

- Kai graphs me mark hua ghanta kai baar print hota hai? **Nahi.** Ek baar.
- Kis kram me? **Badhte.**
- Kya ginti 0 ho sakti hai? **Nahi.** Kam se kam ek graph hamesha hota hai.

### Speed ke baare me sawaal

- Kitne graphs? **`100000` tak.**
- Ek graph kitna lamba? **`100000` ghante tak.**
- Kya har graph shuru se scan kar sakte hain? **Nahi.** `n = 100000` aur `k = 50000` ke saath ye lagbhag `2.5 · 10^9` steps hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
k = 3, usage 99 10 50 50 10 70
peaks (1-based): 1 3 3 6  ->  3 hours: 1 3 6
```

**Kyun ye example?** Ye pehla sample hai. Ghante 2-4 ke graph me ghante 3 aur 4 dono me 50 hai, aur ghanta 3 mark hona chahiye. Agar ghanta 4 mark hota, to jawab `1 4 6` hota.

```text
k = 2, usage 99 50 50
peaks (1-based): 1 2  ->  2 hours: 1 2
```

**Kyun ye example?** Ye sabse chhota case hai jahan tie ka niyam jawab badalta hai. Doosra graph `50 50` hai. Sabse pehla ghanta, ghanta 2 hai. Jo code aakhri barabar ghanta rakhta hai wo `1 3` print karta hai.

```text
k = 2, usage 50 50 10 10
peaks (1-based): 1 2 3  ->  3 hours: 1 2 3
```

**Kyun ye example?** Peak ghante 1 se ghante 2 par jaata hai, aur dono ka usage 50 hai. Phir wo ghante 3 par jaata hai, alag usage. Agar hum "kya ye naya peak hai?" **usage** compare karke tay karte, to ghanta 2 chhoot jaata. Hume **ghante** compare karne honge.

Kuch observations:

- Ye ek **window maximum** hai, par hum maximum ka **index** rakhte hain, sirf value nahi.
- Agar naye ghante ka usage kisi purane ghante se **strictly zyada** hai, to purana kabhi peak nahi ban sakta: naya use har baad ki window me hara deta hai.
- Agar naye ghante ka usage **barabar** hai, to purana ab bhi peak **ban sakta** hai: dono wali har window me wo tie jeet-ta hai. To barabar ghante **rehne** chahiye.
- Mark hua ghanta kabhi **peeche** nahi jaata. Jab graph daayen khisakta hai, purana peak ya to mark rehta hai ya chala jaata hai; jo bhi naya hai wo uske daayen hai. To windows ke peak indices kabhi na ghatne wale kram me aate hain, aur repeats hamesha paas-paas hote hain.

### Brute force

Sabse seedha idea: har graph ke `k` ghante scan karo aur pehla sabse ooncha rakho.

```python
seen = set()
for j in range(n - k + 1):
    best = j
    for i in range(j, j + k):
        if u[i] > u[best]:
            best = i
    seen.add(best + 1)
```

Strict `>` tie par sabse pehla ghanta rakhta hai. Phir hum `len(seen)` aur sorted ghante print karte hain. Ye sahi hai, aur chhote tests ke liye hamara brute force hai. Par ye har graph par lagbhag `k` steps karta hai, `n = 100000` aur `k = 50000` ke liye lagbhag `2.5 · 10^9` steps. Bahut dheema.

### Optimal

Hum **ghanton ke indices ka ek deque** rakhte hain. Ye do niyam maanta hai:

1. Har index abhi ki window ke andar hai.
2. Usage front se back tak **kabhi nahi badhta**. Barabar usage allowed hai, **purana** ghanta aage.

To front par window ka sabse zyada usage hai, aur barabar walon me sabse pehla. Yahi peak hour hai.

Har naye ghante `i` ke liye, isi kram me:

1. **Back se pop karo** jab tak `u[back] < u[i]` hai. Sirf **strictly** kam wale ghante jaate hain.
2. **`i` ko back par push karo.**
3. **Front se pop karo** agar front index `<= i - k` hai: wo window se chala gaya.
4. Agar `i >= k - 1` hai, to window poori hai: uska peak front hai.

```python
def window_peaks(u, k):
    peaks = []
    dq = deque()
    for i in range(len(u)):
        while dq and u[dq[-1]] < u[i]:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            peaks.append(dq[0])
    return peaks
```

Phir peaks ki list ko jawab me badalte hain. Kyunki peak index kabhi peeche nahi jaata, hum sirf **aakhri jode gaye ghante** se compare karte hain:

```python
hours = []
for p in peaks:
    if not hours or hours[-1] != p + 1:
        hours.append(p + 1)
```

Na set chahiye na sort. Ghante pehle se badhte kram me aate hain.

Chalo pehle sample par haath se chalaate hain, index 0 se, `k = 3` ke saath:

```text
i  u[i]  pops at back        deque after push  front old?   peak
0  99    -                   [0]               no           -
1  10    -                   [0, 1]            no           -
2  50    1 (10 < 50)         [0, 2]            no           0
3  50    - (50 < 50 false)   [0, 2, 3]         0 <= 0: pop  2
4  10    -                   [2, 3, 4]         no           2
5  70    4, 3, 2             [5]               no           5
```

Peaks `0 2 2 5` hain, to ghante `1 3 3 6` hain. Repeat hataane ke baad hum `3` aur `1 3 6` print karte hain.

Row `i = 3` dekho. Naye ghante ka usage 50 hai, back par index 2 jaisa hi. Test `50 < 50` false hai, to index 2 rehta hai, aur index 3 uske peeche jaata hai. Index 0 ke jaane ke baad index 2 front hai: ghanta 3 mark hota hai, jaisa tie ka niyam kehta hai.

> **Note:** Aam window maximum se sirf ek character ka fark hai: back pop karte waqt `<=` ki jagah `<`. `<=` ke saath deque chhota hota hai aur front ki **value** phir bhi maximum hai, to jo samasya sirf value maangti, use pata nahi chalta. Jo samasya **position** maangti hai, use turant pata chalta hai.

### Wrong turns

Pehla wrong turn hai window-maximum code ko `<=` ke saath copy karna. Row `i = 3` par wo index 2 pop karta hai, to ghante 2-4 aur 3-5 ke liye index 3 mark hota hai, aur jawab `1 4 6` ban jaata hai. **Seekh: pop ka niyam tay karta hai ki do barabar items me kaun bachega. Use samasya ke tie ke niyam se chuno, aadat se nahi.**

Doosra wrong turn scan me hai: "usage badle tab naya peak gino". `50 50 10 10` par `k = 2` ke saath peaks ghante 1, 2 aur 3 hain jinke usage 50, 50 aur 10 hain. Usage compare karne se sirf do gine jaate hain. **Seekh: wahi compare karo jo gin rahe ho. Hum ghante gin rahe hain, to ghante compare karo.**

Teesra wrong turn pehli window hai. `if i >= k - 1` ki jagah `if i >= k` likhne se ghante 1 se `k` ka graph chhoot jaata hai. `1 2 3 4 5` jaise badhte log par `k = 2` ke saath ghanta 2 sirf pehle graph ka peak hai, aur wo gayab ho jaata hai. **Seekh: pehli poori window index `k - 1` par khatam hoti hai. Pehli aur aakhri window haath se jaancho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya back pop **strict** `<` use karta hai? Haan, to barabar ghante rehte hain, purana aage.
- Kya front tab hatta hai jab wo `<= i - k` ho? Haan.
- Kya peak `i >= k - 1` par, front check ke baad, padha jaata hai? Haan.
- Kya hum `p + 1` sirf tab jodte hain jab wo pichhle jode ghante se alag ho? Haan, aur ye kaafi hai kyunki peaks peeche nahi jaate.
- Kya hum pehle ginti aur phir ghante print karte hain? Haan.

Languages par kuch notes:

- **C++**: `deque<int>` aur output ke liye ek `string`. `k = 1` par doosri line me `100000` numbers hain, to use ek baar banao aur ek baar print karo.
- **Java**: `head` aur `tail` ke saath `int[]` deque, aur list ke liye `StringBuilder`.
- **Python**: `collections.deque`, aur list ke liye `" ".join`.
- **C aur JavaScript**: `head` aur `tail` ke saath wahi array deque.

[[code-tabs]]

Deque wala hissa lesson ka window maximum hai, bas ek character badla hua. Baaki observation hai ki peaks kabhi peeche nahi jaate.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har ghanta back par judta hai, 50 wale dono ghante rehte hain, aur ghante 3 se aage front us graph ka peak hai jo wahan khatam hota hai.

[[visual:wifi-peak-dry-run]]

### Peaks kabhi peeche kyun nahi jaate

Do padosi windows lo, `i` aur `i + 1` par khatam hone wali. Maan lo `p` pehli ka peak hai. Agar `p` chala gaya, to doosri window ka har ghanta `p` ke daayen hai, aur baat khatam. Agar `p` ab bhi andar hai, to doosri window ka koi bhi ghanta `h` lo jo `p` se pehle aata hai. Wo ghanta pehli window me bhi tha, aur `p` ne use wahan haraaya. Kya dono barabar ho sakte hain? Nahi: tab `h`, pehle hone ki wajah se, tie jeet jaata. To `u[h] < u[p]`, aur `h` doosri window ka bhi peak nahi ban sakta. Dono tarah, naya peak `p` par ya uske daayen hai.

Deque me ye dekhna aasaan hai: front index sirf do tarah badalta hai, front pop karke (agla index bada hai) ya sab kuch pop karke aur `i` push karke (ab tak ka sabse bada index).

### Time complexity kya hai?

Har index ek baar push aur zyada se zyada ek baar pop hota hai, to deque wala hissa **O(n)** hai. `n - k + 1` peaks par scan bhi **O(n)** hai. To total time complexity **O(n)** hai.

| version | work per graph | worst test |
|---|---|---|
| scan each graph | `O(k)` | about `2.5 · 10^9` steps |
| deque of indices | amortized `O(1)` | about `2 · 10^5` pushes and pops |

Strict `<` ke saath barabar ghante deque me rehte hain, to wo `<=` se lamba ho sakta hai. Kya ye ab bhi `O(n)` hai? Haan: har index ab bhi ek baar push aur ek baar pop hota hai. Jis log me har ghanta barabar ho wo sabse lamba case hai, deque me `k` tak indices, aur ye phir bhi linear hai.

### Space complexity kya hai?

Deque zyada se zyada `k` indices rakhta hai, peaks list me `n - k + 1` entries hain, aur jawab me zyada se zyada `n`: **O(n)**.

### Dilchasp observations

- `k = 1` ke saath har ghanta mark hota hai, aur jawab `n` ke baad `1 2 ... n` hai.
- `k = n` ke saath jawab ek ghanta hai: sabse bade usage wala sabse pehla ghanta.
- Jab usage hamesha **girta** hai, har window ka pehla ghanta uska peak hai, to ghante `1` se `n - k + 1` mark hote hain.
- Jab usage hamesha **badhta** hai, har window ka aakhri ghanta uska peak hai, to ghante `k` se `n` mark hote hain.
- Ginti ye bhi hai ki windows padhte waqt deque ka front kitni baar **badla**, plus ek.

### Apna code kaise test karo

Submit karne se pehle ye chhote cases haath se try karo:

- `3 2` ke saath `99 50 50`: `2` aur `1 2` print hona chahiye. Ye back pop par `<=` pakadta hai.
- `4 2` ke saath `50 50 10 10`: `3` aur `1 2 3` print hona chahiye. Ye usage se dedup pakadta hai.
- `5 2` ke saath `1 2 3 4 5`: `4` aur `2 3 4 5` print hona chahiye. Ye chhooti pehli window pakadta hai.
- `5 1` ke saath `7 7 7 7 7`: `5` aur `1 2 3 4 5` print hona chahiye.

### Stress test se khud ko jaancho

Ties me galti aasaan hai aur aankh se pakadna mushkil, to ek chhota stress test kaam aata hai. Upar wala brute force likho, `n` 10 tak aur sirf 3 values wale usage ke kuch sau random logs banao (taaki ties hamesha hon), dono programs chalao aur compare karo. Agar alag hon, to fail hone wala sabse chhota log print karo. Is samasya ke zyaadatar bugs 3 ya 4 ghanton ke log par dikhte hain, aur itna chhota log haath se trace karna aasaan hai.

### Code ko ek baar phir padho

Loop ki body phir dekho. Usme chaar lines hain, aur har ek ek sentence se judti hai. "Mere peeche strictly kam wale ghante bekaar hain." "Main back par judta hoon." "Sabse purana shayad chala gaya." "Front jawab hai." Agar tum ye chaar sentences isi kram me bol sakte ho, to window maximum, window minimum aur ye tie wala version bina kuch dekhe likh sakte ho. Unke beech sirf pehli line ka comparison badalta hai.

### Asli duniya me ye kahan dikhta hai

Dashboards aksar chalte chart par "pichhle ghante ka sabse busy minute" mark karte hain. Label kis minute ko mile, ye padhne wale ke liye maayne rakhta hai, to tie ka niyam design ka hissa hai. Yahi idea, "window maximum ki position", har time slot me leader chunne, chhote video clip ka sabse accha frame dhoondhne, aur kai contest problems me use hota hai jahan jawab ek index hai, value nahi.

### Aam galtiyan

- Back se barabar ghante pop karna, jisse aakhri barabar ghanta jeet-ta hai.
- Pehli window der se padhna, `i >= k` ke saath.
- "Naya peak" ghante ki jagah usage se tay karna.
- Set aur sort use karna jab ghante pehle se kram me aate hain: sahi, par dheema aur lamba.
- 0-based ghante print karna.
- `k = 1` par dheemi language me bahut saare chhote prints se output banana.

### Hamare tests ke edge cases

Ek ghanta, `k = 1`, `k = n`, saare ghante barabar, saare ghante 0, badhte aur girte logs, ek graph ke andar barabar peaks, theek `k` ghante door barabar peaks, barabar usage ke blocks, aur bahut ties wale aur har ghanta mark hone wale bade tests.

### Interview follow-ups

- "Tie par **aakhri** ghanta mark karo." Back pop me `<=` use karo.
- "**Sabse shaant** ghanta mark karo, sabse kam usage." Comparison ulat do: jab tak `u[back] > u[i]` pop karo.
- "Har ghante ke liye print karo ki kitne graphs ne use mark kiya." Har ghanta lagaataar windows ke ek block me mark hota hai, kyunki peaks peeche nahi jaate. Peaks list me har repeat ki run length gino.
- "Har graph ka sabse busy aur sabse shaant ghanta dono mark karo, aur wo ghante gino jo kabhi in me se koi bane." Do deques saath-saath chalao, har ek ke liye ek, aur aakhir me ghanton ki dono sorted lists ko merge karo, repeats hata kar.
- "Log live hai: har ghante ke baad pichhle `k` ghanton ka peak print karo." Wahi loop chalao aur har baar front print karo. Har ghanta amortized `O(1)` hai.

**Reflection: jo window maximum position batata hai use tie ka niyam chahiye, aur tie ka niyam back pop ke ek character me rehta hai. Jab sabse pehla peak front par ho, to fronts sirf aage badhte hain, aur alag peaks apne aap kram me nikal aate hain.**
