## Samasya

**Ticket lucky hai agar uska number `a` se ya `b` se divide hota hai. `q` rounds me se har round ke liye, uske apne `n`, `a` aur `b` ke saath, `n`-ve lucky ticket ka number print karo.**

```
Input:
1
10 4 6

Output:
30
```

Lucky tickets hain 4, 6, 8, 12, 16, 18, 20, 24, 28, 30, ... Tickets 12 aur 24, 4 aur 6 dono se divide hote hain, par har ek phir bhi 1 ticket hai. Sabse chhote se ginte hue, 10-va lucky ticket 30 hai.

## Samasya samjho

Turant code par mat koodo. Task "kuch numbers ki list banao aur 1 chuno" jaisa dikhta hai, par numbers bahut bade hain, aur jaal is baat me hai ki hum unhe kaise ginte hain. Chalo ise todte hain.

- **Tickets:** saare positive poore numbers, 1, 2, 3, ..., jinka koi ant nahi.
- **Lucky:** `a` se, ya `b` se, ya dono se divide hone wala. **Dono se divide hone wala ticket 1 lucky ticket hai, 2 nahi.** Ye zaroori hai.
- **Sawaal:** lucky tickets ko chhote se bade sort karo aur `n`-va do.
- **Rounds:** `q` rounds, har ek ka apna `n`, `a`, `b`. Ye ek doosre par asar nahi karte, to har round apna chhota problem hai.

To 1 round ke liye humein ek function `nth(n, a, b)` chahiye.

> **Note:** Interview me poochho "dono se divide hone wala number ek baar gina jaata hai ya do baar?" aur "kya `a`, `b` ke barabar ho sakta hai?" Yahan jawab hain ek baar, aur haan. Agar dono se divide hone wale numbers do baar gine jaate, to list me `12, 12` jaise repeats hote, aur jawab badal jaata.

Hal ka dhaancha, hal jaane se pehle:

```
read q -> for each round: read n, a, b -> find the n-th lucky number -> print it
```

### Input ke sawaal

- Kitne rounds? **1 se 2 · 10^4 tak.** To har round tez hona chahiye: hum har ek par `10^6` steps bhi kharch nahi kar sakte.
- `n` kitna bada? **1 se 10^9 tak.**
- `a` aur `b` kitne bade? **1 se 10^9 tak.** Ye barabar ho sakte hain, ek doosre ko divide kar sakta hai, aur koi bhi 1 ho sakta hai.

### Output ke sawaal

- Kya hamesha jawab hai? **Haan.** `a` ke multiples hamesha chalte rehte hain, aur sab lucky hain.
- Jawab kitna bada ho sakta hai? Chhote number `min(a, b)` ke saare multiples lucky hain, to pehle `n` lucky tickets `n · min(a, b)` tak pahunchte-pahunchte mil jaate hain. Ye `10^9 · 10^9 = 10^18` tak hai. **Iske liye 64 bits chahiye,** aur ye unki lagbhag `9.2 · 10^18` ki limit ke kareeb hai, to arithmetic ke har kadam par dhyan chahiye.

**Rounds ki ginti itni maayne kyun rakhti hai?** Ek akela round lagbhag dheema tareeka afford kar sakta hai: C++ me `10^9` simple steps lagbhag ek second lete hain. Par `2 · 10^4` rounds ke saath, har round ke `10^5` steps bhi jodkar `2 · 10^9` ho jaate. To asli budget har round kuch sau steps ka hai, aur ye har us cheez ko bahar kar deta hai jo `n` ke saath badhti hai. Ye achhi aadat hai: tareeka chunne se pehle time limit ko queries ki ginti se baanto.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch rounds haath se dekhte hain.

**Example 1:** Sample 1, `n = 10`, `a = 4`, `b = 6` → `30`.

**Kyun ye example?** 2 lists 12 aur 24 par overlap karti hain, `lcm(4, 6) = 12` ke multiples. Ye dikhata hai ki lucky tickets barabar doori par nahi hain: gaps hain 2, 2, 4, 4, 2, 2, 4, 4, 2. Ye itna chhota hai ki haath se list ban jaaye.

