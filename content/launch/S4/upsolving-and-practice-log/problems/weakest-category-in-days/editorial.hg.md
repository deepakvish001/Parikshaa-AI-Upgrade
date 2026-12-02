## Samasya

**Ek mistake log me order se `n` entries hain, har ek 6 me se 1 category ki (1 `misread`, 2 `edge-case`, 3 `overflow`, 4 `algorithm`, 5 `implementation`, 6 `time-limit`). `q` sawaalon ke jawab do: entries `l` se `r` me kis category ki sabse zyada entries hain (tie par chhota number), aur kitni?**

```
Input:
8 3
1 3 3 4 1 3 2 1
1 8
2 4
5 8

Output:
misread 3
overflow 2
misread 2
```

Saari 8 entries me misread 3 baar, edge-case ek baar, overflow 3 baar aur algorithm ek baar hai. Misread aur overflow 3 par tie hain, aur misread ka number chhota hai, to wo jeetti hai. Entries 2 se 4 overflow, overflow, algorithm hain: overflow 2. Entries 5 se 8 misread, overflow, edge-case, misread hain: misread 2.

## Samasya samjho

Ye chapter kehta hai ki mistake log rakho aur har entry par category likho. Log tabhi kaam ka hai jab tum use wapas padho: "aajkal baar-baar kya galat ho raha hai?" Kahani ke coach yahi sawaal log ke alag hisson ke baare me poochhte hain, jaise "pichhle 2 hafte" ya "mock test ke baad ki entries". Jawab group ko batata hai ki aage kya practice karna hai. Agar wo `overflow` hai, to wo hafta 64-bit types aur limit tests par lagate hain. Agar `misread` hai, to wo statement dheere padhna aur pehle output format likhna practice karte hain.

Turant code par mat koodo. Pehle sawaal ka har shabd pakka karte hain.

- **Entries, din nahi.** `l` aur `r` log me positions hain. Entry 1 sabse pehli log hui mistake hai, entry `n` sabse nayi.
- **Dono ends gine jaate hain.** Entry `l` aur entry `r` hisse ka hissa hain.
- **Sabse kamzor category hisse me sabse zyada aane wali hai.** Hum `l..r` ke andar ki 6 countings compare karte hain, aur bahar kuch nahi.
- **Tie chhote number ko jaata hai.** Agar misread aur overflow dono 3 hain, to misread jeetti hai, kyunki table me 1, 3 se pehle aata hai. Ye tab bhi sach hai jab doosri category hisse me pehle aati ho. Tie ke liye entries ka order maayne nahi rakhta; sirf table rakhti hai.
- **Hum ek naam aur ek ginti print karte hain.** Naam bilkul table jaisa likhna hai, `edge-case` aur `time-limit` me hyphen ke saath.

**Hissa kyun, poora log kyun nahi?** Kyunki aadatein badalti hain. Ek learner jisne pehle mahine me 40 overflow mistakes log kin aur phir 64-bit types use karna seekh liya, uske poore log ki top category ab bhi overflow ho sakti hai, chahe aakhri 30 entries me ek bhi overflow na ho. Sirf haal ka hissa dekhna dikhata hai ki abhi kya galat hai. Isiliye yahan sawaal bahut hain: coach pichhla hafta, pichhla mahina, mock test ke baad ki entries try karte hain, aur compare karte hain.

Ye raha Sample 1 apni countings ke saath:

| entry | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| category | 1 | 3 | 3 | 4 | 1 | 3 | 2 | 1 |
| naam | misread | overflow | overflow | algorithm | misread | overflow | edge-case | misread |

Solution ka dhaancha, use jaanne se pehle:

```
read n, q and a[1..n] -> prepare something in O(n) -> answer each (l, r) fast -> print q lines
```

### Input ke baare me sawaal

- Kitni entries? **1 se 2 · 10^5 tak.**
- Kitne sawaal? **1 se 5 · 10^4 tak.**
- Kitni categories? **Theek 6, numbers 1 se 6 ke roop me.** Yahi chhota number poori problem ki chaabi hai.
- Kya hamesha `l ≤ r` hai? **Haan,** aur dono 1 aur `n` ke beech hain. Entries 1 se gini jaati hain.
- Kya sawaal repeat ho sakta hai? **Haan.** Har copy ko apni line milti hai.

### Output ke baare me sawaal

