## Samasya

**`n` dinon ke visitors ke andaaze `v[1..n]` aur block ki lambai `k` di hai. Theek `k` lagaataar dinon ke 2 blocks chuno jo koi din share nahi karte, aur chune gaye `2k` dinon par visitors ka sabse bada total print karo.**

```
Input:
7 2
4 1 6 2 2 7 3

Output:
18
```

2 din ke blocks ke total `5, 7, 8, 4, 9, 10` hain (din 1 se 6 par shuru). Din 3 se 4 (`6 + 2 = 8`) aur din 6 se 7 (`7 + 3 = 10`) 18 dete hain. Din 5 se 6 (`9`) aur din 6 se 7 (`10`) 19 dete, par wo din 6 share karte hain, isliye wo pair allowed nahi.

## Samasya samjho

Turant code par mat koodo. Pehle theek-theek bolo ki kya chuna jaata hai aur kya joda jaata hai.

- **Ek block** lagaataar `k` din hai: din `s, s + 1, ..., s + k - 1`. Uska total un dinon ke andaazon ka jod hai.
- **2 blocks** chune jaate hain, 1 book fair ke liye aur 1 food fest ke liye. Dono ki lambai same `k` hai.
- **Wo koi din share nahi kar sakte.** Agar ek block din `a` par shuru hota hai aur doosra baad ke din `b` par, to pehla block din `a` se `a + k - 1` tak hai, isliye `b` kam se kam `a + k` hona chahiye. Jab `b = a + k` ho to blocks chhoote hain, aur ye allowed hai.
- **Order se farak nahi padta.** "Pehle book fair, phir food fest" aur ulta, dono same total dete hain. To hum hamesha pehle shuru hone wale block ko "pehla block" keh sakte hain.

Jawab 1 number hai: 2 blocks ka milaakar sabse achha total.

Ye raha Sample 1 ek table me. Row `w` me us din se shuru hone wale 2 din ke block ka total hai:

| start din | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| v (visitors) | 4 | 1 | 6 | 2 | 2 | 7 | 3 |
| w (2 ka block) | 5 | 7 | 8 | 4 | 9 | 10 | - |

Din 7 par 2 ka koi block shuru nahi hota, kyunki din 8 hai hi nahi. To `n - k + 1 = 6` blocks hain. 2 sabse bade total 10 (start 6) aur 9 (start 5) hain, par wo 2 blocks din 6 share karte hain. Sabse achha allowed pair 8 (start 3) aur 10 (start 6) hai: `18`.

> **Note:** "Koi din share nahi" ka matlab hai starts kam se kam `k` door hon, 1 nahi. Din 5 aur 6 par shuru hone wale 2 din ke 2 blocks alag blocks hain, par din 6 par overlap karte hain. Code se pehle rule ko formula me bolo: `b ≥ a + k`.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and v[1..n] -> total of every block of k days -> best pair of totals with starts k apart -> print 1 number
```

### Input ke sawaal

- Kitne din? **2 se 2 · 10^5 tak.**
- Block kitna lamba? **Kam se kam 1 din, aur `2k ≤ n`,** to 2 blocks hamesha fit hote hain.
- Andaaza kitna bada? **0 se 10^9 tak.** Ye kabhi negative nahi, par 0 ho sakta hai.
- Kya `2k = n` ho sakta hai? **Haan.** Tab 2 blocks har din bhar dete hain, aur sirf 1 pair possible hai.
- Kya `k = 1` ho sakta hai? **Haan.** Tab block 1 din ka hai, aur jawab 2 sabse bade andaaze hain, kyunki 2 alag din kabhi din share nahi karte.

### Output ke sawaal

- Kitne numbers? **Theek 1.**
- Kitna bada ho sakta hai? Har block me zyada se zyada `10^5` din (kyunki `2k ≤ 2 · 10^5`), aur har din zyada se zyada `10^9` visitors, to 2 blocks milaakar zyada se zyada `2 · 10^5 · 10^9 = 2 · 10^14`. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`. 32-bit `int` `2,147,483,647` par ruk jaata hai, lagbhag `2.1 · 10^9`, to 3 bheed wale din bhi use tod sakte hain.
- Kya ye 0 ho sakta hai? **Haan,** jab har andaaza 0 ho.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain. Yahan se hum 0-based starts use karte hain, kyunki code wahi use karta hai: din 1 index 0 hai, aur index `s` par shuru hone wala block index `s` se `s + k - 1` tak hai.