**Example 2:** `n = 7`, `a = b = 2` → `14`.

**Kyun ye example?** Jab `a = b`, to har lucky ticket dono lists par hai. Jawab bas `n · a` hai. Jo ginti 2 lists jodti hai aur overlap bhool jaati hai, wo har even number do baar ginegi.

**Example 3:** `n = 6`, `a = 3`, `b = 9` → `18`.

**Kyun ye example?** 9 ka har multiple 3 ka bhi multiple hai, to `b` kuch nahi jodta. Lucky tickets 3, 6, 9, 12, 15, 18 hain. Yahan `lcm(3, 9) = 9 = b`.

**Example 4:** `n = 7`, `a = 10^9`, `b = 999999999` → `3999999996`.

**Kyun ye example?** Numbers bahut bade hain aur jawab `2^31 - 1` paar karta hai. 2 lists baari-baari aati hain: 999999999, 1000000000, 1999999998, 2000000000, ... Jo program kuch bhi 32-bit `int` me rakhe, wo yahan fail hota hai.

Chalo ticket 1 se shuru karte hain aur Example 1 haath se chalte hain. Har wo ticket mark karo jo 4 ya 6 se divide ho, aur ginti rakho:

- 1, 2, 3: lucky nahi. Ginti 0.
- 4: 4 se divide. **Ginti 1.**
- 5: nahi. 6: 6 se divide. **Ginti 2.**
- 7: nahi. 8: 4 se. **Ginti 3.**
- 9, 10, 11: nahi. 12: 4 se aur 6 se, 1 ticket. **Ginti 4.**
- 16: **5.** 18: **6.** 20: **7.** 24 (dono): **8.** 28: **9.** 30: **10.**

10-va lucky ticket 30 hai. Ab har ticket ke baad ginti dekho, ek function `count(x)` ki tarah likhi = 1 se `x` tak lucky tickets ki ginti:

| x | 4 | 6 | 8 | 12 | 16 | 18 | 20 | 24 | 28 | 30 |
|---|---|---|---|---|---|---|---|---|---|---|
| count(x) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |

Lucky tickets ke beech ginti sapaat rehti hai: `count(29) = 9`, `count(30) = 10`.

Observations:

- **`count(x)` ka formula hai.** 1 se `x` tak `a` ke `x / a` multiples hain (integer division) aur `b` ke `x / b` multiples. Dono se divide hone wala ticket dono me gina gaya, aur wo tickets theek `lcm(a, b)` ke multiples hain. To `count(x) = x / a + x / b - x / lcm(a, b)`. Ye **inclusion-exclusion** hai: 2 groups jodo, jo dono me common hai use ghatao. Check: `count(30) = 7 + 5 - 2 = 10`.
- **`count` kabhi nahi ghatta.** `x - 1` se `x` par jaane par 1 judta hai agar `x` lucky hai aur 0 agar nahi.
- **`n`-va lucky ticket pehla `x` hai jiske liye `count(x) ≥ n`.** Usse pehle ginti zyada se zyada `n - 1` hai; us par ginti `n` ho jaati hai.
- **`count` nikalne ki keemat O(1) hai.** 3 divisions aur 2 jod, `x` kitna bhi bada ho.

**Pattern har `lcm(a, b)` tickets par kyun dohraata hai.** Ticket `x` lucky hai ya nahi, ye sirf `x % a` aur `x % b` par tika hai. Ye dono tab dohraate hain jab `x`, `a` aur `b` ke kisi common multiple se badhe, aur aisa sabse chhota kadam `lcm(a, b)` hai. 4 aur 6 ke liye ye 12 hai: block 1 se 12 me lucky tickets 4, 6, 8, 12 hain, block 13 se 24 me 16, 18, 20, 24, aur aise hi aage, har block pehle ki copy jo 12 khiski hui hai. Har block me `12 / 4 + 12 / 6 - 1 = 4` lucky tickets hain: 4 ke multiples, plus 6 ke multiples, minus block ke ant ka wo 1 ticket jo dono lists par hai. Ye wahi inclusion-exclusion hai jo `count(x)` ka formula hai, 1 block ke liye likha.

