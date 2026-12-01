## Samasya

**`n` codes `a[1..n]` ka ek dher aur ek number `k` diya hai. Insertion sort ke sirf pehle `k` steps chalao (step `i` sheet `i + 1` ko upar ki har badi sheet ke paar khiskaata hai) aur dher ko us pal jaisa hai waisa print karo.**

```
Input:
7 4
31 12 45 7 28 50 3

Output:
7 12 28 31 45 50 3
```

Step 1 12 ko 31 ke upar le jaata hai. Step 2 45 ko wahin chhodta hai. Step 3 7 ko sabse upar le jaata hai. Step 4 28 ko 12 aur 31 ke beech rakhta hai. Phir ghanti bajti hai. 50 aur 3 wali sheets steps 5 aur 6 ka intezaar kar rahi thin, jo kabhi nahi hote, to wo neeche theek wahin rehti hain jahan thin.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki ek step kya karta hai, aur ek step kaun si sheets chhoo sakta hai.

Insertion sort dher ke **upar ek sorted hissa** rakhta hai aur use har step me 1 sheet se badhaata hai. Shuru me sorted hissa sirf sheet 1 hai: akeli sheet hamesha "order me" hoti hai. **Step `i` sheet `i + 1` uthata hai**, sorted hisse ke neeche ki pehli sheet, aur use upar khiskaata hai. Wo upar ki har us sheet ke paar jaati hai jiska code **bada** hai aur pehli aisi sheet ke theek neeche rukti hai jiska code **chhota ya barabar** ho, ya bilkul upar. Uske baad sorted hissa 1 sheet lamba ho jaata hai.

Sample par steps gino. `n = 7` sheets hain, to poore sort ko `n - 1 = 6` steps chahiye: steps 1 se 6 sheets 2 se 7 ko sambhaalte hain. Sheet 1 ko apna step kabhi nahi chahiye. Yahan ghanti step `k = 4` ke baad bajti hai, to sheets 2, 3, 4 aur 5 ko apne steps mile, aur sheets 6 aur 7 ko nahi.

Ab wo details jo output tay karti hain:

- **`k` steps ginta hai, sheets nahi.** `k` steps ke baad `k + 1` sheets lag chuki hain: sheet 1 aur wo `k` sheets jo daali gayin. Off-by-one theek aisi hi jagah chhupta hai.
- **Sheet sirf upar jaati hai, aur sirf bade codes ke paar.** Wo kabhi neeche nahi jaati, aur barabar code wali sheet ko kabhi nahi laanghti.
- **`k = 0` allowed hai.** Ghanti step 1 se pehle bajti hai, to hum dher bina badle print karte hain.
- **`k = n - 1` sabse badi value hai.** Tab har sheet ka step ho chuka, aur poora dher sorted hai.
- **Hum saare `n` codes print karte hain,** upar se, 1 line par.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, k, a -> run (or reason about) steps 1..k -> print the whole pile from the top
```

Abhi hum nahi jaante ki steps sach me chalaane padenge, ya seedhe nateeje par kood sakte hain. Is problem ka sawaal yahi hai.

> **Note:** Jab task kahe "algorithm ko `k` steps ke baad roko", to pehle likho ki 1 step kya badalta hai aur kya chhod deta hai. "`k` steps ke baad kaisa dikhta hai?" ka jawab aksar usi vaakya me chhupa hota hai.

### Input ke baare me sawaal

- Kitni sheets? **1 se 5000 tak.**
- Kitne steps? **0 se `n - 1` tak.** `k = 0` matlab kuch nahi hota, `k = n - 1` matlab poora sort.
- Ek code kitna bada? **1 se 10^9 tak.** Ye 32-bit `int` me aata hai, aur hum codes jodte nahi, to overflow nahi hai.
- Kya codes dohra sakte hain? **Haan.** Barabar codes ek doosre ko paar nahi karte, par kyunki wo ek hi number hain, print hui line dono tarah same dikhti hai.
- Kya dher pehle se sorted hai? **Ho sakta hai.** Tab koi step kuch nahi hilaata.

### Output ke baare me sawaal

- Kitne numbers? **Hamesha `n`,** poora dher, sirf sorted hissa nahi.
- Kya hamesha jawab hai? **Haan.** Steps tay hain, to `k` steps ke baad ka dher 1 tay list hai.
- Kya kai output sahi ho sakte hain? **Nahi.**

Chhote sawaal, par har ek maayne rakhta hai: `k + 1` ki ginti, `k = 0` ka case, aur dher ka achhoota neeche wala hissa bhi print karna.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 7, k = 4`, codes `31 12 45 7 28 50 3` → `7 12 28 31 45 50 3`.

