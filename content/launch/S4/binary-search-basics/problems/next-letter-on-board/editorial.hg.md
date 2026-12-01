## Samasya

**Alphabetical order me `n` rack labels `s` diye hain (repeats allowed) aur `q` parchi letters. Har parchi `c` ke liye wo pehla label print karo jo `c` ke strictly baad aata hai. Agar koi nahi aata, to ghoom kar pehle rack ka label print karo.**

```
Input:
5 2
bddgk
dk

Output:
gb
```

Parchi `d` ke liye `d` label wale 2 racks nahi ginte, kyunki `d` `d` ke **baad** nahi hai. `d` ke baad pehla label `g` hai. Parchi `k` ke liye `k` ke baad kuch nahi aata, to kitaab ghoom kar pehle rack par jaati hai, jiska label `b` hai.

## Samasya samjho

Turant code par mat koodo. Pehle saaf bolte hain ki parchi kis rack par jaati hai, kyunki statement ke 2 chhote shabd sab kuch tay karte hain: "strictly" aur "ghoom kar".

Labels `s` **alphabetical order** me hain, aur ek hi letter lagaatar kai racks par aa sakta hai. Parchi letter `c` ke liye hum wo **pehla** rack dhoondhte hain jiska label `c` se **strictly bada** ho. Barabar kaafi nahi. Agar aisa rack hai, to uska label print karte hain. Agar nahi, to **pehle rack** ka label print karte hain, 0-based string me `s[0]`.

Wo details jo output tay karti hain:

- **Strictly baad.** `c` label wala rack khud chhoot jaata hai, aur usse pehle ke saare racks bhi.
- **Repeats jawab nahi badalte.** Agar 3 racks par `g` hai, to kitaab unme pehle par jaati hai, aur label dono haalat me `g` hai. Hum letter print karte hain, rack number nahi.
- **Ghoomna pehle rack ke label par jaata hai, letter `a` par nahi.** Agar pehla rack `b` hai, to ghoomi hui parchi `b` print karti hai.
- **Parchi ka letter kisi rack par ho, ye zaroori nahi.** Labels `bddgk` ke saath `a` `b` par jaata hai.
- **Saare jawab 1 line par jaate hain,** bina spaces ke.

Hal ka dhaancha, hal jaanne se pehle:

```
read s and t -> for each slip c: first label > c, or s[0] if none -> print all answers on 1 line
```

### Input ke baare me sawaal

- Kitne racks? **1 se 2 · 10^5 tak.**
- Kitni parchiyan? **1 se 2 · 10^5 tak.**
- Kaunse letters? **Sirf `a` se `z`,** dono strings me.
- Kya labels sorted hain? **Haan, alphabetical order me, repeats ke saath.**

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Agar `c` ke baad kuch nahi aata, to ghoomna `s[0]` deta hai.
- Kya jawab `c` ke barabar ho sakta hai? **Sirf ghoomne se,** jab har label `c` ya usse chhota ho aur pehla label `c` ho. Sample 3 ye dikhata hai.
- Output kaise likha jaata hai? **`q` letters ki 1 line.**

Ye jawab code ko shape dete hain: ek strict comparison, ek "kya `c` ke baad kuch nahi?" check, aur letter-letter karke bani ek string.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** labels `bddgk`, parchiyan `dk` → `gb`.

**Kyun ye example?** Parchi `d` 2 racks par hai, to ye "strictly baad" test karti hai: jawab `g` hai, `d` nahi. Parchi `k` aakhri label hai, to ye ghoomna test karti hai. Yahi neeche hamara dry run bhi hai.

**Example 2:** labels `acx`, parchiyan `abwxz` → `ccxaa`.

**Kyun ye example?** `b` kisi rack par nahi, aur `c` par jaata hai. `x` aur `z` dono ghoomte hain. Yahan pehla rack `a` hai, to jo hal letter `a` par ghoomta hai wo is example ko kismat se pass kar leta hai.

**Example 3:** labels `mmmm`, parchiyan `alm` → `mmm`.

**Kyun ye example?** Har rack ka label same hai. `a` aur `l` normal tareeke se `m` par jaate hain, aur `m` ghoomne se `m` paata hai. Jo hal `a` par ghoomta hai wo `mma` print karta hai. Jo hal barabar labels maan leta hai wo bhi `m` ke liye `m` print karta hai, par galat wajah se; Example 1 use pakadta hai.

Index 0 se shuru karte hain aur Example 1 ki parchi `d` dheeme tareeke se karte hain, rack dar rack:

- Index 0: `b`. `d` ke baad nahi.
- Index 1: `d`. Barabar, `d` ke baad nahi.
- Index 2: `d`. Barabar, `d` ke baad nahi.
- Index 3: `g`. **`d` ke baad. Ruko: jawab `g` hai.**

Parchi `k` ke liye: `b`, `d`, `d`, `g` `k` ke baad nahi hain, aur index 4 par `k` barabar hai. Hum bina jawab ke line ke aakhir tak pahunchte hain, to ghoomte hain: `s[0] = b`.

Ab har rack ke neeche likhte hain ki kya uska label parchi letter ke baad aata hai. Parchi `d` ke liye:

```
index i:        0    1    2    3    4
label s[i]:     b    d    d    g    k
s[i] > 'd' ?:   no   no   no  yes  yes
```

Kyunki labels sorted hain, jawab **2 blocks** hain: pehle sirf "no", phir sirf "yes". Ek baar koi label `d` ke baad aa gaya, to har agla label kam se kam utna bada hai, to wo bhi `d` ke baad hai. Jawab **pehle "yes"** wala label hai. Agar koi "yes" hai hi nahi, to hum ghoomte hain.

Observations:

- **Kisi bhi parchi letter `c` ke liye "`s[i] > c`" false, ..., false, true, ..., true hai.** Binary search ko yahi shape chahiye.
- **Pehla true index wahi hai jise library `c` ka upper bound kehti hai.** Ye wo jagah hai jahan `c` jaata agar use saare barabar letters ke baad insert karte.
- **"Koi true index nahi" hi ghoomna hai.** Search ko koi rack nahi milta, uska jawab "koi nahi" par rehta hai, aur wahi `s[0]` print karne ka ishaara hai.
- **Repeats ki koi keemat nahi.** `d` label wale 1000 racks ki line lagaatar 1000 "no" hain, aur search kuch nazaron me unke upar se kood jaata hai.
- **Sirf 26 alag parchi letters hain.** Kai parchiyan dohraati hain. Is par hum aakhir me lautenge.

> **Note:** "`x` se bada pehla element" aur "kam se kam `x` wala pehla element" alag searches hain. Pehla upper bound hai, doosra lower bound. Code me farq sirf test me `>` aur `>=` ka hai, aur repeated values ke saath wo alag jawab dete hain.

### Brute force

Seedha tareeka wahi karta hai jo humne haath se kiya, har parchi ke liye.

```
for each slip c:
    answer = s[0]
    for i = 0 to n - 1:
        if s[i] > c: answer = s[i], stop
    print answer
```

Ye saaf taur par sahi hai: ye racks ko order me check karta hai, to `c` ke baad jo pehla label milta hai wahi pehla hai, aur agar koi nahi milta, to `s[0]` ghoomne ke liye pehle se set hai.

Kitna dheema hai? 1 parchi saare `n` racks chal sakti hai: jab bhi jawab aakhir ke paas ho, ya parchi ghoome. `n = 2 · 10^5` racks aur `q = 2 · 10^5` parchiyon ke saath ye `4 · 10^10` comparisons tak hai. Tez C++ bhi har second lagbhag `10^9` simple steps karta hai, to isme lagbhag 40 seconds lagenge. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

### Optimal

Har parchi ke liye hum chapter ke closed template aur ek answer variable se **pehla index `i` jahan `s[i] > c`** dhoondhte hain.

Yahan string 0-based hai, to racks `0..n - 1` hain. **Loop invariant**: `[lo, hi]` ke racks abhi tay nahi hue hain; `lo` ke baayein ke har rack ka label `≤ c` hai, aur `hi` ke daayein ke har rack ka label `> c` hai. `idx` ab tak dekha gaya sabse baayein rack hai jiska label `c` ke baad hai, aur `idx = -1` ka matlab hai "koi label `c` ke baad nahi aata".

Hum `lo = 0`, `hi = n - 1` aur `idx = -1` se shuru karte hain. Har round `mid = lo + (hi - lo) / 2` dekhta hai:

- Agar `s[mid] > c`, to rack `mid` "yes" block me hai. Pehla "yes" `mid` hai ya uske baayein. Hum `idx = mid` bachate hain aur `hi = mid - 1` se aur baayein dekhte hain.
- Warna `s[mid] ≤ c`: rack `mid` aur usse pehle ka har rack "no" block me hai. Hum `lo = mid + 1` karte hain.

Loop tab tak chalta hai jab tak `lo ≤ hi`. Jab wo rukta hai, `idx` pehla "yes" hai, ya -1 agar koi nahi. Phir:

- Agar `idx ≠ -1`, to `s[idx]` print karo.
- Agar `idx = -1`, to ghoomo: `s[0]` print karo.

