## Samasya

**Rozana ke rates `a[1..n]` aur ek number `k` diya hai, raat `j → j + 1` crash hai jab `2 · a[j + 1] ≤ a[j]`. Lagaatar `k + 1` dino ke wo runs gino jinki `k` raaton me se kisi par crash nahi. `t` test cases hain.**

```
Input:
2
6 2
20 12 5 8 9 3
2 1
4 2

Output:
1
0
```

Pehle case me crashes raatein `12 → 5` aur `9 → 3` hain. 3 dino ke 4 runs `20 12 5`, `12 5 8`, `5 8 9` aur `8 9 3` hain, aur sirf `5 8 9` me crash nahi, to hum 1 print karte hain. Doosre case me `4 → 2` theek aadhe par girta hai, jo crash hai, to ikalauta run calm nahi: 0.

## Samasya samjho

Ye ladder problem hai: tamatar ke rates ki kahani, tareeke ka koi ishaara nahi. Ise pakke niyamon me badalte hain aur cheezon ko dhyaan se ginte hain, kyunki ye problem off-by-one ke jaalon se bani hai.

Yahan 2 tarah ki cheezein hain, aur unhe mila dena sabse bada khatra hai:

- **Din:** `1, 2, ..., n`. Ye `n` hain.
- **Raatein:** din `j` ke baad ki raat din `j` aur din `j + 1` ke beech hai. `n - 1` raatein hain: din `1, 2, ..., n - 1` ke baad.

Ek **run** lagaatar `k + 1` din hain, din `i, i + 1, ..., i + k`. Uske andar theek `k` raatein hain: din `i, i + 1, ..., i + k - 1` ke baad ki raatein. Uska aakhri din `i + k` maujood hona chahiye, to `i + k ≤ n`, yaani `i ≤ n - k`. To **`n - k` runs** hain, din `1` se `n - k` tak shuru hote hue.

Raat `j` **crash** hai jab agla rate aadha ya usse kam ho: `2 · a[j + 1] ≤ a[j]`. Barabar roop me, raat theek tabhi theek hai jab `a[j] < 2 · a[j + 1]`.

Wo details jo output tay karti hain:

- **"Aadha ya kam" me theek aadha shaamil hai.** `4 → 2` crash hai; `5 → 3` nahi, kyunki `2 · 3 = 6 > 5`.
- **Badhat kabhi crash nahi,** chahe kitni badi ho. `1 → 1000000` calm hai.
- **Run me `k + 1` din par sirf `k` raatein hain.** `k = 1` ke saath run 2 din ka hai, to hum bas calm raatein gin rahe hain.
- **Har test case alag hai.**

Hal ka dhaancha, hal jaanne se pehle:

```
read a, k -> mark every night as crash or calm -> for every run of k nights: no crash? -> print the count
```

### Input ke baare me sawaal

- Kul kitne din? **`n` ka jod zyada se zyada 3 · 10^5 hai,** aur 1 test case me saare ho sakte hain.
- `k` kitna bada? **1 se `n - 1` tak,** to hamesha kam se kam 1 run hai.
- Ek rate kitna bada? **1 se 10^9 tak.** Tab `2 · a[j + 1]` zyada se zyada `2 · 10^9` hai. Ye abhi bhi 32-bit `int` me samaata hai (limit lagbhag 2.147 · 10^9 hai), par bas kinaare par; rates ke liye 64-bit values use karna ye sawaal hi hata deta hai.

### Output ke baare me sawaal

- Ginti kitni badi? **Zyada se zyada `n - k`,** 3 · 10^5 se kam.
- Kya ye 0 ho sakti hai? **Haan,** jab har run me crash ho.
- Har test case ki 1 line.

> **Note:** Jab problem "`k + 1` din" aur "unke beech ki raaton" ki baat kare, to code se pehle ek chhote case ke liye 2 ginti likh lo: `n` din, `n - 1` raatein, `n - k` runs, har run me `k` raatein. Phir unhe `k = 1` (`n - 1` runs, har ek me 1 raat) aur `k = n - 1` (1 run, saari raatein) se check karo. Is problem ke zyaadatar galat jawab inhi 4 numbers se aate hain.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `k = 2`, rates `20 12 5 8 9 3` → `1`; aur `k = 1`, rates `4 2` → `0`.