**Pehle ek galat raasta.** Ginne ki pehli koshish aksar `x / a + x / b` hoti hai: "`a` ke multiples plus `b` ke multiples". Example 1 par `24 / 4 + 24 / 6 = 6 + 4 = 10`, to ye ginti kehti hai ki 24 tak pehle hi 10 lucky tickets hain, aur search jawab 24 deti hai. **Lekin ye galat jawab hai!** 12 aur 24 do baar gine gaye; 24 par sahi ginti `10 - 2 = 8` hai. **Seekh: jab 2 groups overlap kar sakte hon, to unhe jodo aur overlap ghatao. "`a` se divide" aur "`b` se divide" ke liye overlap hai "`lcm(a, b)` se divide", `a · b` se nahi.** (`a = 4`, `b = 6` ke liye overlap har 12 par hai, jabki `a · b = 24` 12 ko chhod deta.)

**Doosra galat raasta.** Ausatan, lambai `L` ka stretch lagbhag `L · (1/a + 1/b - 1/lcm)` lucky tickets rakhta hai. 4 aur 6 ke liye wo density `1/4 + 1/6 - 1/12 = 1/3` hai. To ek formula sujhta hai: "`n`-va lucky ticket lagbhag `n / density = 3n` hai". `n = 10` ke liye ye 30 deta hai, sahi. `n = 3` ke liye ye 9 deta hai. **Lekin ye galat jawab hai!** 3-ra lucky ticket 8 hai. Tickets barabar doori par nahi hain, to density batati hai ki jawab moto-moti kahan hai, theek-theek nahi. **Seekh: andaaza `lo` aur `hi` chunne ka achha tareeka hai, aur jawab chunne ka bura. Jab exact ginti aasan ho, to usse search karo.**

### Brute force

Seedha tareeka multiples ki 2 lists ko order me chalta hai, 2 sorted lists merge karne ki tarah:

```
x = a, y = b
repeat n times:
    cur = min(x, y)
    if x == cur: x += a
    if y == cur: y += b      # a number on both lists moves both, so it counts once
print cur
```

Ye saaf sahi hai: ye lucky tickets badhte order me, bina repeat ke, banata hai aur `n`-ve par rukta hai.

Ye kitna dheema hai? Ye har round `n` steps leta hai. `n = 10^9` ke saath ye 1 round ke liye `10^9` steps hain, akele C++ me lagbhag ek second. `2 · 10^4` rounds ke saath ye `2 · 10^13` steps hote. Ticket dar ticket chalna (har `x` ke liye `x % a` aur `x % b` check karna) aur bhi dheema hai, `10^18` steps tak.

Barbaadi kahan hai? Hum saare `n` lucky tickets banaate hain sirf pehle `n - 1` phenkne ke liye. Par formula se hum kisi bhi `x` tak ke lucky tickets O(1) me gin sakte hain. Jab ginti sasti ho aur kabhi na ghate, to answer par binary search wo pehla `x` dhoondh leti hai jiski ginti kaafi badi ho.

### Optimal

Hum answer par binary search karte hain.

**Decision sawaal.** "Kya 1 se `x` tak kam se kam `n` lucky tickets hain?" Yaani `count(x) ≥ n`. Jawab sabse chhota `x` hai jiske liye ye true ho.

**Ye monotone kyun hai.** Seedhe shabdon me: agar tickets 1 se `x` me pehle hi `n` lucky hain, to tickets 1 se `x + 1` me wo sab hain aur shayad 1 aur, to unme bhi kam se kam `n` hain. To sawaal false, false, ..., false, true, true, ... hai, aur humein pehla true chahiye.

**Pehla true hi jawab kyun hai.** Maan lo `x` pehla true hai. Tab `count(x - 1) < n ≤ count(x)`. Ginti har ticket par zyada se zyada 1 badhti hai, to `count(x - 1) = n - 1` aur `count(x) = n`. Ginti `x` par badhi, to `x` lucky hai, aur wo `n`-va lucky ticket hai. Humein alag se check nahi karna padta ki jawab lucky hai.