`mid` hamesha `lo` aur `hi` ke beech hai, to `s[mid]` hamesha asli rack hai. Sirf aakhri kadam `idx = -1` se mil sakta hai, aur wahan hum `s[-1]` padhne ki jagah `s[0]` print karte hain.

Example 1 par chalte hain, labels `bddgk`, `n = 5`.

Parchi `d`:

- `lo = 0`, `hi = 4`, `idx = -1`. `mid = 0 + 4 / 2 = 2`. `s[2] = d`, `d` ke baad nahi. `lo = 3`.
- `lo = 3`, `hi = 4`. `mid = 3 + 1 / 2 = 3`. `s[3] = g`, `d` ke baad. `idx = 3`, `hi = 2`.
- `lo = 3 > hi = 2`. Loop rukta hai. `idx = 3`, to jawab `s[3] = g` hai.

Parchi `k`:

- `lo = 0`, `hi = 4`, `mid = 2`. `s[2] = d`, `k` ke baad nahi. `lo = 3`.
- `lo = 3`, `hi = 4`, `mid = 3`. `s[3] = g`, `k` ke baad nahi. `lo = 4`.
- `lo = 4`, `hi = 4`, `mid = 4`. `s[4] = k`, barabar, `k` ke baad nahi. `lo = 5`.
- `lo = 5 > hi = 4`. `idx` ab bhi -1 hai: `k` ke baad kuch nahi aata, to hum ghoomte hain: `s[0] = b`.

Hum `gb` print karte hain. Dhyaan do ki parchi `d` ki pehli nazar khud `d` label wale rack par giri. "Letter `d`" ka search wahan ruk jaata. Hamara search barabar label ko "no" maanta hai aur daayein chalta rehta hai.

Example 3 tab ghoomna dikhata hai jab har label same ho. `mmmm` par parchi `m` ke liye har nazar `m` dekhti hai, jo `m` ke baad nahi, to `lo` daayein badhta rehta hai jab tak range khaali na ho jaaye aur `idx` ab bhi -1 ho. Hum `s[0] = m` par ghoomte hain.

**Ye sahi kyun hai?** Ek fixed parchi `c` ke liye "`s[i] > c`" racks ke ek pehle block ke liye false hai aur baaki ke liye true, kyunki labels sorted hain. Jab `mid` true hai, uske daayein ka har rack bhi true hai, to `hi = mid - 1` aisa kuch nahi hataata jo pehla true rack ho sake, aur `mid` `idx` me bach jaata hai. Jab `mid` false hai, uske baayein ka har rack bhi false hai, to `lo = mid + 1` sirf false racks hataata hai. Har round kam se kam 1 rack hataata hai, to loop khatam hota hai. Aakhir me `idx` wo aakhri `mid` hai jisne `hi` ko hilaya, jo pehla rack hai jiska label `c` ke baad hai, to `s[idx]` sabse chhota aisa label hai; agar `hi` kabhi nahi hila, to aisa koi label nahi, `idx = -1`, aur theek tabhi rule ghoomne ko kehta hai.

Ab lalchaane wale galat mod.

Pehla hai **`>` ki jagah `>=`**. Ye wo search hai jo hum sabse zyada likhte hain, lower bound, aur ye "`c` se aage pehla label" jaisa lagta hai. Example 3 par ye `mmm` print karta hai, sahi line, kyunki wahan har jawab waise bhi `m` hai. **Par ye galat jawab deta hai!** Example 1 par ye parchi `d` ke liye `d` print karta hai, aur Example 2 par parchi `a` ke liye `a`, kyunki `a` pehle rack par hai. Statement kehta hai "strictly baad", aur `c` ke barabar label `c` ke baad nahi hai. Seekh: statement ka comparison shabd padho, "baad" ya "kam se kam", aur test me theek wahi operator rakho.

Doosra galat mod hai **ghoomna bhoolna** aur seedha `s[idx]` print karna. Zyaadatar parchiyon ka jawab hota hai, to code kai tests par theek dikhta hai. Par jab koi label `c` ke baad nahi aata, `idx = -1`, aur `s[-1]` shuruaat se 1 pehle hai. Java me ye `ArrayIndexOutOfBoundsException` phenkta hai aur program crash hota hai; C++ me ye undefined behaviour hai aur wahan jo bhi byte pada ho wo print hota hai. Seekh: jab `ans` apni "koi nahi" value par reh sakta hai, to loop ke baad ke code ko uske liye ek line chahiye.

