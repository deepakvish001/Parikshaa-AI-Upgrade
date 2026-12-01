## Samasya

**`n` stalls ke marks `x[1..n]` diye hain (kisi bhi order me, repeat ho sakte hain) aur `c` gaayein. Har gaay ko uska apna stall do taaki 2 gaayon ke beech ki sabse chhoti doori jitni ho sake utni badi ho. Wo sabse chhoti doori print karo.**

```
Input:
6 3
10 3 25 14 1 20

Output:
11
```

Sort karne par marks `1 3 10 14 20 25` hain. 1, 14 aur 25 par gaayein 13 aur 11 metre door khadi hain, to sabse paas wali 2 gaayein 11 metre door hain. Koi placement isse behtar nahi: 12 ke liye hame 1, 13 aur 25 par gaayein chahiye, aur 13 par koi stall nahi.

## Samasya samjho

Turant code par mat koodo. Ye chapter ka pehla problem hai jahan jawab ek **sabse badi sabse chhoti** value hai, aur ye shabd aasani se gadbad ho jaate hain. To chalo statement ko tod kar dekhte hain.

- Hum `n` me se `c` stalls **chunte** hain, har stall me 1 gaay.
- Ek choice ke liye har jodi gaayon aur unki doori dekho. Un dooriyon me **sabse chhoti** batati hai ki choice kitni "safe" hai: sabse paas wali jodi hi laat maarti hai.
- Saari choices me hame wo chahiye jiski sabse chhoti doori **sabse badi** ho. Hum wo number print karte hain, choice nahi.

Ek choice ki sabse paas wali jodi kahan baithti hai? Chune hue marks ko sorted order me rakho. Sabse paas ki 2 gaayein hamesha **us order me padosi** hoti hain: jo gaay aur door hai wo kisi padosi ke peeche hai, to uski doori kam se kam padosi jitni hai. To ek choice ki sabse chhoti doori bas padosi chune hue marks ke beech ka sabse chhota gap hai. Isse poora problem ek line ki tasveer ban jaata hai: line par `c` points chuno aur padosi chune hue points ke beech ke sabse chhote gap ko jitna ho sake utna lamba banao.

Hal ka dhaancha, hal jaane se pehle:

```
read n, c and the marks -> sort the marks -> find the best smallest gap -> print 1 number
```

> **Note:** Interview me hal karne se pehle problem apne shabdon me dohraao: "Main points me se c chunta hoon; score padosi chune hue points ke beech ka sabse chhota gap hai; mujhe sabse ooncha score chahiye." Interviewer ya to haan kahega ya sudhaarega, aur dono se time bachta hai.

### Input ke sawaal

- Kitne stalls? **2 se 5 · 10^4 tak.**
- Kitni gaayein? **2 se `n` tak.** Kabhi akeli gaay nahi hoti, to hamesha kam se kam 1 gap hai. Aur stalls se zyada gaayein kabhi nahi.
- Kya marks sorted hain? **Nahi.** Wo kisi bhi order me aate hain, to hum khud sort karte hain.
- Kya 2 stalls ek mark share kar sakte hain? **Haan.** Stalls naali ke aar-paar aamne-saamne hain. Unki doori 0 hai.
- Mark kitna bada? **0 se 10^9 tak.** 2 marks ka fark zyada se zyada 10^9 hai, jo `int` me aata hai, par hum marks aur dooriyan phir bhi `long long` / `long` me rakhte hain, taaki limits badhne par kuch na toote.

### Output ke sawaal

- Theek kya print hota hai? **1 integer, sabse achhi sabse chhoti doori.** Stalls nahi.
- Kya ye 0 ho sakta hai? **Haan.** 3 gaayon aur sirf 2 alag marks ke saath 2 gaayon ko ek mark share karna padta hai, aur har choice ki sabse chhoti doori 0 hai.
- Kya hamesha jawab hai? **Haan.** `c ≤ n`, to gaayein hamesha kahin na kahin fit hoti hain.
- Ye kitna bada ho sakta hai? **Zyada se zyada 10^9,** jab 2 gaayein marks 0 aur 10^9 par jaati hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se hal karte hain.

