## Samasya

**Ek array `a[1..n]`, `m` orders ki list "`a[l..r]` me `d` jodo", aur `k` bulletins "orders `x..y` lagu karo" diye hain. Har bulletin lagu hone ke baad array print karo.**

```
Input:
4 3 3
10 20 30 40
1 2 5
2 4 1
3 3 10
1 2
2 3
1 1

Output:
20 32 42 42
```

Order 1 bulletins `1 2` aur `1 1` me hai, to wo 2 baar lagu hota hai. Order 2 `1 2` aur `2 3` me hai, wo bhi 2 baar. Order 3 sirf `2 3` me hai, 1 baar. To stall 1 ko `2 · 5 = 10` zyada milte hain, stall 2 ko `10 + 2 = 12`, stall 3 ko `2 + 10 = 12`, aur stall 4 ko `2`. Rates `20 32 42 42` ban jaate hain.

## Samasya samjho

Turant code par mat koodo. Pehle kahani ke 2 levels ko suljhaate hain, kyunki mushkil wahin baithi hai.

2 kism ki ranges hain:

- **Order** **stalls** ki range hai: `l..r`, ek amount `d` ke saath.
- **Bulletin** **orders** ki range hai: `x..y`. Wo amount nahi batata. Wo kehta hai "kitaab ke ye orders lagu karo".

To ek stall par poore din ka asar hai: har us order ke liye jo stall ko dhakta hai, `d` guna un bulletins ki ginti jo us order ka naam lete hain. Bulletins sirf ye tay karte hain ki har order **kitni baar** hota hai.

Ab wo details jo output tay karti hain:

- **Dono ranges apne siron ko shaamil karti hain.** Bulletin `1 2` orders 1 **aur** 2 lagu karta hai; order `2 4` stalls 2, 3 **aur** 4 badalta hai.
- **Wahi order kai baar lagu ho sakta hai.** Agar 3 bulletins order 5 ka naam lein, to order 5 apna `d` 3 baar jodta hai.
- **Events ka order maayne nahi rakhta.** Har badlaav ek jod hai, aur jod kisi bhi order me ho sakte hain. To hum pehle gin sakte hain aur baad me jod sakte hain.
- **Jin stalls ko kuch nahi chhoota unka subah wala rate rehta hai.** Har stall print hota hai.
- **Yahan sirf 1 test case hai,** par bada: 10^5 tak stalls, orders aur bulletins.

Hal ka dhaancha, hal jaanne se pehle:

```
read everything -> count how often each order is used -> apply each order with that weight -> print the rates
```

> **Note:** Jab samasya me "ranges ki ranges" hon, to har level ko apna naam aur apna array do. Yahan: bulletins **orders** par kaam karte hain, orders **stalls** par. 2 index spaces ko mila dena (jahan `m` hona chahiye wahan `n` use karna) sabse aam chook hai.

### Input ke baare me sawaal

- Kitne stalls, orders aur bulletins? **Har ek 1 se 10^5 tak.**
- Rates aur amounts kitne bade? **Har ek 1 se 10^5 tak.**
- Kya bulletin ek akela order bol sakta hai? **Haan,** `x = y`. Aur order ek akela stall badal sakta hai, `l = r`.
- Kya order aakhri stall ko dhak sakta hai? **Haan,** `r = n`, to koi bhi "position `r + 1`" wali trick ke liye `n + 1` ki jagah honi chahiye.

### Output ke baare me sawaal

