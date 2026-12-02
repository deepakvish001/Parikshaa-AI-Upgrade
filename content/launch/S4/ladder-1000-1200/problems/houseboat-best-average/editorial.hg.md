## Samasya

**`n` roz ke profits `p[1..n]` (kuch negative) aur ek length `k` diye hain. Kam se kam `k` lagaatar dino ke daur ka sabse bada average dhoondho, neeche ki taraf poore number me round karke.**

```
Input:
6 3
30 -10 25 -40 20 10

Output:
15
```

Din 1 se 3 me 3 dino me `30 - 10 + 25 = 45` kamaai hai, theek 15 ka average. 3 ya zyada dino ka har doosra daur kam average karta hai: din 2 se 4 ka average -25 / 3, din 4 se 6 ka -10 / 3, poore season ka 35 / 6, 6 se thoda kam. To hum 15 print karte hain.

## Samasya samjho

Ye ladder ki problem hai: statement ek kahaani deta hai, method nahi. Code se pehle pakka karte hain ki theek kya poochha gaya hai.

**Daur** lagaatar dino ka ek block hai, din `l` se din `r` tak. Uski **length** `r - l + 1` hai, aur statement kehta hai ki length **kam se kam `k`** honi chahiye, theek `k` nahi. Uska **average** uska total uski length se bhaag karke hai. Length `k, k + 1, ..., n` ke sab daur me hume sabse bada average chahiye.

Phir output **neeche round** hota hai. Statement ise saaf likhta hai kyunki isme galti aasaan hai: nateeja wo sabse bada poora number hai jo average se zyada nahi. Positive numbers ke liye ye "fraction hata do" hai: 6.8 6 ban jaata hai. Negative numbers ke liye ye "fraction hata do" **nahi** hai: -2.5 -3 ban jaata hai, kyunki -3 wo sabse bada poora number hai jo -2.5 se zyada nahi. Kai languages ki integer division aur casts fraction hata dete hain (0 ki taraf round karte hain), jo -2 dega. Ise yaad rakho; ye problem isi tarah ke jaalon par bani hai.

Ek kaam ka tathya: neeche round karna order bachaata hai. Agar average A average B se bada hai, to A neeche round kiya hua kam se kam B neeche round kiye jitna hai. To "sabse bada average, neeche round kiya" wahi hai jo "neeche round kiye averages me sabse bada", aur ye wahi bhi hai jo **"sabse bada poora number `m` jiske liye kisi daur ka average kam se kam `m` ho"**. Wo aakhri roop tez hal ki chaabi banega, to use pakad kar rakho.

Wo details jo output tay karti hain:

- **Profits negative ho sakte hain.** Bure mahine me har daur nuksaan me ho sakta hai, aur tab jawab negative hai.
- **"Kam se kam `k`" matlab lambe daur bhi ginte hain.** `k + 1` dino ka daur `k` dino ke har daur ko hara sakta hai.
- **Jawab hamesha sabse chhote aur sabse bade akele din ke beech hai.** Average kabhi har value se neeche ya har value se upar nahi ho sakta. To `min(p) ≤ answer ≤ max(p)`.
- **Jawab hamesha hai.** Kyunki `k ≤ n`, poora season ek valid daur hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, k, p -> find the best average over stretches of length >= k -> round it down -> print it
```

> **Note:** Negative number ke liye "neeche round" ka matlab minus infinity ki taraf hai: `floor(-2.5) = -3`. C++ aur Java me integers par `/` aur `double` se `long` ka cast dono **0 ki taraf** round karte hain, to wo -2 dete hain. Jab bhi problem negative fraction bana sakti ho, jaan-boojhkar tay karo ki kaise round karoge.

### Input ke baare me sawaal

- Kitne din? **1 se `2 · 10^5` tak.** To hume `O(n log n)` ke paas rehna hai; `O(n^2)` `4 · 10^10` hai.
- Daur kitna lamba hona chahiye? **Kam se kam `k`, `1 ≤ k ≤ n` ke saath.** `k = 1` par har akela din ek daur hai; `k = n` par sirf poora season ginta hai.
- Ek profit kitna bada? **`-10^9` se `10^9` tak.**
- Ek total kitna bada ho sakta hai? **Size me `2 · 10^5 · 10^9 = 2 · 10^14` tak.** Isse 64-bit type chahiye.

### Output ke baare me sawaal

- Kya print hota hai? **1 integer, sabse accha average neeche round kiya.**
- Kya ye negative ho sakta hai? **Haan.** Sample 3 -3 print karta hai.
- Kya ye 0 ho sakta hai? **Haan,** jaise jab sabse accha daur 0.4 ya theek 0 average kare.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** `n = 6, k = 3`, profits `30 -10 25 -40 20 10` → `15`.

**Kyun ye example?** Isme bade fayde aur nuksaan mile hue hain, to sabse accha daur ek nazar me nahi dikhta, aur ye asli search ke liye kaafi lamba hai: jawab -40 se 30 tak kuch bhi ho sakta tha.

**Example 2:** `n = 3, k = 2`, profits `3 0 3` → `2`.

**Kyun ye example?** Theek 2 dino ke 2 daur dono 1.5 average karte hain, jo neeche round hokar 1 hai. Par 3 din ka daur 3 dino me 6 kamaata hai, 2 ka average. Ye dikhata hai ki "kam se kam `k`" sach me maayne rakhta hai.

**Example 3:** `n = 4, k = 2`, profits `-3 -2 -5 -1` → `-3`.

**Kyun ye example?** Har daur nuksaan me hai. Sabse accha average -2.5 hai (din 1 aur 2), aur neeche round karke -3, -2 nahi. Ye us search ko bhi pakadta hai jo maanta hai ki jawab kam se kam 0 hai, aur 0 ki taraf rounding ko bhi.

Example 2 par index 0 se shuru karke har daur likhte hain:

- Din 1 se 2: total 3, length 2, average 1.5.
- Din 2 se 3: total 3, length 2, average 1.5.
- Din 1 se 3: total 6, length 3, average 2.

Sabse accha 2 hai. Agar hum sirf theek `k = 2` length dekhte, to 1 print karte.

Kya koi jaldi wala niyam hai, jaise "sabse accha daur hamesha `k` length ka hota hai"? **Jod** ke liye ye ulti disha me galat hoga (lamba aksar behtar hota hai), aur **averages** ke liye bhi galat hai, jaise Example 2 dikhata hai. Lambe daur me kamzor din ho sakte hain jinhe dono taraf ke mazboot din santulit kar dete hain. Ek jaana-maana tathya hai ki sabse acche daur ko `2k - 1` dino se lamba hone ki zaroorat nahi (lamba daur kam se kam `k` length ke 2 hisson me kaata ja sakta hai, aur unme se 1 kam se kam utna accha hai). Par us tathya ke saath bhi har shuruaat par `k` se `2k - 1` tak sab lengths check karna `O(n · k)` hai, jo `k` lagbhag `n / 2` hone par `O(n^2)` hai. Hume alag idea chahiye.

Observations:

- **Jawab `min(p)` aur `max(p)` ke beech ek poora number hai.** Zyada se zyada `2 · 10^9 + 1` ummeedwar.
- **"Kya jawab kam se kam `m` hai?" ek saaf shakal wala haan/na sawaal hai.** Agar koi daur kam se kam 15 average karta hai, to wo kam se kam 14, 13, aur aage bhi average karta hai. To "kya `m` milta hai?" ke jawab `m` badhne ke saath `yes yes yes ... yes no no ... no` jaise dikhte hain. Jawab aakhri yes hai.
- **Aisi shakal wala haan/na sawaal search kiya ja sakta hai.** Agar hum "kya `m` milta hai?" jaldi bata sakein, to lagbhag 31 sawaalon me aakhri yes dhoondh sakte hain.

### Brute force

Seedha tarika har daur aazmaata hai. Prefix sums ke saath din `l + 1` se `r` ka total `P[r] - P[l]` hai, to har daur O(1) ka hai:

```
P[0] = 0, P[i] = P[i - 1] + p[i]
best = -infinity
for l = 0 to n - 1:
    for r = l + k to n:
        best = max(best, floor((P[r] - P[l]) / (r - l)))
