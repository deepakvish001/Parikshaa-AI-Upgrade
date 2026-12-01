## Samasya

**`n` genda paudhe ek row me khade hain, aur paudha `i` apna phool din `b[i]` par kholta hai. Ek mala ko ek doosre ke bagal wale `k` paudhon ke `k` khule phool chahiye, aur har phool 1 mala me jaata hai. Wo sabse chhota din print karo jis tak `m` malaen bandh sakein, ya -1 agar aisa kabhi na ho.**

```
Input:
8 2 3
7 2 5 12 3 6 4 9

Output:
7
```

Din 7 par paudhe 1, 2, 3 (din 7, 2, 5) aur 5, 6, 7 (din 3, 6, 4) khule hain: har ek me 3 padosiyon ki 2 malaen. Din 6 par paudha 1 abhi band hai, to paudhe 2 aur 3 sirf ek jodi hain, aur bas 1 mala bandh sakti hai.

## Samasya samjho

Turant code par mat koodo. Statement kuch shabdon me 3 rules chhupata hai, aur har rule phisalne ki jagah hai. To chalo unki list banaate hain.

- **Din `d` par phool use ho sakta hai jab `b[i] ≤ d`.** Wo din `b[i]` par khulta hai aur taaza rehta hai, to ek baar use ho sakne laayak, to hamesha.
- **Mala `k` padosi hai.** Koi bhi `k` khule phool nahi, balki row me `k` paudhe jinke beech koi band paudha nahi.
- **Phool ek baar use hota hai.** 2 malaen kabhi paudha share nahi karti. `k = 3` ke saath 5 khule paudhon ka run 1 mala deta hai, 3 nahi.

Aur sawaal: **sabse chhota** din `d` jisme din `d` par use ho sakne wale phoolon se `m` malaen bandh sakein. Agar koi din na chale, to -1.

Kab namumkin hai? Aakhri khilne wale din bhi, jab har phool khula ho, hamare paas sirf `n` phool hain, aur `m` malaon ko unme se `m · k` chahiye. To **agar `m · k > n` to jawab -1 hai**, aur agar `m · k ≤ n` to aakhri din hamesha chalta hai: saare `n` paudhe 1 lambe run me khule hain, aur hum usme se `k` ke `m` tukde kaat lete hain.

Hal ka dhaancha, hal jaane se pehle:

```
read n, m, k and b -> if m * k > n print -1 -> find the first good day -> print it
```

> **Note:** Interview me sabse pehle 2 shabdon "adjacent" aur "used once" ke baare me poochho. "k khule phoolon ke m groups banao" ke unke hisaab se 3 alag jawab hain, aur unme se sirf 1 ye problem hai.

### Input ke sawaal

- Kitne paudhe? **1 se 10^5 tak.**
- Kitni malaen? **1 se 10^6 tak.** Ye paudhon ke kabhi bhi de sakne se zyada hai, jo theek -1 wala case hai.
- Ek mala me kitne phool? **1 se `n` tak.** `k = 1` ke saath har khula phool apne aap me ek mala hai.
- Khilne ka din kya hai? **1 se 10^9 tak.** Din dohra sakte hain; kai paudhe ek hi din khul sakte hain.
- Kya row din ke hisaab se sorted hai? **Nahi.** Order bed me paudhon ka order hai, aur ise sort **nahi** karna chahiye: padosi maayne rakhte hain.

### Output ke sawaal

- Kya print hota hai? **1 integer: ek din, ya -1.**
- Kya jawab hamesha kisi `b[i]` me se ek hai? **Haan.** 2 khilne wale dinon ke beech kuch nahi badalta, to pehla achha din wo din hai jis par koi phool khulta hai.
- Ye kitna bada ho sakta hai? **10^9 tak.**
- Kya koi overflow ka jaal hai? **Haan,** -1 wale test me. `m · k` `10^6 · 10^5 = 10^11` ho sakta hai, 32-bit limit `2,147,483,647` se bahut upar. Ise `long long` / `long` me nikaalo.

**Sarla ko pehle din ki parwaah kyun?** Jab tak malaen nahi bandhti, wo har subah bed me ghoom kar dekhti hai ki kya khula. Jis pehle din saari `m` malaen bandh sakti hain, us din wo kaam khatam kar sakti hai, unhe taang sakti hai aur bed check karna band kar sakti hai. Ye wahi sawaal hai jo koi planner kisi bhi "cheezein samay ke saath taiyaar hoti hain" wali kahani me poochhta hai: aane wale parcels, khaali hoti seats, kaam khatam karti machines.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se hal karte hain.

