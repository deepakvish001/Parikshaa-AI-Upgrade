## Samasya

**`n` poles sorted poori positions `p[1] < ... < p[n]` par khade hain. Tum poori positions par zyada se zyada `k` naye poles jod sakte ho. 2 padosi poles ke beech ke sabse lambe gap ki sabse chhoti mumkin lambai print karo.**

```
Input:
4 3
0 30 100 120

Output:
24
```

Gaps 30, 70 aur 20 hain. Agar koi gap 24 se lamba nahi ho sakta, to 30 wale gap ko 1 naya pole chahiye (24 par, bachta hai 24 + 6), 70 wale gap ko 2 (54 aur 78 par, bachta hai 24 + 24 + 22), aur 20 wale gap ko koi nahi. Ye theek 3 poles hain. 23 ki limit ko 1 + 3 + 0 = 4 poles chahiye, jo bahut zyada hain. To jawab 24 hai.

## Samasya samjho

Turant code par mat koodo. Statement chhota hai, par isme ek classic shakal chhupi hai: **maximum ko minimise karo.** Hum chunte hain ki naye poles kahan jaayein, aur humein sabse bure gap se parkha jaata hai. Chalo hisse ek-ek karke lete hain.

- **Input:** strictly badhti positions par `n` purane poles, aur ek number `k`.
- **Hum kya kar sakte hain:** `k` tak naye poles jodna, har ek poori position par. "Tak" zaroori hai: hum kam bhi jod sakte hain, 0 bhi.
- **Humein kis se parkha jaata hai:** jodne ke baad, 2 padosi poles ke beech ka har gap dekho, purana ho ya naya, aur sabse lamba lo.
- **Output:** wo sabse lamba gap kitna chhota ho sakta hai.

Sirf gaps maayne rakhte hain, positions nahi. To pehla kadam positions ko `n - 1` gaps me badalna hai: `g[i] = p[i + 1] - p[i]`. Sample 1 deta hai `g = 30, 70, 20`. Naya pole hamesha 1 gap ke andar girta hai aur use 2 me todta hai. `p[1]` se pehle ya `p[n]` ke baad ka pole sirf sadak ke kinaare ek naya gap jodta hai aur kisi ko chhota nahi karta, to wo kabhi madad nahi karta.

**Ye "maximum ko minimise karo" problem kyun hai?** Hum kai faisle control karte hain (har pole kahan jaaye), aur result 1 sabse buri value (sabse lamba gap) se parkha jaata hai. Is shakal ke problems me shayad hi koi seedha formula hota hai, kyunki faisle badalne par sabse buri value ek gap se doosre par chali jaati hai. Par lagbhag hamesha doosri disha me ek aasan sawaal hota hai: "agar sabse buri value zyada se zyada `x` ho sakti hai, to uski keemat kya hai?" Is chapter ka sabak isi sawaal ke baare me hai.