**Example 1:** Sample 1, `v = 4 1 6 2 2 7 3`, `k = 2` → `18`.

**Kyun ye example?** 2 sabse bade block totals overlap karte hain, to pehla idea, "`w` ke 2 sabse bade numbers lo", 19 deta hai aur galat hai. Sahi pair 2 sabse bade totals nahi hain.

**Example 2:** `v = 1 5 5 1`, `k = 2` → `12`.

**Kyun ye example?** Sabse achha akela block (index 1 se 2, total 10) theek beech me baitha hai aur har taraf sirf 1 din chhodta hai. 2 ka koi doosra block uske bagal me fit nahi hota. Jawab 2 aise blocks use karta hai jo akele kharab hain (6 aur 6) par saath me behtar. Ye "pehle sabse achha block lo" ka jaal hai.

**Example 3:** `v = 1 9 9 2`, `k = 1` → `18`.

**Kyun ye example?** `k = 1` ke saath blocks akele din hain. Index 1 aur 2 ek doosre ke bagal me hain, aur ye allowed hai: chhoona share karna nahi hai. Jo hal blocks ke beech gap maangta hai wo yahan 11 print karta hai.

**Example 4:** `v = 1 1 9 9 1 1`, `k = 3` → `22`.

**Kyun ye example?** Yahan `2k = n` hai, to akela pair index 0 se 2 aur 3 se 5 hai: `11 + 11 = 22`. Sabse achha akela block, index 1 se 3 ya 2 se 4, 19 ke saath, bilkul use nahi ho sakta.

Chalo index 0 se shuru karke Example 1 haath se nikaalte hain. Pehle har block total, sliding window se: andar aane wala din jodo, bahar jaane wala din ghataao.

- Index 0 andar: running sum 4. Abhi poora block nahi.
- Index 1 andar: `4 + 1 = 5`. Pehla poora block, 0 par shuru: `w[0] = 5`.
- Index 2 andar, index 0 bahar: `5 + 6 - 4 = 7`, to `w[1] = 7`.
- Index 3 andar, index 1 bahar: `7 + 2 - 1 = 8`, to `w[2] = 8`.
- Index 4 andar, index 2 bahar: `8 + 2 - 6 = 4`, to `w[3] = 4`.
- Index 5 andar, index 3 bahar: `4 + 7 - 2 = 9`, to `w[4] = 9`.
- Index 6 andar, index 4 bahar: `9 + 3 - 2 = 10`, to `w[5] = 10`.

Ab pairs. Baad wala block `b` par shuru hota hai, pehla `a` par, aur `a ≤ b - k = b - 2`.

- `b = 2` (total 8): `a` sirf 0 ho sakta hai (total 5). Ab tak best pair `5 + 8 = 13`.
- `b = 3` (total 4): `a` 0 ya 1 ho sakta hai, best 7. `7 + 4 = 11`. Abhi bhi 13.
- `b = 4` (total 9): `a` 0, 1 ya 2 ho sakta hai, best 8. `8 + 9 = 17`. Ab 17.
- `b = 5` (total 10): `a` 0 se 3 ho sakta hai, best abhi bhi 8. `8 + 10 = 18`. Ab 18.

Jawab 18 hai. Allowed `a` values ki list dekho: har baar `b` right jaata hai to ye theek 1 se badhti hai. `b = 2` `{0}` allow karta hai, `b = 3` `{0, 1}`, `b = 4` `{0, 1, 2}`. Yahi asli observation hai.

