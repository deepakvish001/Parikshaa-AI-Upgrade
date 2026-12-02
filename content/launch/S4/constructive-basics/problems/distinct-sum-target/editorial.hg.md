## Samasya

**Har test me tumhe `n` aur ek target `s` milta hai. `n` alag alag ticket numbers print karo, har ek 1 se 10^9 tak, jinka sum theek `s` ho, ya `-1` agar ye impossible hai.**

```
Input:
3
3 10
2 2
3 2999999997

Output:
1 2 7
-1
999999998 999999999 1000000000
```

`n = 3, s = 10` ke liye tickets `1 2 7` alag hain aur unka jod 10 hai. `n = 2, s = 2` ke liye 2 sabse chhote tickets, 1 aur 2, bhi milkar 3 dete hain, jo pehle hi zyada hai, to jawab `-1` hai. `n = 3, s = 2999999997` ke liye tickets ko allowed 3 sabse bade numbers hona padega: 10^9, 10^9 - 1 aur 10^9 - 2.

Bahut se jawab accept hote hain. Checker test karta hai ki tumne 1 se 10^9 tak ke `n` alag numbers sahi sum ke saath print kiye.

## Samasya samjho

Turant code par mat koodo. Pehle dekhte hain ki ye problem ek simple problem se alag kyun hai.

Upar wali limit 10^9 ke bina kaam aasaan hota: `1, 2, ..., n - 1` lo aur jo bacha sab aakhri ticket par rakh do. Ye tab chalta hai jab `s` kam se kam `1 + 2 + ... + n` ho. Course me pehle aisi problem thi, prize money ke saath aur bina upar ki limit ke.

Yahan **har ticket zyada se zyada 10^9 hai**. Ye ek niyam 2 cheezein badalta hai:

- **`s` par ek upar ki seema hai.** `n` alag tickets milkar ek had tak hi ja sakte hain.
- **"Baaki sab aakhri ticket par" wala idea toot jaata hai.** Baaki 10^9 se bahut zyada ho sakta hai.

To sawaal ye hai: **kis `s` ke liye jawab hai, aur `s` ko `n` tickets par kaise phailayein ki koi 10^9 se aage na jaaye?**

Hal ka dhaancha, hal jaanne se pehle:

```
read n, s -> compute the smallest and the largest possible total -> if s is outside: -1 -> else build tickets -> print them
```

> **Note:** Construction problem ke aam taur par 2 hisse hote hain: saabit karo ki kab impossible hai, aur baaki har case me jawab banao. Banaane wala hissa hi saabit karta hai ki wo cases possible hain. Agar tumhara construction kisi aise `s` ko nahi dhak pata jise tumhari seemaayein allow karti hain, to ya seemaayein galat hain ya construction.

### Input ke baare me sawaal

- Kitne tests? **10^4 tak,** aur saare `n` milkar zyada se zyada 10^5.
- `s` kitna bada? **2 · 10^14 tak.** Ye 32-bit integers se bahut aage hai; `long long` ya `long` use karo.
- Kya `n` 1 ho sakta hai? **Haan.** Tab 1 ticket khud `s` hai, agar `s ≤ 10^9`.

### Output ke baare me sawaal

- Kya jawab unique hai? **Nahi.** `n = 3, s = 10` ke liye jawab `1 2 7`, `1 3 6`, `1 4 5` aur `2 3 5` sab accept hote hain, kisi bhi kram me.
- Theek kya sach hona chahiye? **`n` numbers, har ek 1 se 10^9 tak, sab alag, sum theek `s`.**
- `-1` kab? **Jab `s` sabse chhote possible total se neeche ho ya sabse bade se upar.** Hum dekhenge ki beech ka har total pahunch me hai.

Ab kaam samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chhote cases haath se shuru karo.

**Example 1:** `n = 1`.

**Kyun ye example?** 1 ticket ke saath akela jawab ticket `s` hai. Ye theek tab allowed hai jab `1 ≤ s ≤ 10^9`. To `n = 1, s = 1000000000` `1000000000` deta hai, aur `n = 1, s = 1000000001` `-1` deta hai. Cap pehle hi maayne rakhti hai.

**Example 2:** `n = 2`.

