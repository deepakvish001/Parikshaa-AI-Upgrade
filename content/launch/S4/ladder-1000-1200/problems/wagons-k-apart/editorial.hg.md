## Samasya

**`t` tests hain. Har ek me `n` wagons ke loads `a[1..n]` hain, aur crane koi bhi 2 aise wagon badal sakti hai jo theek `k` jagah door khade hon, jitni baar chahe. `YES` print karo agar loads aage se non-decreasing order me aa sakte hain, warna `NO`.**

```
Input:
2
6 2
5 2 3 4 1 6
5 3
3 1 2 4 5

Output:
YES
NO
```

Pehle test me crane 2 jagah door ke wagons badal sakti hai. Wagon 1, 3 aur 5 me 5, 3 aur 1 hai, aur wagon 2, 4 aur 6 me 2, 4 aur 6. Crane line ko `1 2 3 4 5 6` bana sakti hai, to jawab `YES` hai. Doosre test me crane sabse accha `3 1 2 4 5` bana sakti hai, aur 1 ke aage khada 3 kabhi hat nahi sakta, to jawab `NO` hai.

## Samasya samjho

Ye ladder ki problem hai, to statement nahi batata ki kaunsa tool lagana hai. Tumhara pehla kaam hai use dheere padhna aur samajhna ki crane asal me kya allow karti hai.

Move bahut tang hai. Crane koi bhi 2 wagon **nahi** uthati. Wo wagon `i` aur wagon `i + k` uthati hai, aur unhe badal deti hai. Baaki kuch nahi hilta. Wo ye jitni baar chahe, kisi bhi jode par, kisi bhi order me kar sakti hai. To sawaal "kitne moves?" nahi hai, balki **"kaun si lines tak pahuncha ja sakta hai?"** hai.

Lakshya bhi dhyaan se padho. Loads aage se order me hone chahiye: `a[1] ≤ a[2] ≤ ... ≤ a[n]`. Nishaan `≤` hai, `<` nahi. 7 tonne wale 2 wagon, dono barabar, paas-paas khade ho sakte hain. Statement ka ye chhota shabd "barabar" code me maayne rakhega.

Ab wo special cases jo statement apne constraints me chhupata hai:

- **`k = 1`.** Crane koi bhi 2 padosi badal sakti hai. Padosi swaps se koi bhi line sort ho sakti hai (bubble sort theek yahi karta hai). To `k = 1` wala har test `YES` hai.
- **`k = n`.** Wagon `i + k` wagon `n + 1` ya usse aage hoga, jo maujood nahi hai. Crane kuch nahi hila sakti. Jawab `YES` tabhi hai jab line pehle se order me ho.
- **`n = 1`.** 1 wagon hamesha order me hai: `YES`.

Hal ka dhaancha, hal jaanne se pehle:

```
read t -> for each test: read n, k, a -> decide which lines are reachable -> is a sorted line among them? -> print YES/NO
```

> **Note:** Jab statement "kitne bhi moves" allow kare, to moves ko ek-ek karke sochna band karo. Poochho ki moves kya kabhi nahi badal sakte. Wo na badalne wali cheez (ek invariant) aksar jawab tay karti hai.

### Input ke baare me sawaal

- Kitne tests? **10^4 tak.** Par sab tests ke `n` ka jod zyada se zyada `2 · 10^5` hai, to kul kaam maayne rakhta hai, sirf `t` nahi.
- Ek line kitni lambi? **1 se `2 · 10^5` wagons tak.**
- Badle jaane wale wagon kitne door? **Theek `k`, `1 ≤ k ≤ n` ke saath.** `k = n` allowed hai aur matlab koi move nahi.
- Ek load kitna bada? **1 se 10^9 tak.** Ye `int` me aata hai, aur hum loads ko sirf compare karte hain, jodte nahi, to yahan overflow ka khatra nahi.
- Kya loads repeat ho sakte hain? **Haan.** Kai tests jaan-boojhkar sirf kuch alag loads use karte hain.

### Output ke baare me sawaal

