## Samasya

**`n` pieces ka ek bar, mithaas `s[1..n]`, theek `k` baar kaata jaata hai aur padosi pieces ke `k + 1` hisse bante hain. Tumhe sabse kam meetha hissa milta hai. Us hisse ki sabse badi mumkin mithaas print karo.**

```
Input:
7 2
40 25 70 15 60 30 50

Output:
75
```

70 ke baad aur 60 ke baad kaato. Hisse hain `40 + 25 + 70 = 135`, `15 + 60 = 75` aur `30 + 50 = 80`. Sabse kam meetha hissa 75 hai, aur cuts ka koi jodaa har hisse ko 76 ya zyada nahi banata. To jawab 75 hai.

## Samasya samjho

Turant code par mat koodo. Ye "sabse bade ko minimise karo" wale problems ka ulta roop hai: yahan hum **sabse chhote ko maximise karte hain.** Hum cuts chunte hain, aur humein sabse kamzor hisse se parkha jaata hai. Chalo statement ke tukde dekhte hain.

- **Input:** ek tay order me `n` pieces, har ek ki mithaas `s[i] ≥ 1`, aur ek number `k`.
- **Cuts:** theek `k` cuts, har ek 2 padosi pieces ke beech. To `k + 1` hisse hain, aur **har hissa saath-saath khade pieces ki ek line hai.** Hum pieces ka order nahi badal sakte, na 2 jagah se pieces le sakte hain.
- **Ek katai ki value:** har hisse ka jod; katai ko in jodon me sabse chhote se parkha jaata hai.
- **Output:** kaatne ke saare tareekon me sabse achhi value.

Cousins pehle chunte hain, to Riya ko hamesha minimum milta hai. Ye bas kahani ka kehne ka tareeka hai ki "humein sabse chhote hisse ki parwaah hai". Baaki hisse kise milte hain, isse farak nahi padta.

Kaatne ke kitne tareeke hain? `n` pieces ke beech `n - 1` jagah hain, aur hum unme se `k` chunte hain, to `C(n - 1, k)` tareeke hain. Sample 1 me `C(6, 2) = 15` hain. Unme se kuch yahan hain, 3 hisson ke jod aur unke minimum ke roop me:

| kin pieces ke baad cut | hisse | sabse kam meetha |
|---|---|---|
| 1 aur 2 | 40, 25, 225 | 25 |
| 2 aur 4 | 65, 85, 140 | 65 |
| 3 aur 5 | 135, 75, 80 | 75 |
| 4 aur 5 | 150, 60, 80 | 60 |
| 5 aur 6 | 210, 30, 50 | 30 |

Saare 15 me sabse achha 75 hai. Dekho jab 1 hissa bahut chhota ban jaaye to minimum kitni tezi se girta hai: dono cuts ant ke paas lagana (pieces 5 aur 6 ke baad) 30 ka hissa chhodta hai. Achhi katai saare hisson ko ek doosre ke kareeb rakhti hai, par pieces oonche-neeche hain, to wo kabhi theek barabar nahi ho sakte.