**Kyun ye example?** Sabse chhota total `1 + 2 = 3` hai. Sabse bada `2 · 10^9` nahi hai, kyunki 10^9 ke 2 tickets alag nahi hain. Wo `10^9 + (10^9 - 1) = 1999999999` hai. To `s = 2000000000` impossible hai, chahe wo sirf `2 · 10^9` ho. Yahi is problem ka jaal hai: upar ki seema `n · 10^9` nahi hai.

**Example 3:** `n = 3, s = 10`.

**Kyun ye example?** Ye dikhata hai ki seemaon ke beech ka total kaise pahunche. Sabse chhote tickets `1 2 3` se shuru karo, jinka jod 6 hai. Hume 4 aur chahiye. Unhe sabse bade ticket me jodo: `1 2 7`. Tickets abhi bhi alag hain, kyunki 7 abhi bhi 2 se bada hai.

Ab general seemaayein. Kisi bhi valid jawab ko sort karo: `b[1] < b[2] < ... < b[n]`.

- **Neeche ki seema:** `b[1] ≥ 1`, aur har agla ticket pichhle se kam se kam 1 zyada hai, to `b[i] ≥ i`. Jodne par `s ≥ 1 + 2 + ... + n = n(n + 1) / 2`. Ise hum `low` kehte hain.
- **Upar ki seema:** `b[n] ≤ 10^9`, aur har pichhla ticket agle se kam se kam 1 kam hai, to `b[i] ≤ 10^9 - (n - i)`. Jodne par `s ≤ n · 10^9 - (0 + 1 + ... + (n - 1)) = n · 10^9 - n(n - 1) / 2`. Ise hum `high` kehte hain.

Dono seemaayein pahunchi jaati hain: `low` `1, 2, ..., n` se aur `high` `n` sabse bade numbers `10^9 - n + 1, ..., 10^9` se.

Observations:

- **Har jawab `low` aur `high` ke beech hai.** Bahar jawab `-1` hai.
- **Andar hilne ki jagah hai.** Sorted kram me har ticket `i` `i` se lekar `10^9 - (n - i)` tak kahin bhi baith sakta hai, jab tak kram strict rahe.
- **`low` 2^31 se aage ja sakta hai.** `n = 10^5` ke liye `low = 5000050000`. Product `n(n + 1)` lagbhag 10^10 hai.
- **`high` lagbhag 10^14 ho sakta hai,** aur `s` 2 · 10^14 tak ho sakta hai, har `high` se upar.

### Brute force

Search ka sabse seedha tareeka hai badhte ticket numbers ek ek karke aazmaana: `b[1]` chuno, phir `b[2] > b[1]`, aur aage, aur sum sahi hone par ruko.

```
search(k, lo, rem):            // k tickets left, each > lo - 1, total rem
    if k == 0: return rem == 0
    for v = lo to rem:
        if v * k > rem: stop   // the k tickets left are all at least v
        if search(k - 1, v + 1, rem - v): return found
    return not found
```

Ye chhote totals ke liye sahi hai, aur hamara `brute.py` ise `s ≤ 300` par use karta hai. Par ticket numbers 10^9 tak jaate hain, to asli test me akele `v` ke loop me 10^9 tak kadam hain, aur 10^9 se neeche ke `n` alag numbers chunne ke tareeke behisaab hain. Bade `s` ke liye brute ek doosra simple idea use karta hai: tickets sabse chhote se upar chuno, har baar wo sabse chhota number jo baaki tickets ko baaki total tak pahunchne de. Isse wo jawab milta hai jo sorted kram me sabse pehle aata hai, jo hamare se alag hai, aur checker dono accept karta hai.

### Optimal

Sabse chhote jawab `1, 2, ..., n` se shuru karo, jiska total `low` hai. Hume abhi `extra = s - low` jodna hai. Ab extra ko tickets me **upar se** dhakelo:

- Ticket `n` 10^9 tak ja sakta hai. Use jitna le sake utna do: `min(extra, 10^9 - n)`.
- Ticket `n - 1` `10^9 - 1` tak ja sakta hai. Use `min(extra, 10^9 - 1 - (n - 1))` do, jo extra bacha hai usme se.
- Aam taur par ticket `i` `10^9 - (n - i)` tak ja sakta hai, aur use bache hue me se `min(extra, 10^9 - (n - i) - i)` milta hai.
- Extra 0 hote hi ruk jao.