**Example 1:** Sample 1, `b = 7 2 5 12 3 6 4 9`, `m = 2`, `k = 3` → `7`.

**Kyun ye example?** Ye random dikhne wali row hai jahan jawab 1 paudha tay karta hai, din 7 wala paudha 1. Din 7 se pehle baayein wala group toota hua hai; din 7 par wo jud jaata hai. Isme beech me ek der wale din (12) ka paudha bhi hai, jo har pehle ke din row ko 2 hisson me baant deta hai.

**Example 2:** Sample 2, `b = 1 1 1 1 1`, `m = 3`, `k = 2` → `-1`.

**Kyun ye example?** Namumkin case: `m · k = 6 > 5`. Har phool din 1 par khulta hai, to baat intezaar ki nahi. Koi search ise theek nahi kar sakta.

**Example 3:** Sample 3, `b = 2 2 9 2 2 9`, `m = 1`, `k = 3` → `9`.

**Kyun ye example?** Ye adjacency ka jaal hai. Din 2 par 4 khule phool hain, zaroori 3 se zyada, par wo 2 alag jodiyon me khade hain. Jo hal sirf khule phool ginta hai wo kehta hai "din 2". Jawab 9 hai.

**Example 4:** `b = 1 1 1 5`, `m = 2`, `k = 2` → `5`.

**Kyun ye example?** Ye "used once" ka jaal hai. Din 1 par pehle 3 paudhe 3 ka run hain. 2 ki 1 mala fit hoti hai, aur 1 phool bachta hai. Jo hal run 2 tak pahunchne ke baad har paudhe par ek mala ginta hai wo un 3 phoolon se 2 malaen ginta hai aur kehta hai "din 1".

Chalo din 1 se shuru karte hain aur Example 1 haath se karte hain. Har aazmaaye din ke liye hum row ko khula (`o`) ya band (`.`) likhte hain, aur baayein se daayein chal kar malaen ginte hain.

- **Din 4.** Khule: `b ≤ 4` wale paudhe: paudha 2 (2), paudha 5 (3), paudha 7 (4). Row: `. o . . o . o .`. Khule paudhon ke runs: 1, 1, 1. Koi run 3 tak nahi pahunchta: **0 malaen**.
- **Din 6.** Khule: paudhe 2 (2), 3 (5), 5 (3), 6 (6), 7 (4). Row: `. o o . o o o .`. Runs: 2 aur 3. 3 ka run 1 mala deta hai: **1 mala**.
- **Din 7.** Paudha 1 (7) bhi khulta hai. Row: `o o o . o o o .`. Runs: 3 aur 3: **2 malaen**. Kaafi!

Din 6 ne 1 diya, din 7 ne 2. To jawab 7 hai, maan kar ki kisi pehle din ne behtar nahi kiya. Aur koi pehla din kar bhi nahi sakta: pehle din ke khule phool baad ke din ke khule phoolon ka ek **subset** hain.

Observations:

- **Phool sirf khulte hain, kabhi band nahi hote.** Din `d` se din `d + 1` par jaana sirf `.` ko `o` bana sakta hai.
- **To din badhne ke saath malaon ki ginti kabhi kam nahi hoti.** Agar din `d` `m` malaen deta hai, to din `d + 1` kam se kam `m` deta hai.
- **1 din ki malaen ginna ek single walk hai** baayein se daayein, O(n).
- **Jawab ek "pehla chalne wala din" hai** jawabon ki ek line me jo aisi dikhti hai `no no ... no yes yes ... yes`.

Yahi is chapter ka pattern hai: **poochho "kya din `d` tak ho sakta hai?" aur us pehle `d` ke liye binary search karo jahan jawab haan ho.**

**Pehle ek galat raasta.** Ek seedha pehla idea: "mala ko `k` phool chahiye, mujhe `m` malaen chahiye, to mujhe `m · k` khule phool chahiye. Din sort karo aur `(m · k)`-va sabse chhota lo." Example 1 par `m · k = 6`, sorted din `2 3 4 5 6 7 9 12` hain, aur 6va 7 hai. Sahi! Example 3 par `m · k = 3`, sorted din `2 2 2 2 9 9` hain, aur 3ra 2 hai. **Lekin ye galat jawab hai!** Jawab 9 hai, kyunki 4 jaldi wale phool 3 ke groups me padosi nahi. Sorting ne wahi ek cheez phenk di jiski problem ko parwaah hai: kaun kiske bagal me khada hai. **Seekh: sort karne se pehle poochho ki kya input ke order ka koi matlab hai. Yahan hai, to check ko row apne hi order me chalni chahiye.**