**Kyun ye example?** Pehle case me 2 crashes hain, har sire ke paas 1, aur beech me theek 1 calm run. Doosra case theek aadhe ki girawat hai, aur ye ye bhi check karta hai ki 2 test cases alag gine jaayein.

**Example 2:** `k = 1`, rates `1000000000 600000000 300000000 200000000 200000001` → `3`.

**Kyun ye example?** `k = 1` ke saath run ek akeli raat hai. Raat `600000000 → 300000000` theek aadhi hai, ek crash. Rates bade hain, to `2 · a[j + 1]` 10^9 se upar hai; ye abhi bhi `int` me samaata hai, par example hume iske baare me sochne ki yaad dilata hai.

**Example 3:** `k = 3`, rates `5 6 7 8 9 10 11` → `4`.

**Kyun ye example?** Koi crash hi nahi, to `n - k = 4` runs me se har ek calm hai. Jo hal runs ko tabhi ginta hai jab koi crash unhe "band" kare, use yahan kuch nahi milta.

Example 1 ke pehle case par index 0 se shuru karte hain. Har raat ko mark karo: kya wo crash hai (`2 · a[j + 1] ≤ a[j]`)?

```
night:   20->12  12->5  5->8  8->9  9->3
2*next:    24     10     16    18    6
crash:     no     yes    no    no    yes
mark:      0      1      0     0     1
```

Ab 3 dino ka har run 2 padosi raaton ka ek block hai:

- Din 1 se 3: raatein `0 1` → 1 crash. Calm nahi.
- Din 2 se 4: raatein `1 0` → 1 crash. Calm nahi.
- Din 3 se 5: raatein `0 0` → 0 crashes. Calm.
- Din 4 se 6: raatein `0 1` → 1 crash. Calm nahi.

Jawab 1 hai. Dekho kya hua: **pehli line ke baad humne rates ko dobara dekha hi nahi.** Run theek tab calm hai jab uske `k` marks ka block poora 0 ho. To problem asal me `n - 1` marks ke ek naye array ke baare me hai, aur **`k` padosi marks ke blocks** ke baare me.

Yahi clue hai. "Lagaatar `k + 1` din" saath me "andar koi buri raat nahi" ek row par khiskta **fixed-length block** hai: chapter "Sliding window of fixed size k: one in, one out" ki **fixed-size sliding window**. Extra kadam, aur yahi wajah hai ki ye L2 ladder problem hai, ye dekhna hai ki window **raaton** (padosi dino ke pairs) par khiskni chahiye, dino par nahi.

Observations:

- **Run calm hai ya nahi, ye sirf uski `k` raaton par nirbhar hai.**
- **Raatein `n - 1` marks ka apna array banaati hain.**
- **Calm run `k` marks ka wo block hai jiska sum 0 ho.**
- **2 padosi runs `k - 1` raatein share karte hain,** to dobara ginna bekaar kaam hai.
- **`n - 1` marks ke array me `k` marks ke `n - k` blocks hain**, utne hi jitne runs. Badhiya: 2 ginti mel khaati hain.

### Brute force

Seedha tareeka har run ko raat-dar-raat check karta hai.

```
ans = 0
for i = 0 to n - k - 1:            // first day of the run, 0-based
    calm = true
    for j = i to i + k - 1:        // the k nights of the run
        if a[j] >= 2 * a[j + 1]: calm = false, stop
    if calm: ans = ans + 1
print ans
```

Ye sahi hai: ye har run ki theek `k` raatein check karta hai. Early `stop` ise random rates par tez dikhata hai, jahan crashes aam hain aur zyaadatar runs apni pehli raat ya 2 raaton par fail ho jaate hain. Par sabse bure input ke baare me socho: **koi raat kabhi crash nahi hoti.** Tab har run saari `k` raatein check karta hai, aur kaam `(n - k) · k` hai. Har "har window shuru se" ginti ki tarah, ye `k = n / 2` ke paas sabse bada hai: `n = 3 · 10^5` aur `k = 1.5 · 10^5` ke saath ye `1.5 · 10^5 · 1.5 · 10^5 = 2.25 · 10^10` checks hain. Hamare tests par iska C++ version lagbhag 8 seconds chala, 1 second ki limit ke saamne. `5 6 7 8 9` jaise rates kisi bhi kram me dohraaye gaye, saare 5 aur 9 ke beech, kabhi crash nahi hote (`9 < 2 · 5`), to aise tests banana aasaan hai, aur wo hamare anti group me hain. Hamara `brute.py` yahi idea hai, chhote tests par use hota hai.

