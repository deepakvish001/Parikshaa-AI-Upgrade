## Samasya

**Repeats wali daamon ki ek sorted list di hai jo ghumayi gayi hai (wo zyada se zyada ek baar neeche jaati hai). `q` sawaalon ke jawab do: kya daam `x` list me hai? Har ek ke liye `YES` ya `NO` print karo.**

```
Input:
7 3
20 25 25 30 10 10 15
10
28
25

Output:
YES
NO
YES
```

List 20 se 30 tak upar jaati hai, ek baar 10 par girti hai, aur phir 15 tak upar jaati hai. 10 aur 25 counter par hain. 28 nahi hai: wo 25 aur 30 ke beech baithta, aur kisi tray ka wo daam nahi.

## Samasya samjho

Turant code par mat koodo. Pehle dekhte hain ki "ghumayi gayi sorted list" sach me dikhti kaisi hai, kyunki poora hal usi ke dhaanche se nikalta hai.

Lakshmi ki trays, counter ke chaaron taraf daam ke order me, ek sorted list `b` hain, jaise `10 10 15 20 25 25 30`. Counter ghoomta hai, aur clerk beech ki kisi tray se likhna shuru karta hai. Agar wo 20 wali tray se shuru kare, to wo `20 25 25 30` likhta hai, phir counter use shuru par le aata hai, aur wo `10 10 15` likhta hai. To list ye hai:

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| a[index] | 20 | 25 | 25 | 30 | 10 | 10 | 15 |
| run | 1 | 1 | 1 | 1 | 2 | 2 | 2 |

**List 2 sorted runs hai, ek ke baad ek.** Run 1 `b` ka aakhri hissa hai (jahan se clerk ne shuru kiya wahan se sabse mehngi tray tak). Run 2 `b` ka shuru ka hissa hai (sabse sasti tray se clerk ke shuru wali jagah se theek pehle tak). Har run apne aap me sorted hai. Dono ke beech theek 1 jagah hai jahan daam neeche jaata hai: 30 se 10 par.

Runs ke baare me 2 baatein bahut kaam aayengi:

- **Run 1 ka har daam kam se kam `a[0]` hai.** Run 1 `a[0]` se shuru hota hai aur kabhi neeche nahi jaata.
- **Run 2 ka har daam zyada se zyada `a[0]` hai.** Run 2 `b` ka sasta shuru wala hissa hai, aur `b` me `a[0]` uske poore ke baad aata hai. Example me run 2 `10 10 15` hai, saare zyada se zyada 20.

Repeats 1 cheez ko mushkil banate hain: ek daam dono runs me ho sakta hai. `b = 4 4 4 4 4 4 9` lo, aur clerk ko teesri tray se shuru karne do: `a = 4 4 4 4 9 4 4`. Run 1 `4 4 4 4 9` hai aur run 2 `4 4`. Daam 4 dono me hai. YES ya NO wale sawaal ke liye ye theek hai, par iska matlab hai ki **pehla aur aakhri daam barabar ho sakte hain**, to wo turn ke baare me kuch nahi batate.

Kuch dinon clerk sabse sasti tray se shuru karta hai aur list poori sorted hoti hai. Tab koi girav hi nahi. Hum kahenge ki turn index 0 par hai: run 1 khaali hai, aur run 2 poori list. Jab har tray ka daam ek jaisa ho, tab bhi list is matlab me "bina ghumaav" ki hai, clerk ne jo bhi kiya ho.

