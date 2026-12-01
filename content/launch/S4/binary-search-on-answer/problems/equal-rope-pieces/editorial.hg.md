## Samasya

**Rassi ke `n` coil diye hain jinki lambai `L[1..n]` hai, aur ek number `k`. Wo sabse badi poori lambai `x` dhoondho jisme coils ko kaat kar theek lambai `x` ke kam se kam `k` tukde ban sakein. Bacha hua hissa phenk diya jaata hai, tukde jode nahi ja sakte, aur koi coil bina use ke reh sakta hai. Agar koi lambai nahi chalti, to `0` print karo.**

```
Input:
4 9
340 275 410 120

Output:
113
```

`x = 113` ke saath coils `3 + 2 + 3 + 1 = 9` tukde dete hain, jo theek kaafi hai. `x = 114` ke saath wo `2 + 2 + 3 + 1 = 8` dete hain, ek kam. To 113 sabse lambi rassi hai jo Gopal use kar sakta hai.

## Samasya samjho

Thoda ruk kar kahaani ko ek ginti ke sawaal ki tarah padhte hain. Gopal saari rassiyon ke liye **ek** lambai `x` chunta hai. Phir har coil alag se kat-ta hai: lambai `L` ka coil `L / x` tukde deta hai (poori division, baaki tukda scrap hai). Saare coils ke tukde jode jaate hain. Agar total kam se kam `k` hai, to lambai `x` **chalti hai**.

Sawaal ye hai: **sabse badi `x` kaunsi hai jo chalti hai?**

Ye raha Sample 1, kuch lambaiyon ke liye:

| x | 340 / x | 275 / x | 410 / x | 120 / x | pieces | works for k = 9? |
|---|---|---|---|---|---|---|
| 100 | 3 | 2 | 4 | 1 | 10 | yes |
| 113 | 3 | 2 | 3 | 1 | 9 | yes |
| 114 | 2 | 2 | 3 | 1 | 8 | no |
| 127 | 2 | 2 | 3 | 0 | 7 | no |

Do cheezein abhi se dikhti hain. Row dar row, jaise `x` badhta hai, koi coil pehle se zyada tukde nahi deta. Aur 120 wala coil `x = 127` par poori tarah bahar ho jaata hai: `x` se chhota coil 0 tukde deta hai, aur ye allowed hai. Gopal ko har coil use karna zaroori nahi.

