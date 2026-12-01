## Samasya

**`n` dukaanon ki zaroorat `a[1..n]` aur `t` bags diye hain. Wo sabse chhota poora bag size `p` dhoondho jisme `ceil(a[1] / p) + ... + ceil(a[n] / p) ≤ t` ho, aur use us bags ginti ke saath print karo. Agar koi size kaam nahi karta, to `-1` print karo.**

```
Input:
4 9
13 5 20 8

Output:
7 8
```

7 kilo ke bags ke saath dukaanon ko `ceil(13/7) = 2`, `ceil(5/7) = 1`, `ceil(20/7) = 3` aur `ceil(8/7) = 2` bags milte hain: kul 8, aur stock me 9 hain. 6 kilo ke bags ke saath unhe 3, 1, 4 aur 2 milte hain, yaani 10: bahut zyada. To jawab size 7 hai, 8 bags ke saath.

## Samasya samjho

Turant code par mat koodo. Pehle dekhte hain ki **1 bag size ki keemat kya hai**.

Fixed size `p` ke liye, jis dukaan ko `x` kilo chahiye wo `x / p` poore bags bharti hai, aur agar kuch bachta hai, to 1 aur bag jo sirf aadha bhara hai. To use `ceil(x / p)` bags milte hain. Bags kabhi share nahi hote, to dukaanein seedhe jud jaati hain:

```
bags(p) = ceil(a[1] / p) + ceil(a[2] / p) + ... + ceil(a[n] / p)
```

Size `p` tab **kaafi** hai jab `bags(p) ≤ t`. Integer code me `ceil(x / p)` hai `(x + p - 1) / p`. 13 kilo aur `p = 7` ke liye: `(13 + 6) / 7 = 19 / 7 = 2`. Sahi.

Ab wo sawaal jo is problem ko seedhe search se alag banata hai: **kya aisa ho sakta hai ki koi size kaafi na ho?** Sabse bade mumkin bag ke baare me socho. `p` kitna bhi bada ho, har dukaan ko ab bhi kam se kam 1 bag chahiye, kyunki har dukaan ko kam se kam 1 kilo chahiye. To har `p` ke liye `bags(p) ≥ n`. Agar `t < n`, to kuch kaam nahi karta, aur jawab `-1` hai. Agar `t ≥ n`, to size `p = max(a)` har dukaan ko theek 1 bag deta hai, to `bags = n ≤ t`: jawab maujood hai.

To problem 2 hisson me bant-ti hai:

- **`t < n`:** `-1` print karo, koi search nahi.
- **`t ≥ n`:** 1 aur `max(a)` ke beech sabse chhota kaafi size dhoondho, aur use uski bags ginti ke saath print karo.

Solution ka dhaancha, use jaanne se pehle:

```
if t < n: print -1
else: for a size p: bags(p) = sum of ceil(a[i] / p) -> compare with t -> find the smallest p that passes -> print p and bags(p)
```

### Input ke baare me sawaal

- Kitni dukaanein? **1 se 5 · 10^4 tak.**
- Ek dukaan ko kitna chahiye? **1 se 10^12 kilo tak.** Ye 32-bit `int` (lagbhag 2.1 · 10^9) se bahar hai. Zarooratein C++ me `long long` aur Java me `long` me padho.
- Kitne bags? **1 se 10^18 tak.** Ye bhi 64-bit.
- `bags(p)` kitna bada ho sakta hai? **`p = 1` par ye saari zarooraton ka total hai, 5 · 10^4 · 10^12 = 5 · 10^16 tak.** Ye 64 bits me aaraam se fit hota hai (limit lagbhag 9.2 · 10^18 hai), par kisi chhote type me nahi.

### Output ke baare me sawaal

- `-1` kab hai? **Theek tab jab `t < n`.**
- Warna kya print karte hain? **2 numbers: `p`, phir `bags(p)`.** Ginti print kiye gaye size ki hai, kisi aur aazmaaye gaye size ki nahi.
- Kya kai outputs sahi ho sakte hain? **Nahi.** Sabse chhota size unique hai, aur uski ginti tay hai.