> **Note:** Interview me poochho "kya naye poles poori positions par hone chahiye?" aur "kya mujhe saare `k` use karne hain?" Agar positions fractions ho saktin, to jawab bhi fraction ho sakta tha. Agar saare `k` use karne padte, to bahut bada `k` poles ko aisi jagah dhakel sakta tha jahan jagah hi nahi. Yahan dono jawab dostana hain: poori positions, aur zyada se zyada `k`.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and p[1..n] -> gaps g[i] = p[i+1] - p[i] -> smallest x such that every gap can be cut to <= x with <= k poles -> print x
```

### Input ke sawaal

- Kitne poles? **2 se 10^5 tak,** to hamesha kam se kam 1 gap hai.
- Kya 2 poles ek jagah khade ho sakte hain? **Nahi.** Positions strictly badhti hain, to har gap kam se kam 1 hai.
- Positions kitni badi? **0 se 2 · 10^9 tak.** Ek gap lagbhag `2 · 10^9` ho sakta hai.
- `k` kitna bada? **0 se 2 · 10^9 tak.** Ye 0 ho sakta hai, aur jitna hum kabhi use kar sakein usse kaafi zyada bhi.

### Output ke sawaal

- Kya hamesha jawab hai? **Haan.** 0 naye poles ke saath sabse lamba gap sabse bada purana gap hai, aur wo allowed hai.
- Sabse chhota mumkin jawab kya hai? **1.** Poles poori positions par khade hain, to 2 alag poles kam se kam 1 door hain.
- Kya numbers 32 bits me aate hain? Positions aur gaps bas aa jaate hain: `2 · 10^9`, `2,147,483,647` se neeche hai. **Par `lo + hi` nahi aata:** `2 · 10^9` ke paas ki 2 values jodkar lagbhag `4 · 10^9` banti hain. Ye theek wahi `mid` overflow hai jiski chapter ne chetavni di thi, to hum `long long` / `long` aur `mid = lo + (hi - lo) / 2` use karte hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples haath se dekhte hain.

**Example 1:** Sample 1, `p = 0 30 100 120`, `k = 3` → `24`.

**Kyun ye example?** Saare poles sabse lambe gap me nahi jaate: 2, 70 wale gap me jaate hain aur 1, 30 wale gap me. Jawab 24 kisi gap ka saaf hissa nahi hai, aur kate hue gap ka aakhri tukda (6 aur 22) limit se chhota hai. Ye itna chhota hai ki haath se hal ho jaaye.

**Example 2:** Sample 2, `p = 5 6 20`, `k = 0` → `14`.

**Kyun ye example?** `k = 0` par kuch nahi badal sakta, to jawab bas sabse bada gap hai. Ye check karta hai ki search apni range ke bilkul upar wale sire par khatam ho sake.

**Example 3:** Sample 3, `p = 1 10`, `k = 1000` → `1`.

**Kyun ye example?** `k` zaroorat se kaafi zyada hai. 8 poles hi har gap ko 1 bana dete hain, aur gap 1 se chhota nahi ho sakta. Ye range ka neeche wala siraa check karta hai aur ye ki "zyada se zyada `k`" sambhla jaaye.

**Example 4:** `p = 0 10 20`, `k = 2` → `5`.

**Kyun ye example?** Dono gaps 10 hain aur jawab 5 unhe theek-theek baant deta hai. 10 ke gap ko zyada se zyada 5 ke tukdon me kaatne ke liye sirf 1 pole chahiye, 5 par. Laparwaah ginti kehti hai `10 / 5 = 2` poles. Ye example use pakadta hai.

Chalo pehle gap se shuru karte hain aur haath se ginte hain. Example 1 ko limit `x = 24` ke saath lo:

- Gap 1, `g = 30`: 0 se, pehla tukda 24 tak ja sakta hai, to 24 par pole lagao. 24 se 30 tak 6 hai, theek. **1 pole.**
- Gap 2, `g = 70`: 30 se, poles 54 aur 78 par; 78 se 100 tak 22 hai. **2 poles.**
- Gap 3, `g = 20`: pehle se zyada se zyada 24. **0 poles.**
- Kul `1 + 2 + 0 = 3 ≤ 3`. **24 kaam karta hai.**

Ab `x = 23`:

- `g = 30`: 23 par pole, phir 7 bacha. **1 pole.**
- `g = 70`: 53, 76, 99 par poles, phir 1 bacha. **3 poles.** (2 poles 3 tukde banaate, aur zyada se zyada 23 ke 3 tukde zyada se zyada 69 < 70 dhakte hain.)
- `g = 20`: **0.**
- Kul `4 > 3`. **23 fail hota hai.**

Observations:

- **Gaps ek doosre se azaad hain.** Naya pole sirf us gap ko badalta hai jisme wo girta hai. To limit `x` ke liye chahiye poles gaps par ek jod hain.
- **Limit `x` ke liye lambai `g` ke 1 gap ko `ceil(g / x) - 1` poles chahiye.** `c` poles ke saath gap `c + 1` tukde ban jaata hai jinka jod `g` hai, to koi tukda kam se kam `g / (c + 1)` hai. Saare tukde `x` me tabhi aate hain jab `(c + 1) · x ≥ g`, to `c ≥ ceil(g / x) - 1`. Aur itne kaafi hain: left sire se poles `x, 2x, 3x, ...` par lagao. Kyunki `x` poora number hai, har pole poori position par hai.
- **Integer division me, `ceil(g / x) - 1 = (g - 1) / x`.** Check: `g = 30, x = 24` deta hai `29 / 24 = 1`; `g = 70, x = 23` deta hai `69 / 23 = 3`; `g = 10, x = 5` deta hai `9 / 5 = 1`.
- **Badi limit ko kabhi zyada poles nahi chahiye.** `x` badhne par `(g - 1) / x` sirf ghat sakta hai.

**Pehle ek galat raasta.** Ek natural plan: "har naya pole abhi ke sabse lambe gap ke beech me lagao". Example 1 par: sabse lamba gap 70 hai, use 35 aur 35 me todo. Ab sabse lamba 35 hai, use 17 aur 18 me todo. Phir doosra 35, 17 aur 18 me. Gaps ab 30, 17, 18, 17, 18, 20 hain, aur sabse lamba 30 hai. **Lekin ye galat jawab hai!** Jawab 24 hai. Aadha karne ne saare 3 poles 70 wale gap me daal diye. 70 ko ek saath 3 tukdon me kaatna (24 + 24 + 22) sirf 2 poles maangta hai, aur teesra phir 30 wale gap ko chhota karta hai, jo behtar hai. **Seekh: `c` poles wala gap ant me `c + 1` barabar hisson me sabse achha kat-ta hai; aadha karke har baar 1 pole tay karna buri katai pakki kar deta hai.**

**Doosra galat raasta.** Ginti ke liye `g / x` poles likhne ka man karta hai: "24 ke tukdon wale 70 ke gap ko `70 / 24 = 2` chahiye". 70 ke liye ye sahi hai, par Example 4 par `x = 5` ke saath 10 ka gap `10 / 5 = 2` deta hai, jabki 5 par 1 pole kaafi hai. 10 ke 2 gaps ke saath, `g / x` `x = 5` ke liye 4 poles kehta hai, `k = 2` se zyada, to wo 5 ki jagah 6 jawab deta hai. **Lekin ye galat jawab hai!** **Seekh: pehle tukde gino (`ceil(g / x)`), phir poles tukdon se 1 kam hain. Integer division me ye `(g - 1) / x` hai, `g / x` nahi.**

### Brute force

Seedha tareeka har limit ko sabse chhoti se try karta hai:

```
for x = 1, 2, 3, ...:
    need = sum over gaps of (g - 1) / x
    if need <= k: print x and stop