> **Note:** Scrap maayne rakhta hai. 4 coils milkar 1145 cm hain, aur `1145 / 9` lagbhag 127 hai. Par `x = 127` par sirf 7 tukde hain, kyunki har coil apna bacha hua hissa barbaad karta hai aur bache hue hisse jode nahi ja sakte. Jawab total lambai divided by `k` nahi hai; wo sirf ek upper limit hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and L[1..n] -> find the largest x with pieces(x) >= k -> print x (or 0)
```

### Input ke sawaal

- Kitne coils? **1 se 10^5 tak.**
- Coil kitna lamba? **1 se 10^9 centimetre tak.** Har coil kam se kam 1 cm ka hai.
- Kitni rassiyan chahiye? **1 se 10^14 tak.** Ye 32-bit `int` me nahi aata, to `k` ko bhi `long long` (C++) ya `long` (Java) me padhna padega.
- Kya coils ki lambai same ho sakti hai? **Haan.** Har coil alag se kat-ta hai.
- Kya coils sorted hain? **Nahi,** aur hume sorted chahiye bhi nahi.

### Output ke sawaal

- Kya print hota hai? **1 number,** centimetre me lambai.
- Sabse bada possible jawab kya hai? **Sabse lamba coil,** jab `k = 1`: `10^9` tak.
- Sabse chhota? **0,** jab coils milkar `k` centimetre se chhote hain. Tab 1 cm ke tukde bhi kam padte hain.
- Tukdon ki ginti kitni badi ho sakti hai? `x = 1` par ginti total lambai hai, `10^5 · 10^9 = 10^14` tak. **To har ginti 64-bit honi chahiye.**

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se hal karte hain.

**Example 1:** Sample 1, coils `340 275 410 120`, `k = 9` → `113`.

**Kyun ye example?** Jawab, 113, koi "accha" number nahi hai, aur ye wahin ke paas hai jahan ginti 9 se 8 par girti hai. Isme ek coil (120) bhi hai jo jawab par sirf 1 tukda deta hai aur thoda upar jaate hi koi nahi. Ye dikhata hai ki hal ko theek aakhri lambai dhoondhni hai, uske aas paas kuch nahi.

**Example 2:** coils `2 3 4`, `k = 10` → `0`.

**Kyun ye example?** Total lambai 9 cm hai, 10 se kam. 1 cm ke tukde bhi kaafi nahi. Ye "koi jawab nahi" wala case hai, aur ye check karta hai ki hal 0 print kar sake aur ye na maane ki 1 hamesha chalta hai.

**Example 3:** coils `6 100`, `k = 2` → `50`.

**Kyun ye example?** Jawab sabse chhote coil se lamba hai. 6 wala coil kabhi use nahi hota. Bahut log sochte hain "har coil ko ek tukda dena hi hai, to `x` zyada se zyada sabse chhota coil hai", aur ye example us soch ko turant tod deta hai.

**Example 4:** coils `7 7 7 7 7`, `k = 6` → `3`.

**Kyun ye example?** `x = 7` ke saath har coil 1 tukda deta hai, kul 5. Coils se ek rassi zyada ka matlab hai ki kisi coil ko 2 tukde dene padenge, aur kyunki saare coils barabar hain, har coil 2 deta hai, to `x ≤ 3`. `x = 4` par har coil ka bacha hua 3 cm barbaad hota hai. Chhote numbers, par saaf tasveer ki scrap lambai kaise khaata hai.

Chalo Example 1 ko haath se dheeme tareeke se karte hain: upar se lambaiyan try karo aur neeche chalo.

- `x = 410`: sirf 410 wala coil ek tukda deta hai. 1 tukda. Kam.
- `x = 340`: 340 1 deta hai, 410 1 deta hai. 2 tukde.
- `x = 205`: `1 + 1 + 2 + 0 = 4`.
- `x = 137`: `2 + 2 + 2 + 0 = 6`.
- `x = 127`: `2 + 2 + 3 + 0 = 7`.
- `x = 115`: `2 + 2 + 3 + 1 = 8`.
- `x = 114`: ab bhi 8.
- `x = 113`: `3 + 2 + 3 + 1 = 9`. **Kaafi.** Neeche chalte hue pehli chalne wali lambai hi sabse badi chalne wali lambai hai.

Ye chalta hai, par hum lagbhag 300 lambaiyon se guzre. `10^9` cm tak ke coils ke saath ye walk `10^9` lambaiyon tak hogi, har ek me `10^5` divisions. Hume chalne wali aur na chalne wali lambaiyon ke beech ka "kinaara" dhoondhne ka behtar tareeka chahiye.

Observations:

- **`x` badhne par ginti sirf ghatti hai.** Ek coil ke liye poori division wala `L / x` kabhi nahi badhta jab `x` badhta hai. Aise terms ka jod bhi kabhi nahi badhta.
- **To chalne wali lambaiyan shuru me ek block banati hain:** `1, 2, ..., A` chalti hain, aur `A + 1, A + 2, ...` nahi. Jawab `A` hai, block ka kinaara.
- **Ek lambai check karna sasta hai:** `n` divisions aur ek jod, O(n).
- **Haan/na block ka kinaara dhoondhna binary search hai.** Is chapter ka poora idea yahi hai.

**Pehle ek galat raasta.** "Har coil kam se kam 1 tukda deta hai, to `x` zyada se zyada sabse chhota coil hai, aur main `1..min(L)` me search karunga." Example 3 par search `1..6` me chalti hai. Lambai 6 `1 + 16 = 17` tukde deti hai, to ye 6 jawab deta hai. **Lekin ye galat jawab hai!** Jawab 50 hai: akela 100 wala coil 50 ke 2 tukde deta hai, aur 6 wala coil bas use nahi hota. **Seekh: hi aisi lambai honi chahiye jo pakka bahut lambi ho ya pakka sabse badi possible ho. Yahan wo sabse lamba coil hai, kyunki koi tukda apne coil se lamba nahi ho sakta.**

**Doosra galat raasta.** "Rassiyan total lambai baant-ti hain, to `x = (L[1] + ... + L[n]) / k`." Example 1 par ye `1145 / 9 = 127` hai. **Lekin ye galat jawab hai!** 127 par sirf 7 tukde hain. Har coil apna scrap khota hai, aur alag coils ke scrap jode nahi ja sakte. **Seekh: total lambai divided by `k` jawab ki upper limit hai, kabhi khud jawab nahi. Tukde coil dar coil gino.**

### Brute force

Seedha tareeka lambaiyan ek ek karke try karta hai. `x = 1` se shuru karo, tukde gino, aur jab tak ginti kam se kam `k` hai chalte raho. Aakhri lambai jo ab bhi chali, wahi jawab hai. (Sabse lambe coil se neeche chalna, jaise humne haath se kiya, wahi idea doosri disha me hai.)

```
ans = 0
for x = 1, 2, 3, ...:
    cnt = L[1] / x + ... + L[n] / x
    if cnt < k: stop
    ans = x