**Kyun ye example?** Isme ek step hai jo sheet ko 1 jagah hilaata hai (12), ek step jo kuch nahi hilaata (45), ek step jo sheet ko bilkul upar tak le jaata hai (7) aur ek step jo beech me rukta hai (28). Isme rukne ki jagah ke neeche bhi sheets hain, 50 aur 3, aur 3 sabse chhota code hai. Jo hal zyada sort karta hai wo 3 ko upar le jaata hai, jo galat hai.

**Example 2:** `n = 4, k = 0`, codes `9 4 6 1` → `9 4 6 1`.

**Kyun ye example?** Koi step chalta hi nahi, to output hi input hai. `for i = 1 to k + 1` jaisa likha simulation loop 1 step zyada chalata hai aur yahan 9 aur 4 ko badal deta hai. Neeche ka optimal idea pehle `k + 1 = 1` code ko sort karta hai, jo kuch nahi badalta, bilkul jaisa hona chahiye.

**Example 3:** `n = 5, k = 4`, codes `5 5 2 9 2` → `2 2 5 5 9`.

**Kyun ye example?** Ye poora sort hai, `k = n - 1`, dohraaye codes ke saath. Doosra 5 sirf bade codes ke paar khiskta hai, to pehle 5 ke neeche rukta hai. Har sheet ka step ho chuka, to nateeja sorted list hai.

Chalo Example 1 par index 0 se shuru karte hain aur har step haath se chalaate hain. `|` sorted hisse ka ant dikhata hai.

- Shuruaat: `31 | 12 45 7 28 50 3`. Akeli sheet 1 sorted hai.
- Step 1 12 uthata hai. Kya 31 12 se bada hai? Haan, to 31 1 jagah neeche jaata hai. Upar kuch nahi, to 12 sabse upar jaata hai: `12 31 | 45 7 28 50 3`.
- Step 2 45 uthata hai. Kya 31 45 se bada hai? Nahi, to 45 wahin rehta hai: `12 31 45 | 7 28 50 3`.
- Step 3 7 uthata hai. 45, 31 aur 12 sab bade hain, to sab 3 1 jagah neeche jaate hain, aur 7 sabse upar jaata hai: `7 12 31 45 | 28 50 3`.
- Step 4 28 uthata hai. 45 bada hai, 31 bada hai, 12 nahi. To 28 12 ke theek neeche rukta hai: `7 12 28 31 45 | 50 3`.

Ghanti bajti hai. Hum `7 12 28 31 45 50 3` print karte hain. Ye haath ka run hi shabdon me brute force hai: theek wahi karo jo teacher karti hain.

Haath ke run ki aakhri line dekho aur 2 cheezein notice karo:

- **`|` ke upar ka hissa sorted hai.** Usme `7 12 28 31 45` hain, jo theek input ke pehle 5 codes hain, `31 12 45 7 28`, sorted order me.
- **`|` ke neeche ka hissa input hai, bina badle.** `50 3` 6th aur 7th codes the, aur ab bhi 6th aur 7th codes hain.

Observations:

- **Step `i` sirf sheets 1 se `i + 1` ko chhoota hai.** Wo sheet `i + 1` uthata hai aur use upar ki sheets me le jaata hai. Uske neeche kuch nahi hilta.
- **Step `i` ke baad sheets 1 se `i + 1` sorted order me hain.** Insertion sort ka poora matlab yahi hai: har step sorted hisse me 1 aur sheet daalta hai.
- **To `k` steps ke baad sheets 1 se `k + 1` me pehle `k + 1` codes sorted hain, aur sheets `k + 2` se `n` achhooti hain.**
- **Output me saare `n` codes hone chahiye,** achhoote wale bhi.

### Brute force

Seedha tareeka steps ko theek waise chalata hai jaise statement batata hai.

```
for i = 1 to k:                  // step i handles sheet i + 1 (index i, 0-based)
    key = a[i]
    j = i - 1
    while j >= 0 and a[j] > key:
        a[j + 1] = a[j]          // shift the larger sheet down 1 place
        j = j - 1
    a[j + 1] = key               // drop the new sheet into the gap
print a
```

Ye saaf sahi hai: ye khud algorithm hai. Loop me `>` (`>=` nahi) ka matlab hai ki sheet barabar code ke neeche rukti hai, jaise statement kehta hai.

