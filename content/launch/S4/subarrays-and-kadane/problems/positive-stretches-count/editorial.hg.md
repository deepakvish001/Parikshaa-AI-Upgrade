## Samasya

**`n` dino ke nateeje `r[1..n]` diye hain (nateeja positive, negative ya 0 ho sakta hai). 1 ya zyada lagaatar dino ke un daur ko gino jinka total 0 se strictly bada hai.**

```
Input:
4
2 -3 1 2

Output:
5
```

4 dino me lagaatar dino ke 10 daur hain. Acche daur, jinka total 0 se upar hai, ye hain: akela din 1 (2), din 1 se 4 (`2 - 3 + 1 + 2 = 2`), akela din 3 (1), din 3 se 4 (3) aur akela din 4 (2). Ye 5 hue. Din 1 se 3 ka total `2 - 3 + 1 = 0` hai aur din 2 se 4 ka total `-3 + 1 + 2 = 0` hai. 0 ka total accha nahi hai, to wo nahi gine jaate.

## Samasya samjho

Turant code par mat koodo. Poori samasya 1 shabd par tiki hai: **daur**. Chalo use pakka karte hain aur gin lete hain ki kitne hain, kyunki wahi ginti tay karti hai ki kaunsa hal kaafi tez hai.

Daur **lagaatar dino** ka ek block hai. Is chapter ki bhasha me ye ek **subarray** hai: iska ek pehla din `lo` aur ek aakhri din `hi` hai, jahan `lo ≤ hi`, aur ye beech ke har din ko leta hai. Ye **subsequence** nahi hai, jisme tum din chhod sakte ho. Din 1 aur 3 saath me (din 2 chhodkar) ek subsequence hain, par daur nahi. Aur `lo = hi` allowed hai: ek akela din bhi length 1 ka daur hai.

To daur theek ek jodi `(lo, hi)` hai jahan `1 ≤ lo ≤ hi ≤ n`. Aisi kitni jodiyan hain? Pehla din `lo` fix karo. Aakhri din `lo, lo + 1, ..., n` ho sakta hai, yaani `n - lo + 1` choices. Ise saare pehle dino par jodo:

```
lo = 1: n choices
lo = 2: n - 1 choices
...
lo = n: 1 choice
total = n + (n - 1) + ... + 1 = n(n + 1)/2
```

`n = 4` ke liye ye `4 · 5 / 2 = 10` hai, example ke 10 daur. `n = 5` ke liye 15 hai. `n = 4000`, yahan ke sabse bade input, ke liye ye `4000 · 4001 / 2 = 8002000` hai, lagbhag 8 · 10^6. Ye number yaad rakho. Ye sabse bada mumkin jawab bhi hai aur un daur ki ginti bhi jinke baare me har hal ko kam se kam sochna padega.

> **Note:** `n` items ki list me `n(n + 1)/2` subarrays hain (khaali nahi, items lagaatar), lagbhag `n^2 / 2`. Usme `2^n - 1` khaali-nahi subsequences hain. Pehle cheezein gin lo, to pata chal jaata hai kitna tez hona hai: kuch hazaar items ke liye `n^2 / 2` theek hai, `2^n` lagbhag 25 ke baad bekaar hai.

Ab wo details jo output tay karti hain:

- **0 se strictly bada.** Jo daur sirf barabar par chhootta hai, total theek 0, wo accha nahi hai. Yahi wo classic jagah hai jahan galti se `>=` type ho jaata hai.
- **1 din ke daur gine jaate hain.** Ek akela accha din apne aap me ek accha daur hai.
- **Daur apne dino se pehchaane jaate hain,** apne totals se nahi. Same total wale do alag daur dono gine jaate hain.
- **Jawab 0 ho sakta hai,** jab koi daur accha na ho (jaise har din nuksaan hua). Ye ek normal jawab hai, error nahi.

Hal ka dhaancha, hal jaanne se pehle:

```
read r -> for every pair lo <= hi: total of days lo..hi -> count it if total > 0 -> print the count
```

### Input ke baare me sawaal

