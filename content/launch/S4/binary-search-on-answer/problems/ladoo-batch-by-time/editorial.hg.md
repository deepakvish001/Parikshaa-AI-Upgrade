## Samasya

**`n` machines di hain, jahan machine `i` har `t[i]` minute me ek thaal poora karti hai, aur sab minute 0 par saath shuru hoti hain. Wo sabse chhota poora minute `T` dhoondho jis tak unhone milkar kam se kam `P` thaal bana liye hon. Minute `T` tak machine `i` ne `T / t[i]` thaal banaye hain, neeche round karke.**

```
Input:
3 25
4 6 10

Output:
50
```

Minute 50 tak machines ne `50 / 4 = 12`, `50 / 6 = 8` aur `50 / 10 = 5` thaal banaye hain, kul 25. Minute 49 tak teesri machine ne sirf 4 banaye hain, to total 24 hai, ek kam.

## Samasya samjho

Chalo karkhane ko ek timeline ki tarah sochte hain. 4 minute wali machine minute 4, 8, 12, 16, ... par ghanti bajaati hai. 6 minute wali 6, 12, 18, ... par bajaati hai. 10 minute wali 10, 20, 30, ... par. Har ghanti ek poora thaal hai. Hum shuru me khade hokar poochhte hain: **25th ghanti kis minute par bajti hai?**

Ye rahi Sample 1 ki pehli ghantiyan, samay ke order me:

| minute | 4 | 6 | 8 | 10 | 12 | 12 | 16 | 18 | 20 | 20 | 24 | 24 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| machine | 4 | 6 | 4 | 10 | 4 | 6 | 4 | 6 | 4 | 10 | 4 | 6 |
| thaals so far | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |

List aise hi aage chalti hai: thaal 24 minute 48 par taiyaar hota hai, aur thaal 25 minute 50 par, 10 minute wali machine se. To jawab 50 hai.

Yahi baat kehne ka ek doosra tareeka bhi hai, aur hum wahi use karenge. Ek minute `T` fix karo. `t` minute wali machine tab tak `T / t` baar ghanti baja chuki hai (neeche round karke: aadha bana thaal nahi ginta). To minute `T` tak taiyaar thaal hain

```
made(T) = T / t[1] + T / t[2] + ... + T / t[n]
```

aur jawab sabse chhota `T` hai jisme `made(T) ≥ P`. Sample 1 ke liye `made(24) = 6 + 4 + 2 = 12`, table jaisa hi.

> **Note:** Jo thaal theek minute `T` par taiyaar hota hai wo minute `T` par ginta hai. Isiliye division neeche round hota hai aur isiliye `made(50)` me 10 minute wali machine ka wo thaal pehle se shaamil hai jo 50 par bajta hai. Agar do machines ek hi minute me bajein, to dono thaal us minute par ginte hain.

Hal ka dhaancha, hal jaane se pehle:

```
read n, P and t[1..n] -> find the smallest T with made(T) >= P -> print T
```

### Input ke sawaal

- Kitni machines? **1 se 10^5 tak.**
- Ek thaal kitna samay leta hai? **1 se 10^9 minute tak.** Machines bahut alag ho sakti hain.
- Order me kitne thaal? **1 se 10^9 tak.**
- Kya times sorted hain? **Nahi.** Hume sorted nahi chahiye, par sabse chhota time chahiye hoga.
- Kya 2 machines ka time same ho sakta hai? **Haan.** Wo saath bajti hain, aur unka har thaal ginta hai. Barabar machines bas jud jaati hain.
- Kya koi machine kabhi rukti ya intezaar karti hai? **Nahi.** Wo minute 0 par shuru hoti hai aur order poora hone tak ek ke baad ek thaal banati hai.

### Output ke sawaal

