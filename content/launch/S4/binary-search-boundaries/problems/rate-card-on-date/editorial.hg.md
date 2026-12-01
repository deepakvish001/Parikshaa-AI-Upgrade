## Samasya

**Ek rate card `n` changes `(d[i], r[i])` list karta hai jinke din strictly increasing hain: din `d[i]` se rate `r[i]` hai, agle change tak. `q` poochhe gaye dinon `t` me se har ek ke liye din `t` par laagu rate print karo, jo din `t` par ya usse pehle ke aakhri change ka rate hai, ya -1 agar `t` pehle change se pehle hai.**

```
Input:
5 6
3 35
10 38
11 36
20 40
31 42
1 3 9 10 25 100

Output:
-1
35
35
38
40
42
```

Din 1 din 3 wale pehle change se pehle hai, to koi rate laagu nahi tha: -1. Din 3 par pehla rate shuru hota hai: 35. Din 9 abhi bhi usi rate ke neeche hai: 35. Din 10 change ka din hai, aur naya rate 38 usi din shuru hota hai. Din 25 din 20 wale change ke baad aata hai: 40. Din 100 aakhri change ke baad hai, jiska rate 42 abhi bhi laagu hai.

## Samasya samjho

Thoda ruko aur rate card ko ek timeline ki tarah banao, kyunki poori problem is sawaal ki hai ki koi din us par kahan girta hai.

```
day:   1  2 | 3 ... 9 | 10 | 11 ... 19 | 20 ... 30 | 31 ...
rate:  none |   35    | 38 |    36     |    40     |  42 ...
```

- **Har change dinon ka ek stretch kholta hai.** Change `(d[i], r[i])` din `d[i]` se din `d[i + 1] - 1` tak laagu hai. Aakhri change hamesha ke liye laagu rehta hai.
- **Change ka din naye rate ka hai.** Din 10 par rate 38 hai, 35 nahi. "Din `d` se" me din `d` shaamil hai.
- **Pehle change se pehle ke dinon ka koi rate nahi.** Wahan jawab -1 hai.
- **Stretch 1 din ka bhi ho sakta hai.** Din 10 wale change ke baad din 11 par change hai, to rate 38 sirf din 10 par rehta hai.

To din `t` par laagu rate **us aakhri change ka hai jiska din `≤ t` hai**. Card par test "`d[i] ≤ t`" true, true, ..., true, phir false, false, ... hai, kyunki din sirf badhte hain. Ye theek ek "last true" hai.

> **Note:** "`t` par ya usse pehle ka aakhri change" aur "`t` par ya uske baad ka pehla change" ek jaise lagte hain aur aasaani se badal jaate hain. Change ke din par dono ek hi change hain, isliye change ke dinon par kuch haath ke checks ye galti nahi dikhayenge. Hamesha 2 changes ke **beech** ka ek din bhi try karo.

Hal ka dhaancha, hal jaane se pehle:

```
read n, q and the n changes -> for each t: find the last change with d <= t -> print its rate or -1
```

### Input ke sawaal

- Kitne changes? **1 se 2 · 10^5 tak.**
- Kitne poochhe gaye din? **1 se 2 · 10^5 tak.**
- Din aur rates kitne bade? **1 se 10^9 tak.** Dono `int` me aate hain.
- Kya change ke din sorted hain? **Haan, strictly increasing.** Koi 2 changes ek hi din nahi padte.
- Kya poochhe gaye din sorted hain? **Nahi.** Wo kisi bhi order me aate hain aur repeat ho sakte hain.

### Output ke sawaal

- Kitni lines? **Har poochhe din ki 1, `q` lines.**
- Ek line me kya ho sakta hai? **Card ka koi ek rate, ya -1.**
- -1 kab hai? **Theek tab jab `t < d[0]`,** pehle change ka din. Baaki har din covered hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch poochhe gaye din haath se hal karte hain.

**Example 1:** Sample 1, changes `(3, 35) (10, 38) (11, 36) (20, 40) (31, 42)`, din `1 3 9 10 25 100` → `-1 35 35 38 40 42`.

**Kyun ye example?** Ye har change se pehle ka ek din, pehle change ka din khud, change se theek pehle ka din, 1-din wala stretch shuru karne wala change ka din, ek stretch ke beech ka din, aur aakhri change ke baad ka din poochhta hai. Timeline ki har tarah ki position ek baar aati hai. Is page ka dry run bhi yahi hai.