Observations:

- **Block totals pehle.** Har pair `w` ki 2 values se banta hai, to `w` ban jaane ke baad din khud ki zaroorat nahi rehti.
- **`w` banana fixed-size sliding window hai.** Pehla poora block index `k - 1` par khatam hota hai; uske baad har step 1 din jodta hai aur 1 din hataata hai. `n - k + 1` blocks hain.
- **Fixed baad wale block ke liye sirf sabse achha pehla block maayne rakhta hai.** Agar baad wala block `b` par shuru hota hai, to uske saath jawab `w[b] + max(w[0..b - k])` hai.
- **Wo maximum ek prefix maximum hai.** Jab `b` 1 se badhta hai, theek 1 naya start, `b - k`, allowed set me judta hai, aur koi nahi nikalta. To hum ab tak ka best saath le chal sakte hain.

**Pehle ek galat mod.** Jaldi wala idea: jawab `w` ki 2 sabse badi values hain. Example 1 par wo `10 + 9 = 19` hai, starts 5 aur 4 se. **Par ye galat jawab deta hai!** Wo blocks index 4 se 5 aur 5 se 6 hain, aur dono index 5 (din 6) share karte hain. Din 6 ke visitors do baar gine jaate, har team ke liye ek baar, par ground us din sirf 1 event rakh sakta hai. **Seekh: har pair ko rule `b ≥ a + k` se check karna padta hai. Totals ki list bhool jaati hai ki har block kahan baitha hai.**

**Doosra galat mod.** Theek hai, agla idea greedy hai: pehli team ko sabse achha akela block do, phir doosri team ko wo sabse achha block do jo use chhoota nahi. Example 2 par, `v = 1 5 5 1`, sabse achha block index 1 se 2 (10) hai. Bache blocks 0 se 1 aur 2 se 3 hain, aur dono usse ek din share karte hain, to koi doosra block fit hi nahi hota. Agar doosra block fit ho bhi jaaye, to wo kamzor ho sakta hai. **Par ye galat jawab deta hai!** Jawab 12 hai, 6 ke 2 blocks se. **Seekh: sabse achha block un 2 blocks ke beech khada ho sakta hai jo saath me sabse achhe hain. Jo greedy choice local roop se best lagti hai use proof chahiye, aur yahan 4 dinon ka counterexample hai.**

**Teesra galat mod, chhota par aam.** Koi pair rule `b > a + k` likhta hai, sochkar ki "blocks ke beech ek khaali din chahiye". Example 3 par, `v = 1 9 9 2` aur `k = 1`, ye index 1 aur 2 ko mana karta hai aur `9 + 2 = 11` deta hai. **Par ye galat jawab deta hai!** Jawab 18 hai. **Seekh: chhoona allowed hai. Pehla block `a + k - 1` par khatam hota hai, to agla khaali start theek `a + k` hai.**

### Brute force

Seedha tareeka: har block total banao, phir starts ka har pair try karo.

```
w[s] = v[s] + ... + v[s + k - 1] for s = 0 .. n - k
best = 0
for a = 0 .. n - k:
    for b = a + k .. n - k:
        best = max(best, w[a] + w[b])
print best
```

Ye saaf taur par sahi hai: har allowed pair `(a, b)` jisme `b ≥ a + k` hai try hota hai, aur kuch aur nahi. Ye 64-bit totals use karta hai.

Kitna slow hai? Pairs ki ginti lagbhag `(n - 2k)^2 / 2` hai. `n = 2 · 10^5` aur `k = 3` ke saath ye lagbhag `2 · 10^10` pairs hain, aur C++ version 1 second ki limit ke saamne 10 seconds se zyada chalta hai. `k = n / 4 = 5 · 10^4` par bhi `5 · 10^9` pairs hain aur ye lagbhag 4 seconds leta hai. Usse bhi seedha brute force jo pair loop ke andar har block ke `k` din dobara jodta hai aur bhi slow hai. Chhote tests ke checker ke roop me ye theek hai.