- Rate kitna bada ho sakta hai? **Lagbhag `10^5 + 10^5 · 10^5 · 10^5 = 10^15` tak:** ek stall jo saare 10^5 orders se dhaka ho, har ek `d = 10^5` ke saath, har ek saare 10^5 bulletins se lagu. `d = 10^5` wala 1 order bhi `10^5` baar use hokar `10^10` jodta hai, jo `2^31 - 1` se upar hai. To har ginti, guna aur rate 64-bit hona chahiye: C++ me `long long`, Java me `long`.
- Hum kya print karte hain? **Saare `n` rates 1 line par,** spaces se alag.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Statement kabhi nahi batata ki kaunsa auzaar use karna hai. Chalo shape dekhte hain. Order hai "`l` se `r` tak har stall me `d` jodo": **bahut saare range jod, aur hume sirf aakhri array chahiye**. Ye theek chapter "2D prefix sums and difference arrays" ke **difference array** ka kaam hai: `l` par `+d` aur `r + 1` par `-d` mark karo, aur end me 1 running sum har stall ka kul badlaav deta hai. Aur bulletin hai "`x` se `y` tak har order ke saath ye karo": **phir se range jod**, par orders par, unki use ginti me 1 jodte hue. To wahi auzaar do baar kaam karta hai, 1 level doosre ke upar.

Contest me ise kaise pakdoge? Kriyaon ke neeche line kheencho. "`l` se `r` tak har stall me `d` **jodo**" ek range jod hai. "Orders `x` se `y` **lagu karo**" operations ki ek range hai. Aur output sirf **aakhri** array maangta hai, beech me koi sawaal nahi. Range jod plus "sirf aakhri nateeja" difference array ki pehchaan hai. Doosra level mod hai: wahi pehchaan phir dikhti hai, 1 manzil upar, to wahi auzaar do baar use hota hai, aur asli faisla sirf order ka hai: pehle uses gino, kyunki jab tak pata na ho ki har order kitna jodta hai, stalls mark nahi ho sakte.

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** 4 stalls `10 20 30 40`, orders `1 2 5`, `2 4 1`, `3 3 10`, bulletins `1 2`, `2 3`, `1 1` → `20 32 42 42`.

**Kyun ye example?** Bulletins overlap karte hain (order 2 unme se 2 me hai), orders overlap karte hain (stall 2 orders 1 aur 2 me hai), aur 1 order sirf ek baar use hota hai. Ginti ke saare niyam ek chhote case me dikh jaate hain.

**Example 2:** rate 5 wala 1 stall, 1 order `1 1 3`, 1 bulletin `1 1` → `8`.

**Kyun ye example?** Sabse chhota case. Har range ki lambai 1 hai, to `x = y` aur `l = r`, aur har `+1` / `-1` jodi padosi positions par baithti hai. Off-by-one galtiyan turant dikhti hain.

**Example 3:** 2 stalls `100000 100000`, orders `1 2 100000` aur `2 2 100000`, bulletins `1 2`, `1 2`, `2 2` → `300000 600000`.

**Kyun ye example?** Wahi bulletin do baar aata hai, to order 1 2 baar use hota hai aur order 2 3 baar. Jo hal har use hue order ko sirf ek baar jodta hai wo `200000 300000` print karta hai.

Chalo Example 1 par index 0 se shuru karke haath se ginte hain. Kahani me sab kuch 1-based hai.

Pehle, har order ke uses:

- Bulletin `1 2` orders 1 aur 2 ka naam leta hai.
- Bulletin `2 3` orders 2 aur 3 ka naam leta hai.
- Bulletin `1 1` order 1 ka naam leta hai.

To order 1 2 baar use hota hai, order 2 2 baar, order 3 1 baar.

Phir stalls:

- Order 1 (`1 2 5`), 2 baar use: stalls 1 aur 2 ko `+10`.
- Order 2 (`2 4 1`), 2 baar use: stalls 2, 3, 4 ko `+2`.
- Order 3 (`3 3 10`), 1 baar use: stall 3 ko `+10`.

Stall 1: `10 + 10 = 20`. Stall 2: `20 + 10 + 2 = 32`. Stall 3: `30 + 2 + 10 = 42`. Stall 4: `40 + 2 = 42`.

Observations:

- **Sirf order ke uses ki ginti maayne rakhti hai,** ye nahi ki kis bulletin ne use kiya ya kab.
- **"Order `j` ko `c` baar lagu karo" wahi hai jo "order `j` ko amount `c · d[j]` ke saath 1 baar lagu karo".** Jod bas jud jaate hain.
- **To samasya 2 azaad kadamon me bant jaati hai:** har order ke uses gino, phir har order ko uske weighted amount ke saath ek baar lagu karo.
- **Har kadam range jodon ka dher hai,** kadam 1 me orders par aur kadam 2 me stalls par.