> **Note:** Early `break` sabse bura case nahi badalta. "Har window check karo" wale brute force ke liye wo input dhoondho jisme har window pass ho, kyunki tab koi window jaldi nahi toot ti. Yahan wo hai "kahin koi crash nahi".

### Optimal

`cnt` rakho, aakhri `k` raaton me crashes ki ginti. Raaton `j = 0, 1, ..., n - 2` par chalo (0-based; raat `j` din `j` aur din `j + 1` ke beech hai):

1. **Raat `j` aati hai:** agar `a[j] >= 2 · a[j + 1]`, to `cnt` me 1 jodo.
2. **Raat `j - k` jaati hai** (sirf jab `j ≥ k`): agar wo crash thi, 1 ghatao.
3. **Jab `j ≥ k - 1`,** window me theek raatein `j - k + 1 .. j` hain, jo dino `j - k + 1 .. j + 1` ke run ki hain. Agar `cnt == 0`, wo run calm hai: jawab me 1 jodo.

Hume marks store karne ki bhi zaroorat nahi: ek mark 2 padosi rates se O(1) me dobara nikal jaata hai, ek baar jab uski raat aati hai aur ek baar jab jaati hai.

Example 1 ke pehle case, `20 12 5 8 9 3`, `k = 2`, par chalte hain:

- `j = 0` (raat `20 → 12`): crash nahi, `cnt = 0`. Window abhi poori nahi (`j < k - 1 = 1`).
- `j = 1` (raat `12 → 5`): crash, `cnt = 1`. Window me raatein 0 aur 1 hain, din 1 se 3. `cnt = 1`, calm nahi.
- `j = 2` (raat `5 → 8`): crash nahi. Raat 0 jaati hai, wo crash nahi thi. `cnt = 1`. Din 2 se 4: calm nahi.
- `j = 3` (raat `8 → 9`): crash nahi. Raat 1 jaati hai, wo crash thi: `cnt = 0`. Din 3 se 5: calm, `ans = 1`.
- `j = 4` (raat `9 → 3`): crash, `cnt = 1`. Raat 2 jaati hai, crash nahi. Din 4 se 6: calm nahi.

Hum 1 print karte hain. Phir doosra case, `4 2` `k = 1` ke saath: `j = 0`, raat `4 → 2`, `2 · 2 = 4 ≤ 4`, ek crash, `cnt = 1`. Window (1 raat) turant poori hai, aur calm nahi. Hum 0 print karte hain. Is case ke liye naya `cnt = 0` aur `ans = 0` zaroori hai: pehla case `cnt = 1` aur `ans = 1` par khatam hua tha.

Example 3, `5 6 7 8 9 10 11` `k = 3` ke saath: koi raat crash nahi, to `cnt` 0 rehta hai, aur har poori window ginti hai. Window `j = 2, 3, 4, 5` ke liye poori hai: 4 runs, aur hum 4 print karte hain.

**Ye sahi kyun hai?** Raat `j` process karne ke baad, `j - k + 1` aur `j` ke beech ki har raat ek baar judi hai, aur `j - k + 1` se pehle ki har raat ek baar judi aur ek baar hati hai (aane ke theek `k` steps baad). To `cnt` raaton `j - k + 1 .. j` me crashes ki ginti hai, jo theek dino `j - k + 1 .. j + 1` ke run ki raatein hain. Jaise `j` `k - 1` se `n - 2` tak jaata hai, us run ka pehla din 0 se `n - k - 1` tak jaata hai, to `n - k` runs me se har ek theek ek baar check hota hai.

Ek doosra O(n) tareeka bhi hai, **streaks** ke saath. Lagaatar calm raatein gino; `L` calm raaton ki streak me `L - k + 1` calm runs hain jab `L ≥ k` (runs uski pehli `L - k + 1` raaton me se kisi par bhi shuru ho sakte hain). Har baar jab streak khatam ho, wo jodo. Ye accha formula hai, par iska apna jaal hai, jaise hum dekhenge. Window version ko end par koi special handling nahi chahiye, isiliye hum use use karte hain.