JavaScript me normal number sirf 2^53 tak exact hai, lagbhag 9 · 10^15. Hamari values 10^18 tak jaati hain, to JavaScript solution `BigInt` use karta hai.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 4, t = 9`, zarooratein `13 5 20 8` → `7 8`.

**Kyun ye example?** Jawab 1 se 20 ki range ke beech me hai, aur jawab par ginti, 8, `t` se neeche hai. Ye dikhata hai ki hum size ki asli ginti print karte hain, `t` nahi. Isme ek dukaan bhi hai, 5 kilo wali, jiski zaroorat bag se chhoti hai.

**Example 2:** `n = 3, t = 2`, zarooratein `4 4 4` → `-1`.

**Kyun ye example?** 3 dukaanein aur 2 bags: har dukaan ko 1 bahut bada bag bhi 3 maangta hai. Ye wo case hai jahan binary search shuru hi nahi hona chahiye, kyunki range me kahin bhi "yes" nahi hai.

**Example 3:** `n = 2, t = 10^12`, zarooratein `999999999999` aur `10^12` → `2 1000000000000`.

**Kyun ye example?** Zarooratein aur `t` 64-bit numbers hain, aur size 1 par ginti, 1999999999999, `int` se bahut bahar hai. Jo program inhe `int` me padhta hai wo crash hota hai ya kachra padhta hai.

Example 1 par size 1 se shuru karte hain aur bags haath se ginte hain:

| size `p` | bags per shop | `bags(p)` | at most 9? |
|---|---|---|---|
| 1 | 13, 5, 20, 8 | 46 | no |
| 3 | 5, 2, 7, 3 | 17 | no |
| 5 | 3, 1, 4, 2 | 10 | no |
| 6 | 3, 1, 4, 2 | 10 | no |
| 7 | 2, 1, 3, 2 | 8 | **yes** |
| 10 | 2, 1, 2, 1 | 6 | yes |
| 20 | 1, 1, 1, 1 | 4 | yes |

Aakhri column padhta hai **no, ..., no, yes, ..., yes**. Ye bhi dekho ki sizes 5 aur 6 same ginti deti hain, 10. Ginti har step par nahi girti; bas kabhi badhti nahi.

Observations:

- **`p` badhne par `bags(p)` kabhi nahi badhta.** Har dukaan ka `ceil(x / p)` sirf waisa reh sakta hai ya chhota ho sakta hai.
- **`bags(p)` kabhi `n` se neeche nahi hota.** `-1` case yahin se aata hai.
- **Range 1 se `max(a)` hai.** `max(a)` se upar har dukaan ke paas pehle se 1 bag hai, to bada size kuch nahi badalta.
- **1 size check karne me `n` steps lagte hain.**

### Brute force

Seedha tareeka, `-1` test ke baad, sizes ko order me aazmata hai:

```
if t < n: print -1
p = 1
while bags(p) > t:
    p = p + 1
print p, bags(p)
```

Ye saaf sahi hai, aur zyada se zyada `max(a)` par rukta hai. Par `max(a)` 10^12 ho sakta hai. Har size par `n = 5 · 10^4` dukaanon ke saath worst case `10^12 · 5 · 10^4 = 5 · 10^16` steps hai, saalon ka computing. Hamara `brute.py` sirf chhote tests par chalta hai.

### Optimal

Sawaal ko **decision question** me badlo: **"Agar har bag `p` kilo rakhe, to kya `t` bags kaafi hain?"** Ye 1 pass hai: `(a[i] + p - 1) / p` jodo aur `t` se compare karo.

**Ye monotone kyun hai?** Maan lo size `p` kaafi hai. Size `p + 1` ke saath har dukaan ka aakhri bag thoda zyada rakhta hai, aur kisi dukaan ko pehle se zyada bags nahi chahiye ho sakte: `ceil(x / (p + 1)) ≤ ceil(x / p)`. Saari dukaanon par jodne se `bags(p + 1) ≤ bags(p) ≤ t`. To `p + 1` bhi kaafi hai. Seedhe shabdon me: **agar chhote bags kaafi hain, to bade bags bhi kaafi hain.** To 1 se `max(a)` tak `p` ke liye jawab `false, ..., false, true, ..., true` hain, aur hume **first true** chahiye.

**`lo` aur `hi` chunna.** `-1` test ke baad hum jaante hain ki `t ≥ n`. `lo = 1`, sabse chhota mumkin bag; `t` bada ho to ye jawab ho sakta hai. `hi = max(a)`, kyunki us size ke saath har dukaan ko theek 1 bag milta hai, `bags = n ≤ t`, to `hi` kaafi hai; `t = n` hone par ye jawab ho sakta hai. Hum `ans = hi` se shuru karte hain.

`-1` test search se **pehle** kyun hona chahiye? Kyunki search maan kar chalta hai ki `hi` kaam karta hai. Agar `t < n`, to range me kuch kaam nahi karta, loop kabhi naya `ans` nahi rakhta, aur wo `ans = max(a)` ke saath khatam hota, ek aisa size jo kaafi nahi hai. Search pehla "yes" tabhi dhoondh sakta hai jab koi "yes" ho.

Chapter ke template ke saath:

```
if t < n: print -1, stop
lo = 1, hi = max(a), ans = max(a)
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if bags(mid) <= t:      // mid is enough: remember it, try smaller bags
        ans = mid
        hi = mid - 1
    else:                   // mid is too small: the answer is bigger
        lo = mid + 1