**Example 2:** Sample 2, changes `(1, 50) (2, 52) (5, 55)`, din `2 4 5 1` → `52 52 55 50`.

**Kyun ye example?** 4 me se 3 poochhe gaye din change ke din hain, aur pehla change din 1 par hai, to koi jawab -1 nahi. Jo program change ke din ko abhi bhi purane rate ke neeche maanta hai wo yahan `50 52 52 -1` print karta hai. Din 4, 2 changes ke beech, us program ko pakadta hai jo aakhri ki jagah agla change dekhta hai.

**Example 3:** Sample 3, akela change `(1000000000, 7)`, din `999999999 1000000000` → `-1 7`.

**Kyun ye example?** Ye sabse bada din use karta hai. Akele change se theek pehle ke din ka koi rate nahi, aur change ke din khud ka hai. Jo program gayab change ko pehla change use karke "theek" karta hai wo dono baar 7 print karta hai.

Chalo pehle change se shuru karte hain aur Example 1 haath se, dheere wale tareeke se, hal karte hain: har poochhe din ke liye card upar se padho aur wo aakhri change yaad rakho jo shuru ho chuka hai.

- Din 1: pehla change din 3 par hai, jo din 1 ke baad hai. Kuch shuru nahi hua. -1 print karo.
- Din 3: `(3, 35)` shuru ho chuka hai (3 ≤ 3); `(10, 38)` nahi. 35 print karo.
- Din 9: `(3, 35)` shuru ho chuka hai; `(10, 38)` nahi (10 > 9). 35 print karo.
- Din 10: `(3, 35)` aur `(10, 38)` shuru ho chuke hain; `(11, 36)` nahi. Aakhri shuru hua `(10, 38)` hai. 38 print karo.
- Din 25: `(3, 35)`, `(10, 38)`, `(11, 36)` aur `(20, 40)` shuru ho chuke hain; `(31, 42)` nahi. 40 print karo.
- Din 100: saare 5 shuru ho chuke hain. Aakhri `(31, 42)` hai. 42 print karo.

Observations:

- **Din `t` tak shuru ho chuke changes card ka ek prefix hain.** Agar `d[i] ≤ t`, to har pehle wale change ka bhi `d[j] < d[i] ≤ t` hai. To "shuru ho chuka" pehle kuch changes ke liye true hai aur baaki ke liye false.
- **Hume us prefix ka ant chahiye.** `d[i] ≤ t` wala aakhri change hi laagu hai. Ye test `d[mid] <= t` par ek "last true" hai.
- **Khaali prefix ka matlab -1.** Agar `d[0] > t` bhi hai, to kuch shuru nahi hua, aur search ko apni default value se ye batana chahiye.
- **Search ke liye rate values maayne nahi rakhti.** Rates upar ya neeche ja sakte hain; hum sirf din search karte hain aur phir mile hue index par rate padhte hain.

**Pehle ek galat mod.** "Din `t` ka change dhoondho" sunne me "sorted dinon me `t` dhoondho" jaisa lagta hai, aur uske liye jo search hum sabse achhe se jaante hain wo lower bound hai: pehla change jisme `d[i] ≥ t`. Change ke din par ye wahi change dhoondhta hai, jo sahi hai. Example 1 ke din 9 par ye pehla change dhoondhta hai jiska din `≥ 9` hai, jo `(10, 38)` hai, aur 38 print karta hai. **Par ye galat jawab deta hai!** Din 9 par rate 38 abhi shuru nahi hua; jawab 35 hai. **Seekh: lower bound agla change dhoondhta hai, wo jo `t` ke changes ke beech hone par abhi hua hi nahi. Laagu rate us aakhri change se aata hai jo ho chuka hai: aakhri `d[i] ≤ t`, jo upper bound se 1 index pehle hai.**

**Ek doosra galat mod.** Koi "last true" sahi likhta hai par `d[mid] < t` ke saath, kyunki "din `t` se pehle ka change" sahi lagta hai. Example 2 ke din 2 par din `< 2` wala aakhri change `(1, 50)` hai, to ye 50 print karta hai. **Par ye galat jawab deta hai!** Rate 52 din 2 par hi shuru hota hai. **Seekh: "din `d` se" ko "din `d` par aur uske baad" padho. Change ka din apne change ka hai, to test `≤` hai, `<` nahi.**