print best
```

Ye sahi hai (ye `r - l ≥ k` length ka har daur dekhta hai), aur yahi hamara `brute.py` hai, jo Python ka `//` use karta hai, ek sacchi floor division. C++ version ko negative totals ke liye apni floor division likhni padegi, kyunki `/` 0 ki taraf round karta hai.

Kitna dheema hai? `r - l ≥ k` wale `(l, r)` jodon ki ginti lagbhag `(n - k)^2 / 2` hai. `n = 2 · 10^5` aur `k = 1` par ye **2 · 10^10** daur hain. Hamara C++ brute force aise test par 8 second se zyada chalta hai, jabki limit 1 second hai; `n = 6 · 10^4` par bhi lagbhag 6 second lagte hain. Ye sirf chhote tests ka checker hai.

### Optimal

Hum observation ke peeche chalte hain: jawab `m` ko binary search karo, aur har `m` ke liye "kya kam se kam `k` dino ka koi daur kam se kam `m` average karta hai?" ka jawab 1 pass me do.

**Kadam 1: "average ≥ m" ko "total ≥ 0" me badlo.** Length `L` aur total `T` wale daur ka average kam se kam `m` tabhi hai jab `T ≥ m · L`, yaani jab `T - m · L ≥ 0`. Aur `T - m · L` daur ka total hai **har din** se `m` ghataane ke baad. To:

> daur kam se kam `m` average karta hai ⟺ har din se `m` ghataane ke baad, uska total kam se kam 0 hai.

Isse division poori tarah hat jaata hai, aur uske saath rounding ki har dikkat bhi.

**Kadam 2: 1 pass me kam se kam `k` length ka aisa daur dhoondho jiska total kam se kam 0 ho.** Maan lo `Q[i] = P[i] - m · i` khiske hue dino ke prefix sums hain (`Q[0] = 0`). Din `j + 1` se `i` ka khiska hua total `Q[i] - Q[j]` hai, aur uski length `i - j` hai. To hume aise `i` aur `j` chahiye jinke liye `i - j ≥ k` aur `Q[i] - Q[j] ≥ 0`. Tay ant `i` ke liye sabse acchi shuruaat wo hai jiska `Q[j]` `j = 0, 1, ..., i - k` me **sabse chhota** ho. To hum `i` ko `k` se `n` tak chalaate hain, `Q[0..i - k]` ka chalta minimum `low` rakhte hain, aur `Q[i] ≥ low` check karte hain:

```
reachable(m):
    low = +infinity
    for i = k to n:
        low = min(low, Q[i - k])      // Q[j] = P[j] - m * j
        if Q[i] >= low: return true
    return false
```

Har kadam minimum me 1 nayi ummeedwar shuruaat `j = i - k` jodta hai, jo theek wahi shuruaat hai jo abhi `i` se kaafi door hui. Ye har sawaal ke liye O(n) hai.

**Kadam 3: closed template se `m` search karo.** Jawab `min(p)` aur `max(p)` ke beech hai, aur `m = min(p)` hamesha milta hai (har din kam se kam `min(p)` hai, to har daur kam se kam utna average karta hai). To:

```
lo = min(p), hi = max(p), ans = lo
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if reachable(mid): ans = mid, lo = mid + 1   // mid works; try larger
    else: hi = mid - 1                           // mid is too high
print ans
```