**Example 1:** Sample 1, marks `10 3 25 14 1 20`, `c = 3` → `11`.

**Kyun ye example?** Ye unsorted hai, sabse achhi choice dono sire use karti hai par unke bagal ke stalls nahi, aur jawab 11 sorted list ka koi single padosi gap nahi hai (padosi gaps 2, 7, 4, 6, 5 hain). Ye dikhata hai ki jawab chune hue stalls ke beech ka gap hai, jo stalls ko phaand sakta hai.

**Example 2:** Sample 2, marks `7 7 7 2`, `c = 3` → `0`.

**Kyun ye example?** Dohraaye marks. 3 gaayon ke liye sirf 2 alag jagah hain, to jawab 0 hai. Hamare search ko `d = 0` allow karna chahiye, aur hamare check ko ek hi mark ke 2 stalls ko 2 stalls ginna chahiye.

**Example 3:** marks `1000 750 0 500 250`, `c = 3` → `500`.

**Kyun ye example?** Stalls barabar doori par hain, aur sabse achhi choice, 0, 500 aur 1000, poore shed ko `c - 1 = 2` barabar gaps me baant deti hai. Jawab theek `(largest - smallest) / (c - 1)` hai. Usse chhoti koi bhi upper bound jawab kho deti hai.

**Example 4:** marks `102 1 101 3 100 2`, `c = 4` → `2`.

**Kyun ye example?** 2 tight groups, ek doosre se bahut door. 2 gaayon ke saath jawab 101 hota, par 4 gaayein 2 gaayon ko ek hi group me dhakelti hain, aur group ke andar sabse achha 2 hai (marks 1 aur 3, ya 100 aur 102). Bada khaali beech sirf ek baar madad karta hai.

Chalo baayein se shuru karte hain aur Example 1 haath se karte hain. Pehle sort: `1 3 10 14 20 25`. Ab koi insaan 3 gaayein kaise rakhega? Ek seedha tareeka: pehli gaay ko bilkul baayein rakho, kyunki kinaare wali gaay ke padosi sirf 1 taraf hain aur wo koi jagah barbaad nahi karti. Phir daayein chalo aur agli gaay ko jitna jaldi himmat ho utna jaldi rakho.

Par "jitna jaldi himmat ho" ek doori par tika hai jo humne abhi chuni nahi. To chalo ek doori chunkar test karte hain.

- **10 aazmao.** Gaay 1 1 par. 1 se kam se kam 10 aage wala agla stall 11 ya usse aage hai: 14. Gaay 2 14 par. 14 se kam se kam 10 aage wala agla 24 ya usse aage: 25. Gaay 3 25 par. Saari 3 fit, to 10 **mumkin** hai.
- **12 aazmao.** Gaay 1 1 par. Kam se kam 13: 14. Gaay 2 14 par. Kam se kam 26: koi nahi. Sirf 2 gaayein fit hoti hain, to 12 is tareeke se **mumkin nahi**.
- **11 aazmao.** Gaay 1 1 par, gaay 2 14 par (13 ≥ 11), gaay 3 25 par (11 ≥ 11). Mumkin.

To jawab 11 hai, agar hum maan lein ki "is tareeke se mumkin nahi" ka matlab "bilkul mumkin nahi" hai. Ye hum neeche prove karenge.

Observations:

- **Sabse paas wali jodi padosiyon ki jodi hai** sorted order me, to sorting pehle aati hai.
- **1 doori check karna aasan hai.** "Kya gaayein kam se kam `d` door khadi ho sakti hain?" ka haan/na jawab baayein se daayein chal kar jaldi milta hai.
- **Sabse achhi doori seedhe dhoondhna mushkil hai.** `C(n, c)` choices hain, ek bahut bada number.
- **Haan/na jawab ek line me lagte hain.** Agar gaayein 11 door khadi ho sakti hain, to 10 door bhi zaroor: wahi placement chalta hai. To jawab aise dikhte hain: `yes yes ... yes no no ... no`.