```

Ye saaf sahi hai: pehla `x` jo fit ho wahi sabse chhota hai. Ye hamesha rukta hai, kyunki `x = max gap` par ginti 0 hai.

Ye kitna dheema hai? Har ginti O(n) hai. Jawab `2 · 10^9` ke kareeb ho sakta hai: socho 10^5 poles 0, 1, 2, ... par sate hue aur 1 aakhri pole door `2 · 10^9` par, `k = 0` ke saath. Tab loop lagbhag `2 · 10^9` baar chalta hai, `2 · 10^9 · 10^5 = 2 · 10^14` steps. Kaafi chhote jawab bhi ise 1 second ki limit ke liye bahut dheema banaate hain.

Barbaadi kahan hai? Hum har `x` ke liye poochhte hain "kya `x` kaam karta hai?", par jawab `no, no, ..., no, yes, yes, ...` hain: ek baar koi limit kaam kare, to har badi limit kaam karti hai. Aisi list me hum pehle `yes` ke liye binary search karte hain.

### Optimal

Hum answer par binary search karte hain.

**Decision sawaal.** "Kya zyada se zyada `k` naye poles se har gap ko zyada se zyada `x` lamba banaya ja sakta hai?" Ise `ok(x)` kaho. Observations se, `ok(x)` wahi hai jo `need(x) ≤ k`, jahan

```
need(x) = sum over all gaps g of (g - 1) / x
```

**Ye monotone kyun hai.** Agar limit `x` zyada se zyada `k` poles se mil sakti hai, to limit `x + 1` bhi: wahi poles zyada se zyada `x` ke gaps dete hain, jo zyada se zyada `x + 1` bhi hain. Formula me, har gap ke liye `(g - 1) / (x + 1) ≤ (g - 1) / x`, to `need(x + 1) ≤ need(x) ≤ k`. To `ok` hai false, false, ..., false, true, true, ... aur jawab pehla true hai.

**O(n) me check.** Gaps par 1 pass, `(g - 1) / x` jodte hue. Har gap apne aap gina jaata hai, jo iske peeche ka greedy idea bhi hai: gap ke andar pole jitna late ho sake utna lagao, pichhle se `x` baad, aur tum kabhi zaroorat se zyada poles use nahi karte. Jod `k` paar karte hi hum rok dete hain: "≤ k?" ka jawab pehle hi na hai.

**lo aur hi chunna.**

- `lo = 1`: koi gap 1 se chhota nahi ho sakta, kyunki poles alag poori positions par khade hain. To 1 se neeche koi `x` kaam nahi kar sakta, aur `x = 0` to 0 se divide bhi karega.
- `hi = max gap`: us limit par har gap pehle se fit hai, `need = 0 ≤ k`. To `ok(hi)` hamesha true hai aur jawab kabhi usse upar nahi.

Jawab hamesha hai, to `ans` `hi` se shuru ho sakta hai.

**Gap ke andar poles `x` ki doori par lagana sabse achha kyun hai?** Socho 1 gap par uske left pole se chal rahe ho. Pehla tukda zyada se zyada `x` lamba ho sakta hai, to pehla naya pole left pole se zyada se zyada `x` baad khada hona chahiye. Use theek `x` par lagana use jitna right ja sake utna le jaata hai, aur zyada right wala pole dhakne ke liye kabhi zyada sadak nahi chhodta. Koi bhi doosri kaam karne wali placement, pole dar pole, in positions par khiskaayi ja sakti hai bina koi tukda tode aur bina pole jode. Ye aam "jitna late ho sake" greedy argument hai, aur isi wajah se ginti `(g - 1) / x` sirf kaafi nahi balki sabse kam bhi hai.

**Mushkil test par numbers kaise dikhte hain?** 10^5 poles `0, 1, 2, ..., 99998` par lo aur aakhri `2 · 10^9` par, `k = 0` ke saath. Aakhri ko chhod kar har gap 1 hai, aur aakhri `2 · 10^9 - 99998 = 1999900002` hai. Kuch joda nahi ja sakta, to jawab wahi aakhri gap hai. Search `lo = 1` aur `hi = 1999900002` se shuru hoti hai, pehle lagbhag `10^9` probe karti hai, fail hoti hai, `lo` upar le jaati hai, aur aadha karti rehti hai: kul 31 probes. Brute force jawab tak pahunchne se pehle `x` ki lagbhag `2 · 10^9` values test karta.

**Overflow ke baare me.** Gaps `int` me aate hain, par `lo` aur `hi` dono `2 · 10^9` ke paas ho sakte hain. Tab `(lo + hi) / 2` 2 numbers ko lagbhag `4 · 10^9` tak jodta hai, jo `2,147,483,647` se aage hai. Java me `int` bina error ke ghoom kar negative number ban jaata hai, aur `mid` negative ho jaata hai. C++ me ye undefined behaviour hai. Upar wale mushkil test par pehla probe `mid = 999950001` hai, aur wo fail hota hai, to `lo = 999950002` aur `hi = 1999900002`. Inka jod `2999850004` hai. 32-bit `int` me ye ghoom kar `-1295117292` banta hai, to `(lo + hi) / 2` `-647558646` hai, ek negative "limit". Tab har `(g - 1) / mid` 0 ya negative hai, ginti bahut chhoti dikhti hai, aur program khushi se ek negative gap print karta hai. `mid = lo + (hi - lo) / 2` ke saath jod kabhi banta hi nahi: `hi - lo` zyada se zyada `hi` hai. Hum ginti bhi 64 bits me rakhte hain. Yahan ye zyada se zyada lagbhag `2 · 10^9` hai, par `k` par jaldi rukne wala 64-bit jod ek aisi aadat hai jo kabhi nuksaan nahi karti.

**Search,** module ke template ke saath, "first true":

```
lo = 1, hi = max gap, ans = hi
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if need(mid) <= k: ans = mid, hi = mid - 1
    else:              lo = mid + 1