### Brute force

Seedha tareeka wahi karta hai jo committee karti hai.

```
for each bulletin (x, y):
    for j = x to y:
        for i = l[j] to r[j]:
            a[i] += d[j]
print a
```

Ye saaf taur par sahi hai. Kitna dheema hai? 1 bulletin `m` tak orders ka naam le sakta hai, aur 1 order `n` tak stalls dhak sakta hai. To sabse bura case `k · m · n = 10^15` jod hai. Hamara sabse bhaari test bhi, `n = 5 · 10^4`, `m = 1.5 · 10^4` aur `k = 2.5 · 10^4` aur chaudi ranges ke saath, lagbhag `2 · 10^13` maangta hai. Isme ghante lagenge. Chhote tests par ye perfect checker hai, aur yahi hamara `brute.py` hai.

### Better

Pehla sudhaar observation use karta hai: pehle uses gino. Bulletin `x..y` orders `x` se `y` ki use ginti me 1 jodta hai. Orders par difference array ke saath ye har bulletin ke 2 marks hain:

```
use[x] += 1
use[y + 1] -= 1
times[j] = use[1] + use[2] + ... + use[j]      // a running sum
```

Phir har order ko haath se, ek baar, amount `d[j] · times[j]` ke saath lagu karo:

```
for j = 1 to m:
    for i = l[j] to r[j]:
        a[i] += d[j] * times[j]
```

Ab bulletins ka kharcha sirf `O(k)` hai. Par orders ka kharcha ab bhi `m · n` tak hai, jo limits par `10^10` hai. Ye bahut dheema hai, par dekho kya bacha hai: **stalls par range jodon ka dher**. Ye wahi shape hai jo humne abhi bulletins ke liye theek kiya.

"Better" asal me kitna bura hai? Hamare sabse bhaari tests par ye lagbhag `1.5 · 10^4` orders guna `5 · 10^4` tak stalls karta hai, to kareeb 7.5 · 10^8 jod: C++ shayad ise 1 second me ghusa de, Python pakka nahi. Batayi gayi limits par, `10^5 · 10^5 = 10^10`, koi language nahi kar sakti. Jo hal sirf isliye pass ho ki test files limits se chhoti hain wo hal nahi, to hum 1 kadam aage jaate hain.

### Optimal

Doosra difference array use karo, is baar stalls par. Order `j` stalls `l[j]..r[j]` me `w = d[j] · times[j]` jodta hai, to:

```
add[l[j]] += w
add[r[j] + 1] -= w
```

Saare `m` orders ke baad, `add` par running sum har stall ki kul badhotri deta hai:

```
run = 0
for i = 1 to n:
    run += add[i]
    print a[i] + run
```

Har kadam linear hai: orders ke liye `O(k)` marks plus `O(m)` running sum, stalls ke liye `O(m)` marks plus `O(n)` running sum. Kul milakar **O(n + m + k)**.

Chalo Example 1 ko dono arrays se chalaate hain.

Kadam 1, orders par (size `m + 2 = 5`, positions 1 se 4 use):

```
bulletin 1 2: use[1] += 1, use[3] -= 1
bulletin 2 3: use[2] += 1, use[4] -= 1
bulletin 1 1: use[1] += 1, use[2] -= 1

j:          1   2   3   4
use[j]:     2   0  -1  -1
times[j]:   2   2   1   0
```

`times[1..3] = 2, 2, 1`. Position 4 aakhri order se aage hai; wo sirf us bulletin ka `-1` rakhti hai jo order 3 par khatam hota hai, aur kabhi order ki tarah nahi padhi jaati.

Kadam 2, stalls par (size `n + 2 = 6`, positions 1 se 5 use):