### Brute force

Seedha sahi tareeka: har wo din aazmao jis par koi phool khulta hai, sabse pehle se, aur pehle aise din par ruko jo `m` malaen de.

```
if m * k > n: print -1
for day in sorted distinct b:
    if count_garlands(day) >= m: print day; stop
```

`count_garlands(day)` run counter wala baayein se daayein walk hai. Ye saaf sahi hai: jawab hamesha ek khilne wala din hai, aur hum unhe order me aazmaate hain.

Ye kitna slow hai? `10^5` alag khilne ke din ho sakte hain, aur har ginti `10^5` paudhe chalti hai: jab jawab der se ho to `10^10` steps. Der wala jawab aam hai, jaise jab bhi har phool chahiye (`m · k = n`), kyunki tab jawab bilkul aakhri khilne wala din hai. Hamare tests me C++ version un inputs par 1 second se bahut upar chalta hai.

Barbaadi kahan hai? Sorted dinon par jawab "kya din `d` chalta hai?" pehle na ka ek run hain, phir haan ka ek run. Hum unme se har ek poochhte hain, jabki lagbhag 30 soche-samjhe sawaal ye dhoondh lete ki run kahan palat-ta hai.

### Optimal

**Kadam 1: decision sawaal.** Ek din `d` ke liye:

```
can(d) = "using only flowers with b[i] <= d, at least m garlands of k neighbours can be tied"
```

Hame **pehla** `d` chahiye jiske liye `can(d)` true ho.

**Kadam 2: monotonicity, seedhe shabdon me.** Din `d` par khula har phool din `d + 1` par bhi khula hai. To jo malaen hum din `d` par baandh sakte the wo din `d + 1` par bhi bandh sakti hain, bilkul wahi phoolon se. `can(d)` true ka matlab `can(d + 1)` true. Dinon par jawab `false ... false true ... true` hain, 1 switch ke saath, aur jawab **first true** hai.

**Kadam 3: check, ek greedy ki tarah.** Row ko baayein se daayein 2 counters, `run` aur `made`, ke saath chalo:

- khula phool (`b[i] ≤ d`): `run += 1`; agar `run == k`, ek mala baandho: `made += 1`, `run = 0`;
- band phool: `run = 0`, kyunki run toot gaya.

`can(d)` hai `made ≥ m`. Jaise hi `made == m` ho, hum ruk sakte hain.

Greedy ginti sabse badi mumkin kyun hai? Khule paudhe alag-alag runs banate hain, jo band paudhon se alag hote hain. Mala 1 run ke andar honi chahiye. Lambai `L` ka run zyada se zyada `L / k` malaen rakhta hai (integer division), kyunki uske andar ki malaen overlap nahi kar sakti; aur greedy baayein se kaat kar usme se theek `L / k` baandhta hai. To greedy ginti `sum of L / k` hai, saare runs par, jo koi bhi zyada se zyada baandh sakta hai. Baayein se kaatna kabhi bura nahi, kyunki har kaat run ka baaki hissa jitna ho sake utna lamba chhodti hai.

**Check ko dekhne ka ek aur tareeka.** Ek din ki row ko runs ki tarah likho aur `L / k` jodo. Din 7 par Example 1 `o o o . o o o .` hai: 3 aur 3 ke runs, to `3 / 3 + 3 / 3 = 2` malaen. Din 6 par ye `. o o . o o o .` hai: 2 aur 3 ke runs, to `0 + 1 = 1`. `run` aur `made` wala walk theek yahi jod nikaalta hai, par runs ko store kiye bina: har baar jab `run` `k` tak pahunchta hai wo 1 jodta hai aur phir shuru karta hai, jo har run ko `k` se bhaag dene jaisa hai. Band paudha run khatam karta hai, aur uska jo bacha (`L % k` phool) wo bas kho jaata hai. 2 ya 3 dinon ka jod haath se likhna sabse tez tareeka hai khud ko yakeen dilaane ka ki check sahi hai, us par bane search par bharosa karne se pehle.

Din 1 par Example 4: run 3 lamba hai, `3 / 2 = 1` mala, aur bacha phool paudha 4 ke saath doosri mala shuru nahi karta, jo band hai. Yahi `run == k` par reset hai.

