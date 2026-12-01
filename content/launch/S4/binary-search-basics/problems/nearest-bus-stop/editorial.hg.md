## Samasya

**`n` bus stops ke marks badhte kram me diye hain, aur `q` log marks `p` par khade hain. Har insaan ke liye sabse paas wale stop ka mark print karo. Agar 2 stops barabar paas hain, to chhota mark print karo.**

```
Input:
6 3
-40 -12 0 15 37 60
20 -26 75

Output:
15
-40
60
```

20 par khada insaan stops 15 aur 37 ke beech hai. 15 sirf 5 metre door hai, 37 pure 17 metre door, to jawab 15 hai. -26 par khada insaan -40 aur -12 ke beech hai, aur dono 14 metre door hain: tie, to hum chhota mark, -40, print karte hain. 75 par khada insaan aakhri stop ke aage hai, to ek hi choice hai, 60.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki "sabse paas" ka matlab kya hai aur wo kahan ho sakta hai.

Road ek line hai. Har stop 1 number hai, uska mark. Insaan bhi 1 number hai. Dono ke beech ki doori **`|a[i] - p|`** hai, line par ka gap. Hume sabse chhote gap wala stop chahiye.

Statement ki sabse kaam ki baat aasaani se chhoot jaati hai: **marks badhte kram me diye hain**. Yahi is chapter ka vishay hai. Sorted line par, `p` ke baayein wale stops jitna baayein jaao utna door hote jaate hain, aur `p` ke daayein wale stops jitna daayein jaao utna door. To sabse paas wala stop kahin bhi nahi ho sakta. Wo **2 stops** me se ek hai: `p` se pehle ka aakhri stop, ya `p` par ya uske baad ka pehla stop.

Ab wo details jo output tay karti hain:

- **Koi insaan stop par khada ho sakta hai.** Tab gap 0 hai aur wahi stop jeet ta hai.
- **Insaan har stop ke baayein ya har stop ke daayein ho sakta hai.** Tab sirf 1 padosi hai.
- **Tie chhote mark ko jaata hai.** Agar `p` theek 2 stops ke beech me hai, to baayan wala print hota hai.
- **Marks negative ho sakte hain.** Depot 0 hai aur Bengaluru ki taraf negative. Code ye maan kar nahi chal sakta ki `p ≥ 0`.
- **Hum mark print karte hain, index nahi.** Jawab road par stop ki jagah hai, jaise `-40`, na ki "stop number 1".

Hal ka dhaancha, hal jaanne se pehle:

```
read the stops -> for every p: find the stops around p -> compare their distances -> print the nearer mark
```

> **Note:** Search likhne se pehle 1 vaakya me bolo ki wo kaunsa index lautata hai. Yahan wo hai "pehla stop jiska mark kam se kam `p` hai". Aage ka har faisla, 2 ummeedwar aur edge cases, usi vaakya se nikalta hai.

### Input ke baare me sawaal

- Kitne stops? **1 se 10^5 tak.** Hamesha kam se kam 1 stop hai.
- Kya marks sorted hain? **Haan, strictly badhte hue.** Koi 2 stops ek mark share nahi karte.
- Kya mark negative ho sakta hai? **Haan, -10^9 tak.**
- Kitne log? **1 se 10^5 tak.**
- Kya koi insaan stops ki range ke bahar khada ho sakta hai? **Haan.** `p` -10^9 se 10^9 tak kuch bhi ho sakta hai.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Kam se kam 1 stop ke saath, hamesha ek sabse paas wala hai.
- Kya 2 jawab sahi ho sakte hain? **Nahi.** Tie ka niyam chhota mark chunta hai.
- Ek doori kitni badi? **`2 · 10^9` tak,** -10^9 se 10^9 tak. Ye 32-bit `int` me aa jaati hai, par bas mushkil se, isliye hum aadat se marks 64-bit (`long long`, `long`) me rakhte hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** stops `-40 -12 0 15 37 60`, log `20 -26 75` → `15 -40 60`.

**Kyun ye example?** Isme ek normal case hai (20, 2 stops ke beech, ek saaf taur par zyada paas), ek tie (-26, theek beech me), aur aakhri stop ke aage ek insaan (75). Isme negative marks aur 0 hain. Ye itna chhota hai ki dimaag me rakh sako.