```
order 1 (1 2 5), w = 5 * 2 = 10:  add[1] += 10, add[3] -= 10
order 2 (2 4 1), w = 1 * 2 = 2:   add[2] += 2,  add[5] -= 2
order 3 (3 3 10), w = 10 * 1 = 10: add[3] += 10, add[4] -= 10

i:          1    2    3    4    5
add[i]:    10    2    0  -10   -2
run:       10   12   12    2    0
rate:      20   32   42   42
```

Rates `20 32 42 42` haath wali ginti se milte hain. `add[3]` dekho: use stall 2 par khatam hone wale order 1 se `-10` milta hai aur stall 3 par shuru hone wale order 3 se `+10`, to wo 0 hai. Alag orders ke marks 1 dabbe me bas jud jaate hain.

Example 3 accha doosra check hai, kyunki wo ek bulletin dohraata hai. Bulletins `1 2`, `1 2` aur `2 2` `use[1] = 2`, `use[2] = 1`, `use[3] = -3` dete hain, to `times` order 1 ke liye 2 aur order 2 ke liye 3 hai. Order 1 (`1 2 100000`) `add[1] += 200000` aur `add[3] -= 200000` mark karta hai; order 2 (`2 2 100000`) `add[2] += 300000` aur `add[3] -= 300000` mark karta hai. Sweep 200000 aur 500000 ki badhotri deta hai, to rates 300000 aur 600000 hain. Har mark likhne me chhota hai, par yahan `d · times` pehle se 3 · 10^5 hai, aur limits par 10^10.

**Ye sahi kyun hai?** Running sum ke baad, `times[j]` un bulletins ki ginti ke barabar hai jinke liye `x ≤ j ≤ y`: aisa har bulletin `x ≤ j` par 1 jodta hai aur uska `-1` `y + 1 > j` par baitha hai, to wo theek ek baar ginta hai, aur jin bulletins ka `y < j` hai unke dono marks `j` par ya pehle hain aur kat jaate hain. Theek itni baar order `j` lagu hota hai. Order `j` ko itni baar lagu karna `l[j]..r[j]` ke har stall me `d[j] · times[j]` jodta hai. Stalls par wahi tark dikhata hai ki stall `i` par `run` un saare orders ke `d[j] · times[j]` ka jod hai jo `i` ko dhakte hain, jo stall ki kul badhotri hai.

Ab lalchaane wale galat mod.

Pehla difference array ki classic chook hai: `-1` ko `y + 1` ki jagah `y` par rakhna. Ye natural lagta hai, "bulletin `y` par khatam hota hai". Example 1 par bulletin `1 2` tab `use[1] += 1, use[2] -= 1` mark karega, to uske liye order 2 nahi ginta; bulletin `2 3` order 3 kho deta hai, aur bulletin `1 1` kuch bhi nahi ginta. Program `15 26 31 41` print karta hai. **Par ye galat jawab deta hai!** `j` par running sum me ab bhi wo range shaamil honi chahiye jo `j` par khatam hoti hai, to uska kaatne wala mark 1 kadam baad jaata hai. Seekh: difference array me `-` mark aakhri dhaki position ke theek **baad**, `r + 1` par jaata hai, kabhi `r` par nahi.

Doosra hai "use" ko haan ya na maanna: dhoondho kaunse orders ka naam kam se kam 1 bulletin leta hai, aur aise har order ka `d` ek baar jodo. Example 3 par ye `200000 300000` deta hai, kyunki ye bhool jaata hai ki order 1 ka naam 2 baar aur order 2 ka 3 baar liya gaya. Kahani kehti hai ki har baar naam lene par order phir se lagu hota hai. Har order ko uski ginti se weight do.

Teesra `int` hai. `use` ke marks chhote hain, par `d[j] · times[j]` `10^5 · 10^5 = 10^10` ho sakta hai. C++ me `int * int` `long long` me store hone se pehle hi overflow ho jaata hai, to dono `int` hon to `long long w = d[j] * times[j];` bhi galat hai. Pehle factors ko 64-bit banao. Ye is stage ka `(long) a * b` placement jaal hai.

