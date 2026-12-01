## Samasya

**`n` wazan `a[1..n]` ki ek line aur ek number `k` diya hai. Bubble sort ke theek `k` rounds karo (har round left se right chalta hai aur padosiyon ke har us jode ko badalta hai jiska left wazan strictly bada ho) aur unke baad line print karo.**

```
Input:
10 5
48 15 93 27 60 71 36 52 8 80

Output:
15 27 36 8 48 52 60 71 80 93
```

5 rounds ke baad 5 sabse bhaari boriyan, 52 60 71 80 93, right end par order me khadi hain. Par aage ka hissa sorted nahi: halki bori 8 jagah 9 se shuru hui, har round me 1 jagah left gayi, aur abhi sirf jagah 4 tak pahunchi hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki 1 round kya karta hai, aur kya **nahi** karta.

**1 round** left se padosiyon ke jode dekhta hai: jagah 1 aur 2, phir 2 aur 3, aur aise hi `n - 1` aur `n` tak. Har jodaa ek baar, isi order me, dekha jaata hai, aur swap tab hota hai jab left wazan **strictly bada** ho. Kyunki round left se right jaata hai, ek jode ka swap agle jode ka nazaara badal deta hai. Isiliye bubble sort ka naam bubble sort hai: ek bhaari bori, ek baar uthi to, right ki taraf swap hoti rehti hai, bulbule ki tarah upar uthte hue, jab tak usse bhaari koi na mile.

Ab wo details jo output tay karti hain:

- **`k` rounds ginta hai.** Round 1, round 2, round `k` tak. `k = 0` par kuch nahi hota.
- **Barabar wazan kabhi nahi badle jaate.** Sirf "left par strictly bhaari" swap karwaata hai.
- **Sorted line par round kuch nahi badalta.** To line sorted hone ke baad aur rounds se nuksaan nahi.
- **`k` `n` jitna bada ho sakta hai.** Bubble sort ko kisi bhi line ko sort karne me zyada se zyada `n - 1` rounds chahiye, to `k ≥ n - 1` par jawab bas sorted line hai.
- **Hum saare `n` wazan print karte hain,** left se, 1 line par.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, k, a -> do rounds 1..k (or something equivalent) -> print the row
```

> **Note:** Kisi bhi process ko simulate karne se pehle, sabse chhota case haath se likho aur gino: yahan `2 1` aur `9 4`. 1 round, 1 jodaa, 1 swap, `4 9`. Iske paanch second loop ki seemaaon ki zyaadatar off-by-one galtiyan pakad lete hain.

### Input ke baare me sawaal

- Kitni boriyan? **1 se 3000 tak.**
- Kitne rounds? **0 se `n` tak.**
- Bori kitni bhaari? **1 se 10^9 tak.** Ye `int` me aata hai, aur hum sirf compare aur swap karte hain, kabhi jodte nahi.
- Kya wazan dohra sakte hain? **Haan.** Barabar boriyan nahi badli jaatin.
- Kya line pehle se sorted hai? **Ho sakti hai.** Tab har round kuch nahi karta.

### Output ke baare me sawaal

- Kitne numbers? **Hamesha `n`.**
- Kya nateeja sorted hai? **Aam taur par nahi.** Sirf kaafi rounds ke baad.
- Kya kai output sahi ho sakte hain? **Nahi.** Rounds tay hain.

Chhote sawaal, par ye comparison (`>`, `>=` nahi), rounds ki ginti aur `k = 0` ka case tay karte hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 10, k = 5`, wazan `48 15 93 27 60 71 36 52 8 80` → `15 27 36 8 48 52 60 71 80 93`.

**Kyun ye example?** Ye itna lamba hai ki round ke dono asar dikhe: bhaari boriyan right me door tak jaati hain, aur halki boriyan 1 jagah left khiskti hain. Ant ke paas ki halki 8 dikhati hai ki `k` rounds ke baad aage ka hissa sorted **nahi** hai, jo is problem ka jaal hai.

**Example 2:** `n = 5, k = 5`, wazan `3 1 2 5 4` → `1 2 3 4 5`.