**Example 2:** `100` par 1 stop, log `-5 100 2000` → `100 100 100`.

**Kyun ye example?** 1 stop ke saath jawab hamesha wahi stop hai. Ye un 2 taraf ko test karta hai jahan padosi nahi hai: sabke baayein ek insaan aur sabke daayein ek insaan, aur ek insaan jo stop par khada hai.

**Example 3:** stops `10 20 30`, log `15 25 0 30` → `10 20 10 30`.

**Kyun ye example?** Lagaatar 2 tie. 15, 10 se 5 aur 20 se 5 door hai, to 10. 25, 20 se 5 aur 30 se 5 door hai, to 20. Jo program tie daayein deta hai wo yahan `20 30` print karta hai aur turant pakda jaata hai.

Chalo Example 1 par 20 wale insaan ke liye index 0 se shuru karte hain, aur har stop naapte hain:

- `a[0] = -40`: `|-40 - 20| = 60`.
- `a[1] = -12`: `|-12 - 20| = 32`.
- `a[2] = 0`: `|0 - 20| = 20`.
- `a[3] = 15`: `|15 - 20| = 5`.
- `a[4] = 37`: `|37 - 20| = 17`.
- `a[5] = 60`: `|60 - 20| = 40`.

Sabse chhota 5 hai, stop 15 par. Dooriyon ka column dekho: 60, 32, 20, 5, 17, 40. **Ye neeche jaata hai, phir upar.** Jab tak stops 20 ke baayein hain ye ghat ta hai, aur 20 paar karte hi badhta hai. Talee hamesha wahan hai jahan stops `p` ko paar karte hain. Yahi khaas observation hai.

Observations:

- **`p` ke baayein, paas wala stop baad wala hai.** `p` ke daayein, paas wala stop pehle wala hai. To sirf `p` se pehle ka aakhri stop aur `p` par ya baad ka pehla stop jeet sakte hain.
- **"`p` par ya baad ka pehla stop" ek classic search hai.** Ye `p` ka **lower bound** hai: pehla index `i` jahan `a[i] ≥ p`. Agar har stop `p` ke baayein hai, to ye `n` hai.
- **Usse pehle ka stop `a[i - 1]` hai,** jab `i > 0`.
- **Tie par baayan ummeedwar chhota mark hai,** to tie ka niyam comparison me bas ek `<=` hai.

### Brute force

Seedha tareeka har insaan ke liye har stop naapta hai.

```
for each p:
    best = a[0]
    for each stop s in a:
        if |s - p| < |best - p|: best = s
    print best
```

Ye saaf taur par sahi hai. Ye har stop dekhta hai, to sabse paas wala chhoot nahi sakta. `best` sirf strictly chhoti doori par badalta hai, aur stops badhte kram me aate hain, to tie par pehla, chhota mark rehta hai.

Ye kitna dheema hai? `q` logon me se har ek ke liye `n` kadam, to `n · q` kadam. Limits par ye `10^5 · 10^5 = 10^10` doori checks hain. Computer ek second me lagbhag 10^8 se 10^9 seedhe kadam karta hai, to isme 10 second ya zyada lagenge, jabki limit 1 second hai. Chhote tests par ye ek badhiya checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Brute force wahi ek baat nazarandaaz karta hai jo statement muft me deta hai: stops sorted hain. Jab input sorted ho aur brute force usse use na kare, to sabse pehle binary search aazmao.

### Optimal

Hume har insaan ke liye `p` par ya uske baad ka pehla stop chahiye. Sorted array par har index se poochho: **"kya `a[index] ≥ p`?"** Jawab baayein ke ek block ke liye `false` hain aur baaki sab ke liye `true`, kyunki marks sirf badhte hain. Jawab pehla `true` hai. Theek yahi binary search aadha-aadha karke dhoondhta hai.

Hum chapter ka ek hi template use karte hain. Ye ek range `[lo, hi]` rakhta hai jisme jawab pakka hai, is **invariant** ke saath: `lo` se pehle ke har index par `a[index] < p`, aur `hi` se aage ke har index par `a[index] ≥ p`. Shuru me `lo = 0` aur `hi = n`: abhi kuch pata nahi, aur `n` ka matlab "end ke aage".