> **Note:** Rotated array wala problem code karne se pehle hamesha poochho "kya values repeat ho sakti hain?" Alag values ke saath turn O(log n) me mil jaata hai. Repeats ke saath hamesha nahi, aur plan badal jaata hai. Wo 1 sawaal poora hal tay karta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, q and a[0..n-1] -> find where run 2 starts (once) -> for each x, search the right run -> print YES or NO
```

### Input ke sawaal

- Kitni trays? **1 se 10^5 tak.**
- Kitne daam poochhe gaye? **1 se 2 · 10^5 tak.** Yahan trays se zyada sawaal hona normal hai.
- Daam kitna bada? **1 se 10^9 tak.** Ye 32-bit `int` me aata hai, par hum `long long` / `long` rakhte hain taaki koi comparison kabhi chaunkaye nahi.
- Kya daam repeat ho sakte hain? **Haan, kitni bhi baar.** Har tray ka daam ek jaisa ho sakta hai.
- Kya list hamesha ghumayi gayi sorted list hai? **Haan.** Wo zyada se zyada ek baar neeche jaati hai, aur agar jaati hai to aakhri daam pehle se zyada nahi.
- Kya turn 0 ho sakta hai? **Haan.** Tab list bas sorted hai.

### Output ke sawaal

- Kitni lines? **Har poochhe gaye daam ki 1, `q` lines.**
- Agar kai trays ka daam wahi ho? **Phir bhi 1 `YES`.** Hum unhe ginte nahi aur positions print nahi karte.
- Agar daam 2 likhe daamon ke beech ho, sabse saste se neeche ya sabse mehnge se upar? **`NO`.**

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch sawaal haath se hal karte hain.

**Example 1:** Sample 1, `a = 20 25 25 30 10 10 15`, poochhe gaye `10`, `28`, `25` → `YES`, `NO`, `YES`.

**Kyun ye example?** Ye beech me ghumaya gaya hai, to dono runs me kai trays hain. Ek poochha gaya daam run 2 me rehta hai, ek run 1 me, aur ek (28) nahi hai par run 1 ki range ke andar padta hai, to `NO` kehne ke liye search ko sach me ant tak chalna padta hai.

**Example 2:** Sample 2, `a = 15 15 15 15`, poochhe gaye `15`, `10` → `YES`, `NO`.

**Kyun ye example?** Isme koi girav nahi. Har program ko "bina ghumaav" sambhalna hai, aur saare daam barabar hone se yahan dhoondhne ke liye koi sabse mehngi tray bhi nahi.

**Example 3:** Sample 3, `a = 50 50 50 50 70 50 50`, poochhe gaye `70`, `60`, `50` → `YES`, `NO`, `YES`.

**Kyun ye example?** Pehla aur aakhri daam dono 50 hain, aur beech wala daam `a[3]` bhi. Jo trick `a[0]`, `a[mid]` aur `a[n - 1]` se turn ka andaaza lagati hai wo "50, 50, 50" dekhti hai aur bata nahi sakti ki 70 kahan hai.

**Example 4:** `a = 4 9 4 4 4 4 4`, poochha gaya `9` → `YES`.

**Kyun ye example?** Ye Example 3 ka aur bura roop hai: akela alag daam baayein kinaare ke paas hai, aur jo binary search kinaaron se compare karti hai wo baar baar baayaan hissa phenk deti hai. Ye wo example hai jo zyaadatar chaalaak shortcuts tod deta hai.

Chalo index 0 se shuru karte hain aur Example 1 haath se hal karte hain. Pehle, daam kahan neeche jaata hai?

- `a[0] = 20` se `a[1] = 25`: upar.
- `a[1] = 25` se `a[2] = 25`: barabar.
- `a[2] = 25` se `a[3] = 30`: upar.
- `a[3] = 30` se `a[4] = 10`: **neeche.** To run 2 index 4 par shuru hota hai. Hum yahin ruk jaate hain, kyunki ghumayi gayi list sirf ek baar neeche jaati hai.

To run 1 `a[0..3] = 20 25 25 30` hai aur run 2 `a[4..6] = 10 10 15`. Ab sawaal:

- `10`: ye `a[0] = 20` se neeche hai, to run 1 me nahi ho sakta. Run 2 me dekho: haan, `a[4] = 10`. **YES.**
- `28`: ye kam se kam 20 hai. Kya ye run 2 me ho sakta hai? Run 2 me sirf zyada se zyada 20 wale daam hain, to nahi. Run 1 me dekho: 20, 25, 25, 30, 28 nahi. **NO.**
- `25`: kam se kam 20, to run 1 me dekho: haan. **YES.**

Observations:

- **Turn pata hote hi har run ek seedhi sorted list hai.** Aur sorted list me dhoondhna theek wahi hai jo binary search template O(log n) me karta hai.
- **Pehla daam `a[0]` run tay karta hai.** Daam `x > a[0]` sirf run 1 me ho sakta hai. Daam `x < a[0]` sirf run 2 me ho sakta hai. Daam `x = a[0]` pakka run 1 me hai, kyunki khud `a[0]` run 1 me hai.
- **Turn sawaal par nirbhar nahi.** Ye list ke baare me ek fact hai. To hum use ek baar dhoondhte hain aur saare `q` sawaalon ke liye use karte hain.
- **Turn akeli jagah hai jahan `a[i - 1] > a[i]`.** Isse use dhoondhne ka bahut seedha tareeka milta hai: chalo aur girav dekho.

**Pehle ek galat raasta.** List lambe hisson me "sorted dikhti" hai, to haath poori list par seedhi binary search likh deta hai. Example 1 par, poochha gaya 10: `lo = 0, hi = 6`, `mid = 3`, `a[3] = 30 > 10`, to `hi = 2`. `mid = 1`, `a[1] = 25 > 10`, to `hi = 0`. `mid = 0`, `a[0] = 20 > 10`, to `hi = -1`, aur search `NO` kehti hai. **Lekin ye galat jawab hai!** 10 index 4 par hai. Binary search ne right half phenk diya kyunki `a[3] = 30` bada hai, par ghumayi gayi list par saste daam bade daamon ke right me rehte hain. **Seekh: binary search ko sorted range chahiye. Ghumayi gayi list 2 sorted ranges hai, 1 nahi, to pehle use todo.**

**Ek doosra galat raasta.** Pichhle chapter me, alag daamon ke saath, humne turn binary search se dhoondha tha: "pehla index jiska daam `a[0]` se neeche hai" wahan ek monotone test hai (run 1 par false, run 2 par true), to first-true template use O(log n) me dhoondh leta hai. Chalo Example 4, `a = 4 9 4 4 4 4 4`, par try karte hain. Test `a[i] < 4` hai. Ye har index par false hai, kyunki run 2 poora 4 ka hai, `a[0]` ke barabar. To search kehti hai "koi turn nahi", aur hum 9 ke liye poori list par binary search karte hain: `mid = 3`, `a[3] = 4 < 9`, to `lo = 4`, aur wahan se sirf 4: `NO`. **Lekin ye galat jawab hai!** 9 wali tray index 1 par hai. Repeats ke saath run 2 me `a[0]` ke barabar daam ho sakte hain, test ab "false, phir true" nahi rehta, aur first-true template ke paas khade hone ki zameen nahi bachti. Uski jagah aakhri daam `a[n - 1]` se compare karna bhi madad nahi karta: Example 4 me wo bhi 4 hai. **Seekh: binary search utni hi achhi hai jitna uska test. "First true" par bharosa karne se pehle check karo ki test har allowed input par, repeats samet, sach me false, false, ..., true, true hai.**

**Kya koi binary search yahan turn dhoondh sakti hai?** Nahi, worst case me nahi, aur kyun, ye dekhna faayde ka hai. `n` trays ki ek list socho jisme sab 4 ki hain, bas kahin 1 tray 9 (ya 3) ki hai. Aisi har list ek valid ghumayi gayi sorted list hai. Agar koi program `n - 1` se kam trays dekhta hai, to kam se kam 2 trays hain jo usne kabhi nahi dekhin, aur wo nahi jaan sakta ki unme se kaunsi (agar koi) alag hai. To wo nahi jaan sakta ki turn kahan hai. **Worst case me har tareeke ko turn dhoondhne ke liye lagbhag saare `n` daam dekhne padte hain.** Ye hamare code ki kamzori nahi, problem ke baare me ek fact hai.

Achhi khabar: turn sirf ek baar chahiye. `n = 10^5` daamon par ek walk kuch bhi nahi. Jo hume nahi karna wo hai har sawaal par O(n) dena.

### Brute force

Seedha tareeka kahani ke saath chalta hai: har poochhe gaye daam ke liye har tray dekho.

```
for each asked price x:
    found = false
    for i = 0 .. n-1:
        if a[i] == x: found = true, stop
    print YES if found else NO