- Kitne din? **1 se 4000 tak.**
- Ek nateeja kitna bada? **-10^9 se 10^9 tak.** Positive, negative aur 0 sab allowed hain.
- Ek total kitna bada ho sakta hai? **Size me `4000 · 10^9 = 4 · 10^12` tak.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`. 10^9 ke 3 din bhi 3 · 10^9 banate hain, jo `int` se zyada hai.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **8002000 tak**, jab har daur accha ho. Ye `int` me aa jaata hai, par ise bhi 64 bits me rakhne me kuch kharch nahi.
- Kya jawab 0 ho sakta hai? **Haan.**
- Kya koi tie ka niyam hai? **Nahi.** Hum ginte hain, chunte nahi. Akela niyam strict `> 0` hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 4`, nateeje `2 -3 1 2` → `5`.

**Kyun ye example?** Isme faayde aur ek nuksaan hai, 2 daur jinka total theek 0 hai, aur length 1, 2 aur 4 ke acche daur. Jo program `>= 0` ginta hai wo 7 print karta hai. Jo program 1 din ke daur bhool jaata hai wo 2 print karta hai. Ek chhota example dono ko pakad leta hai.

**Example 2:** `n = 3`, nateeje `-1 -2 -5` → `0`.

**Kyun ye example?** Har din nuksaan hai, to har total negative hai aur kuch bhi accha nahi. Ye check karta hai ki 0 aaram se print ho, aur ye bhi ki ginti 0 se shuru ho.

**Example 3:** `n = 5`, nateeje `1 1 1 1 1` → `15`.

**Kyun ye example?** Har daur accha hai, to jawab khud daur ki ginti hai, `5 · 6 / 2 = 15`. Ye pichle hisse ke ginti wale formula ka seedha check hai.

Chalo Example 1 par index 0 se shuru karke har daur haath se likhte hain, pehle din ke hisaab se group karke:

- `lo = 1`: din 1..1 = 2 (accha), 1..2 = -1, 1..3 = 0, 1..4 = 2 (accha). 2 acche.
- `lo = 2`: din 2..2 = -3, 2..3 = -2, 2..4 = 0. 0 acche.
- `lo = 3`: din 3..3 = 1 (accha), 3..4 = 3 (accha). 2 acche.
- `lo = 4`: din 4..4 = 2 (accha). 1 accha.

Total `2 + 0 + 2 + 1 = 5`. Humne `4 + 3 + 2 + 1 = 10` daur likhe, jaisa formula ne kaha tha.

Observations:

- **Hume har daur dekhna padega.** "Sabse accha dhoondho" wali samasya ke ulat, ginti kisi bhi aise daur ko nahi chhod sakti jo accha ho sakta hai, aur yahan jawab daur ki ginti jitna bada ho sakta hai.
- **Daur ka total ek range sum hai,** `r[lo..hi]` ka jod. Pichle chapter ne hume theek iske liye ek tool diya.
- **Same pehle din wale daur 1 din karke badhte hain.** Din 1..3 matlab din 1..2 plus din 3. To unke totals ek running sum se bhi ban sakte hain.
- **Test `> 0` hai,** aur Example 1 ke 2 zero totals isi liye hain ki ye maayne rakhe.

### Brute force

Seedha tareeka: har jodi `(lo, hi)` ke liye din shuru se jodo.

```
count = 0
for lo = 1 to n:
    for hi = lo to n:
        total = 0
        for k = lo to hi:
            total = total + r[k]
        if total > 0: count = count + 1
print count
```

Ye saaf taur par sahi hai: ye har daur ko theek ek baar dekhta hai aur strict niyam se test karta hai.

Ye kitna dheema hai? Teesra loop `hi - lo + 1` baar chalta hai, daur ki length. Saare daur ki lengths jodne par lagbhag `n^3 / 6` aata hai. `n = 4000` ke liye ye `4000^3 / 6 ≈ 1.07 · 10^10` jod hain. Tez C++ ek second me shayad 3 · 10^9 simple kadam karta hai, to isko lagbhag 3 se 4 second chahiye, aur limit 1 second hai. Hamare sabse bade tests `n = 4000` isi liye use karte hain ki ye teen loop time out ho. Chhote tests par ye ek perfect checker hai; ye hamara `brute.py` hai.

Bekaar ka kaam aasaani se dikhta hai: din 1..3 ka total nikaala, phir phenk diya, phir din 1..4 ne din 1, 2 aur 3 ko phir se joda.

### Optimal

Hamare paas `n(n + 1)/2 ≈ 8 · 10^6` daur hain aur is seedhe tareeke me hum unme se koi nahi chhod sakte. To lakshya hai: **har daur O(1) me**. Tab poora kaam lagbhag 8 · 10^6 kadam hai, Python me bhi ek second se kaafi kam.

**Prefix sum** theek yahi deta hai. Maano