Ye kitna dheema hai? Step `i` zyada se zyada `i` sheets khiskaata hai, to `k` steps zyada se zyada `1 + 2 + ... + k = k · (k + 1) / 2` sheets khiskaate hain. `n = 5000` aur `k = 4999` ke saath, ghatte order wale dher par, ye lagbhag **1.25 · 10^7 shifts** hain. Har shift 1 comparison aur 1 copy hai, to C++ aur Java ise kuch milliseconds me khatam kar dete hain. Ye L1 problem hai, aur yahan imaandaar sach ye hai ki **brute force C++ aur Java me kaafi tez hai**. Saade Python me wahi 1.25 · 10^7 loop kadam kuch second lete hain, limit ke kareeb. Yahi hamara `brute.py` hai, aur judge ise chhote tests check karne ke liye use karta hai.

To aage kyun dekhein? Kyunki upar ke observations ek chhota program dete hain jo har bhasha me tez hai, aur ye wo soch hai jo tum baar-baar use karoge: `k` steps ke baad ki haalat batao, aur wo haalat seedhe nikaalo.

> **Note:** Insertion sort O(n + inversions) leta hai: har shift theek 1 aisa sheets ka jodaa theek karta hai jo galat order me hai. Ghatte dher me aise sabse zyada jode hain, `n · (n - 1) / 2`, to wo har insertion sort ka sabse dheema input hai. Hamare sabse bade tests yahi use karte hain.

### Optimal

Chalo mukhya baat dhyan se saabit karte hain, kyunki poora optimal hal isi par khada hai.

**Daava:** step `i` ke baad sheets 1 se `i + 1` me input ke pehle `i + 1` codes sorted order me hain, aur sheets `i + 2` se `n` me input codes `a[i + 2..n]` bina badle hain.

**Kyun?** Step 1 se pehle (`i = 0`), akeli sheet 1 "sorted" hai, aur uske neeche sab achhoota hai. Ab maano daava step `i - 1` ke baad sach hai. Step `i` sheet `i + 1` uthata hai. Wo ab bhi input code `a[i + 1]` hai, kyunki kisi pehle step ne use nahi chhua. Step use sorted hisse ke bade codes ke paar khiskaata hai aur khaali jagah me rakhta hai. Sorted hissa order me tha, aur naya code har us code ke baad aata hai jo bada nahi aur har bade code se pehle, to upar ki `i + 1` sheets phir order me hain. Wo purane `i` codes aur `a[i + 1]` hain, to wo pehle `i + 1` input codes hain. `i + 1` ke neeche ki sheets ko kabhi dekha hi nahi gaya. To daava step `i` ke baad bhi sach hai, aur induction se har step ke baad.

`i = k` ke saath daava seedhe jawab deta hai:

```
answer = sorted(a[1..k + 1]) followed by a[k + 2..n]
```

Ye `k + 1` codes ka 1 sort aur 1 copy hai. Koi shifting loop nahi.

Chalo is idea ke saath Example 1 chalaate hain. `k = 4`, to hum pehle `k + 1 = 5` codes lete hain: `31 12 45 7 28`. Sorted, wo `7 12 28 31 45` hain. Baaki `50 3` hai. Hum `7 12 28 31 45 50 3` print karte hain, haath ke run wali hi line. Example 2: `k = 0`, to hum pehla 1 code sort karte hain, `9`, jo kuch nahi badalta, aur baaki `4 6 1` hai: `9 4 6 1`. Example 3: `k = 4 = n - 1`, to hum saare 5 codes sort karte hain: `2 2 5 5 9`, aur baaki kuch nahi.

Ab lalchaane wale galat raaste.

Pehla ginti ka hai. "Ghanti `k` steps ke baad baji, to pehli `k` sheets sorted hain." Sahi lagta hai, aur jis dher me sheet `k + 1` pehle se upar ki har cheez se badi ho, wahan ye sahi jawab bhi print karta hai. **Lekin ye galat jawab hai!** Example 1 par ye `31 12 45 7` ko `7 12 31 45` me sort karta hai aur 28 ko unke neeche chhod deta hai: `7 12 31 45 28 50 3`. 4th step theek wahi tha jisne 28 ko hilaaya. Seekh: step 1 pehle hi 2 sheets sambhaalta hai, sheet 1 aur sheet 2. Kisi formula par bharosa karne se pehle use `k = 1` par gino: 1 step, 2 sheets order me.

