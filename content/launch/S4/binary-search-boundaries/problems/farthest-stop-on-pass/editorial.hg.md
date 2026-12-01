## Samasya

**Padosi stops ke beech positive kiraye `f[1..n - 1]` diye hain. `q` sawaariyon ke jawab do: ek sawaari stop `l` par card balance `B` ke saath chadhta hai; wo sabse door ka stop `r ≥ l` print karo jiska `l` se kiraya, `f[l] + ... + f[r - 1]`, zyada se zyada `B` hai.**

```
Input:
6 4
10 20 5 15 30
1 35
2 24
3 0
4 100

Output:
4
3
3
6
```

Stop 1 se kiraye jud kar 10 (stop 2), 30 (stop 3), 35 (stop 4), 50 (stop 5) aur 80 (stop 6) bante hain. 35 ka balance stop 4 ka theek paisa hai. Stop 2 se stop 3 ke 20 lagte hain aur stop 4 ke 25, jo 24 se zyada hai, to stop 3. 0 ka balance sawaari ko stop 3 par rakhta hai. Stop 4 se 100 rupaye aakhri stop, 6, tak ke 45 se zyada hain.

## Samasya samjho

Turant code par mat koodo. Sawaal ek chalne jaisa lagta hai ("paise khatam hone tak dete raho"), aur har sawaari par chalna bahut dheema hai. Par is problem me ek sorted list chhupi hai, aur use dekhte hi chalna binary search ban jaata hai.

Statement dobara padho aur zaroori hisse mark karo:

- `n` stops hain aur **`n - 1` kiraye**. `f[i]` **stop `i` se stop `i + 1` ke kadam** ka kiraya hai. Inke indexes sahi rakhna aadha kaam hai.
- Har kiraya **kam se kam 1** hai. **Ye zaroori hai:** isi se sawaari jitna door jaaye, kharcha utna hi badhta hai.
- `l` se `r` ki sawaari `f[l] + ... + f[r - 1]` ki hai: beech ke kadam, stop `r` "par" koi kiraya **nahi**. `l` par rukna 0 ka hai.
- Card tab pay karta hai jab kiraya **zyada se zyada `B`** ho. `B` ke barabar kiraya theek hai.
- Sawaari sirf **aage** jaata hai, to `r ≥ l`, aur jawab kabhi `l` se chhota nahi.

Ye raha Sample 1 route ki tasveer ke roop me:

```
stop:   1 ---10--- 2 ---20--- 3 ---5--- 4 ---15--- 5 ---30--- 6
```

"Stop 2 se 24 ke saath" wala sawaari stop 3 tak 20 deta hai, aur stop 4 ke liye 5 aur, kul 25, chahiye. 25 24 se zyada hai, to jawab 3 hai.

> **Note:** Interview me pehle poochho "kya kiraye hamesha positive hain?". 0 ya negative kiraye (refund) ke saath kharcha lagataar nahi badhta, aur neeche wali binary search galat hoti. Poora hal statement ki isi 1 line par tika hai.

Hal ki shakal, hal jaanne se pehle:

```
read n, q and the fares -> prepare something in O(n) -> answer each (l, B) in O(log n) -> print q lines
```

### Input ke baare me sawaal

- Kitne stops? **2 se 2 · 10^5 tak.** To kiraye ki line me kam se kam 1 number hai.
- Kitne sawaari? **1 se 2 · 10^5 tak.**
- Ek kiraya kitna bada? **1 se 10^9 tak.**
- Ek balance kitna bada? **0 se 10^15 tak.** Ye `int` me nahi aata.
- Kya koi sawaari aakhri stop par chadh sakta hai? **Haan.** Tab jawab `n` hai.

### Output ke baare me sawaal