```
pre[0] = 0
pre[i] = pre[i - 1] + r[i]      // pre[i] = r[1] + r[2] + ... + r[i]
```

Tab din `lo` se `hi` ka total `pre[hi] - pre[lo - 1]` hai: `pre[hi]` din 1 se `hi` jodta hai, aur `pre[lo - 1]` ghataane se din 1 se `lo - 1` hat jaate hain. Jo bachta hai wo din `lo` se `hi` hai.

Example 1 ke prefix sums ye hain:

```
i:      0   1   2   3   4
pre[i]: 0   2  -1   0   2
```

2 daur check karo. Din 3..4: `pre[4] - pre[2] = 2 - (-1) = 3`. Sahi. Din 1..3: `pre[3] - pre[0] = 0 - 0 = 0`. Sahi, aur accha nahi.

To plan hai 2 loops, ek `lo` ke liye aur ek `hi` ke liye, aur andar 1 ghataav. `lo` loop ke andar `pre[lo - 1]` nahi badalta, to use ek baar ek variable `base` me padh lete hain. Daur theek tab accha hai jab `pre[hi] - base > 0`, yaani jab `pre[hi] > pre[lo - 1]`.

Ye aakhri roop dobaara dekhne laayak hai. **Daur tab accha hai jab uske ant ka prefix sum uski shuruaat se theek pehle wale prefix sum se bada ho.** Sawaal "acche daur gino" badal jaata hai "`pre[0..n]` me indices ki un jodiyon `a < b` ko gino jahan `pre[a] < pre[b]`" me. Ye tasveer dimaag me rakho; follow-ups isi ko use karte hain.

Chalo Example 1 ko prefix sums `0 2 -1 0 2` ke saath chalaate hain:

- `lo = 1`, `base = pre[0] = 0`. `pre[1..4] = 2, -1, 0, 2`. 0 se upar: 2 aur 2. Ginti 2.
- `lo = 2`, `base = pre[1] = 2`. `pre[2..4] = -1, 0, 2`. 2 se upar: koi nahi. Ginti abhi bhi 2.
- `lo = 3`, `base = pre[2] = -1`. `pre[3..4] = 0, 2`. Dono -1 se upar. Ginti 4.
- `lo = 4`, `base = pre[3] = 0`. `pre[4] = 2`, 0 se upar. Ginti 5.

Hum 5 print karte hain, wahi jo haath se aaya. Dekho `lo = 1`, `hi = 3` par kya hua: `pre[3] = 0` barabar hai `base = 0` ke, usse upar nahi, to zero wala daur chhoot gaya. Yahi strict niyam ka kaam hai.

**Ye sahi kyun hai?** Har daur ek jodi `(lo, hi)` hai jahan `1 ≤ lo ≤ hi ≤ n`. Bahar ka loop `lo` ko 1 se `n` tak chalaata hai, andar ka loop `hi` ko `lo` se `n` tak, to har jodi theek ek baar dekhi jaati hai, 1 din wali (`hi = lo`) bhi. Har jodi ke liye `pre[hi] - pre[lo - 1]` range sum ke niyam se theek uska total hai, aur hum ginti me 1 tabhi jodte hain jab wo total strictly positive ho. To aakhri ginti acche daur ki ginti hai.

Ab lalchaane wale galat mod.

Pehla hai `>` ki jagah `>=`. "Nuksaan nahi hua" sunne me "accha" jaisa lagta hai, aur dono 2 symbol lagbhag same dikhte hain. Example 1 par `>=` wala version din 1..3 aur din 2..4 ko bhi ginta hai, aur 7 print karta hai. **Par ye galat jawab deta hai!** Statement kehta hai 0 se strictly bada. Sabak: jab samasya "strictly" kahe, to apne code me wo 1 comparison dhoondho jo us shabd ko uthata hai, aur use do baar dekho.

Doosra hai daur ko "din ki jodi `lo < hi`" samajhna. Alag dino ki jodiyan ek aam pattern hai, to learner `for (hi = lo + 1; ...)` likh deta hai. Ye har 1 din ke daur ko chhod deta hai. Example 1 par ye sirf din 1..4 aur din 3..4 dhoondhta hai, aur 2 print karta hai. Example 3 par ye 15 ki jagah 10 print karta hai, jo `n(n + 1)/2` ki jagah `n(n - 1)/2` hai. Sabak: length 1 ka subarray bhi subarray hai. Agar tumhare ginti ke formula me `n + 1` ki jagah `n - 1` hai, to tumne unhe gira diya.

