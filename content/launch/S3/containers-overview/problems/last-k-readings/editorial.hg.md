## Samasya

**`n` readings me se har ek ke baad aakhri `k` readings ka sum print karo, ya jab tak `k` se kam readings hain tab tak ab tak ki saari readings ka sum.**

```
Input:
6 3
5 2 8 1 0 4

Output:
5
7
15
11
9
5
```

Pehli 3 lines ab tak ka sab kuch jodti hain: 5, phir 5 + 2 = 7, phir 5 + 2 + 8 = 15. Reading 4 hai 1. Window me sirf 3 readings reh sakti hain, isliye sabse purani, 5, ko jaana padta hai: 2 + 8 + 1 = 11. Phir 2 jaata hai aur 0 aata hai: 8 + 1 + 0 = 9. Phir 8 jaata hai aur 4 aata hai: 1 + 0 + 4 = 5.

## Samasya samjho

Turant code par mat koodo. Ye ek seedha "kuch numbers jodo" wala kaam lagta hai. Mazedaar hissa ye hai ki unhe baar baar kaise jodein bina ek hi kaam do baar kiye.

Statement ko tod kar dekho:

- **Readings ek ek karke aati hain.** Har ek ke baad ek line print karni hai. To kul `n` lines print hoti hain.
- **Screen ek window dikhati hai.** Window aakhri `k` readings hai. Nayi reading aati hai to window me jud jaati hai.
- **Window ki size ki seema hai.** Jab usme `k` readings ho jaati hain, har nayi reading sabse purani ko bahar dhakel deti hai.
- **Shuru me window bhari nahi hoti.** Pehli `k − 1` readings tak kuch nahi nikalta. Bas ab tak ka sab jodte hain.

Hal pata nahi, par dhaancha pata hai:

```
for each reading:
    put it in the window
    if the window is too big, take out the oldest reading
    print the sum of the window
```

Is tasveer ka ek naam hai. Fixed size ki window jo list par ek ek kadam khiskti hai, use **sliding window** kehte hain. Aage ke chapters ise bahut use karte hain. Yahan hum iska sabse simple roop dekhte hain.

> **Note:** Interview me window ka aakaar bol kar batao: "naye items ek sire par judte hain, purane doosre sire se nikalte hain". Ye ek line hi bata deti hai ki kaunsa container lena hai. Jo items peeche judte hain aur aage se nikalte hain, wo ek **queue** banate hain.

### Input ke sawaal

- Kitni readings? **1 se 10^5 tak.**
- `k` kitna bada? **1 se n tak.** To `k = 1` (sirf sabse nayi reading) aur `k = n` (kabhi kuch nahi nikalta) dono allowed hain.
- Ek reading kitni badi? **0 se 10^9 tak.** Ek reading 32-bit `int` me aa jaati hai, jiski seema 2147483647 hai.
- Kya reading 0 ho sakti hai? **Haan.** Baadal wale minute me energy nahi banti. 0 bhi ek reading hai. Wo window me ek jagah leti hai.

### Output ke sawaal

- Ek line kitni badi ho sakti hai? **k · 10^9 tak.** k = 10^5 par ye 10^5 · 10^9 = 10^14 hai. Ye 2147483647 se bahut aage hai. **To sum ke liye 64-bit type chahiye**, bhale hi har reading `int` me aa jaaye.
- Output kitna hai? **`n` lines.** Hum unhe ek string me banate hain aur ek baar print karte hain.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote examples haath se karte hain.

**Example 1:** `n = 6`, `k = 3`, readings `5 2 8 1 0 4` → `5 7 15 11 9 5`.

**Kyun ye example?** Isme dono hisse dikhte hain. Pehli 3 readings tak window bhar rahi hoti hai, aur kuch nahi nikalta. Reading 4 se har nayi reading 1 purani reading ko bahar karti hai.

**Example 2:** `n = 4`, `k = 3`, readings `1000000000 1000000000 1000000000 7` → `1000000000 2000000000 3000000000 2000000007`.

**Kyun ye example?** Har reading `int` me aati hai, par 3 milkar 3000000000 banati hain. 32-bit sum line 3 par toot jaata hai. Phir 10^9 nikalta hai aur 7 aata hai: 10^9 + 10^9 + 7 = 2000000007.

**Example 3:** `n = 4`, `k = 1`, readings `6 0 0 9` → `6 0 0 9`.

**Kyun ye example?** `k = 1` par window me bas 1 reading rehti hai. Har nayi reading pichhli ko turant bahar kar deti hai. To har line khud reading hi hai. Ye sabse chhoti window hai, aur "kab hataayein" wale rule ki galtiyan pakadti hai.

