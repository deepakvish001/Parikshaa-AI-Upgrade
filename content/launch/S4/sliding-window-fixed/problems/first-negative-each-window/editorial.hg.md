## Samasya

**`n` ledger entries `a[1..n]` aur window length `k` di hai. `k` lagaatar entries ki har window ke liye uski pehli negative entry print karo (left se right padhte hue), ya 0 agar window me koi nahi hai.**

```
Input:
8 3
5 -2 7 -4 -1 6 3 8

Output:
-2 -2 -4 -4 -1 0
```

3 entries ki 6 windows hain. Pehli, `5 -2 7`, me 1 ghaata hai, -2. Doosri, `-2 7 -4`, me 2 ghaate hain, aur -2 pehle aata hai. Aakhri, `6 3 8`, me koi ghaata nahi, to use 0 milta hai. Hum har window ka 1 number print karte hain, 1 line par.

## Samasya samjho

Turant code par mat koodo. Pehle saaf karte hain ki kaunsi windows hain aur "pehla" ka matlab kya hai.

Window **`k` lagaatar entries** hai. 0-based indices ke saath, index `i` par **khatam** hone wali window `i - k + 1 .. i` hai. Pehli poori window `i = k - 1` par khatam hoti hai, aakhri `i = n - 1` par. To **`n - k + 1` windows** hain, aur hum theek utne numbers print karte hain. Example me `8 - 3 + 1 = 6`.

Window ke andar **"pehla" matlab sabse left**, sabse pehla din. Ye sabse chhota number nahi hai aur aakhri ghaata bhi nahi. Window `-1 -5` me jawab -1 hai: wo pehle aata hai, chahe -5 bada ghaata ho.

**Ghaata ek negative entry hai.** 0 wali entry shaant din hai, ghaata nahi. To `4 0` jaisi window 0 print karti hai kyunki usme koi ghaata nahi, aur us print hue 0 ka andar wale 0 se koi lena dena nahi.

Hal ka dhaancha, hal jaanne se pehle:

```
read a -> for every window: find its leftmost negative entry (or 0) -> print all answers on 1 line
```

> **Note:** Jab samasya "pehla" kahe, to poochho "kis hisaab se pehla?". Yahan position ke hisaab se, left se right. Jo solution sabse chhoti ya sabse nayi value chunta hai wo alag sawaal ka jawab deta hai aur phir bhi kai inputs par theek lagta hai.

### Input ke baare me sawaal

- Kitni entries? **1 se 2 · 10^5 tak.**
- Window kitni lambi? **1 se `n` tak.** `k = 1` par har entry apni window hai. `k = n` par 1 window hai.
- Ek entry kitni badi? **-10^9 se 10^9 tak.** Entry 32-bit `int` me aati hai, par safe aur simple rehne ke liye hum use 64-bit me padhte hain.
- Kya bilkul koi ghaata na ho, aisa ho sakta hai? **Haan.** Tab har window 0 print karti hai.

### Output ke baare me sawaal