```
lo = 0, hi = n
while lo < hi:
    mid = lo + (hi - lo) / 2
    if a[mid] < p: lo = mid + 1     // mid and everything left of it is < p
    else:          hi = mid         // mid is >= p, the answer is mid or left of it
i = lo                              // the first index with a[i] >= p, or n
```

Har baar range aadhi hoti hai, aur loop `lo == hi` par rukta hai. Dono branch ek seema ko pakka hilaati hain (`lo`, `mid` ke aage badhta hai, `hi`, `mid` par girta hai, jo purane `hi` se chhota hai), to loop hamesha ke liye nahi ghoom sakta. Aur `mid = lo + (hi - lo) / 2` kabhi 2 bade numbers nahi jodta, to overflow nahi ho sakta.

Phir 2 ummeedwar:

- Agar `i == n`, har stop `p` ke baayein hai. Jawab `a[n - 1]` hai.
- Agar `i == 0`, har stop `p` par ya uske daayein hai. Jawab `a[0]` hai.
- Warna `p - a[i - 1]` (baayan gap) ko `a[i] - p` (daayan gap) se milao. Agar baayan gap **chhota ya barabar** hai, to `a[i - 1]` print karo; warna `a[i]`.

Dhyaan do, yahan `abs` ki zaroorat nahi padi. `a[i - 1] < p ≤ a[i]`, to is kram me likhne par dono gap pehle se non-negative hain.

Chalo isse Example 1 par chalaate hain. Stops index 0 se 5 par hain: `-40 -12 0 15 37 60`.

20 par insaan:

- `lo = 0, hi = 6`, `mid = 3`, `a[3] = 15 < 20`, to `lo = 4`.
- `lo = 4, hi = 6`, `mid = 5`, `a[5] = 60 ≥ 20`, to `hi = 5`.
- `lo = 4, hi = 5`, `mid = 4`, `a[4] = 37 ≥ 20`, to `hi = 4`.
- `lo == hi == 4`. 20 par ya baad ka pehla stop `a[4] = 37` hai. Baayan gap `20 - 15 = 5`, daayan gap `37 - 20 = 17`. `5 <= 17`, to 15 print karo.

-26 par insaan:

- `mid = 3`, `a[3] = 15 ≥ -26`, to `hi = 3`.
- `mid = 1`, `a[1] = -12 ≥ -26`, to `hi = 1`.
- `mid = 0`, `a[0] = -40 < -26`, to `lo = 1`.
- `i = 1`. Baayan gap `-26 - (-40) = 14`, daayan gap `-12 - (-26) = 14`. `14 <= 14`, tie, to baayan stop, -40, print karo.

75 par insaan:

- `mid = 3`, `15 < 75`, to `lo = 4`. `mid = 5`, `60 < 75`, to `lo = 6`.
- `i = 6 = n`. 75 par ya baad koi stop nahi, to `a[5] = 60` print karo.

Output `15 -40 60` hai, jaisa chahiye. Har insaan ne 6 ki jagah 2 ya 3 baar dekha. `n = 10^5` ke saath ye 10^5 ki jagah zyada se zyada 17 baar dekhta hai.

**Ye sahi kyun hai?** Invariant ki wajah se search pehla `i` lautata hai jahan `a[i] ≥ p`: loop khatam hone par `i` se pehle sab `< p` hai aur `i` se aage sab `≥ p`. `a[i - 1]` se baayein ka koi bhi stop `a[i - 1]` se zyada door hai, kyunki marks badhte hain aur sab `p` se neeche hain. `a[i]` se daayein ka koi bhi stop usi wajah se `a[i]` se zyada door hai. To sabse paas wala stop `a[i - 1]` ya `a[i]` hai, aur unke gaps ko `<=` se milaana sahi wala chunta hai, tie par chhota mark.

Ab lalchaane wale galat raaste.

Pehla hai sirf `lower_bound` par bharosa karna. Ye `p` par ya baad ka pehla stop deta hai, aur lagta hai "ye wahi stop hai jahan `p` hai". **Lekin ye galat jawab hai!** 20 wale insaan ke liye ye 37 lautata hai, jabki 15 kahin zyada paas hai. Aadhe samay sabse paas wala stop pehle wala hota hai. Seekh: lower bound **kram me ek jagah** dhoondhta hai, sabse paas wali value nahi. Baayein ke padosi ko phir bhi dekhna padta hai.