Doosra galat raasta khud brute force me hai. Bahut log shifting loop `while (j > 0 && a[j] > key)` likhte hain. Ye lagbhag `j >= 0` jaisa dikhta hai, aur jab bhi nayi sheet upar se neeche kahin rukti hai tab kaam karta hai. Par jab naya code upar wali sheet se chhota ho, to loop `a[0]` se compare kiye bina `j = 0` par ruk jaata hai, aur nayi sheet index 1 par, ek bade code ke neeche, aa jaati hai. Example 1 par step 3 7 ko 12 ke upar ki jagah neeche rakh deta hai. Loop ko aisi key se check karo jo bilkul upar tak jaani chahiye.

Teesra galat raasta poore dher ko sort karna hai. Ye "insertion sort sort karta hai" sochne se aata hai, aur Example 3 paas kar leta hai, jahan `k = n - 1`. Par Example 1 par ye 3 ko upar le jaata hai, aur 3 ko kabhi chhua hi nahi gaya. Jab algorithm jaldi roka jaaye, to jis hisse tak wo abhi nahi pahuncha wo ab bhi input hai.

> **Note:** "Step `i` ke baad ye hissa sorted hai aur wo hissa achhoota" jaise daave ko **loop invariant** kehte hain. Ise ek baar 1 step ke liye saabit karna, aur shuruaat par check karna, tumhe kitne bhi steps ke baad ki haalat bata deta hai. Is chapter ke har sorting algorithm ke baare me sochne ka ye sabse saaf tareeka hai.

**C++: pehle `k + 1` codes ki copy sort karo, phir baaki copy karo.**

```cpp
vector<int> pre(a.begin(), a.begin() + k + 1);
sort(pre.begin(), pre.end());
vector<int> res;
for (int x : pre) res.push_back(x);
for (int i = k + 1; i < n; i++) res.push_back(a[i]);
for (int i = 0; i < n; i++) cout << res[i] << (i + 1 < n ? ' ' : '\n');
```

`a.begin() + k + 1` chahiye wale aakhri index se 1 aage hai, to `pre` me indices 0 se `k` hain, yaani sheets 1 se `k + 1`. `k = n - 1` par ye poora array hai, aur doosra loop kuch nahi karta.

**Java: wahi `Arrays.copyOfRange` ke saath.**

```java
int[] pre = Arrays.copyOfRange(a, 0, k + 1);
Arrays.sort(pre);
int[] res = new int[n];
int len = 0;
for (int x : pre) res[len++] = x;
for (int i = k + 1; i < n; i++) res[len++] = a[i];
```

`Arrays.copyOfRange(a, 0, k + 1)` indices 0 se `k` copy karta hai, end index shaamil nahi hota. Phir output `StringBuilder` se banao, kyunki 5000 numbers ek-ek karke `System.out.print` se print karna dheema hai.

## Code likho

Agar example aur invariant saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya hum theek `k + 1` codes sort karte hain, indices 0 se `k`?
- Kya `k = 0` dher ko bina badle chhodta hai?
- Kya `k = n - 1` poora dher sort karta hai, ant ke paar padhe bina?
- Kya index `k` ke baad ke codes apne asli order me copy hote hain?
- Kya hum saare `n` codes print karte hain, 1 line par, spaces se alag?

[[code-tabs]]

Saare 5 programs pehle `k + 1` codes copy karte hain, copy sort karte hain aur use print karte hain, uske baad achhoota baaki hissa. C++ `sort` use karta hai, Java `int[]` par `Arrays.sort`, C ek aise comparator ke saath `qsort` jo -1, 0 ya 1 lautaata hai (kabhi `p - q` nahi, jo doosre problems me overflow karne wali aadat hai), aur JavaScript `sort((x, y) => x - y)`. Wo aakhri comparator zaroori hai: JavaScript ka default `sort` numbers ko text ki tarah compare karta hai, to wo 12 ko 7 se pehle rakh deta.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur naya dher bante dekhte hain.

[[visual:bell-pile-dry-run]]

Pehle 5 codes sort hokar `7 12 28 31 45` bante hain, aur positions 1 se 5 bharte hain. Positions 6 aur 7 50 aur 3 rakhti hain, wo sheets jinhe ghanti ne hilne se bacha liya.

**Time complexity:** O(n log n). `k + 1 ≤ n` codes sort karne me O(k log k) lagta hai, aur baaki copy karna O(n) hai. `n = 5000` par ye lagbhag 6 · 10^4 kadam hain, jabki ghatte dher par simulation ke lagbhag 1.25 · 10^7 shifts.