print ans
```

Ye sahi hai: kyunki ginti sirf ghatti hai, pehli fail hone wali lambai chalne wali lambaiyon ka block khatam karti hai, aur `ans` usse pehle wali aakhri lambai rakhta hai. Agar `x = 1` hi fail ho, to `ans` 0 rehta hai.

Ye kitna dheema hai? Ye `A + 1` lambaiyan try karta hai, jahan `A` jawab hai, aur har try `n` divisions leta hai. Lagbhag `10^6` cm ke `n = 10^5` coils aur `k = 1` ke saath jawab lagbhag `10^6` hai, to loop lagbhag `10^6 · 10^5 = 10^11` divisions karta hai. `10^9` simple steps per second par bhi ye 1 second ki limit ke saamne lagbhag 100 seconds hai. `10^9` cm ke coils ke saath ye kahin zyada bura hai.

Barbaadi kahan hai? Lagbhag har try kinaare se door hai. Jab `x = 1000` chalta hai, hum pehle se jaante hain ki 1 se 999 chalte hain. Har try hume ek lambai ke baare me batata hai, jabki wo bachi hui saari lambaiyon ke aadhe hisse ke baare me bata sakta tha.

### Optimal

Hum optimisation wale sawaal ko ek decision wale sawaal me badalte hain.

**Decision sawaal:** "Agar har rassi `x` cm ki ho, to kya Gopal kam se kam `k` tukde kaat sakta hai?" Ise hum `ok(x)` kehte hain. Iska jawab ginti se milta hai:

```
pieces(x) = L[1] / x + L[2] / x + ... + L[n] / x      (whole division)
ok(x) = pieces(x) >= k
```

**Check monotone kyun hai.** Koi bhi lambai `x` lo jo chalti hai, aur koi bhi chhoti lambai `y < x`. Ek coil dekho. Usse kata lambai `x` ka har tukda chhota karke lambai `y` ka tukda banaya ja sakta hai, to coil lambai `y` ke kam se kam utne tukde deta hai jitne lambai `x` ke. Saare coils par jodne se, `pieces(y) ≥ pieces(x) ≥ k`. **To agar `x` chalti hai, to har chhoti lambai bhi chalti hai.** Doosri disha me: agar `x` fail hoti hai, to har lambi lambai fail hoti hai. Lambaiyon ki line aisi dikhti hai:

```
x:      1    2    3   ...   A   A+1  A+2  ...
ok(x):  yes  yes  yes ...  yes  no   no   ...
```

Hume **aakhri yes** chahiye, to hum apne template ka "last true" roop use karte hain.

**lo aur hi chunna.** `lo = 1`, kyunki 0 ki lambai koi lambai nahi, aur 1 cm sabse chhota poora tukda hai. `hi = max(L)`, sabse lamba coil, kyunki har coil se lamba tukda kaata hi nahi ja sakta, to har `x > max(L)` fail hota hai. Hume isse bada kuch nahi chahiye. Aur jawab `max(L)` ke barabar ho sakta hai, jab `k = 1`, to `hi` isse chhota nahi hona chahiye. Hum `ans = 0` se shuru karte hain: agar koi `mid` kabhi nahi chalta, to search 0 par khatam hoti hai, jo theek "koi lambai nahi chalti" wala jawab hai. Koi extra `if` nahi chahiye.

**Check me cap.** `x = 1` par ginti `10^14` ho sakti hai, to ye 64-bit honi chahiye. Ek doosri, aur simple, suraksha bhi hai: hume sirf ye jaanna hai ki ginti `k` tak pahunchti hai ya nahi, to jaise hi pahunche hum jodna rok dete hain. Tab ginti kabhi `k + 10^9` se upar nahi jaati, aur loop aksar jaldi khatam ho jaata hai. C++ aur Java me is chapter ke har check ke liye ye acchi aadat hai: **64 bits me gino aur jawab pata chalte hi return karo.**

**C++.**

```cpp
long long piecesUpTo(const vector<long long>& L, long long x, long long k) {
    long long cnt = 0;
    for (long long len : L) {
        cnt += len / x;
        if (cnt >= k) return cnt;   // enough: stop counting
    }
    return cnt;
}