Teesra galat mod hai **letter `a` par ghoomna**. "Pehle letter par ghoom jao" alphabet jaisa sunta hai, par statement ka matlab **pehla rack** hai. Example 2 par pehla rack `a` hai, to bug dikhta nahi. Example 3 par pehla rack `m` hai, aur ghoomi hui parchi `a` print karti hai, ek aisa label jo kisi rack par hai hi nahi. Seekh: ghoomna `s[0]` par jaata hai, board ka sabse chhota label, kisi fixed letter par nahi.

> **Note:** Har us search ke liye jo "koi nahi" par khatam ho sakta hai, code se pehle 3 tests likho: sabse chhoti query, aakhri value ke barabar query, aur sabse badi query. Aakhri 2 ko "koi nahi" wala raasta lena chahiye.

> **Note:** Aapko half-open roop bhi mil sakta hai: `lo = 0`, `hi = n`, `while (lo < hi)`, jab `s[mid] > c` to `hi = mid`, warna `lo = mid + 1`; jawab ka index `lo` hai, aur `lo = n` ka matlab "koi nahi". `upper_bound` yahi nikaalta hai. Uska `hi = mid` closed `lo ≤ hi` loop me mat milao, jahan wo kabhi khatam nahi hota.

**Library ka use.** C++ me `upper_bound(s.begin(), s.end(), c)` `c` se bade pehle element ka **iterator** lautata hai. Index ke liye `s.begin()` ghatao, aur ghoomne ke liye use `n` se compare karo. Python me `bisect.bisect_right(s, c)` seedha index lautata hai. Java me `Arrays.binarySearch` yahan sahi tool nahi: repeated values par wo **koi bhi** matching index lautata hai, aur gayab value ke liye `-(insertion point) - 1`, to aapko use decode karna padega aur phir bhi repeats theek karne honge. Search khud likhna, jaise neeche, chhota aur safe hai.

**C++: `c` ke baad pehla label, ghoomne ke saath.**

```cpp
for (char c : t) {
    int lo = 0, hi = n - 1, idx = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (s[mid] > c) { idx = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    ans += (idx != -1 ? s[idx] : s[0]);
}
cout << ans << "\n";
```

Jawab 1 `string` me jamaa hote hain aur aakhir me ek baar print hote hain. Fast I/O ke saath `cout` se `q` alag letters print karna bhi chalta, par 1 write seedha hai.

**Java: `char[]` par wahi search.**

```java
for (char c : t) {
    int lo = 0, hi = n - 1, idx = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (s[mid] > c) { idx = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    ans.append(idx != -1 ? s[idx] : s[0]);
}
System.out.println(ans);
```

Java me `char` values apne codes se compare hoti hain, aur `a` se `z` ke codes badhte hain, to `s[mid] > c` theek "alphabet me baad me aata hai" hai. `StringBuilder` jawab jamaa karta hai, kyunki 2 · 10^5 kadmon ke loop me `String` me jodna har baar use copy karta hai.

## Code likho

Search khud chapter ka template hai. Kaam uske aas-paas ki 3 details me hai. Pehle sanity checks:

- Kya test `s[mid] > c` hai, strict, `>=` nahi?
- Kya `lo`, `hi` aur `idx` 0, `n - 1` aur -1 se shuru hote hain, taaki "`c` ke baad kuch nahi" `idx = -1` chhode?
- True par kya `idx = mid` aur `hi = mid - 1` hai; false par `lo = mid + 1`?
- Jab `idx = -1`, kya hum `s[0]`, pehle rack ka label, print karte hain?
- Kya hum `s[-1]` kabhi nahi padhte?
- Kya jawab jamaa karke 1 line me bina spaces ke print hote hain?

[[code-tabs]]

Saare 5 programs har parchi ke liye wahi search chalaate hain aur jab wo `idx = -1` ke saath khatam ho to `s[0]` par ghoomte hain. Wo 2 strings ko single tokens ki tarah padhte hain, jawab 1 buffer me jamaa karte hain aur use ek baar print karte hain. Java input `In` reader se padhta hai aur output `StringBuilder` me banata hai. Python version har parchi par lagbhag 18 loop rounds karta hai, kul lagbhag 3.6 · 10^6, jo ek second se kaafi kam me chalta hai.

## Jaancho aur seekho

Example 1 par code chalaate hain aur dono searches dekhte hain.

[[visual:rack-label-dry-run]]

Parchi `d` ke liye pehli nazar ek `d` par girti hai aur daayein jaati hai, phir `g` par nazar `idx = 3` bachati hai aur `hi` ko uske neeche kheench leti hai. Parchi `k` ke liye saari 3 nazarein daayein jaati hain, `idx` -1 rehta hai, aur jawab `b` par ghoomta hai.