Barbaadi kahan hai? Har baad wale start `b` ke liye andar ka loop `w[0..b - k]` ko uske maximum ke liye dobara scan karta hai. Par wo range pichhli range plus 1 nayi value hai. Hum baar-baar wo maximum nikaal rahe hain jo humare paas pehle se tha.

### Optimal

2 passes, har ek O(n).

**Pass 1: har block total, slide karke.** Ek running sum `cur` rakho. Har index `i` ke liye 0 se `n - 1` tak: `v[i]` jodo; agar `i ≥ k`, to `v[i - k]` ghataao, jo din abhi nikla; agar `i ≥ k - 1`, to window bhari hai aur ye `s = i - k + 1` par shuru hone wala block hai, to `w[s] = cur` store karo.

**Pass 2: sabse achha pair.** Baad wala start `s`, `k` se `n - k` tak chalao. Pehla block 0 se `s - k` tak kisi bhi index par shuru ho sakta hai. `leftBest` rakho, `w[0..s - k]` ka maximum. Har step theek 1 naya candidate jodta hai, `w[s - k]`:

```
leftBest = max(leftBest, w[s - k])
ans = max(ans, leftBest + w[s])
```

Step ke andar order maayne rakhta hai: pehle `w[s - k]` ko judne do, phir `leftBest` use karo. Tab `a = s - k` wala pair, 2 blocks chhoote hue, shaamil hota hai.

Chalo Example 1 ko `k = 2`, `w = 5 7 8 4 9 10` ke saath chalaate hain:

| s | naya candidate w[s - k] | leftBest | w[s] | leftBest + w[s] | ans |
|---|---|---|---|---|---|
| 2 | w[0] = 5 | 5 | 8 | 13 | 13 |
| 3 | w[1] = 7 | 7 | 4 | 11 | 13 |
| 4 | w[2] = 8 | 8 | 9 | 17 | 17 |
| 5 | w[3] = 4 | 8 | 10 | 18 | 18 |

`s = 5` par naya candidate `w[3] = 4` hai, 8 se chhota, to `leftBest` 8 hi rehta hai. Pair `w[4] + w[5] = 19` kabhi nahi banta, kyunki `w[4]` candidates me tab judta jab `s = 6` hota, aur `s = 6` hai hi nahi. Overlap ka rule index `s - k` me hi bana hua hai.

Example 2, `v = 1 5 5 1`, `k = 2`: `w = 6 10 6`. Loop sirf `s = 2` ke liye chalta hai: `leftBest = w[0] = 6`, `ans = 6 + 6 = 12`. Beech wala block `w[1] = 10` kabhi pair nahi hota, kyunki uska koi allowed saathi hai hi nahi. Yahi theek hai.

Example 3, `v = 1 9 9 2`, `k = 1`: `w = v`. `s = 1` ke liye: `leftBest = 1`, pair 10. `s = 2` ke liye: `leftBest = 9`, pair 18. `s = 3` ke liye: `leftBest = 9`, pair 11. Jawab 18 hai, aur chhoota hua pair (index 1 aur 2) hi jeetta hai.

> **Note:** `leftBest` aur `ans` ko 0 se shuru karo, kisi bahut negative number se nahi. Ye yahan sirf isliye safe hai kyunki har andaaza kam se kam 0 hai, to har pair total kam se kam 0 hai. Agar values negative ho sakti, to dono ko pehle asli candidate se shuru karo, ya har possible total se neeche ki value se.

**C++.**

```cpp
vector<long long> w(n - k + 1, 0);
long long cur = 0;
for (int i = 0; i < n; i++) {
    cur += v[i];                    // day i comes in
    if (i >= k) cur -= v[i - k];    // day i - k goes out
    if (i >= k - 1) w[i - k + 1] = cur;
}
long long leftBest = 0, ans = 0;
for (int s = k; s <= n - k; s++) {
    leftBest = max(leftBest, w[s - k]);
    ans = max(ans, leftBest + w[s]);
}
```

