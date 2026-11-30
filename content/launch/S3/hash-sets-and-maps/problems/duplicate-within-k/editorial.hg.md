## Samasya

**`n` scan hue pass numbers aur ek doori `k` di hai; wo pehla scan `j` dhoondho jiska pass kisi `i` par bhi scan hua ho aur `j − i ≤ k` ho; YES aur pair print karo, ya NO.**

```
Input:
8 2
42 17 63 42 17 17 63 8

Output:
YES
5 6
```

Pass 42 scans 1 aur 4 par aata hai, par dono 3 scans door hain, `k = 2` se zyada. Scans 2 aur 5 par pass 17 bhi 3 door hai. Phir pass 17 scan 6 par dobara aata hai, scan 5 ke sirf 1 scan baad. Ye pehla paas wala repeat hai, to jawab pair 5 6 hai.

## Samasya samjho

Turant code par mat koodo. Chalo statement dheere padhte hain aur har shabd ko exact banate hain.

Statement ko tod kar dekho:

- **Pair matlab same pass ke 2 scans `i < j`.** Scans 1 se number kiye gaye hain, usi order me jisme wo hue.
- **"Paas" matlab `j − i ≤ k`.** Theek `k` ki doori ginti hai. `k + 1` ki doori nahi.
- **Hume sabse chhote `j` wala pair chahiye.** Ye wo pehla pal hai, jab scans aa rahe hon, jab guard chilla sake "ye pass abhi abhi use hua tha!".
- **Agar koi paas wala pair nahi, to jawab NO hai.**
- **Pass numbers 10^6 tak jaate hain, aur scans 10^5 tak hain.** Zyada tar passes shayad sirf ek baar scan hon.

Ek sawaal abhi khula hai: agar sabse chhote `j` ke liye kai `i` chalein, to kaunsa `i` print karein? Chalo saabit karte hain ki aisa kabhi nahi hota. Maan lo sabse chhote `j` ke 2 partners `i1 < i2 < j` hain, dono same pass ke aur dono me `j − i ≤ k`. Tab `i1` aur `i2` bhi same pass ke 2 scans hain, aur `i2 − i1 < j − i1 ≤ k`. To `(i1, i2)` ek paas wala pair hai jo `i2` par khatam hota hai, `j` se pehle. Ye "`j` sabse chhota hai" ke khilaaf hai. To sabse chhote `j` ka theek 1 partner `i` hai, aur jawab unique hai.

Hal pata nahi, par dhaancha pata hai:

```
read the scans in order -> for each scan, ask a question about the past -> stop at the first YES
```

> **Note:** Jab problem kahe "wo pehla pal jab kuch hota hai", to input order me ghoomo aur jaise hi wo ho, ruk jao. Har pair dhoondh kar phir sabse achha chunne ki zaroorat nahi.

### Input ke sawaal

- Kitne scans? **1 se 10^5 tak.**
- `k` kitna bada? **1 se `n` tak.** `k = n` ke saath koi bhi repeat paas hai.
- Pass number kitna bada? **1 se 10^6 tak.** Ye `int` me aata hai. Hum sirf pass numbers compare karte hain aur scan indexes ghataate hain, jo zyada se zyada 10^5 hain, to kuch overflow nahi hota.

### Output ke sawaal

- 1 line par **YES** aur agli line par `i j`, ya akela **NO**.
- `i` aur `j` 1 se shuru hone wale scan numbers hain.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain.

**Example 1:** `n = 8`, `k = 2`, scans `42 17 63 42 17 17 63 8` → `YES`, `5 6`.

**Kyun ye example?** Pehle paas wale repeat se pehle isme aise repeats hain jo bahut door hain (42 aur 17, dono 3 scans door). Jo program doori check kiye bina har repeat par YES kahe, wo yahan galat pair print karta hai.

**Example 2:** `n = 7`, `k = 3`, scans `5 9 1 2 5 8 5` → `YES`, `5 7`.