**Kyun ye example?** Round 1 hi ise sort kar deta hai, aur rounds 2 se 5 kuch nahi badalte. Ye dikhata hai ki extra rounds se nuksaan nahi aur `k = n` allowed hai.

**Example 3:** `n = 6, k = 2`, wazan `7 7 1 7 1 2` → `1 7 1 2 7 7`.

**Kyun ye example?** Dohraaye wazan. Barabar 7 kabhi nahi badle jaate. 2 rounds ke baad aakhri 2 jagahon par do sabse bade wazan hain, dono 7, par aage ka `1 7 1 2` abhi bhi unsorted hai.

Chalo Example 1 par index 0 se shuru karte hain aur round 1 jode-dar-jode chalaate hain:

- `48 15`: 48 bhaari hai, swap. Line: `15 48 93 27 60 71 36 52 8 80`.
- `48 93`: swap nahi. Ab 93 wo bori hai jo right ja rahi hai.
- `93 27`: swap. `15 48 27 93 60 71 36 52 8 80`.
- `93 60`: swap. `93 71`: swap. `93 36`: swap. `93 52`: swap. `93 8`: swap. `93 80`: swap.
- Round 1 ke baad: `15 48 27 60 71 36 52 8 80 93`.

Dekho kya hua. 93, sabse bhaari, poora ant tak gaya. Jis bhi bori ke paar wo gaya, 27, 60, 71, 36, 52, 8 aur 80, wo theek 1 jagah left khiski. Round 2 baaki me se sabse bhaari, 80, ke saath yahi karta hai, aur aise hi:

- Round 2 ke baad: `15 27 48 60 36 52 8 71 80 93`.
- Round 3 ke baad: `15 27 48 36 52 8 60 71 80 93`.
- Round 4 ke baad: `15 27 36 48 8 52 60 71 80 93`.
- Round 5 ke baad: `15 27 36 8 48 52 60 71 80 93`.

Ye haath ka run hi shabdon me brute force hai: rounds theek-theek karo.

Observations:

- **Round `p` jagah 1 se `n - p + 1` ki sabse bhaari bori ko jagah `n - p + 1` tak le jaata hai.** Bhaari bori uthne ke baad us range ke ant tak har comparison jeet ti hai.
- **To `p` rounds ke baad aakhri `p` jagahon par `p` sabse bhaari boriyan hain, order me, aur wo phir kabhi nahi hiltin.**
- **Ek bori har round me zyada se zyada 1 jagah left jaati hai.** Wo left tabhi jaati hai jab koi bhaari bori uske paar jaaye, aur 1 round me kisi bori ke paar sirf 1 bhaari bori jaati hai (jo uthayi hui hai).
- **To aage ka hissa na sorted hai na input.** Example 1 ki 8 iska saboot hai. Ye insertion sort se alag hai, jahan achhoota hissa ab bhi input hota hai.
- **Agar kisi round me koi swap nahi, to line sorted hai,** kyunki padosiyon ka har jodaa order me hai.

### Brute force

Seedha tareeka saare `n - 1` jodon par theek `k` poore rounds karta hai.

```
repeat k times:
    for j = 0 to n - 2:
        if a[j] > a[j + 1]:
            swap a[j] and a[j + 1]
print a
```

Ye saaf sahi hai: ye statement hi hai, line-dar-line. `>` barabar boriyon ko jagah par rakhta hai.

Ye kitna dheema hai? Ye `k · (n - 1)` comparisons karta hai. Limits par, `k = n = 3000`, ye lagbhag **9 · 10^6** comparisons hain. C++ ya Java me iske kuch milliseconds lagte hain. To imaandaari se: **brute force compiled bhashaon me paas hota hai.** Ye L1 problem bubble sort samajhne ke baare me hai, time limit harane ke baare me nahi. Saade Python me 9 · 10^6 loop kadam kuch second lete hain, jo limit ke kareeb hai; hamara Python hal iske liye ek trick use karta hai, neeche samjhaayi gayi. Brute force hamara `brute.py` hai, aur judge ise chhote tests par chalata hai.