- Kitne numbers? **Theek `n - k + 1`,** 1 line par, spaces se alag.
- Agar window me kai ghaate hon? **Sabse left wala print karo.**
- Output kitna bada ho sakta hai? **2 · 10^5 numbers tak.** C++ aur Java me line ko buffer me banao aur ek baar print karo; `endl` ya `System.out.print` se number dar number print karna dheema hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 8, k = 3`, entries `5 -2 7 -4 -1 6 3 8` → `-2 -2 -4 -4 -1 0`.

**Kyun ye example?** Ghaate aate hain aur phir chale jaate hain. -2 2 windows ka jawab hai aur phir use jawab rehna band karna hai. -4 bhi yahi karta hai. Aakhri window me koi ghaata nahi. Jo solution purane ghaate phenkna bhool jaata hai wo yahan fail hota hai.

**Example 2:** `n = 5, k = 2`, entries `-1 -5 4 0 -3` → `-1 -5 0 -3`.

**Kyun ye example?** Pehli window me 2 ghaate hain, -1 aur -5. Pehla -1 hai, sabse negative -5 hai, aur aakhri -5 hai. Sirf "pehla" -1 deta hai. Window `4 0` check karti hai ki 0 ghaata nahi hai.

**Example 3:** `n = 4, k = 4`, entries `1 2 3 4` → `0`.

**Kyun ye example?** `k = n` 1 window deta hai, aur usme koi ghaata nahi. Ye single-window case aur khaali jawab dono check karta hai.

Chalo Example 1 par index 0 se shuru karte hain aur har window ka jawab haath se dete hain:

```
index: 0  1  2  3  4  5  6  7
entry: 5 -2  7 -4 -1  6  3  8
```

- Window `0..2` = `5 -2 7`: left se chalo, 5 nahi, -2 haan. Jawab -2.
- Window `1..3` = `-2 7 -4`: -2 turant haan. Jawab -2.
- Window `2..4` = `7 -4 -1`: 7 nahi, -4 haan. Jawab -4.
- Window `3..5` = `-4 -1 6`: -4 haan. Jawab -4.
- Window `4..6` = `-1 6 3`: -1 haan. Jawab -1.
- Window `5..7` = `6 3 8`: koi ghaata nahi. Jawab 0.

Yahi shabdon me brute force hai: har window ke liye uske left sire se pehle ghaate tak chalo.

Observations:

- **Sirf ghaate maayne rakhte hain.** Positive aur 0 entries kabhi jawab nahi bantin.
- **Window ka jawab sabse left wala ghaata hai jiska index abhi uske andar hai.** Indices 1, 3 aur 4 ke ghaate, order me, akele umeedwaar hain.
- **Jab window right khiskti hai, uska left kinaara right khiskta hai.** Jo ghaata pehla tha wo left kinaare se gir sakta hai, aur tab order me agla ghaata pehla ban jaata hai.
- **Ghaate usi order me jaate hain jisme aaye.** Index 1 index 3 se pehle jaata hai, aur index 3 index 4 se pehle. Pehle aao, pehle jao: ye ek **queue** hai.

### Brute force

Seedha tareeka har window ko uske left sire se chalta hai.

```
for start = 0 to n - k:
    first = 0
    for j = start to start + k - 1:
        if a[j] < 0: first = a[j], stop
    print first