Wo aakhri point poora chapter hai. **Sawaal "sabse bada `d` kya hai?" ban jaata hai sawaal "kya `d` mumkin hai?", jo binary search lagbhag 30 baar poochhta hai.**

**Pehle ek galat raasta.** Ek lalchaane wala shortcut: "gaayon ko barabar phailao. Poore shed par barabar gaps ka nishana lo aur har ideal jagah ke sabse paas wala stall lo." Example 1 me shed 24 lamba hai, 3 gaayon ki ideal jagah 1, 13 aur 25 hain, aur sabse paas ke stalls 1, 14 aur 25: gaps 13 aur 11, jawab 11. Yahan sahi! Ab marks `0 6 7 9 12` aur 4 gaayein lo. Span 12 hai, to ideal jagah 0, 4, 8 aur 12 hain. Sabse paas ke stalls 0, phir 6 (4 ke sabse paas), phir 7 ya 9 (dono 8 se 1 door; maan lo hum baayein wala lete hain, 7), phir 12. Gaayein 0, 6, 7, 12 par khadi hain, aur sabse chhota gap 1 hai. **Lekin ye galat jawab hai!** 0, 6, 9 aur 12 par gaayon ke gaps 6, 3 aur 3 hain, to jawab 3 hai. Sabse paas ke stall par round karna har gaay ko akele dekhta hai, jabki achha placement is baare me hai ki gaps jagah kaise baant-te hain. Tie ko doosri taraf todne se bhi sirf yahi ek input bachta hai; is tareeke ke peeche koi proof nahi. **Seekh: jab jawab "kisi cheez ki sabse achhi value" ho, to rounding wala andaaza tareeka nahi hai. Use ek haan/na sawaal banao jise tum theek theek check kar sako.**

### Brute force

Sabse seedha sahi tareeka observations ke peeche chalta hai, bina binary search ke: har doori ko chhote se bade tak aazmao aur pehli na chalne wali par ruko.

```
sort x
d = 0
while check(d + 1): d = d + 1
print d
```

`check(d)` baayein se daayein wala walk hai: ye ginta hai ki kam se kam `d` ke gaps ke saath kitni gaayein fit hoti hain. Har check O(n) hai.

Ye kitna slow hai? Jawab 10^9 ke kareeb ho sakta hai, jaise marks 0 aur 10^9 par 2 gaayein. Tab loop 10^9 baar chalta hai, aur har baar `5 · 10^4` tak stalls chalta hai: lagbhag `5 · 10^13` steps. Ek smart early exit bhi ise nahi bacha sakta; akele 10^9 loop ke chakkar hi ek second se zyada hain. Hamare tests par ye version har bade test par time se bahar ho jaata hai jahan jawab bada hai.

Ek alag brute force, jo greedy par bilkul bharosa nahi karta, `c` stalls ka har set aazmata hai: `C(n, c)` sets. `n = 30` aur `c = 10` ke liye ye pehle hi 30 million sets hain. Hamara test checker iski jagah ek chhoti table use karta hai (`k` gaayon ke saath sabse achha sabse chhota gap, aakhri gaay stall `i` me), jo O(n² · c), exact, aur 60 stalls ke liye theek hai. Ye har chhote test par greedy ko confirm karta hai.

Pehle brute force me barbaadi kahan hai? Ye har `d` ke liye ek ek karke poochhta hai "kya `d` mumkin hai?", jabki jawab sorted hain: pehle haan ki ek line, phir na ki ek line. Jahan jawabon ki sorted line palat-ti hai wo jagah dhoondhna theek binary search ka kaam hai.

### Optimal

**Kadam 1: decision sawaal.** Ek doori `d` ke liye define karo

```
can(d) = "c cows can stand in c different stalls with every 2 cows at least d apart"
```

Hame sabse **bada** `d` chahiye jiske liye `can(d)` true ho.