- Kitni lines? **Har sawaari ki 1, `q` lines.**
- Kya hamesha jawab hai? **Haan**: `l` par rukna 0 ka hai, to `r = l` hamesha chalta hai.
- Kul kiraya kitna bada ho sakta hai? `(n - 1) · 10^9` tak, lagbhag `2 · 10^14`. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`. Jawab khud ek stop number hai aur `int` me aata hai.

Ab task samajh aa gaya. Chalo hal dhundhte hain.

## Hal tak pahuncho

Kuch sawaariyon ke jawab haath se nikaalte hain.

**Example 1:** Sample 1, kiraye `10 20 5 15 30`, sawaari `(1, 35)`, `(2, 24)`, `(3, 0)`, `(4, 100)` → `4`, `3`, `3`, `6`.

**Kyun ye example?** Isme ek balance hai jo theek pay karta hai (stop 4 ke liye 35), ek balance jo 2 stops ke beech khatam hota hai (24), 0 ka balance, aur ek balance jo zaroorat se zyada hai (100 ant tak pahunchata hai). Sawaari ke khatam hone ka har tareeka ek baar dikhta hai.

**Example 2:** kiraye `1000000000 1000000000`, sawaari `(1, 2000000000)`, `(1, 1999999999)`, `(2, 999999999)` → `3`, `2`, `2`.

**Kyun ye example?** Kul kiraya 2000000000 pehle se `int` limit ke paas hai, aur ek teesra kiraya use paar kar deta. Theek kiraye se 1 rupaya kam sawaari ko 1 stop peeche rokta hai. Agle kiraye se zara kam balance sawaari ko wahin rakhta hai.

**Example 3:** kiraye `4 4 4 4`, sawaari `(5, 7)`, `(1, 8)`, `(2, 11)` → `5`, `3`, `4`.

**Kyun ye example?** Aakhri stop par khade sawaari ke paas jaane ki jagah nahi. Barabar kiraye haath se check karna aasan banate hain: 8 rupaye theek 2 kadam hain, 11 rupaye 2 kadam aur thoda sa.

**Example 4:** kiraye `7 1 1`, sawaari `(1, 6)`, `(2, 2)` → `1`, `4`.

**Kyun ye example?** Pehla hi kadam 7 ka hai, 6 se zyada, to stop 1 wala sawaari bilkul nahi hil sakta, jabki baad ke kadam saste hain. Jo sawaari mehenga kadam "chhod" sakta, use alag jawab milta, aur statement ye allow nahi karta.

Chalo stop `l` se shuru karke Example 1 haath se, dheemi tarah, hal karte hain: kiraya pe kiraya do.

- Sawaari `(1, 35)`: 10 do (kharcha 10, stop 2 par), 20 do (kharcha 30, stop 3 par), 5 do (kharcha 35, stop 4 par). Agla kiraya 15 hai, aur `35 + 15 = 50 > 35`. **4** par ruko.
- Sawaari `(2, 24)`: 20 do (kharcha 20, stop 3 par). Agla kiraya 5 hai, aur `20 + 5 = 25 > 24`. **3** par ruko.
- Sawaari `(3, 0)`: agla kiraya 5 hai, aur `0 + 5 > 0`. **3** par raho.
- Sawaari `(4, 100)`: 15 do (kharcha 15, stop 5 par), 30 do (kharcha 45, stop 6 par). Agla stop nahi hai. **6** par ruko.

Ab stop 1 se chalte totals dekho: `0, 10, 30, 35, 50, 80`. Inhe `p[1..6]` kaho. Haath ke hisaab ka har number inme se 2 ka antar hai. Stop 2 se stop 4 ka kiraya `p[4] - p[2] = 35 - 10 = 25` hai.

Observations:

- **`l` se `r` ka kiraya prefix sums ka antar hai.** `p[i]` stop 1 se stop `i` ka kiraya ho, `p[1] = 0` aur `p[i] = p[i - 1] + f[i - 1]` ke saath. Tab `l` se `r` ka kiraya `p[r] - p[l]` hai. Ye prefix sums chapter ka range sum hai.
- **`p` strictly badhta hai.** Har kadam kam se kam 1 ka kiraya jodta hai. To `p` ek sorted list hai, aur sorted lists par binary search ho sakti hai.
- **"Kya card stop `r` tak pahuncha sakta hai?" true, ..., true, false, ..., false hai.** Test `p[r] - p[l] ≤ B` hai, yaani `p[r] ≤ p[l] + B`. `r` badhne par `p[r]` badhta hai, to ek baar false hua to false hi rehta hai. `r = l` par ye true hai (kiraya 0).
- **To jawab `r = l..n` par `p[r] ≤ p[l] + B` ka last true hai.** Ye "last true" template hai, default `l` ke saath.

**Recap.** (1) `p` banao. (2) Har sawaari "`l..n` me aakhri `r` jiske liye `p[r] ≤ p[l] + B`" ban jaata hai. (3) Ye 1 binary search hai. (4) `p` aur `p[l] + B` ko 64 bits chahiye.

**Pehle ek galat raasta.** "Dhundho paise kahan khatam hote hain" first true jaisa lagta hai: pehla stop jiska card pay **nahi** kar sakta. To haath `p[r] > p[l] + B` par first true likhta hai aur wahi `r` print karta hai. Example 1 me sawaari `(1, 35)` par: `p[r] > 35` wala pehla stop 5 hai (`p[5] = 50`), aur ye 5 print karta hai. **Lekin ye galat jawab hai!** Sawaari stop 4 tak pahunch sakta hai, 5 tak nahi. Pehla false stop jawab se 1 aage hai; jawab usse theek pehle wala stop hai. Jab koi stop zyada door nahi (sawaari `(4, 100)`), search ko koi true nahi milta aur wo apna default lautati hai; default `n` ke saath wo sawaari sanyog se sahi hota hai, jo bug ko pakadna mushkil banata hai. **Seekh: tay karo sawaal last true maangta hai ya first false, aur theek wahi dhundho. "Sabse door ka stop jahan pahunch sakta hoon" last true hai; ise "pehla stop jahan nahi pahunch sakta, minus 1" me badalna bhi chalta hai, par sirf tab jab minus 1 karo aur default dhyaan se chuno.**

**Ek doosra galat raasta.** Koi test `p[r] - p[l] < B` likhta hai, "balance kaafi hona chahiye" ko "paise bachne chahiye" padh kar. Sawaari `(1, 35)` par stop 4 ki sawaari theek 35 ki hai, aur `35 < 35` false hai, to ye 3 print karta hai. **Lekin ye galat jawab hai!** Statement kehta hai balance ke barabar kiraya theek hai. **Seekh: budget ka seema wala case (poora budget kharch karna) 1 character se tay hota hai, `<` ya `≤`. Statement me wo vaakya dhundho jo ise tay karta hai, aur ek test rakho jahan ye hota hai.**

### Brute force

Seedha tareeka haath wala hisaab hai: kiraya pe kiraya do.

```
for each rider (l, B):
    r = l, spent = 0
    while r < n and spent + f[r] <= B:
        spent += f[r]
        r += 1
    print r