```

Ye saaf taur par sahi hai: ye har window ko left se right padhta hai aur pehle ghaate par rukta hai.

Ye kitna dheema hai? Jab ghaate aam hon, to chalna jaldi rukta hai aur ye tez hai. Par jab ghaate kam hon, to lagbhag har chalna poore `k` kadam jaata hai. Aisa ledger socho jisme sirf bilkul aakhri din ghaata hai. Tab `n - k + 1` windows me se har ek poori chali jaati hai, kul `(n - k + 1) · k` kadam. `k = n / 2` par ye lagbhag `n^2 / 4` hai, aur `n = 2 · 10^5` ke liye **10^10 kadam**. 1 ya 2 second ki limit ke liye ye bahut dheema hai. Hamare tests me theek aisa ledger hai, aur Java me brute force us par time se bahar ho jaata hai. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Jo brute force "aksar jaldi ruk jaata hai" use uske sabse bure input se aanka jaata hai, aam input se nahi. Poochho: kaunsa input jaldi rukna kabhi hone hi nahi deta? Yahan wo ledger hai jisme lagbhag koi ghaata nahi.

### Optimal

Observations se: umeedwaar ghaaton ke indices hain, order me, aur wo front se usi order me jaate hain jisme aaye. To chalo unhe ek **indices ki queue** me rakhte hain:

- Jab hum index `i` par pahunchein aur `a[i] < 0` ho, to `i` ko **peeche** push karo.
- Jab hum window `i - k + 1 .. i` ka jawab dein, to queue ka front sabse purana ghaata hai jo humein abhi yaad hai. Agar uska index **`i - k + 1` se chhota** hai, to wo window ke left me hai: use pop karo, aur naya front dekho. Dohraao.
- Ab front, agar hai, window ke andar hai, aur wahan ka sabse left ghaata hai, kyunki queue index ke order me hai. `a[front]` print karo. Agar queue khaali hai, to 0 print karo.

Hum values ke bajaye **indices** kyun rakhte hain? Kyunki ye jaanne ke liye ki ghaata window se nikal gaya ya nahi, hume pata hona chahiye ki wo **kahan** tha. Akeli value -2 nahi batati ki wo abhi andar hai ya nahi. Index ke saath test 1 comparison hai: `front < i - k + 1`.

Chalo drop ki seema check karte hain. `i` par khatam hone wali window `i - k + 1` se shuru hoti hai. `i - k + 1` ke barabar index **window ki pehli entry** hai, abhi andar, to use rehna chahiye. Sirf `i - k + 1` se strictly chhote indices jaate hain. `<=` likhne se ek aisa ghaata phenk diya jaayega jo abhi window me hai.

Chalo Example 1 ko queue ke saath chalte hain. Indices 0-based hain; queue indices rakhti hai.

- `i = 0`: `a[0] = 5`, ghaata nahi. Pehli window abhi poori nahi.
- `i = 1`: `a[1] = -2`, 1 push karo. Queue: `[1]`. Abhi poori nahi.
- `i = 2`: `a[2] = 7`. Window `0..2`. Front 1, 0 se chhota nahi, rehta hai. Jawab `a[1] = -2`.
- `i = 3`: `a[3] = -4`, 3 push karo. Queue: `[1, 3]`. Window `1..3`. Front 1, 1 se chhota nahi, rehta hai. Jawab -2.
- `i = 4`: `a[4] = -1`, 4 push karo. Queue: `[1, 3, 4]`. Window `2..4`. Front 1, 2 se chhota hai: pop. Queue `[3, 4]`. Front 3 rehta hai. Jawab -4.
- `i = 5`: `a[5] = 6`. Window `3..5`. Front 3 rehta hai. Jawab -4.
- `i = 6`: `a[6] = 3`. Window `4..6`. Front 3, 4 se chhota hai: pop. Queue `[4]`. Jawab -1.
- `i = 7`: `a[7] = 8`. Window `5..7`. Front 4, 5 se chhota hai: pop. Queue khaali. Jawab 0.

Hum `-2 -2 -4 -4 -1 0` print karte hain, haath wale jaisa hi.

Ye kitna tez hai? Andar wala `while` 1 window ke liye kai baar pop kar sakta hai, to ye dheema lag sakta hai. Par poore run me **har index zyada se zyada ek baar push aur zyada se zyada ek baar pop hota hai**. To saare pops milakar zyada se zyada `n` hain. Bahar ke loop ke `n` kadam jodo, aur kul O(n) hai. "Har kadam ke pops nahi, kul pops gino" wala ye tark yaad rakhne layak hai; ye har queue aur stack trick me wapas aata hai.

**Ye sahi kyun hai?** Jab hum window `i - k + 1 .. i` ka jawab dete hain, queue badhte order me `i` tak ke har us ghaate ka index rakhti hai jo pop nahi hua. Hum sirf `i - k + 1` se chhote indices pop karte hain, jo is window aur har baad wali window ke bahar hain, kyunki windows sirf right khiskti hain. To pops ke baad queue me theek window ke andar ke ghaaton ke indices hain, order me, aur front sabse left wala hai.

Ab lalchaane wale galat mod.

Pehla hai **sirf sabse naya ghaata yaad rakhna**. Ye kifaayati lagta hai: 1 variable, `last`, jo `a[i] < 0` hone par update hota hai. Ye 1 ghaate wali windows ko bilkul sahi sambhaalta hai. **Par ye galat jawab deta hai!** Example 1 par window `-2 7 -4` me 2 ghaate hain, aur `last` index 3 rakhta hai, to ye -2 ke bajaye -4 print karta hai. Seekh: 1 variable sirf "sabse naya" bata sakta hai; "sabse purana jo abhi andar hai" ke liye saare umeedwaar order me chahiye.

Doosra hai **push karna par kabhi pop nahi karna**. Code queue rakhta hai, `a[front]` print karta hai, aur pehli kuch windows ke liye sahi hai. Example 1 par ye har window ke liye -2 print karta hai, kyunki index 1 kabhi front se nahi jaata. Window `6 3 8` ko 0 ke bajaye -2 milta hai. Drop step hi window ka poora matlab hai: jo bahar jaata hai use bahar jaana hi chahiye.

Teesra hai window ki **sabse chhoti entry print karna**. "Pehla negative" aur "sabse negative" milte julte lagte hain, aur Example 1 par 6 me se 5 windows me ek jaise hain. Example 2 par window `-1 -5` -1 ke bajaye -5 deti hai. Theek niyam ke liye statement padho, aur aisi window se test karo jisme 2 ghaate badhte size me hon.

> **Note:** Drop test `front < i - k + 1` hai, strictly chhota. Ise window ke apne pehle index par check karo: `front = i - k + 1` andar hai aur use rehna chahiye.

**C++: ghaaton ke indices ka ek `deque<int>`, aur 1 output string.**

```cpp
deque<int> neg;
string out;
for (int i = 0; i < n; i++) {
    if (a[i] < 0) neg.push_back(i);
    if (i >= k - 1) {
        while (!neg.empty() && neg.front() < i - k + 1) neg.pop_front();
        long long first = neg.empty() ? 0 : a[neg.front()];
        if (i > k - 1) out += ' ';
        out += to_string(first);
    }
}
cout << out << "\n";
```

Line ek baar banti hai aur ek baar print hoti hai. 2 · 10^5 numbers ke saath ye maayne rakhta hai: `endl` ke saath kai chhote writes har baar flush karenge.

**Java: ek `ArrayDeque<Integer>` aur ek `StringBuilder`.**

```java
ArrayDeque<Integer> neg = new ArrayDeque<>();
StringBuilder out = new StringBuilder();
for (int i = 0; i < n; i++) {
    if (a[i] < 0) neg.addLast(i);
    if (i >= k - 1) {
        while (!neg.isEmpty() && neg.peekFirst() < i - k + 1) neg.pollFirst();
        long first = neg.isEmpty() ? 0 : a[neg.peekFirst()];
        if (i > k - 1) out.append(' ');
        out.append(first);
    }
}
System.out.println(out);
```

`peekFirst()` ek `Integer` lautata hai, aur use `<` se `int` se compare karne par wo unbox hota hai, jo theek hai. 2 `Integer` objects ko `==` se compare karna theek nahi hoga: hamesha `<`, `>` ya `.equals` se compare karo.

## Code likho

Agar queue ki tasveer saaf hai, to code chhota hai. Pehle sanity checks:

- Kya queue **indices** rakhti hai, values nahi?
- Kya ghaata peeche sirf tab push hota hai jab `a[i] < 0`, taaki 0 ghaata na ho?
- Kya pehla jawab `i = k - 1` par diya jaata hai, aur aakhri `i = n - 1` par?
- Kya drop test `front < i - k + 1` hai, strictly chhota?
- Kya khaali queue ka jawab 0 hai?
- Kya poori line buffer me banke ek baar print hoti hai?

[[code-tabs]]

Saare 5 programs har ghaate ka index peeche push karte hain, har jawab se pehle window ke left wale front indices pop karte hain, aur `a[front]` ya 0 print karte hain. C aur JavaScript deque ke bajaye `head` pointer wala saada array use karte hain: front pop karna bas `head++` hai, aur kyunki har index ek baar push hota hai, array ko `n` se zyada khaanon ki zaroorat nahi.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki queue peeche badhti hai aur aage se ghatti hai.

[[visual:first-loss-dry-run]]

Indices 1, 3 aur 4 queue me judte hain jaise unke ghaate aate hain. Index 1 tab jaata hai jab window 2 se shuru hoti hai, index 3 jab wo 4 se shuru hoti hai, aur index 4 jab wo 5 se shuru hoti hai. Fronts -2, -2, -4, -4, -1 dete hain, aur khaali queue 0 deti hai.

**Time complexity:** O(n). Har index zyada se zyada ek baar push aur ek baar pop hota hai, aur har window 1 extra check karti hai. `n = 2 · 10^5` ke liye ye 10^6 kadam se kam hai, jabki lagbhag bina ghaate wale ledger par brute force 10^10.

**Space complexity:** Sabse bure case me queue ke liye O(n), jab har entry ghaata ho. Output line bhi O(n) hai.

Dilchasp observations:

- **Jab jaanna ho ki kuch nikal gaya ya nahi, to positions rakho, values nahi.** Window ka kinaara ek position hai.
- **Jo cheezein aane ke order me jaati hain wo queue me rehti hain.** Sabse purana ghaata pehle jaata hai.
- **`for` ke andar `while` bhi kul milakar O(n) ho sakta hai.** Gino ki har item kitni baar pop ho sakta hai.
- **"Pehla", "sabse chhota" aur "aakhri" 3 alag niyam hain.** Tests me aisi window chahiye jahan ye alag hon.
- **"Koi nahi" ke liye 0 print hota hai, aur 0 ek possible entry bhi hai.** Yahan ye safe hai, kyunki 0 kabhi ghaata nahi, to print hua 0 hamesha "koi ghaata nahi" hai.

Humne kaise test kiya:

- Brute force ne, har window chal kar, har chhota test check kiya.
- Alag size ke 2 ya zyada ghaaton wali windows "aakhri ghaata" aur "sabse negative" pakadti hain.
- Jis ledger ka akela ghaata pehli entry hai wo kabhi pop na karne wali queue pakadta hai.
- Jis ledger ka akela ghaata aakhri entry hai wo brute force se lagbhag 10^10 kadam chalwata hai.
- 0 se bhare ledgers check karte hain ki 0 ghaata nahi hai.
- `k = 1`, `k = n` aur size 10^9 ki entries seemaayein aur number format check karti hain.

Aam galtiyan:

- Sirf sabse naya ghaata rakhna.
- Purane indices kabhi pop na karna.
- Sabse negative entry print karna.
- `<=` se pop karna, jo window ki apni pehli entry phenk deta hai.
- Queue me values rakhna, jisse drop test namumkin ho jaata hai.
- 0 ko ghaata maanna.
- Har baar flush ke saath number dar number print karna.

Is chapter ke related problems: `min-recolor-k-run` (ek andar, ek bahar se rakhi gayi window ginti), `window-all-distinct-count` (aisi window jise ginti ke bajaye frequency table chahiye), aur `window-sums-printout` (ek aur problem jo har window ka 1 jawab print karti hai).

Interview follow-ups:

- **Agar har window ka aakhri ghaata chahiye?** Tab 1 variable kaafi hai: sabse naye ghaate ka index, sahi agar wo kam se kam `i - k + 1` ho.
- **Agar har window ki sabse negative entry chahiye?** Tab saadi queue kaafi nahi; badhte value order me ek deque rakho, jo sliding minimum hai.
- **Agar sawaal khiskti windows ke bajaye koi bhi range `l..r` ho?** Right se left `nextNeg[i]` pehle se nikaalo, `i` ya uske baad ka pehla ghaata. Tab jawab `a[nextNeg[l]]` hai agar `nextNeg[l] ≤ r`, warna 0. Ye hamari samasya bhi bina queue ke hal kar deta hai.
- **Agar memory tang ho?** `nextNeg` wala idea ya ek single pointer jo agle ghaate tak aage chalta hai, input ke alawa O(1) extra space ke saath O(n) me kaam karta hai.
- **Agar entries stream me aayein aur tum sab store na kar sako?** Queue ko sirf current window ke andar ke ghaate chahiye, zyada se zyada `k`.

**Revision card:** ghaaton ke indices ki queue, sabse purana aage; jab `a[i] < 0`, `i` push karo; `i` par khatam hone wali window ke liye, jab tak `front < i - k + 1` pop karo; jawab `a[front]` ya 0; har index ek baar andar aur ek baar bahar, O(n).

**Jab sabse purana umeedwaar jawab ho aur umeedwaar left se expire hon, to unki positions queue me rakho, jo gir gaya use pop karo, aur front padho.**