// in main: "last true", the largest x with piecesUpTo(x) >= k
long long lo = 1, hi = *max_element(L.begin(), L.end());
long long ans = 0;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (piecesUpTo(L, mid, k) >= k) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
```

**Java.**

```java
static long piecesUpTo(long[] L, long x, long k) {
    long cnt = 0;
    for (long len : L) {
        cnt += len / x;
        if (cnt >= k) return cnt;   // enough: stop counting
    }
    return cnt;
}

// in main: "last true", the largest x with piecesUpTo(x) >= k
long lo = 1, hi = longest;
long ans = 0;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (piecesUpTo(L, mid, k) >= k) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
```

Ye module ka binary search template hai, bina badlaav: closed range `lo..hi`, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, aur "last true" ke liye jodi `ans = mid; lo = mid + 1`. Jab `mid` chalta hai, wo ek candidate hai, aur usse behtar sab uske right me hai. Jab wo fail hota hai, `mid` se aage sab fail hai, to jawab uske left me hai.

Chalo Example 1 chalate hain, `L = 340 275 410 120`, `k = 9`:

| lo | hi | mid | pieces(mid) | works? | then |
|---|---|---|---|---|---|
| 1 | 410 | 205 | 4 | no | hi = 204 |
| 1 | 204 | 102 | 10 | yes | ans = 102, lo = 103 |
| 103 | 204 | 153 | 5 | no | hi = 152 |
| 103 | 152 | 127 | 7 | no | hi = 126 |
| 103 | 126 | 114 | 8 | no | hi = 113 |
| 103 | 113 | 108 | 9 | yes | ans = 108, lo = 109 |
| 109 | 113 | 111 | 9 | yes | ans = 111, lo = 112 |
| 112 | 113 | 112 | 9 | yes | ans = 112, lo = 113 |
| 113 | 113 | 113 | 9 | yes | ans = 113, lo = 114 |

Ab `lo = 114 > hi = 113`, to loop `ans = 113` ke saath rukta hai. **Lagbhag 300 ki jagah 9 checks.** Dhyaan do ki aakhri 4 checks sab theek 9 tukdon ke saath yes kehte hain: search right ki taraf dhakelti rehti hai kyunki yes kabhi ant nahi, sirf ek candidate hai.

Aur Example 2, `L = 2 3 4`, `k = 10`: `hi = 4`. `mid = 2` deta hai `1 + 1 + 2 = 4`, no, `hi = 1`. `mid = 1` 9 deta hai, no, `hi = 0`. Loop rukta hai aur `ans` ab bhi 0 hai. "Impossible" case template se apne aap nikal aata hai.

Example 3, `L = 6 100`, `k = 2`: `hi = 100`. `mid = 50` deta hai `0 + 2 = 2`, yes. Phir search `75` (1 tukda, no), `62`, `56`, `53`, `51` (sab 1 tukda, no) try karti hai, aur 50 par khatam hoti hai. 6 wala coil in sab lambaiyon par 0 tukde deta hai, aur ye theek hai.

**Cap kaam karte hue.** Example 1 me `mid = 102` ka check cap ke saath dekho. 340 wala coil 3 deta hai, running ginti 3 hai. 275 wala coil 2 deta hai, ginti 5 hai. 410 wala coil 4 deta hai, ginti 9 hai, jo pehle hi `k` hai. Function turant return karta hai aur 120 wale coil ko dekhta hi nahi. Bade tests par ye jitna lagta hai usse zyada maayne rakhta hai: jab `mid` chhota hai, pehle kuch coils hi `k` tukde de dete hain, aur check `10^5` ki jagah gine-chune divisions ke baad khatam ho jaata hai.

**Ginti dikhti kaisi hai.** Ek coil ke liye `pieces(x)` ko draw karna madad karta hai. 340 wala coil `x` 86 se 113 tak 3 tukde deta hai, `x` 114 se 170 tak 2 tukde, `x` 171 se 340 tak 1 tukda, aur uske baad 0. Ye ek seedhi hai jo sirf neeche utarti hai. 4 coils ka jod bhi ek seedhi hai jo sirf neeche utarti hai, bas zyada steps ke saath. Jawab us aakhri step ka right end hai jo ab bhi `k` ya usse zyada ki oonchai par hai. Binary search ko ye jaanna zaroori nahi ki steps kahan hain; use bas itna chahiye ki seedhi kabhi upar na jaaye.

**Jawab sahi kyun hai?** Template hamesha ek vaada nibhata hai: `lo` se neeche ki har lambai jo humne check ki aur chalti payi wo zyada se zyada `ans` hai, aur `hi` se upar ki har lambai fail hoti hai. Shuru me vaada sach hai, kyunki kuch check nahi hua aur `max(L)` se upar ki har lambai fail hoti hai. Har step ise bachaata hai: `mid` par yes `ans = mid` karta hai aur `lo` ko uske aage le jaata hai; `mid` par no ka matlab hai ki `mid` se upar sab fail hai (monotone!), to `hi = mid - 1` surakshit hai. Jab `lo > hi`, har lambai tay ho chuki hai, aur `ans` aakhri yes hai.

**Complexity, chapter ke tareeke se.** Cost **log(range) × check** hai. Range `1..max(L)` hai, zyada se zyada `10^9` lambaiyan, to search zyada se zyada lagbhag 30 checks karti hai, kyunki `2^30` bas `10^9` se thoda upar hai. Har check O(n) hai. Kul milakar lagbhag `30 · 10^5 = 3 · 10^6` divisions, brute force ke `10^11` ke saamne.

> **Note:** Kuch kitaabein ye search half-open range ke saath likhti hain, `while (lo < hi)` aur `mid = lo + (hi - lo + 1) / 2`, taaki bina `ans` variable ke last true mile. Ye chalta hai, par `+ 1` bhoolna aasaan hai, aur tab loop kabhi khatam nahi hota. Is module me hum har problem ke liye ek hi template rakhte hain, `ans` ke saath closed range.

## Code likho

Decision saaf ho jaane par code chhota hai. Pehle sanity checks:

- Kya check "kam se kam `k`" hai, `>=`, "`k` se zyada" nahi? Theek `k` tukde kaafi hain.
- Kya `lo = 1` hai, taaki `mid` kabhi 0 na ho aur hum kabhi 0 se divide na karein?
- Kya `hi` **sabse lamba** coil hai, sabse chhota nahi, aur total lambai divided by `k` bhi nahi?
- Kya `ans` 0 se shuru hota hai, taaki impossible case 0 print kare?
- Kya `k`, ginti aur lambaiyan 64-bit hain (`long long`, `long`)?
- Kya ginti `k` tak pahunchte hi rukti hai?
- Kya input fast padha ja raha hai? `10^5` numbers ho sakte hain.

**Cap aur type ke baare me.** 64 bits ke saath yahan suraksha ke liye cap sach me zaroori nahi, kyunki poori ginti zyada se zyada `10^14` hai. Par iski koi keemat nahi, ye aksar check ko kuch coils ke baad khatam kar deta hai, aur is chapter ki doosri problems me poori ginti 64 bits ke bhi paar ja sakti hai. Aadat bachat se zyada keemti hai.

**Python aur JavaScript ke baare me.** Python ke integers kabhi overflow nahi hote, to Python reference `sum(v // x for v in L)` se poora jod karta hai aur cap chhod deta hai. JavaScript ke numbers 64-bit floats hain jo poore numbers lagbhag `9 · 10^15` tak exact rakhte hain. Hamari gintiyan `10^14 + 10^9` se neeche rehti hain, to `Math.floor` ke saath plain numbers exact hain.

**Brute force se test karo.** Search par bharosa karne se pehle ek chhota stress test chalao: ek script 1 se 10 coils, lambai 50 tak, aur random `k` ke saath random inputs banati hai, fast hal aur brute force dono chalati hai, aur pehle farq par ruk jaati hai. Aisa loop `hi = min(L)` ko kuch hi tries me pakad leta hai, kyunki random coils me aksar ek chhota coil hota hai. Ye shuru me `ans = 1` ko bhi pakad leta hai jaise hi wo total lambai se bada `k` banata hai. Ye `int` ginti ko nahi pakdega, kyunki chhote inputs chhoti gintiyan dete hain. Uske liye jaan boojh kar bade numbers wala test chahiye.

**Overflow dikhta kaisa hai.** Ek hidden test me `10^9` cm ke 70000 coils aur `k = 23333333310000` hain. Jawab 3 hai. `x = 3` par asli ginti theek `23333333310000` hai, par `int` ginti wrap hokar `-1224009168` ban jaati hai. Check "kam" kehta hai aur search left jaati hai. `x = 2` aur `x = 1` par ginti phir wrap hoti hai (`x = 2` par `311504896`), to har check "kam" kehta hai aur program 0 print karta hai. Na kuch crash hota hai na koi warning aati hai, to ek hi bachaav hai: shuru se sahi type.

[[code-tabs]]

Saare 5 versions same steps follow karte hain: coils padho, `lo = 1`, `hi =` sabse lamba coil, `ans = 0` set karo, aur O(n) ginti ke saath "last true" search chalao. C++, Java, C aur JavaScript versions `k` par ginna rok dete hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur dekhte hain ki khuli range 113 aur 114 ke beech ke kinaare ke aas paas kaise sikudti hai.

[[visual:rope-length-dry-run]]

9 checks 205, 102, 153, 127, 114, 108, 111, 112 aur 113 try karte hain. Jawab no, yes, no, no, no, yes, yes, yes, yes range ko dono taraf se band karte hain, aur aakhri yes 113 hai.

**Time complexity:** O(n · log(max L)). Search lagbhag `log2(10^9) ≈ 30` lambaiyan try karti hai, aur har check O(n) hai. `n = 10^5` ke liye ye lagbhag `3 · 10^6` simple steps hain.

**Space complexity:** coil lambaiyon ke liye O(n). Search khud kuch hi variables use karti hai.

Dilchasp observations:

- **Sawaal ka roop badal gaya.** "Sabse badi `x` kaunsi hai?" ka seedha jawab dena mushkil hai. "Kya ye `x` chalti hai?" ek simple ginti hai. Binary search on the answer in dono ke beech ka pul hai.
- **Monotone sabse zaroori shabd hai.** Search sirf isliye sahi hai kyunki chhote tukde kabhi kam nahi milte. Loop likhne se pehle hamesha ek sentence me kaho kyun.
- **Bina use ke coils theek hain.** `x` se chhota coil 0 jodta hai, aur kuch nahi tootta. Isiliye `hi` sabse lamba coil hai, sabse chhota nahi.
- **0 ek asli jawab hai.** `ans = 0` wala template ise muft me deta hai, search se pehle kisi special case ke bina.
- **Scrap har coil me alag khota hai.** Total lambai divided by `k` sirf ek upper limit hai.

Humne kaise test kiya:

- Brute force ne, sabse lambe coil se neeche chalte hue, har chhota test check kiya.
- Jin coils ka total `k` se kam hai (aur ek `k = 10^14` wala) wo jawab 0 check karte hain.
- Total lambai ke barabar `k` check karta hai ki 1 cm jawab hai.
- `k = 1` check karta hai ki jawab sabse lamba coil ho sakta hai, `10^9` tak.
- Lambe coils ke saath chhote bekaar coils `hi = min(L)` ko pakadte hain.
- Lagbhag `10^9` cm ke 70000 coils, `2 · 10^13` ke aas paas `k` ke saath, ginti ko `2^31 - 1` ke paar dhakelte hain aur `int` ginti ko pakadte hain.
- `2 · 10^5` se `10^6` tak ke jawab wale 10^5 coils, aur `4 · 10^7` tak ke jawab wale 70000 coils, har lambai try karne ko pakadte hain.

Aam galtiyan:

- Sirf sabse chhote coil tak search karna.
- `ans` ko 1 se shuru karna, to impossible case 1 print karta hai.
- Tukde 32-bit `int` me ginna, ya `k` ko `int` me padhna.
- Check me `>= k` ki jagah `> k` use karna.
- `lo` ko 0 se shuru karna, to ant ke paas pehla `mid` 0 ho sakta hai aur code 0 se divide karta hai.
- "Last true" sawaal ke liye "first true" wala update (yes ke baad `hi = mid - 1`) likhna.

Is chapter ki related problems: `ration-packet-size` (wahi ginti wala check, par wo sabse chhota size dhoondhta hai jo ginti ko kaafi chhota rakhe, ek "first true"), `chapter-split-for-k-readers` (sabse bada block minimise karna, greedy check ke saath) aur `stall-spacing-for-cows` (sabse chhota gap maximise karna, ek aur "last true").

Interview follow-ups:

- **Agar lambai koi bhi real number ho sakti ho, sirf poore centimetre nahi?** Real numbers par binary search: steps ki ek fixed ginti chalao, maano 100, `mid = (lo + hi) / 2` ke saath, aur maangi gayi precision ke saath print karo. Check `floor(L[i] / x)` ke saath wahi hai.
- **Agar har rassi alag coil se aani chahiye?** Tab har coil zyada se zyada 1 tukda deta hai, to jawab `k`-th sabse lamba coil hai. Sorting kaafi hai, binary search nahi chahiye.
- **Agar Gopal ko 2 alag lambaiyon ki rassiyan chahiye?** Tab ek number `x` ek choice ko nahi batata, aur problem kaafi mushkil ho jaati hai. Shuru karne se pehle theek rules poochho.
- **Agar Gopal ulta poochhe: ek fixed lambai `x` ki kitni rassiyan milengi?** Wo khud `pieces(x)` hai, ek O(n) ginti. Binary search on the answer ka check aksar apne aap me ek kaam ki chhoti problem hota hai.
- **Kya search range aur tight ho sakti hai?** Haan: `hi = min(max(L), total / k)` bhi chalta hai, kyunki total lambai divided by `k` ek upper limit hai. Ye kuch steps bachaata hai, par `max(L)` ko prove karna aasaan hai.

**Revision card:** decision `L[1] / x + ... + L[n] / x >= k`; monotone kyunki chhote tukde kabhi kam nahi milte; `1..max(L)` par "last true", shuru me `ans = 0` ke saath; `k` par cap wali 64-bit ginti; O(n · log(max L)).

**Jab sawaal sabse badi value poochhe jo ab bhi chalti hai, to value dhoondhna band karo aur ye poochhna shuru karo ki koi value chalti hai ya nahi: agar us sawaal ka jawab sirf ek baar palatta hai, to binary search wo palat dhoondh leta hai.**