> **Note:** Interview me poochho "kya hisse saath-saath ke (contiguous) hone chahiye?" aur "kya mujhe theek `k` cuts lagane hain, ya zyada se zyada `k`?" Agar hisse pieces ka koi bhi group ho sakte, to ye kaafi mushkil balancing problem hota. Agar cuts "zyada se zyada `k`" hote, to 0 cuts hamesha sabse achhe hote, kyunki 1 hissa sab kuch rakhta hai. Yahan hisse contiguous hain aur cuts theek `k` hain.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and s[1..n] -> largest x such that the bar can be cut into k + 1 parts, each at least x -> print x
```

### Input ke sawaal

- Kitne pieces? **1 se 10^5 tak.**
- Kitne cuts? **0 se `n - 1` tak.** `k = n - 1` par har piece apna hissa hai. `k = 0` par poora bar 1 hissa hai.
- Piece kitna meetha? **1 se 10^9 tak.** Kabhi 0 nahi, to har hisse ki mithaas kam se kam 1 hai.
- Kya bar kisi tarah sorted hai? **Nahi.** Pieces bar ke order me aate hain, aur order banaa rehna chahiye.

### Output ke sawaal

- Kya hamesha jawab hai? **Haan.** `k ≤ n - 1`, to `k` cuts ki jagah hai, aur har hisse me kam se kam 1 piece hai.
- Jawab kitna chhota ho sakta hai? **Kam se kam 1,** kyunki har piece kam se kam 1 hai.
- Kitna bada ho sakta hai? `k = 0` par ye poora jod hai, `10^5 · 10^9 = 10^14` tak. **Iske liye 64 bits chahiye,** aur raaste ke har aadhe jod ke liye bhi: `10^9` ke 3 pieces hi `2,147,483,647` paar kar jaate hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples haath se dekhte hain.

**Example 1:** Sample 1, `s = 40 25 70 15 60 30 50`, `k = 2` → `75`.

**Kyun ye example?** Sabse achhi katai saaf nahi hai: sabse meetha piece (70) pehle hisse me baitha hai, aur jawab beech wala hissa tay karta hai, pehla ya aakhri nahi. Ye itna chhota hai ki haath se kuch katai try ho jaayein, aur numbers itne bade hain ki search me kai steps hon.

**Example 2:** Sample 2, `s = 5 1 4`, `k = 0` → `10`.

**Kyun ye example?** Koi cut hi nahi: jawab poora jod hai. Ye range ka upar wala siraa hai, `total / (k + 1)` jahan `k + 1 = 1`.

**Example 3:** Sample 3, `s = 6 2 9 4`, `k = 3` → `2`.

**Kyun ye example?** Har piece akela khada hai, to jawab sabse chhota piece hai. Ye dikhata hai ki bar meetha ho tab bhi jawab chhota ho sakta hai.

**Example 4:** `s = 10 1 1 1 1`, `k = 1` → `4`.

**Kyun ye example?** Sabse meetha piece pehla hai. Sabse achha `[10] [1 1 1 1]` hai, aur kamzor hissa tail hai. Doosre hisse ko 4 se zyada meetha banane ki har koshish fail hoti hai, kyunki tail me usse zyada hai hi nahi. Ye example tay karta hai ki check bache hue tail ke saath kaisa bartaav kare.

Chalo left se shuru karte hain aur haath se ek target try karte hain. Kya Example 1 aise kat sakta hai ki har hissa kam se kam 75 ho? Pieces par chalo aur hissa jaise hi kaafi meetha ho, band karo:

- 40: jod 40, abhi 75 nahi.
- 25: jod 65, abhi nahi.
- 70: jod 135 ≥ 75. **Hissa 1 band.** Phir 0 se shuru.
- 15: jod 15.
- 60: jod 75 ≥ 75. **Hissa 2 band.**
- 30: jod 30.
- 50: jod 80 ≥ 75. **Hissa 3 band.**

3 hisse, har ek kam se kam 75: **haan.** Ab 76 try karo:

- 40, 65, 135: **hissa 1 band.**
- 15, 75 (abhi 76 nahi), 105: **hissa 2 band.**
- 50: jod 50, aur bar khatam. 50, 76 se kam hai, to ye tail apna hissa nahi ban sakta.

Sirf 2 achhe hisse. 50 wala tail hissa 2 me judna chahiye, to humein 3 nahi, 2 hisse milte hain: **na.** Aur ye greedy ki galti nahi: koi 2 cuts har hisse ko 76 ya zyada nahi banaate.

Observations:

- **Target se problem aasan ho jaata hai.** Target ke bina humein cut ki jagahein try karni padtin. Target `x` ke saath, left se right ka ek walk turant faisla kar deta hai.
- **Hissa jitna jaldi ho sake band karna kabhi bura nahi.** Hissa jitni jaldi `x` tak pahunche, agle hisson ke liye utna zyada bar bachta hai.
- **Bahut chhota tail aakhri hisse me judta hai.** Ye us hisse ko aur meetha banata hai, to kabhi nuksaan nahi karta.
- **Extra hisse theek hain.** Agar walk kam se kam `x` ke `k + 1` se zyada hisse banata hai, to padosiyon ko milao: mila hua hissa phir bhi kam se kam `x` hai.
- **Chhota target aasan hai.** Agar har hissa 75 tak pahunch sakta hai, to har hissa 74 tak pahunch sakta hai.

**Pehle ek galat raasta.** "Fair share" average jaisa lagta hai, to ek natural plan hai: average `total / (k + 1)` nikalo aur har baar kaato jab hissa us tak pahunche. Example 1 me total 290 hai aur average 96. Walk deta hai 135 (cut), phir 15, 75, 105 (cut), phir 50, aur bar khatam. Sirf 2 hisse, to is plan ke paas 3 hisson ke liye koi jawab hi nahi. **Lekin ye galat jawab hai!** Average sirf ek upper limit hai: saare hisse average se upar nahi ho sakte, par aksar saare usse pahunch bhi nahi paate. **Seekh: average batata hai ki search kahan roko (hi), ye nahi ki jawab kya hai. Asli target dhoondhna padta hai.**

**Doosra galat raasta.** Check me, walk ke baad, kuch code bache hue tail ko 1 aur hissa gin leta hai: "pieces bache hain, to wo ek hissa hai". Example 4 par `x = 5` ke saath: 10 hissa 1 band karta hai, phir `1 + 1 + 1 + 1 = 4` bachta hai, 5 se kam, aur ye code use hissa 2 ginta hai. Tab 2 hisse `x = 5` ke liye "kaam karte" hain, aur code jawab 5 deta hai. **Lekin ye galat jawab hai!** Jawab 4 hai: 5 ke saath doosre hisse ki mithaas 4 hai, 5 se kam. **Seekh: hissa tabhi ginta hai jab wo sach me `x` tak pahunche. Tail hissa nahi hai; wo aakhri hisse ke liye extra mithaas hai.**

### Brute force

Seedha tareeka har target ko sabse chhote se try karta hai, aur aakhri kaam karne wala rakhta hai:

```
best = 0
for x = 1, 2, 3, ...:
    if the greedy walk makes at least k + 1 parts of at least x: best = x
    else: stop