- Kitni lines? **Har sawaal ki 1.**
- Kya ginti 0 ho sakti hai? **Nahi.** Hisse me kam se kam 1 entry hai, to kisi category ki kam se kam 1 hai.
- Ginti kitni badi ho sakti hai? **Zyada se zyada `n = 2 · 10^5`,** jab har entry ki ek hi category ho. `int` kaafi hai.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo kuch sawaalon ke jawab haath se dete hain.

**Example 1:** Sample 1, `1 3 3 4 1 3 2 1`, sawaal `(1, 8)`, `(2, 4)`, `(5, 8)` → `misread 3`, `overflow 2`, `misread 2`.

**Kyun ye example?** Pehla sawaal misread aur overflow ka tie hai, to tie ka niyam use tay karta hai. Doosra ek hissa hai jo entry 1 se shuru nahi hota, aur uske andar misread aati hi nahi, jabki poore log me misread jeet-ti hai. Teesra aakhri entry par khatam hota hai.

**Example 2:** Sample 2, `1 2 3 4 5 6`, sawaal `(1, 6)`, `(6, 6)`, `(3, 5)` → `misread 1`, `time-limit 1`, `overflow 1`.

**Kyun ye example?** Har category ek baar aati hai, to 1 se zyada entry wala har sawaal tie hai. 6-tarfa tie misread ko jaata hai, aur entries 3 se 5 ka 3-tarfa tie overflow ko, jo overflow, algorithm aur implementation me pehli hai. Ek entry wala sawaal sabse chhota hissa check karta hai.

**Example 3:** Sample 3, `4 4 6 6 4`, sawaal `(1, 5)`, `(3, 4)`, `(2, 3)` → `algorithm 3`, `time-limit 2`, `algorithm 1`.

**Kyun ye example?** Sirf 2 categories aati hain, aur wo bhi bade numbers wali. Aakhri sawaal algorithm aur time-limit ka tie hai, dono 1 par, aur agar tie aakhri scan ki gayi category ko jaaye to ye galat hona aasaan hai.

Chalo entry 1 se shuru karke Example 1 haath se hal karte hain. Sawaal `(2, 4)` ke liye hum entries 2, 3 aur 4 dekhte hain:

- Entry 2 overflow hai: overflow 1.
- Entry 3 overflow hai: overflow 2.
- Entry 4 algorithm hai: algorithm 1.

Countings misread 0, edge-case 0, overflow 2, algorithm 1, implementation 0, time-limit 0 hain. Sabse badi 2 hai, overflow ki. `(5, 8)` ke liye: misread 2, overflow 1, edge-case 1, to misread 2. `(1, 8)` ke liye: misread 3, edge-case 1, overflow 3, algorithm 1. Sabse badi 3 hai, misread aur overflow ki saanjhi, to misread.

Observations:

- **Har jawab 6 countings me sabse badi hai.** Ek baar pata chal jaaye ki `l..r` me har category ki kitni entries hain, baaki 6 numbers par ek loop hai.
- **Har ginti 1 value ka range count hai.** "`l..r` me category `k` ki kitni entries hain" ek aise array par range sum ke barabar hai jisme category `k` ki jagah 1 aur baaki jagah 0 ho.
- **Fixed array par range sums prefix sum ka kaam hain.** Ye humne prefix-sums chapter me dekha: `P[i] = x[1] + ... + x[i]` ek baar banao, aur har range sum `P[r] - P[l - 1]` hai.
- **To hume 6 prefix count arrays chahiye, har category ka 1.** Ye sirf `6 · (n + 1)` numbers hain, limits par lagbhag `1.2 · 10^6`.
- **Tie ka niyam scan ke baare me hai.** Agar hum categories ko 1 se 6 tak scan karein aur best ko sirf strictly badi ginti par badlein, to maximum tak pehle pahunchne wali category rehti hai. Wahi chhota number hai.

**Pehle ek galat mod.** Ek lubhaavna shortcut: "1 prefix array kaafi hai, category numbers ka". To `P[i] = a[1] + ... + a[i]`, aur hisse ke liye `P[r] - P[l - 1]`. Example 1, sawaal `(2, 4)` par, ye `3 + 3 + 4 = 10` deta hai. **Par ye galat jawab deta hai!** Number 10 kuch nahi batata ki kaunsi category sabse zyada hai: `4 + 6`, `3 + 3 + 4` aur `1 + 1 + 4 + 4` sab 10 bante hain. Category numbers labels hain, maatra nahi. **Seekh: prefix sum maatra jodta hai. Labels ginne ke liye har label ka 1 prefix count banao.**