**Ek teesra galat mod.** Jab `t` har change se pehle ho to search -1 lautati hai, aur koi `r[-1]` padhne se bachna chahta hai, to wo `idx = max(idx, 0)` likhkar `r[idx]` print karta hai. Example 3 ke din 999999999 par ye 7 print karta hai. **Par ye galat jawab deta hai!** Abhi koi rate laagu nahi tha; jawab -1 hai. **Seekh: "nahi mila" value ek jawab hai, patch karne wali error nahi. Use check karo aur wahi print karo jo statement maangta hai.**

### Brute force

Seedha tareeka wahi karta hai jo humne haath se kiya: har poochhe din ke liye poora card chalo aur us din par ya usse pehle ke aakhri change ka rate yaad rakho.

```
for each asked day t:
    ans = -1
    for i = 0 .. n - 1:
        if d[i] <= t: ans = r[i]
    print ans
```

Ye saaf sahi hai: shuru ho chuka har change `ans` ko overwrite karta hai, aur changes din ke order me aate hain, to aakhri overwrite `t` par ya usse pehle ka aakhri change hai. Agar kuch shuru nahi hua, `ans` -1 rehta hai. Shuru hua change dhoondhne ke liye ise din sorted hone ki zaroorat bhi nahi, sirf ye jaanne ke liye ki aakhri kaunsa hai.

Ye kitna dheema hai? Har poochha din saare `n` changes chalta hai. `n = q = 2 · 10^5` ke saath ye `4 · 10^10` steps hain. Hamare sabse bade tests me (5 · 10^4 changes aur 1.5 · 10^5 tak poochhe gaye din, chhote rakhe gaye taaki input 900 KB se neeche rahe) ye lagbhag `5 · 10^9` se `7.5 · 10^9` steps hain, aur C++ version 1 second ki limit ke saamne lagbhag 4 se 6 seconds chalta hai. Chhote tests ke liye ye badhiya checker hai.

Barbaadi kahan hai? Card din se sorted hai, aur brute force use unsorted list ki tarah padhta hai. Beech wale change par ek nazar batati hai ki jawab kaunse aadhe me hai.

### Optimal

Test `d[mid] <= t` par "last true" use karo, default `idx = -1` ke saath.

```
lo = 0, hi = n - 1, idx = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if d[mid] <= t: idx = mid, lo = mid + 1    // change mid has started; a later one may have too
    else: hi = mid - 1                          // change mid has not started, nor any after it
print r[idx] if idx >= 0 else -1
```

Chalo Example 1 ko 0-based indexes ke saath chalate hain. Din `d = 3 10 11 20 31` hain.

- Din 1: `mid = 2` (`d = 11 > 1`, `hi = 1`), `mid = 0` (`3 > 1`, `hi = -1`). Loop `idx = -1` par khatam hota hai. -1 print karo.
- Din 3: `mid = 2` (`11 > 3`, `hi = 1`), `mid = 0` (`3 ≤ 3`, `idx = 0`, `lo = 1`), `mid = 1` (`10 > 3`, `hi = 0`). `idx = 0`. `r[0] = 35` print karo.
- Din 9: wahi probes, `3 ≤ 9` aur `10 > 9` ke saath. `idx = 0`. 35 print karo.
- Din 10: `mid = 2` (`11 > 10`, `hi = 1`), `mid = 0` (`3 ≤ 10`, `idx = 0`, `lo = 1`), `mid = 1` (`10 ≤ 10`, `idx = 1`, `lo = 2`). `idx = 1`. 38 print karo.
- Din 25: `mid = 2` (`11 ≤ 25`, `idx = 2`, `lo = 3`), `mid = 3` (`20 ≤ 25`, `idx = 3`, `lo = 4`), `mid = 4` (`31 > 25`, `hi = 3`). `idx = 3`. 40 print karo.
- Din 100: `mid = 2`, `3`, `4` sab `≤ 100` hain. `idx = 4`. 42 print karo.

Saare 6 haath wale run se milte hain. Aur Example 2, jahan strict test fail hua: din `1 2 5`, poochha din 2. `mid = 1` (`2 ≤ 2`, `idx = 1`, `lo = 2`), `mid = 2` (`5 > 2`, `hi = 1`). `idx = 1`. 52 print karo, wo rate jo din 2 par shuru hota hai.