**Kadam 4: lo aur hi.** -1 test ke baad hame pata hai ki `m · k ≤ n`.

- `lo = min(b)`. Pehle khilne wale din se pehle koi phool khula nahi, to koi mala nahi. Jawab kam se kam `min(b)` hai.
- `hi = max(b)`. Aakhri khilne wale din har phool khula hai; poori row `n` ka 1 run hai, jo `n / k ≥ m` malaen deta hai. To `can(max(b))` true hai, aur jawab zyada se zyada `max(b)` hai.

`lo = 1` aur `hi = 10^9` bhi safe hote; wo bas kuch checks jodte. Jo safe **nahi** hai wo hai -1 test chhod dena aur phir bhi aise answer variable ke saath search karna jo `max(b)` se shuru hota ho: tab namumkin input ek din print karta hai. Ya to pehle `m · k > n` test karo, ya `ans` ko -1 se shuru karo aur jo search kabhi true din na paaye use wahi print karne do. Hamara code dono karta hai.

**Kadam 5: template.** Module ka binary-search template, "first true" roop:

```
lo = min(b), hi = max(b), ans = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if count_garlands(mid) >= m: ans = mid; hi = mid - 1
    else:                        lo = mid + 1
print ans
```

Chalo Example 1 chalate hain. `min(b) = 2`, `max(b) = 12`.

| lo | hi | mid | khuli row | malaen | ≥ 2? | phir |
|---|---|---|---|---|---|---|
| 2 | 12 | 7 | `o o o . o o o .` | 2 | haan | ans = 7, hi = 6 |
| 2 | 6 | 4 | `. o . . o . o .` | 0 | nahi | lo = 5 |
| 5 | 6 | 5 | `. o o . o . o .` | 0 | nahi | lo = 6 |
| 6 | 6 | 6 | `. o o . o o o .` | 1 | nahi | lo = 7 |

Ab `lo = 7 > hi = 6`, loop rukta hai, aur `ans = 7`. 8 tak ki jagah 4 checks.

Din 5 dekho: paudhe 2, 3 (din 2, 5) 2 ka run banate hain, paudha 5 akela hai, paudha 7 akela hai. Paudha 6 sirf din 6 par khulta hai. To din 5 3 ki koi mala nahi deta, jabki 4 phool khule hain.

Aur check ke saath Example 3: `lo = 2`, `hi = 9`. `mid = 5`: row `o o . o o .`, runs 2 aur 2, 0 malaen, `lo = 6`. `mid = 7`: wahi row, `lo = 8`. `mid = 8`: wahi, `lo = 9`. `mid = 9`: har paudha khula, 6 ka 1 run, 2 malaen ≥ 1, `ans = 9`, `hi = 8`. Jawab 9.

> **Note:** Chapter 1 template rakhta hai: closed range, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, aur true branch ke andar `ans = mid`. "First true" me true branch `hi` ko `mid - 1` tak neeche laati hai, kyunki chhota din bhi chal sakta hai. Half-open roop `while (lo < hi)` `hi = mid` ke saath wahi din dhoondhta hai, par use `hi` ek aisa din chahiye jo pakka chale, jo theek -1 case ka jaal hai.

**C++.**

```cpp
long long garlands_by(const vector<long long>& b, long long k, long long m, long long day) {
    long long made = 0, run = 0;
    for (long long v : b) {
        if (v <= day) {
            run++;
            if (run == k) { made++; run = 0; if (made == m) break; }
        } else {
            run = 0;
        }
    }
    return made;
}
// in main:
if (m * k > n) { cout << -1 << '\n'; return 0; }   // m, k, n are long long
long long lo = *min_element(b.begin(), b.end()), hi = *max_element(b.begin(), b.end()), ans = -1;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (garlands_by(b, k, m, mid) >= m) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

`m`, `k` aur `n` `long long` ki tarah padhe jaate hain, to `m * k` 64-bit product hai. `int m, k` ke saath product kisi bhi comparison se pehle 32 bits me nikalta, aur `long long need = m * k;` madad nahi karta: overflow assignment se pehle ho jaata hai.

**Java.**

```java
static long garlandsBy(long[] b, long k, long m, long day) {
    long made = 0, run = 0;
    for (long v : b) {
        if (v <= day) {
            run++;
            if (run == k) { made++; run = 0; if (made == m) break; }
        } else {
            run = 0;
        }
    }
    return made;
}
// in main:
if (m * k > n) { System.out.println(-1); return; }   // m, k, n are long
long ans = -1;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (garlandsBy(b, k, m, mid) >= m) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