**Space complexity:** copy aur nateeje ke liye O(n). In-place simulation ko sirf O(1) extra chahiye.

Dilchasp observations:

- **`k` steps `k + 1` sheets lagaate hain.** Step 1 2 sheets par kaam karta hai.
- **Insertion sort jahan nahi pahuncha use kabhi nahi chhoota.** Dher ka neeche wala hissa ab bhi input hai.
- **Loop invariant "`k` steps simulate karo" ko "haalat nikaalo" bana deta hai.** Yahan haalat hai "sorted prefix + achhoota baaki".
- **Yahi idea doosre sorts par fail hota hai.** Bubble sort ke `k` passes ke baad upar ka hissa *sirf* "input sorted" nahi hota, to `after-k-bubble-rounds` ko apna invariant chahiye.
- **Simulation ki cost shifts ki ginti hai,** jo pehli `k + 1` sheets ke andar galat order wale jodon ki ginti hai.

Humne kaise test kiya:

- Brute force, asli step-by-step insertion sort, ne har chhota test check kiya.
- Jin tests me sheet `k + 1` me ab tak ka sabse chhota code hai, wo `k + 1` ki jagah `k` ki ginti pakadte hain, aur `j > 0` wala loop bhi, kyunki us sheet ko upar tak pahunchna hai.
- Jin tests me position `k + 1` ke neeche chhote codes hain, wo poora dher sort karna pakadte hain.
- `k = 0`, `k = n - 1`, sorted dher, ghatta dher aur kai barabar codes wale tests range ka har sira check karte hain.
- `n = 5000` aur ghatte dher wale tests simulation ko sabse zyada shifts dete hain.

Aam galtiyan:

- `k + 1` ki jagah pehle `k` codes sort karna.
- Shifting loop me `j >= 0` ki jagah `j > 0` likhna.
- Poora dher sort karna aur `k` ko nazarandaaz karna.
- Sirf sorted hissa print karna aur baaki bhool jaana.
- JavaScript me bina comparator ke `sort()` bulaana, jo numbers ko text ki tarah sort karta hai.

Is chapter ke related problems: `insertion-shift-tally` (poore insertion sort ka har shift gino), `nearly-sorted-roll-sheet` (jab har code apni jagah ke paas ho to insertion sort tez kyun hai) aur `after-k-bubble-rounds` (bubble sort ke liye wahi "`k` ke baad roko" sawaal, jahan jawab alag hai).

Interview follow-ups:

- **Agar ye bhi print karna ho ki `k` steps kitne shifts karte hain?** Ye un jodon `i < j ≤ k + 1` ki ginti hai jahan `a[i] > a[j]`. `n = 5000` par pehle `k + 1` codes par O(n^2) double loop theek hai; bade `n` ke liye merge sort ise O(n log n) me ginta hai.
- **Agar kai sawaal hon, har ek ka apna `k`?** Codes ek baar positions yaad rakhkar sort karo, ya har `k` ke liye sirf prefix sort karo. Order-statistics structure ke saath tum "`k` steps ke baad position `p` par kaun sa code hai?" ka jawab O(log n) me bhi de sakte ho.
- **Agar step jagah dhoondhne ke liye binary search use kare?** Wo binary insertion sort hai. Wo har step me sirf O(log n) comparisons karta hai, par shifts ab bhi O(n) hain, to worst case me total O(n^2) hi rehta hai.
- **Agar sort selection sort hota?** Selection sort ke `k` passes ke baad upar ki `k` jagahon me `k` sabse chhote codes order me hain, par baaki input *nahi* hai: har pass ne ek code ko baaki hisse me swap kiya. Tumhe wo swaps track karne padte.
- **Agar `n` 10^6 hota?** Simulation ko 5 · 10^11 shifts tak lag sakte, bahut dheema. Invariant wala hal ab bhi zyada se zyada `n` codes sort karta hai, O(n log n).

**Revision card:** insertion sort ke `k` steps ke baad positions 1 se `k + 1` me `sorted(a[1..k + 1])` hai aur positions `k + 2` se `n` me `a[k + 2..n]` bina badle; O(n log n); `k = 0` aur `k = n - 1` check karo.

**Algorithm ko jaldi rokna uske invariant ka sawaal hai: batao 1 step kya sach rakhta hai, steps ko `k = 1` par gino, aur `k` steps ke baad ki haalat khud likh jaati hai.**
