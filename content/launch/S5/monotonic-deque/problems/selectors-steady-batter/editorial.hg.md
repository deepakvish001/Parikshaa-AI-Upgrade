## Samasya

**Ruchi ke scores match dar match diye hain. Lagaataar `k` matches ke har stretch ko dekho, usme sabse kam score lo (floor), aur sabse oonche floor wala stretch dhoondho. Floor aur aise sabse pehle stretch ka pehla match print karo.**

```text
Input              Output
6 3                38 3
45 12 60 38 70 55
```

3 matches ke stretches `45 12 60`, `12 60 38`, `60 38 70` aur `38 70 55` hain. Unke floors 12, 12, 38 aur 38 hain. Sabse accha floor 38 hai. Do stretches me ye hai, aur pehla wala match 3 se shuru hota hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code se pehle samasya apne shabdon me wapas bolo. Yahan: "size `k` ki har window ka minimum lo; phir un minimums ka maximum lo, aur wo pehli window batao jo us tak pahunchti hai." Aise bolne se do alag kaam dikhte hain: ek window minimum, aur best ke liye ek scan.

Chalo statement ko uske **key hisson** me todte hain:

- **Stretch** theek `k` lagaataar matches hai. Na kam, na zyada.
- Stretch ka **floor** uska **sabse kam** score hai.
- Hume saare stretches me **sabse ooncha** floor chahiye.
- Tie par **sabse pehla** stretch jeet-ta hai.
- Matches **1** se numbered hain, par hamare arrays 0 se shuru hote hain.
- `100000` tak matches, scores `0` se `400` tak.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
vector<int> windowMins(const vector<int>& s, int k);  // floor of every stretch, left to right
```

List me `n - k + 1` entries hain. Entry `j` (0-based) us stretch ka floor hai jo match `j + 1` se shuru hota hai. List mil jaaye, to jawab ek saada scan hai.

### Input ke baare me sawaal

- Kya `k` 1 ho sakta hai? **Haan.** Tab har stretch ek match hai, aur floor khud score hai.
- Kya `k` `n` ke barabar ho sakta hai? **Haan.** Tab theek ek stretch hai: poori list.
- Kya score 0 ho sakta hai? **Haan.** Duck bhi asli score hai, aur 0 ka floor asli jawab hai.
- Kya scores dohra sakte hain? **Haan.** Kai matches ka score same ho sakta hai, to ties aam hain.

### Output ke baare me sawaal

- Kitne numbers print karne hain? **Do**: floor aur pehla match.
- Kya match number 0-based hai? **Nahi.** Ye 1 se shuru hota hai.
- Tie par kaun sa stretch? **Sabse pehla.**

### Speed ke baare me sawaal

- Kitne stretches ho sakte hain? **`100000` tak.**
- Ek stretch kitna lamba ho sakta hai? **`100000` matches tak.**
- To kya har floor `k` matches par naye loop se nikaal sakte hain? **Nahi.** `n = 100000` aur `k = 50000` ke saath ye lagbhag `2.5 · 10^9` steps hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
k = 3, scores 45 12 60 38 70 55
floors: 12 12 38 38  ->  best 38, first at match 3
```

**Kyun ye example?** Ye pehla sample hai. Neecha 12 do stretches tak floor rehta hai, jab tak wo chala nahi jaata. Sabse accha floor 38 do baar aata hai, to tie ka niyam jawab tay karta hai.

```text
k = 3, scores 1 2 3 4 5
floors: 1 2 3  ->  best 3, first at match 3
```

**Kyun ye example?** Har naya score purane scores se ooncha hai. To har stretch ka floor wo score hai jo **jaane wala hai**. Agar hum match ke jaane par use hataana bhool gaye, ya ek step der se hataaya, to purana neecha score reh jaata hai aur hum bahut chhota floor print karte hain.

```text
k = 2, scores 9 1 9 1 9
floors: 1 1 1 1  ->  best 1, first at match 1
```

**Kyun ye example?** Har stretch ka floor same hai. Jawab match 1 hona chahiye. `>=` use karne wala scan match 4, aakhri stretch, par chala jaayega aur `1 4` print karega.

Kuch observations:

- Do padosi stretches `k - 1` matches share karte hain. Ek khisakne par **ek match baayen se jaata hai aur ek daayen se judta hai**. Purane stretch ka zyaadatar kaam dobara use ho sakta hai.
- Agar naye match ka score kisi purane match se **kam ya barabar** hai, to purana **kabhi floor nahi ban sakta**: naya utna hi neecha hai aur window me zyada der rukta hai.
- To jo matches abhi maayne rakhte hain, purane se naye tak, unke scores **badhte** hain. Unme sabse purana floor hai.
- Tie ka niyam doosre kaam, scan, ke baare me hai. Iska deque se koi lena-dena nahi.

### Brute force

Sabse seedha idea: har start `j` ke liye `k` matches par loop chalao aur minimum lo.

```python
best, start = -1, 0
for j in range(n - k + 1):
    low = min(s[j:j + k])
    if low > best:
        best, start = low, j
print(best, start + 1)
```

Ye sahi hai, aur chhote tests ke liye hamara brute force hai. Par ye `n - k + 1` stretches me se har ek ke liye `k` steps karta hai. `n = 100000` aur `k = 50000` ke liye ye `50001 · 50000`, lagbhag `2.5 · 10^9` steps hai. C++ me bhi ye kai seconds hai. Hume stretches ke beech kaam dobara use karna hoga.

### Optimal

Hum **match indices ka ek deque** rakhte hain. Ye do niyam maanta hai:

1. Indices window me hain: koi bhi `i - k + 1` se purana nahi.
2. Unke scores front se back tak **badhte** hain. To front window ka sabse kam score hai.

Har naye match `i` ke liye hum chaar kaam karte hain, isi kram me:

1. **Back se pop karo** jab tak back ka score `>= s[i]` hai. Wo matches kabhi floor nahi ban sakte.
2. **`i` ko back par push karo.**
3. **Front se pop karo** agar front index `<= i - k` hai. Wo match window se chala gaya.
4. Agar `i >= k - 1` hai, to window poori hai: uska floor `s[front]` hai.

```python
def window_mins(s, k):
    mins = []
    dq = deque()
    for i in range(len(s)):
        while dq and s[dq[-1]] >= s[i]:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            mins.append(s[dq[0]])
    return mins
```

Phir hum floors ko **strict** `>` se scan karte hain. Best value pehli baar milte hi hum use rakh lete hain. Baad ki barabar value use nahi badalti.

Chalo pehle sample par haath se chalaate hain, index 0 se, `k = 3` ke saath:

```text
i  s[i]  pops at back      deque after push  front old?   floor
0  45    -                 [0]               no           -
1  12    0 (45 >= 12)      [1]               no           -
2  60    -                 [1, 2]            no           12
3  38    2 (60 >= 38)      [1, 3]            no           12
4  70    -                 [1, 3, 4]         1 <= 1: pop  38
5  55    4 (70 >= 55)      [3, 5]            no           38
```

Floors `12 12 38 38` hain. Scan `j = 0` par 12 se milta hai, phir `j = 2` par 38 se. `j = 3` par floor phir 38 hai, par `38 > 38` false hai, to hum `j = 2` rakhte hain. Hum `38 3` print karte hain.

Row `i = 4` dekho. Index 1 (score 12) ab bhi front par tha, par 4 par khatam hone wali window matches 2 se 4 hai. To `1 <= 4 - 3` hai aur wo jaata hai. Sirf tab hum floor padhte hain. Agar floor pehle padhte, to us window ke liye 12 print karte, jo galat hai.

> **Note:** Deque **indices** rakhta hai, scores nahi. Akela score nahi bata sakta ki wo window se kab gaya. Index bata sakta hai, aur score bhi muft me deta hai: `s[dq[0]]`.

### Wrong turns

Pehla wrong turn tie ka niyam hai. Scan me `>=` use karna bekhatar lagta hai, kyunki print hua floor phir bhi sahi hai. Par print hua start **aakhri** best stretch hai. Pehle sample par ye `38 4` print karta hai. **Seekh: jab statement me tie ka niyam ho, to aisa case test karo jahan tie sach me hota hai.**

Doosra wrong turn window ka kinaara hai. `dq[0] <= i - k` ki jagah `dq[0] < i - k` likhne se ek extra match reh jaata hai. Har window tab `k + 1` lambi hoti hai. `1 2 3 4 5` par `k = 3` ke saath, match 4 par khatam hone wali window me ab bhi score 1 wala match 1 hai, to uska floor 1 aata hai aur aakhri jawab galat hota hai. **Seekh: window ko ek range ki tarah likho, `i - k + 1` se `i`, aur theek wahi indices hatao jo uske bahar hain.**