**Kadam 2: monotonicity, seedhe shabdon me.** Agar gaayein kam se kam `d` door khadi ho sakti hain, to wahi placement me har 2 gaayein kam se kam `d - 1` door bhi hain. To `can(d)` true ka matlab `can(d - 1)` true, aur dohraate jaao to har chhota `d` true hai. Ulta karke: agar `d` fail hota hai, to har bada `d` fail hota hai. `d = 0, 1, 2, ...` par jawab `true ... true false ... false` hain, theek 1 switch ke saath. Hamara jawab **last true** hai.

**Kadam 3: check, ek greedy ki tarah.** Marks sort karo. Gaay 1 ko pehle stall me rakho. Daayein chalo; jab bhi koi stall pichhli gaay se kam se kam `d` door ho, agli gaay wahan rakho. Gaayein gino. `can(d)` hai "count ≥ c".

Greedy sahi kyun hai? Ye sirf zyada nirasha wala ho sakta hai, to hame dikhana hai: agar `d` ke liye **koi bhi** placement chalta hai, to greedy bhi `c` gaayein fit karta hai. Ek chalne wala placement lo, uski gaayein sorted marks `p1 ≤ p2 ≤ ... ≤ pc` par, aur greedy ki gaayein `g1 ≤ g2 ≤ ...` par. Greedy bilkul pehle stall se shuru karta hai, to `g1 ≤ p1`. Maan lo `g_k ≤ p_k`. Stall `p_{k+1}` `p_k` se kam se kam `d` aage hai, to wo `g_k` se bhi kam se kam `d` aage hai. To jab greedy apna agla stall dhoondhta hai, `p_{k+1}` ek candidate hai, aur greedy **pehla** candidate leta hai: `g_{k+1} ≤ p_{k+1}`. Is kadam-dar-kadam argument se greedy ki gaay `k` chalne wale placement ki gaay `k` ke kabhi daayein nahi hoti, to greedy kam se kam `c` gaayein rakhta hai. Jaldi hona kabhi nuksaan nahi karta, kyunki ye daayein zyada jagah chhodta hai.

Dohraaye marks ko koi special case nahi chahiye. Ek mark ke 2 stalls sorted list me 2 entries hain. `d = 0` ke liye gap `0 ≥ 0` sach hai, to greedy dono me gaay rakhta hai, aur `can(0)` hamesha true hai. `d ≥ 1` ke liye mark ka doosra stall skip hota hai, jo sahi hai.

**Kadam 4: lo aur hi.**

- `lo = 0`. `can(0)` hamesha true hai, kyunki jab doori 0 ho sakti hai to koi bhi `c` alag stalls chalte hain. To jawab kam se kam 0 hai, aur search ke paas lautaane ko hamesha jawab hai.
- Sort ke baad `hi = (x[n-1] - x[0]) / (c - 1)`, integer division ke saath. Kyun? `c` gaayon ke padosiyon ke beech `c - 1` gaps hain, aur ye gaps jud kar zyada se zyada poora span `x[n-1] - x[0]` banate hain. Agar har gap `span / (c - 1)` se zyada hota, to unka total span se zyada hota. To sabse chhota gap zyada se zyada `span / (c - 1)` hai, aur kyunki wo poora number hai, zyada se zyada integer division. Example 3 par ye `1000 / 2 = 500` hai, khud jawab: hi sirf safe nahi, tight bhi hai.

Ek dheela `hi`, jaise `10^9`, bhi chalta; wo bas ek ya 2 check jodta hai. Ek **zyada tight** galat `hi`, jaise `span / c`, nahi chalta: Example 3 par wo `333` hai, aur jawab 500 kabhi aazmaya hi nahi jaata.

**Kadam 5: template.** Module ka ek hi binary-search template, "last true" roop:

```
lo = 0, hi = span / (c - 1), ans = 0
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if count(mid) >= c: ans = mid; lo = mid + 1
    else:               hi = mid - 1
print ans
```

Chalo Example 1 chalate hain. Sorted marks `1 3 10 14 20 25` hain, span 24, `hi = 24 / 2 = 12`.