**Kyun ye example?** Pass 5 3 baar aata hai: scans 1, 5 aur 7 par. Scans 1 aur 5 4 door hain, bahut door. Scans 5 aur 7 2 door hain, paas. Ye dekhne ke liye scan 7 ko scan 5 se milana hoga, **sabse haal** ki copy se, scan 1 se nahi, jo pehli copy hai. Ye example tay karta hai ki hum kaunsa index yaad rakhein.

**Example 3:** `n = 6`, `k = 2`, scans `3 1 4 3 1 4` → `NO`.

**Kyun ye example?** Har pass repeat hota hai, aur har repeat theek 3 scans door hai, jo `k + 1` hai. To jawab NO hai. `k = 3` ke saath jawab YES, `1 4` hota, kyunki theek `k` ki doori ginti hai. Ye example `≤` ki jagah likhe `<` ko pakadta hai.

Example 2 me humne haath se kya kiya? Har scan par humne poocha: "Ye pass maine aakhri baar kab dekha?" Scan 5 par aakhri 5 scan 1 par tha: 4 door, bahut door. Phir humne yaad update ki: aakhri 5 ab scan 5 par hai. Scan 7 par aakhri 5 scan 5 par tha: 2 door, paas. Ruko.

Observations:

- Scan `j` ke liye sirf ek pehle ki copy maayne rakhti hai: **sabse paas** wali, same pass ka sabse haal ka scan.
- Kyun? Baaki har pehle ki copy aur door hai. Agar sabse paas wali copy `k` se zyada door hai, to saari hain. Agar koi copy `k` ke andar hai, to sabse paas wali bhi hai, kyunki uski doori sabse chhoti hai.
- To har pass ke liye hume sirf 1 number yaad rakhna hai: uske aakhri scan ka index. Ye pass number se last index tak ka hash map hai.
- Scan `j` check karne ke baad hum `j` ko uske pass ka naya last index store karte hain, taaki us pass ka agla scan `j` se mile.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par poora bharosa ho. `j` ko left se right ghumao. Har `j` ke liye har pehle wala `i` check karo. Jis pehle `j` ka paas wala partner ho, wahi jawab hai.

```
for j = 1 to n:
    for i = 1 to j - 1:
        if pass[i] == pass[j] and j - i <= k:
            print YES, i, j
            stop
print NO
```

Ye saaf sahi hai; ye `j` ke order me har pair try karta hai. Par ye dheema hai. Jab koi pass repeat na ho, to ye har pair try karta hai: `n = 10^5` ke liye lagbhag n^2 / 2 = 5 · 10^9 checks.

Ek zyada samajhdaar dikhne wala version sirf `k` scans peeche dekhta hai: har `j` ke liye `i = j − 1, j − 2, …` se `j − k` tak check karo. Usse peeche ke pairs waise bhi paas nahi ho sakte. Ye bhi sahi hai, aur jab `k` chhota ho to bahut tez. Par isme lagbhag `n · k` checks lagte hain, aur `k` `n` jitna bada ho sakta hai. `n = k = 10^5` aur bina repeats ke ye phir se lagbhag 5 · 10^9 checks hain. Humne naapa: C++ me bhi isme kai seconds lagte hain, aur limit 1 second hai. Time Limit Exceeded.

To hume "ye pass aakhri baar kab dekha?" ka jawab O(1) me chahiye, peeche chal kar nahi.

Ek lalchane wala shortcut hai yaad rakhna ki har pass **pehli** baar kahan dikha, aur har baad wale scan ko usi index se milana. Isme har pass ke liye sirf 1 store lagta hai, jo seedha lagta hai. Example 2 par try karte hain. Pass 5 pehli baar scan 1 par dikha. Scan 5 par: 5 − 1 = 4 > 3, paas nahi. Scan 7 par: 7 − 1 = 6 > 3, paas nahi. Program NO print karta hai. **Lekin ye galat jawab deta hai!** Scans 5 aur 7 2 door hain, jo paas hai. Pehli copy **sabse door** wali copy hai, milane ke liye sabse buri. Ek baar koi pass door ke past me dikh gaya, to pehla index rakhne wala program uske baad ke paas wale repeats kabhi nahi pakadta.