```
a[i] = i for every i
extra = s - low
for i = n down to 1, while extra > 0:
    add = min(extra, CAP - (n - i) - a[i])
    a[i] += add
    extra -= add
```

Chalo teesra sample, `n = 3, s = 2999999997`, shuru se chalaate hain. `low = 6`, to `extra = 2999999991`.

- `i = 3`: jagah `10^9 - 0 - 3 = 999999997`. Poori jodo: `a[3] = 1000000000`, extra `1999999994`.
- `i = 2`: jagah `10^9 - 1 - 2 = 999999997`. Jodo: `a[2] = 999999999`, extra `999999997`.
- `i = 1`: jagah `10^9 - 2 - 1 = 999999997`. Jodo: `a[1] = 999999998`, extra 0.

Tickets `999999998 999999999 1000000000` hain, 3 sabse bade numbers, jaisa `s = high` par hona chahiye.

**Ye valid kyun hai?** Ant me 3 cheezein sach honi chahiye.

- **Har ticket 1 se 10^9 tak hai.** Ticket `i` `i ≥ 1` se shuru hota hai aur kabhi `10^9 - (n - i) ≤ 10^9` se aage nahi jaata.
- **Tickets alag hain.** Ant me tickets aise dikhte hain: sabse neeche wale chhue nahi gaye, `1, 2, ..., j - 1`; ticket `j` thoda badha ho sakta hai; `j` ke upar ke tickets sab apni caps `10^9 - (n - i)` par hain. Bina chhue wale har kadam 1 se badhte hain. Ticket `j` kam se kam `j` hai, to `j - 1` se upar, aur zyada se zyada apni cap `10^9 - (n - j)`, jo agli cap `10^9 - (n - j - 1)` se neeche hai. Caps har kadam 1 se badhti hain. To poori list strictly badhti hai, aur khaas taur par sab alag hain.
- **Sum `s` hai.** Hum kul milakar theek `extra` jodte hain, jab tak jagah kaafi ho. Saare tickets ki kul jagah `high - low` hai, aur `extra = s - low ≤ high - low` kyunki `s ≤ high`. To loop ka extra hamesha tickets khatam hone se pehle khatam hota hai.

Yahi aakhri point is baat ka proof bhi hai ki **`low` se `high` tak har `s` possible hai**. To jawab theek tab `-1` hai jab `s < low` ya `s > high`, aur checker yahi 2 formule use karta hai.

Ab galat raaste.

Pehla hai **cap bhoolna**: sirf `s ≥ low` check karo, phir `1, 2, ..., n - 1` aur `s - (n - 1)n / 2` print karo. Teesre sample par ye `1 2 2999999994` print karta hai. **Ye galat jawab deta hai!** Aakhri ticket lagbhag 3 · 10^9 hai. Ye aasaan problem ka hal hai, aur seekh ye hai ki statement ki har limit padho: value par cap ka matlab aam taur par total par bhi upar ki seema hai.

Doosra hai **galat upar ki seema** `n · 10^9`. Ye bhool jaata hai ki tickets alag hone chahiye. `n = 2, s = 2000000000` ke liye ye maanta hai ki jawab hai; phir construction dono tickets ko unki caps tak bharta hai, `999999999 1000000000`, aur total 1 kam reh jaata hai. Sudhaar hai `0 + 1 + ... + (n - 1)` ghatana, wo gaps jo alag tickets ko cap ke neeche chahiye.

Teesra hai **sirf aakhri ticket badhana**. Ye tab tak chalta hai jab tak extra 1 ticket me samaaye, aur jab nahi samaata, to `-1` print karta hai. Teesre sample par ye `-1` print karta hai jabki jawab hai. Apne construction ke atak jaane par `-1` print karna kabhi proof nahi hai. Extra ko kai tickets par phailana padega, aur upar se bharna sabse simple tareeka hai.