Doosra hai tie. `p - a[i - 1] < a[i] - p` likhna bhi utna hi sahi lagta hai, aur ye bina tie wale har test ko paas karta hai. Example 1 me -26 par ye -12 print karta hai. Tie ka niyam operator me rehta hai: `<=` tie baayein bhejta hai, `<` daayein.

Teesra hai Java ka `Arrays.binarySearch`. Jab value nahi hoti, ye insertion point nahi, `-(insertion point) - 1` lautata hai. Learner `if (i < 0) i = -i;` likhta hai aur `- 1` bhool jaata hai. Tab `i` 1 jagah zyada daayein hai, aur code galat 2 stops milata hai. Stops `0 10 20` aur `p = 4` par asli insertion point 1 hai, par `-i` 2 deta hai, to code 10 aur 20 milata hai aur 10 print karta hai, jabki 0 zyada paas hai. Apna lower bound likho, jaisa ye chapter kehta hai, aur ye masla khatam.

> **Note:** C++ `lower_bound` iterator lautata hai. Index ke liye `a.begin()` ghatao. `a[i]` padhne se pehle `i == n` check karo, aur `a[i - 1]` padhne se pehle `i == 0`. Ye 2 checks hi is problem ki poori edge-case sambhaal hain.

**C++: apna lower bound, phir 2 ummeedwar.**

```cpp
int lo = 0, hi = n;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] < p) lo = mid + 1;
    else hi = mid;
}
int i = lo;
long long ans;
if (i == n || (i > 0 && p - a[i - 1] <= a[i] - p)) ans = a[i - 1];
else ans = a[i];
```

Condition aise likhi hai ki `i == n` par `a[i]` kabhi nahi padha jaata: `||` `i == n` par ruk jaata hai. Aur `a[i - 1]` sirf tab padha jaata hai jab `i == n` (tab `i - 1 = n - 1` valid hai) ya `i > 0`.

**Java: wahi.**

```java
int lo = 0, hi = n;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] < p) lo = mid + 1;
    else hi = mid;
}
int i = lo;
long ans;
if (i == n || (i > 0 && p - a[i - 1] <= a[i] - p)) ans = a[i - 1];
else ans = a[i];
```

Dono marks ko 64-bit me rakhte hain. Java saare jawab ek `StringBuilder` me jama karke ek baar print karta hai, kyunki 10^5 alag `println` calls dheemi hain.

## Code likho

Agar search aur 2 ummeedwar saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya search `lo = 0` aur `hi = n` se shuru hota hai, taaki "end ke aage" mumkin ho?
- Kya `mid = lo + (hi - lo) / 2` hai, aur kya har branch `lo` ya `hi` hilaati hai?
- Kya `a[i]` padhne se pehle `i == n` sambhala gaya?
- Kya `a[i - 1]` padhne se pehle `i == 0` sambhala gaya?
- Kya tie `<=` ke saath `a[i - 1]` ko jaata hai?
- Kya print hui value mark hai, index nahi?
- Kya saare `q` jawab print hue, har line me 1, tez output ke saath?

[[code-tabs]]

Saare 5 programs har insaan ke liye wahi lower bound chalaate hain aur phir zyada se zyada 2 stops milaate hain. C++, Java aur C marks ko 64-bit integers me rakhte hain. JavaScript numbers yahan ki har value exact rakhte hain. Java `In` reader se padhta hai aur `StringBuilder` se print karta hai; C++ output ek string me banata hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har insaan ke liye range ko chhota hote dekhte hain.

[[visual:nearest-stop-dry-run]]

20 ke liye search 15, 60 aur 37 dekhta hai aur index 4 par rukta hai. -26 ke liye wo 15, -12 aur -40 dekhta hai aur index 1 par rukta hai, jahan tie `<=` se tay hota hai. 75 ke liye wo 15 aur 60 dekhta hai aur end ke aage nikal jaata hai, to aakhri stop jawab hai.