**O(1) me check.**

```
count(x) = x / a + x / b - x / lcm(a, b)
lcm(a, b) = a / gcd(a, b) * b
```

`gcd` Euclid ke tareeke se aata hai, `gcd(x, y) = gcd(y, x % y)`, zyada se zyada kuch darjan steps. Hum `lcm` har round me ek baar, search se pehle nikalte hain.

**lo aur hi chunna.**

- `lo = 1`: sabse chhota ticket.
- `hi = n · min(a, b)`: numbers `min(a, b), 2 · min(a, b), ..., n · min(a, b)` `n` alag lucky tickets hain, sab zyada se zyada `hi`. To `count(hi) ≥ n`, aur jawab kabhi `hi` se upar nahi.

`hi` `10^18` ho sakta hai, aur pehla true zyada se zyada `hi` hai, to `ans` `hi` se shuru ho sakta hai.

**Overflow ke baare me.** 3 jagah dhyan chahiye.

1. `hi = n · min(a, b)` `10^18` tak hai. Ye signed 64-bit number me aata hai, jiski limit lagbhag `9.2 · 10^18` hai, par 32 bits me nahi.
2. `lcm`: `a / gcd(a, b) * b` likho, pehle divide karke. Yahan `a · b` zyada se zyada `10^18` hai aur bas fit ho jaata, par pehle divide karna wo aadat hai jo limits badhne par bhi chalti hai. Aur Java me, agar `a` aur `b` `int` hain, to `a / g * b` `int` me compute hota hai aur `long` me store hone se pehle ghoom jaata hai.
3. `mid`: `lo + hi` lagbhag `2 · 10^18` ho sakta hai. Ye abhi bhi fit hota hai, par `mid = lo + (hi - lo) / 2` jod banata hi nahi, to hum aise hi likhte hain.

Gintiyaan khud safe hain: `x / a` zyada se zyada `x` hai, aur `count(x) ≤ x ≤ 10^18`.

Chalo Example 1 par Euclid ka tareeka dekhte hain: `gcd(4, 6) = gcd(6, 4 % 6) = gcd(6, 4) = gcd(4, 6 % 4) = gcd(4, 2) = gcd(2, 4 % 2) = gcd(2, 0) = 2`. To `lcm = 4 / 2 * 6 = 12`. Aur Example 4 par: `gcd(10^9, 999999999) = 1`, kyunki saath ke 2 numbers kabhi koi factor share nahi karte, to `lcm = 10^9 · 999999999 = 999999999000000000`, lagbhag `10^18`. Tab `count(3999999996) = 3 + 4 - 0 = 7` aur `count(3999999995) = 3 + 3 - 0 = 6`, to 7-va lucky ticket 3999999996 hai, theek jaisa list ne kaha.

**`int` `lcm` kya karta hai.** `a = 99991` aur `b = 99989` lo. Ye coprime hain, to `lcm = a · b = 9998000099`, lagbhag `10^10`. 32-bit `int` arithmetic me wo product ghoom kar `1408065507` ban jaata hai. Program ab maanta hai ki 1408065507 jaise tickets dono lists par hain, unhe ghatata hai, aur wahan se uski ginti bahut chhoti hai. Chhote `n` par jawab nakli `lcm` se neeche hai aur kuch nahi dikhta; `n = 10^9` par jawab lagbhag `5 · 10^13` hai, nakli `lcm` lagbhag 5000 ki jagah lagbhag 35500 tickets ghatata hai, aur jawab bahut bada nikalta hai. Isiliye tests me aise rounds hain.

**Search,** module ke template ke saath, "first true":

```
lo = 1, hi = n * min(a, b), ans = hi
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if count(mid) >= n: ans = mid, hi = mid - 1
    else:               lo = mid + 1
print ans
```

**C++.**