```

Ye saaf sahi hai: ye theek un kadamon ke kiraye deta hai jo leta hai, aur pehle aise kadam se theek pehle rukta hai jiska paisa nahi de sakta. Ye 64-bit `spent` use karta hai.

Kitna dheema? Ek sawaari `n - 1` kadam tak chal sakta hai. `n = 2 · 10^5` aur `q = 2 · 10^5` ke saath ye `4 · 10^10` steps hain. Hamare sabse bade tests me (2 · 10^5 stops, 4.5 · 10^4 sawaari jo stop 1 ke paas chadhte hain aur lagbhag ant tak jaate hain) ye lagbhag `9 · 10^9` steps hain, aur C++ version 1 second ki limit ke saamne lagbhag 4 second leta hai. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Har sawaari wahi kiraye dobara, 1-1 karke, jodta hai. Chalte totals har sawaari ke liye same hain; sirf shuruaat aur budget badalte hain.

### Optimal

Jodna ek baar karo, aur har sawaari ke liye dhundho.

**Step 1: prefix kiraye.** `p[1] = 0`, aur `i = 2..n` ke liye `p[i] = p[i - 1] + f[i - 1]`, 64 bits me.

**Step 2: har sawaari.** `lim = p[l] + B` lo. Stop `r` theek tab pahunch me hai jab `p[r] ≤ lim`. `r = l..n` par last true chalao:

```
lim = p[l] + B
lo = l, hi = n, ans = l
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if p[mid] <= lim: ans = mid, lo = mid + 1
    else: hi = mid - 1