Loop ke andar `hi - lo ≥ 0` hai, to `(hi - lo) / 2` ek non-negative number ki division hai, isliye ye har language me neeche round hoti hai, chahe `lo` aur `hi` negative hon. Isiliye S4 template `lo + (hi - lo) / 2` likhta hai, `(lo + hi) / 2` nahi: 2 negative numbers ka jod `lo + hi` C++ aur Java me 0 ki taraf round hota hai, jo kuch kadmon me `mid` ko 1 upar khiska deta hai. `ans` aur `lo = mid + 1` ke saath template phir bhi khatam hota hai, par saaf roop tumhe is par sochne se bachata hai.

Example 1 chalaate hain. Profits `30 -10 25 -40 20 10` hain, to `P = 0 30 20 45 5 25 35`, aur range `lo = -40`, `hi = 30` hai.

- `mid = -40 + 70 / 2 = -5`. Kya -5 milta hai? Din 1 se 3 ka average 15 ≥ -5. Haan: `ans = -5`, range `-4..30`.
- `mid = -4 + 34 / 2 = 13`. Din 1 se 3 ka average 15 ≥ 13. Haan: `ans = 13`, range `14..30`.
- `mid = 14 + 16 / 2 = 22`. Har din ko 22 se khiskao: `8 -32 3 -62 -2 -12`. 3 ya zyada dino ke kisi daur ka total non-negative nahi. Nahi: range `14..21`.
- `mid = 14 + 7 / 2 = 17`. Khiska hua: `13 -27 8 -57 3 -7`. Din 1 se 3 ka total -6. Nahi: range `14..16`.
- `mid = 14 + 2 / 2 = 15`. Khiska hua: `15 -25 10 -55 5 -5`. Din 1 se 3 ka total theek 0. Haan: `ans = 15`, range `16..16`.
- `mid = 16`. Khiska hua: `14 -26 9 -56 4 -6`. Din 1 se 3 ka total -3, aur kuch aur behtar nahi. Nahi: range `16..15`, khaali.

Hum 15 print karte hain. Ek `reachable` call ko detail me bhi check karte hain, `m = 15` ke liye. `Q[i] = P[i] - 15 · i` se `Q = 0 15 -10 0 -55 -50 -55` milta hai. `k = 3` ke saath:

- `i = 3`: `low = min(Q[0]) = 0`. `Q[3] = 0 ≥ 0`: haan. Daur din 1 se 3 hai.

Search pehle haan par ruk jaata hai. `m = 16` ke liye `Q = 0 14 -12 -3 -59 -55 -61`:

- `i = 3`: `low = Q[0] = 0`; `Q[3] = -3 < 0`.
- `i = 4`: `low = min(0, Q[1] = 14) = 0`; `Q[4] = -59 < 0`.
- `i = 5`: `low = min(0, Q[2] = -12) = -12`; `Q[5] = -55 < -12`.
- `i = 6`: `low = min(-12, Q[3] = -3) = -12`; `Q[6] = -61 < -12`.

Koi ant kaam nahi karta, to 16 nahi milta.

Ab ek aisa run jahan sab negative hai, kyunki haath se banaaye searches aksar wahin tootte hain. Example 3 me profits `-3 -2 -5 -1` aur `k = 2` hain, to range `lo = -5`, `hi = -1` aur `ans = -5` hai.

- `mid = -5 + 4 / 2 = -3`. -3 ghataane ka matlab har din me 3 jodna hai: `0 1 -2 2`. Din 1 aur 2 ka total 1 hai, jo kam se kam 0 hai. Haan: `ans = -3`, range `-2..-1`.
- `mid = -2 + 1 / 2 = -2` (yahan `1 / 2` 0 hai). Har din me 2 jodne se `-1 0 -3 1` milta hai. Kam se kam 2 dino ke daur ke total -1, -3, -2, -4, -2 aur -3 hain. Koi bhi kam se kam 0 nahi. Nahi: range `-2..-3`, khaali.

Hum -3 print karte hain. Dekho sire par kya hua: asli sabse accha average -2.5 hai. Sawaal "kya -3 milta hai?" haan tha aur "kya -2 milta hai?" nahi, to search -3 par, floor par, utra, bina kabhi -2.5 nikaale. Statement ka rounding niyam end me alag kadam nahi hai; wo sirf poore-number sawaal poochhne se apne aap nikal aata hai.

