## Samasya

**Alag alag kiraayon ka ek `n x m` grid diya hai. Har wo stall print karo jiska kiraya apni row (gali) me sabse kam aur apne column me sabse zyada ho, `lane column` ke roop me 1 se gin kar, row-major order me, ya `NONE` agar aisa koi stall nahi.**

```
Input:
3 4
6 2 11 9
13 10 15 12
4 7 14 1

Output:
2 2
```

Gali 2, column 2 wale stall ka kiraya 10 hai. Uski gali me kiraye `13, 10, 15, 12` hain, aur 10 sabse kam hai. Uske column me kiraye `2, 10, 7` hain, aur 10 sabse zyada hai. Koi aur stall dono test paas nahi karta.

## Samasya samjho

Turant code par mat koodo. Is problem me 2 niyam hain jo ek jaise dikhte hain, ek row ka niyam aur ek column ka, aur fail hone ka sabse aasan tareeka inhe mila dena hai. To pehle inhe pakka karte hain.

- **Grid:** gali `i` row `i` hai, aur saari galiyon ke stalls columns me line se khade hain. Row aur column bas grid ki 2 dishaayein hain.
- **Niyam 1, row ke baare me:** stall ka kiraya apni gali ka **minimum** hai. Wo apni row ka sabse sasta stall hai.
- **Niyam 2, column ke baare me:** stall ka kiraya apne column ka **maximum** hai. Wo apne column ka sabse mehenga stall hai.
- **Dono ek saath.** Jo stall sirf 1 niyam paas kare wo fair nahi.
- **Saare kiraye alag hain.** Ties ke baare me sochna nahi, aur, jaise hum prove karenge, iska matlab ye bhi hai ki zyada se zyada 1 fair stall hota hai.
- **Output positions hain, kiraye nahi,** 1 se gine hue, ya shabd `NONE`.

Ye raha Sample 1, right me har gali ka minimum aur neeche har column ka maximum:

| | col 1 | col 2 | col 3 | col 4 | lane min |
|---|---|---|---|---|---|
| lane 1 | 6 | 2 | 11 | 9 | 2 |
| lane 2 | 13 | 10 | 15 | 12 | 10 |
| lane 3 | 4 | 7 | 14 | 1 | 1 |
| col max | 13 | 10 | 15 | 12 | |

Stall fair hai jab uska kiraya apni row ke end wale number **aur** apne column ke neeche wale number dono ke barabar ho. Gali 2, column 2 ka 10 akela aisa hai. Gali 1 ka 2 apni gali me sabse sasta hai, par uske column me 10 hai, to wahan wo sabse mehenga nahi. 15 apne column me sabse mehenga hai, par apni gali me bhi sabse mehenga hai, sabse sasta nahi.