Chautha hai **32-bit overflow**. C++ ya Java me `int n = 100000` ke saath `n * (n + 1) / 2` overflow hota hai: `n * (n + 1)` lagbhag 10^10 hai. Result ghoomkar ek chhota number ban jaata hai, lagbhag 7 · 10^8, aur phir seemaayein aur extra sab galat. `n`, `s`, `low`, `high` aur tickets ke liye `long long` (C++) ya `long` (Java) use karo.

**Checker kaise likhoge?** `n` aur `s` padho, `low` aur `high` kaafi bade integers me nikaalo, aur tay karo ki jawab hai ya nahi. Agar nahi, to sirf `-1` accept karo. Agar haan, to `n` tokens padho, check karo ki har ek 1 se 10^9 tak ka number hai, dohraav pakadne ke liye unhe ek set me daalo, unhe jodo, aur sum ko `s` se milaao. Jawab hone par `-1` reject karo, aur ant me extra tokens reject karo. Dhyaan do ki checker ko khud kabhi jawab nahi banana padta; wo sirf seemaayein aur 4 niyam check karta hai.

**C++: seemaayein `long long` me, phir upar se bharo.**

```cpp
const long long CAP = 1000000000LL;
long long n, s;
cin >> n >> s;
long long low = n * (n + 1) / 2;
long long high = n * CAP - n * (n - 1) / 2;
if (s < low || s > high) { out += "-1\n"; continue; }
vector<long long> a(n + 1);
for (int i = 1; i <= n; i++) a[i] = i;
long long extra = s - low;
for (long long i = n; extra > 0; i--) {
    long long add = min(extra, CAP - (n - i) - a[i]);
    a[i] += add;
    extra -= add;
}
```

**Java: wahi `long` ke saath.**

```java
final long CAP = 1000000000L;
long n = in.nextLong(), s = in.nextLong();
long low = n * (n + 1) / 2;
long high = n * CAP - n * (n - 1) / 2;
if (s < low || s > high) { out.append("-1\n"); continue; }
int m = (int) n;
long[] a = new long[m + 1];
for (int i = 1; i <= m; i++) a[i] = i;
long extra = s - low;
for (int i = m; extra > 0; i--) {
    long add = Math.min(extra, CAP - (n - i) - a[i]);
    a[i] += add;
    extra -= add;
}
```

Java me `n` ko `long` ki tarah padhna jaan boojhkar hai: tab `n * (n + 1)` bina kisi cast ke 64 bits me calculate hota hai.

Loop ki speed par ek aakhri check. Ye har test me zyada se zyada `n` baar chalta hai, kyunki har chakkar ya to poora extra khatam karta hai ya 1 ticket ko uski cap tak bharta hai, aur tickets sirf `n` hain. Sabse bure case me, `s = high`, saare `n` tickets apni caps tak pahunchte hain. Poori file me ye zyada se zyada 10^5 chakkar hain. Output string banane ka kharch loop jitna hi hai, to poora program jawab ke kul size me linear hai. Koi chhupa quadratic kadam nahi, jaise ticket ko har baar 1 se badhana: wo 1 test ke liye 10^14 tak kadam lega.

## Code likho

Pehle sanity checks:

- Kya `n`, `s`, `low`, `high`, `extra` aur tickets sab 64-bit hain?
- Kya `high` `n · 10^9 - n(n - 1) / 2` hai, `n · 10^9` nahi?
- Kya ticket `i` `10^9 - (n - i)` par rukta hai, taaki upar ke tickets alag rahein?
- Kya loop extra 0 hone par rukta hai?
- Kya `-1` sirf tab print hota hai jab `s` `[low, high]` se bahar ho?

[[code-tabs]]

Saare 5 programs 2 seemaayein nikaalte hain, unke bahar `-1` print karte hain, aur warna `1..n` se shuru karke extra upar se bharte hain. JavaScript numbers 2^53 tak, lagbhag 9 · 10^15, exact hain, to 2 · 10^14 tak ke totals wahan safe hain.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain: `(3, 10)`, `(2, 2)` aur `(3, 2999999997)`.

[[visual:fill-dry-run]]

Pehle test ko sirf 4 extra chahiye, sab ticket 3 par. Doosra `low = 3` se neeche hai, to `-1`. Teesra theek `high` hai, to teeno, yaani 3, tickets upar se neeche apni caps tak jaate hain.