Teesra hai `pre` ko `int` me rakhna. 10^9 ke paas ke nateejon ke saath `pre[3]` pehle hi 3 · 10^9 hai, aur `int` lagbhag 2.1 · 10^9 par ruk jaata hai. Wo ghoom kar negative number ban jaata hai, aur jis daur ne 3 · 10^9 rupees kamaaye wo nuksaan jaisa dikhta hai. Sabak: type chunne se pehle sabse bade prefix sum ka andaaza lagao (`n · 10^9 = 4 · 10^12`).

> **Note:** "Har jodi gino" aur "har subarray gino" alag loops hain. Jodiyan `lo < hi` deti hain `n(n - 1)/2`; subarrays `lo ≤ hi` dete hain `n(n + 1)/2`. Farak theek length 1 ke `n` subarrays ka hai. `n = 1` ke saath test karo: 1 subarray hai aur 0 jodiyan.

**C++: `long long` me prefix sums, 2 loops.**

```cpp
vector<long long> pre(n + 1, 0);
for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + r[i];
long long count = 0;
for (int lo = 1; lo <= n; lo++) {
    long long base = pre[lo - 1];
    for (int hi = lo; hi <= n; hi++) {
        if (pre[hi] - base > 0) count++;
    }
}
cout << count << "\n";
```

Array `pre` me `n + 1` dabbe hain, `pre[0]` se `pre[n]` tak. `lo = 1` ke saath `base` hai `pre[0] = 0`, to din 1 se shuru hone wale daur bas khud prefix sums hain.

**Java: wahi `long` ke saath.**

```java
long[] pre = new long[n + 1];
for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + r[i];
long count = 0;
for (int lo = 1; lo <= n; lo++) {
    long base = pre[lo - 1];
    for (int hi = lo; hi <= n; hi++) {
        if (pre[hi] - base > 0) count++;
    }
}
System.out.println(count);
```

Java me naya `long[]` 0 se bhara hota hai, to `pre[0] = 0` ke liye alag line nahi chahiye. Nateejon ko bhi `long[]` me rakho, taaki har jod 64 bits me ho.

Bina kisi array ke ek doosra O(n^2) tareeka bhi hai: har `lo` ke liye ek running total rakho, aur jaise `hi` daayen badhe, `r[hi]` jodo. Din `lo..hi` matlab din `lo..hi - 1` plus din `hi`. Ye utne hi kadam leta hai. Prefix sum wala version wo hai jis par ye chapter aage banta hai, aur upar wali "2 prefix sums compare karo" tasveer muft me deta hai.

## Code likho

Agar examples aur formula saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya `pre` 64-bit hai, `n + 1` dabbon ke saath aur `pre[0] = 0`?
- Kya `hi` `lo` se shuru hota hai, taaki 1 din ke daur check hon?
- Kya daur ka total `pre[hi] - pre[lo - 1]` hai, shuruaat par `- 1` ke saath?
- Kya comparison `> 0` hai, `>= 0` nahi?
- Kya ginti 0 se shuru hoti hai, aur 0 reh jaaye tab bhi print hoti hai?

[[code-tabs]]

Saare 5 programs `pre` ko 1 pass me banaate hain, phir har pehla din `lo` aazmaate hain, `pre[lo - 1]` ek baar padhte hain, aur `lo` se `n` tak har aakhri din `hi` ko 1 ghataav se test karte hain. C++, Java aur C 64-bit integers use karte hain. JavaScript numbers 2^53 tak, lagbhag 9 · 10^15, exact hain, to 4 · 10^12 ke prefix sums safe hain. Python integers kabhi overflow nahi hote; uske 8 · 10^6 checks lagbhag aadha second lete hain, limit ke kaafi andar.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki har pehla din `lo` ek `base` tay karta hai, aur har accha daur 1 jodta hai.

[[visual:good-stretch-dry-run]]

Prefix sums `0 2 -1 0 2` hain. `lo = 1` ke saath acche ant `hi = 1` aur `hi = 4` hain. `lo = 2` ke saath base 2 hai aur kuch bhi bada nahi. `lo = 3` ke saath base -1 hai aur dono ant bade hain. `lo = 4` ke saath akela aakhri din accha hai. Ginti 5 par khatam hoti hai.