**Ek doosra galat mod.** Koi 6 prefix counts banata hai aur sirf `pre[r]` se jawab deta hai, ye sochkar ki "entry `r` tak ki countings". Example 1, sawaal `(2, 4)` par, entries 1 se 4 ki countings misread 1, overflow 2, algorithm 1 hain, to jawab ab bhi overflow 2 hai. Sahi lagta hai. Sawaal `(5, 8)` par entries 1 se 8 ki countings misread 3 aur overflow 3 hain, aur jawab `misread 3` ban jaata hai. **Par ye galat jawab deta hai!** Entries 5 se 8 me misread sirf 2 baar hai. **Seekh: prefix array ki range hamesha 2 lookups hai, `pre[r] - pre[l - 1]`. Agar tumhara formula kabhi `l` padhta hi nahi, to wo hisse ke baare me ho hi nahi sakta.** Mistake log me ye ek **misread** hai: sawaal entries `l` se `r` ka tha, `1` se `r` ka nahi.

### Brute force

Seedha tarika haath ke run ke peeche chalta hai: har sawaal ke liye entries `l` se `r` chalo, har category gino, aur sabse badi lo.

```
for each question (l, r):
    cnt[1..6] = 0
    for i = l .. r: cnt[a[i]] += 1
    best = 1
    for k = 2 .. 6: if cnt[k] > cnt[best]: best = k
    print name[best], cnt[best]
```

Ye saaf taur par sahi hai: ye theek entries `l` se `r` ginta hai, aur strict `>` tie par chhoti category rakhta hai.

Ye kitna dheema hai? Ek sawaal `r - l + 1` steps leta hai, `n` tak. `n = 2 · 10^5` aur `q = 5 · 10^4` ke saath ye `10^10` steps tak hai. Hamare sabse bade tests (2 · 10^5 entries aur 3.4 · 10^4 sawaal jo log ka zyaadatar hissa cover karte hain) me ye lagbhag `6 · 10^9` steps hain, aur C++ version 1 second ki limit ke saamne 3 se 7 seconds leta hai. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Overlap karne wale 2 sawaal overlap wali entries dobara ginte hain. Poore log ka sawaal saari `n` entries ginta hai, aur poore log ka agla sawaal unhe phir se ginta hai. Hisse ki countings 2 countings se ban sakti hain jo hum ek baar nikaal sakte hain.

### Optimal

**Step 1: prefix counts.** Maano `pre[i][k]` entries `1..i` me un entries ki ginti hai jinki category `k + 1` hai, `k = 0..5` ke liye. Tab har `k` ke liye `pre[0][k] = 0`, aur `i - 1` se `i` par jaana 6 countings copy karta hai aur entry `i` ki category me 1 jodta hai:

```
pre[i] = pre[i - 1]
pre[i][a[i] - 1] += 1
```

**Step 2: har sawaal.** `l..r` me category `k + 1` ki ginti `pre[r][k] - pre[l - 1][k]` hai. 6 countings nikalo, phir `k = 0..5` scan karo, pehla maximum rakhte hue:

```
best = 0
for k = 1 .. 5:
    if cnt[k] > cnt[best]: best = k
print names[best], cnt[best]
```

Code ke andar hum 0-based category indexes `k` use karte hain, to `names[k]` category `k + 1` ka naam hai. Input 1-based rehta hai, isliye table banate waqt hum `a[i]` se ek baar 1 ghataate hain.

Chalo Example 1 chalte hain. `pre` ki rows ye hain:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| misread | 0 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 3 |
| edge-case | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| overflow | 0 | 0 | 1 | 2 | 2 | 2 | 3 | 3 | 3 |
| algorithm | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 |
| implementation | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| time-limit | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

- `(1, 8)`: `pre[8] - pre[0]` = `3 1 3 1 0 0`. Scan pehle misread par 3 dekhta hai, aur overflow ka 3 bada nahi, to `misread 3`.
- `(2, 4)`: `pre[4] - pre[1]` = `1-1, 0-0, 2-0, 1-0, 0, 0` = `0 0 2 1 0 0`, to `overflow 2`.
- `(5, 8)`: `pre[8] - pre[4]` = `3-1, 1-0, 3-2, 1-1, 0, 0` = `2 1 1 0 0 0`, to `misread 2`.

Saare 3 haath ke run se milte hain. Beech wala sawaal dekho: `pre[1]` me entry 1 ki misread hai, aur use ghataana us entry ko hisse se hata deta hai. Akela `pre[r]` theek yahi bhoolta hai.