- Kya print karte hain? **Har test ka 1 shabd, `YES` ya `NO`, har ek apni line par.**
- Kya kabhi jawab nahi hota? **Nahi.** Har test ka theek 1 sahi shabd hai.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** `n = 6, k = 2`, loads `5 2 3 4 1 6` → `YES`.

**Kyun ye example?** Line bahut bigdi hui hai, phir bhi jawab `YES` hai. Ye dikhata hai ki door-door ke badlav bhi bahut kuch kar sakte hain.

**Example 2:** `n = 5, k = 3`, loads `3 1 2 4 5` → `NO`.

**Kyun ye example?** Agar crane padosi badal paati to ye sorted se sirf 1 badlav door hai, par wo nahi badal sakti. Ye dikhata hai ki kuch lines atki rehti hain, chahe kitne bhi moves karo.

**Example 3:** `n = 5, k = 2`, loads `3 3 1 3 3` → `YES`.

**Kyun ye example?** Isme kai barabar loads hain. Aakhri line `1 3 3 3 3` me barabar padosi hain, aur wo allowed hai. `<` use karne wala check galti se `NO` bolega.

Example 1 par index 0 se shuru karke 1 wagon ka peecha karte hain. Code ke andar 0-based jagahein use karo: jagah `0, 1, 2, 3, 4, 5`. Load 1 jagah 4 se shuru hota hai. Crane jagah 4 ko jagah 2 (4 - 2) se badal sakti hai, ya jagah 6 se (maujood nahi). Jagah 2 se wo jagah 0 par ja sakta hai. To load 1 jagah 4, 2 aur 0 dekh sakta hai. Wo jagah 1, 3 ya 5 tak **kabhi** nahi pahunch sakta, kyunki har move jagah ko theek 2 se badalta hai, aur 4 even hai.

Yahi key observation hai. Ise kisi bhi `k` ke liye likho:

- **Ek move jagah ko `+k` ya `-k` se badalta hai.** To jagah ko `k` se bhaag dene par bacha remainder kabhi nahi badalta.
- **To jagahein `k` groups me bant jaati hain:** group `r` me jagahein `r, r + k, r + 2k, ...` hain, `r = 0, 1, ..., k - 1` ke liye. Load hamesha apne group me rehta hai.
- **Group ke andar crane group ke kisi bhi 2 padosiyon ko badal sakti hai** (jagah `i` aur `i + k`). Padosi swaps se group ka koi bhi order ban sakta hai, bilkul bubble sort ki tarah.

To crane har group ko apni marzi ke order me rakh sakti hai, aur kuch nahi kar sakti. Aakhri line ke liye group ka kaunsa order sabse accha hai? Sorted wala. Kyun, ye dekho. Maan lo koi arrangement poori line ko sorted bana deta hai. To sirf group `r` ki jagahein aage se peeche padho, wo loads bhi order me honge (sorted line ka hissa sorted hota hai). To us arrangement me har group sorted hai. Aur loads ke ek fixed set ka sirf **1** sorted order hota hai. To agar pahunchne layak koi line sorted hai, to wo theek wahi line hai jisme har group sorted hai. Hum bas wo line banate hain aur check karte hain.

Example 1 par:

- Group 0 jagah 0, 2, 4 hai, loads 5, 3, 1. Sorted: 1, 3, 5.
- Group 1 jagah 1, 3, 5 hai, loads 2, 4, 6. Sorted: 2, 4, 6.
- Wapas rakho: jagah 0 ko 1 milta hai, jagah 1 ko 2, jagah 2 ko 3, aur aise hi. Line `1 2 3 4 5 6` hai. Order me hai, to `YES`.

Example 2 par (`k = 3`):

- Group 0 jagah 0 aur 3 hai, loads 3 aur 4. Pehle se sorted.
- Group 1 jagah 1 aur 4 hai, loads 1 aur 5. Pehle se sorted.
- Group 2 akeli jagah 2 hai, load 2.
- Line `3 1 2 4 5` hi rehti hai. Jagah 0 ka 3 jagah 1 ke 1 se bada hai. To `NO`.

Yahin sample apna jaal dikhata hai. Har group order me hai, phir bhi jawab `NO` hai. Groups sort karna kaam ka ant nahi hai; groups ko aapas me fit bhi hona chahiye.