print best
```

Ye sahi hai: chhote `x` ke liye jawab haan aur bade `x` ke liye na hain, to aakhri haan jawab hai. (Ek aur brute force `k` cut jagahon ka har set try karta hai, `C(n - 1, k)` sets; hamara checker chhote tests par yahi use karta hai.)

Ye kitna dheema hai? Har check O(n) hai. Jawab `10^14` ho sakta hai (`k = 0` ke saath), to loop `10^14` baar chal sakta hai. `k = 1000` aur 10^6 tak ke 10^5 pieces ke saath bhi jawab lagbhag `5 · 10^7` hai, aur `5 · 10^7 · 10^5` steps 1 second se kaafi aage hain.

Barbaadi kahan hai? Hum har `x` ke liye wahi haan/na sawaal poochhte hain, par jawab `yes, yes, ..., yes, no, no, ...` jaise dikhte hain. Humein aakhri haan chahiye, aur binary search use kuch darjan sawaalon me dhoondh leti hai.

### Optimal

Hum "last true" pattern ke saath answer par binary search karte hain.

**Decision sawaal.** "Kya bar ko `k + 1` contiguous hisson me aise kaata ja sakta hai ki har hissa kam se kam `x` ho?" Ise `ok(x)` kaho. Problem ka jawab sabse bada `x` hai jiske liye `ok(x)` true ho.

**Ye monotone kyun hai.** Agar koi katai har hisse ko kam se kam `x` deti hai, to wahi katai har hisse ko kam se kam `x - 1` deti hai. To agar `ok(x)` true hai, to `ok(x - 1)` true hai. `x` ki values par `ok` `true, true, ..., true, false, false, ...` jaisa dikhta hai. Is baar trues pehle aate hain, to humein **aakhri** true chahiye, pehla nahi.

**O(n) me check.** Fixed `x` ke liye:

```
parts(x):
    cnt = 0, cur = 0
    for each piece v:
        cur += v
        if cur >= x: cnt += 1, cur = 0
    return cnt            # ok(x) is cnt >= k + 1