### Optimal

Pass number se uske sabse haal ke scan ke index tak ka hash map `last` rakho.

```
last = empty map
for j = 0 to n - 1:
    v = pass[j]
    if v is in last and j - last[v] <= k:
        print YES, last[v] + 1, j + 1
        stop
    last[v] = j                  # this scan is now the most recent one
print NO
```

Code me index `j` 0-based hai, to print karte waqt dono indexes me 1 jodte hain. Check update se **pehle** aata hai: hum pass ke pichhle scan se milate hain, aur uske baad hi current scan ko naya "last" banate hain.

Pehla YES sahi jawab kyun hai? Loop `j` ko badhte order me dekhta hai. Har `j` par `last[v]` theek same pass ka sabse paas wala pehle ka scan hai, kyunki `v` ke har scan ne use overwrite kiya. Upar ke observation se, `j` ka paas wala partner tabhi hai jab wo sabse paas wala scan `k` ke andar ho. To loop paas wale partner wale sabse chhote `j` par rukta hai. Aur humne pehle saabit kiya ki is `j` ka sirf 1 partner hai, jo sabse paas wala hai, wahi jo hum print karte hain.

Har scan hash map me 1 lookup aur 1 store karta hai, average O(1). To poora loop average O(n) hai.

Ab har language, kyunki yahan khatarnaak hissa us pass ka lookup hai jo kabhi dekha hi nahi gaya.

**C++: `unordered_map<int, int>`.** `find` se dhoondho, aur `[]` se store karo:

```cpp
auto it = last.find(a[j]);
if (it != last.end() && j - it->second <= k) { /* found */ }
last[a[j]] = j;
```

> **Note:** C++ me pehle check kiye bina `if (j - last[a[j]] <= k)` likhna asli bug hai, sirf style ki baat nahi. Pehle kabhi na dekhe pass ke liye `last[a[j]]` key ko value 0 ke saath insert karta hai aur 0 lautata hai. Tab har `j ≤ k` ke liye `j − 0 ≤ k` sach hai, aur program scan 1 ke saath ek aisa pair batata hai jo hai hi nahi. Value padhne se pehle "kya ye dekha gaya?" poochhne ke liye `find` (ya `count`) use karo.

**Java: `HashMap<Integer, Integer>`.** Kabhi na dekhe pass ke liye `last.get(v)` `null` lautata hai. To ise `int` me nahi, `Integer` me padho:

```java
Integer prev = last.get(a[j]);
if (prev != null && j - prev <= k) { /* found */ }
last.put(a[j], j);
```

`int prev = last.get(v)` `null` ko unbox karega aur 1st naye pass par `NullPointerException` phenkega. Ek aur aam shakal hai `last.getOrDefault(v, -1)`, jahan −1 ka matlab "kabhi nahi dekha". Ye tabhi chalta hai jab pehle `prev != -1` test karo.

> **Note:** −1 jaisa sentinel phir bhi ek number hai. `prev != -1` check ke bina, `j − (−1) = j + 1`, jo chhote `j` ke liye zyada se zyada `k` hai, to 1st baar dikha pass paas wala repeat lagega. "Nahi mila" ke liye jo bhi value chuno, use arithmetic me use karne se pehle uska test karo.

**`put` overwrite karta hai, `putIfAbsent` nahi.** Java me `last.put(v, j)` purana index badal deta hai, jo hume chahiye. `last.putIfAbsent(v, j)` purana rakhta hai, aur theek yahi upar wala first-seen bug hai. C++ me yahi jodi hai `last[v] = j` (overwrite karta hai) aur `last.emplace(v, j)` ya `last.insert({v, j})` (key ho to purani value rakhte hain).

**Python aur JavaScript.** Python: `if v in last and j - last[v] <= k`, phir `last[v] = j`. `in` test pehle aata hai, to `last[v]` tabhi padha jaata hai jab wo ho. JavaScript: `const prev = last.get(v)` missing hone par `undefined` deta hai, to `prev !== undefined` test karo. `if (prev)` se test mat karo, kyunki index 0 par aakhri baar dikhe pass ka `prev = 0` hai, jo JavaScript me false hai.