Example 1 ko phir dekho, aur lagaatar 2 windows ko milao. Reading 4 ke baad window `2 8 1` hai, sum 11. Reading 5 ke baad `8 1 0` hai, sum 9. Kya badla? 2 aage se nikla. 0 peeche juda. Beech wala `8 1` bilkul nahi badla.

Observations:

- Ek line se agli line tak **zyada se zyada 2 readings badalti hain**: 1 peeche judti hai, aur window bhar jaane ke baad 1 aage se nikalti hai.
- Jo reading nikalti hai wo hamesha window ki **sabse purani** hoti hai. Jo judti hai wo hamesha **sabse nayi**.
- To naya sum = purana sum, plus judne wali reading, minus nikalne wali reading: 11 + 0 − 2 = 9. Aur kuch dobara jodne ki zaroorat nahi.

### Brute force

Seedha tareeka: har reading ke baad window ko shuru se jodo.

```
for i from 0 to n - 1:
    start = max(0, i - k + 1)
    s = 0
    for j from start to i:
        s += a[j]
    print s
```

Ye saaf taur par sahi hai. Ye wahi karta hai jo statement kehta hai. Par kitna kaam hai?

Line `i` `min(i + 1, k)` readings jodti hai. Jab `k` bada ho, zyada tar lines lagbhag `k` readings jodti hain. To kul lagbhag `n · k` jod. `n = k = 10^5` par line `i` `i + 1` readings jodti hai, aur kul 1 + 2 + … + 10^5 hai, yani lagbhag 10^10 / 2 = 5 · 10^9. Ye C++ me kai seconds hai aur Python me bahut zyada. Time limit 1 second hai.

Brute force phir bhi kaam ka hai. Ye chhota hai, to chhote tests par is par bharosa kar sakte hain, aur isse hum tez hal ko jaanchte hain.

### Optimal

Observation batata hai kya karna hai. Sum ko 1 variable, `total`, me rakho. Reading jude to use jodo. Reading nikle to use ghatao. Ab har kadam O(1) hai, `k` chahe jitna ho.

Par nikalne wali reading ghatane ke liye pata hona chahiye ki wo kaunsi hai. To window ki readings yaad rakhni padengi, usi order me jisme wo aayi. Aur us yaad par 2 operations chahiye:

- **peeche jodo** (sabse nayi reading judti hai),
- **aage se hatao** (sabse purani reading nikalti hai).

Yahin container ka chunav maayne rakhta hai. Chalo is chapter ke options dekhte hain.

- **`vector` (C++) ya `ArrayList` (Java).** Peeche jodna amortised O(1) hai. Par aage se hatana, `v.erase(v.begin())` ya `list.remove(0)`, baaki har item ko 1 jagah left khiskata hai. Ye har removal par O(k) hai. k = 10^5 par hum phir lagbhag 5 · 10^9 steps par aa gaye. Galat auzaar.
- **`deque` (C++).** `push_back` aur `pop_front` dono O(1) hain. Ye fixed-size blocks se bana hai, isliye aage se hatane par bas ek start marker khiskta hai. Sahi auzaar.
- **`ArrayDeque` (Java).** `addLast` aur `pollFirst` amortised O(1) hain. Ye ek circular array hai: front bas ek index hai jo aage badhta hai. Sahi auzaar.
- **`LinkedList` (Java).** Ye bhi peeche jodta aur aage se O(1) me hatata hai. Par har reading ke liye 1 node object banata hai, jo memory leta hai aur us par chalna dheema hai. `ArrayDeque` yahi kaam tez karta hai.

> **Note:** "Kaunsa container?" ka matlab hai "kaunse operations, aur kitni baar?" Yahan operations hain peeche push aur aage se pop, dono n baar. Wo container lo jisme dono O(1) hon. C++ me wo `deque` hai; Java me `ArrayDeque`.

To har reading `x` ka plan:

1. `x` ko window ke peeche push karo. `x` ko `total` me jodo.
2. Agar ab window me `k` se zyada readings hain, front wali reading `old` pop karo. `old` ko `total` se ghatao.
3. `total` print karo.

Chalo Example 1 par `k = 3` ke saath jaanchte hain:

| reading | push ke baad window | 3 se zyada? | nikli | total | print |
|---|---|---|---|---|---|
| 5 | 5 | nahi | koi nahi | 5 | 5 |
| 2 | 5 2 | nahi | koi nahi | 7 | 7 |
| 8 | 5 2 8 | nahi | koi nahi | 15 | 15 |
| 1 | 5 2 8 1 | haan | 5 | 11 | 11 |
| 0 | 2 8 1 0 | haan | 2 | 9 | 9 |
| 4 | 8 1 0 4 | haan | 8 | 5 | 5 |

Har line match karti hai. Har reading theek ek baar push hoti hai aur zyada se zyada ek baar pop. To saare `n` kadam milkar zyada se zyada 2n container operations karte hain.