> **Note:** L1 simulation ke liye brute force aksar *hi* sochaa hua hal hota hai. Asli kaam use bilkul sahi likhna hai: comparison, loop ki seemaayein aur rounds ki ginti. Pehle seedha likho, phir sirf wahi sudhaaro jo sudhaarna safe hai.

### Optimal

Observations 2 safe sudhaar dete hain. Dono me se koi output nahi badalta.

**Sudhaar 1: har round chhota karo.** `p - 1` rounds ke baad aakhri `p - 1` jagahein final hain. Wahan jode compare karna bekaar mehnat hai: left bori kabhi bhaari nahi, to kuch nahi hota. To round `p` ko sirf jode `(j, j + 1)` chahiye jahan 0-based indices me `j + 1 ≤ n - p`, yaani 1-based jagahon me jagah `n - p + 1` tak. Round 1 ab bhi saare `n - 1` jode dekhta hai; round `p` `n - p` jode dekhta hai. Kul milaakar zyada se zyada `n · k - k · (k + 1) / 2` comparisons, `k = n` par brute force ka lagbhag aadha.

**Sudhaar 2: jaldi ruko.** Agar kisi round me swap nahi hota, to padosiyon ka har jodaa order me hai, to line sorted hai, aur har baad ka round bhi koi swap nahi karega. Hum ruk kar print kar sakte hain. Ye sorted ya lagbhag sorted line ko O(n) kaam bana deta hai.

Ye ab bhi theek "`k` rounds" kyun hai? Kyunki jo rounds hum chhodte hain, aur jo jode chhodte hain, wo kuch nahi badalte. Hum wahi line print karte hain jo Bhola chhodta.

```
for p = 1 to k:
    swapped = false
    for j = 0 while j + 1 <= n - p:
        if a[j] > a[j + 1]:
            swap a[j] and a[j + 1]
            swapped = true
    if not swapped: break
print a
```

Chalo seema ek jaane hue case par check karte hain. `n = 10`, round `p = 1`: `j + 1 ≤ 9`, to `j` 0 se 8 tak jaata hai, saare 9 jode. Round 5: `j + 1 ≤ 5`, to `j` 0 se 4 tak, jagah 5 aur 6 tak ke jode. Round 4 ke baad jagah 7 se 10 par 60 71 80 93 hain, pehle se final. Sahi.

Chalo Example 2 par jaldi rukna bhi check karte hain. Round 1 `3 1`, `3 2` aur `5 4` ko swap karta hai, `1 2 3 4 5` deta hai. Round 2 koi swap nahi karta, to hum ruk jaate hain. Rounds 3, 4 aur 5 kabhi nahi chalte, aur jawab `1 2 3 4 5` wahi hai.

Ab lalchaane wale galat raaste.

Pehla round ki galat tasveer hai. "Har round sabse badi bori ko ant tak le jaata hai, aur baaki jahan hai wahin rehta hai." Is tasveer ke saath tum `k` sabse bhaari boriyan lekar unhe ant me order me rakhte, aur baaki ko unke purane order me. Example 2 par ye sanyog se chal jaata hai, kyunki `k = n` har bori ko sorted ant me le jaata hai. Example 1 par ye `48 15 27 36 8 52 60 71 80 93` print karta hai. **Lekin ye galat jawab hai!** 5 rounds ke baad asli line `15 27 36 8 48 52 60 71 80 93` hai. Seekh: round har us bori ko 1 jagah left khiskaata hai jiske paar uthayi hui bori jaati hai. Jab kisi algorithm ka saar banao, to saar ko haath ke run par check karo.

Doosra galat raasta chhoti hoti seema hai. `j < n - p` (ya `j + 1 <= n - p`) ki jagah `j < n - p - 1` likhna aasan hai. Pehla version unsorted hisse ka aakhri jodaa chhod deta hai. `n = 2` aur `k = 1` ke saath `j < 0` koi comparison nahi chalata, aur `9 4` `9 4` hi rehta hai. Seema ko round 1 par check karo: use saare `n - 1` jode compare karne chahiye.