| lo | hi | mid | greedy gaayein | count ≥ 3? | phir |
|---|---|---|---|---|---|
| 0 | 12 | 6 | 1, 10, 20 | haan (3) | ans = 6, lo = 7 |
| 7 | 12 | 9 | 1, 10, 20 | haan (3) | ans = 9, lo = 10 |
| 10 | 12 | 11 | 1, 14, 25 | haan (3) | ans = 11, lo = 12 |
| 12 | 12 | 12 | 1, 14 | nahi (2) | hi = 11 |

Ab `lo = 12 > hi = 11` aur loop `ans = 11` ke saath rukta hai. 12 ki jagah 4 checks.

`d = 6` ki greedy gaayein dekho: 1, phir kam se kam 7 wala pehla stall, jo 10 hai, phir kam se kam 16 wala pehla, jo 20 hai. Ye 3 gaayon par ruk jaata hai aur 25 ko kabhi dekhta hi nahi. **Jaise hi `c` gaayein fit hon, ruk jaana** ek chhota speed-up hai, aur ye count ko chhota bhi rakhta hai, jo is chapter ke doosre problems me maayne rakhta hai jahan count overflow ho sakta hai.

Aur Example 2, marks `2 7 7 7`, `c = 3`: span 5, `hi = 5 / 2 = 2`. `mid = 1`: greedy 2 aur 7 par gaayein rakhta hai aur baaki 7 skip karta hai: 2 gaayein, nahi, `hi = 0`. `mid = 0`: 2, 7, 7 par gaayein: haan, `ans = 0`, `lo = 1`. Loop rukta hai, jawab 0. Search ko is case ke liye kabhi `if` nahi chahiye.

> **Note:** Chapter har jagah 1 template use karta hai: closed range `lo..hi`, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, aur `ans` true branch ke andar record hota hai. "Last true" me true branch `lo` ko upar le jaati hai. Kuch kitaabein half-open roop likhti hain, `while (lo < hi)` ke saath `mid = lo + (hi - lo + 1) / 2`; ye wahi jawab deta hai, par galat rounding ke saath hamesha ke liye loop me fasna aasan hai, to hum 1 roop par tike rehte hain.

**C++.**

```cpp
int cows_that_fit(const vector<long long>& x, int c, long long d) {
    int placed = 1;
    long long last = x[0];
    for (size_t i = 1; i < x.size(); i++) {
        if (x[i] - last >= d) {
            placed++;
            last = x[i];
            if (placed == c) break;
        }
    }
    return placed;
}
// in main, after sort(x.begin(), x.end()):
long long lo = 0, hi = (x[n - 1] - x[0]) / (c - 1), ans = 0;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (cows_that_fit(x, c, mid) >= c) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
```

Loop index 1 se shuru hota hai, 0 se nahi. 0 se shuru karna pehle stall ko khud se compare karta, aur `d = 0` ke liye pehle stall ko do baar ginta.

**Java.**

```java
static int cowsThatFit(long[] x, int c, long d) {
    int placed = 1;
    long last = x[0];
    for (int i = 1; i < x.length; i++) {
        if (x[i] - last >= d) {
            placed++;
            last = x[i];
            if (placed == c) break;
        }
    }
    return placed;
}
// in main, after Arrays.sort(x):
long lo = 0, hi = (x[n - 1] - x[0]) / (c - 1), ans = 0;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (cowsThatFit(x, c, mid) >= c) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
```

`long[]` par `Arrays.sort` yahan fast hai. `placed == c` par `break` lesson wala "cap" hai: check usi pal ruk jaata hai jab jawab pata chal jaaye.

**Ye sahi kyun hai?** Check exact hai (upar wala greedy argument), check ke jawab monotone hain (jawab tak true, uske baad false), jawab `[lo, hi]` me hai (0 hamesha chalta hai, `span / (c - 1)` se upar kuch nahi chal sakta), aur template monotone range me last true value lautaata hai. Aur kuch nahi chahiye.