**Time complexity:** O(q · log n), aur stops padhne ke liye O(n). Har search `n + 1` jagahon ki range ko aadha karta hai, to `n = 10^5` ke liye lagbhag 17 kadam se zyada nahi. `q = 10^5` logon ke liye ye lagbhag 1.7 · 10^6 kadam hain, jabki brute force ke 10^10.

**Space complexity:** Stops ke liye O(n). Har search sirf kuch variables use karta hai.

Dilchasp observations:

- **Sorted list tak ki doori neeche jaati hai, phir upar.** To minimum wahan hai jahan list `p` ko paar karti hai, aur sirf 2 items jeet sakte hain.
- **Lower bound ek jagah hai, jawab nahi.** Kai "nearest", "floor" aur "ceiling" sawaal lower bound se shuru hote hain aur phir 1 jagah baayein dekhte hain.
- **2 sire hi edge cases hain.** `i == 0` aur `i == n` par hi out-of-range bugs chhupe hote hain.
- **Tie ka niyam 1 character hai.** `<=` ya `<` tay karta hai kaunsi taraf jeetegi.
- **Sorted kram muft ki jaankari hai.** Use use karke har insaan ke 10^5 checks 17 ban gaye.

Humne kaise test kiya:

- Brute force ne, jo har stop naapta hai, har chhota test check kiya.
- Bahut saare exact tie wale tests (stops even marks par, log unke beech ke odd mark par) `<=` ki jagah `<` pakadte hain.
- Jin tests me `p` se pehle wala stop zyada paas hai, wo sirf `lower_bound` padhne wala hal pakadte hain.
- Stops ki range ke bahar, dono taraf, khade log `i == 0` aur `i == n` check karte hain.
- Theek stops par khade log 0 ka gap check karte hain.
- -10^9 aur 10^9 wale marks negative values aur sabse bade gaps check karte hain.
- 10^5 logon wale tests check karte hain ki scan nahi, search use hua.

Aam galtiyan:

- Pehle wale stop ko check kiye bina `a[lower_bound]` print karna.
- `<` se tie bade mark ko dena.
- `i == n` par `a[i]` padhna, ya `i == 0` par `a[i - 1]`.
- Java ka `Arrays.binarySearch` use karna aur uske negative return ko galat padhna.
- Stop ke mark ki jagah uska index print karna.
- `hi = mid` ke saath `while (lo <= hi)` wala loop, jo `lo == hi` par hamesha ghoom sakta hai.

Is chapter ke related problems: `best-bid-under-budget` (sirf `p` par ya usse pehle ka stop: floor search), `roll-number-lookup` (kya `p` theek ek stop hai, aur kahan), aur `k-closest-stalls` (1 sabse paas wala stop nahi, balki `k` sabse paas wale, unhi 2 ummeedwaron se bahar ki taraf badhte hue).

Interview follow-ups:

- **Agar tie bade mark ko jaana chahiye?** `<=` ko `<` karo. Aur kuch nahi hilta.
- **Agar stops sorted nahi hain?** Ek baar O(n log n) me sort karo, phir har insaan ko pehle jaisa jawab do. Sirf 1 insaan ke liye, sort karne se ek O(n) scan behtar hai.
- **Agar din me stops khul aur band ho sakte hain?** Unhe balanced search tree (`std::set`, `TreeSet`) me rakho aur uska lower bound use karo; har badlaav aur har query O(log n).
- **Agar `k` sabse paas wale stops chahiye?** 2 ummeedwaron se shuru karke window bahar ki taraf badhao, ya window ki shuruaat binary search karo. Wo `k-closest-stalls` hai.
- **Agar road ek gola hai, ring road jaisa?** Jod ke paar ka gap bhi check karo: pehla aur aakhri stop us paar padosi hain.

**Revision card:** `i = lowerBound(a, p)`; ummeedwar `a[i - 1]` aur `a[i]`; `i == 0` aur `i == n` par 1 ummeedwar bachta hai; `p - a[i - 1] <= a[i] - p` par baayan jeet ta hai; har insaan O(log n).

**Sorted line par sabse paas wali value hamesha us jagah ke bagal me hoti hai jahan `p` daala jaata: wo jagah aadha-aadha karke dhoondho, phir har taraf 1 kadam dekho.**