```

Ye greedy sahi kyun hai? 2 dishaayein.

- **Agar `cnt ≥ k + 1`, to achhi katai hai.** Greedy ne kam se kam `x` ke `cnt` hisse banaaye, aur shayad `x` se neeche ka ek tail. Tail ko aakhri hisse se jodo. Agar ab bhi `k + 1` se zyada hisse hain, to aakhri 2 ko baar-baar jodo jab tak theek `k + 1` na ho jaayein. Kam se kam `x` ke 2 hisse jodne par kam se kam `x` ka hissa banta hai. To humare paas theek `k` cuts hain aur har hissa kam se kam `x`.
- **Agar `cnt < k + 1`, to koi achhi katai nahi.** Koi bhi katai lo jisme har hissa kam se kam `x` ho. Uska pehla hissa kahin khatam hota hai, aur greedy ka pehla hissa usi piece par ya pehle khatam hota hai, kyunki greedy usi pal rukta hai jab jod `x` tak pahunche. Phir greedy ka doosra hissa late shuru nahi hota, to wo bhi doosri katai ke doosre hisse se late khatam nahi hota, aur aise hi aage. Greedy hamesha kisi bhi achhi katai ke barabar ya aage rehta hai, to wo kam se kam utne hisse band karta hai. Agar greedy `k + 1` se kam band karta hai, to koi bhi `k + 1` nahi bana sakta.

Jaise hi `cnt` `k + 1` tak pahunche, hum walk jaldi rok bhi dete hain: jawab pehle hi haan hai, aur baaki bar bas aakhri hisse me judta.

**lo aur hi chunna.**

- `lo = 1`: har hisse me kam se kam 1 piece hai aur har piece kam se kam 1 hai, to `ok(1)` hamesha true hai. Jawab kabhi 1 se neeche nahi.
- `hi = total / (k + 1)`, neeche round karke: `k + 1` hisse jodkar `total` banate hain, to sabse chhota hissa average se zyada nahi. Jawab poora number hai, to wo neeche round kiye average se zyada nahi. `hi` se upar koi `x` kaam nahi kar sakta.

Kyunki `ok(lo)` hamesha true hai, jawab hamesha hai aur `ans` 1 se shuru ho sakta hai.

**Search,** module ke template ke saath, "last true": jab `mid` kaam kare to hum use save karte hain aur kuch aur meethe ke liye right dekhte hain; jab fail ho, to har bada `x` bhi fail hai, to hum left dekhte hain.

```
lo = 1, hi = total / (k + 1), ans = 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if parts(mid) >= k + 1: ans = mid, lo = mid + 1
    else:                   hi = mid - 1