> **Note:** Interview me 2 niyam apne shabdon me dohraao aur batao ki har ek kis disha me dekhta hai: "row ke saath minimum, column ke saath maximum". Ulta jodha, "row ke saath maximum, column ke saath minimum", ek alag aur utna hi mashhoor sawaal hai, aur interviewer ke man me dono me se koi bhi ho sakta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, m and the grid -> find the stalls that pass both rules -> print them, or NONE
```

### Input ke sawaal

- Grid kitna bada hai? **`n · m ≤ 10^5` stalls**, aur har side 1 se `10^5` tak kuch bhi ho sakti hai. To `10^5` stalls ki 1 gali allowed hai, aur `10^5` stalls ka 1 column bhi.
- Kya 1 gali ho sakti hai? **Haan.** Tab har column me 1 stall hai, jo apne column me apne aap sabse mehenga hai.
- Kiraya kitna bada? **1 se 10^9 tak.** Ye 32-bit `int` me aata hai, aur hum kiraye sirf compare karte hain, kabhi jodte nahi.
- Kya 2 kiraye barabar ho sakte hain? **Nahi.** Statement vaada karta hai ki saare kiraye alag hain.
- Kya grid kisi tarah sorted hai? **Nahi.** Koi bhi order ho sakta hai.

### Output ke sawaal

- Kitni lines ho sakti hain? Statement kehta hai "har fair stall", to aam taur par ek list. **Alag kiraayon ke saath ye zyada se zyada 1 line hai,** aur hum neeche ise prove karenge. Jab koi nahi, to output ek akeli line `NONE` hai.
- Kya positions 0-based hain? **Nahi: gali aur column 1 se gine jaate hain.** Zyadatar code 0-based indexes use karta hai, to `i + 1` aur `j + 1` print hote hain.
- Row-major order kya hai? Upar se gali by gali, aur gali ke andar left se right. Zyada se zyada 1 stall ke saath iska khaas fark nahi, par order ka niyam har case me output unique rakhta hai.

Ab task samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch grids haath se dekhte hain.

**Example 1:** Sample 1 → `2 2`.

**Kyun ye example?** Isme fair stall grid ke beech me hai, kinaare par nahi. Isme jaal bhi hain: poore grid ka sabse sasta stall (1) fair nahi, poore grid ka sabse mehenga stall (15) fair nahi, aur ulte niyam paas karne wala ek stall maujood hai (gali 1, column 3 ka 11: apni gali me sabse mehenga aur apne column me sabse sasta).

**Example 2:** grid `1 4 / 3 2` → `NONE`.

**Kyun ye example?** Har gali ka ek minimum hai aur har column ka ek maximum, phir bhi koi stall dono nahi. Jawab khaali ho sakta hai, aur code ko kuch nahi ki jagah `NONE` print karna chahiye.

**Example 3:** 1 gali, `8 3 9 1 6` → `1 4`.

**Kyun ye example?** Ye ek cell ke baad sabse chhota grid hai. Har column me sirf 1 stall hai, to niyam 2 hamesha sach hai, aur fair stall bas gali ka sabse sasta stall hai. 1-gali wale grid me hamesha theek 1 fair stall hota hai.

**Example 4:** grid `1 2 3 / 4 5 6 / 7 8 9` → `3 1`.

**Kyun ye example?** Galiyon ke minimum saare column 1 me hain (`1, 4, 7`), aur column 1 ka maximum neeche wala 7 hai. To fair stall bottom-left corner hai. Sabse mehenga stall, 9, bottom-right par hai, aur niyam ulajhane wala hal wahan ya top-right par pahunchta hai.

Chalo Example 1 ka har stall haath se check karte hain, pehle cell se shuru karke. Har stall ke liye uski gali me kuch sasta dhoondhte hain, aur uske column me kuch mehenga.

- Gali 1, column 1, kiraya 6: gali 1 me 2 hai, jo sasta hai. Fair nahi.
- Gali 1, column 2, kiraya 2: gali 1 me isse sasta kuch nahi. Column 2 `2, 10, 7` hai, aur 10 mehenga hai. Fair nahi.
- Gali 1, column 3, kiraya 11: gali 1 me 6 hai, sasta. Fair nahi.
- Gali 1, column 4, kiraya 9: gali 1 me 6 hai, sasta. Fair nahi.
- Gali 2, column 1, kiraya 13: gali 2 me 10 hai, sasta. Fair nahi.
- Gali 2, column 2, kiraya 10: gali 2 `13, 10, 15, 12` hai, kuch sasta nahi. Column 2 `2, 10, 7` hai, kuch mehenga nahi. **Fair.**
- Gali 2, columns 3 aur 4: 10 dono se sasta hai. Fair nahi.
- Gali 3, columns 1 se 3: column 4 ka 1 sasta hai. Fair nahi.
- Gali 3, column 4, kiraya 1: gali 3 me isse sasta kuch nahi. Column 4 `9, 12, 1` hai, aur 9 mehenga hai. Fair nahi.

Sirf `2 2`.

Observations:

- **Niyam 1 sirf gali par tika hai, us gali ke kis stall par nahi.** "Kya ye kiraya gali `i` ka minimum hai?" wahi hai jo "kya ye kiraya `min(lane i)` ke barabar hai?". Gali `i` ka minimum us gali ke saare `m` stalls ke liye ek hi number hai.
- **Niyam 2 sirf column par tika hai.** Usi tarah, ye hai "kya ye kiraya `max(column j)` ke barabar hai?".
- **To har gali me niyam 1 ka theek 1 candidate hai.** Alag kiraayon ke saath gali me sirf 1 stall gali ke minimum ke barabar ho sakta hai.
- **Jawab wahan hai jahan gali ka minimum column ke maximum ke upar baitha ho.**
- **Har example me zyada se zyada 1 fair stall dikhta hai.** Dekhenge kyun.

**Pehle ek galat raasta.** Jaldi me code karte hue "sabse chhota" aur "sabse bada" bahut aasaani se jagah badal lete hain. Koi likhta hai "apni gali me sabse zyada aur apne column me sabse kam". Example 1 par galiyon ke maximum 11, 15 aur 14 hain, saare column 3 me, aur column 3 `11, 15, 14` hai, jiska minimum gali 1 ka 11 hai. To ye code `1 3` print karta hai. **Lekin ye galat jawab hai!** Jawab `2 2` hai. Ulta jodha ek asli cheez hai jiska apna jawab hai, aur zyadatar grids par wo jawab koi alag stall hai ya kuch bhi nahi. **Seekh: comparison likhne se pehle zor se bolo ki wo kis disha me dekhta hai aur use chhoti value chahiye ya badi.**

**Doosra galat raasta.** Koi niyam 2 sahi likhta hai par niyam 1 me galti se har stall ko uski gali ke maximum se compare karta hai. "Apni gali me sabse zyada aur apne column me sabse zyada" kisi bhi grid me theek 1 stall ke liye sach hai: poore grid ka sabse mehenga stall, kyunki usse mehenga kahin kuch nahi. Example 1 par ye `2 3` print karta hai, yaani 15. Example 2 par, jahan jawab `NONE` hai, ye `1 2` print karta hai, yaani 4. **Lekin ye galat jawab hai!** **Seekh: jo niyam har grid ke global maximum ke liye sach ho, wo us sawaal ka sahi niyam nahi ho sakta jiska jawab khaali bhi ho sakta hai.** Agar tumhara code random tests par kabhi `NONE` print nahi karta, to niyam par shak karo.

### Brute force

Seedha tareeka definition ko stall by stall follow karta hai: har stall ke liye uski gali aur uska column scan karo.

```
for each stall (i, j):
    lowest  = true
    for k in 0 .. m-1: if a[i][k] < a[i][j]: lowest = false
    highest = true
    for k in 0 .. n-1: if a[k][j] > a[i][j]: highest = false
    if lowest and highest: print (i + 1, j + 1)