Streak formula ko haath se check karte hain, kyunki ye window par ek achhi doosri raay hai. Example 1 ke pehle case me marks `0 1 0 0 1` hain. Calm raaton ki streaks hain: akeli raat 0 (length 1), phir raatein 2 aur 3 (length 2). `k = 2` ke saath pehli streak kuch nahi deti (`1 < 2`), aur doosri `2 - 2 + 1 = 1` run deti hai: din 3 se 5. Total 1, window jaisa hi. Example 3 me saari 6 raatein calm hain: length 6 ki 1 streak, jo `6 - 3 + 1 = 4` runs deti hai. Total 4, phir wahi. `L - k + 1` kyun? `L` calm raaton ki streak khud `L + 1` dino ka calm hissa hai, aur `k + 1` dino ka run usme `(L + 1) - (k + 1) + 1 = L - k + 1` positions par fit hota hai, wahi ginti jo "length `L` ke array me size `k` ki windows". 2 alag tareeke jo har sample par mel khaate hain, is baat ki mazboot nishaani hain ki dono samajh me aaye hain. Par dekho har streak kahan gini gayi: Example 1 ki doosri streak raat 4 ke crash par khatam hui, aur Example 3 ki ikalauti streak array ke end par khatam hui. Doosri tarah ka khatma hi wo hai jo aasaani se bhool jaata hai.

Ab lalchaane wale galat mod.

Pehla hai window ki length. Dimaag me kahin "lagaatar `k` din" baith jaata hai, aur tum `k - 1` raaton ki window khiskaate ho, ya sochte ho "`k` din, to `k` items" aur dino par length `k` ki window khiskaate ho. Dono tarah window 1 raat chhoti hai. Example 1 par `k - 1 = 1` raat per run wala version calm raatein ginta hai: `20 → 12`, `5 → 8` aur `8 → 9`, aur 3 print karta hai. **Par ye galat jawab deta hai!** `k + 1 = 3` dino ke run me 2 raatein hain, aur sirf 1 run me dono calm hain. Seekh: code se pehle Note ki 4 ginti likho. Din `n`, raatein `n - 1`, runs `n - k`, har run me raatein `k`. Ye is stage ki 10 aam galtiyon ka "window me off-by-one" item hai, ek mod ke saath: window pairs par rehti hai, elements par nahi.

Doosra galat mod crash ka test hai. "Aadha ya kam" me theek aadha shaamil hai, to crash `2 · a[j + 1] ≤ a[j]` hai, yaani `a[j] >= 2 · a[j + 1]`. `a[j] > 2 · a[j + 1]` likho aur 600000000 se 300000000 ki girawat calm dikhti hai. Example 2 par isse saari 4 raatein calm ho jaati hain, aur program 3 ki jagah 4 print karta hai. Example 1 ke doosre case par ye 0 ki jagah 1 print karta hai. Sudhaar hai shabdon ka seedha anuvaad: "naya rate purane ka zyada se zyada aadha hai" `a[j + 1] ≤ a[j] / 2` hai, aur integers me rehne ke liye, divide ki jagah multiply karo: `2 · a[j + 1] ≤ a[j]`.

> **Note:** "Zyada se zyada aadha" jaisi fraction wali condition ko bina division ke product me badlo: `x ≤ y / 2` ban jaata hai `2 · x ≤ y`. Integer division neeche round karta hai, to `a[j] / 2 >= a[j + 1]` yahan sanyog se sahi hai, par product wala roop check karna aasaan hai, aur is tarah ki har condition ke liye exact hai. Bas pakka karo ki product tumhare type me samaaye.

Teesra galat mod streak version me hai. Tum lagaatar calm raatein ginte ho, aur har baar jab koi crash `L ≥ k` raaton ki streak khatam kare, `L - k + 1` jodte ho. Example 1 par ye sahi hai. Par Example 3 me koi crash hai hi nahi, to koi streak kabhi khatam nahi hoti, aur program 4 ki jagah 0 print karta hai. Aakhri streak, jo aakhri raat tak pahunchti hai, loop ke baad jodni padti hai. Ye har "runs gino" loop ka classic bug hai: **aakhri group ko band karne wala koi nahi.** Window version isse bachta hai, kyunki wo har run ko usi pal ginta hai jab uski aakhri raat aati hai.