```

Ye saaf taur par sahi hai, aur ise turn ya repeats ki bilkul parwah nahi. Isse ye chhote tests ke liye perfect checker banta hai.

Ye kitna dheema hai? Jo daam list me nahi, wo ise saari `n` trays dikhwata hai. `n = 10^5` aur `q = 2 · 10^5` ke saath ye `2 · 10^10` comparisons tak hai. Hamare sabse bade tests me (10^5 trays aur 1.2 · 10^5 poochhe gaye daam, lagbhag sab gayab) ye `1.2 · 10^10` comparisons hain, aur C++ version 1 second ki limit ke saamne 5 seconds se zyada chalta hai.

Barbaadi kahan hai? Har sawaal unhi sorted runs par phir se shuru se chalta hai, jaise list me koi order hi na ho. Order hai; use use karne ke liye bas list ko turn par todna hai.

### Optimal

**Step 1: turn dhoondho, ek baar.** `i = 1..n-1` par chalo aur pehle `i` par ruko jahan `a[i - 1] > a[i]`. Use `t` kaho. Agar aisa koi `i` nahi, to `t = 0` rakho.

**Step 2: har `x` ke liye run chuno.** Run 1 `a[0..t-1]` hai, run 2 `a[t..n-1]`.

- Agar `t > 0` aur `x >= a[0]`: run 1 me dhoondho, `lo = 0, hi = t - 1`.
- Warna: run 2 me dhoondho, `lo = t, hi = n - 1`. Jab `t = 0`, ye poori list hai.

**Step 3: seedha search template** `a[lo..hi]` par:

```
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] == x: found, stop
    if a[mid] < x: lo = mid + 1
    else: hi = mid - 1
