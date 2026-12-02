## Samasya

**1 line par positions `a[1..n]` par `n` rooms aur positions `b[1..m]` par `m` routers hain, kisi khaas order me nahi. Har router ko same range `r` milti hai. Sabse chhota poora `r` print karo jisse har room kam se kam 1 router se `r` ke andar ho.**

```
Input:
5 2
1 5 11 20 3
14 4

Output:
6
```

Routers 4 aur 14 par hain. Room 1, 5, 11, 20 aur 3 apne sabse paas ke router se 3, 1, 3, 6 aur 1 metre door hain. 20 wala room sabse bure haal me hai: uska sabse paas wala router 6 metre door hai. To `r = 6` har room ko signal deta hai, aur `r = 5` room 20 ko bina signal chhod deta hai.

## Samasya samjho

Ye ladder ki problem hai, to statement nahi batata ki kaunsa tool lagana hai. Pehle shabdon ko formula me badalte hain.

`x` par room me signal tab hai jab **koi** router zyada se zyada `r` door ho. "Koi router kaafi paas hai" aur "**sabse paas** wala router kaafi paas hai" ek hi baat hai. To room `x` ko chahiye

```
r >= dist(x) = min over all routers j of |x - b[j]|
```

Aur **har** room ko signal chahiye, to `r` ek saath har room ke `dist(x)` se kam se kam utna hona chahiye. Aisa sabse chhota `r` hai

```
r = max over all rooms i of dist(a[i])
```

Yahi 1 line me poori problem hai: **rooms par, sabse paas ke router tak ki doori ka sabse bada maan.** Statement ka "sabse chhota r" `r` par search jaisa lagta hai, par formula likhte hi search karne ko kuch nahi bachta: hum bas use nikaalte hain.

Wo details jo output tay karti hain:

- **Rooms tay karte hain, routers nahi.** Har room se door ka router bas bekaar hai; wo `r` nahi badhata. Signal sirf rooms ko chahiye.
- **Sabse paas wala router kisi bhi taraf ho sakta hai.** 3 aur 20 par routers ke saath 10 wala room 3 wale router se seva paata hai (7 metre), 20 se nahi (10 metre).
- **Positions negative ho sakti hain ya repeat ho sakti hain.** 8 wale 2 rooms 8 wala router baant sakte hain, aur tab dono ki doori 0 hai.
- **Koi list sorted nahi hai.** Sample 1 routers ko `14 4` deta hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read rooms and routers -> for each room: distance to the nearest router -> keep the largest -> print it
```

> **Note:** "Sabse chhota `r` jisse har cheez theek ho" aksar "alag-alag zarooraton me sabse badi" ban jaata hai. Jab har cheez ki zaroorat doosron par nirbhar na ho, to jawab bas zarooraton ka maximum hai. Answer par search uthaane se pehle ye check karo.

### Input ke baare me sawaal

- Kitne rooms aur routers? **Har ek 1 se 10^5 tak.** To har room ke liye har router check karna 10^10 jodon tak hai.
- Positions kitni door ho sakti hain? **`-10^9` se `10^9` tak,** to ek gap `2 · 10^9` ho sakta hai. Ye sabse bade 32-bit `int` (2147483647) se theek neeche hai. Fit hota hai, par bas; kai log surakshit rehne ke liye phir bhi 64-bit use karte hain.
- Kya room router par ho sakta hai? **Haan,** aur tab uski doori 0 hai.
- Kya lists sorted hain? **Nahi.**

### Output ke baare me sawaal

- Kya print hota hai? **1 integer, sabse chhota `r`.**
- Kya ye 0 ho sakta hai? **Haan,** jab har room kisi router par ho (Sample 2).
- Kya ye hamesha poora number hai? **Haan.** 2 poori positions ke beech har doori poora number hai, aur `r` unme sabse bada hai.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** rooms `1 5 11 20 3`, routers `14 4` → `6`.

**Kyun ye example?** Routers order se bahar likhe hain, aur rooms dono taraf use karte hain: room 5 ko pehle wala router (4) seva deta hai, room 11 ko baad wala (14), aur room 20 aakhri router ke bhi aage hai.

**Example 2:** rooms `8 8 2`, routers `2 8` → `0`.

**Kyun ye example?** Rooms routers par hain aur 2 rooms 1 router baantte hain. Jawab 0 allowed hai, aur jo formula `r` ko 0 se shuru nahi karta wo kuch aur print kar sakta hai.

**Example 3:** rooms `-1000000000 1000000000`, router `1000000000` → `2000000000`.

**Kyun ye example?** Ye limits me sabse chauda gap hai, aur akela router bahut baayein wale room ke baad hai. Ye "is room se pehle koi router nahi" wala case check karta hai.

Example 1 par index 0 se shuru karke har room ka sabse paas wala router har router aazmaakar nikaalte hain:

- Room 1: `|1 - 14| = 13`, `|1 - 4| = 3`. Sabse paas: 3.
- Room 5: `|5 - 14| = 9`, `|5 - 4| = 1`. Sabse paas: 1.
- Room 11: `|11 - 14| = 3`, `|11 - 4| = 7`. Sabse paas: 3.
- Room 20: `|20 - 14| = 6`, `|20 - 4| = 16`. Sabse paas: 6.
- Room 3: `|3 - 14| = 11`, `|3 - 4| = 1`. Sabse paas: 1.

Sabse badi "sabse paas" doori 6 hai, room 20 se. To `r = 6`.

Observations:

- **Har room ki zaroorat alag hai.** Room 20 ko 6 chahiye, doosre rooms ko jo bhi chahiye.
- **Sabse paas ka router dhoondhna hi akela mehenga hissa hai.** Baaki sab ek chalta maximum hai.
- **Agar routers line par order me hote, to `x` ka sabse paas wala 2 routers me se 1 hota:** `x` par ya uske baad ka pehla router, ya `x` se pehle ka aakhri router. `x` se theek pehle wale se aur baayein ka koi bhi router `x` se aur door hai; `x` ke baad ke pehle router se aur daayein ka koi bhi router bhi aur door hai.

Wo aakhri observation hi chaabi hai, to ise room 11 par check karte hain. Sorted routers: `4 14`. 11 par ya uske baad ka pehla router 14 hai; theek pehle wala 4 hai. Sabse paas wala in 2 me se ek hai: 14, 3 metre par. Hume kabhi kisi aur router ko dekhne ki zaroorat nahi.

List ke siron par 2 ummeedwar ghatkar 1 reh sakte hain. Room 1 har router se pehle hai, to uske liye koi "theek pehle wala router" nahi; uska akela ummeedwar 4 hai. Room 20 har router ke baad hai, to uske liye koi "uspar ya baad wala router" nahi; uska akela ummeedwar 14 hai. Yahi 2 rooms hain jahan laaparwah code array ke bahar padhta hai, to guards likhte waqt inhe yaad rakho.

### Brute force

Seedha tarika har joda check karta hai:

```
r = 0
for each room x:
    best = infinity
    for each router y:
        best = min(best, |x - y|)
    r = max(r, best)
print r
```

Ye saaf taur par sahi hai, aur yahi hamara `brute.py` hai. Par ye `n · m` doori checks karta hai. `n = m = 10^5` par ye **10^10** checks hain. C++ me 10^9 saade kadam prati second par bhi ye lagbhag 10 second hai, jabki limit 1 second hai.

### Optimal

Routers ko ek baar sort karo. Phir har room `x` ke liye binary search se `x` par ya uske baad ka pehla router dhoondho, aur 2 ummeedwaron ko compare karo:

```
sort b
r = 0
for each room x:
    j = first index with b[j] >= x      (j = m if there is none)
    d = infinity
    if j < m: d = b[j] - x              // the router just after (or on) x
    if j > 0: d = min(d, x - b[j - 1])  // the router just before x
    r = max(r, d)