**Time complexity:** har parchi par O(log n), to saari parchiyon ke liye O(q log n), plus input padhne ke liye O(n + q). `n = q = 2 · 10^5` par ye lagbhag 3.6 · 10^6 kadam hain, brute force ke 4 · 10^10 tak ke saamne.

**Space complexity:** 2 strings aur jawab ki line ke liye O(n + q).

Dilchasp observations:

- **"Pehla bada" upper bound hai.** Ye is chapter ke har search jaisa hi template hai, test me `>` ke saath.
- **Search ka "koi nahi" wala nateeja bhi jaankari hai.** Yahan `idx = -1` ka matlab "ghoom jao" hai.
- **Repeats muft hain.** Barabar labels apne hi letter ke liye sab "no" hain, aur search kuch nazaron me line ke upar se kood jaata hai.
- **Ghoomne ka target data hai, constant nahi.** Wo `s[0]` hai, jo bhi letter ho.
- **Jawab sirf parchi letter par nirbhar hai.** Same letter wali 2 parchiyan hamesha same rack paati hain.

Humne ise kaise test kiya:

- Brute force, har parchi ke liye racks chalte hue, ne har chhota test check kiya.
- Jin tests me parchiyan khud labels se li gayi hain, 1, 2 ya 3 alag letters wale boards aur lambi lines samet, wo `>=` pakadte hain.
- Jin tests me parchiyan aakhri label ya usse baad ki hain, ek mode samet jahan har parchi ghoomti hai, wo `s[-1]` padhne wale version ko crash karte hain.
- Jin tests ka pehla rack `a` nahi hai, ghoomti parchiyon ke saath, wo `a` par ghoomna pakadte hain.
- 1 rack, har rack par 1 letter, aur poore alphabet wale tests range ke sire check karte hain.
- `n = q = 2 · 10^5` wale bade tests limits aur reference ki speed check karte hain.

Aam galtiyan:

- `>=` use karna aur parchi ka letter khud print karna jab wo kisi rack par ho.
- Jab `c` ke baad kuch nahi aata tab `idx = -1` ke saath `s[idx]` padhna.
- `s[0]` ki jagah letter `a` par ghoomna.
- Java me `Arrays.binarySearch` use karna aur repeated labels me se koi random index paana.
- `upper_bound` jo iterator lautata hai usme se `s.begin()` ghatana bhoolna.
- Jawab spaces ke saath ya alag lines par print karna.

Is chapter ke related problems: `best-bid-under-budget` (ulta search: `x` tak ki sabse badi value), `nearest-bus-stop` (ek upper ya lower bound, phir dono padosiyon par nazar), `roll-number-lookup` (kisi value ka seedha search) aur `roll-matches-seat` (nikaali gayi quantity par wahi "pehla true" search).

Interview follow-ups:

- **Sirf 26 alag parchi letters hain. Kya behtar kar sakte ho?** 26 letters me se har ek ka jawab ek baar pehle se nikaal lo, 26 searches se ya labels par 1 walk se, aur phir har parchi ka jawab table lookup se do: kul O(n + q).
- **Agar labels sorted na hon to?** Tab binary search bahar. Har parchi ke liye scan karoge, ya pehle ek copy sort kar sakte ho, ya gin sakte ho ki kaunse letters aate hain aur 26 letters chal sakte ho.
- **Agar label ki jagah rack number chahiye to?** `lo + 1` print karo, ya ghoomne par 1. Repeats ke saath ab "pehla rack" maayne rakhta hai, aur upper bound theek wahi deta hai.
- **Agar order bhi ghoome, yaani `z` ke baad `a` aaye to?** Wo pehle se hai: ghoomne ka rule wahi circular order hai. "`c` se strictly pehle sabse bada label, aakhri rack par ghoomte hue" ke liye test ulat do aur aakhri "yes" dhoondho.
- **Kam se kam `c` wale sabse chhote label ka kya?** `>` ko `>=` me badlo. Wo lower bound hai, wahi search jo pehle galat hal ne galti se likha.

**Revision card:** pehla index jahan `s[i] > c`: `lo = 0`, `hi = n - 1`, `idx = -1`; jab `s[mid] > c` to `idx = mid; hi = mid - 1`, warna `lo = mid + 1` (upper bound); agar `idx = -1` to `s[0]` print karo, warna `s[idx]`; strict `>`, `s[-1]` kabhi mat padho, `a` nahi `s[0]` par ghoomo; har parchi O(log n).

**Har search statement ke 2 chhote shabd padho, "strictly" aur "agar koi nahi": pehla operator chunta hai, doosra chunta hai ki `n` par kya hota hai.**