**Time complexity:** har test O(n): shuru me `n` tickets aur zyada se zyada `n` badhotari. Poori file O(total of n).

**Space complexity:** 1 test ke tickets ke liye O(n).

Dilchasp observations:

- **Value par cap total par upar ki seema banati hai.** Seema `n` sabse bade allowed values ka jod hai, cap ka `n` guna nahi.
- **Seemaon ke beech har total pahunch me hai.** Upar-se-bharo construction ise saabit karta hai, 1 ticket ek baar me.
- **Ek sire se bharna** ek standard construction tukda hai: sire wale (extreme) jawab se shuru karo aur farak ko ek taraf dhakelo jab tak wo khatam na ho.
- **Output lamba ho sakta hai.** 10 digit ke 10^5 numbers 1 MB se zyada hain, isliye hamare sabse bade tests bahut se tickets chhote rakhte hain.

Humne kaise test kiya:

- Brute force ne har chhota test jaancha, `s ≤ 300` par exhaustive search ke saath aur warna sabse-chhota-pehle build ke saath.
- Bahut se `n` ke liye `s = low`, `low - 1`, `high` aur `high + 1` dono seemaayein theek test karte hain.
- `n = 2, s = 2000000000` aur uske saathi `n · 10^9` wali seema pakadte hain.
- 1 se 3 tickets ke saath 10^9 aur 2 · 10^9 ke beech ke totals "sirf aakhri ticket" aur chhooti cap pakadte hain.
- `low` ke theek neeche aur usi par `s` ke saath `n = 10^5` 32-bit `n(n + 1) / 2` pakadta hai.
- `s = high` ke saath `n = 7 · 10^4` sabse bada output banata hai, lagbhag 770 KB.

Aam galtiyan:

- Cap 10^9 bhoolkar sab aakhri ticket par rakhna.
- `n · 10^9` ko upar ki seema maanna.
- Extra 1 ticket me na samaaye to `-1` print karna.
- `n(n + 1) / 2` ya `n · 10^9` ko 32 bits me nikaalna.
- Ye sochna ki jawab sample jaisa dikhna chahiye, jaise sorted, ya 1 se shuru.

Is chapter ki judi problems: `no-fixed-point-order` (chapter ka pehla construction), `spaced-ones-string` (ginti se ek seema, phir ek sire se bharna) aur `zero-sum-distinct-values` (alag alag numbers, is baar 0 sum ke saath).

Interview follow-ups:

- **Agar tickets 1 se 10^9 ki jagah `L` se `R` tak hon?** Wahi idea: `low` hai `L + (L + 1) + ... + (L + n - 1)`, `high` hai `R + (R - 1) + ... + (R - n + 1)`, aur tum usi tarah upar se bharte ho.
- **Agar aisa jawab chahiye jiska sabse bada ticket jitna ho sake chhota ho?** Tab extra barabar phailao: har ticket `extra / n` se badhao aur baaki upar ke tickets ko 1 ek karke do.
- **Agar tickets ka alag hona zaroori na ho?** Tab seemaayein `n` aur `n · 10^9` hain, aur koi bhi bantwara chalta hai, jaise jitna ho sake barabar.
- **Agar di hui list me se theek `n` tickets use karne hon?** Ye subset-sum problem hai, jo bahut mushkil hai aur iska koi simple formula nahi.
- **Apne construction ko saare chhote cases par kaise check karoge?** Ise har `n ≤ 6` aur har `s ≤ 300` ke liye brute force ke against, checker ke through, chalao.

**Revision card:** `[1, 10^9]` me `n` alag numbers jinka sum `s`: theek tab possible jab `n(n + 1)/2 ≤ s ≤ n · 10^9 - n(n - 1)/2`; `1..n` se shuru karo, ticket `i` ko upar se `10^9 - (n - i)` tak badhao; har jagah 64-bit.

**Jab problem har value par cap lagaaye, to total par upar ki seema dhoondho, use banakar saabit karo ki 2 seemaon ke beech sab pahunch me hai, aur apne jawab ko sample nahi, checker ko jaanchne do.**