- Kya print hota hai? **1 minute,** ek poora number.
- Kya hamesha jawab hota hai? **Haan.** Sabse tez machine akeli minute `min(t) · P` tak `P` thaal bana leti hai.
- Jawab kitna bada ho sakta hai? `10^9` minute wali 1 machine aur `P = 10^9` ke saath jawab `10^18` hai. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`. Statement ka Sample 3, `2999999997`, bhi pehle se `2147483647` se upar hai, jo sabse bada 32-bit `int` hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se dekhte hain.

**Example 1:** Sample 1, times `4 6 10`, `P = 25` → `50`.

**Kyun ye example?** Machines ki speed alag hai, aur jawab sabse dheemi machine ki minute 50 wali ghanti tay karti hai. Minute 49 par 24 thaal hain. Ye "abhi nahi" aur "ho gaya" ke beech ke kinaare ka saaf example hai.

**Example 2:** 7 minute wali 1 machine, `P = 3` → `21`.

**Kyun ye example?** 1 machine ke saath jawab theek `t · P` hai. Ye sabse bada jawab hai jiski search ko kabhi zaroorat pad sakti hai, wahi `hi` jo hum chunenge, to ye example check karta hai ki `hi` khud jawab ho sakta hai.

**Example 3:** times `1000000000 999999999`, `P = 5` → `2999999997`.

**Kyun ye example?** Chhota `P`, bahut bade times. Jawab `2^31 - 1` ke paar jaata hai. Jo program minutes `int` me rakhta hai wo yahan fail hota hai, jabki input ka har number `int` me aata hai.

**Example 4:** times `2 3`, `P = 6` → `8`.

**Kyun ye example?** Minute 6 par dono machines saath bajti hain, par total sirf `3 + 2 = 5` hai. Minute 7 kuch nahi jodta. Minute 8 par 2 minute wali machine 4th baar bajti hai, aur `4 + 2 = 6`. Jawab har time ka multiple nahi hai, aur wahan bhi nahi jahan machines milti hain. Sirf ginti hi ise dhoondhti hai.

Chalo Example 4 ko haath se, minute dar minute, karte hain:

- Minute 1: `0 + 0 = 0`.
- Minute 2: `1 + 0 = 1`.
- Minute 3: `1 + 1 = 2`.
- Minute 4: `2 + 1 = 3`.
- Minute 5: `2 + 1 = 3`.
- Minute 6: `3 + 2 = 5`.
- Minute 7: `3 + 2 = 5`.
- Minute 8: `4 + 2 = 6`. **Kaafi.**

Pehla chalne wala minute 8 hai. Dhyaan do ki ginti `0, 1, 2, 3, 3, 5, 5, 6` chali: kabhi wahi rehti hai, kabhi 2 se uchhalti hai, par **kabhi neeche nahi jaati**.

Observations:

- **Zyada minute kabhi kam thaal nahi dete.** Ek machine ke liye neeche round kiya `T / t` kabhi nahi ghatta jab `T` badhta hai. Aise terms ka jod bhi kabhi nahi ghatta.
- **To chalne wale minute ant me ek block banate hain:** minute `1, ..., A - 1` nahi chalte aur `A, A + 1, ...` sab chalte hain. Jawab `A` hai, block ki shuruaat.
- **Ek minute check karna sasta hai:** `n` divisions aur ek jod, O(n).
- **Range bahut badi hai:** `10^18` minute tak. Hum ise chal nahi sakte, par binary search ko iske liye sirf lagbhag 60 steps chahiye.

**Pehle ek galat raasta.** "Machine `i` har minute `1 / t[i]` thaal banati hai, to milkar wo har minute `1/4 + 1/6 + 1/10` banati hain, aur jawab `P` divided by wo rate hai." Sample 1 ke liye rate lagbhag `0.5167` thaal per minute hai, aur `25 / 0.5167` lagbhag `48.4` hai, to hum 49 print karte. **Lekin ye galat jawab hai!** Minute 49 par sirf 24 thaal taiyaar hain: 10 minute wali machine apne 5th thaal me 9 minute andar hai, aur aadha bana thaal nahi ginta. **Seekh: rate formula neeche round karna bhool jaata hai. Ye ek lower limit deta hai, kabhi theek minute nahi. Poore thaal gino.**

**Doosra galat raasta.** "Jawab zyada se zyada `min(t) · P` hai, to `long hi = fastest * P;`" jahan `fastest` aur `P` dono `int` me padhe gaye. Example 3 par product `999999999 · 5 = 4999999995` pehle `int` me nikalta hai, wrap hokar `705032699` ban jaata hai, aur tab jaakar `long` me store hota hai. Search sahi minute ko dekhti bhi nahi aur `705032699` print karti hai. **Lekin ye galat jawab hai!** **Seekh: Java aur C++ me product ka type uske operands tay karte hain, wo variable nahi jisme wo jaata hai. Multiply karne se pehle ek operand ko 64-bit banao.**

### Brute force

Kahaani ek simulation sujhaati hai: har machine ke liye wo minute rakho jab uska agla thaal taiyaar hoga, aur baar baar sabse pehle wala uthao. Min-heap ye karta hai. `P` baar uthane ke baad aakhri wale ka minute jawab hai.

```
heap = (t[i], i) for every machine
repeat P times:
    (when, i) = pop the earliest
    push (when + t[i], i)