print ans, bags(ans)
```

Example 1 ko shuru se chalate hain. `t = 9 ≥ n = 4`, to hum `lo = 1, hi = 20` ke saath search karte hain:

- `mid = 1 + (20 - 1) / 2 = 10`. Bags 2 + 1 + 2 + 1 = 6 ≤ 9. Kaafi: `ans = 10`, `hi = 9`.
- `mid = 1 + (9 - 1) / 2 = 5`. Bags 3 + 1 + 4 + 2 = 10 > 9. Bahut chhota: `lo = 6`.
- `mid = 6 + (9 - 6) / 2 = 7`. Bags 2 + 1 + 3 + 2 = 8 ≤ 9. Kaafi: `ans = 7`, `hi = 6`.
- `mid = 6`. Bags 3 + 1 + 4 + 2 = 10 > 9. Bahut chhota: `lo = 7`.
- `lo = 7 > hi = 6`: ruko. `bags(7) = 8`, to hum `7 8` print karte hain.

10^12 sizes ki range ke liye loop lagbhag 40 baar chalta hai, kyunki 2^40 lagbhag 10^12 hai.

**Ye sahi kyun hai?** `lo` se neeche ke sizes bahut chhote hain ye pata hai, `hi` se upar ke sizes kaafi hain ye pata hai, aur `ans` ab tak dekha gaya sabse chhota kaafi size hai. End me `lo = hi + 1`, to pehla kaafi size `lo` hai, jo humne `ans` me rakha aakhri hai. Phir 1 aur pass uski ginti deta hai.

Example 3 ko bhi follow karte hain, kyunki uske numbers bade hain. Yahan `t = 10^12 ≥ n = 2`, to hum `lo = 1`, `hi = 10^12` search karte hain. Pehla `mid` lagbhag 5 · 10^11 hai, aur bags 2 + 1 = 3 hain, `t` se bahut neeche. To `hi` `mid` ke theek neeche gir jaata hai, aur yahi baar baar hota hai: har check ko bas kuch hi bags chahiye, aur range chhote sizes ki taraf aadhi hoti jaati hai. Lagbhag 40 baar aadha karne ke baad range neeche tak pahunchti hai. `mid = 2` par bags 500000000000 + 500000000000 = 10^12 hain, theek `t`: kaafi. `mid = 1` par wo 1999999999999 hain: bahut zyada. To jawab 2 hai, 10^12 bags ke saath. Dhyaan do ki jo ginti hum print karte hain wo 13 digits ka number hai. Agar ginti `int` me rakhi jaati, to size sahi hone par bhi wo galat hoti.

Isse ye bhi dikhta hai ki ginti end me dobara kyun nikaali jaati hai. Search ke dauraan humne sirf `ans`, yaani size, rakha. `ans` par ginti 1 aur pass hai, jiski keemat `n` steps hai, search ke 40 checks ke saamne kuch nahi.

Ab lalchaane wale galat mod.

Pehla `-1` bhoolna hai. Statement use bilkul end me batata hai, aur search "hamesha kuch dhoondh leta hai". Example 2 par search sizes 1 se 4 aazmata hai, koi kaafi nahi, aur program `4 3` print karta hai, jaise 4 kilo ke bags 3 bags ke saath kaam karte hon. **Par ye galat jawab deta hai!** Stock me sirf 2 bags hain. Seekh: **pehle "yes" ke liye binary search karne se pehle saabit karo ki koi "yes" hai**, aur us case ko sambhaalo jahan koi nahi.

Doosra galat mod neeche round karna hai. `x / p` 7 kilo ke bags me 13 kilo ko 1 bag deta hai, aur bache 6 kilo gayab ho jaate hain. Gintiyan bahut chhoti aati hain, aur bahut chhota size kaafi lagta hai. Bacha hissa hamesha poora bag leta hai.

Teesra galat mod ginti ka type hai. Java me zarooratein `nextLong()` se padhna, safe mehsoos karna, aur phir `int bags = 0` likhna aasaan hai. Chhote sizes par ginti 10^13 ya zyada ho sakti hai. `int` ghoom kar 2^31 se neeche ki kisi value par aa jaata hai, aur agar `t` usse bada hai, to size "kaafi hai". `long` use karo, aur ginti `t` paar hote hi jodna band karo: tab ginti `t + 10^12` se zyada kabhi nahi badhti, aur bekaar size jaldi reject ho jaata hai.

> **Note:** Pehle "yes" ke liye binary search chupchaap maan leta hai ki range ki aakhri value "yes" hai. Yahan ye sirf tab sach hai jab `t ≥ n`. Har baar jab tum loop se pehle `ans = hi` rakhte ho, khud se poochho: **kya main jaanta hoon ki `hi` kaam karta hai?** Agar jawab "hamesha nahi" hai, to wahi tumhara `-1` case hai.

**C++: `-1` test, capped ginti, aur search.**

```cpp
long long bagsAt(const vector<long long>& a, long long p, long long t) {
    long long total = 0;
    for (long long x : a) {
        total += (x + p - 1) / p;
        if (total > t) return total;
    }
    return total;
}