Aur aakhir me, type ka sawaal. 10^9 tak ke rates ke saath `2 · a[j + 1]` `2 · 10^9` tak hai, jo `2^31 - 1 = 2147483647` se neeche hai. To yahan `int` sanyog se bach jaata hai. Par agar niyam "teesra hissa ya kam" (`3 · a[j + 1]`) hota, to wahi code overflow karta. Rates ko `long long` / `long` me rakhne me kuch kharch nahi aur ye sawaal hi hat jaata hai; yahi wo aadat hai jo ye stage apni 10 aam galtiyon ki galti 1, overflow, ke khilaaf banata hai.

**C++: `k` raaton ki fixed window.**

```cpp
int cnt = 0;
long long ans = 0;
for (int j = 0; j < n - 1; j++) {
    if (a[j] >= 2 * a[j + 1]) cnt++;
    if (j >= k && a[j - k] >= 2 * a[j - k + 1]) cnt--;
    if (j >= k - 1 && cnt == 0) ans++;
}
cout << ans << "\n";
```

Jaane wali raat `j - k` hai, din `j - k` aur `j - k + 1` ke beech. Raat `j` aane ke baad window `k` raatein `j - k + 1 .. j` honi chahiye, to raat `j - k` usse theek pehle wali hai. Loop `j = n - 2` par rukta hai, aakhri raat; tab `a[j + 1]` `a[n - 1]` hai, abhi bhi array ke andar.

**Java: yahi.**

```java
int cnt = 0;
long ans = 0;
for (int j = 0; j < n - 1; j++) {
    if (a[j] >= 2 * a[j + 1]) cnt++;
    if (j >= k && a[j - k] >= 2 * a[j - k + 1]) cnt--;
    if (j >= k - 1 && cnt == 0) ans++;
}
out.append(ans).append('\n');
```

Rates `long[]` me hain, to `2 * a[j + 1]` 64-bit product hai. 10^4 tak `t` test cases ke saath, jawab `StringBuilder` me jodo aur ek baar print karo.

## Code likho

Agar raaton par window saaf hai, to code chhota hai. Pehle sanity checks:

- Kya crash test `a[j] >= 2 · a[j + 1]` hai, taaki theek aadha crash ho?
- Kya window me `k` raatein hain (`k + 1` dino ka run), `k - 1` nahi?
- Kya jaane wali raat `j - k` hai, jo sirf `j ≥ k` par hatti hai?
- Kya aakhri raat `j = n - 2` shaamil hai, taaki din `n` par khatam hone wala run check ho?
- Kya `cnt` aur `ans` har test case ke liye reset hote hain?

[[code-tabs]]

Saare 5 programs har test case me `n - 1` raaton par ek baar chalte hain, aakhri `k` raaton me crashes ki ginti rakhte hain, aur bina crash wali poori windows ginte hain. Wo rates ko 64-bit values me rakhte hain (JavaScript numbers `2 · 10^9` se kahin aage tak exact hain), aur Python, Java aur JavaScript saare jawab end me ek saath print karte hain.

## Jaancho aur seekho

Example 1 par code chalaate hain aur dekhte hain ki crash ginti raaton par kaise khiskti hai.

[[visual:tomato-dry-run]]

Raat 2 ka crash pehle window me aata hai; din 1 se 3 aur 2 se 4 ki windows dono use rakhti hain. Jab wo jaata hai, din 3 se 5 ki window calm hai, aur ginti 1 ho jaati hai. Phir raat 5 ka crash aata hai. Doosra test case 1 raat hai, ek crash, to wo 0 print karta hai.

**Time complexity:** har test case ke liye O(n), kul O(n ka jod). Har raat do baar dekhi jaati hai: jab wo aati hai aur jab jaati hai. `n = 3 · 10^5` par ye lagbhag 6 · 10^5 steps hain, jab koi raat crash nahi hoti to brute force ke 2.25 · 10^10 ke saamne.

**Space complexity:** rates ke liye O(n). Window ko sirf `cnt` aur `ans` chahiye; marks dobara nikaale jaate hain, store nahi kiye jaate.

Dilchasp observations:

- **Padosiyon par condition pairs par rehti hai.** `n` elements ke `n - 1` pairs hain, aur window pairs par khiskti hai.
- **`k` pairs ki window `k + 1` elements dhakti hai**, aur aisi `n - k` hain. Code se pehle chaaron 4 numbers gino.
- **"Window me koi bura pair nahi" ka matlab hai "window me marks ka sum 0 hai"**, ek seedhi fixed-window ginti.
- **Streak formula theek hai, par aakhri streak haath se band karni padti hai.** Window version ko band karne ka koi kadam nahi chahiye.
- **"Zyada se zyada aadha" `2 · x ≤ y` hai:** division ki jagah product, aur theek aadha shaamil.

Humne kaise test kiya:

- Brute force ne, har run ko raat-dar-raat check karke, har chhota test check kiya.
- Wo tests jinme koi raat crash nahi hoti (rates 5 se 9, ya range ke upar wale aadhe me rates) recheck version se lagbhag 2.25 · 10^10 checks karwaate hain, C++ me lagbhag 8 seconds, 1 second ki limit ke saamne.
- "Half" tests theek aadhe ki girawatein rakhte hain; wo `>=` ki jagah `>` pakadte hain.
- Wo tests jinka ikalauta crash shuru ke paas hai (to aakhri streak lambi hai), aur sirf badhne wala sample, us streak version ko pakadte hain jo apni aakhri streak kabhi band nahi karta.
- `k = 1`, `k = n - 1`, pehli ya aakhri raat par crash, aur 1 input me kai test cases wale chhote cases window ki seemaayein aur har case ka reset check karte hain.
- 1 input me bahut saare chhote test cases check karte hain ki kuch aage na jaaye.

Aam galtiyan (tool S4 ke chapter "Sliding window of fixed size k: one in, one out" se hai):

- `k - 1` raaton ki window (`k` dino ke runs): window me off-by-one, is stage ki 10 aam galtiyon ki list se.
- `a[j] > 2 · a[j + 1]`, jo theek aadhe ki girawat chhod deta hai.
- Streak ginti jo aakhri streak bhool jaati hai.
- Har run ko shuru se dobara check karna: jab kuch crash na ho to O(n · k).
- Test cases ke beech `cnt` aur `ans` reset na karna.
- Test ko integer division ke saath `a[j + 1] < a[j] / 2` likhna, jo neeche round karta hai aur odd rates galat karta hai: `5 → 2` ke liye `5 / 2 = 2`, aur `2 < 2` false hai, par `2 · 2 = 4 ≤ 5` ek crash hai.

Is chapter ke related problems: `march-past-house-pattern` (`k` elements ki fixed window, galat letters ki ginti ke saath), `staircase-gift-sets` (ek window jiski length badalti hai aur girawat par restart hoti hai) aur `three-tents-close` (sorted line par 2 pointers).

Interview follow-ups:

- **Agar hume kisi bhi length ka sabse lamba calm hissa chahiye to?** Wo calm raaton ki sabse lambi streak plus 1 din hai, counter ke saath ek pass (aur aakhri streak mat bhoolna).
- **Agar bahut saare sawaal hon, har ek ka apna `k`, to?** Crash marks ke prefix sums ek baar banao. Din `i` par shuru hone wala run calm hai jab raaton `i .. i + k - 1` par crash sum 0 ho, ek O(1) check, to har `k` O(n) ka hai. Ya streaks ke saath: `L` raaton ki streak har `k ≤ L` ke liye `L - k + 1` runs deti hai, to tum har `k` ka jawab ek saath pehle se nikaal sakte ho.
- **Agar run me zyada se zyada `c` crashes ho sakein to?** `cnt == 0` ki jagah `cnt ≤ c` wali windows gino; khiskne ka update wahi hai.
- **Agar niyam din `j` ko din `j + 2` se milaaye (2 din ka crash), to?** Tab marks pairs `(j, j + 2)` par rehte hain, unme se `n - 2` hain, aur `k + 1` dino ke run me aise `k - 1` pairs hain. 4 numbers dobara gino.

**Revision card:** `n - 1` raaton par marks (`a[j] >= 2 · a[j + 1]` crash hai); `k` raaton ki window khiskao: raat `j` andar, raat `j - k` bahar; 0 crash wali windows gino, kul `n - k` windows; har test case par reset; O(n).

**Jab niyam padosiyon ke baare me ho, to elements par nahi, pairs par khiskao: `k` pairs `k + 1` elements banaate hain, aur code se pehle wo 4 numbers ginna hi window ko sahi length par rakhta hai.**