Chautha array sizes ke baare me hai. `y = m` wale bulletin ka `-1` `use[m + 1]` me jaata hai, aur `r = n` wale order ka `-w` `add[n + 1]` me. Size `m + 1` aur `n + 1` ke arrays (indices `m` aur `n` tak) 1 dabba chhote hain. Unhe `m + 2` aur `n + 2` size do.

**C++: 2 difference arrays, sab kuch `long long` me.**

```cpp
vector<long long> use(m + 2, 0);
for (int b = 0; b < k; b++) {
    int x, y;
    cin >> x >> y;
    use[x] += 1;
    use[y + 1] -= 1;
}
vector<long long> add(n + 2, 0);
long long times = 0;
for (int j = 1; j <= m; j++) {
    times += use[j];
    add[ol[j]] += od[j] * times;
    add[orr[j] + 1] -= od[j] * times;
}
long long run = 0;
for (int i = 1; i <= n; i++) {
    run += add[i];
    cout << a[i] + run << (i == n ? '\n' : ' ');
}
```

`od` ek `vector<long long>` hai aur `times` `long long`, to guna 64 bits me hota hai. `times` `use` ka running sum hai, usi loop me nikla jo use padhta hai, to alag `times` array ki zaroorat nahi. `j` aur `i` ke 2 loops har ek 1 pass hain.

Tum pehle apne loop se poora `times` array bhi bana sakte ho, aur phir orders par dobara loop chala sakte ho. Wo bhi wahi O(m) hai aur debug karte waqt print karna aasaan hai. `times` ko chalte chalte nikaalna 1 array bachata hai, par ye sirf isliye chalta hai ki order `j` theek tab sambhala jaata hai jab sweep `j` par pahunchta hai. Agar kabhi orders ko kisi aur order me process karo, to pehle array banao.

**Java: wahi `long` ke saath.**

```java
long[] use = new long[m + 2];
for (int b = 0; b < k; b++) {
    int x = in.nextInt(), y = in.nextInt();
    use[x] += 1;
    use[y + 1] -= 1;
}
long[] add = new long[n + 2];
long times = 0;
for (int j = 1; j <= m; j++) {
    times += use[j];
    add[ol[j]] += od[j] * times;
    add[orr[j] + 1] -= od[j] * times;
}
StringBuilder out = new StringBuilder();
long run = 0;
for (int i = 1; i <= n; i++) {
    run += add[i];
    out.append(a[i] + run).append(i == n ? '\n' : ' ');
}
System.out.print(out);
```

`od` ek `long[]` hai, to `od[j] * times` 64-bit hai. 10^5 tak numbers print karna 1 `StringBuilder` se hota hai, aur 4 · 10^5 tak numbers padhna `In` reader se.

## Code likho

Agar 2 levels saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya bulletins wala array **orders** par hai (size `m + 2`) aur doosra array **stalls** par (size `n + 2`)?
- Kya har `-` mark `end + 1` par hai: `use[y + 1]` aur `add[r + 1]`?
- Kya har order ko uski use ginti se weight mila hai, `d[j] · times[j]`?
- Kya `times` `j` tak `use` ka running sum hai, order `j` ke liye use hone se pehle nikla hua?
- Kya guna aur saare sums 64-bit hain, guna se pehle factors 64-bit kiye hue?
- Kya tum har stall print karte ho, subah ke rate me running badhotri jodkar?

[[code-tabs]]

Saare 5 programs orders ko 3 arrays me padhte hain, bulletins ko orders wale difference array me mark karte hain, use ek baar sweep karte hue har weighted order ko stalls wale difference array me mark karte hain, aur print karne ke liye use ek baar sweep karte hain. C++, Java aur C har jagah 64-bit integers use karte hain. JavaScript numbers 2^53, lagbhag 9 · 10^15, tak exact hain, aur yahan sabse bada rate lagbhag 10^15 hai, to saade numbers safe hain, par bas kinaare par: badi limits wale version ko `BigInt` chahiye hota.