`v`, `w`, `cur`, `leftBest` aur `ans` sab `long long` hain. `max(leftBest, w[s - k])` compile hota hai kyunki dono taraf same type hai; ek `long long` aur ek `int` ka `max` compile nahi hota, jo ek kaam ka warning sign hai.

**Java.**

```java
long[] w = new long[n - k + 1];
long cur = 0;
for (int i = 0; i < n; i++) {
    cur += v[i];                    // day i comes in
    if (i >= k) cur -= v[i - k];    // day i - k goes out
    if (i >= k - 1) w[i - k + 1] = cur;
}
long leftBest = 0, ans = 0;
for (int s = k; s <= n - k; s++) {
    leftBest = Math.max(leftBest, w[s - k]);
    ans = Math.max(ans, leftBest + w[s]);
}
```

Java me jo `int` `2^31 - 1` se aage jaata hai wo crash nahi hota: wo ghoom kar negative number ban jaata hai aur program seedhe chehre se bakwaas print karta hai. Har jagah `long` isse bachata hai.

**Ye sahi kyun hai?** Har allowed pair ka ek baad wala start `b` aur ek pehla start `a ≤ b - k` hai. Jab loop `s = b` par hai, `leftBest` theek `max(w[0..b - k])` hai, kyunki candidates `w[0], w[1], ..., w[b - k]` me se har ek ek baar juda hai, steps `s = k, k + 1, ..., b` par. To `leftBest + w[b]` us kisi bhi pair ka sabse achha total hai jiska baad wala start `b` hai. Loop har `b` try karta hai, `k` se (sabse chhota baad wala start jo pehle ek block ki jagah chhodta hai) `n - k` tak (kisi bhi block ka aakhri start), aur `ans` unme se best rakhta hai. Allowed pairs ke bahar kuch nahi banta, kyunki candidate `w[a]` tabhi judta hai jab `s ≥ a + k` ho.

**Ek mirror view.** Tum dinon ko ek cut point par bhi baant sakte ho: pehla block poora cut ke left me, doosra poora right me. Tab jawab saare cuts par "left me sabse achha block" plus "right me sabse achha block" ka best hai. Iske liye `w` ka ek prefix maximum aur ek suffix maximum chahiye. Ye same jawab deta hai aur O(n) me bhi chalta hai, par 1 array aur 1 pass zyada leta hai. Humara version suffix wali taraf ko walk me hi mila deta hai: baad wala block bas `w[s]` hai us pal jab hum us par khade hain. Dono views jaanna achha hai; cut wala view hi follow-ups me "3 blocks" tak badhta hai.

**Complexity ke dabbe.** Brute force O((n - 2k)^2) hai. Behtar kya ho sakta hai? `w` ko sort karne se positions kho jaati hain, aur positions hi poori mushkil hain. Binary search ko `w` me koi order chahiye, aur koi nahi hai. O(n) neeche ki had hai, kyunki har andaaza padhna hi padta hai, aur 2 seedhe passes wahan pahunch jaate hain.

## Code likho

Agar 2 passes aur table saaf hain, to code chhota hai. Pehle sanity checks:

- Kya pass 1 `w[i - k + 1]` sirf tab store karta hai jab `i ≥ k - 1`, taaki pehla block index 0 par store ho?
- Kya pass 1 `v[i - k]` sirf tab ghataata hai jab `i ≥ k`, kabhi negative index nahi?
- Kya `w` me theek `n - k + 1` entries hain?
- Kya pass 2 `s` ko `k` se `n - k` tak chalata hai, dono sire shaamil?
- Kya `leftBest + w[s]` use hone se pehle `w[s - k]` `leftBest` me judta hai, taaki chhoote blocks ginein?
- Kya `v`, `w`, `cur`, `leftBest` aur `ans` sab 64-bit hain?