**Complexity ke dabbe.** Brute force O(n · answer) hai, lagbhag `5 · 10^13` tak. Kya behtar ho sakta hai? Choices par poora search aur bhi bura hai. Sorting O(n log n) hai aur hame ek baar chahiye. Size `R` ki range par binary search `log R` checks leta hai. Yahan `R ≤ 10^9 + 1`, to `log R ≈ 30`, aur har check O(n) hai. Isse O(n log n + n · log(10^9)) milta hai: lagbhag `5 · 10^4 · 16 + 5 · 10^4 · 30`, 2 million steps se kaafi kam.

## Code likho

Agar check aur upar wali table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya pehle check se pehle marks sorted hain?
- Kya check pehle stall me 1 gaay se shuru hota hai aur doosre stall se loop karta hai?
- Kya comparison `x[i] - last >= d` hai, `>=` ke saath, `>` nahi?
- Kya `last` sirf tab update hota hai jab gaay rakhi jaaye?
- Kya `lo = 0` hai, aur kya `hi = span / (c - 1)` hai (`/ c` nahi)?
- Kya true branch `ans = mid` aur phir `lo = mid + 1` set karti hai, aur false branch `hi = mid - 1`?
- Kya `mid` `lo + (hi - lo) / 2` se nikla hai?

**Types ke baare me.** In limits par har mark, gap aur `mid` 32-bit `int` me aata hai. Hum phir bhi unke liye `long long` / `long` use karte hain. Iska koi kharcha nahi, aur is chapter ke agle problems me wahi template 10^14 ya 10^18 jaisi ranges par chalta hai, jahan `int` toot-ta hai. Aadat bug se sasti hai.

**Input ke baare me.** 10 digits tak ke 5 · 10^4 marks lagbhag 550 KB hain. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai; Java `BufferedReader` wali chhoti `In` class.

**Brute force ke khilaaf test karo.** `0..20` me random marks, `n` 8 tak aur random `c` ke saath ek stress loop binary search ko exact table brute se milaata hai. Ye chhoota hua sort turant pakadta hai (zyaadatar random lists unsorted hoti hain), `>=` ki jagah `>` kuch hi koshishon me pakadta hai (koi bhi input jahan sabse achha gap theek pahuncha jaaye), aur `hi = span / c` un inputs par pakadta hai jahan sabse achhi choice span ko barabar baant-ti hai.

[[code-tabs]]

Saare 5 versions ek hi program hain: padho, sort karo, early stop ke saath greedy count, aur "last true" loop. C version `qsort` aur ek comparator se sort karta hai jo `(u > v) - (u < v)` lautaata hai, jo bade values par `u - v` ke overflow se bachata hai. JavaScript ek `Float64Array` sort karta hai, jiska `sort()` numbers compare karta hai, strings nahi; bina comparator ke ek saadharan array ka `.sort()` `"10"` ko `"9"` se pehle rakh deta.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur binary search ka har check dekhte hain.

[[visual:cow-spacing-dry-run]]

Search `d = 6`, `9` aur `11` aazmata hai, jo sab 3 gaayein fit karte hain, aur `d = 12`, jo sirf 2 fit karta hai. Jawab aakhri chalne wala `d` hai: 11.

**Time complexity:** sort ke liye O(n log n), plus har ek O(n) ke `log(range)` checks, jahan range `0..span / (c - 1)` hai jisme lagbhag 10^9 tak values hain: O(n log n + n · log(10^9)), 5 · 10^4 steps ke lagbhag 30 checks.

**Space complexity:** sorted marks ke liye O(n). Check ko sirf 2 variables chahiye.

Dilchasp observations:

- **Optimisation decision ban gaya.** "Sabse bada `d` kya hai?" mushkil hai; "kya `d` mumkin hai?" 10 line ka greedy hai. Binary search in 2 ko jodta hai.
- **Wahi placement ki wajah se monotone.** Monotonicity ka proof 1 vaakya hai: jo placement gaayon ko `d` door rakhta hai wo unhe `d - 1` door bhi rakhta hai. Binary search se pehle hamesha aisa vaakya dhoondho.
- **Greedy safe hai kyunki jaldi kabhi bura nahi.** Har gaay ko jitna baayein allowed ho utna baayein rakhna baaki ke liye sabse zyada jagah chhodta hai. Exchange argument "greedy gaay `k` kisi aur placement ki gaay `k` ke kabhi daayein nahi" standard proof hai.
- **hi gaps ginne se aata hai.** `c` gaayein `c - 1` gaps banati hain; unka jod zyada se zyada span hai. Cheezein sahi ginne se tight aur safe bound milta hai.
- **Repeats ko extra code nahi chahiye.** Sorting ek mark ke dono stalls rakhti hai, aur `>=` comparison `d = 0` ko unhe use karne deta hai.

Humne kaise test kiya:

- Exact table brute har chhota test check karta hai: random lists, unsorted lists, ghat-te order wali lists, 3 dohraaye marks, tight groups.
- Barabar doori ke stalls (chhote, aur `n = c = 5 · 10^4` ke saath) jawab ko `hi` ke barabar banate hain, jo `hi = span / c` pakadta hai.
- Jin inputs me sabse achha gap theek pahuncha jaata hai wo `>=` ki jagah `>` pakadte hain; Sample 1 unme se ek hai.
- Ghat-te order aur random order wali lists chhoota hua sort pakadti hain.
- 0 aur 10^9 par stalls ke saath 2 ya 3 gaayein jawab ko 10^9 ke kareeb banati hain, jo "har `d` aazmao" ko time se bahar kar deta hai.
- Alag marks se zyada gaayon wale dohraaye marks jawab 0 dete hain.

Aam galtiyan:

- Sort bhoolna, to walk aise stalls compare karta hai jo padosi nahi.
- `span / (c - 1)` ki jagah `hi = span / c`.
- Check me `>=` ki jagah `>`, jo 1 kam jawab deta hai.
- Check ka loop index 0 se shuru karna, jo `d = 0` ke liye pehle stall ko do baar ginta hai.
- "Maximise" problem ke liye "first true" moves (true branch me `hi = mid - 1`) use karna, jo sabse chhota chalne wala `d` lautaata hai, yaani 0.

Is chapter ke related problems: `chapter-split-for-k-readers` (ulta pattern, "minimise the maximum", wahi greedy-count check ke saath), `raise-lowest-wall` (count ki jagah budget ke saath maximise the minimum) aur `new-poles-shortest-gap` (phir se line par gaps, par ab hum gaps chhote karne ke liye points jodte hain).

Interview follow-ups:

- **Agar shed ek gol ghera ho?** Aakhri aur pehli gaay ke beech ka gap bhi ginta hai. Pehli gaay ko kuch candidate stalls par fix karo, ya list ko double karo; check ko test karne ke liye ek gap aur milta hai, aur search wahi rehta hai.
- **Agar stalls bhi print karne hon?** Final `d` ke saath greedy ek baar aur chalao aur print karo ki usne gaayein kahan rakhi.
- **Agar gaayon ki lambai alag ho?** Tab "doori" gaayon ke beech ki khaali jagah ban jaati hai; greedy `x[i] - (last + length) >= d` use karta hai, aur monotonicity wala vaakya ab bhi sach hai.
- **Agar marks real numbers hon?** Real `d` par fixed rounds (jaise 60) tak binary search karo, ya jab tak `hi - lo` bahut chhota na ho; check wahi hai.
- **Agar `n` 10^7 hota?** Sort haavi rehta hai; binary search sirf 30 linear passes jodta hai. Agar marks chhote hote to counting sort ya radix sort madad karta.

**Revision card:** sort; `can(d)` = baayein se greedy, count ≥ `c`; monotone kyunki `d` ka placement `d - 1` ke liye chalta hai; `lo = 0`, `hi = span / (c - 1)`; last true (`ans = mid; lo = mid + 1`); O(n log n + n · log(range)).

**Jab problem sabse badi sabse chhoti value maange, to arrangement dhoondhna band karo: value fix karo, use greedy se check karo, aur binary search ko aakhri chalne wali value dhoondhne do.**