Python me yahi plan tabhi kaafi tez hai jab input 1 jhatke me padha jaaye (`sys.stdin.buffer.read().split()`) aur output 1 string me joda jaaye. 4 · 10^5 numbers ko `input()` se line by line padhna, ya har rate ko apne `print` se print karna, khud 2 sweeps se zyada mehenga padta hai. Python reference sabse bhaari test ko apni 3 second limit ke aadhe se kaafi kam me khatam karta hai.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur marks ke 2 levels dekhte hain.

[[visual:bulletins-dry-run]]

3 bulletins apne `+1` aur `-1` marks `use` me daalte hain. `use` ko sweep karne par use ginti 2, 2, 1 milti hai, aur har order apne weighted marks `add` me daalta hai. `add` ko sweep karne par badhotri 10, 12, 12, 2 milti hai, aur rates `20 32 42 42`.

**Time complexity:** O(n + m + k): har bulletin ke 2 marks, orders par 1 sweep har ek ke 2 marks ke saath, aur stalls par 1 sweep. Limits ke liye ye lagbhag 5 · 10^5 kadam hai. Brute force O(k · m · n) hai, 10^15 tak, aur "better" idea O(k + m · n), 10^10 tak.

**Space complexity:** orders, 2 difference arrays aur rates ke liye O(n + m).

Humne sabse bhaari tests **chaudi** ranges ke saath kyun banaaye? Brute force tabhi takleef me hai jab har bulletin kai orders ka naam le aur har order kai stalls dhake. Chhoti random ranges ke saath 3 loops bahut kam kaam karte hain, to dheema hal nikal sakta hai. Chaudi ranges har level ko jitna ho sake utna mehenga banati hain.

Dilchasp observations:

- **Difference array bahut saare range jodon ko har ek ke 2 marks me badalta hai,** jiska kharcha end me 1 running sum hai.
- **Levels ek ke upar ek lagte hain.** Jab operations khud ranges se chune jaayein, to operations ko 1 difference array se gino, phir doosre se lagu karo.
- **Dohraav guna ban jaata hai.** "Order `j` ko `c` baar karo" matlab "order `j` ko `c · d` ke saath ek baar karo". Isiliye sirf gintiyan chahiye.
- **`-` mark `end + 1` par jaata hai.** Dono arrays ko apne aakhri asli index ke aage 1 dabba chahiye.
- **Overflow guna me chhupta hai.** Input ka har akela number zyada se zyada 10^5 hai; khatra `d · times` hai.

Humne kaise test kiya:

- 3-loop brute force ne har chhota test check kiya.
- Aakhri order par khatam hone wale bulletins (`y = m`) aur aakhri stall par khatam hone wale orders (`r = n`), 1 dabba chhote arrays aur `y` ya `r` par marks ke khilaaf.
- Dohraaya hua wahi bulletin, "har use hua order ek baar" ke khilaaf.
- 10^5 bulletins jo saare har order ka naam lete hain, `d = 10^5` ke saath, to `d · times = 10^10` aur rates lagbhag 5 · 10^10 tak, `int` ke khilaaf.
- `n = 10^5` stalls aur kam orders wala test, aur 1 stall par `m = 10^5` orders wala test, taaki dono index spaces apni limit tak pahunchein.
- Sabse bhaari tests (5 · 10^4 stalls, 1.5 · 10^4 orders, 2.5 · 10^4 bulletins, chaudi ranges), jahan brute force ko lagbhag 2 · 10^13 kadam chahiye.

Kuch chhote edge tests, haath se nikaale hue:

- 1 ke 4 stalls, orders `1 4 2`, `1 4 3`, `1 4 4`, bulletins `3 3` aur `1 2`: har order ek baar use hota hai, to har stall ko `2 + 3 + 4 = 9` milta hai aur wo 10 par khatam hota hai. `y` par `-1` bulletin `1 2` se order 2 aur poora bulletin `3 3` kho deta hai, aur har jagah 3 print karta hai.
- 5 ke 4 stalls par orders `4 4 10` aur `1 1 10`: stall 4 ka order apna `-10` `add[5]` par rakhta hai, jo sirf tab maujood hai jab array me `n + 2` dabbe hon.
- Bulletin `1 1` 3 baar, order 1 saare 3 stalls ko `d = 1` ke saath dhakta hai: har stall 3 se badhta hai, aur order 2 kabhi use nahi hota.