**Input size ke baare me.** Sabse bade tests me 2 · 10^5 din hain, lagbhag 900 KB input, to C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class (ek `BufferedReader` ek `StringTokenizer` ke saath). Output 1 number hai, to printing ki yahan koi chinta nahi.

**Brute force ke saath test karo.** Index `s - k` par bharosa karne ka sabse tez tareeka stress test hai. Ek chhota script likho jo `n` 10 tak aur har legal `k` ke saath random inputs banaye, dono programs chalaye, aur pehle farak par ruke. Ye overlap bug (`s - k` ki jagah `s - 1`) kuch hi koshishon me pakad leta hai, kyunki random chhote arrays me aksar 2 sabse achhe blocks overlap karte hain. Greedy bug bhi jaldi pakadta hai agar tum aise inputs bhi try karo jahan 1 bheed wala run beech me ho, jaise `1 5 5 1`. Ye `int` overflow nahi pakdega, kyunki chhoti random values chhote totals deti hain; uske liye jaan-boojh kar `10^9` ke paas values wala test chahiye.

**Overflow dikhta kaisa hai.** Us hidden test me jisme 78000 dinon me se har din `10^9` visitors hain aur `k = 39000`, jawab 78000000000000 hai. `int` totals wala Java hal pass 1 me hi ghoom jaata hai: 3 din ke baad running sum `3 · 10^9` `-1294967296` ke roop me store hota hai. Uska aakhri jawab asli se koi rishta nahi rakhta, aur koi error nahi aata.

[[code-tabs]]

C++ aur Java code step dar step milte hain: `n`, `k` aur andaaze padho, `w` bharne ke liye ek baar slide karo, phir `leftBest` aur `ans` ke saath `s` chalao. C version `malloc` arrays ke saath wahi hai. JavaScript numbers ko 64-bit floats me rakhta hai, jo lagbhag `9 · 10^15` tak har poora number theek rakhte hain; humare totals `2 · 10^14` se neeche rehte hain, to wahan seedhe numbers safe hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Pehle window slide hoti hai aur `w` bharti hai; phir baad wala block right chalta hai jabki `left_best` sabse achhe pehle block ko yaad rakhta hai.

[[visual:two-blocks-dry-run]]

Block totals 5, 7, 8, 4, 9, 10 bante hain. Walk phir pairs 13, 11, 17 aur 18 banata hai, aur jawab 18 hai. Pair `9 + 10 = 19` kabhi nahi aata, kyunki wo 2 blocks overlap karte hain.

**Time complexity:** pass 1 ke liye O(n) aur pass 2 ke liye O(n), to kul O(n). `n = 2 · 10^5` ke liye ye lagbhag `4 · 10^5` seedhe steps hain, brute force ke `2 · 10^10` tak ke saamne.

**Space complexity:** `v` aur `w` ke liye O(n). Ye O(k) bhi ho sakti hai: ek hi pass me, jab `i` par khatam hone wali window poori hoti hai, `i - k + 1 - k` par shuru hone wala block theek `k` steps pehle khatam hua tha, to aakhri `k + 1` totals ki ek ring kaafi hai. In limits par seedhe arrays aasaan hain aur aaraam se fit hote hain.

Dilchasp observations:

- **2 windows 1 array ban jaati hain.** Jab har window ka total aa jaata hai, din khud maayne nahi rakhte; sirf `w` aur rule `b ≥ a + k` rakhte hain.
- **"Ab tak ka sabse achha saathi" ek prefix maximum hai.** Baad wale block ke allowed saathi uske right chalne par sirf badhte hain, to 1 variable unhe saath le chalta hai.
- **Overlap ka rule 1 index me rehta hai.** `w[s - 1]` ki jagah `w[s - k]` hi sahi aur galat ka poora farak hai.
- **Greedy lubhaata hai aur galat hai.** Sabse achha block dono achhe saathiyon ko rok sakta hai. Counterexample ko sirf 4 din chahiye.
- **Updates ka order maayne rakhta hai.** Pehle naya candidate jodo, phir use karo, warna chhoota pair kho jaata hai.