```

**Run ka chunaav sahi kyun hai?** `t > 0` lo. Run 2 ka har daam zyada se zyada `a[0]` hai (pehle wali baatein). To agar `x > a[0]`, run 2 me `x` nahi ho sakta, aur run 1 hi dekhne ki akeli jagah hai. Agar `x = a[0]`, to run 1 me wo index 0 par hai, aur run 1 `YES` kehta hai. Agar `x < a[0]`, run 1 me wo nahi ho sakta (poora run 1 kam se kam `a[0]` hai), to run 2 hi dekhne ki akeli jagah hai. Saare 3 cases me jo run hum dhoondhte hain wo `x` ko rakhta hai jab bhi list rakhti hai. Aur jab `t = 0`, sirf 1 run hai, poori sorted list.

Chalo Example 3, `a = 50 50 50 50 70 50 50`, par chalte hain:

- Walk: 50 → 50 barabar, 50 → 50, 50 → 50, 50 → 70 upar, 70 → 50 **neeche** `i = 5` par. To `t = 5`: run 1 `a[0..4] = 50 50 50 50 70` hai, run 2 `a[5..6] = 50 50`.
- `70`: `70 >= a[0] = 50`, to run 1, `lo = 0, hi = 4`. `mid = 2`, `a[2] = 50 < 70`, to `lo = 3`. `mid = 3`, `a[3] = 50 < 70`, to `lo = 4`. `mid = 4`, `a[4] = 70`: **YES.**
- `60`: phir run 1. `mid = 2` (50 < 60), `mid = 3` (50 < 60), `mid = 4` (70 > 60, to `hi = 3`), aur ab `lo = 4 > hi = 3`: **NO.**
- `50`: run 1. `mid = 2`, `a[2] = 50`: **YES.**

Aur Example 4, `a = 4 9 4 4 4 4 4`: walk dekhti hai 4 → 9 upar, 9 → 4 neeche `i = 2` par, to `t = 2`. Poochha gaya 9: `9 >= 4`, run 1 `a[0..1] = 4 9` hai, `mid = 0` (4 < 9, `lo = 1`), `mid = 1`, `a[1] = 9`: **YES.** Walk ne wo turn dhoondh liya jo chaalaak binary search nahi dhoondh paayi.

Example 2, `a = 15 15 15 15`: walk ko kabhi girav nahi milta, to `t = 0`. Har `x` ke liye hum run 2 me dhoondhte hain, jo poori sorted list hai. Poochha gaya 15: `mid = 1`, `a[1] = 15`, **YES**. Poochha gaya 10: `mid = 1` (15 > 10, `hi = 0`), `mid = 0` (15 > 10, `hi = -1`): **NO.**

> **Note:** Jab sawaal sirf "kya `x` hai?" ho, binary search template ko repeats ki parwah nahi. Agar `a[mid] == x` to hum ruk jaate hain; warna phenke gaye hisse ka har daam `x` ki galat taraf hai, barabar daam samet. Repeats tab maayne rakhne lagte hain jab pehli ya aakhri copy chahiye, aur tab tum first-true ya last-true roop par jaate ho.

**C++.**

```cpp
int t = 0;
for (int i = 1; i < n; i++) {
    if (a[i - 1] > a[i]) {
        t = i;
        break;
    }
}
// for each asked price x:
int lo, hi;
if (t > 0 && x >= a[0]) { lo = 0; hi = t - 1; }
else { lo = t; hi = n - 1; }
bool found = false;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == x) { found = true; break; }
    if (a[mid] < x) lo = mid + 1;
    else hi = mid - 1;
}
```

Walk me `break` safe hai kyunki ghumayi gayi list sirf ek baar neeche jaati hai; pehle girav ke baad dhoondhne ko aur kuch nahi.

**Java.**

```java
int t = 0;
for (int i = 1; i < n; i++) {
    if (a[i - 1] > a[i]) {
        t = i;
        break;
    }
}
// for each asked price x:
int lo, hi;
if (t > 0 && x >= a[0]) { lo = 0; hi = t - 1; }
else { lo = t; hi = n - 1; }
boolean found = false;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == x) { found = true; break; }
    if (a[mid] < x) lo = mid + 1;
    else hi = mid - 1;
}
```

Wahi program, line dar line. `mid = lo + (hi - lo) / 2` kabhi overflow nahi hota, jo `n = 10^5` par maayne nahi rakhta, par ye is poore chapter ki aadat hai.

**Ek aur tareeka jo bhi pass hota hai.** Run chunne ki jagah dono me dhoondho: pehle `a[0..t-1]`, phir `a[t..n-1]`, aur `YES` do agar koi bhi search `x` paa le. Ye har sawaal par 1 ki jagah 2 searches leta hai, phir bhi O(log n). Library bhi use kar sakte ho: C++ me `binary_search(a.begin(), a.begin() + t, x) || binary_search(a.begin() + t, a.end(), x)`, ya Java me har run par `Arrays.binarySearch(a, from, to, x) >= 0`. Ye wahi kaam karte hain jo template.

> **Note:** Tumne binary search `while (lo < hi)` ke saath `hi = mid - 1` ki jagah `hi = mid` likhi bhi dekhi hogi. Wo half-open roop bhi dhyaan se likhne par sahi hai, par is chapter me hum 1 closed template rakhte hain, `while (lo <= hi)` ke saath `lo = mid + 1` aur `hi = mid - 1`, taaki har problem ek jaisa padha jaaye.

**Repeats sambhaalne wali binary search se turn dhoondhne ka kya?** Ek jaana-maana version hai: `a[mid]` ko `a[hi]` se compare karo; bada ho to turn right me hai; chhota ho to `mid` par ya left me; barabar ho to `hi` ko 1 ghatao aur phir try karo. Kam repeats wali lists par ye tez hai, par Example 4 par ye baar baar "barabar" se takraati hai aur har baar sirf 1 step chalti hai, to iska worst case O(n) hai, walk jitna hi. Ise galat likhna bhi aasaan hai: repeats ke saath ye aise sabse saste daam par ruk sakti hai jo run 2 ki shuruaat nahi (`a = 4 4 9 4 4` ke liye sabse sasta daam 4 index 0 par bhi hai). Is problem ke liye seedhi walk zyada simple hai, saaf taur par sahi hai, aur worst case me dheemi nahi.

**Complexity ke dabbe.** Brute force O(n · q) hai. Walk O(n) hai, ek baar. Har sawaal zyada se zyada `n` daamon ke run par 1 binary search hai, O(log n). To kul O(n + q log n). Kya O(n) hata sakte hain? Worst case me nahi, jaisa "saare 4 aur 1 alag tray" wala tark dikhata hai. Kya `log n` hata sakte hain? Sirf daamon ke hash set se, jo har sawaal ka jawab average O(1) me deta hai. Wo bhi pass hota hai, par wo order phenk deta hai, aur order hi is chapter ki baat hai.

## Code likho

Agar 2 runs aur `a[0]` se chunaav saaf hai, to code chhota hai. Pehle sanity checks:

- Kya girav na milne par `t` 0 set hota hai, aur kya walk pehle girav par rukti hai?
- Kya run 1 `t - 1` par khatam hota hai, `t` par nahi? Index `t` run 2 ka pehla daam hai.
- Kya run 1 sirf `t > 0` par chuna jaata hai? `t = 0` par run 1 khaali hai.
- Kya comparison `x >= a[0]` hai, taaki `x = a[0]` run 1 me jaaye, jahan wo pakka hai?
- Kya search `lo <= hi`, `lo = mid + 1` aur `hi = mid - 1` use karti hai, aur `a[mid] == x` par rukti hai?
- Kya input tez padha jaata hai, aur kya saare `q` jawab 1 output string me jama hote hain?

**Input size ke baare me.** Sabse bade tests me 10^5 daam aur 1.2 · 10^5 poochhe gaye daam hain, lagbhag 850 KB input. To C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`), aur dono saari `YES` aur `NO` lines print se pehle 1 string me banate hain.