Java me `int` overflow crash nahi karta: `65536 * 65536` chupchaap 0 hai. Isliye -1 test `long` me hai.

**Ye sahi kyun hai?** Agar `m · k > n` to koi din nahi chalta aur -1 sahi hai. Warna check exact hai (har run apna poora `L / k` deta hai), check din me monotone hai (phool sirf khulte hain), jawab `[min(b), max(b)]` me hai, aur template monotone range me pehla true din lautaata hai.

**Complexity ke dabbe.** Brute force worst case me O(n²) hai. Kya behtar ho sakta hai? Sirf dinon ko sort karna adjacency kho deta hai, jaisa galat raaste ne dikhaya. Dinon par binary search `log(range)` checks leta hai: dinon ki range me zyada se zyada `10^9` values hain, to O(n) ke lagbhag 30 checks, kul `3 · 10^6` steps. (Iske bajaye sorted alag dinon par search karna `log n ≈ 17` checks deta hai, ek extra sort ke badle chhoti jeet.)

## Code likho

Agar run counter aur upar wali table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `m · k > n` sabse pehle, 64 bits me, test hota hai?
- Kya row **input ke order me** chalti hai, kabhi sort nahi hoti?
- Kya `run` band phool par **aur** har mala ke baad 0 hota hai?
- Kya comparison `b[i] <= day` hai, `<=` ke saath, kyunki din `d` par khulne wala phool din `d` par use ho sakta hai?
- Kya `lo = min(b)` aur `hi = max(b)` hai?
- Kya true branch `ans = mid` aur phir `hi = mid - 1` set karti hai, aur false branch `lo = mid + 1`?
- Kya `ans` -1 se shuru hota hai, taaki pehle test ke bina bhi code safe rahe?

**Input ke baare me.** Sabse bade tests me `10^5` din hain. `10^5` paudhon ke saath `10^9` tak ke din hamari 900 KB input limit se upar hote, to wo tests `10^5` tak ke din use karte hain, aur `10^9` tak ke dinon wale tests me `7 · 10^4` paudhe hain. C++ fast `cin` use karta hai; Java `In` class.

**Brute force ke khilaaf test karo.** `n` 10 tak, din `1..10` me aur random `m`, `k` ke saath ek stress loop binary search ko "har din aazmao" se milaata hai. Bina adjacency wali ginti kuch hi koshishon me fail hoti hai (`k = 2` ke saath `1 9 1` jaisi row), aur chhoota hua reset bhi (`k` se lamba koi bhi run). `int` product chhote tests par bilkul nahi dikhta; use jaan-boojh kar bana test chahiye, jaise `m = k = 65536`.

**Overflow kaisa dikhta hai.** `n = 10^5`, `m = 65536` aur `k = 65536` lo. Zaroori paudhe `m · k = 4294967296` hain, jo theek `2^32` hai. 32 bits me wo product 0 par lipat jaata hai, to `need > n` false hai, aur program maan leta hai ki input mumkin hai. Agar uska search `ans = max(b)` se shuru hota hai, jaisa bahut log likhte hain ("aakhri din sab khula hai, to wo din pakka chalta hai"), to wo wahi din print karta hai. Sahi jawab -1 hai. `m = 131072` aur `k = 32768` ke saath product phir `2^32` hai. Hamare hidden tests me dono hain. Koi chhota random test ye bug nahi dhoondhta, isliye "kya ye product `2^31 - 1` paar kar sakta hai?" har us problem ki checklist me hai jahan 2 counts guna hote hain.

[[code-tabs]]

Saare 5 versions milte hain: 64-bit product ke saath -1 test, early stop ke saath run counter, aur "first true" loop. JavaScript numbers lagbhag `9 · 10^15` tak exact hain, aur `m · k ≤ 10^11`, to product ke liye saadharan number safe hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur binary search ka har check dekhte hain.

[[visual:garland-day-dry-run]]

Search din 7 aazmata hai, jo 2 malaen deta hai, phir din 4, 5 aur 6, jo 0, 0 aur 1 dete hain. Pehla chalne wala din 7 hai.

**Time complexity:** `log(range)` checks, jahan range `[min(b), max(b)]` hai, zyada se zyada `10^9` din, guna har check ka O(n): O(n · log(10^9)), `10^5` paudhon par lagbhag 30 passes. Input padhna aur `min` aur `max` dhoondhna O(n) hai.