```cpp
long long gcd_ll(long long x, long long y) {
    while (y) {
        long long t = x % y;
        x = y;
        y = t;
    }
    return x;
}

long long lc = a / gcd_ll(a, b) * b;
long long lo = 1, hi = n * min(a, b), ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    long long c = mid / a + mid / b - mid / lc;
    if (c >= n) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

**Java.**

```java
static long gcd(long x, long y) {
    while (y != 0) {
        long t = x % y;
        x = y;
        y = t;
    }
    return x;
}

long lc = a / gcd(a, b) * b;
long lo = 1, hi = n * Math.min(a, b), ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    long c = mid / a + mid / b - mid / lc;
    if (c >= n) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

Yahan `n`, `a` aur `b` pehle se `long long` / `long` hain. C++ me function ka naam `gcd_ll` hai, kyunki `gcd` ek standard function (`std::gcd`) ka bhi naam hai, aur `using namespace std` ke saath us naam ka apna function usse takra sakta hai.

Chalo Example 1 par search chalate hain: `n = 10`, `a = 4`, `b = 6`, `lcm = 12`, to `lo = 1`, `hi = 40`.

| lo | hi | mid | count(mid) | ≥ 10? | aage |
|---|---|---|---|---|---|
| 1 | 40 | 20 | 5 + 3 - 1 = 7 | no | lo = 21 |
| 21 | 40 | 30 | 7 + 5 - 2 = 10 | yes | ans = 30, hi = 29 |
| 21 | 29 | 25 | 6 + 4 - 2 = 8 | no | lo = 26 |
| 26 | 29 | 27 | 6 + 4 - 2 = 8 | no | lo = 28 |
| 28 | 29 | 28 | 7 + 4 - 2 = 9 | no | lo = 29 |
| 29 | 29 | 29 | 7 + 4 - 2 = 9 | no | lo = 30 |

Ab `lo = 30 > hi = 29`, aur `ans = 30`. Dhyan do ki search ko kabhi ye jaanna nahi pada ki 30 lucky hai: usne bas gina.

**Complexity ke dabbe.** Brute force har round O(n) hai. Behtar? O(1) formula ko `lcm` lambai ke dohraate pattern ke andar jawab ki exact jagah chahiye, aur wo pattern `10^18` lamba ho sakta hai. O(log) matlab binary search, aur humare paas monotone ginti hai. To keemat hai **log(range) × check**: `log2(10^18) ≈ 60` steps, har ek O(1), har round.

> **Note:** Is problem ka check chapter me sabse sasta hai, O(1), to search har round sirf lagbhag 60 steps leti hai. Kai "k-th smallest" problems aise hi dikhte hain: jab tum gin sako ki kitni values zyada se zyada `x` hain, to `k`-vi value wo pehla `x` hai jiski ginti `k` tak pahunche. Half-open loop (`while (lo < hi)`) bhi yahan chalta, par hum module ka closed template rakhte hain taaki saare problems ek jaise padhein.

## Code likho

Agar ginti ka formula aur table saaf hain, to code chhota hai. Pehle sanity checks:

- Kya ginti `x / a + x / b - x / lcm` hai, minus ke saath?
- Kya `lcm` `a / gcd * b` ki tarah, 64 bits me, nikala gaya?
- Kya `hi = n · min(a, b)` hai, 64 bits me, koi tay `INT_MAX` ya `2 · 10^9` nahi?
- Kya comparison `count(mid) >= n` hai, `>=` ke saath, taaki pehla true `n`-va lucky ticket ho aur uske baad wala nahi?
- Kya `lcm` har round ek baar, loop se pehle, nikala gaya?
- Kya `q` jawab 1 output string me ikatthe kiye gaye?

**`>=` aur `>` ke baare me.** `count(mid) > n` ke saath pehla true wo pehla `x` hota jisme `n + 1` lucky tickets hain: `(n + 1)`-va lucky ticket. Example 1 par wo 30 ki jagah 32 (11-va lucky ticket) print karta hai.