print ans
```

**C++.**

```cpp
long long need(long long x) {
    long long c = 0;
    for (long long g : gaps) {
        c += (g - 1) / x;
        if (c > k) return c;
    }
    return c;
}

long long lo = 1, hi = mx, ans = mx;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (need(mid) <= k) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

**Java.**

```java
static long need(long x) {
    long c = 0;
    for (long g : gaps) {
        c += (g - 1) / x;
        if (c > k) return c;
    }
    return c;
}

long lo = 1, hi = mx, ans = mx;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (need(mid) <= k) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

`gaps` me `n - 1` gaps hain aur `mx` unme sabse bada hai.

Chalo Example 1 par search chalate hain: gaps 30, 70, 20, `k = 3`, to `lo = 1`, `hi = 70`.

| lo | hi | mid | need(mid) | ok? | aage |
|---|---|---|---|---|---|
| 1 | 70 | 35 | 0 + 1 + 0 = 1 | yes | ans = 35, hi = 34 |
| 1 | 34 | 17 | 1 + 4 + 1 = 6 | no | lo = 18 |
| 18 | 34 | 26 | 1 + 2 + 0 = 3 | yes | ans = 26, hi = 25 |
| 18 | 25 | 21 | 1 + 3 + 0 = 4 | no | lo = 22 |
| 22 | 25 | 23 | 1 + 3 + 0 = 4 | no | lo = 24 |
| 24 | 25 | 24 | 1 + 2 + 0 = 3 | yes | ans = 24, hi = 23 |

Ab `lo = 24 > hi = 23`, aur `ans = 24`, jaisa haath ki ginti ne kaha. 70 values ki range ke liye 6 checks.

Aur Example 4, gaps 10 aur 10, `k = 2`, `hi = 10`: `mid = 5` deta hai `9 / 5 + 9 / 5 = 2 ≤ 2`, yes; `mid = 2` deta hai `4 + 4 = 8`, no; `mid = 3` deta hai `3 + 3 = 6`, no; `mid = 4` deta hai `2 + 2 = 4`, no. Jawab 5 hai. `g / x` wali ginti `mid = 5` par `2 + 2 = 4` kehti aur use reject kar deti.

**Complexity ke dabbe.** Brute force O(answer · n) hai. Behtar? Sorting ki zaroorat nahi, input pehle se sorted hai, aur humein sirf gaps chahiye. Ek heap agla pole us gap ko de sakta hai jiske tukde abhi sabse lambe hain, `ceil(g / (c + 1))`, aur wo greedy asal me sahi hai, par wo har baar 1 pole lagata hai: `2 · 10^9` tak heap steps. Range ka O(log) matlab binary search, aur humare paas ek monotone haan/na sawaal hai. To keemat hai **log(range) × check**: `log2(2 · 10^9) ≈ 31` checks, har ek O(n).

> **Note:** Is chapter ke har problem me template wahi rehta hai: closed `[lo, hi]`, `while (lo <= hi)`, true par `ans` save. Half-open version (`while (lo < hi)`, true par `hi = mid`, false par `lo = mid + 1`) bhi yahan pehla true dhoondhta hai, kyunki jawab hamesha hai, par 1 program me dono form milana hi off-by-one bugs ka janm hai.

## Code likho

Agar ginti ka formula aur table saaf hain, to code chhota hai. Pehle sanity checks:

- Kya gaps `i` = 1 se `n - 1` tak `p[i + 1] - p[i]` hain, yaani `n - 1` gaps?
- Kya ginti `(g - 1) / x` hai, `g / x` nahi?
- Kya `lo = 1` hai, taaki `x` kabhi 0 na ho?
- Kya `hi` sabse bada gap hai, aur kya `ans` wahin se shuru hota hai?
- Kya `mid = lo + (hi - lo) / 2` hai, `lo`, `hi`, `mid` 64 bits me?
- Kya ginti `k` paar karte hi rukti hai?

**Input size ke baare me.** 10 digits tak ki 10^5 positions ek megabyte se zyada hoti, to 10^5 poles wale hamare sabse bade tests chhoti positions use karte hain, aur `2 · 10^9` ke paas ki positions wale tests me kam poles hain ya unme se zyaadatar chhote rakhe gaye hain. Code ko farak nahi padta, par input phir bhi fast I/O se padha jaata hai.

**Brute force ke khilaaf test karo.** Ek chhota script jo 50 tak ki random sorted positions aur random `k` banata hai, dono programs chalata hai aur pehle farak par rukta hai, `g / x` wali galti kuch hi koshishon me pakad leta hai: random gaps aksar jawab se divide hote hain. Ye `lo = 0` ko 1 jawab wale kisi bhi test par turant pakadta hai. Ye `int` `mid` ko nahi pakadta, kyunki chhote tests me `lo + hi` chhota hai. Uske liye jaan-boojh kar `2 · 10^9` ke paas ke gap wala test chahiye, isiliye hidden tests me aise kai hain.

[[code-tabs]]

C++, Java aur C versions gaps ek baar banaate hain aur jaldi rukne wali ginti ke saath wahi closed binary search chalate hain. Python gaps par ek generator jodta hai, `10^5` divisions ke lagbhag 31 pass. JavaScript me har value `2^53` se neeche ka poora number hai, to `Math.floor((g - 1) / x)` exact hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum `lo`, `hi`, probe `mid`, use chahiye poles `c`, aur ab tak ka sabse achha jawab dekhte hain.

[[visual:new-poles-dry-run]]

Search 35, 17, 26, 21, 23 aur 24 try karti hai, aur us sabse chhoti limit par khatam hoti hai jise zyada se zyada 3 poles chahiye: 24.

**Time complexity:** har check `n - 1` gaps par 1 pass hai, O(n), aur binary search lagbhag `log2(max gap) ≤ 31` checks karti hai. To time complexity O(n · log(max gap)) hai, `n = 10^5` ke liye lagbhag `3 · 10^6` simple steps.

**Space complexity:** gaps ke liye O(n).

Dilchasp observations:

- **Maximum ko minimise karna ek ginti ban jaata hai.** "Sabse bura gap kitna chhota ho sakta hai?" badal kar "limit `x` ki keemat kitne poles hai?" ban gaya, jo har gap par 1 division hai.
- **Azaad hisse check ko aasan banaate hain.** Pole sirf apne gap par asar karta hai, to keemat ek seedha jod hai.
- **Ginti exact hai, andaaza nahi.** `(g - 1) / x` ek lower bound bhi hai (tukdon ko `g` dhakna hai) aur pahunch me bhi (`x` ki doori par poles).
- **Barabar katai baar-baar aadha karne se behtar hai.** 1 gap me `c` poles ka sabse achha use `c + 1` lagbhag barabar tukde hain, jahan aadha karna hamesha nahi pahunch paata.
- **`mid` overflow yahan asli hai.** Har number `int` me aata hai, par jod `lo + hi` nahi.
- **Jawab aksar kisi gap ko tukdon ki poori ginti se baantne par nahi aata.** Sample 1 me 24 wo sabse chhoti limit hai jo 3 poles afford kar sakte hain, `ceil(70 / 3) = 24` se tay, jabki 30 wala gap bas saath chalta hai. Binary search aisi values dhoondhti hai bina humein andaaza lagaaye ki kaunsa gap jawab tay karta hai.

Humne kaise test kiya:

- Brute force (har `x`, poles 1 by 1 lagate hue) saare chhote tests check karta hai.
- Wo gaps jinhe jawab theek baantta hai (barabar gaps 2, 3, 4 ya 5 hisson me kate) `g / x` ko pakadte hain.
- Jin tests ka jawab 1 hai (bahut bada `k`) wo `lo = 0` se shuru hone wali search se 0 se divide karwaate hain.
- `2 · 10^9` ke kareeb 1 gap aur `k = 0` ya 1 wale tests `lo + hi` ko `2^31 - 1` ke paar dhakelte hain aur `int` `mid` ko pakadte hain; 10^5 poles ke saath ye har `x` wale loop ko bhi pakadte hain.
- `k = 0` range ka upar wala siraa check karta hai, aur pehle se 1 wale gaps check karte hain ki extra poles kuch nahi badalte.

Aam galtiyan:

- Har gap ke liye `g / x` poles ginna.
- `lo = 0` se shuru karna aur 0 se divide karna.
- 32 bits me `mid = (lo + hi) / 2`.
- Gaps ki jagah positions use karna, ya `n - 1` ki jagah `n` gaps banana.
- Sabse lambe gap ko greedy tareeke se aadha karna.
- Bhool jaana ki `k` "zyada se zyada" hai, aur saare `k` poles lagane ki koshish karna.

Is chapter ke related problems: `chapter-split-for-k-readers` (sabse bada block minimise karo, greedy check wala ek aur "maximum ko minimise karo"), `sweet-boxes-split-k-times` (sabse bada chhota karne ke liye boxes zyada se zyada `k` baar todo: alag kahani ke saath wahi ginti) aur `stall-spacing-for-cows` (ulta pattern, "minimum ko maximise karo" gap).

Interview follow-ups:

- **Agar naya pole kisi bhi real position par khada ho sake to?** Tab `c` poles wala gap `g` theek barabar hisson `g / (c + 1)` me kat sakta hai. Jawab in values me sabse chhoti hai jo pahunch me ho; reals par binary search, ya fractions `g / m` par search.
- **Agar positions sorted na hon to?** Pehle unhe sort karo, O(n log n), phir wahi tareeka.
- **Agar alag gaps me poles ki keemat alag ho (pathreela hissa 2 ka padta hai)?** Check ek weighted jod ban jaata hai `cost[i] · (g[i] - 1) / x ≤ budget`. Ye phir bhi monotone hai.
- **Agar ye bhi print karna ho ki naye poles kahan jaate hain?** `x` milne ke baad unhe har gap me `p[i] + x, p[i] + 2x, ...` par lagao; ye `need(x) ≤ k` poles use karta hai.
- **Agar sadak ek ring ho, to aakhri pole pehle ka bhi padosi ho?** 1 aur gap jodo, `L` lambai ki ring ke liye `L - p[n] + p[1]`, aur `n` gaps par wahi search chalao.
- **Agar `k` chhota ho, jaise 10?** Tab heap greedy, har baar 1 pole sabse lambe tukdon wale gap ko, O(k log n) hai aur wo bhi theek hai. Chunne se pehle limits ke baare me poochho.

**Revision card:** decision "kya zyada se zyada `k` poles se har gap zyada se zyada `x` ho sakta hai?"; monotone kyunki badi limit ko kabhi zyada poles nahi chahiye; gap `g` ko `(g - 1) / x` chahiye; lo = 1, hi = max gap; first true; 64-bit, `mid = lo + (hi - lo) / 2`; O(n log(max gap)).

**Kisi maximum ko minimise karne ke liye ek limit tay karo, gino ki us limit ki keemat kya hai, aur binary search ko wo sabse chhoti limit dhoondhne do jo tum afford kar sako.**