**Ye sahi kyun hai?** Har `m` ke liye `reachable(m)` tabhi true hai jab kam se kam `k` length ka koi daur kam se kam `m` average kare (Kadam 1 aur Kadam 2). Ye gun monotone hai: sabse acche average ke floor tak har `m` ke liye true, aur uske upar false. Answer variable wala closed search sabse bada `m` lautata hai jahan ye true hai, jo neeche round kiya sabse accha average hai. Shuruaati `ans = lo = min(p)` ek asli milne wali value hai, to agar loop ka har test fail ho jaaye tab bhi jawab sahi hoga.

Ab lalchaane wale galat raaste.

Pehla hai sirf theek `k` dino ke daur dekhna. Ye natural lagta hai, kyunki "theek `k` dino ka sabse accha total" ke liye hum window khiskaate, aur averages chhote daur par "behtar hone chahiye". **Par ye galat jawab deta hai!** Example 2 par ye 2 ki jagah 1 print karta hai. Seekh: "kam se kam" ko asli shart ki tarah padho. Jab problem kahe "kam se kam `k`", to aisa case test karo jahan sabse accha jawab `k` se lamba ho.

Doosra hai search 0 se shuru karna. "Sabse badi value" ke kai search templates `lo = 0, ans = 0` se shuru hote hain kyunki lesson ki problems me jawab lengths ya ginti the. Yahan jawab negative ho sakta hai. Example 3 par `max(p) = -1` ke saath `0..max(p)` par search chalta bhi nahi (turant `lo > hi`), aur shuruaati `ans = 0` print karta hai. Sahi jawab -3 hai. Seekh: `lo` aur `hi` ko us se chuno jo jawab sach me ho sakta hai, yahan `min(p)` aur `max(p)`, aur `ans` ko aisi value se shuru karo jo pakka milti ho.

Teesra hai `double` se search karke cast karna. Kuch learners sabse acche exact average ko 60 rounds tak `double` ki tarah binary search karte hain aur `(long) lo` print karte hain. 2 cheezein tootti hain. `long` me cast 0 ki taraf round karta hai, to -2.5 -2 print hota hai (stage ki galti "`/` toward zero for negatives"). Aur double search sabse acche average ki taraf neeche se badhta hai, to jab sabse accha average theek 15 ho, wo 14.9999999 par ruk kar 14 print kar sakta hai. Integer search dono se bachata hai: wo kabhi bhaag nahi karta, aur sirf exact integer sawaal poochhta hai.

Chautha hai check ke andar overflow. `m · i` `10^9 · 2 · 10^5 = 2 · 10^14` ho sakta hai. Agar `m` aur `i` dono `int` hain, to product 32 bits me banta hai aur `long long` me store hone se **pehle** overflow ho jaata hai. `(long long)(m * i)` likhne se madad nahi hoti; cast multiplication se pehle hona chahiye: `(long long) m * i`, ya `m` ko hi 64-bit variable rakho, jaise hamara code karta hai. Ye theek stage ki galti "`(long) a * b` placement" hai.

> **Note:** Jab answer par search ko "kya average kam se kam `m` hai?" chahiye, to har value se `m` ghataao aur poochho "kya total kam se kam 0 hai?". Division gayab, rounding gayab, aur check ek saadha prefix sum sawaal ban jaata hai.

**C++: check aur closed search, sab 64 bits me.**

```cpp
bool reachable(long long m) {
    long long low = LLONG_MAX;
    for (int i = k; i <= n; i++) {
        long long j = i - k;
        low = min(low, P[j] - m * j);
        if (P[i] - m * i >= low) return true;
    }
    return false;
}

long long ans = lo;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (reachable(mid)) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
cout << ans << "\n";
```

`P` prefix sums ka `vector<long long>` hai, aur `lo`, `hi` sabse chhote aur sabse bade profit se shuru hote hain. `m` ek `long long` hai, to `m * j` aur `m * i` 64-bit products hain.