### Brute force

Sabse seedha idea hai ki crane ko sach me kaam karne do. Jab bhi koi bhaari wagon kisi halke wagon se `k` jagah aage khada ho, unhe badlo. Tab tak dohraao jab tak aisa koi joda na bache. Ye har group ke andar alag se chalta bubble sort hai, to jab ye rukta hai, har group sorted hai. Phir poori line check karo.

```
repeat:
    changed = false
    for i = 0 to n - k - 1:
        if a[i] > a[i + k]: swap a[i], a[i + k]; changed = true
until not changed
answer = YES if a[i] <= a[i + 1] for every i, else NO
```

Ye sahi hai, aur yahi hamara `brute.py` hai. Kitna dheema hai? Ek pass lagbhag `n` kadam leta hai. `m` size ke group ko sorted hone se pehle `m` passes tak lag sakte hain, aur har group me lagbhag `n / k` jagahein hain. To kaam lagbhag `n · n / k` hai. `k = 2` aur `n = 2 · 10^5` par ye `2 · 10^5 · 10^5 = 2 · 10^10` kadam hai. Ye 1 second se bahut aage hai. `k = 1` par to 4 · 10^10 bhi.

Kuch chaalaak likhne se pehle dekho ki brute force ne jawab ka dhaancha pehle hi bata diya: "har group ke andar sort karo, phir check karo". Brute force ye sorting swaps se dheere karta hai. Hum wahi sorting library sort se tez kar sakte hain.

### Optimal

Har remainder `r` ke liye, 0 se `k - 1` tak:

1. Jagah `r, r + k, r + 2k, ...` ke loads ek chhoti list me jama karo.
2. Us list ko sort karo.
3. Sorted loads ko unhi jagahon me, usi order me, wapas likho.

Phir poori line par 1 pass karo aur har padosi jode ke liye `a[i] <= a[i + 1]` check karo. Agar koi joda ise todta hai, `NO` print karo, warna `YES`.

Har jagah theek 1 group me hai, to sab groups milkar `n` loads rakhte hain. Sabko sort karna zyada se zyada `O(n log n)` hai, aur aakhri check `O(n)`.

Ab lalchaane wale galat raaste. Har ek ek asli galti hai jo learners is tarah ki problem par karte hain.

Pehla hai sirf groups ke andar check karna. Sort ke baad koi likhta hai "kya har group order me hai?" aur agar haan to `YES` print karta hai. **Par ye galat jawab deta hai!** Sort ke baad har group hamesha order me hota hai, to ye har test ke liye `YES` print karta hai. Example 2 counterexample hai: groups `3 4`, `1 5` aur `2` sab sorted hain, phir bhi line `3 1 2 4 5` nahi. Seekh: jo shart maayne rakhti hai wo **poori line** ke baare me hai, har group ke baare me akele nahi.

Doosra hai groups galat tarike se banana. "`k` ke groups" sunkar bahut log **blocks** sochte hain: jagah 0 se `k - 1`, phir `k` se `2k - 1`, aur aise hi. Wo group number `i / k` hai. Par crane wagon ko `k` jagah hilati hai, jo **remainder** `i % k` ko bachaata hai, block ko nahi. `k = 2` ke saath `3 4 1 2` par blocks `3 4` aur `1 2` hain; unhe sort karne se kuch nahi badalta, aur jawab `NO` lagta hai. Asli groups jagah 0 aur 2 (loads 3 aur 1) aur jagah 1 aur 3 (loads 4 aur 2) hain. Sort karne par `1 2 3 4` milta hai, to sahi jawab `YES` hai. Grouping par bharosa karne se pehle use ek chhote case par haath se test karo.

Teesra hai comparison. Lakshya barabar padosiyon ko allow karta hai, to aakhri check sirf `a[i] > a[i + 1]` par fail hona chahiye. "Har `i` ke liye `a[i] < a[i + 1]`" jaisa check strictly badhte loads maangta hai, aur Example 3 (`1 3 3 3 3`) par `NO` print karta hai. Jab statement kahe "barabar chalega", to tumhara operator bhi wahi kahe.