Teesra wrong turn steps ka kram hai. Agar tum purana front hataane se pehle `s[dq[0]]` padhte ho, to us window ka floor aisa score ho sakta hai jo pehle hi ja chuka. **Seekh: pehle deque ko window jaisa banao, phir usse padho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya deque back se `>=` ke saath pop karta hai? Haan. `>` ke saath bhi chalta hai, par deque lamba ho jaata hai.
- Kya front tab hatta hai jab wo `<= i - k` ho? Haan, aur ek `if` kaafi hai, kyunki har step me sirf ek index jaata hai.
- Kya floor sirf tab padha jaata hai jab `i >= k - 1`? Haan. Usse pehle window poori nahi.
- Kya scan `best = -1` se shuru hota hai, har mumkin score se neeche? Haan, to pehla floor hamesha best banta hai, chahe wo 0 ho.
- Kya hum `start + 1` print karte hain? Haan, kyunki matches 1 se numbered hain.

Languages par kuch notes:

- **C++**: `deque<int>` accha chalta hai. Scores `int` me fit hote hain.
- **Java**: hum lesson ki tarah `head` aur `tail` ke saath `int[]` deque use karte hain. `ArrayDeque<Integer>` bhi chalega, par har index ki boxing dheemi hai.
- **Python**: `collections.deque` `O(1)` me `pop`, `append` aur `popleft` deta hai. Yahan kabhi `list.pop(0)` mat use karo: wo `O(n)` hai.
- **C aur JavaScript**: `head` aur `tail` ke saath wahi array deque.

[[code-tabs]]

Function sirf floors ki list banata hai. Tie ka niyam uske baad ke chhote scan me rehta hai. Dono kaam alag rakhne se har ek ko jaanchna aasaan hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har match back par judta hai, aur match 3 se aage deque ka front us stretch ka floor deta hai jo wahan khatam hota hai.

[[visual:steady-batter-dry-run]]

### Deque hamesha sahi kyun hai

Ye theek-theek kehna madad karta hai ki deque me kya hai, aur jaanchna ki har step use sach rakhta hai. Match `i` ke step 3 ke baad, deque front se back tak window `i - k + 1 .. i` ka har wo index `j` rakhta hai jiske liye **window me koi baad wala index aisa nahi jiska score `<=` s[j] ho**. Inhe **candidates** kehte hain: har ek aage ki kisi window ka floor ban sakta hai.

- Step 1 back ke wo indices hataata hai jinka score `>= s[i]` hai. Ab `i` ek baad wala index hai jiska score unse `<=` hai, to wo candidates nahi rahe. Aage ke indices ke scores `< s[i]` hain (scores badhte hain), to wo candidates bane rehte hain.
- Step 2 `i` jodta hai. `i` ke baad kuch nahi, to wo candidate hai.
- Step 3 front hataata hai agar wo window ke bahar hai. Sirf sabse purana index bahar ho sakta hai, kyunki window ek se khisakti hai.

Is definition se candidates ke scores badhte hain: agar aage wale ka score kisi baad wale se `>=` hota, to wo candidate hi na hota. To front ka score candidates me sabse kam hai. Aur window ka har wo index jo candidate nahi, uske baad koi index hai jiska score uske `<=` hai, to asli minimum bhi hamesha candidate hai. Isiliye `s[dq[0]]` floor hai.

### Time complexity kya hai?

Ek index ko follow karo. Wo ek baar push hota hai. Wo zyada se zyada ek baar pop hota hai, back se ya front se. To poore run me zyada se zyada `n` push aur `n` pop hain. Time complexity floors ke liye **O(n)** aur scan ke liye **O(n)** hai.

| version | work for one stretch | worst test |
|---|---|---|
| min over `k` scores | `O(k)` | about `2.5 · 10^9` steps |
| deque of indices | amortized `O(1)` | about `2 · 10^5` pushes and pops |

Ek akela step back se kai indices pop kar sakta hai. Ye theek hai. Un indices me se har ek ek baar push hua tha, to total ab bhi zyada se zyada `n` hai.

### Space complexity kya hai?

Deque zyada se zyada `k` indices rakhta hai, aur floors ki list me `n - k + 1` entries hain: **O(n)**. Hum list chhod kar banaate-banaate scan bhi kar sakte hain, jisme sirf `O(k)` extra jagah lagti hai.

### Dilchasp observations