**JavaScript ke baare me.** Uske numbers 64-bit floats hain, sirf `2^53 ≈ 9 · 10^15` tak exact. Hamare jawab `10^18` tak jaate hain, to JavaScript version har jagah `BigInt` use karta hai: `BigInt(token)`, `2n`, aur `BigInt` values par `/` integer division hai.

**C ke baare me.** C me built-in `gcd` nahi, to use wahi chhota loop milta hai. `n`, `a` aur `b` ko `%lld` se `long long` me padho, jabki har ek `int` me aa jaata: tab `n * min(a, b)` aur `a / g * b` bina kisi cast ke 64 bits me compute hote hain. Multiplication ke baad lagaya cast, jaise `(long long)(a * b)`, bahut der se aata hai, kyunki product pehle hi ghoom chuka hai.

**Brute force ke khilaaf test karo.** Kuch hazaar tak ke `n` aur kuch sau tak ke `a`, `b` wale random rounds par ek loop, merge walk se milaate hue, gaayab overlap ko turant pakad leta hai. Chhoti values kabhi overflow nahi hotin, to `int` `lcm` aur chhote tay `hi` ke liye jaan-boojh kar badi values wale tests chahiye, jaise Sample 3.

[[code-tabs]]

C++, Java aur C har round me wahi kadam lete hain: 3 numbers padho, `gcd` aur `lcm` nikalo, closed binary search chalao, jawab store karo. Python ke integers ki koi seema nahi, to wahan kuch overflow nahi ho sakta, par formula aur bounds wahi hain. Har round lagbhag 60 steps leta hai, to `2 · 10^4` rounds lagbhag `1.2 · 10^6` steps lete hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum `lo`, `hi`, probe `mid`, uski ginti `c` aur ab tak ka jawab dekhte hain.

[[visual:lucky-ticket-dry-run]]

Probes hain 20, 30, 25, 27, 28 aur 29. Sirf 30 me 10 lucky tickets hain, aur 30 se neeche ke har probe me 9 ya kam, to jawab 30 hai.

**Time complexity:** search ke liye har round O(log(n · min(a, b))), plus `gcd` ke liye O(log min(a, b)), to kul O(q · log(10^18)), lagbhag `2 · 10^4 · 60 = 1.2 · 10^6` simple steps. Ye time complexity is par nahi tiki ki `n` kitna bada hai, sirf uske digits ki ginti par.

**Space complexity:** output ke alawa har round O(1).

Dilchasp observations:

- **Ginna list banane se aasan hai.** Lucky tickets ki list banana O(n) hai; unhe `x` tak ginna O(1).
- **`k`-va sabse chhota wo pehla `x` hai jiski ginti `k` tak pahunche.** Ye "`k`-va dhoondho" ko "ginti par binary search" me badal deta hai, ek pattern jo kai problems me lautta hai.
- **Inclusion-exclusion do baar ginne ko theek karta hai.** Groups jodo, overlap ghatao, aur "`a` ka multiple" aur "`b` ka multiple" ka overlap "`lcm(a, b)` ka multiple" hai.
- **Pehla true apne aap lucky hai.** Ginti sirf lucky tickets par badhti hai, to search unke beech nahi utar sakti.
- **Keemat `n` ke saath nahi badhti.** `n = 5` aur `n = 10^9` dono lagbhag 60 steps lete hain, kyunki binary search ko sirf bits me range ke size ki parwaah hai.
- **hi 1 seedhe gawaah se aata hai.** Sirf `min(a, b)` ke multiples hi `n · min(a, b)` tak `n` lucky tickets de dete hain.

Humne kaise test kiya:

- Brute force (merge walk) har chhota round check karta hai.
- `a = b`, `b` ke `a` ka multiple hone, aur chhote coprime pairs wale rounds gaayab `- x / lcm` ko pakadte hain.
- `10^5` ke paas ke coprime `a`, `b` wale rounds `lcm` ko lagbhag `10^10` banaate hain aur `int` `lcm` ko pakadte hain.
- `n = 10^9` aur `10^9` ke paas `a`, `b` wale rounds `10^18` ke kareeb jawab banaate hain aur `hi = INT_MAX` ko pakadte hain.
- `a = 1` ya `b = 1` wale rounds check karte hain ki har ticket lucky hai aur jawab `n` hai.
- `n = 10^9` ke 200 rounds merge walk ko pakadte hain, jise har ek ke liye `10^9` steps chahiye.