print r
```

Dono antar pehle se non-negative hain: `b[j] >= x` aur `b[j - 1] < x`. To absolute value ki zaroorat nahi.

Search S4 ka closed template hai. Hum ek answer variable `j` rakhte hain, use `m` se shuru karte hain ("`x` par ya baad koi router nahi"), aur jab tak `lo <= hi` hai, range `lo..hi` ko chhota karte hain:

```
lo = 0, hi = m - 1, j = m
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if b[mid] >= x: j = mid, hi = mid - 1   // a candidate; look for an earlier one
    else: lo = mid + 1                       // too small; look right
```

Loop khatam hone par `j` pehla index hai jahan `b[j] >= x`, ya `m` agar har router `x` se pehle hai.

Sorted routers `b = [4, 14]` ke saath Example 1 chalaate hain:

- Room 1: search `j = 0` deta hai (4, 1 par ya baad ka pehla router hai). Pehle koi router nahi. `d = 4 - 1 = 3`. `r = 3`.
- Room 5: `j = 1` (14). `d = min(14 - 5, 5 - 4) = min(9, 1) = 1`. `r = 3`.
- Room 11: `j = 1`. `d = min(14 - 11, 11 - 4) = min(3, 7) = 3`. `r = 3`.
- Room 20: 20 par ya baad koi router nahi, to `j = 2 = m`. Sirf pehle wala router: `d = 20 - 14 = 6`. `r = 6`.
- Room 3: `j = 0`. `d = 4 - 3 = 1`. `r = 6`.

Hum 6 print karte hain, haath wale jawab jaisa hi.

**Ye sahi kyun hai?** `x` par room ke liye, index `< j - 1` ka har router zyada se zyada `b[j - 1]` hai, to wo kam se kam `b[j - 1]` jitna door hai. Index `> j` ka har router kam se kam `b[j]` hai, to wo kam se kam `b[j]` jitna door hai. To sabse paas wala router `b[j - 1]` ya `b[j]` hai, jo maujood ho aur zyada paas ho. Loop in sabse paas dooriyon me sabse badi leta hai, jo `r` ka formula hai.

Ab lalchaane wale galat raaste.

Pehla hai sirf 1 taraf dekhna. Search hume `b[j]` deta hai, room par ya uske baad ka pehla router, aur lagta hai kaam ho gaya: "yahi room ke bagal wala router hai". **Par ye galat jawab deta hai!** Example 1 par room 5 ko 1 metre wale router 4 ki jagah 9 metre wala router 14 milega. Room 1 theek rahega, par room 20 ke liye koi `b[j]` hai hi nahi. Wo case jod bhi do, to router ke theek baad wala room agle router se naapa jaata hai, jo bahut door ho sakta hai. Seekh: "pehla uspar ya baad" "sabse paas" ka aadha hai; baaki aadha theek pehle wala hai.

Doosra hai sort bhool jaana. Search sirf sorted list par chalta hai; `14 4` par wo 14 ko "1 par ya baad ka pehla router" maan leta hai, kyunki check `b[mid] >= x` maanta hai ki kisi "haan" ke daayein sab kuch bhi "haan" hai. Unsorted list par ye maanyata jhooth hai, aur search aisa router lautata hai jo na sabse paas hai na order me pehla. Seekh: binary search ko apni list har baar order me chahiye. Pehle sort karo, aur sahi list sort karo (jisme search karte ho).

Teesra hai bhoomikaayein badal dena: har **router** ke liye sabse paas ka **room** dhoondho, aur sabse bada lo. Ye wahi code hai bas lists badli hui, to symmetric lagta hai. Hai nahi. Har room se door ka router ye number bahut bada kar deta hai, par aisa router rooms ke liye kuch nahi badalta. Rooms 0 aur 1 par aur routers 0, 1 aur `10^9` par wale test me sahi jawab 0 hai, aur badla hua version `999999999` print karta hai. Phir se padho kise kya chahiye: signal rooms ko chahiye, to loop rooms par chalta hai.

> **Note:** Sorted list ke siron par search `j = 0` (pehle kuch nahi) ya `j = m` (baad kuch nahi) lauta sakta hai. Har access `b[j]` aur `b[j - 1]` ko `j < m` aur `j > 0` se bachaana chahiye. Submit karne se pehle sab routers se pehle 1 room aur sab routers ke baad 1 room test karo.

**C++: sort karo, phir har room ke liye 1 closed search.**

```cpp
sort(b.begin(), b.end());
long long r = 0;
for (int i = 0; i < n; i++) {
    long long x = a[i];
    int lo = 0, hi = m - 1, j = m;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (b[mid] >= x) { j = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    long long d = LLONG_MAX;
    if (j < m) d = b[j] - x;
    if (j > 0) d = min(d, x - b[j - 1]);
    r = max(r, d);
}
cout << r << "\n";
```

`mid = lo + (hi - lo) / 2` kabhi overflow nahi hota, badi range par bhi; yahan range zyada se zyada 10^5 hai, par hum aadat ki training kar rahe hain.

**Java: wahi, routers ko objects ki tarah sort karke.**

```java
List<Long> list = new ArrayList<>(m);
for (int j = 0; j < m; j++) list.add(in.nextLong());
Collections.sort(list);
long[] b = new long[m];
for (int j = 0; j < m; j++) b[j] = list.get(j);
long r = 0;
for (int i = 0; i < n; i++) {
    long x = a[i];
    int lo = 0, hi = m - 1, j = m;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (b[mid] >= x) { j = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    long d = Long.MAX_VALUE;
    if (j < m) d = b[j] - x;
    if (j > 0) d = Math.min(d, x - b[j - 1]);
    r = Math.max(r, d);
}
System.out.println(r);
```

Hum `List<Long>` sort karte hain (merge sort) aur use `long[]` me copy karte hain, kyunki primitive array par `Arrays.sort` ek quicksort hai jise banaaye gaye tests `n^2` tak dheema kar sakte hain. Copy ke baad sab comparisons primitive `long` values par hote hain, `Long` objects par `==` se kabhi nahi.

## Code likho

Agar "2 ummeedwar" wala idea saaf hai, to code chhota hai. Pehle sanity checks:

- Kya **routers** sorted hain (jis list me search karte ho)?
- Kya search `j = m` se shuru hota hai, taaki "`x` par ya baad koi router nahi" possible ho?
- Kya `b[j]` aur `b[j - 1]` sirf tab use hote hain jab `j < m` aur `j > 0`?
- Kya `r` 0 se shuru hota hai aur sabse paas dooriyon ka **maximum** leta hai?
- Kya hum **rooms** par loop karte hain, routers par nahi?

[[code-tabs]]

Sab 5 programs routers sort karte hain aur har room ke liye wahi closed search chalaate hain. Python beech ke index ke liye `//` aur "abhi koi router nahi" ke liye bada number `2 * 10**9 + 1` use karta hai. JavaScript `(x, y) => x - y` se sort karta hai (default sort text compare karta hai) aur beech ke liye `Math.floor` leta hai. C `qsort` aur aise comparator se sort karta hai jo overflow kar sakne wale ghataav ki jagah -1, 0 ya 1 lautata hai.

## Jaancho aur seekho

Sample 1 par code chalaate hain aur range ko badhte dekhte hain.

[[visual:router-reach-dry-run]]

1, 5 aur 11 wale rooms ko 3, 1 aur 3 metre chahiye, to unke baad `r` 3 hai. 20 wale room ko 6 chahiye, kyunki wo aakhri router ke aage hai, aur `r` 6 par kood jaata hai. 3 wale room ko sirf 1 chahiye, to jawab 6 hi rehta hai.

**Time complexity:** routers sort karne ke liye O(m log m), aur searches ke liye O(n log m), to kul O((n + m) log m). `n = m = 10^5` par ye lagbhag 3.4 · 10^6 kadam hai, brute force ke 10^10 ke muqaable.

**Space complexity:** 2 lists ke liye O(n + m).

Dilchasp observations:

- **"Sabke liye chalne wala sabse chhota `r`" "sabse badi akeli zaroorat" ban gaya.** `r` par koi search nahi chahiye tha.
- **Sorted list me `x` ki sabse paas wali value `x` ke insertion point ki padosi hai.** Isse `m` routers ka scan 1 search aur 2 comparisons ban jaata hai.
- **List ke sire wahi jagah hain jahan bugs rehte hain.** `j = 0` aur `j = m` me se har ek 1 ummeedwar hata deta hai.
- **Sirf rooms ginte hain.** Jis router ki kisi ko zaroorat nahi, wo jawab kabhi nahi badalta.

Humne kaise test kiya:

- Brute force ne, har room ke liye har router aazmaakar, har chhota test check kiya.
- Jin tests me sab routers baayein sire par hain, unme har room ka sabse paas wala router pehle wala hai; ye "sirf `b[j]`" pakadte hain.
- Jin tests me routers ulte order me likhe hain, wo unsorted list par search pakadte hain.
- Har room se door router wala ek test badli bhoomikaayein pakadta hai.
- Sab routers se pehle, sab routers ke baad, routers par, aur 2 routers ke theek beech wale rooms ke tests.
- `n` ya `m` 1 ke barabar wale tests, aur `10^5` rooms aur routers tak ke bade tests.

Aam galtiyan:

- Sirf room par ya uske baad ka pehla router dekhna.
- Unsorted list me search karna.
- `j = m` par `b[j]` ya `j = 0` par `b[j - 1]` padhna: range ke bahar access, stage ke "off-by-one in a window" ka binary search wala rishtedaar.
- Rooms ki jagah routers par loop karna.
- Aadat se `mid = (lo + hi) / 2` likhna; yahan surakshit hai, par 2 · 10^9 ke paas ki range par overflow hota hai. S4 ka template `lo + (hi - lo) / 2` hamesha surakshit hai.
- Java me anti-quicksort tests wale judge par primitive array ko `Arrays.sort` se sort karna (stage ki "10 common mistakes" me se ek).

Yahan ka search S4 ke chapter **Binary search boundaries** ka "pehla index jahan `b[j] >= x`" wala boundary search hai, sort ke saath. S4 me kareebi rishtedaar `nearest-bus-stop` hai, jo har query ki 1 sabse paas value deta hai, aur `stall-spacing-for-cows`, jo "sabse bada sabse chhota gap" ko answer par search me badalta hai.

Interview follow-ups:

- **Agar rooms bhi sorted hon?** Tab 2 pointers dono lists par saath chalte hain, O(n + m) me, bina kisi search ke.
- **Agar har router ki apni range ho, aur tumhe sabse kam routers chaalu karne hon?** Ye interval covering problem hai: position se sort karo aur greedy chuno.
- **Agar corridor 2-dimensional ho (floor plan) aur doori seedhi line wali ho?** "Insertion point ka padosi" wali trick ab nahi chalti; tumhe k-d tree jaisa structure chahiye, ya geometric check ke saath `r` par search.
- **Agar jawab dete waqt routers jude aur hatein?** Routers ko balanced ordered set (`std::set` / `TreeSet`) me rakho, aur uska `lower_bound` / `ceiling` aur usse pehle wala element use karo.

**Revision card:** `r = max over rooms of (nearest router distance)`; routers sort karo; `x` ke liye pehle `b[j] >= x` ka closed search; sabse paas `b[j]` ya `b[j - 1]` hai; `j = 0` aur `j = m` ko bachao; O((n + m) log m).

**Jab "sabke liye chalne wali sabse chhoti value" har cheez ki apni zaroorat me bant jaaye, to sabse badi zaroorat lo; aur sorted list me sabse paas wali value hamesha insertion point ke theek bagal me baithti hai.**