> **Note:** Agar tum 0-based loop chunte ho, to jagah `i` ka group `i % k` hai. Agar 1-based loop chunte ho, to group `(i - 1) % k` hai. Dono ko milane se wagon `k` galat group me chala jaata hai. 1 style chuno aur usi par raho.

**C++: har group ko apni jagah sort karo, phir line check karo.**

```cpp
vector<long long> group;
for (int r = 0; r < k; r++) {
    group.clear();
    for (int i = r; i < n; i += k) group.push_back(a[i]);
    sort(group.begin(), group.end());
    for (int i = r, j = 0; i < n; i += k, j++) a[i] = group[j];
}
bool ok = true;
for (int i = 0; i + 1 < n; i++) {
    if (a[i] > a[i + 1]) { ok = false; break; }
}
cout << (ok ? "YES" : "NO") << "\n";
```

Andar ke loops `k` se kood-te hain, to sab `k` groups milkar har jagah ko theek ek baar chhoote hain. Ek hi `group` vector ko clear karke dobara use karna `k` naye vectors banane se bachata hai.

**Java: wahi, `Long` ki list ke saath.**

```java
for (int r = 0; r < k; r++) {
    List<Long> group = new ArrayList<>();
    for (int i = r; i < n; i += k) group.add(a[i]);
    Collections.sort(group);
    for (int i = r, j = 0; i < n; i += k, j++) a[i] = group.get(j);
}
boolean ok = true;
for (int i = 0; i + 1 < n; i++) {
    if (a[i] > a[i + 1]) { ok = false; break; }
}
out.append(ok ? "YES\n" : "NO\n");
```

Objects ki list par `Collections.sort` ek merge sort hai, to ye har input par `O(m log m)` rehta hai. Primitive `long[]` ya `int[]` par `Arrays.sort` ek quicksort use karta hai jise special tests dheema kar sakte hain; hacks wali contest site par objects ki list lo ya pehle shuffle karo. Ye bhi dekho ki hum `a[i] > a[i + 1]` ko primitive `long[] a` par compare karte hain, `Long` objects par nahi: 2 `Long` objects ko `==` se compare karna references compare karta hai, Java ka ek mashhoor jaal.

## Code likho

Agar groups aur check saaf hain, to code chhota hai. Pehle sanity checks:

- Kya groups `i % k` use karte hain (`r` se shuru, `k` se koodna), `i / k` nahi?
- Kya sorted loads **unhi** jagahon me wapas likhe gaye jahan se aaye the?
- Kya aakhri check **poori** line dekhta hai, har padosi joda?
- Kya check sirf `>` par fail hota hai, taaki barabar padosi pass ho?
- Kya har test ka output apni line par hai, aur output jama karke end me ek baar print hota hai?
- `k = n` ke saath kya code ab bhi chalta hai? (Har group me 1 jagah, kuch nahi badalta, aur check faisla karta hai.)

[[code-tabs]]

Sab 5 programs jagah `r, r + k, r + 2k, ...` ke har group ko sort karte hain aur phir line ko ek baar check karte hain. Python version slices use karta hai: `a[r::k]` theek group `r` hai, aur sorted list ko `a[r::k]` me wapas assign karna use unhi jagahon me likh deta hai. JavaScript version `(x, y) => x - y` se sort karta hai, kyunki default `sort()` numbers ko text ki tarah compare karta hai aur 10 ko 9 se pehle rakh dega. C `qsort` ek aise comparator ke saath use karta hai jo bina ghataaye -1, 0 ya 1 lautata hai, to overflow nahi ho sakta.

## Jaancho aur seekho

Sample 1 par code chalaate hain aur groups ko sort hote dekhte hain.

[[visual:wagon-groups-dry-run]]

Pehle test me 2 groups `1 3 5` aur `2 4 6` bante hain, aur line `1 2 3 4 5 6` check pass karti hai. Doosre test me 3 groups pehle se sorted the, line `3 1 2 4 5` pehle hi jode par fail hoti hai, aur hum `NO` print karte hain.

**Time complexity:** groups sort karne se har test O(n log n); sab tests ka jod O(N log N) hai jahan `N = 2 · 10^5`, lagbhag 4 · 10^6 kadam. Brute force ko `k = 2` par lagbhag 2 · 10^10 swaps tak chahiye.