**Time complexity:** O(n^2). `pre` banana `n` jod hai, aur 2 loops `n(n + 1)/2` checks karte hain, `n = 4000` ke liye lagbhag 8 · 10^6. Brute force usi size par lagbhag 10^10 jod karta hai.

**Space complexity:** prefix array ke liye O(n). Running-total wale version ko sirf O(1) extra chahiye.

Dilchasp observations:

- **`n` items ki list me `n(n + 1)/2` subarrays hain.** Ye search space ka size hai, aur yahan sabse bada mumkin jawab bhi.
- **Prefix sums "ek subarray" ko "2 indices" me badal dete hain.** Subarray totals ka har sawaal prefix sums ki jodiyon ka sawaal ban jaata hai.
- **Accha matlab `pre[hi] > pre[lo - 1]`.** Positive total matlab prefix sum upar gaya.
- **Strict aur non-strict alag samasyaayein hain.** Jab nateeje cancel hote hain to zero totals aam hain, isliye tests unse bhare hain.
- **Limits ka `n` lakshya batata hai.** `n ≤ 4000` O(n^2) allow karta hai par O(n^3) nahi.

Humne kaise test kiya:

- Brute force ne, har daur shuru se jodkar, har chhota test check kiya.
- Sirf -1..1 ke nateejon wale tests, `x, -x` jaisi jodiyan, aur saare zero me bahut se daur ka total theek 0 hai. Ye `>= 0` ko pakadte hain.
- Jis test me bhi ek accha akela din hai wo us loop ko pakadta hai jahan `hi` `lo + 1` se shuru hota hai; `n = 1` wale tests ise sabse zor se pakadte hain.
- 10^9 ke nateejon wale tests prefix sums ko 2^31 ke paar le jaate hain aur `int` prefix ko pakadte hain.
- `n = 4000` wale tests teen loop se lagbhag 10^10 jod karwaate hain.
- Jin tests me har din positive hai wo sabse bada jawab dete hain, `n(n + 1)/2`.

Aam galtiyan:

- `> 0` ki jagah `>= 0` ginna.
- `hi` ko `lo + 1` se shuru karna aur 1 din ke daur chhodna.
- `pre[hi] - pre[lo]` use karna aur daur se din `lo` kho dena.
- `pre` ko `int` me rakhna.
- Har daur ko teesre loop se shuru se jodna.
- Daur ko subsequence samajh lena aur aise chune hue din ginne ki koshish karna jo lagaatar nahi hain.

Is chapter ki related samasyaayein: `cricket-best-spell` (daur ka sabse bada total, 1 pass me), `pick-or-block-best` (sabse accha daur aur sabse acchi subsequence, saath-saath), aur `worst-loss-stretch` (sabse bade ki jagah sabse chhota total).

Interview follow-ups:

- **Agar `n` 2 · 10^5 ho to?** Tab `n^2 / 2` 2 · 10^10 hai, bahut dheema. Upar wali tasveer use karo: `pre[0..n]` me jodiyan `a < b` gino jahan `pre[a] < pre[b]`. Sort-and-merge (inversions ginne jaisa) ya compressed prefix values par Fenwick tree ise O(n log n) me karta hai.
- **Agar "accha" ka matlab kam se kam `t` ka total ho to?** Wo jodiyan gino jahan `pre[b] - pre[a] ≥ t`, wahi 2 loops alag test ke saath, ya wahi O(n log n) idea.
- **Agar hum theek 0 total wale daur ginein to?** Tab ek hash map jo batata hai ki har prefix sum kitni baar aaya, O(n) deta hai: har pehle ka barabar prefix sum ek zero daur hai.
- **Agar saare nateeje positive hon to?** Tab har daur accha hai aur jawab bas `n(n + 1)/2` hai, koi loop nahi chahiye.
- **Agar hume har length ke acche daur ki ginti chahiye to?** Unhi 2 loops ke andar har length `hi - lo + 1` ke liye 1 counter rakho.

**Revision card:** `n` items ki list me `n(n + 1)/2` subarrays; `pre[0] = 0`, `pre[i] = pre[i - 1] + r[i]`; `lo..hi` ka total = `pre[hi] - pre[lo - 1]`; `hi` `lo` se; `> 0` par gino; O(n^2), 64-bit.

**Loop chalaane se pehle cheezein gin lo: `n = 4000` par `n(n + 1)/2` subarrays 8 · 10^6 hain, to prefix sums ke saath har ek par 1 ghataav tez hai, aur teesra loop nahi.**