**Ise brute force ke saath test karo.** Ek chhota script jo `n` 10 tak aur sirf 2 ya 3 values wale daamon ki random ghumayi gayi lists banaye, dono programs chalaye, aur pehle farq par ruk jaaye, is section ka har bug seconds me pakad leta hai. Kam alag daam hi chaabi hai: `4 9 4 4 4` jaisi lists baar baar aati hain, aur theek wahi shortcuts todti hain. 10^9 tak ke daamon wali random lists me daam lagbhag kabhi repeat nahi hota, to wo problem ko poori tarah chhupa detin.

[[code-tabs]]

C++ aur Java code step dar step milte hain: input padho, turn ke liye ek baar chalo, phir har poochhe gaye daam ke liye run chuno aur closed template chalao. C version wahi program hai `scanf` aur ek bade output buffer ke saath. JavaScript version saare numbers ek saath padhta hai; 10^9 tak ke daam JavaScript number me exact hain, to `BigInt` ki zaroorat nahi.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum dekhte hain ki walk ek baar turn dhoondhti hai, phir har poochha gaya daam apne run me dhoondha jaata hai.

[[visual:mithai-counter-dry-run]]

Walk 30 se 10 ke girav par rukti hai, to `t = 4`. Daam 10 20 se neeche hai aur run 2 me jaata hai, jahan pehla beech wala hi 10 hai. Daam 28 run 1 me jaata hai aur range khaali hone se pehle 3 baar dekhna padta hai. Daam 25 run 1 ke pehle beech wale par mil jaata hai.