**Ye sahi kyun hai?** Test `d[i] <= t` card ke ek prefix ke liye true hai aur uske baad false, kyunki din strictly badhte hain. Loop ka invariant ye hai: `lo` ke left ke har index ka `d ≤ t` hai, `hi` ke right ke har index ka `d > t` hai, aur `idx` ab tak dekha sabse bada index hai jiska `d ≤ t` (ya -1). Jab `d[mid] ≤ t`, `mid` ek candidate hai, to hum use save karte hain aur baad wale ke liye sirf right me dekhte hain. Jab `d[mid] > t`, `mid` aur uske right ka sab kuch bahut der se hai, to hum unhe chhod dete hain. Jab `lo > hi`, koi index anjaana nahi bachta, to `idx` `d ≤ t` wala aakhri index hai, ya -1 agar aisa koi nahi. `idx` wala change din `t` par ya usse pehle shuru hua, aur agla change (agar hai) din `t` ke baad shuru hota hai, to `r[idx]` theek laagu rate hai.

**Search ki ek tasveer.** Card ko dinon ke upar ek seedhi ki tarah socho: har stretch par sapaat, aur har change ke din ek step upar ya neeche. Poochha gaya din `t` zameen par ek point hai. Search `t` ko change ke dinon me nahi dhoondhti, kyunki `t` aksar change ka din hota hi nahi. Wo **`t` par ya uske left me khade aakhri step** ko dhoondhti hai. Har probe sirf poochhta hai "kya ye step `t` par ya uske left me hai?", aur jawab card ko ek "haan" prefix aur ek "nahi" suffix me baant deta hai. Isi wajah se search kisi bhi din par chalti hai, change ka din ho ya na ho, aur steps ki oonchaai, yaani rates, ki parwaah nahi karti.

**Din dar din, search kya dekhti hai?** Example 1 ke din 9 ke liye wo din 11, 3 aur 10 dekhti hai, isi order me. Use 9 ke barabar koi din kabhi nahi dikhta, aur zaroorat bhi nahi: use bas ye jaanna hai ki 3 9 par ya usse pehle hai aur 10 uske baad, to din 3 wala change aakhri hai jo shuru ho chuka. Pichhle chapter ki plain search se yahi mukhya farak hai, jo value milte hi ruk jaati hai; boundary search kabhi jaldi nahi rukti aur hamesha `lo > hi` par khatam hoti hai.

**Library se ek kaam ka rishta.** `d ≤ t` wala aakhri index `d > t` wale pehle index se 1 pehle hai. Wo pehla index C++ me `upper_bound(d.begin(), d.end(), t)` hai, ya Python me `bisect_right(d, t)`. To `upper_bound(...) - 1` wahi `idx` deta hai, -1 samet jab upper bound index 0 ho. Ye bhi pass hota hai. Jo **nahi** chalta wo `lower_bound(...)` hai, jo pehla galat mod hai.

> **Note:** Aapko ye search half-open form me bhi dikh sakti hai, `lo = 0, hi = n` aur `while (lo < hi)`, jo upper bound dhoondhti hai aur phir 1 ghatati hai. Wo wahi index deti hai. Hum chapter ka closed form rakhte hain, shuru me likhe `idx = -1` ke saath, taaki "har change se pehle" wala case code me dikhe aur kisi `- 1` me chhupa na rahe.

**C++.**

```cpp
int lo = 0, hi = n - 1, idx = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (d[mid] <= t) { idx = mid; lo = mid + 1; }
    else hi = mid - 1;
}
int ans = idx >= 0 ? r[idx] : -1;
```

Din aur rates 2 vectors, `d` aur `r`, me rakho, pairs me padhkar. `vector<pair<int, int>>` bhi chalta hai, par tab search sirf `.first` compare karti hai; 2 seedhe arrays test ko chhota rakhte hain.

**Java.**

```java
int lo = 0, hi = n - 1, idx = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (d[mid] <= t) { idx = mid; lo = mid + 1; }
    else hi = mid - 1;
}
int ans = idx >= 0 ? r[idx] : -1;
```