if (t < n) {
    cout << -1 << "\n";
    return 0;
}
long long lo = 1, hi = *max_element(a.begin(), a.end());
long long ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (bagsAt(a, mid, t) <= t) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
cout << ans << " " << bagsAt(a, ans, t) << "\n";
```

**Java: wahi `long` ke saath.**

```java
static long bagsAt(long[] a, long p, long t) {
    long total = 0;
    for (long x : a) {
        total += (x + p - 1) / p;
        if (total > t) return total;
    }
    return total;
}

if (t < n) {
    System.out.println(-1);
    return;
}
long lo = 1, hi = top;
long ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (bagsAt(a, mid, t) <= t) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
System.out.println(ans + " " + bagsAt(a, ans, t));
```

Jawab par ginti zyada se zyada `t` hai, to jaldi rukna aakhri ginti ko kabhi chhota nahi karta: `bagsAt(a, ans, t)` bags ki exact ginti hai. `x + p - 1` 2 · 10^12 se neeche hai, aur `total` `t ≤ 10^18` se zyada se zyada 10^12 upar rukta hai, to wo lagbhag 9.2 · 10^18 ki 64-bit limit se kaafi neeche rehta hai.

## Code likho

Pehle sanity checks:

- Kya `t` aur har `a[i]` 64-bit numbers ki tarah padhe jaate hain?
- Kya `-1` test `t < n` hai, search se pehle?
- Kya ginti `(x + p - 1) / p` hai, 64 bits me, `t` paar hote hi rukti hui?
- Kya range `lo = 1`, `hi = max(a)` hai, `ans = hi` ke saath?
- Kya tum `ans` aur `bags(ans)` print karte ho, print kiye gaye size ki ginti?

[[code-tabs]]

Saare 5 programs pehle `t < n` sambhaalte hain, phir `1..max(a)` me 64-bit, jaldi rukne wali ginti ke saath pehle kaafi size ke liye binary search karte hain, aur size ko uski exact ginti ke saath print karte hain. JavaScript har value ke liye `BigInt` use karta hai, kyunki 10^18 2^53 se bahar hai. Java `In` reader aur `nextLong()` se padhta hai.

## Jaancho aur seekho

Code ko Example 1 par chalaate hain aur sizes ko sikudte dekhte hain.

[[visual:rice-bag-dry-run]]

Size 10 kaafi hai, 5 nahi, 7 kaafi hai, 6 nahi. Range 7 par band hoti hai, aur 1 aur ginti 8 bags deti hai.

**Time complexity:** O(n · log(max(a))): **log(range) × 1 check ki keemat**. Range 10^12 tak hai, to lagbhag 40 checks, har ek `n ≤ 5 · 10^4` dukaanon ka 1 pass: lagbhag 2 · 10^6 steps. `-1` test O(1) hai.

**Space complexity:** zarooraton ke liye O(n).

Dilchasp observations:

- **Ginti par ek lower bound `-1` case deta hai.** Size jo bhi ho, ginti kam se kam `n` hai.
- **`hi` "yes" hona chahiye.** First-true template ko upar ek pakka "yes" chahiye. `-1` test hi iski guarantee deta hai.
- **Sapaat hisse theek hain.** Sizes 5 aur 6 same ginti dete hain; search ko sirf "kabhi nahi badhta" chahiye, "hamesha girta hai" nahi.
- **Wahi print karo jo sawaal maangta hai.** Jawab par ginti, `t` nahi, aakhri `mid` ki ginti nahi.
- **Pehle read se hi 64 bits.** `t`, zarooratein aur ginti sab 2^31 paar karte hain.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya, `-1` cases bhi.
- `t < n` wale tests, `t = 1` se `t = n - 1` tak, gayab `-1` pakadte hain.
- Jin tests me neeche round karna chhota size accept karta hai, wo `x / p` pakadte hain.
- 2^31 se upar `t` aur usse kaafi upar gintiyon wale tests `int` ginti pakadte hain.
- Generated tests `t` ko kisi size ki theek ginti par, aur usse 1 neeche, rakhte hain, to jawab boundary par baithta hai.
- `t = n` wale tests jawab ko `max(a)` banate hain; bade `t` wale tests use 1 banate hain, 5 · 10^16 tak ki ginti ke saath.

Aam galtiyan:

- `-1` case bhoolna, ya `t < n` ki jagah `t <= n` test karna (`t = n` ke saath jawab hai: `max(a)`).
- `a[i]` ya `t` ko `int` me padhna.
- Neeche round karna.
- Jawab par ginti ki jagah `t`, ya aakhri `mid` ki ginti print karna.
- `ceil` ke liye `double` use karna: 10^12 par rounding galat taraf ja sakti hai.

Is chapter ke related problems: `mango-eating-speed-for-guests` (wahi upar round ki hui ginti, jahan `h ≥ n` ka vaada hai to jawab hamesha hai), `tempo-capacity-in-d-days` (ek greedy ginti jahan lower bound `max(w)` hai) aur `chapter-split-for-k-readers` (sabse bada block chhota karo aur split print karo).

Interview follow-ups:

- **Agar har dukaan apna bag size chun sakti to?** Tab dukaanein alag alag hain, aur sawaal poori tarah badal jaata hai; search karne ke liye koi ek `p` nahi.
- **Agar hume sabse bada `p` chahiye jisme kam se kam `t` bags lagen to?** Tab `p` badhne par "yes" "no" ban jaata hai: ye "last true" search hai, `ans = mid; lo = mid + 1` ke saath.
- **Agar `t` ki `q` alag values hon to?** Har query apna search hai, har ek O(n · log(max a)). Bahut queries ke saath zarooratein sort karo aur prefix counts se har check tez karo.
- **Agar bags dukaanon ke beech share ho sakte to?** Tab ginti bas `ceil(sum / p)` hai, aur jawab `ceil(sum / t)` hai, search ki zaroorat nahi.
- **Sirf 32-bit integers wali language me 64-bit overflow se kaise bachoge?** Ginti `t` paar hote hi roko, aur dhyaan se compare karo; par asli fix ek chauda type hai.

**Revision card:** `-1` theek tab jab `t < n`; decision question "kya size `p` ke `t` bags kaafi hain?"; `bags(p) = Σ (a[i] + p - 1) / p`; monotone kyunki bada bag kabhi zyada bags nahi maangta; `lo = 1`, `hi = max(a)` ("yes" sirf isliye kyunki `t ≥ n`); first true; `ans` aur `bags(ans)` print karo; har jagah 64-bit.

**Pehle "yes" ke liye binary search utna hi accha hai jitna ye vaada ki koi "yes" maujood hai: wo vaada dhoondho, aur jab wo toote, to search se pehle -1 jawab do.**