print ans
```

**Overflow ke baare me.** `total` `10^14` ho sakta hai, aur `x` aur running jod `cur` bhi. Ye sab C++ me `long long` aur Java me `long` hain. Ginti `cnt` zyada se zyada `n` hai, par use 64-bit rakhne ki koi keemat nahi. `lo + hi` `2 · 10^14` se neeche rehta hai, 64-bit limit se bahut door, aur `mid = lo + (hi - lo) / 2` aadat banaye rakhta hai.

Yahan overflow kaisa dikhta hai? `10^9` ke 3 pieces lo. Teesre piece ke baad running jod `3 · 10^9` hai. 32-bit `int` me ye `3000000000 - 2^32 = -1294967296` hai, ek negative number, jo kabhi `>= x` nahi hota. Walk phir jodta rehta hai aur hissa bahut baad me band kar sakta hai, ya kabhi nahi, to check na kehta hai jab sahi jawab haan hai, aur search bahut neeche khatam hoti hai. Kuch crash nahi hota; jawab bas galat hai.

**C++.**

```cpp
long long parts(long long x) {
    long long cnt = 0, cur = 0;
    for (long long v : s) {
        cur += v;
        if (cur >= x) {
            cnt++;
            cur = 0;
            if (cnt == need) return cnt;
        }
    }
    return cnt;
}

long long lo = 1, hi = total / need, ans = 1;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (parts(mid) >= need) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
```

**Java.**

```java
static long parts(long x) {
    long cnt = 0, cur = 0;
    for (long v : s) {
        cur += v;
        if (cur >= x) {
            cnt++;
            cur = 0;
            if (cnt == need) return cnt;
        }
    }
    return cnt;
}