Java ka `Arrays.binarySearch(d, t)` `t` ka index lautata hai agar wo change ka din ho, aur `-(insertion point) - 1` agar na ho. Rate ka index tab khud index hai, ya `insertion point - 1`, jisme 1 ki galti aasaan hai. Upar ke loop ko aisi decoding nahi chahiye.

**Complexity boxes.** Brute force O(n · q) hai. Har search O(log n) hai, `n = 2 · 10^5` ke liye lagbhag 18 steps. Kya behtar ho sakta hai? Agar poochhe gaye din sorted hote, to 2 pointers ke saath 1 sweep sab ka jawab O(n + q) me de deta. Yahan wo kisi bhi order me aate hain, to pehle unhe sort karna padta aur unki positions yaad rakhni padti, jo O(q log q) hai, search se behtar nahi. Card pehle se sorted hai, to har poochhe din par binary search natural fit hai.

## Code likho

Agar timeline aur "last true" saaf hain, to code chhota hai. Pehle sanity checks:

- Kya search `d[mid] <= t` use karti hai, `<=` ke saath, taaki change ka din apne change ka ho?
- Kya ye "last true" hai: success par `idx = mid; lo = mid + 1`?
- Kya `idx` -1 se shuru hota hai, aur wahi rehne par -1 print hota hai?
- Kya rate sirf `idx >= 0` par padha jaata hai, taaki `r[-1]` kabhi na chhua jaaye?
- Kya din aur rates pairs me, card ke order me, padhe jaate hain?
- Kya input tez padha jaata hai, aur `q` jawab 1 output string me jama hote hain?

**Input size ke baare me.** Sabse bade tests me 2 · 10^5 tak changes ya 2 · 10^5 tak poochhe gaye din hain, 900 KB input ke paas. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class use karta hai (`StringTokenizer` ke saath ek `BufferedReader`), aur dono print karne se pehle poora output 1 string me banate hain.

**Numbers ke baare me.** Din aur rates zyada se zyada 10^9 hain, jo 32-bit `int` me aata hai (uski limit lagbhag 2.1 · 10^9 hai). Kuch joda ya guna nahi hota, to koi value usse aage nahi badh sakti. Sirf arithmetic indexes par `lo + (hi - lo) / 2` hai, jo kisi bhi `n` ke liye safe hai.

**Pairs padhne ke baare me.** Card ki har line me 2 numbers hain, aur poochhe gaye din ant me 1 line par aate hain. Jo token reader kisi bhi whitespace par todta hai wo lines ki parwaah kiye bina dono shapes sambhal leta hai: `n` pairs padho, phir `q` akele numbers. Line by line padhkar har line todna bhi theek hai, par tab aakhri line ko `q` numbers me todna padega, aur line ke ant ki faltu space se khaali token nahi banna chahiye. Saare 5 programs ke tez readers har tarah ki whitespace chhod dete hain, to wo surakshit hain.

**Brute force ke against test karo.** Ek chhota stress loop: din 1 se 30 par 10 tak changes wale random cards, 1 se 35 tak poochhe gaye din, aur poore card par walk ke saath tulna. Pakka karo ki kuch poochhe gaye din change ke din par girein, kuch beech me, aur kuch pehle change se pehle. Aisa loop saare 3 galat mod kuch tries me pakad leta hai.

[[code-tabs]]

Saare 5 programs changes 2 arrays me padhte hain aur har poochhe din ka jawab usi "last true" loop se dete hain. JavaScript unhe `Int32Array`s me rakhta hai, jo 10^9 tak ki har value theek rakhte hain. C version har pair 1 `scanf("%d %d")` se padhta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Pehle 5 changes load hote hain, phir har poochhe din ka jawab 1 search se milta hai.

[[visual:rate-card-dry-run]]

Poochhe gaye din 1, 3, 9, 10, 25 aur 100 card se pehle, pehle change par, pehle stretch ke andar, change ke din par, baad ke ek stretch ke andar aur aakhri change ke baad girte hain, aur -1, 35, 35, 38, 40 aur 42 print karte hain.

**Time complexity:** card padhne me O(n), aur har poochhe din par O(log n), to kul O(n + q log n). `n = q = 2 · 10^5` ke liye ye lagbhag `4 · 10^6` steps hain, brute force ke `4 · 10^10` ke saamne.

**Space complexity:** din aur rates ke 2 arrays ke liye O(n).

Dilchasp observations:

- **"Din `t` par laagu" ek last true hai.** Shuru ho chuke changes ek prefix banate hain, aur laagu change uska aakhri element hai.
- **Lower bound aur upper bound alag sawaalon ke jawab dete hain.** Pehla `d ≥ t` hai "aaj se agla change"; aakhri `d ≤ t` hai "wo change jiske neeche hum aaj jee rahe hain". Change ke din par dono milte hain, aur isi wajah se bug chhupta hai.
- **Search rates ko nazarandaaz karti hai.** Rates badh, ghat ya repeat ho sakte hain. Sirf din sorted hain, aur sirf din search hote hain.
- **Yahi pattern bahut se "us samay kya laagu tha?" sawaalon ka jawab deta hai.** Tareekh se tax slabs, term se section ka class teacher, kisi samay par file ka version: shuru hone ke samay ki sorted list aur ek last true.

Humne ise kaise test kiya:

- Brute force, poora card chalte hue, ne har chhota test check kiya.
- 2 changes ke beech ke poochhe din lower bound pakadte hain.
- Change ke dinon ke barabar poochhe din `≤` ki jagah `<` pakadte hain.
- Pehle change se pehle ke poochhe din pehle rate par clamp pakadte hain, aur jin cards ka pehla change din 1 par hai wo check karte hain ki wahan -1 kabhi na aaye.
- 10^9 ke din aur rates, 1-din wale stretches aur akele change wala card search ke kinaare check karte hain.
- 5 · 10^4 changes aur 1.5 · 10^5 tak poochhe gaye din O(n · q) walk pakadte hain.

Aam galtiyan:

- Usse pehle ke aakhri change ki jagah `t` par ya uske baad ka pehla change use karna.
- `d[mid] < t` test karna, jo change ke din ko purana rate deta hai.
- Jab `t` har change se pehle ho to `r[0]` print karna (ya `r[-1]` padhna).
- Java me `Arrays.binarySearch` decode karna aur change na hone wale dinon ke liye 1 se chookna.
- Dinon ki jagah rates search karna.

Is chapter ki related problems: `which-slot-is-booked` (wahi "aakhri start `≤ t`", phir check ki `t` abhi bhi slot ke andar hai), `last-affordable-day` (dinon ki jagah prices par "last true") aur `first-tall-enough-pole` (ek "first true", aur search karne wala array pehle banana padta hai).

Interview follow-ups:

- **Agar naya rate change kabhi bhi joda ja sake, hamesha aakhri ke baad?** Use arrays ke ant me jodo; wo sorted rehte hain, aur wahi search chalti hai.
- **Agar changes kisi bhi din ke liye jode ja sakein, beete dinon ke bhi?** Sorted array me insert karna dheema hai. Card ko din se keyed balanced tree me rakho, jaise `std::map<int, int>`, aur `upper_bound(t)` use karke 1 peechhe jao, ya Java ka `TreeMap.floorEntry(t)`, jo theek "aakhri key `≤ t`" hai.
- **Agar sawaal ho din `a` se `b` tak roz `v` litre ka kul paisa?** Har change ke liye uske poore stretch ka paisa pehle se nikaalo, prefix sums lo, aur kinaaron ke adhoore stretches ke liye 2 searches use karo.
- **Agar cooperative har slip ke liye wo din bhi chahe jab laagu rate shuru hua tha?** Wo `d[idx]` hai, usi index se padha hua; kuch naya search nahi hota. Aur wo din jab ye khatam hota hai `d[idx + 1] - 1` hai, ya "abhi bhi chal raha" jab `idx` aakhri change ho.
- **Agar poochhe gaye din sorted hon?** Card aur dinon ko 2 pointers ke saath saath chalo: O(n + q), koi binary search nahi.

**Revision card:** sorted dinon wale changes `(d[i], r[i])`; din `t` par laagu rate aakhri `d[idx] ≤ t` ke liye `r[idx]` hai; `idx = -1` aur success par `lo = mid + 1` ke saath last true; `idx` -1 hi rahe to -1; har din O(log n); kabhi pehla `d ≥ t` nahi, kabhi `<` nahi, kabhi pehle rate par clamp nahi.

**Jab sawaal poochhe ki kisi pal par kya laagu tha, to us pal par ya usse pehle ka aakhri start dhoondho, aur "abhi koi start nahi" ko ek asli jawab maano.**