**Space complexity:** khilne ke dinon ke liye O(n). Check ko 2 counters chahiye.

Dilchasp observations:

- **Monotone kyunki samay sirf jodta hai.** Har "sabse chhota samay jis tak ho sake" wala problem isi wajah se monotone hai: zyada intezaar kabhi kuch cheenta nahi.
- **Input ka order hi problem hai.** Gaayon wale problem ke ulat, yahan sorting mana hai. Har baar poochho ki sorting wo dhaancha rakhti hai ya todti hai jo sawaal ko chahiye.
- **Lambai `L` ka run `L / k` deta hai.** Greedy bas saare runs par `L / k` ko 1 pass me jodne ka tareeka hai.
- **-1 case search se pehle tay hota hai.** Search ke bahar ka feasibility test search ko seedha aur uske `hi` ko imaandaar rakhta hai.
- **Jawab hamesha ek khilne wala din hai.** Isse tum sorted alag dinon par bhi binary search kar sakte ho, jo ek achha follow-up hai.

Humne kaise test kiya:

- Brute force, har khilne wala din aazmaate hue, har chhota test check karta hai.
- Der wale paudhon se toote khule phoolon wali rows (Sample 3, `gaps` tests) bina adjacency ke khule phool ginna pakadti hain.
- `k` se lambe runs (Example 4 aur block tests) chhoota hua reset pakadte hain.
- `m = k = 65536` aur `m = 131072, k = 32768`, jahan `m · k = 2^32`, `int` product pakadte hain.
- `k = 1` ke saath `m = 10^6` -1 deta hai, aur `m · k = n + 1` bhi.
- Jin inputs me har phool chahiye (`m · k = n`) wo jawab ko aakhri khilne wala din banate hain aur din-ba-din scan ko time se bahar kar dete hain.

Aam galtiyan:

- Khule phool gin kar `k` se bhaag dena, adjacency ko bhool kar.
- Mala baandhne ke baad `run = 0` bhoolna.
- `m * k` ko 32 bits me nikaalna.
- Row ko sort karna.
- `<=` ki jagah `<` use karna, taaki phool khulne ke agle din hi use ho sake.
- "Sabse chhota din" problem ke liye "last true" moves use karna.

Is chapter ke related problems: `mango-eating-speed-for-guests` (sabse chhoti speed jo samay par khatam kare, range par wahi "first true"), `tempo-capacity-in-d-days` (array par uske apne order me greedy walk, hamari row jaisi) aur `ladoo-batch-by-time` (phir se sabse chhota samay, check me 64-bit ginti ke saath).

Interview follow-ups:

- **Agar mala zyada se zyada 1 band paudha chhod sake?** Check badalta hai: run 1 band paudhe ko jhel leta hai par wo paudha use nahi hota. Monotonicity wala vaakya ab bhi sach hai, to search wahi rehta hai.
- **Agar phool `w` din baad murjha jaayein?** Tab phool sirf dinon `b[i]..b[i] + w - 1` par use ho sakta hai, aur "zyada intezaar kabhi nuksaan nahi karta" galat hai. Check ab monotone nahi, aur din par binary search allowed nahi. Jab kahani badle to monotonicity hamesha dobara check karo.
- **Agar alag `m` ke saath `q` sawaal hon?** Har `m` ka jawab kaafi malaon wala pehla din hai; pehle se nikaalo, ya har sawaal par binary search karo, `q · n · 30` steps.
- **Kya search sorted alag dinon par chal sakta hai?** Haan: dinon ki ek copy sort karo aur uske indexes par binary search karo. Ye kam checks hain, 1 sort ki keemat par.
- **Agar har mala ka `k` alag ho?** Tab run se malaen kis order me kaati jaati hain wo maayne rakhta hai, aur seedhi `L / k` ginti ab kaam nahi karti.

**Revision card:** `-1` agar `m · k > n` (64-bit); `can(d)` = row chalo, khule phoolon ke runs, `run == k` par `made += 1` aur `run = 0`; monotone kyunki phool sirf khulte hain; `lo = min(b)`, `hi = max(b)`; first true (`ans = mid; hi = mid - 1`); O(n · log(range)).

**Jab sawaal "sabse jaldi kab ho sakta hai" ho, to poochho ki kya intezaar kabhi nuksaan kar sakta hai; agar nahi, to ek samay ko greedy pass se check karo aur pehle chalne wale samay ke liye binary search karo.**