Aur Example 3, `4 4 6 6 4`, sawaal `(2, 3)`: entries 2 aur 3 algorithm aur time-limit hain. Countings `0 0 0 1 0 1` hain. Scan algorithm (index 3) par 1 ke saath pahunchta hai, phir time-limit (index 5) par 1 ke saath, jo bada nahi, to `algorithm 1`. `>=` ke saath scan algorithm ko time-limit se badal deta aur `time-limit 1` print karta, jo galat hai.

**Ye sahi kyun hai?** Ek fixed category ke liye `pre[r][k]` uski entries `1..r` me ginta hai aur `pre[l - 1][k]` unhe `1..l - 1` me. Entries `1..l - 1` dono ka hissa hain, to wo cancel ho jaati hain, aur theek entries `l..r` bachti hain. Ye hum 6 me se har category ke liye karte hain, to hamare paas hisse ki sachchi 6 countings hain. `k = 0` se strict `>` wala scan `best` ko tabhi badalta hai jab koi ginti har pehli ginti ko peeche chhode, to ant me `best` maximum wala pehla index hai, chhota category number.

> **Note:** Prefix count array ko zeros ki row 0 chahiye. `pre[0]` saare zero hone par `l = 1` wala sawaal `pre[0]` padhta hai aur use koi `if` nahi chahiye. Iske bina `l = 1` `pre[-1]` padhta hai, jo C++ me out-of-bounds read hai aur Java me exception.

**C++.**

```cpp
vector<array<int, 6>> pre(n + 1);
pre[0].fill(0);
for (int i = 1; i <= n; i++) {
    pre[i] = pre[i - 1];
    pre[i][a[i] - 1]++;
}
// for each question (l, r):
int cnts[6];
for (int k = 0; k < 6; k++) cnts[k] = pre[r][k] - pre[l - 1][k];
int best = 0;
for (int k = 1; k < 6; k++)
    if (cnts[k] > cnts[best]) best = k;
```

`array<int, 6>` 1 row ki 6 countings memory me saath-saath rakhta hai, aur row copy karna ek hi assignment hai. Sawaal sirf 2 rows padhta hai, `pre[r]` aur `pre[l - 1]`, to wo memory ke 2 chhote blocks chhoota hai.

**Java.**

```java
int[][] pre = new int[n + 1][6];
for (int i = 1; i <= n; i++) {
    System.arraycopy(pre[i - 1], 0, pre[i], 0, 6);
    pre[i][a[i] - 1]++;
}
// for each question (l, r):
int[] cnts = new int[6];
for (int k = 0; k < 6; k++) cnts[k] = pre[r][k] - pre[l - 1][k];
int best = 0;
for (int k = 1; k < 6; k++)
    if (cnts[k] > cnts[best]) best = k;
```

`new int[n + 1][6]` zeros se bhara shuru hota hai, to row 0 muft milti hai. `System.arraycopy` pichhli row ki 6 countings copy karta hai. Poore code me category seedhe input se padhi jaati hai, to array `a` store bhi nahi hota.

**Row entry ke hisaab se ya category ke hisaab se?** Hum 6 arrays `pre[k][i]` bhi rakh sakte the, har category ka 1. Dono sahi hain. Hamara layout `pre[i][k]` sawaal ko chahiye 6 countings ek doosre ke paas rakhta hai, to har sawaal 2 chhoti rows padhta hai. Doosra layout 6 door-door arrays se 12 values padhta hai. In sizes par dono tez hain; "1 sawaal kya padhta hai?" poochhne ki aadat bade data par kaam aati hai.

**Complexity ke dabbe.** Brute force O(n · q) hai. Kya behtar kar sakte hain? 6 prefix arrays banana O(6 · n) hai. Uske baad har sawaal 6 subtractions aur 6 ka scan leta hai, to har sawaal O(6). Kul O(6 · (n + q)), jo linear hai. Isse behtar nahi ho sakta, kyunki hume saare `n + 2q` numbers padhne hi hain.

## Code likho

Agar `pre` ki table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `pre` me `n + 1` rows hain, row 0 saare zero?
- Kya har row pichhli ki copy plus entry `i` ki category par 1 hai?
- Kya har sawaal `pre[r]` aur `pre[l - 1]` use karta hai, `pre[l]` nahi aur akela `pre[r]` nahi?
- Kya category number ek baar `- 1` se 0-based index bana?
- Kya scan strict `>` use karta hai aur category 1 se shuru hota hai?
- Kya naam bilkul table jaise, hyphens ke saath, likhe hain?
- Kya output 1 string me bana aur ek baar print hua?