**Time complexity:** walk ke liye O(n), ek baar, aur har poochhe gaye daam par O(log n), to kul O(n + q log n). `n = 10^5` aur `q = 2 · 10^5` ke liye ye lagbhag `10^5 + 2 · 10^5 · 17` hai, kareeb `3.5 · 10^6` steps, brute force ke `2 · 10^10` tak ke saamne.

**Space complexity:** daamon ke liye O(n). Turn 1 number hai.

Dilchasp observations:

- **Ghumayi gayi sorted list 2 sorted lists hai.** Jod ek baar dhoondho, aur sorted list ka har tool har hisse par chalta hai.
- **Repeats jod ko chhupa sakte hain.** `a[0] = a[mid] = a[n - 1]` ke saath in 3 ka koi comparison nahi batata ki jod kis taraf hai, aur worst case me sirf har daam dekhna hi use dhoondhta hai.
- **O(n) worst case theek hai jab wo ek baar ho.** Bachna O(n) har sawaal se hai, kul O(n) se nahi.
- **`a[0]` ek perfect signpost hai.** Run 1 kam se kam `a[0]` hai, run 2 zyada se zyada `a[0]`, to 1 comparison run chun leta hai.
- **Membership maaf karne wali hai.** "Kya `x` hai?" repeats ke saath bhi seedhe template se chalta hai; "pehla `x` kahan hai?" ke liye first true chahiye.