if nothing was printed: print NONE
```

Ye sahi hai: ye theek statement ke 2 niyam check karta hai.

Ye kitna dheema hai? `n · m` stalls me se har ek `n + m` steps leta hai, to kul `n · m · (n + m)`. Yahan grid ki **shakal** bahut maayne rakhti hai:

- `316 x 316` ke square grid me lagbhag `10^5` stalls hain, har ek `632` steps leta hai: kul lagbhag `6.3 · 10^7` steps. Ye tez hai.
- `10^5` stalls ki 1 gali wale grid me har stall `10^5 + 1` steps leta hai: lagbhag `10^10` steps. Uspar C++ version 1 second ki limit ke saamne lagbhag 4 seconds leta hai, aur `10^5` stalls ke 1 column par, jahan har step memory me doosri row par koodta hai, 15 seconds se zyada.

To worst case lamba patla grid hai, aur tests me wo hai. Jab bhi limit `n · m ≤ 10^5` ke roop me ho aur har side par alag bound na ho, yaad rakho ki `n + m` `n · m + 1` jitna bada ho sakta hai.

Barbaadi kahan hai? Gali `i` ka har stall gali `i` dobara scan karta hai aur wahi minimum phir paata hai. Column `j` ka har stall column `j` dobara scan karta hai aur wahi maximum phir paata hai. Wahi `n + m` numbers, galiyon ke minimum aur columns ke maximum, `n · m` baar dobara nikaale jaate hain.

### Optimal

Ye numbers ek baar nikaalo.

**Pass 1.** Har gali `i` ke liye `rowMin[i] = min(a[i][0], ..., a[i][m - 1])`.

**Pass 2.** Har column `j` ke liye `colMax[j] = max(a[0][j], ..., a[n - 1][j])`.

**Pass 3.** Har stall theek tab fair hai jab `a[i][j] == rowMin[i]` aur `a[i][j] == colMax[j]`. Har fair stall ke liye row-major order me `i + 1` aur `j + 1` print karo, ya agar kuch print nahi hua to `NONE`.

Har pass har stall ek baar padhta hai, to kul lagbhag `3 · n · m` steps, limit par `3 · 10^5`, grid ki shakal chahe jo ho.

Chalo Example 1 chalate hain:

- Pass 1: `rowMin = [2, 10, 1]`.
- Pass 2: `colMax = [13, 10, 15, 12]`.
- Pass 3: gali 1 ko kiraya 2 chahiye aur column `j` ko `colMax[j]`. 2 column 2 me hai, jahan maximum 10 hai: nahi. Gali 2 ko kiraya 10 chahiye; wo column 2 me hai, jiska maximum 10 hai: **haan**, `2 2` print karo. Gali 3 ko kiraya 1 chahiye; wo column 4 me hai, jiska maximum 12 hai: nahi.

Aur Example 2, `1 4 / 3 2`: `rowMin = [1, 2]` aur `colMax = [3, 4]`. 1 column 1 me hai, jiska maximum 3 hai; 2 column 2 me hai, jiska maximum 4 hai. Koi match nahi: `NONE`.

**Zyada se zyada 1 fair stall kyun?** Maan lo 2 alag stalls fair hain: `P` gali `r1`, column `c1` me, aur `Q` gali `r2`, column `c2` me.

- Agar `r1 = r2`, to dono ek hi gali ke minimum hain. Alag kiraayon ke saath gali ka sirf 1 minimum hota hai, to `P` aur `Q` ek hi stall hain.
- Agar `c1 = c2`, to dono ek hi column ke maximum hain, aur wahi tark lagta hai.
- Warna galiyan alag hain aur columns alag. Gali `r1`, column `c2` wale stall `X` ko dekho. `P` gali `r1` ka minimum hai, aur `X` us gali ka doosra stall hai, to `P < X`. `Q` column `c2` ka maximum hai, aur `X` us column ka doosra stall hai, to `X < Q`. Milakar, `P < Q`.
- Ab gali `r2`, column `c1` wale stall `Y` ko dekho. `Q` gali `r2` ka minimum hai, to `Q < Y`. `P` column `c1` ka maximum hai, to `Y < P`. Milakar, `Q < P`.

`P < Q` aur `Q < P` dono sach nahi ho sakte, to 2 fair stalls namumkin hain. **Zyada se zyada 1 hai.** Proof har strict `<` me "alag kiraye" use karta hai: barabar kiraye allowed hon, to jis grid me har kiraya 5 hai usme har stall fair hai.

Chalo proof numbers par dekhte hain. Example 1 me maan lo gali 3, column 4 ka 1 bhi fair hota, asli wale ke saath, yaani gali 2, column 2 ke 10 ke saath. Gali 3, column 2 me `X` lo: wo 7 hai. Wo 1 ki gali me hai, to `1 < 7`; wo 10 ke column me hai, to `7 < 10`. Phir gali 2, column 4 me `Y` lo: wo 12 hai. Wo 10 ki gali me hai, to `10 < 12`, aur 1 ke fair hone ke liye `12 < 1` sach hona chahiye, jo galat hai. 1 theek wahin fail hota hai jahan proof kehta hai ki doosra fair stall fail hoga.

> **Note:** Kyunki jawab me zyada se zyada 1 stall hai, kuch log pehle match par ruk jaate hain. Yahan ye theek hai, par saare stalls par loop big-O me kuch extra nahi leta, code ko statement ke kareeb rakhta hai, aur barabar kiraayon wale follow-up me bhi sahi rehta hai, jahan bahut se stalls fair ho sakte hain. Hum har match print karte hain.

**C++.**

```cpp
vector<int> rowMin(n), colMax(m);
for (int i = 0; i < n; i++) {
    int best = g[i][0];
    for (int j = 1; j < m; j++) best = min(best, g[i][j]);
    rowMin[i] = best;
}
for (int j = 0; j < m; j++) {
    int best = g[0][j];
    for (int i = 1; i < n; i++) best = max(best, g[i][j]);
    colMax[j] = best;
}
// then: fair when g[i][j] == rowMin[i] && g[i][j] == colMax[j]
```

Har running value apni gali ya column ke pehle asli element se shuru hoti hai, 0 se nahi. Minimum ke liye 0 se shuru karna galat hota, kyunki saare kiraye kam se kam 1 hain aur 0 har comparison jeet jaata.

**Java.**

```java
int[] rowMin = new int[n], colMax = new int[m];
for (int i = 0; i < n; i++) {
    int best = g[i][0];
    for (int j = 1; j < m; j++) best = Math.min(best, g[i][j]);
    rowMin[i] = best;
}
for (int j = 0; j < m; j++) {
    int best = g[0][j];
    for (int i = 1; i < n; i++) best = Math.max(best, g[i][j]);
    colMax[j] = best;
}
// then: fair when g[i][j] == rowMin[i] && g[i][j] == colMax[j]
```

Wahi steps. `new int[n]` array ko 0 se bharta hai, jo theek upar wala jaal hai, isliye code use hone se pehle har entry asli kiraayon se set karta hai.

**Complexity ke dabbe.** Brute force `O(n · m · (n + m))` hai. Har gali sort karne se uska minimum `O(m log m)` me milta, par hume sirf minimum chahiye, jo 1 scan `O(m)` me deta hai. Heap ya binary search ke paas bhi dene ko kuch nahi. `O(n · m)` sabse achha mumkin hai, kyunki jo stall hum kabhi na padhein wahi akela fair ho sakta hai, to har kiraya kam se kam ek baar padhna hi padega.

## Code likho

Idea hai 2 pehle se nikaale arrays aur har stall par 1 comparison. Pehle sanity checks:

- Kya `rowMin` ek **row** par **minimum** hai, aur `colMax` ek **column** par **maximum**?
- Kya dono running values asli kiraye se shuru hoti hain, 0 se nahi?
- Kya pass 3 dono arrays se compare karta hai, `&&` se jode hue?
- Kya print hui positions `i + 1` aur `j + 1` hain?
- Kya `NONE` tab print hota hai jab kuch match na hua, aur sirf tab?
- Kya output row-major order me hai: bahar ke loop me `i`, andar ke loop me `j`?

**Input size ke baare me.** 10 digits tak ke `10^5` tak kiraye, to input kai sau KB tak ja sakta hai. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai; Java `BufferedReader` aur `StringTokenizer` wali chhoti `In` class.

**Patle grids ke baare me.** `n = 10^5` aur `m = 1` ke saath `vector<vector<int>> g(n, vector<int>(m))` `10^5` chhote vectors banata hai. Limits ke andar ye chalta hai, par har ek ka apna chhota allocation hai. C version grid ko 1 flat block me rakhta hai aur stall `(i, j)` ko `g[i * m + j]` par padhta hai, jo wahi grid hai bina per-row kharche ke. Wo dono arrays grid par ek hi pass me nikaalta hai: har kiraya apni gali ka minimum aur apne column ka maximum update karta hai.

**Brute force ke saamne test karo.** 6 x 6 tak ke random grids par stress test akela kaafi nahi, kyunki random grids me fair stall kam hi hota hai: random 6 x 6 grid ke liye chance sirf lagbhag 1 in 77 hai, to sahi aur ulta dono hal baar baar `NONE` print karte hain. Iski jagah aise tests banao jo fair stall **plant** karein: ek gali ko sirf chune hue value se upar ke kiraye do, ek column ko sirf usse neeche ke, aur chuni hui value wahan rakho jahan wo kaat-te hain. Ulti shakal bhi plant karo, jo ulte niyam pakadne wala test hai.

[[code-tabs]]

C++ aur Java programs step by step milte hain: grid padho, galiyon ke minimum ke liye pass 1, columns ke maximum ke liye pass 2, matches print karne ke liye pass 3, phir agar output abhi bhi khaali ho to `NONE`. Python wahi `min(g[i])` aur ek column par `max` se karta hai. JavaScript kiraye 1 flat array me rakhta hai aur C ki tarah dono arrays 1 loop me update karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Dekhte hain galiyon ke minimum, phir columns ke maximum kaise bharte hain, aur phir wo 1 stall jo dono se milta hai.

[[visual:fair-stall-dry-run]]

`row_min` `2, 10, 1` banta hai aur `col_max` `13, 10, 15, 12`. Sirf gali 2, column 2 milta hai, to output `2 2` hai.

**Time complexity:** `O(n · m)`: grid par 3 passes, limit par lagbhag `3 · 10^5` steps, jabki 1-gali grid par brute force ko `10^10` tak lagte hain.

**Space complexity:** grid ke liye `O(n · m)`, aur 2 arrays ke liye `O(n + m)`.

Dilchasp observations:

- **Har cell ka aisa sawaal jo sirf uski row aur uske column par tika ho** lagbhag hamesha har row ke 1 aur har column ke 1 pehle se nikaale value se hal ho jaata hai. Ye wahi chaal hai jo rows aur columns ko in place mark karne me hai, is chapter ka ek aur pattern.
- **Aise stall ko saddle point kehte hain.** Apni row me wo sabse neecha point hai, apne column me sabse ooncha, jaise ghode ki kaathi (saddle) ka beech.
- **Alag values ke saath zyada se zyada 1.** Proof ko sirf 2 sahayak stalls chahiye, us rectangle ke baaki 2 kone jo 2 candidates banaate.
- **Barabar values ke saath bahut se saddle points ho sakte hain,** aur tab sabki value ek hi hoti hai. To "zyada se zyada 1" wali baat sach me alag kiraayon par tiki hai.
- **Brute force ke liye worst case patla grid hai,** square wala nahi. `n · m` par limit ho to hamesha poochho ki `n + m` kitna ho sakta hai.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya.
- Random jagahon par, top-left aur bottom-right corner par plant kiye fair stalls position printing aur 1-based numbers check karte hain.
- Plant kiye ulte stall wale grids, aur Sample 1, ulte niyam pakadte hain.
- Jin grids ka jawab `NONE` hai (zyadatar random grids, Sample 2) wo gali ke maximum se compare karne wala hal pakadte hain, kyunki wo kabhi `NONE` print nahi karta.
- 1-gali aur 1-column grids check karte hain ki niyam 2 ya niyam 1 ke trivial hone se kuch toot-ta nahi.
- `10^5` stalls wale 1-gali aur 1-column grids har stall dobara scan karne wale idea ka time out karate hain.
- `10^9` tak ke kiraye check karte hain ki kuch overflow nahi hota.

Aam galtiyan:

- Niyam ulat dena: row ka maximum aur column ka minimum.
- Row maximum se compare karna, jo hamesha grid ka sabse mehenga stall paata hai.
- Running minimum 0 se shuru karna.
- 0-based positions print karna.
- `NONE` bhool jaana, ya use kisi stall ke saath print karna.
- Har stall ke liye gali aur column dobara scan karna, jo square grids par theek hai aur patle grids par bahut dheema.

Is chapter ke related problems: `count-sorted-grid-at-most` (ek sorted grid, jahan row ki baat aur column ki baat milakar chalne me use hoti hai), `zero-rows-cols-marking` (har row aur har column ke flags ek baar nikaal kar har cell par lagana) aur `layer-sums-rings` (har cell ka sawaal cell ki ring se jude value se hal).

Interview follow-ups:

- **Agar kiraye repeat ho sakein to?** Wahi 3 passes phir bhi har wo stall paate hain jo apni gali ke minimum aur apne column ke maximum ke barabar ho; ab bahut se ho sakte hain, sab ek hi kiraye ke. Sabko row-major order me print karo.
- **Ulte stall ka kya, apni gali me sabse zyada aur apne column me sabse kam?** `min` aur `max` badal do: `rowMax` aur `colMin`. Wahi proof dikhata hai ki zyada se zyada 1 hai.
- **Agar sirf aise stalls ki ginti chahiye?** Print ki jagah gino; alag kiraayon ke saath ye 0 ya 1 hai.
- **Agar grid ek game ki payoff table ho?** Galiyon ke minimum me sabse bada wo hai jo gali chunne wala guarantee kar sakta hai, aur columns ke maximum me sabse chhota wo jo column chunne wala guarantee kar sakta hai. Saddle point theek tab hota hai jab ye 2 numbers barabar hon, aur tab saddle point ki value wahi number hai. Example 1 par check karo: sabse bada gali minimum 10 hai aur sabse chhota column maximum 10 hai.
- **Agar kiraye ek ek karke badlein aur har badlaav ke baad jawab dena ho?** Har gali aur har column ke liye ek multiset (ya lazy deletion wala heap) rakho, taaki har minimum aur maximum `O(log)` time me update ho, aur hisaab rakho ki abhi kin galiyon me matching stall hai.

**Revision card:** 1 ya 2 passes me `rowMin[i]` aur `colMax[j]`; stall fair hai jab `a[i][j] == rowMin[i] == colMax[j]`; alag kiraayon ke saath zyada se zyada 1 (kone wale stalls `(r1, c2)` aur `(r2, c1)` dete hain `P < Q < P`); `O(n · m)`; khaali ho to `NONE`; har stall par dobara scan kabhi nahi.

**Jab 1 cell ka sawaal sirf uski row aur uske column par tika ho, pehle har row ka 1 aur har column ka 1 number nikaalo, aur har cell 2-comparison ka check ban jaata hai.**