Common mistakes:

- `-` mark `y + 1` (ya `r + 1`) ki jagah `y` (ya `r`) par: stage ki galti **off-by-one in a window**, chapter "2D prefix sums and difference arrays" ke difference array roop me.
- Size `m + 1` ya `n + 1` ke arrays: wahi off-by-one, array ke end par; C++ me undefined behaviour, Java me `ArrayIndexOutOfBoundsException`.
- Order ko ek baar ginna chahe kitne bhi bulletins uska naam lein: "phir se lagu" ka **misread**.
- `int` gintiyan ya guna: stage ki galtiyan **overflow** aur **`(long) a * b` placement**; `int` factors ke saath `long long w = d * times` pehle hi der ho chuki hai.
- Index spaces mila dena, jaise `use` ko `n` se size dena ya orders ko `n` tak sweep karna.
- Bulletins ko haath se lagu karna, ya sirf orders ko bhi haath se ("better" idea), jo time out hota hai.

Is ladder ke related problems: `telegraph-retries-letter-count` (gino ki har position tak kitne operations pahunchte hain), `whole-strip-beats-every-part` (range ka sawaal 1 linear pass me badla), aur `same-house-neighbour-queries` (marks aur running sum kai ranges ka jawab dete hain).

Interview follow-ups:

- **Agar rates ke baare me sawaal bulletins ke beech aayein?** Tab aakhri-array wali trick kaafi nahi, kyunki marks saare aane se pehle padhe jaate hain. Range add aur point query wala Fenwick tree (marks O(log n) me update, prefix sum O(log n) me padha) dono levels online sambhalta hai. Wo aage ka stage hai.
- **Agar order rates ko jodne ki jagah `d` par set kare?** Set karna judta nahi, to uses ginna kaam nahi karta: sirf order ka naam lene wala **aakhri** bulletin, aur har stall ko dhakne wala aakhri order, maayne rakhte hain. Iske liye alag idea chahiye, jaise ulta process karna aur pehle se set stalls ko chhodna.
- **Agar bulletin kahe "orders `x..y` lagu karo, har ek `c[b]` baar"?** `+1` aur `-1` ki jagah `+c[b]` aur `-c[b]` rakho. Baaki sab wahi rehta hai.
- **Agar teesra level ho, "tyohaar ke din" jo har ek bulletins `p..q` dohraate hain?** Bulletins par teesra difference array jodo, gino ki har bulletin kitni baar padha jaata hai, aur uske marks ko weight do. Har level 1 aur linear pass jodta hai.
- **Agar stalls ek grid ho aur orders rectangles?** Stalls ke liye 2D difference array use karo (har rectangle ke 4 marks, phir 2D prefix sums); bulletins ab bhi orders par 1D wala use karte hain.
- **Agar sirf saare aakhri rates ka jod poochha jaaye?** Tab stall array ki bilkul zaroorat nahi: order `j` jod me `d[j] · times[j] · (r[j] - l[j] + 1)` jodta hai. Orders par 1 difference array kaafi hai.

**Revision card:** har bulletin ke liye `use[x] += 1`, `use[y + 1] -= 1`; `times[j]` ke liye sweep; har order ke liye `add[l] += d · times`, `add[r + 1] -= d · times`; `add` ko sweep karo aur `a[i] + run` print karo; sizes `m + 2` aur `n + 2`; 64-bit, guna se pehle factors bade kiye hue; O(n + m + k).

**Jab operations khud ranges se chune jaayein, to 1 difference array se gino ki har operation kitni baar hota hai, phir doosre difference array ko har operation sirf 1 baar, uski ginti ko weight banakar, lagu karne do.**