**Java: wahi.**

```java
static boolean reachable(long m) {
    long low = Long.MAX_VALUE;
    for (int i = k; i <= n; i++) {
        long j = i - k;
        low = Math.min(low, P[(int) j] - m * j);
        if (P[i] - m * i >= low) return true;
    }
    return false;
}

long ans = lo;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (reachable(mid)) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
System.out.println(ans);
```

Java me `long m` aur `int i` ke saath `m * i` pehle `i` ko `long` me badalta hai, to product surakshit hai. Khatra sirf tab hai jab dono factors `int` hon.

## Code likho

Agar "`m` ghataao" wala idea aur template saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `P`, `m`, `lo`, `hi` aur `ans` sab 64-bit hain?
- Kya search `lo = min(p)`, `hi = max(p)`, `ans = lo` se shuru hota hai, 0 se nahi?
- Kya `reachable` ummeedwar shuruaat `j = i - k` ko `Q[i]` compare karne se **pehle** `low` me jodta hai, taaki daur ki length theek `i - j ≥ k` ho?
- Kya comparison `Q[i] >= low` hai (theek 0 ka total matlab average theek `m` hai, jo ginta hai)?
- Kya `mid` `lo + (hi - lo) / 2` se nikla hai?
- Kya loop `i` ko `n` tak, aakhri samet, chalata hai, taaki aakhri din par khatam hone wala daur check ho?

[[code-tabs]]

Sab 5 programs jawab ko sabse chhote aur sabse bade profit ke beech search karte hain aur har andaaze ko 1 pass me test karte hain. C++, Java, C aur JavaScript versions chalte minimum ke saath saadha loop use karte hain. Python version wahi pass built-in tools se karta hai taaki `2 · 10^5` dino par 31 passes tez rahein: `map(sub, P, steps)` `Q` banata hai, `accumulate(..., min)` chalta minimum banata hai, aur `any(map(ge, ...))` `Q[t + k]` ko `Q[0..t]` ke minimum se compare karta hai. JavaScript numbers 2^53 tak exact hain, aur yahan har value lagbhag 4 · 10^14 se neeche rehti hai, to saadhe numbers surakshit hain.

## Jaancho aur seekho

Sample 1 par code chalaate hain aur range ko chhota hote dekhte hain.

[[visual:best-average-dry-run]]

Range `-40..30` se shuru hoti hai. Andaaze -5 aur 13 milte hain, 22 aur 17 nahi, 15 milta hai aur 16 nahi. 6 sawaalon ke baad range khaali hai aur jawab 15 hai.

**Time complexity:** O(n log V), jahan `V` range `max(p) - min(p)` ka size hai, zyada se zyada `2 · 10^9`. Ye `2 · 10^5` kadmon ke lagbhag 31 passes hain, kul lagbhag 6 · 10^6 kadam. Brute force ko lagbhag 2 · 10^10 chahiye.

**Space complexity:** prefix sums ke liye O(n).

Dilchasp observations:

- **Sabse acche average ka sawaal haan/na sawaal ban gaya.** "Kya jawab kam se kam `m` hai?" `m` me monotone hai, to answer par search lagta hai.
- **Andaaza ghataane se averages jod ban jaate hain.** Har daur ka average bina kisi division ke `m` se compare hota hai.
- **Chalta minimum "kam se kam `k`" ko muft me sambhaalta hai.** Wo har kaafi peeche wali shuruaat rakhta hai, to `≥ k` ki sab lengths ek saath cover hoti hain.
- **Jawab ki range data se aati hai.** `min(p)` aur `max(p)` har average ko baandhte hain, aur `min(p)` hamesha surakshit shuruaati jawab hai.
- **Neeche round karna search me hi bana hai.** Kyunki search sirf integer sawaal poochhta hai, uska aakhri yes theek sabse acche average ka floor hai, negative values ke liye bhi.

Humne kaise test kiya:

- Brute force ne, Python ki floor division ke saath har daur aazmaakar, har chhota test check kiya.
- Jin tests me 3 din har 2-din ke daur ko haraate hain (`3 0 3`, `10 0 10 0 10`, aur baari-baari profits) wo theek-`k` wala idea pakadte hain.
- Jin tests me har profit negative hai, aur kuch jahan averages 0 se neeche .5 par khatam hote hain, wo `lo = 0` aur 0 ki taraf rounding pakadte hain.
- Exact poore averages (15, 7, -1) wale tests theek neeche rukne wale `double` search ko pakadte hain.
- `10^9` ke paas profits aur `6 · 10^4` tak `n` wale tests `m · i` ko 2^31 se aage aur totals ko 2^31 se aage dhakelte hain.
- `n = 2 · 10^5` aur chhote `k` wale tests brute force ko kai seconds chalaate hain.

Aam galtiyan:

- Sirf theek `k` dino ke daur check karna.
- Jab jawab negative ho sakta hai tab search 0 se shuru karna.
- Negative averages ke liye 0 ki taraf round karna: stage ki galti "`/` toward zero for negatives".
- `int` factors ke saath `(long long)(m * i)` likhna: stage ki galti "`(long) a * b` placement".
- Prefix sums ko `int` me rakhna (stage ki overflow galti).
- `>=` ki jagah `Q[i] > low` compare karna, jo theek `m` average wale daur chhod deta hai.
- `low` ko `Q[i - k + 1]` ya `Q[i]` se update karna, jo `k` se chhote daur allow karta hai: stage ka "off-by-one in a window".

Answer par search S4 ke chapter **Binary search on the answer** me sikhaaya gaya tha (`tempo-capacity-in-d-days` aur `stall-spacing-for-cows` jaisi problems ke saath), aur "ab tak ka sabse chhota prefix" wala check **Subarrays and Kadane** aur **Prefix sums** se aata hai. S4 me sabse kareebi rishtedaar `best-stretch-min-length-k` hai, jo kam se kam `k` dino ke daur ka sabse accha **total** poochhta hai: use kisi search ki zaroorat nahi, kyunki total length par us tarah nirbhar nahi karta jaise average karta hai.

Interview follow-ups:

- **Agar sabse accha exact average fraction ki tarah print karna ho?** Sabse acche daur ki length `k` aur `2k - 1` ke beech hai; integer search floor de de, to tum usi check se fractions par search kar sakte ho, ya 128 bits me cross-multiplication se fractions ko exact compare kar sakte ho.
- **Agar sawaal sabse acche average ki jagah sabse acche median ka ho?** "`m` ghataao" ki jagah "agar din kam se kam `m` hai to +1, warna -1" rakho, aur poochho ki kya kam se kam `k` length ke kisi daur ka total positive hai. Wahi search aur wahi chalta minimum kaam karte hain.
- **Agar alag `k` wali kai queries hon?** Har query O(n log V) leti hai. `k` badhne par jawab sirf ghat sakta hai, kyunki kam daur qualify karte hain; ye accha sanity check hai, par bahut saari queries ke liye tumhe har query ke 1 search se chaalaak idea chahiye.
- **Agar daur aakhri din se pehle din par lipat sake?** Array ko double karo, aur lengths ko zyada se zyada `n` tak simit karo; tab chalte minimum ko sliding window minimum (ek deque) chahiye, kyunki purani shuruaatein nikalni bhi chahiye.

**Revision card:** Integer `m` ko `[min(p), max(p)]` me search karo, `ans = lo`; `m` ko `Q[i] = P[i] - m · i` aur chalte `low = min(Q[0..i - k])` se test karo; milta hai agar kisi `i ≥ k` ke liye `Q[i] ≥ low`; O(n log V); 64-bit products.

**Sabse accha average dhoondhne ke liye bhaag dena chhodo: jawab ka andaaza lagao, use har din se ghataao, aur chalte minimum wala prefix sum haan ya na bole.**