print ans
```

Default `ans = l` surakshit hai kyunki `p[l] ≤ p[l] + B` hamesha true hai; search asal me `ans` ko kam se kam ek baar set karegi, par `l` se shuru karna batata hai ki "koi kadam mumkin nahi" ka matlab kya hai.

Chalo Example 1 chalaate hain. Step 1: `p[1..6] = 0, 10, 30, 35, 50, 80`.

- Sawaari `(1, 35)`: `lim = 0 + 35 = 35`. Range 1..6: `mid = 3`, `p[3] = 30 ≤ 35`, `ans = 3`, `lo = 4`. `mid = 5`, `p[5] = 50 > 35`, `hi = 4`. `mid = 4`, `p[4] = 35 ≤ 35`, `ans = 4`, `lo = 5`. Khatam: **4**.
- Sawaari `(2, 24)`: `lim = 10 + 24 = 34`. Range 2..6: `mid = 4`, `p[4] = 35 > 34`, `hi = 3`. `mid = 2`, `p[2] = 10 ≤ 34`, `ans = 2`, `lo = 3`. `mid = 3`, `p[3] = 30 ≤ 34`, `ans = 3`, `lo = 4`. Khatam: **3**.
- Sawaari `(3, 0)`: `lim = 30`. Range 3..6: `mid = 4`, `35 > 30`, `hi = 3`. `mid = 3`, `30 ≤ 30`, `ans = 3`. Khatam: **3**.
- Sawaari `(4, 100)`: `lim = 35 + 100 = 135`. Range 4..6: `mid = 5`, `50 ≤ 135`, `ans = 5`, `lo = 6`. `mid = 6`, `80 ≤ 135`, `ans = 6`. Khatam: **6**.

Saare 4 haath ke hisaab se milte hain. Aur Example 2: `p = 0, 1000000000, 2000000000`. Sawaari `(1, 2000000000)` ka `lim = 2000000000` hai, aur `p[3] = 2000000000 ≤ lim`, to stop 3. Sawaari `(1, 1999999999)` ka `lim = 1999999999 < p[3]`, to stop 2. Sawaari `(2, 999999999)`: `lim = 1000000000 + 999999999 = 1999999999`, aur sirf `p[2]` fit hota hai, to stop 2. 1 aur stop aur kiraye ke saath `p[4]` 3000000000 hota, `int` limit ke paar.

Example 4 (`7 1 1`) dikhata hai ki mehenge kadam ke baad ke saste kadam madad kyun nahi karte. `p = 0, 7, 8, 9`. Sawaari `(1, 6)` ka `lim = 6` hai, aur 1..4 par sirf `p[1] = 0` fit hota hai, to jawab 1 hai: sawaari pehla kadam pay nahi kar sakta, to uske peeche ke stops maayne nahi rakhte. Sawaari `(2, 2)` ka `lim = 7 + 2 = 9` hai, aur `p[2], p[3], p[4]` sab `≤ 9` hain, to jawab 4 hai: stop 2 se raaste me sirf 2 saste kadam hain. Search kabhi `l` se pehle ke stops nahi dekhti, to 7 wala kadam is sawaari ke liye kabhi nahi ginta.

> **Note:** Hum har `p[mid]` se `p[l]` ghataane ki jagah `p[l]` me `B` jodte hain. Dono ek hi cheez milate hain, `p[mid] - p[l] ≤ B`, par `lim` har sawaari ke liye ek baar nikalta hai, aur loop 2 rakhe hue numbers milata hai. 64 bits me koi overflow nahi: `p[l] + B` zyada se zyada lagbhag `1.2 · 10^15` hai.

**C++.**

```cpp
vector<long long> p(n + 1, 0);
for (int i = 2; i <= n; i++) p[i] = p[i - 1] + f[i - 1];
// for each rider (l, b):
long long lim = p[l] + b;
int lo = l, hi = n, ans = l;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (p[mid] <= lim) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
```

`f` aur `p` `long long` hain, aur `b` `long long` ke roop me padha jaata hai. Indexes `lo`, `hi`, `mid` stop numbers hain, zyada se zyada `2 · 10^5`, to unke liye `int` theek hai.

**Java.**

```java
long[] p = new long[n + 1];
for (int i = 2; i <= n; i++) p[i] = p[i - 1] + f[i - 1];
// for each rider (l, b):
long lim = p[l] + b;
int lo = l, hi = n, ans = l;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (p[mid] <= lim) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
```

Java me `int` overflow bina warning ke ghoom jaata hai. `int[] p` ke saath `10^9` ke 3 kiraye hi 3000000000 ki jagah `-1294967296` dete hain, aur phir search bekaar cheezein milati hai. Isliye `p` shuru se `long[]` hai, aur `b` `nextLong` se padha jaata hai.

**Ye sahi kyun hai?** Sawaari `(l, B)` ke liye stop `r ≥ l` tab pahunch me hai jab kiraya `p[r] - p[l]` zyada se zyada `B` ho, yaani jab `p[r] ≤ p[l] + B`. Kiraye kam se kam 1 hain, to `p` strictly badhta hai, aur pahunch wale `r` ka set kisi `r*` ke liye `l, l + 1, ..., r*` hai: true, phir false. `l..n` par last-true template theek `r*` lautata hai. Aur `r* ≥ l` kyunki `r = l` hamesha pahunch me hai.

**Library note.** C++ me `upper_bound(p.begin() + l, p.end(), lim) - p.begin() - 1` wahi jawab hai: `lim` se bada pehla `p` value, minus 1 index. Python me `bisect_right(p, lim, l) - 1`. Ye galat raaste wala first-false-minus-1 roop hai, sahi kiya hua. Ye bhi pass hote hain.

**Agar kiraye positive na hote to?** Tab `p` sorted na hota, "pahunch me" stops ka prefix na hota, aur sawaal hi badal jaata (kya sawaari mehenga kadam paar kar sakta hai agar baad me refund aaye?). Binary search lagu nahi hoti. Ye aam niyam hai: **prefix sums par binary search ko 1 sign ki values chahiye**. Agar 0 ke kiraye allowed hote, to `p` non-decreasing hota; last true tab bhi sahi rehta, kyunki wo phir bhi `p[r] ≤ lim` wala sabse door `r` dhundhta hai.

**Sliding window kyun nahi?** Sliding window chapter **1** budget ke liye "budget ke andar sabse lamba hissa" 2 pointers chala kar deta hai. Yahan har sawaari ki apni shuruaat aur apna budget hai, kisi bhi kram me, to slide karne ke liye ek window nahi. Prefix sums aur har sawaari par 1 search har sawaal ko akele O(log n) me sambhaalte hain.

**Complexity ke dabbe.** Brute force worst case me O(n · q) hai. O(n log n) ya O(q log n) kisi sorted cheez par har sawaal ki binary search sujhata hai: `p` wahi sorted cheez hai. O(n + q) ke liye har jawab O(1) me chahiye, aur manmaani shuruaat aur budget ke saath uske liye koi seedhi table nahi. To O(n + q log n) swaabhaavik lakshya hai.

## Code likho

Agar `p` ko sorted list ki tarah dekhna saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `p[i]` stop 1 se stop `i` ka kiraya rakhta hai, `p[1] = 0` ke saath, `f[i - 1]` se bana?
- Kya `f`, `p`, `B` aur `lim` sab 64-bit hain?
- Kya search range `l..n` hai, dono inclusive, default `ans = l` ke saath?
- Kya test `p[mid] ≤ lim` hai, `≤` ke saath?
- Kya true branch `lo` ko upar le jaati hai (`lo = mid + 1`), jaisa last true chahta hai?
- Kya input tez padha jaata hai, aur `q` jawab 1 output string me jama hote hain?

**Indexes ke baare me.** Kiraye `n - 1` numbers ki tarah diye jaate hain. Code unhe `f[1..n - 1]` me rakhta hai, taaki `f[i]` stop `i` se stop `i + 1` ka kadam ho, theek statement jaisa. Tab `p[i] = p[i - 1] + f[i - 1]` padhta hai "stop `i` ka kiraya stop `i - 1` ka kiraya plus wo kadam jo `i` par pahunchta hai". 0-based storage ko 1-based stops ke saath milana yahan sabse aam bug hai, aur ye har jawab ko 1 stop khiska deta hai.

**Input ke size ke baare me.** Sabse bade tests me 2 · 10^5 stops aur hazaaron sawaari hain, 900 KB ke paas. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath `BufferedReader`), aur dono print se pehle poora output banate hain. `10^9` ke kiraye wale tests chhote hain, taaki wo phir bhi fit hon, aur wo `p` ko `2^31 - 1` ke paar le jaate hain.

**Overflow kaisa dikhta hai.** `10^9` ke 3 kiraye wale edge test me sawaari `(1, 2999999999)` ko stop 3 par rukna chahiye. `int` prefix sums ke saath `p[4]` -1294967296 ban jaata hai, jo limit se kam hai, to search sochti hai stop 4 sabse sasta stop hai aur 4 print karti hai. Kuch crash nahi hota. Ghooma hua value asli ke paas bhi nahi, aur uska sign galat hai, jo us sorted kram ko tod deta hai jis par poori search tiki hai. Bade kiraye wala ek test ise pakadne ke liye kaafi hai, isiliye hidden tests me aise kai hain.

**First-false roop, sahi tarah.** Agar tumhe pehla zyada door wala stop dhundhna pasand hai, to `l..n` par `p[r] > lim` ka first true default `n + 1` ("koi stop zyada door nahi") ke saath use karo, aur us index minus 1 print karo. Sawaari `(1, 35)` ke liye pehla `p[r] > 35` stop 5 hai, aur `5 - 1 = 4`. Sawaari `(4, 100)` ke liye aisa koi stop nahi, default `n + 1 = 7` wapas aata hai, aur `7 - 1 = 6`. Dono roop theek hain; unhe milana (ek dhundhna, doosra print karna) hi bug hai.

**Brute force ke saath test karo.** Chhote kirayon wale random chhote routes, aur aise sawaari jinke balance theek kisi kiraye ke total, 1 kam, 0 aur bahut bade hon: binary search ko chalne wale hal se milao. Theek balance jaan-boojh kar mix me hone chahiye; random balance shayad hi kabhi theek total par girte hain, aur `<` aise hi bach nikalta hai.

[[code-tabs]]

C++, Java aur Python code kadam-kadam milte hain: kiraye padho, 1 loop me `p` banao, phir har sawaari ke liye `lim` nikalo, `l..n` par last true chalao, aur stop jama karo. C version sirf `p` rakhta hai, har kiraya seedha chalte total me padhta hai. JavaScript numbers lagbhag `9 · 10^15` tak exact hain, aur yahan har `lim` lagbhag `1.2 · 10^15` se neeche rehta hai, to plain numbers surakshit hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum prefix kiraye stop-dar-stop badhte dekhte hain, aur phir har sawaari ki limit aur wo stop jahan search rukti hai.

[[visual:bus-card-dry-run]]

`p` 0, 10, 30, 35, 50, 80 banta hai. Limits 35, 34, 30 aur 135 hain, aur searches stop 4, 3, 3 aur 6 par rukti hain.

**Time complexity:** `p` banane ke liye O(n), aur har sawaari ke liye O(log n), `n = 2 · 10^5` ke liye lagbhag 18 steps. Kul O(n + q log n), limits par lagbhag `3.8 · 10^6` steps, jabki chalne wale hal ke `4 · 10^10` tak.

**Space complexity:** `p` ke liye O(n) (aur kiraye, jo C version rakhta bhi nahi).

Dilchasp observations:

- **Positive values prefix sums ko sorted banati hain.** Wahi 1 baat range-sum sawaal ko binary search me badal deti hai.
- **Budget ka sawaal last true hai.** "Main kitna door ja sakta hoon" wo aakhri `r` hai jahan kharcha fit hota hai.
- **Loop ke andar ghataane se right side me jodna saaf hai.** `p[mid] ≤ p[l] + B` rakhi values ko 1 pehle se nikali limit se milata hai.
- **Last true ka default shuruaat hai.** Wahin rukna hamesha fit hota hai, to jawab kabhi `l` se neeche nahi.
- **Jawab chhota hai, jod nahi.** Stop numbers `int` me aate hain; jude hue kiraye ko 64 bits chahiye.

Humne kaise test kiya:

- Brute force ne, kiraya-dar-kiraya chal kar, har chhota test check kiya.
- Kisi stop tak ke theek kiraye wale balance `≤` ki jagah `<` pakadte hain.
- Theek kiraye se 1 kam balance check karte hain ki sawaari 1 stop pehle rukta hai.
- `B = 0` aur stop `n` wale sawaari default `ans = l` check karte hain.
- Balance se bada pehla kiraya, uske baad saste kirayon ke saath, check karta hai ki sawaari kadam chhod nahi sakta.
- `10^9` ke kiraye `p` ko `2^31 - 1` ke paar le jaate hain, jo `int` prefix sums pakadta hai.
- Pehla na pahunchne wala stop print karna lagbhag har test par fail hota hai.
- Lagbhag ant tak jaane wale sawaariyon ke saath 2 · 10^5 stops har sawaari par chalna pakadte hain.

Aam galtiyan:

- Usse pehle wale stop ki jagah wo pehla stop print karna jiska card pay nahi kar sakta.
- Budget ke liye `≤` ki jagah `<` use karna.
- `p` ko 32-bit `int` me rakhna.
- Kirayon ko 1 se khiskana (`f[i - 1]` ki jagah `f[i]` lena), to har sawaari 1 galat kadam ki ho jaati hai.
- `l..n` ki jagah `1..n` par dhundhna, jo sawaari ke peeche ka stop lauta sakta hai.

Is chapter ke related problems: `wide-gap-pairs-count` (ek first true jo element ke apne index ke theek baad shuru hota hai), `last-affordable-day` (sorted list par wahi last true, bina prefix sums ke) aur `kth-missing-token` (har index se nikali value par binary search, wo bhi 64 bits me).

Interview follow-ups:

- **Agar sawaari peeche bhi ja sake, aur kisi bhi disha me sabse door ka stop chahe to?** Left me ek doosri search karo, `1..l` par `p[l] - p[r] ≤ B` ka first true, aur 2 faasle milao.
- **Agar har sawaari budget me sabse zyada stops chahe, kahin se bhi shuru karke?** Ye `B` tak ke jod wali sabse lambi window hai, sliding window problem, har budget par O(n).
- **Agar sawaariyon ke beech kiraye badlein to?** Prefix sums puraane ho jaate hain. `p` ke liye Fenwick tree use karo, aur us par dhundho: ya to normal binary search se O(log² n), ya tree me neeche chal kar O(log n).
- **Agar card par daily cap ho, aur har sawaari ek fixed boarding fee bhi de to?** Pehle `B` se fee ghatao (agar negative ho, to sawaari chadh nahi sakta), phir pehle jaisa dhundho.
- **Agar route ek loop ho to?** Kiraye ki list double karo (stops `1..n` aur phir `1..n` dobara) aur `2n` stops par `p` banao; `l` se sawaari `l..l + n - 1` par jaati hai.

**Revision card:** `p[1] = 0`, `p[i] = p[i - 1] + f[i - 1]` (64-bit); `lim = p[l] + B`; `r = l..n` par `p[r] ≤ lim` ka last true, default `l`; O(n + q log n); kiraye positive hone chahiye; kabhi pehla na pahunchne wala stop print mat karo, kabhi `<` mat lo.

**Jab kharche sirf badhte hon, to "is budget se kitna door ja sakta hoon?" prefix sums par last true hai.**