Ab lalchaane wala galat mod. Bahut log size check aise likhte hain:

```cpp
window.push_back(x);
total += x;
if ((int)window.size() >= k) {   // "the window is full, so make room"
    total -= window.front();
    window.pop_front();
}
```

Sunne me theek lagta hai: window bhar gayi to sabse purani hatao. **Lekin ye galat jawab deta hai!** Dekho Example 1 me `k = 3` ke saath kya hota hai. 8 push karne ke baad window `5 2 8` hai, size 3. Check `3 >= 3` true hai, to 5 turant hat jaata hai. Screen 15 ki jagah 2 + 8 = 10 dikhati hai. Window me kabhi 2 se zyada readings nahi rehti. Aam taur par ye sirf aakhri `k − 1` rakhta hai. `k = 1` par sabse bura: har reading aate hi hat jaati hai, aur har line 0 hai. Example 3 `6 0 0 9` ki jagah `0 0 0 0` print karta hai.

Theek karna hai to sirf tab hatao jab window me **zyada** readings hon: push ke baad pop karo agar size `k` se **bada** hai. Tab print ke waqt window me theek `k` readings hoti hain, ya shuru me kam.

**Rule sahi hai, iska saboot.** Reading `i` (1 se ginti) se pehle maan lo window me aakhri `min(i − 1, k)` readings hain aur `total` unka sum hai. Hum reading `i` push karte hain. Ab usme `min(i − 1, k) + 1` readings hain. Agar ye zyada se zyada `k` hai, pop nahi hota, aur window saari `i` readings hai, jo `i ≤ k` par chahiye. Agar ye `k + 1` hai, hum sabse purani pop karte hain, aur window aakhri `k` readings hai. Dono haal me reading `i` ke baad baat phir sach hai, aur `total` theek utna badla jitni readings judi aur nikli. Shuru me window khaali hai aur `total = 0`, to induction se har print hui line sahi hai.

Doosra galat mod type ka hai. Java me pehla draft aksar `int total = 0;` hota hai. Example 2 dikhata hai dikkat. 10^9 ki 3 readings ke baad asli sum 3000000000 hai. `int` 2147483647 par ruk jaata hai. Java error nahi deta. Wo ghoom jaata hai: 3000000000 − 2^32 = 3000000000 − 4294967296 = −1294967296. Screen negative energy dikhati hai.

Seema bilkul saaf hai: 10^9 + 10^9 + 147483647 = 2147483647 abhi bhi aata hai. 10^9 + 10^9 + 147483648 = 2147483648 seema se ek aage hai. Hamare tests me dono hain.

C++ me overflow hone wala `int` **undefined behaviour** hai. Zyada tar machines par ye Java ki tarah hi ghoomta hai, par compiler kuch bhi kar sakta hai. C++ me `long long total` aur Java me `long total` lo. Har reading `int` reh sakti hai, kyunki ek reading zyada se zyada 10^9 hai.

> **Note:** "Kya har value aati hai?" aur "kya sum aata hai?" 2 alag sawaal hain. Yahan har value 32 bits me aati hai, par sum ko 64 chahiye. Hamesha dono poochho.

**Python aur JavaScript ka kya?** Python integers kabhi overflow nahi hote, aur `collections.deque` `append` aur `popleft` O(1) me deta hai. Saadi list aur `pop(0)` mat lo: wo har item khiskata hai, bilkul `erase(begin())` ki tarah. JavaScript arrays me `shift()` hai, par wo bhi worst case me O(k) hai. JavaScript reference saari readings 1 array me rakhta hai aur kuch hatane ki jagah ek `head` index aage badhata hai. Sabse bada sum 10^14 hai, 2^53 se neeche, to `Number` bilkul sahi rehta hai.

**Aur C?** C me deque nahi hai. C reference `k` slots ki ek **ring** use karta hai. Reading `i` slot `i % k` me jaati hai. Jo reading wo overwrite karti hai wo theek `k` kadam pehle aayi thi, to wahi nikalni chahiye. `ArrayDeque` andar yahi idea use karta hai.

## Code likho

Plan saaf ho to code chhota hai. Pehle sanity checks:

- Kya window **deque** (C++) ya **ArrayDeque** (Java) hai, index 0 se hatane wala `vector` ya `ArrayList` nahi?
- Kya pop ki shart **size > k** hai, push ke baad check?
- Kya `total` **long long** (C++) ya **long** (Java) hai?
- Kya code pop ki hui reading ghatata hai, aur push ki hui jodta hai, dono theek ek baar?
- Kya input tez padha ja raha hai? 10^5 numbers ho sakte hain. C++ reference poora input 1 `fread` se padhta hai. Java reference `DataInputStream` se bytes padhta hai aur `Scanner` se bachta hai, jo dheema hai.
- Kya output ek string me banakar ek baar print ho raha hai?