Aam galtiyan:

- `x / lcm(a, b)` ghatana bhool jaana.
- `x / lcm(a, b)` ki jagah `x / (a · b)` ghatana.
- `lcm` ko 32 bits me nikalna, ya aisi bhasha me `a * b / gcd` likhna jahan `a * b` overflow ho sake.
- `INT_MAX` ya `2 · 10^9` jaisa tay `hi` use karna.
- `count(mid) > n` use karna, jo `(n + 1)`-va lucky ticket dhoondhta hai.
- JavaScript me seedhe numbers, jo `2^53` ke upar precision kho dete hain.
- Har probe ke liye loop ke andar `lcm` nikalna: phir bhi sahi, par ye har round wahi `gcd` lagbhag 60 baar bekaar dohraata hai.

Is chapter ke related problems: `kth-in-times-table` (multiplication table me `k`-va sabse chhota, row dar row `x` tak ki values gin kar), `ladoo-batch-by-time` (wo sabse chhota time jab machines kaafi batches bana chuki hon, `x / t[i]` terms ka jod) aur `kth-cheapest-combo-meal` (`k`-va sabse chhota pair jod, `x` tak ke pairs gin kar).

Interview follow-ups:

- **Agar 3 numbers hon, `a`, `b` aur `c`?** Inclusion-exclusion 7 terms ka ho jaata hai: 3 akele jodo, 3 pairwise `lcm`s ghatao, `lcm(a, b, c)` wapas jodo. `lcm`s par nazar rakho: wo 64 bits paar kar sakte hain, to unhe `hi` se upar kisi value par cap karo.
- **Agar ticket tab lucky ho jab wo `a` aur `b` me se theek 1 se divide ho?** Tab ginti `x / a + x / b - 2 · x / lcm(a, b)` hai. Ye phir bhi kabhi nahi ghatti, to wahi search chalti hai.
- **Agar humein `n`-va ticket chahiye jo `a` se divide nahi hota?** Ginti `x - x / a` hai. Binary search phir chalti hai; ek seedha formula bhi hai, jo achha check hai.
- **Kya ye har round O(1) me ho sakta hai?** `lcm(a, b)` tickets ke har block me `m = lcm / a + lcm / b - 1` lucky hain, to `n`-va block `(n - 1) / m` me hai. Block ke andar uski jagah dhoondhna phir se ek search hai, jab tak `lcm` itna chhota na ho ki block ek baar list ho jaaye.
- **`hi = n · max(a, b)` ya `hi = 10^18` kyun nahi?** Dono valid hain, kyunki har ek kam se kam `n · min(a, b)` hai. Wo bas kuch zyada steps lete hain. Par `hi = n` galat hai jab tak `a = 1` ya `b = 1` na ho: `n`-va lucky ticket kam se kam `n` hai, aur aksar kaafi zyada.
- **Agar `a` aur `b` same rahein aur har round sirf `n` badle?** `lcm` ek baar nikalo, aur har round ki search phir bhi lagbhag 60 steps hai; rounds ke beech aur kuch share nahi ho sakta.

**Revision card:** decision "kya 1 se `x` tak kam se kam `n` lucky tickets hain?"; `count(x) = x / a + x / b - x / lcm(a, b)` kabhi nahi ghatta; first true; lo = 1, hi = `n · min(a, b)`; `lcm = a / gcd · b`; sab 64-bit; har round lagbhag 60 steps.

**Jab kisi aise set ka `k`-va sabse chhota chahiye jo list karne ke liye bahut bada ho, to ginne ka sasta tareeka dhoondho ki kitne sadasya zyada se zyada `x` hain, aur binary search ko dhoondhne do ki ginti kahan `k` tak pahunchti hai.**