Humne kaise test kiya:

- Brute force ne, har pair try karke, har chhota test check kiya.
- Sample 1 aur kai random tests me 2 sabse achhe blocks overlap karte hain, jo blocks ko din share karne dena pakadta hai.
- Sample 2, 2 haath se bane edge tests aur `straddle` tests theek `2k` bheed wale dinon ke hisse ke beech me 1 bahut bheed wala run rakhte hain, jo pehle sabse achha block lena pakadta hai.
- Sample 3 aur `k = 1` wale tests check karte hain ki chhoote blocks allowed hain.
- `2k = n` wale tests sirf 1 possible pair chhodte hain.
- `10^9` visitors wale din, `7.8 · 10^13` ke total tak, `int` totals pakadte hain.
- Chhote `k` ke saath 2 · 10^5 din lagbhag `2 · 10^10` pairs dete hain, jo saare pairs wali search pakadta hai.

Aam galtiyan:

- `w[s - 1]` use karke ya 2 sabse bade totals lekar blocks ko overlap hone dena.
- Pehle sabse achha akela block lena aur phir saathi.
- Blocks ke beech ek khaali din maangna (`b > a + k`).
- `w[s - k]` jodne se pehle `leftBest` use karna, jo chhoota pair kho deta hai.
- Totals ko 32-bit `int` me rakhna.
- Window me off-by-one: pehle `k` din aane se pehle `w` store karna, ya aisa loop jo `s < n - k` par ruk jaaye aur aakhri block kho de.

Is chapter ki related problems: `window-sums-printout` (akela pass 1: har window total print karo), `max-points-ends-k-cards` (2 siron se chuni gayi fixed size ki window) aur `min-diff-k-students` (sorted values par ek fixed window).

Interview follow-ups:

- **Agar blocks ki lambai alag ho, book fair ke liye `k1` aur food fest ke liye `k2`?** Ab order maayne rakhta hai. `w1` aur `w2` banao, walk ek baar `k1` block pehle rakhkar aur ek baar `k2` block pehle rakhkar chalao, aur behtar jawab lo.
- **Agar ye bhi print karna ho ki kaunse din book hue?** `leftBest` ki value ke saath uska start bhi rakho, aur jab `ans` behtar ho, wo start aur `s` save karo. Ties ke liye interviewer ke saath tay karo ki kaunsa pair print karna hai, jaise sabse pehla.
- **Agar 3 teams hon?** Cut wala view use karo: `m` par shuru hone wale beech ke block ke liye, `m` se pehle khatam hone wala sabse achha block (prefix maximum) aur `m + k - 1` ke baad shuru hone wala sabse achha block (suffix maximum) jodo. Ye 2 helper arrays ke saath O(n) hai.
- **Agar andaaza negative ho sakta (nuksaan ka din)?** Idea same hai, par `leftBest` aur `ans` ko 0 se nahi, pehle asli candidate se shuru karo.
- **Agar blocks overlap kar sakte, par share kiya din sirf ek baar gine?** Tab 2 overlap karte blocks 1 lamba hissa ban jaate hain, aur problem badal jaati hai: tum alag blocks ke sabse achhe pair ki tulna `k + 1` se `2k - 1` lambai ke sabse achhe hisse se karte ho.

**Revision card:** `w[s]` ke liye ek baar slide karo; `s = k..n - k` chalao; `leftBest = max(leftBest, w[s - k])`, phir `ans = max(ans, leftBest + w[s])`; O(n); 64-bit; overlap karte blocks ko kabhi pair mat karo, pehle sabse achha block kabhi mat lo.

**Jab 2 windows overlap nahi kar sakti, baad wali ko fix karo aur sabse achhi pehli ko saath le chalo: index `s - k` hi poora rule hai.**