**C.** Pass numbers zyada se zyada 10^6 hain, to C reference hash map ki jagah plain array `last[0..10^6]` use karta hai. Wo `index + 1` store karta hai, taaki 0 ka matlab "kabhi nahi dekha" ho sake. Ye tez aur seedha hai, aur sirf isliye chalta hai kyunki keys chhoti hain. 10^9 tak ke pass numbers ke saath asli hash map chahiye hota.

Plan ko Example 3 par jaanchte hain, `k = 2`. Scans 0, 1, 2 store karte hain 3, 1, 4. `j = 3` par pass 3 aakhri baar 0 par tha: 3 − 0 = 3 > 2, to 3 store karo. `j = 4` par pass 1 aakhri baar 1 par tha: 3 > 2. `j = 5` par pass 4 aakhri baar 2 par tha: 3 > 2. Loop khatam: NO. Sahi.

Aur Example 2 par, `k = 3`, jahan first-seen idea fail hua tha. Scans 0 se 3 store karte hain 5 → 0, 9 → 1, 1 → 2 aur 2 → 3. `j = 4` par pass 5 aakhri baar 0 par tha: 4 − 0 = 4 > 3, paas nahi, to hum overwrite karte hain 5 → 4. Poora fark isi overwrite ka hai. `j = 5` par pass 8 naya hai: 8 → 5 store karo. `j = 6` par pass 5 aakhri baar 4 par tha: 6 − 4 = 2 ≤ 3. Hum YES aur 5 7 print karte hain. First-seen program ne scan 7 ko scan 1 se milaya aur chook gaya; hum scan 5 se milate hain aur pakad lete hain.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya hum current scan store karne se **pehle** `last` check karte hain?
- Kya hum har baar **current** index store karte hain, purane ko overwrite karke?
- Kya "kabhi nahi dekha" ghatane se pehle test hota hai?
- Kya doori ka test `j − i ≤ k` hai, `≤` ke saath?
- Kya hum 1-based indexes print karte hain, pehla scan pehle?
- Kya hum pehle YES par rukte hain?

[[code-tabs]]

C++ aur Java code ke 3 hisse hain: padho, map ke saath ghoomo, print karo. C++ me reader poora input 1 `fread` se leta hai aur buffer se numbers nikaalta hai. `last.reserve(2 * n + 16)` shuru me hi kaafi buckets bana leta hai, taaki badhte waqt map rehash na kare. Java me `DataInputStream` numbers byte by byte padhta hai, aur `HashMap` ko isi wajah se initial capacity milti hai. Output zyada se zyada 2 chhoti lines hai, to ek `printf` ya `print` kaafi hai.

> **Note:** Yahan map me `n` tak keys ho sakti hain, har alag pass ki 1. Ye theek hai: 10^5 entries kuch megabytes hain. Agar memory kam hoti, to tum `k` scans se purane passes erase bhi kar sakte ho, kyunki wo kabhi dobara paas nahi ho sakte. Isse map aakhri `k` scans ki window ban jaata hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur `last` dekhte hain. Hum har store par aur us pal par rukte hain jab pair milta hai.

[[visual:within-k-dry-run]]

`j = 0, 1, 2` store karte hain 42 → 0, 17 → 1 aur 63 → 2. `j = 3` par pass 42 aakhri baar 0 par tha. Doori 3 hai, 2 se zyada, to hum overwrite karte hain: 42 → 3. `j = 4` par pass 17 aakhri baar 1 par tha, phir 3 door, to 17 → 4. `j = 5` par pass 17 aakhri baar 4 par tha. Doori 1 hai, zyada se zyada 2. Hum YES aur pair 5 6 print karte hain, aur rukte hain. Aakhri 2 scans kabhi padhe hi nahi jaate.

**Time complexity:** average O(n). Har scan 1 hash lookup aur 1 store karta hai, har ek average O(1). Input padhna O(n) hai.