- Jawab **mins ka max** hai. Andar ka min deque maangta hai. Bahar ka max ek saada running maximum hai, kyunki floors ek-ek karke aate hain aur hum unme se kabhi kuch nahi hataate.
- Jab scores **girte** hain, back se kabhi kuch pop nahi hota, aur deque `k` entries tak badh sakta hai. Jab wo **badhte** hain, har naya match sab kuch pop kar deta hai, aur deque me ek entry hoti hai. Dono cases total me `O(n)` hain.
- `k = 1` ke saath deque hamesha ek index rakhta hai, aur jawab sabse pehla sabse bada score hai.
- `k = n` ke saath ek stretch hai, aur jawab start 1 ke saath sabse chhota score hai.
- Scores chhote hain, zyada se zyada `400`, to hamare tests me jaan-boojh kar kai ties hote hain.

### Apna code kaise test karo

Submit karne se pehle ye chhote cases haath se try karo:

- `5 3` ke saath `1 2 3 4 5`: `3 3` print hona chahiye. Ye ek zyada lambi window pakadta hai.
- `5 2` ke saath `9 1 9 1 9`: `1 1` print hona chahiye. Ye tie ka niyam pakadta hai.
- `1 1` ke saath `0`: `0 1` print hona chahiye. Ye 0 ka floor jaanchta hai. Agar tumhara `best` 0 se shuru hota hai aur comparison strict hai, to start kabhi update nahi hota, isliye use pehle se pehle stretch par hona chahiye.
- `6 4` ke saath `100 7 100 100 100 100`: `100 3` print hona chahiye.

### Asli duniya me ye kahan dikhta hai

Selectors, coaches aur analysts aksar peaks se zyada **consistency** pasand karte hain. "Pichhli 10 innings ka sabse bura score" ya "pichhle 5 laps ka sabse dheema lap" window minimums hain. Servers response times ke saath yahi karte hain: "kisi bhi 60 seconds me sabse acchi pakki speed" window minimums ka max hai. Yahi deque signal processing me aata hai, jahan running minimum filter sensor ke chhote spikes hataata hai, aur trading tools me jo pichhle `k` dinon ki sabse kam keemat dikhaate hain.

### Aam galtiyan

- Aakhri scan me `>=` use karna, jisse ties aakhri stretch chunte hain.
- Front ko `< i - k` se hataana, jisse har window `k + 1` lambi ho jaati hai.
- Purana front hataane se pehle floor padhna.
- Deque me indices ki jagah scores rakhna, aur phir na jaan paana ki score kab gaya.
- `start + 1` ki jagah 0-based start print karna.
- Python me `list.pop(0)` use karna, jo hal ko phir se `O(n · k)` bana deta hai.

### Hamare tests ke edge cases

Ek match, `k = 1`, `k = n`, saare scores barabar, saare scores 0, badhte scores, girte scores, oonche scores ke beech ek neecha score, barabar scores ki lambi runs, aur `100000` matches wale bade tests jahan best stretch kai baar aata hai.

### Interview follow-ups

- "Sirf best nahi, har stretch ka floor print karo." Function pehle se wo list lautata hai.
- "**Sabse neeche ceiling** wala stretch dhoondho, sabse chhota maximum." Dono comparisons ulat do: maximum ke liye girte scores wala deque, aur sabse chhoti value ke liye scan.
- "Selectors ko `k` bhi chunne do: `a` se `b` tak ki saari lambaiyon me best floor." Har lambai ke liye deque chalana `O(n · (b - a + 1))` hai. Monotonic stack se ek tez tareeka hai, jo tumne pichhle chapter me dekha.
- "Do batters ki tulna ho to?" Dono score lists par wahi function chalao aur dono best floors compare karo. Deque dobara use hota hai, kuch naya nahi chahiye.
- "Kam memory use karo: scores memory me fit nahi hote, file se aate hain." Deque ko sirf aakhri `k` indices aur unke scores chahiye, to usme pairs `(index, score)` rakho aur poori list kabhi mat rakho.
- "Scores live aate hain, har match ke baad ek. Har match ke baad ab tak ka best floor print karo." Deque aur running best rakho. Har match amortized `O(1)` hai.

**Reflection: window minimum badhti values wale indices ka deque hai, jise har naya match back se aur window ka kinaara front se saaf karta hai. Tie ka niyam ek alag, chhota sa kaam hai: strict `>` pehla best rakhta hai.**