**Input ke size ke baare me.** Sabse bade tests me 2 · 10^5 entries aur 5 · 10^4 tak sawaal hain, 900 KB input ke kareeb aur 750 KB tak output. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`), aur dono poora output print se pehle 1 string me banate hain.

**Tests kya cover karte hain.** Hidden tests me sirf 2 categories wale logs hain (to tie har waqt hote hain), `6 5 4 3 2 1` ghoomne wale logs (to 6 ka har hissa 6-tarfa tie hai aur scan ka order kade se test hota hai), aise hisse jahan entry `l` jawab tay karti hai (ye `pre[l]` ko pakadte hain), log me gehre hisse jinka winner `1..r` ke winner se alag hai (ye akele `pre[r]` ko pakadte hain), har jagah 1 category wala log (ginti `2 · 10^5`), aur itne chaude sawaal ki seedhi ginti ka samay khatam ho jaaye.

**Brute force ke saamne test karo.** Stress test is problem par achha baithta hai: ek chhota script `n` 8 tak aur sirf 2 ya 3 values ki categories wale random logs, aur kuch random sawaal banata hai, tez solution aur brute force chalata hai, aur pehle farak par rukta hai. Jaan-boojh kar sirf 2 ya 3 categories use karna tie ko aam banata hai. Jaise, log `2 1` sawaal `(1, 2)` ke saath edge-case aur misread ka tie hai, dono 1 par. Sahi jawab `misread 1` hai. `>=` wala scan `edge-case 1` print karta hai, aur `pre[r] - pre[l]` kismat se `misread 1` print karta hai, kyunki wo entry 1 chhodta hai, jo edge-case hai. Stress loop dono galtiyan kuch darjan random tests me dhoondh leta hai, aur chhote kiye gaye failing tests isi jitne chhote hote hain. Isiliye yahan kam categories wale chhote tests bade random tests se zyada keemti hain.

**Apna output padho.** Submit karne se pehle Sample 2 chalao aur naam dekho. Jo program `misread 1` ki jagah `1 1` print karta hai uski countings sahi hain aur format galat, aur judge use bhi Wrong Answer hi deta hai. Statement se 6 naam ek baar code me table ke order me copy karo, aur unhe countings wale usi 0-based `k` se index karo. Tab naam aur ginti kabhi 2 alag categories se nahi aa sakte.

[[code-tabs]]

C++ aur Java code step by step milte hain: `n`, `q` padho, categories padhte hue `pre` row by row banao, phir har sawaal 6 subtractions aur ek scan se hal karo. C aur JavaScript versions `pre` ko `6 · (n + 1)` numbers ke 1 flat array me rakhte hain, jahan row `i` index `6 · i` se shuru hoti hai. Ye `vector<array<int, 6>>` wala hi memory layout hai, haath se likha. Python reference har row `pre[i - 1][:]` se copy karta hai; 6 numbers ki 2 · 10^5 copies wahan kaafi tez hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum 6 countings ki row ko entry dar entry badhte dekhte hain, aur phir har sawaal ko 1 row subtraction aur ek scan se hal hote.

[[visual:weakest-category-dry-run]]

Countings ki row entry 8 ke baad `3 1 3 1 0 0` tak badhti hai. Sawaal `pre[0]`, `pre[1]` aur `pre[4]` ghataate hain aur `misread 3`, `overflow 2` aur `misread 2` print karte hain.

**Time complexity:** prefix counts banane me O(6 · n) aur har sawaal O(6), to kul O(6 · (n + q)), jo O(n + q) hai. `n = 2 · 10^5` aur `q = 5 · 10^4` ke liye ye lagbhag `1.5 · 10^6` saade steps hain, brute force ke `10^10` tak ke saamne.

**Space complexity:** prefix counts ke liye O(6 · n), lagbhag `1.2 · 10^6` integers, 5 MB se kam.

Dilchasp observations:

- **Values ka chhota set mushkil sawaal ko aasaan banata hai.** "Range me sabse zyada aane wali value" aam taur par mushkil hai: `n` tak alag values ke saath koi saada O(1) jawab nahi, aur contest solutions bhaari tools use karte hain. Sirf 6 values ke saath 6 prefix counts ise turant hal karte hain. Hamesha dekho ki kitni alag values ho sakti hain.
- **Labels gine jaate hain, jode nahi jaate.** Category numbers par prefix sum bematlab hai. Har category ka prefix count sahi cheez hai.
- **Tie ka niyam 1 character me rehta hai.** `>` ke saamne `>=` tay karta hai ki tied categories me pehli jeete ya aakhri. Statement ka tie niyam us line ke paas comment me likho.
- **Row 0 ek special case hata deti hai.** `pre[0]` saare zero hone se `l = 1` baaki har sawaal jaisa ban jaata hai.

Humne kaise test kiya:

- Brute force, jo har hissa seedhe ginta hai, ne har chhota test check kiya.
- 2 categories wale logs aur saari 6 me ghoomne wale logs `>=` tie ko pakadte hain.
- Jin hisson me entry `l` winner badalti hai, wo `pre[r] - pre[l]` ko pakadte hain.
- Jin hisson ka winner `1..r` ke winner se alag hai, wo akele `pre[r]` ko pakadte hain.
- 3.4 · 10^4 se 5 · 10^4 chaude sawaalon ke saath 2 · 10^5 entries seedhi ginti ko pakadti hain.

Aam galtiyan, har ek apni mistake-log category ke neeche:

- **Edge case:** scan me `>=` se compare karna, to tie aakhri tied category ko jaata hai. `wrong-last-on-tie` solution yahi karta hai.
- **Edge case:** `pre[r] - pre[l - 1]` ki jagah `pre[r] - pre[l]`, jo entry `l` chhod deta hai. `wrong-drops-entry-l` solution yahi karta hai.
- **Misread:** akele `pre[r]` se jawab dena, entries `1..r` ki countings. `wrong-from-entry-1` solution yahi karta hai.
- **Algorithm:** har hissa seedhe ginna, O(n · q). `wrong-count-each-range` solution yahi karta hai aur samay khatam kar deta hai.
- **Misread:** naam ki jagah category number print karna, ya hyphen ke bina `edgecase`.

Is problem ko apne log par use karo. Kuch contests ke baad poochho "aakhri 20 entries me meri sabse kamzor category kya thi?" aur us category ke liye apni agli practice problems chuno.

Is chapter ki related problems: `mistake-category-counts` (poore log par saari categories ki countings, sorted), `reviews-due-queries` (review dinon par range sawaal, prefix counts ki jagah binary search se hal) aur `upsolve-time-budget` (sorted upsolve times ke prefix sums, har budget par ek search ke saath).

Interview follow-ups:

- **Agar 26 categories hon, ya 1000?** Tarika har category ke 1 prefix array ke saath ab bhi kaam karta hai, `K` categories ke liye O(K · (n + q)) time aur O(K · n) memory. `K = 1000` aur `n = 2 · 10^5` ke liye ye `2 · 10^8` countings hain, bahut zyada memory; tab sawaalon ko offline ek chatur order me process karo (Mo's algorithm), ya har category ke liye uski positions ki sorted list rakho aur 2 binary searches se gino.
- **Agar sawaalon ke beech entries badal sakti hain to?** Prefix arrays purane pad jaate hain. Har category ka 1 Fenwick tree rakho: badlaav 2 updates hai, aur ginti 2 prefix queries, har ek O(log n).
- **Agar coach 2 sabse kamzor categories chahte hain to?** Pehle ki tarah 6 countings nikalo aur 6 (count, category) pairs ko count ghatte, phir category badhte order me sort karo. Ye ab bhi har sawaal O(1) hai.
- **Agar sawaal ho "kam se kam ek baar aane wali sabse kam frequent category"?** Wahi 6 countings, par zeros chhodo aur sabse chhoti ginti rakho, usi tie niyam ke saath.
- **Agar log ek stream hai aur har sawaal "aakhri `w` entries" hai to?** Tab maujooda `r` ke liye `l = r - w + 1`, aur 6 counters wali sliding window har sawaal O(1) me hal karti hai, `pre` store kiye bina.

**Revision card:** row 0 saare zero ke saath 6 prefix count arrays; har sawaal `cnt_k = pre[r][k] - pre[l - 1][k]`; `k = 1..6` ko strict `>` se scan karo taaki tie chhota rakhe; O(6 · (n + q)).

**Jab values ek chhote fixed set se aati hain, to har value ko uska apna prefix count do, aur har range sawaal mutthi bhar subtractions ban jaata hai.**