**Space complexity:** worst case me map ke liye O(n), jab har pass alag ho. C version iski jagah 10^6 + 1 entries ka fixed array use karta hai.

Dilchasp observations:

- **"Sabse paas" "pehle" se behtar hai.** Jab past ke baare me poochho, to tay karo ki kaunsi copy maayne rakhti hai, aur theek wahi rakho. Yahan wo sabse haal wali hai, to hum overwrite karte hain.
- **Last positions ka map ek time machine hai jisme har key ka 1 slot hai.** Wo "ye aakhri baar kab dekha?" ka jawab O(1) me deta hai.
- **"Nahi mila" ka apna test chahiye.** `find`, `null`, `undefined` ya sentinel: value ke saath hisaab karne se pehle use test karo.

Humne kaise test kiya:

- Brute force, jo har pair try karta hai, ne har chhota test jaancha.
- Aise tests jahan pass 3 ya zyada baar aaye, pehle door aur phir paas, first-seen index ko pakadte hain.
- `n = k = 10^5` aur bina paas wale repeat ke tests `k` scans peeche dekhne wale tareeke ko pakadte hain.
- Jin tests me har repeat theek `k + 1` door hai wo `≤` ki jagah `<` ko pakadte hain, aur theek `k` door repeat wale tests ulta.
- `k = 1`, akela scan, aur saare passes alag wale tests edges cover karte hain.

Aam galtiyan:

- Pass ka aakhri index ki jagah pehla index yaad rakhna.
- C++ me `v` dekha gaya ya nahi check karne se pehle `last[v]` padhna.
- Java me `null` ko `int` me unbox karna.
- `≤` ki jagah `<` se compare karna.
- 0-based indexes print karna, ya pair galat order me.

Is chapter ke related problems: `distinct-in-windows` (counts ke map ke saath `k` ki window) aur `first-repeat-ticket` (kisi bhi doori par pehla repeat, set ke saath).

Interview follow-ups:

- **Agar hume poori list me 2 barabar passes ke beech sabse chhoti doori chahiye?** Wahi map use karo, kabhi jaldi mat ruko, aur `j − last[v]` ka minimum rakho.
- **Agar saare paas wale pairs ginne hon?** Tab sabse paas wali copy kaafi nahi: `k` ke andar ki har copy ek pair banati hai. Aakhri `k` scans ki window counts ke map ke saath slide karo (jaise `distinct-in-windows` me), aur scan `j` jodne se pehle total me `count[pass[j]]` jodo.
- **Agar hum sirf aakhri `k` passes ka set rakhein?** Wo bhi chalta hai: scan `j` se pehle set me scans `j − k` se `j − 1` tak ke passes hain. Agar `pass[j]` usme hai, to paas wala repeat hai. Phir `pass[j]` jodo aur `pass[j − k]` hatao. Set ko kabhi counts nahi chahiye, kyunki agar koi pass window me 2 baar hota, to hum pehle hi ruk chuke hote.
- **Agar "paas" ka matlab ye bhi ho ki pass numbers me zyada se zyada `t` ka fark ho, sirf barabar nahi?** Hash map "kya `x` ke paas koi value hai?" ka jawab nahi de sakta. Aakhri `k` values ka ordered set (C++ `set`, Java `TreeSet`) `lower_bound` ke saath de sakta hai. Wo baad ke chapter me aata hai.
- **Agar scans kabhi khatam na hon, jaise live gate?** Wahi loop stream par chalta hai: 1 scan padhta hai, check karta hai, store karta hai, aur purane scans ki kabhi zaroorat nahi padti.

**Revision card:** pehla paas wala repeat = hash map pass → last index ke saath 1 pass: scan `j` ke liye, agar pass dekha gaya ho aur `j − last ≤ k`, to `last + 1, j + 1` print karo; warna `last = j` overwrite karo; average O(n). Pehla index kabhi mat rakho, exist check kiye bina `m[key]` kabhi mat padho, `<` se kabhi compare mat karo.

**"Kya ye haal hi me hua?" poochhne ke liye sirf sabse haal ka samay yaad rakho, aur har baar dobara hone par use overwrite karo.**