[[code-tabs]]

C++ aur Java code line by line milte hain. Java me `ArrayDeque<Integer>` boxed `Integer` objects rakhta hai, kyunki Java collections saada `int` nahi rakh sakti. 10^5 readings ke liye ye theek hai. `pollFirst()` ek `Integer` deta hai, aur Java use hamare liye `int old` me unbox karta hai. C++ me `deque<int>` saade numbers apne blocks me rakhta hai, bina boxing ke.

> **Note:** `ArrayDeque` `null` nahi leta. Yahan har reading asli number hai, to isse farak nahi padta, par jab aise objects rakho jo gayab ho sakte hain tab ye yaad rakhna.

## Jaancho aur seekho

Chalo code ko readings `4 1 7 2 5` aur `k = 3` par chalate hain. Hum window, total aur screen dekhte hain.

[[visual:window-dry-run]]

Window `4 1 7` tak bharti hai, total 4, phir 5, phir 12. Reading 2 window ko 4 items lamba karti hai, to 4 nikalta hai: 12 + 2 − 4 = 10. Reading 5 yahi 1 ke saath karti hai: 10 + 5 − 1 = 14. Screen `4 5 12 10 14` dikhati hai.

**Time complexity:** O(n). Har reading ek baar push aur zyada se zyada ek baar pop hoti hai, aur deque par dono O(1) hain. Sum har reading par O(1) badalta hai. Brute force se milao: O(n · k), worst case me lagbhag 5 · 10^9 jod.

**Space complexity:** window ke liye O(k), plus output string ke liye O(n).

Dilchasp observations:

- **Hum kabhi window nahi jodte.** Hum bas ek running total rakhte hain aur har kadam 2 numbers se use badalte hain.
- **Container operations se nikalta hai.** "Peeche jodo, aage se hatao" ek queue hai, aur `deque` / `ArrayDeque` dono O(1) me karte hain.
- **Pop ka rule "zyada" ke baare me hai, "bhari" ke baare me nahi.** Bhari window hi to wo hai jo print karni hai.

Humne kaise test kiya:

- Brute force, jo har window shuru se jodta hai, ne saare chhote tests jaanche.
- `k = 1` aur `k = n` wale tests window size ke dono sire jaanchte hain.
- Jin tests me sum theek 2147483647, aur theek 2147483648 hai, wo 32-bit seema jaanchte hain. Jin tests me har reading 10^9 ke paas hai wo sum ko 5 · 10^13 tak le jaate hain.
- `n = k = 10^5` wale bade tests brute force ko lagbhag 5 · 10^9 jod banate hain, to jo bhi hal window dobara jodta hai uska time khatam ho jaata hai.

Aam galtiyan:

- Har line ke liye aakhri `k` readings dobara jodna.
- `vector` ya `ArrayList` ke aage se hatana, jo har removal par O(k) hai.
- Size `k` tak pahunchne par pop karna, `k` paar karne par nahi.
- `int` total.
- Galat reading ghatana, jaise sabse purani ki jagah sabse nayi.

Is chapter ki related problems: `rotate-the-queue` (ek queue jisme items aage se nikalte hain aur phir peeche judte hain) aur `two-ended-line` (dono siron se use hone wala deque).

Interview follow-ups:

- **Agar screen sum ki jagah average dikhaye to?** `total` ko window size se bhaag do, jo reading `i` ke baad `min(i, k)` hai. `total` ko integer rakho aur sirf print ke waqt bhaag do, taaki rounding error jama na ho.
- **Agar window "aakhri 10 minute" ho aur readings alag alag samay par aayein to?** Deque me pairs `(time, reading)` rakho. Print se pehle, jab tak front ka time bahut purana hai, front se pop karte raho. Har pair abhi bhi ek baar push aur ek baar pop hota hai, to ye abhi bhi O(n) hai.
- **Agar aakhri `k` readings ka sum sirf ek baar, aakhir me chahiye to?** Tab deque ki zaroorat hi nahi. List ke aakhri `k` items O(k) me jod lo.
- **Agar readings ke beech `k` badle to?** Agar `k` sirf badhta hai, window ke pakadne tak kuch nahi nikalta. Agar ghat sakta hai, `while` loop me front se pop karte raho jab tak size naye `k` se zyada na ho.

**Revision card:** deque / ArrayDeque, peeche push karo aur jodo, size `k` paar kare to front pop karo aur ghatao, 64-bit total, O(n).

**Window ko dobara mat jodo. Ek running total rakho, 1 reading peeche se andar aur 1 reading aage se bahar jaane do, aur har line O(1) ki padti hai.**