long lo = 1, hi = total / need, ans = 1;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (parts(mid) >= need) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
```

Yahan `need = k + 1`, aur `total` saare pieces ka jod hai, 64-bit variable me padha gaya.

Chalo Example 1 par search chalate hain: `total = 290`, `need = 3`, to `lo = 1`, `hi = 96`.

| lo | hi | mid | parts(mid) | ok? | aage |
|---|---|---|---|---|---|
| 1 | 96 | 48 | 3 | yes | ans = 48, lo = 49 |
| 49 | 96 | 72 | 3 | yes | ans = 72, lo = 73 |
| 73 | 96 | 84 | 2 | no | hi = 83 |
| 73 | 83 | 78 | 2 | no | hi = 77 |
| 73 | 77 | 75 | 3 | yes | ans = 75, lo = 76 |
| 76 | 77 | 76 | 2 | no | hi = 75 |

Ab `lo = 76 > hi = 75` aur `ans = 75`, haath ke walk jaisa hi. `mid = 48` ke saath walk `40 + 25 = 65` band karta hai, phir `70`, phir `15 + 60 = 75`, aur 3 hisson par jaldi ruk jaata hai.

Aur Example 4, `10 1 1 1 1`, `k = 1` ke saath: `total = 14`, `hi = 7`. `mid = 4`: 10 hissa 1 band karta hai, `1 + 1 + 1 + 1 = 4` hissa 2 band karta hai, haan. `mid = 6`: 10 hissa 1 band karta hai, tail 4 hai, sirf 1 hissa, na. `mid = 5`: wahi, na. Jawab 4 hai.

**Complexity ke dabbe.** Brute force O(answer · n) hai. Kya sorting madad kar sakti hai? Nahi: pieces order me rehne chahiye. "Pehle `i` pieces `j` hisson me" par DP O(n² · k) hai, aur bhi bura. O(log) matlab binary search, aur monotone sawaal saamne hi hai. To keemat hai **log(range) × check**: range me zyada se zyada `10^14` values hain, to lagbhag `log2(10^14) ≈ 47` checks, har ek O(n).

> **Note:** "Maximum ko minimise karo" first true use karta hai (`ans = mid; hi = mid - 1`), aur "minimum ko maximise karo" last true (`ans = mid; lo = mid + 1`). Loop likhne se pehle zor se bolo ki range ki kis taraf trues hain. Yahan doosra template copy karne se search left ki taraf chalti hai aur 1 print karti hai. "Last true" ke liye bhi ek half-open form hai, `mid = lo + (hi - lo + 1) / 2` ke saath, par `ans` wale closed form ko aisi rounding trick nahi chahiye.

## Code likho

Agar greedy aur table saaf hain, to code chhota hai. Pehle sanity checks:

- Kya check "jab `cur >= x` ho to hissa band karo" hai, `>=` ke saath, `>` nahi?
- Kya har band hisse ke baad `cur` 0 par reset hota hai?
- Kya tail ginti se bahar hai?
- Kya condition `parts(mid) >= k + 1` hai, `k + 1` ke saath, `k` nahi?
- Kya haan par update `lo = mid + 1` hai (humein last true chahiye)?
- Kya `hi = total / (k + 1)` hai, aur kya `total`, `cur`, `lo`, `hi`, `mid` sab 64-bit hain?

**`>=` aur `>` par ek baat.** Agar check hissa tabhi band kare jab `cur > x` ho, to Example 1 par `x = 75` ke saath beech wala hissa `15 + 60 = 75` band nahi hota, walk `105` tak chalta hai, aur sirf 2 hisse bante hain. Search jawab 74 degi. Sawaal me "kam se kam `x`" ka matlab code me `>=` hai.

**Brute force ke khilaaf test karo.** Chhote bars ke liye cut jagahon ka har set `C(n - 1, k)` combinations se try ho sakta hai. 15 pieces tak ke random bars par stress loop tail ginne wale bug aur `>` wale bug ko kuch koshishon me pakad leta hai. Ye `int` overflow nahi pakadta, kyunki chhote tests ke jod chhote hain; uske liye jaan-boojh kar `10^9` ke paas ke pieces chahiye.

[[code-tabs]]

C++, Java aur C pieces ko 64-bit arrays me padhte hain aur total 64 bits me rakhte hain. Python ke integers kabhi overflow nahi hote, aur `k + 1` hisson par jaldi rukna chhote `x` par har check chhota rakhta hai. JavaScript me total `10^14` se neeche rehta hai, `2^53` se neeche, to seedhe numbers exact hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum `lo`, `hi`, target `mid`, greedy ke banaaye hisson ki ginti `c`, aur ab tak ka sabse achha jawab dekhte hain.

[[visual:chikki-share-dry-run]]

Search 48, 72, 84, 78, 75 aur 76 try karti hai. Targets 48, 72 aur 75 3 hisse dete hain; 84, 78 aur 76 sirf 2. Aakhri haan 75 hai.

**Time complexity:** har check `n` pieces par 1 pass hai, O(n), aur binary search lagbhag `log2(total / (k + 1)) ≤ 47` checks karti hai. To time complexity O(n · log(total / (k + 1))) hai, `n = 10^5` ke liye lagbhag `4.7 · 10^6` simple steps.

**Space complexity:** pieces ke liye O(n), jo har check par dobara padhe jaate hain.

Dilchasp observations:

- **Minimum ko maximise karna, maximum ko minimise karne ka aaina hai.** Check "mujhe kitne pieces chahiye?" se palat kar "main kitne hisse bana sakta hoon?" ban jaata hai, aur template first true se last true ban jaata hai.
- **Greedy sahi hai kyunki wo aage rehta hai.** Hissa jitna jaldi ho sake band karna agle hisse ko kabhi kisi doosri valid katai se peeche nahi rakhta.
- **Tail hissa nahi hai.** Wo aakhri hisse me mod diya jaata hai, aur ye hamesha safe hai.
- **Zaroorat se zyada hisse bhi haan hain.** Padosiyon ko "kam se kam `x`" tode bina milaaya ja sakta hai.
- **hi average hai, par jawab aksar usse kaafi neeche hota hai.** Sample 1 me average 96 hai aur jawab 75.
- **Checks ki ginti range par tiki hai, `n` par nahi.** Sample 1 ke liye range 96 values ki hai aur search ko 6 checks chahiye; `10^14` values ki range ke liye lagbhag 47. Har check bar par wahi seedha pass hai.

Humne kaise test kiya:

- Brute force (`k` cut jagahon ka har set) saare chhote tests check karta hai.
- Meethe pehle piece aur kamzor tail wale bars tail ko hissa ginne ko pakadte hain.
- Har sample minimise template ko pakadta hai, jo 1 print karta hai.
- Kam cuts ke saath `10^9` ke paas ke pieces lagbhag `10^13` ke hisse-jod banaate hain aur `int` running jod ko pakadte hain.
- `k = 0` range ka upar wala siraa check karta hai, `k = n - 1` neeche wala (sabse chhota piece).
- `k = 0` ke saath 10^5 pieces jawab ko lagbhag `5 · 10^10` banaate hain, jo har target wale loop ko pakadta hai.

Aam galtiyan:

- Bache hue tail ko hissa ginna.
- Hissa band karte waqt `>=` ki jagah `>` use karna.
- Ginti ko `k + 1` ki jagah `k` se compare karna.
- Maximise problem par first-true template use karna.
- Running jod ya total 32 bits me rakhna.
- `total / (k + 1)` ki jagah `hi = max(s)` rakhna: kam cuts ke saath jawab sabse bade piece se kaafi upar ho sakta hai.

Is chapter ke related problems: `stall-spacing-for-cows` (sabse chhoti doori maximise karo, greedy check ke saath wahi last-true pattern), `chapter-split-for-k-readers` (aaina: sabse bada block minimise karo) aur `new-poles-shortest-gap` (har gap ki ginti ke saath sabse lamba gap minimise karo).

Interview follow-ups:

- **Agar Riya ko ye bhi batana ho ki kahan kaate?** `x = ans` ke saath greedy ek baar aur chalao, har hissa kahan band hota hai wo note karo, `k` cuts ke baad ruko, aur baaki bar aakhri hissa rehne do.
- **Agar cuts "zyada se zyada `k`" hon to?** Tab 0 cuts sabse achhe hain, aur jawab total hai. Poochho ki kya saare cousins ko hissa milna zaroori hai.
- **Agar bar ek ring ho (aakhri piece pehle ko chhoota ho)?** `n` me se har starting point try karo, ya ek samajhdaar 2-pointer trick use karo; seedhe greedy ko ek tay start chahiye.
- **Agar kuch pieces kadve hon (negative mithaas)?** Tab "hissa `x` tak pahunchte hi band karo" safe nahi rehta, kyunki baad ka kadva piece band hone ke baad hisse ko `x` se neeche kheench sakta hai. Check ko prefix sums aur ek alag argument chahiye.
- **Agar ek hi bar par kai sawaal hon, har ek ka apna `k`?** Har sawaal apni binary search hai, har sawaal O(n log). Prefix sums aur har cut ke liye binary search ke saath, ek check O(n) ki jagah O(k log n) me ho sakta hai, jo `k` chhota ho to tez hai.
- **Agar har cousin ko kam se kam `m` pieces bhi milne chahiye?** Greedy me condition jodo: hissa tabhi band karo jab usme kam se kam `m` pieces aur kam se kam `x` mithaas ho. "Greedy aage rehta hai" wala argument phir bhi chalta hai, kyunki dono conditions zyada pieces ke saath sirf aasan hoti hain.
- **Agar humein sabse meetha hissa maximise karna ho?** Tab jawab aasan hai: sabse achhe akele stretch ke aas-paas `k` cuts lagao. Sirf minimum hi ise search problem banata hai.

**Revision card:** decision "kya `k + 1` me se har hissa `x` tak pahunch sakta hai?"; monotone kyunki `x` ke liye haan, `x - 1` ke liye bhi haan hai; greedy check hissa `>= x` par band karta hai aur hisse `>= k + 1` ginta hai; lo = 1, hi = `total / (k + 1)`; last true, `ans = mid; lo = mid + 1`; 64-bit; O(n log(total / (k + 1))).

**Jab sabse kamzor hisse ko jitna ho sake utna mazboot banana ho, to ek mazbooti tay karo, greedy walk ko ginne do ki kitne hisse us tak pahunch sakte hain, aur wo aakhri mazbooti binary search karo jo ab bhi kaafi hisse deti hai.**