Teesra galat raasta rounds ginna hai. `for (p = 1; p < k; p++)` `k - 1` rounds chalata hai. `k = 1` par ye ek bhi nahi chalata. Rounds ko `k = 1` par gino: theek 1.

> **Note:** Range chhoti karna aur jaldi rukna dono ek saboot ki wajah se safe hain: "aakhri `p - 1` jagahein final hain" aur "swap nahi matlab sorted". Optimization jodne se pehle saboot 1 line me likho. Agar nahi likh sakte, to optimization output badal sakta hai.

**Python note: 1 round ka carry view.** Python me 9 · 10^6 kadam ka loop dheema hai, to hamara Python hal poora round ek saath nikaalta hai. Round ke dauraan, position `j` par uthayi hui bori hamesha `a[0..j]` ki sabse bhaari hoti hai. Jode `(j, j + 1)` par "uthayi hui bori" aur `a[j + 1]` me se halki `j` par rehti hai, aur bhaari aage le jaayi jaati hai. To round ke baad jagah `j` par `min(max(a[0..j]), a[j + 1])` hai, aur aakhri jagah par `max(a[0..m])`. `itertools.accumulate(seg, max)` saare running maxima deta hai, aur `map(min, ...)` nayi line deta hai, dono Python ke C code ke andar chalte hain. Rounds ki ginti aur jaldi rukna wahi rehte hain.

**C++: chhote hote rounds, jaldi rukne ke saath.**

```cpp
for (int p = 1; p <= k; p++) {
    bool swapped = false;
    for (int j = 0; j + 1 <= n - p; j++) {
        if (a[j] > a[j + 1]) {
            swap(a[j], a[j + 1]);
            swapped = true;
        }
    }
    if (!swapped) break;
}
```

`swap(a[j], a[j + 1])` C++ ka standard swap hai. Shart `j + 1 <= n - p` shabdon me kehti hai "jode ki right bori zyada se zyada index `n - p` par hai".

**Java: wahi, ek temporary variable ke saath.**

```java
for (int p = 1; p <= k; p++) {
    boolean swapped = false;
    for (int j = 0; j + 1 <= n - p; j++) {
        if (a[j] > a[j + 1]) {
            int t = a[j];
            a[j] = a[j + 1];
            a[j + 1] = t;
            swapped = true;
        }
    }
    if (!swapped) break;
}
```

Java me `int[]` ke 2 elements ke liye swap nahi hai, to hum `t` ke saath 3 line wala swap use karte hain. Ant me `StringBuilder` se print karo.

## Code likho

Agar example aur 2 saboot saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya rounds ka loop theek `k` baar chalta hai, `p = 1` se `k` tak?
- Kya round 1 saare `n - 1` jode compare karta hai?
- Kya swap ki shart strict hai, `a[j] > a[j + 1]`?
- Kya `swapped` har round ki shuruaat me `false` hota hai?
- Kya `k = 0` line bina badle print karta hai, aur kya `n = 1` chalta hai?

[[code-tabs]]

C++, Java, C aur JavaScript chhote hote rounds jaldi rukne ke saath chalaate hain, bilkul upar jaise. Python har round carry view se, `accumulate` aur `map` ke saath, nikaalta hai, aur jab round line ko bina badle chhode tab jaldi ruk jaata hai. Saare 5 wahi line print karte hain jo `k` poore rounds chhodte.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har round ke baad line dekhte hain.

[[visual:rice-rounds-dry-run]]

Round-dar-round 93, 80, 71, 60 aur 52 right end par baith jaate hain. 8 jagah 9 se jagah 8, 7, 6, 5 aur aakhir me 4 tak jaati hai.

**Time complexity:** O(n · k). Round `p` `n - p` comparisons karta hai, to `k` rounds zyada se zyada lagbhag `n · k`, `n = k = 3000` par zyada se zyada lagbhag 4.5 · 10^6. Jaldi rukne ke saath sorted line sirf O(n) leti hai.

**Space complexity:** O(1) extra, rounds in place kaam karte hain. Python version har round ki copy ke liye O(n) use karta hai.

Dilchasp observations:

- **`p` rounds ke baad aakhri `p` jagahein final hain:** `p` sabse bhaari, order me.
- **Bori har round me zyada se zyada 1 jagah left jaati hai.** To bubble sort ko jitne rounds chahiye wo kisi bori ke left jaane ki sabse badi ginti hai, plus 1 round ye dekhne ke liye ki kuch nahi hilta.
- **`k` rounds ke baad aage ka hissa na sorted hai na input.** Insertion sort se milao, jahan achhoota hissa input hai.
- **Dono optimizations 1 line ke saboot se aate hain.** Chhota karna: ant final hai. Jaldi rukna: swap nahi matlab sorted.
- **Ek round ek running maximum hai.** Jagah `j` ko `min(max(a[0..j]), a[j + 1])` milta hai.

Humne kaise test kiya:

- Brute force, `k` poore rounds, ne har chhota test check kiya.
- Ant me halki boriyon wale tests "sirf `k` sabse bhaari hilti hain" pakadte hain.
- `n = 2` aur `k = 1` wale tests, aur jin tests me unsorted hisse ke aakhri jode ko swap chahiye, wo 1 jodaa chhote inner loop ko pakadte hain.
- `k = 1` wale tests `k - 1` rounds pakadte hain.
- `k = 0`, `k = n`, sorted lines, ghatti lines aur dohraaye wazan wale tests har sira check karte hain.

Aam galtiyan:

- Sirf `k` sabse bhaari boriyan hilaana aur baaki ko purane order me chhodna.
- Inner seema `j < n - p - 1` likhna.
- `k - 1` rounds chalaana.
- `>=` use karna, jo barabar boriyon ko bekaar badalta hai (print hui line wahi rehti hai, par mehnat bekaar hai, aur records par ye stability tod deta).
- Har round me `swapped` reset karna bhoolna, jisse jaldi rukna kabhi nahi hota ya bahut jaldi hota hai.

Is chapter ke related problems: `bubble-swap-tally` (poore bubble sort ka har swap gino), `bubble-rounds-early-stop` (jaldi rukne wala bubble sort kitne rounds chalata hai) aur `register-after-k-insertions` (insertion sort ke liye wahi "`k` ke baad roko" sawaal, bahut alag jawab ke saath).

Interview follow-ups:

- **Agar `n` 10^5 hota aur `k` `n` tak?** Tab O(n · k) bahut dheema hai. Ek O(n log k) tareeka hai: `k` rounds ke baad jagah `i` (`i ≤ n - k` ke liye) par pehli `i + k` me se wo sabse halki bori hai jo uske aage pehle se nahi rakhi gayi. `k + 1` size ka min-heap aage ka hissa order me deta hai, aur aakhri `k` jagahein bache hue heap ki sorted boriyan hain.
- **Poora bubble sort kitne swaps karta hai?** Theek inversions ki ginti, jode `i < j` jahan `a[i] > a[j]`; har swap unme se theek 1 theek karta hai. Yahi `bubble-swap-tally` hai.
- **Agar rounds right se left jaate?** Tab har round sabse halki bori aage le jaata hai, aur aakhri `k` ki jagah pehli `k` jagahein final hoti hain.
- **Agar rounds disha badalte rehte?** Ye cocktail shaker sort hai. Ye dheema "ant me halki bori" case theek karta hai, kyunki right se left wala round use ek hi baar me aage tak le jaata hai.
- **Kya bubble sort stable hai?** Haan: barabar boriyan kabhi nahi badli jaatin, to unka order kabhi nahi badalta. Isiliye naam wale records ke liye strict `>` zaroori hai.

**Revision card:** `k` bubble rounds ke baad aakhri `k` jagahon par `k` sabse bade order me hain, aur har doosra element zyada se zyada `k` jagah left gaya; simulate karo, round `p` final ant se pehle ruke aur bina swap wale round par jaldi ruko; O(n · k); `k = 1` aur `n = 2` check karo.

**Simulation tez karne se pehle saabit karo ki har kadam kya tay chhodta hai: saboot batata hai kaunsa kaam chhodna safe hai, aur haath ka run batata hai ki kadam ka tumhara saar sach hai ya nahi.**