**Space complexity:** line aur 1 group list ke liye O(n).

Dilchasp observations:

- **"Kitne bhi moves" invariant dhoondhne ka ishaara hai.** Yahan invariant har load ki jagah ka remainder `i % k` hai.
- **Group ke andar azaad order, aur har group ke loads ka fixed set, matlab sirf 1 ummeedwar line.** Agar pahunchne layak koi line sorted hai, to wo wahi hai jisme har group sorted ho.
- **`k = 1` sab jodta hai, `k = n` kuch nahi jodta.** Jawab "hamesha YES" se "YES sirf agar pehle se sorted" tak jaata hai.
- **Sample ka `NO` case sabse accha test hai:** har group sorted, line phir bhi sorted nahi.

Humne kaise test kiya:

- Brute force ne, crane ke swaps sach me chalaakar, har chhota test check kiya.
- Line sort karke har group shuffle karke bane tests `YES` dene chahiye; ye blocks-of-`k` grouping pakadte hain.
- Wahi lines, alag groups ke 2 padosi badalkar, aksar `NO` deti hain; ye sirf groups ke andar dekhne wala check pakadti hain.
- Sirf 3 alag loads wale tests me kai barabar padosi hain aur ye check me `<` pakadte hain.
- `k = 1`, `k = n` aur `n = 1` wale tests, saath me 1 file me 10^4 chhote tests aur `2 · 10^5` wagons ki akeli lines.

Aam galtiyan:

- `i % k` ki jagah `i / k` se grouping.
- Poori line ki jagah sirf har group sorted hai ye check karna.
- Aakhri check me `<` use karna, jisse barabar loads fail hote hain. Ye stage ki galti "comparator with `<=`" ke hi parivaar ki hai: theek operator tay karta hai ki "order me" ka matlab kya hai.
- Java me anti-quicksort tests wale judge par primitive `int[]` ya `long[]` ko `Arrays.sort` se sort karna (stage ki "10 common mistakes" me se ek); objects ki list surakshit hai.
- JavaScript me bina comparator ke `sort()` bulaana.
- Kai tests hone par har test ki state reset karna bhoolna.

Is tarah ki soch ("swap ka niyam kahan tak pahunch sakta hai?") S4 ke chapter **Counting sort and sort thinking** me sikhaayi gayi thi, `stable-result-check` jaisi problems aur stage ki invariant problems ke saath.

Interview follow-ups:

- **Agar crane `k` ya `m` jagah door ke wagons badal sake?** Tab jagahein judi hain agar unka antar `±k` aur `±m` ka jod ho, yaani `gcd(k, m)` ka multiple (jab line kaafi lambi ho). Groups `gcd(k, m)` ke remainders ban jaate hain.
- **Agar crane ke moves ki sabse kam ginti bhi print karni ho?** Har group ke andar, bubble sort ko group padosiyon ke jitne badlav chahiye wo us group ke inversions ki ginti ke barabar hai. Merge sort se har group ke inversions gino.
- **Agar crane koi bhi 2 wagon badal sake jinke loads me zyada se zyada `d` ka antar ho?** Wo alag invariant hai, jagahon ki jagah values ke baare me; socho ki kaun se loads ek doosre ko paar kar sakte hain.
- **Agar crane shuru hone se pehle poori line ko ek baar ulta bhi kar sakte ho?** Wahi check line par aur uske ulte par chalao, aur agar koi bhi pass ho to `YES` print karo. Ulta karna jagah `i` ko jagah `n - 1 - i` par bhejta hai, to har group ab bhi 1 group par hi girta hai.

**Revision card:** `a[i]` aur `a[i + k]` ka swap `i % k` bachaata hai; har class aazaadi se order me aa sakti hai; har class ko apni jagah sort karo, phir poore array par `a[i] ≤ a[i + 1]` check karo; O(n log n).

**Jab moves hamesha dohraaye ja sakte hon, to dhoondho ki wo kya kabhi nahi badal sakte: yahan load apni remainder class kabhi nahi chhodta, to classes sort karo aur poori line par ek pass faisla kare.**