print when
```

Ye sahi hai: heap hamesha agli ghanti samay ke order me deta hai, bilkul upar ki table jaisa. Par ye `P` steps leta hai, har ek `O(log n)` ka, aur `P` `10^9` ho sakta hai: lagbhag `1.7 · 10^10` heap operations. Ye minuton ka kaam hai, 1 second ka nahi.

Aur bhi seedha brute force `T = 1, 2, 3, ...` try karta hai aur har baar `made(T)` nikaalta hai. Iski keemat `O(answer · n)` hai. `10^5` machines aur `10^10` ke aas paas jawab ke saath, jaisa hamare ek hidden test me hai, ye lagbhag `10^15` steps hai.

Barbaadi kahan hai? Dono timeline par ek ek event ya ek ek minute chalte hain. Par `made(T)` **kisi bhi** minute ke liye O(n) me nikal sakta hai, usse pehle ke minute dekhe bina. Hume bas sahi minutes ke baare me poochhna hai.

### Optimal

Sawaal ko ek decision me badlo.

**Decision sawaal:** "Kya minute `T` tak kam se kam `P` thaal taiyaar hain?" Ise hum `ok(T)` kehte hain:

```
made(T) = T / t[1] + ... + T / t[n]      (whole division)
ok(T)   = made(T) >= P
```

**Check monotone kyun hai.** Ek chalne wala minute `T` lo aur koi bhi baad ka minute `T' > T`. Minute `T` tak taiyaar har thaal minute `T'` par bhi taiyaar hai; kabhi kuch nahi khota. To `made(T') ≥ made(T) ≥ P`. **Agar `T` chalta hai, to har baad wala minute bhi chalta hai**, aur agar `T` fail hota hai, to har pehle wala minute fail hota hai. Minutes ki line aisi dikhti hai:

```
T:      1    2   ...  A-1   A    A+1  ...
ok(T):  no   no  ...  no    yes  yes  ...
```

Hume **pehla yes** chahiye, to hum apne template ka "first true" roop use karte hain.

**lo aur hi chunna.** `lo = 1`: minute 0 par kuch taiyaar nahi aur `P ≥ 1`, to 0 kabhi nahi chalta, aur 1 pehla minute hai jiske baare me poochhna banta hai. `hi = min(t) · P`: tab tak sabse tez machine akeli `P` thaal bana chuki hai, to `hi` pakka chalta hai. Aur aam taur par `hi` isse chhota nahi ho sakta, kyunki 1 machine ke saath jawab theek `t · P` hai (Example 2). Product zyada se zyada `10^9 · 10^9 = 10^18` hai, jo signed 64-bit integer me aata hai (limit lagbhag `9.2 · 10^18` hai), to `hi` surakshit hai **agar wo 64 bits me nikaala jaaye**. Hum `ans = hi` se shuru karte hain, kyunki `hi` chalta hai ye pata hai.

**Check me cap.** `T ≤ hi` ke saath ek term `T / t[i]` zyada se zyada `min(t) · P / t[i] ≤ P` hai, to poora jod zyada se zyada `10^5 · 10^9 = 10^14` hai. Ye 64 bits me aata hai. Phir bhi hum ginti `P` tak pahunchte hi jodna rok dete hain. Pehla, ye tez hai: bade `T` ke liye kuch machines hi kaafi hain. Doosra, ye check ko tab bhi surakshit rakhta hai jab koi dheela `hi` chune, jaise `2 · 10^18`. Tab ek akela term `2 · 10^18` ho sakta hai, aur aise 5 terms hi `2^63 - 1` ke paar chale jaate hain. Cap ke saath ginti kabhi `P` plus ek term se upar nahi jaati. **64 bits me gino aur jawab pata chalte hi return karo.**

**C++.**

```cpp
long long batchesUpTo(const vector<long long>& t, long long T, long long P) {
    long long got = 0;
    for (long long x : t) {
        got += T / x;
        if (got >= P) return got;   // enough: stop counting
    }
    return got;
}

// in main: "first true", the smallest T with batchesUpTo(T) >= P
long long lo = 1;
long long hi = *min_element(t.begin(), t.end()) * P;   // long long * long long
long long ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (batchesUpTo(t, mid, P) >= P) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
```

**Java.**

```java
static long batchesUpTo(long[] t, long T, long P) {
    long got = 0;
    for (long x : t) {
        got += T / x;
        if (got >= P) return got;   // enough: stop counting
    }
    return got;
}

// in main: "first true", the smallest T with batchesUpTo(T) >= P
long lo = 1;
long hi = fastest * P;   // fastest and P are long, so the product is long
long ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (batchesUpTo(t, mid, P) >= P) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
```

Ye module ka template hai: closed range `lo..hi`, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, aur "first true" ke liye jodi `ans = mid; hi = mid - 1`. Jab `mid` chalta hai, wo ek candidate hai aur usse pehle ka sab uske left me hai; jab wo fail hota hai, `mid` tak sab fail hai, to jawab uske right me hai. `lo + (hi - lo) / 2` wala roop yahan maayne rakhta hai: `lo + hi` `2 · 10^18` ke paas ho sakta hai, jo abhi bhi 64 bits ke andar hai, par is aadat ki koi keemat nahi aur ye tab bachaati hai jab `hi` limit ke paas ho.

Chalo Example 1 chalate hain, `t = 4 6 10`, `P = 25`, to `hi = 4 · 25 = 100`:

| lo | hi | mid | made(mid) | works? | then |
|---|---|---|---|---|---|
| 1 | 100 | 50 | 12 + 8 + 5 = 25 | yes | ans = 50, hi = 49 |
| 1 | 49 | 25 | 6 + 4 + 2 = 12 | no | lo = 26 |
| 26 | 49 | 37 | 9 + 6 + 3 = 18 | no | lo = 38 |
| 38 | 49 | 43 | 10 + 7 + 4 = 21 | no | lo = 44 |
| 44 | 49 | 46 | 11 + 7 + 4 = 22 | no | lo = 47 |
| 47 | 49 | 48 | 12 + 8 + 4 = 24 | no | lo = 49 |
| 49 | 49 | 49 | 12 + 8 + 4 = 24 | no | lo = 50 |

Ab `lo = 50 > hi = 49`, to loop `ans = 50` ke saath rukta hai. **7 checks.** Pehla hi check sanyog se jawab par lag gaya, par search ye nahi jaan sakti thi: use prove karna tha ki 49 aur usse pehle ka sab fail hota hai, aur aakhri 6 checks theek yahi karte hain.

Example 2, `t = 7`, `P = 3`: `hi = 21`. `mid = 11` 1 deta hai, no. `mid = 16` 2 deta hai, no. `mid = 19` 2 deta hai, `mid = 20` 2 deta hai, no, aur `lo` 21 ban jaata hai. `mid = 21` 3 deta hai, yes. Jawab khud `hi` hai, isiliye `hi` range me shaamil hona chahiye.

**Cap kaam karte hue.** Sample 1 par cap kuch nahi bachaata, kyunki 3 machines jaldi gin li jaati hain. Bade test par ye bahut bachaata hai. Ek hidden test me `10^6` minute ki `10^5` machines aur `P = 10^9` hain, to `hi = 10^15` aur pehla `mid` lagbhag `5 · 10^14` hai. Tab tak pehli machine akeli `5 · 10^8` thaal bana chuki hai, doosri ginti ko `10^9` tak le jaati hai, aur check `10^5` ki jagah 2 divisions ke baad return karta hai. Sirf jawab ke paas ke checks ko har machine dekhni padti hai.

**`made(T)` dikhta kaisa hai.** `made(T)` ko `T` ke saamne draw karo. Ye ek seedhi hai jo sirf upar chadhti hai, aur theek un minutes par chadhti hai jab koi machine bajti hai: kisi `t[i]` ke multiple par. Do ghantiyon ke beech ye seedhi chapti rehti hai. Isse ek kaam ki baat pata chalti hai: **jawab hamesha wo minute hai jab koi ghanti bajti hai.** Agar jawab `A` par koi machine na baji, to `made(A - 1) = made(A) ≥ P`, to `A - 1` bhi chalta, aur `A` pehla nahi hota. Sample 1 ke liye jawab 50 10 ka multiple hai; Example 4 ke liye jawab 8 2 ka multiple hai. Haath se jawab ki sanity check ka ye jaldi wala tareeka hai.

**Kya hi chhota ho sakta hai?** Haan. Ek aur plan jo pakka chalta hai: tab tak intezaar karo jab tak **har** machine `ceil(P / n)` thaal na bana le, jo minute `max(t) · ceil(P / n)` tak ho jaata hai. Tab kam se kam `n · ceil(P / n) ≥ P` thaal hain. Dono plans me se chhota lene se tight `hi` milta hai. Ye 60 me se sirf kuch steps bachaata hai, kyunki keemat range ke logarithm ke saath badhti hai, to seedha `min(t) · P` kaafi accha hai. Zaroori ye hai ki `hi` pakka chale aur 64 bits me nikle.

**Jawab sahi kyun hai?** Template ek vaada nibhata hai: `hi` se upar ka har jaana hua minute chalta hai, aur unme sabse accha `ans` hai; `lo` se neeche ka har minute fail hota hai. Shuru me `hi + 1` aur aage sab chalte hain, kyunki `hi` chalta hai, aur 1 se neeche kuch maayne nahi rakhta. `mid` par yes `ans = mid` deta hai aur `hi` ko uske neeche le jaata hai. `mid` par no ka matlab hai ki `mid` tak ka har minute fail hota hai (monotone!), to `lo = mid + 1` surakshit hai. Jab `lo > hi`, `ans` pehla chalne wala minute hai.

**Complexity, chapter ke tareeke se.** Keemat **log(range) × check** hai. Range `1..min(t) · P` hai, zyada se zyada `10^18` minute, aur `2^60` bas `10^18` se thoda upar hai, to search zyada se zyada lagbhag 60 checks karti hai. Har check O(n) hai. Kul lagbhag `60 · 10^5 = 6 · 10^6` divisions, aur cap aksar inhe kam kar deta hai.

> **Note:** "First true" likhne ka ek aur tareeka half-open roop hai, `while (lo < hi)`, yes par `hi = mid` aur no par `lo = mid + 1`, jo `lo` ko jawab banakar khatam hota hai. Ye sahi hai, par ek module me range ke do style mila deta hai. Hum har jagah `ans` ke saath closed range use karte hain, taaki is chapter ki har search ek jaisi padhi jaaye.

## Code likho

Code se pehle sanity checks:

- Kya check "kam se kam `P`" hai, `>=`? Theek `P` thaal order poora karte hain.
- Kya `hi = min(t) · P` multiplication se **pehle** ek 64-bit operand ke saath nikla hai?
- Kya `ans` `hi` se shuru hota hai, jo pakka chalta hai?
- Kya `lo`, `hi`, `mid`, `ans` aur ginti sab 64-bit hain?
- Kya ginti `P` par rukti hai?
- Kya `mid` `lo + (hi - lo) / 2` se nikla hai?
- Kya input fast padha ja raha hai? `10^5` numbers ho sakte hain.

**JavaScript ke baare me.** Minutes `10^18` tak jaate hain, `2^53` se kahin upar, jahan plain JavaScript numbers exact nahi rehte. Isliye JavaScript reference `lo`, `hi`, `mid` aur times ko `BigInt` me rakhta hai. Ek term `T / t[i]` zyada se zyada `P ≤ 10^9` hai, to use jodne se pehle wapas plain number bana diya jaata hai, aur ginti chhoti aur exact rehti hai.

**Python ke baare me.** Python ke integers ki koi size limit nahi, to reference `sum(T // x for x in t)` se poora jod karta hai aur use cap nahi chahiye. Ye phir bhi `10^5` terms ke lagbhag 60 jod hain, time limit se kaafi neeche.

**Brute force se test karo.** 1 se 6 machines, 10 tak ke times aur 50 tak ke `P` wala stress test har case me second ke ek hisse me search ko heap simulation se milata hai. Ye `>=` ki jagah `>` ko turant pakadta hai, kyunki zyada tar inputs me ek minute hota hai jahan ginti theek `P` hai. Ye overflows nahi pakdega, kyunki chhote inputs kabhi `2^31` ke paas nahi aate. Unke liye jaan boojh kar bade tests chahiye, isiliye hidden tests me Example 3 hai, `10^9` minute ki 1 machine ke liye `10^9` thaal ka order hai, aur 1 minute ki 20 machines hain.

**Overflow dikhta kaisa hai.** `int` product Example 3 ke liye `hi` ko `705032699` bana deta hai, aur program wahi print karta hai. Bina cap ka "surakshit" `hi = 2 · 10^18` aur bura hai, kyunki bug data par tika hai: 1 minute ki 20 machines aur `P = 10^9` ke saath asli jawab `50000000` hai, par `10^18` ke paas ke `mid` par jod `20 · 10^18` 2^64 ke paar wrap hota hai, aur jab humne chalaya to program ne `922337203735477581` print kiya. C++ me ye undefined behaviour hai, to koi doosra compiler phir kuch aur print kar sakta hai. Dono me se koi crash nahi hota, aur koi warning nahi deta.

[[code-tabs]]

Saare 5 versions ek hi kaam karte hain: machines padho, sabse tez time dhoondho, `hi` ko sabse tez time times `P` par 64 bits me set karo, aur O(n) ginti ke saath "first true" search chalao jo `P` par ruk jaaye.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur dekhte hain ki khuli range minute 50 par kaise band hoti hai.

[[visual:ladoo-minute-dry-run]]

7 checks minute 50, 25, 37, 43, 46, 48 aur 49 try karte hain. Sirf 50 chalta hai, aur 6 failures `lo` ko tab tak upar dhakelte hain jab tak wo `hi` ke paar na chala jaaye.

**Time complexity:** O(n · log(min(t) · P)). Search zyada se zyada lagbhag 60 minute try karti hai, aur har check O(n) hai. `n = 10^5` ke liye ye lagbhag `6 · 10^6` simple steps hain.

**Space complexity:** machine times ke liye O(n).

Dilchasp observations:

- **Jawab ek samay hai, ginti nahi.** Hum minutes par search karte hain, ek range jo hum kabhi likhte nahi, aur sirf check machines ko chhoota hai.
- **Monotone kyunki kabhi kuch nahi khota.** Wo ek sentence poora proof hai, aur loop likhne se pehle use bol dena accha hai.
- **hi ek seedhe plan se aata hai.** "Sabse tez machine akeli" ek plan hai jo pakka chalta hai, to uska samay ek surakshit upper limit hai. Ye trick, koi bhi pakka chalne wala plan lo aur uski keemat ko `hi` banao, is chapter ki bahut problems me kaam aati hai.
- **Neeche round karna sab badal deta hai.** Rate formula paas hai par kinaare par galat, aur kinaara hi jawab hai.
- **Jawab hamesha ek ghanti hai.** `made(T)` sirf tab badalta hai jab koi machine bajti hai, to pehla chalne wala minute kisi `t[i]` ka multiple hai.
- **Range `10^18` hai par kaam chhota hai.** 60 checks, kyunki binary search range ke har bit ki keemat chukaati hai, har value ki nahi.

Humne kaise test kiya:

- Heap simulation ne har chhota test check kiya.
- Machines ki ginti se chhote orders check karte hain ki dheemi machines kuch nahi jodti.
- Saath bajne wali machines, aur time 2 aur 3 wala case, shared minutes par ginti check karte hain.
- `P = 10^9` aur `t = 10^9` wali 1 machine sabse bada jawab deti hai, `10^18`.
- `P = 10^9` ke saath lagbhag `10^9` minute ki 70000 machines `hi` ke `int` product ko pakadti hain.
- 1 minute ki 20 machines bina cap ke bahut bade `hi` ko pakadti hain.
- `10^8` aur usse zyada ke jawab wali 10^5 machines har minute try karne ko pakadti hain.

Aam galtiyan:

- `hi = fastest * P` ko `int` me nikaalna, ya minutes `int` me rakhna.
- `>= P` ki jagah `> P` check karna.
- Poore thaalon ki jagah rate formula use karna.
- Ginti me bina cap ka dheela `hi`.
- "First true" sawaal ke liye "last true" wala update (yes ke baad `lo = mid + 1`) likhna.

Is chapter ki related problems: `mango-eating-speed-for-guests` (time me poora karne wali sabse chhoti speed, divisions ke jod ke saath ek aur "first true"), `tempo-capacity-in-d-days` (sabse chhoti capacity, dinon par greedy check ke saath) aur `nth-lucky-ticket-a-or-b` (`x` tak multiples ki ginti, isi tarah search ki gayi).

Interview follow-ups:

- **Agar har machine ko har thaal ke baad `b` minute ka break chahiye?** Tab machine `i` asal me har thaal ke `t[i] + b` leti hai, bas aakhri ke baad ka break maayne nahi rakhta. Ginti `(T + b) / (t[i] + b)` ban jaati hai. Search wahi rehti hai.
- **Agar koi machine der se, minute `s[i]` par, shuru ho?** Uski ginti `max(0, (T - s[i]) / t[i])` hai. Ye abhi bhi `T` me non-decreasing hai, to search abhi bhi chalti hai; `hi` `min(s[i] + t[i] · P)` ban jaata hai.
- **Agar ye bhi batana ho ki aakhri thaal kis machine ne banaya?** Pehle `T` dhoondho. Phir `T % t[i] == 0` wali machines minute `T` par baji, aur unme se kisi ne bhi aakhri thaal banaya.
- **Agar order itna bada ho ki `min(t) · P` 64 bits ke paar chala jaaye?** Tab ek tight limit use karo jo tum prove kar sako, jaise `max(t) · ceil(P / n)` (tab tak har machine `ceil(P / n)` thaal bana chuki hai, to kam se kam `P` hain), ya 128-bit arithmetic par jao. Pehle limits poochho.
- **Kya search se bacha ja sakta hai?** 1 machine ke liye jawab seedha `t · P` hai. Kai machines ke liye rounding ki wajah se koi simple formula nahi, aur theek isiliye decision plus binary search hi auzaar hai.

**Revision card:** decision `T / t[1] + ... + T / t[n] >= P`; monotone kyunki taiyaar thaal taiyaar hi rehta hai; `1..min(t) · P` par "first true", shuru me `ans = hi` ke saath; `hi` 64 bits me; `P` par cap wali 64-bit ginti; O(n) ke lagbhag 60 checks.

**Jab jawab ek samay ho aur har pal sirf kaam badhata ho, to poochho "kya samay T tak ho gaya?" aur pehle yes ke liye binary search karo; hi ko aise plan se chuno jo pakka chale, aur use 64 bits me nikaalo.**