Humne ise kaise test kiya:

- Brute force, har poochhe gaye daam par ek scan, ne har chhota test check kiya.
- Bina ghumaav wali lists, repeats ke saath, khaali run 1 chunne ko pakadti hain.
- 1 daam ki lists jinme doosre daam ka chhota block hai, jahan turn barabar daamon ke run ko kaatta hai, distinct values wali turn trick pakadti hain.
- Har ghumaya gaya sample aur zyaadatar random tests poori list par seedhi search pakadte hain.
- 1 aur `n - 1` ke ghumaav girav ko pehle daam ke theek baad aur aakhri ke theek pehle rakhte hain.
- 1 aur 10^9 par daam, aur kinaaron ke theek neeche aur upar ke poochhe gaye daam, kinaaron par comparisons check karte hain.
- 10^5 daam aur 1.2 · 10^5 gayab poochhe gaye daam O(n · q) scan pakadte hain.

Aam galtiyan:

- Poori ghumayi gayi list par seedhi binary search chalana.
- Alag values ke liye bani binary search se turn dhoondhna.
- Case `t = 0` bhool jaana, jisse bina ghumaav wali list ka run 1 khaali ho jaata hai.
- Run 1 ko `t - 1` ki jagah `t` par khatam karna, jo run 2 ka pehla daam run 1 me mila deta hai.
- `x >= a[0]` ki jagah `x > a[0]` use karna. Tab `x = a[0]` run 2 me jaata hai, jisme wo shayad na ho: `20 25 30 10 15` me daam 20 sirf run 1 me hai.
- Har sawaal par poori list scan karna.

Is chapter ke related problems: `rotation-count-of-roster` (alag values wali ghumayi gayi list ka turn, binary search se), `rotated-floor-ceil` (ghumayi gayi list par `x` se zyada nahi wala sabse bada daam aur `x` se kam nahi wala sabse chhota, unhi 2 runs se) aur `first-and-last-roll-call` (repeated value ki pehli aur aakhri copy first true aur last true se).

Interview follow-ups:

- **Agar sawaal ho "kitni trays `x` ki hain?"** Har run par pehla index jiska daam `>= x` aur pehla jiska daam `> x` dhoondho (do baar first true); unka farq us run ki ginti hai. 2 runs jodo. Repeats ke saath `x = a[0]` dono runs me ho sakta hai, to yahan dono me dhoondhna zaroori hai.
- **Agar saare daam alag hon?** Tab test "daam `a[0]` se neeche" monotone hai, aur turn first true se O(log n) me milta hai. Poora hal bina walk ke O((q + 1) log n) ho jaata hai.
- **Agar list na di ho, bas ek function jo index par daam batata hai?** Tab walk `n` calls leti hai. Repeats ke saath worst case me tum isse nahi bach sakte; ye saaf kaho, aur us case ke liye O(log n) wala tareeka do jahan daam alag hone ki guarantee ho.
- **Agar koi sawaal na ho, bas 1 daam check karna ho?** Tab akeli walk hi poora scan hai, aur tum seedha `x` ke liye scan kar sakte ho. Todna tabhi faayda deta hai jab bahut se sawaal hon.
- **Agar sawaalon ke beech daam badal sakte hon?** Badla hua daam sorted order tod sakta hai. Tab daamon ko list ki jagah balanced tree ya counts ke hash map me rakho.

**Revision card:** akele girav ke liye ek baar chalo, `t` (ya 0); run 1 = `a[0..t-1]`, run 2 = `a[t..n-1]`; agar `t > 0` aur `x >= a[0]` to run 1 me dhoondho, warna run 2 me; closed template; O(n + q log n); repeats ke saath turn worst case me O(n) leta hai, to use ek baar dhoondho.

**Jab repeats chaalaak search ko naamumkin bana dein, linear keemat ek baar chukao aur uske baad har sawaal ko logarithmic rehne do.**
