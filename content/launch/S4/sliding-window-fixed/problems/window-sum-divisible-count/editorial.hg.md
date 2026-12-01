## Samasya

**Ek dairy booth ke rozana results `p[1..n]` diye hain (nuksaan negative hai), aur numbers `k`, `m` aur `r`. `k` lagaataar dinon ke wo tukde gino jinka total `m` se divide karne par theek `r` remainder chhodta hai. Remainder hamesha 0 aur `m - 1` ke beech hota hai, negative total ke liye bhi.**

```
Input:
8 3 5 3
4 -2 -9 6 1 -7 8 2

Output:
3
```

3 dinon ke 6 tukdon ke total -7, -5, -2, 0, 2 aur 3 hain. `m = 5` ke saath wo 3, 0, 3, 0, 2 aur 3 chhodte hain. Unme se teen 3 chhodte hain: din 1 se 3, din 3 se 5 aur din 6 se 8.

## Samasya samjho

Turant code par mat koodo. Ye problem saade window sum jaisa dikhta hai, aur window wala hissa saada hi hai. Jaal us shabd me hai jise statement dhyan se define karta hai: **remainder**.

- **Input** `n` integers hain, har din ka ek. Wo positive (munafa), negative (nuksaan) ya 0 ho sakte hain.
- **Tukda** theek `k` lagaataar dinon ki window hai. Aisi `n - k + 1` hain: pehli din 1 se shuru hoti hai, aakhri din `n` par khatam hoti hai.
- Total `T` ka **remainder** `0..m - 1` me wo `t` hai jiske liye `T - t` `m` ka multiple hai. Positive total ke liye ye aam bachi rakam hai. Negative total ke liye bhi ye **0 aur `m - 1` ke beech hi hai**: `m = 5` ke saath `-7` 3 chhodta hai, kyunki `-7 = -10 + 3`.
- **Output** 1 number hai: kitni windows theek `r` chhodti hain.

Ye raha Sample 1, har window ka total us din ke neeche jahan wo window khatam hoti hai:

| din | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| p | 4 | -2 | -9 | 6 | 1 | -7 | 8 | 2 |
| yahan khatam hone wale 3 dinon ka total | - | - | -7 | -5 | -2 | 0 | 2 | 3 |
| 5 se remainder | - | - | 3 | 0 | 3 | 0 | 2 | 3 |

Pehle 2 dinon par abhi koi poori window nahi. Din 3 se aage har din theek 1 window khatam karta hai.

> **Note:** Interview me jab problem "remainder" ya "mod" kahe aur numbers negative ho sakte hon, to poochho kaunsa remainder matlab hai. Ganit kehta hai `-7 mod 5 = 3`. C++, Java, C aur JavaScript kehte hain `-7 % 5 = -2`. Python 3 kehta hai. Yahan statement matlab tay karta hai, aur tumhara code statement ke peechhe chalna chahiye, bhasha ke nahi.

`m = 5` ke saath kuch totals par fark ye raha. "Bhasha ka `%`" wo hai jo C++, Java, C aur JavaScript print karte hain; "remainder" wo hai jo statement maangta hai:

| total | -12 | -7 | -5 | -3 | 0 | 3 | 8 | 13 |
|---|---|---|---|---|---|---|---|---|
| bhasha ka `%` | -2 | -2 | 0 | -3 | 0 | 3 | 3 | 3 |
| remainder | 3 | 3 | 0 | 2 | 0 | 3 | 3 | 3 |

0 ya usse zyada ke totals par 2 rows milti hain. Negative totals par wo sirf 5 ke multiples par milti hain (jaise `-5`, jo dono me 0 deta hai). Har doosra negative total theek `m` se alag hai: `-2 + 5 = 3`, `-3 + 5 = 2`. Yahi pattern poora fix hai, jaisa hum dekhenge.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k, m, r and p[1..n] -> for each window of k days: total -> remainder in 0..m-1 -> count the ones equal to r
```

### Input ke sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Window kitni chaudi? **1 se `n` tak.** `k = n` theek 1 window deta hai.
- Kya din negative ho sakta hai? **Haan,** `-10^9` tak. Ye 0 bhi ho sakta hai.
- `m` kitna bada? **1 se 10^9 tak.** `m = 1` par har total 0 chhodta hai.
- `r` kya hai? **0 aur `m - 1` ke beech,** to ye hamesha ek mumkin remainder hai.

### Output ke sawaal

- Kitne numbers? **Theek 1.**
- Kya ye 0 ho sakta hai? **Haan,** jab koi window `r` nahi chhodti.
- Ye kitna bada ho sakta hai? Zyada se zyada `n - k + 1`, windows ki ginti, yaani zyada se zyada 2 · 10^5.
- Total kitna bada ho sakta hai? `10^9` tak ke `k` din: size me `2 · 10^5 · 10^9 = 2 · 10^{14}`. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`. `int` sirf `2,147,483,647` tak rakhta hai, to `10^9` ke 3 din hi use overflow kar dete hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se hal karte hain.

**Example 1:** Sample 1, `p = 4 -2 -9 6 1 -7 8 2`, `k = 3`, `m = 5`, `r = 3` → `3`.

**Kyun ye example?** Isme munafa aur nuksaan dono hain, to window totals negative, zero aur positive hain. 3 matching windows me se 2 ka total negative hai. Jo hal negative number ka remainder galat leta hai wo sirf 1 ginta hai.

**Example 2:** `p = 3 -7 5 -1 -3`, `k = 2`, `m = 4`, `r = 0` → `3`.

**Kyun ye example?** Ye remainder 0 maangta hai, "divisible" wala case. Totals -4 aur -4 negative hain par 4 ke multiples hain, aur ginte hain. `r = 0` ke saath sign ka jaal nuksaan nahi karta, kyunki `-4 % 4` har bhasha me 0 hai. Ye asli jaal ka aasaan bhai hai.

**Example 3:** `p = 7 -3 17`, `k = 1`, `m = 10`, `r = 7` → `3`.

**Kyun ye example?** `k = 1` ke saath har din apni window hai, sabse chhoti window. Nuksaan `-3` 7 chhodta hai, kyunki `-3 = -10 + 7`. Bhasha ka `%` kehta hai `-3`.

**Example 4:** `p = 1000000000 1000000000 1000000000`, `k = 3`, `m = 7`, `r = 4` → `1`.

**Kyun ye example?** Akeli window ka total `3 · 10^9` hai, jo `int` me nahi aata. Asli total 4 chhodta hai. `int` ghoom kar `3 · 10^9 - 2^32 = -1294967296` ban jaata hai, jo 0 chhodta hai, aur ginti 0 ho jaati hai.

Chalo din 1 se shuru karte hain aur Example 1 haath se hal karte hain. Pehle din 1 se 3 ki window:

- total = `4 + (-2) + (-9) = -7`.
- remainder: -7 par ya usse theek neeche 5 ka multiple -10 hai, to `-7 = -10 + 3`, remainder 3. Ye `r = 3` se milta hai. Ginti = 1.

Phir har agli window, saare 3 din dobara jodkar:

- din 2 se 4: `-2 - 9 + 6 = -5` → `-5 = -5 + 0` → 0. Ginti 1 hi rehti hai.
- din 3 se 5: `-9 + 6 + 1 = -2` → `-2 = -5 + 3` → 3. Ginti = 2.
- din 4 se 6: `6 + 1 - 7 = 0` → 0. Ginti 2 hi rehti hai.
- din 5 se 7: `1 - 7 + 8 = 2` → 2. Ginti 2 hi rehti hai.
- din 6 se 8: `-7 + 8 + 2 = 3` → 3. Ginti = 3.

Jawab 3 hai.

Observations:

- **Har window ka total fixed size ka window sum hai.** Ye is chapter ka mukhya auzaar hai.
- **Padosi windows `k - 1` din share karti hain.** Din 2 se 4 aur din 3 se 5 din 3 aur 4 share karte hain.
- **Negative total ka remainder wo nahi jo zyaadatar bhashaon me `%` deta hai.** Hume aisa formula chahiye jo hamesha `0..m - 1` me aaye.
- **Totals bade hain.** Size me `2 · 10^{14}` tak, to remainder se pehle type maayne rakhta hai.
- **`m = 1` sirf kaagaz par khaas hai:** har remainder 0 hai, to `r = 0` ke saath har window ginti hai.

**Pehle ek galat raasta.** C++ me check apne aap likh jaata hai: `if (s % m == r) count++;`. Example 1 par pehli window ka `s = -7` hai, aur C++ `-7 % 5 = -2` nikaalta hai. Wo 3 nahi, to window chhoot jaati hai. Din 3 se 5 ke saath bhi yahi hota hai (`-2 % 5 = -2`). Sirf aakhri window (`3 % 5 = 3`) ginti hai, aur code 1 print karta hai. **Lekin ye galat jawab hai!** Jawab 3 hai. C++, Java, C aur JavaScript me `a % b` ka sign `a` wala hota hai: ye 0 ki taraf round kiye division ka remainder hai, to negative `a` ke liye ye 0 ya negative hai. **Seekh: jis remainder ko `0..m - 1` me hona hai, uske liye `((s % m) + m) % m` likho. Pehla `%` `-(m - 1)..m - 1` me aata hai, `m` jodne se wo positive ho jaata hai, aur doosra `%` `m..2m - 1` ko wapas neeche laata hai.**

Chalo fix ko `-7` aur `m = 5` par jaanchte hain: `-7 % 5 = -2`, phir `-2 + 5 = 3`, phir `3 % 5 = 3`. `13` par: `13 % 5 = 3`, phir `3 + 5 = 8`, phir `8 % 5 = 3`. `-10` par: `-10 % 5 = 0`, phir `0 + 5 = 5`, phir `5 % 5 = 0`. Saare 3 sahi hain.

**Doosra galat raasta.** Koi window total `int` me rakhta hai, kyunki din `int` me aa jaate hain. Example 4 par 3 dinon ka total `3 · 10^9` hai. Java me `int` chupchaap ghoom kar `-1294967296` ban jaata hai; uska fixed remainder 0 hai, 4 nahi, aur window chhoot jaati hai. C++ me signed `int` overflow undefined behaviour hai, jo aur bura hai. **Lekin ye galat jawab hai!** **Seekh: jod ka type jod tay karta hai, items nahi. `10^9` ke `k` items ko `k ≥ 3` hote hi 64 bits chahiye.**

**Teesra galat raasta.** Koi pehli window likhta hai, phir ek slide loop jo 1 step pehle ruk jaata hai, jaise `for (i = k; i < n - 1; i++)`. Example 1 par aakhri window, din 6 se 8, kabhi jaanchi nahi jaati, aur code 2 print karta hai. **Lekin ye galat jawab hai!** Windows index `k - 1, k, ..., n - 1` par khatam hoti hain: ye `n - k + 1` windows hain. **Seekh: windows ek chhote case par gino. `n = 3` aur `k = 1` ke saath 3 windows honi chahiye, `k = 3` ke saath theek 1.**

### Brute force

Seedha tareeka har window shuru se jodta hai:

```
count = 0
for start = 0 .. n - k:
    total = 0
    for j = start .. start + k - 1:
        total += p[j]
    if ((total % m) + m) % m == r: count += 1
print count
```

Ye saaf taur par sahi hai: har window theek se judti hai, aur remainder waise hi liya jaata hai jaise statement define karta hai. Isme 64-bit `total` hai.

Ye kitna dheema hai? `k` dinon ki `n - k + 1` windows hain, to `(n - k + 1) · k` jod. Ye sabse bada tab hai jab `k` lagbhag `n / 2` ho: `n = 2 · 10^5` aur `k = 10^5` ke liye ye lagbhag `10^5 · 10^5 = 10^{10}` jod hain. C++ version hamare sabse bade tests par 1 second ki limit ke saamne 5 se 8 second leta hai. Chhote tests ke checker ke roop me ye theek hai.

Barbaadi kahan hai? Din 2 se 4 ki window din 3 aur 4 dobara jodti hai, jo din 1 se 3 ki window pehle hi jod chuki thi. Sirf 1 din gaya (din 1) aur 1 din juda (din 4).

### Optimal

Window ka total rakho aur use slide karo: 1 din andar, 1 din bahar.

**Step 1: index `i` ke saath 0 se `n - 1` tak dinon par chalo.** `p[i]` ko `s` me jodo: din `i` judta hai.

**Step 2: window zyada chaudi ho jaaye to gaya hua din hatao.** Jab `i ≥ k`, window `[i - k + 1, i]` me index `i - k` nahi rehta, to `p[i - k]` ghataao.

**Step 3: window poori ho jaaye to use jaancho.** Pehli poori window `i = k - 1` par khatam hoti hai. Har `i ≥ k - 1` ke liye `rem = ((s % m) + m) % m` nikaalo aur `rem == r` hone par ginti me 1 jodo.

```
s = 0, count = 0
for i = 0 .. n - 1:
    s += p[i]
    if i >= k: s -= p[i - k]
    if i >= k - 1:
        rem = ((s % m) + m) % m
        if rem == r: count += 1
print count
```

Chalo Example 1 is loop ke saath chalate hain (index `i` din `i + 1` hai):

| i | judta | jaata | s | rem | count |
|---|---|---|---|---|---|
| 0 | 4 | - | 4 | - | 0 |
| 1 | -2 | - | 2 | - | 0 |
| 2 | -9 | - | -7 | 3 | 1 |
| 3 | 6 | 4 | -5 | 0 | 1 |
| 4 | 1 | -2 | -2 | 3 | 2 |
| 5 | -7 | -9 | 0 | 0 | 2 |
| 6 | 8 | 6 | 2 | 2 | 2 |
| 7 | 2 | 1 | 3 | 3 | 3 |

`i = 3` par judne wala din 6 hai aur jaane wala din `p[0] = 4`: `-7 + 6 - 4 = -5`. Table haath wale run se milti hai, aur jawab 3 hai.

Example 2 bhi chalaane layak hai, kyunki ye remainder 0 maangta hai. `p = 3 -7 5 -1 -3`, `k = 2`, `m = 4` ke saath:

- `i = 1`: `s = 3 + (-7) = -4`, remainder `((-4 % 4) + 4) % 4 = 0`. Ginti = 1.
- `i = 2`: 5 judta hai, 3 jaata hai: `s = -4 + 5 - 3 = -2`, remainder `((-2) + 4) % 4 = 2`. Ginti 1 hi rehti hai.
- `i = 3`: -1 judta hai, -7 jaata hai: `s = -2 - 1 + 7 = 4`, remainder 0. Ginti = 2.
- `i = 4`: -3 judta hai, 5 jaata hai: `s = 4 - 3 - 5 = -4`, remainder 0. Ginti = 3.

Nuksaan ghataane se wo wapas jud jaata hai, jaise `i = 3` par: window din 2 ko uske `-7` ke saath kho deti hai, to total 7 badh jaata hai. Slide ko signs ki koi parwah nahi.

Aur Example 4 type ko kaam karte dikhata hai. `long long` ke saath total `10^9`, `2 · 10^9`, `3 · 10^9` badhta hai, aur `3 · 10^9 = 7 · 428571428 + 4` 4 chhodta hai. `int` ke saath pehle 2 steps abhi bhi aate hain (`2 · 10^9` `2,147,483,647` se bas neeche hai), par teesra ghoom kar `3 · 10^9 - 2^32 = -1294967296` ban jaata hai. Ye number sanyog se `-7 · 184995328` hai, 7 ka multiple, to ghooma hua total 0 chhodta hai. Ek window, ek galat jawab, aur kuch crash nahi hua.

**Ek loop ya do?** Bahut log pehli window apne loop me likhte hain, phir `i = k` se slide karte hain. Ye wahi kaam hai aur utna hi accha. Upar wale single loop ka 1 fayda hai: window jaanchne ki sirf 1 jagah hai, to pehli window bhool nahi sakte, aur galat loop seema se aakhri chhoot nahi sakti.

**Fix formula har case me kyun chalta hai?** C++ aur Java me `s % m` `-(m - 1)..m - 1` me hai aur uski remainder class `s` wali hai. `m` jodna class rakhta hai aur value ko `1..2m - 1` me le aata hai. Aakhri `% m` use `0..m - 1` me map karta hai. `10^9` tak ke `m` ke saath jod `(s % m) + m` `2 · 10^9` se neeche rehta hai, jo 64-bit value aaraam se rakhti hai. Python ko fix nahi chahiye: uska `%` pehle se `m` ke sign wali value deta hai, to `m > 0` hone par `s % m` `0..m - 1` me hai.

> **Note:** Sirf `r = 0` wale case ke liye `s % m == 0` har bhasha me safe hai, kyunki `m` ka multiple negative hone par bhi 0 deta hai. Isiliye "divisible by m" wale problems kam hi kaatte hain. Bug us pal aata hai jab `r` positive ho sakta hai, aur ye problem theek wahi maangta hai.

**C++.**

```cpp
long long s = 0;
int count = 0;
for (int i = 0; i < n; i++) {
    s += p[i];
    if (i >= k) s -= p[i - k];
    if (i >= k - 1) {
        long long rem = ((s % m) + m) % m;
        if (rem == r) count++;
    }
}
cout << count << '\n';
```

`p`, `s`, `m` aur `r` sab `long long` hain, to mixed-type hisaab total me chupke se `int` nahi ghusa sakta.

**Java.**

```java
long s = 0;
int count = 0;
for (int i = 0; i < n; i++) {
    s += p[i];
    if (i >= k) s -= p[i - k];
    if (i >= k - 1) {
        long rem = ((s % m) + m) % m;
        if (rem == r) count++;
    }
}
System.out.println(count);
```

`p` ek `long[]` hai, to `s += p[i]` `long` jod hai. Java me `Math.floorMod(s, m)` bhi hai, jo positive `m` ke liye remainder `0..m - 1` me deta hai. Ye achha vikalp hai; 2-step formula ka fayda ye hai ki wo C++, C aur JavaScript me bhi waise hi chalta hai.

**Ye sahi kyun hai?** Index `i ≥ k - 1` ke liye step 2 ke baad `s` me theek `p[i - k + 1] + ... + p[i]` hai: har index ek baar juda jab loop us tak pahuncha aur ek baar gaya, `k` steps baad. To `s` din `i + 1` par khatam hone wali window ka asli total hai, fix formula uska asli remainder deta hai, aur `n - k + 1` windows me se har ek theek ek baar jaanchi jaati hai.

**Ek aur tareeka: prefix sums.** `pre[i] = p[1] + ... + p[i]` ke saath din `j` par khatam hone wali window ka total `pre[j] - pre[j - k]` hai. Us fark ka fixed remainder lene se O(n) me wahi jawab milta hai. Yahan running total saada hai, kyunki hume kabhi agli ke alawa koi window nahi chahiye. Prefix sums tab behtar hain jab windows slide ki jagah manmaane sawaalon ki tarah aayein.

**Kya total ki jagah sirf remainder rakh sakte hain?** Haan: remainders numbers ki tarah hi judte aur ghatte hain, to tum `s` ko pehle se chhota rakh sakte the, har step par `s = ((s + p[i] - p[i - k]) % m + m) % m` ke saath. Tab `s` `0..m - 1` me rehta hai. Par andar ka expression ab bhi `10^9` se neeche ki value me `10^9` tak ke 2 din jodta hai, size me lagbhag `3 · 10^9`, to use ab bhi 64 bits chahiye. Saada total rakhna aur sirf check ke liye chhota karna aasaan hai aur utna hi tez.

**Complexity ke dabbe.** Brute force O(n · k) hai. Behtar kya ho sakta hai? Sorting dinon ka order bigaad degi, aur windows order ke baare me hain. Binary search ko kuch monotone chahiye, aur nuksaan wale window totals monotone nahi. O(n) ka matlab har din O(1) kaam, aur har din 1 jod, 1 ghataav aur 1 remainder theek yahi dete hain. Isse behtar nahi ho sakta, kyunki saare `n` din padhne hi hain.

## Code likho

Slide lagne ke baad 3 khatre hain: type, remainder aur loop ki seemayein. Pehle sanity checks:

- Kya window total `s` 64-bit hai, aur `p` bhi (ya kam se kam jod)?
- Kya C++, Java, C aur JavaScript me remainder `((s % m) + m) % m` hai (saada `s % m` sirf Python me)?
- Kya ghataav `i = k` se shuru hota hai, `p[i - k]` hata kar?
- Kya check `i = k - 1` se shuru hota hai, taaki pehli window gine?
- Kya loop `i = n - 1` tak pahunchta hai, taaki aakhri window gine?
- Kya ginti `r` se compare hoti hai, 0 se nahi?

**Input size ke baare me.** Sabse bade tests me 2 · 10^5 din hain, 900 KB input ke kareeb. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java `BufferedReader` aur `StringTokenizer` wali chhoti `In` class. Output 1 number hai, to print karne me kuch kharch nahi.

**Brute force ke khilaaf test karo.** `n ≤ 10`, `-9..9` ki values, chhote `m` aur random `r` wala stress loop kuch seconds me slide ko brute force se milaata hai. Ye negative remainder wala bug lagbhag har run me pakadta hai, kyunki random windows aksar negative hoti hain. Ye chhooti aakhri window bhi pakadta hai. Ye `int` overflow nahi pakadta, kyunki chhoti values chhote totals deti hain; uske liye `10^9` ke paas ki values wala test chahiye, isiliye hidden tests me wo hain.

[[code-tabs]]

C++ aur Java code step-dar-step milte hain: `n`, `k`, `m`, `r` aur din padho, phir 1 loop jo judne wala din jodta hai, gaya hua din ghataata hai, aur har poori window ko fixed remainder se jaanchta hai. C version `long long` ke saath wahi loop hai. JavaScript numbers ko 64-bit floats me rakhta hai, jo lagbhag 9 · 10^15 tak har poora number theek rakhte hain; hamare totals size me 2 · 10^14 se neeche rehte hain, to saade numbers safe hain, aur wahi fix formula use hota hai kyunki JavaScript ka `%` bhi sign rakhta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum 3 dinon ki window ko slide karte, uske total ko 1 din andar aur 1 din bahar se badalte, aur remainder 3 hone par ginti badhte dekhte hain.

[[visual:dairy-window-dry-run]]

Totals -7, -5, -2, 0, 2, 3 hain, remainders 3, 0, 3, 0, 2, 3, aur ginti 3 par khatam hoti hai.

**Time complexity:** O(n): har din ek baar judta hai aur ek baar jaata hai, aur har poori window 1 remainder ki padti hai. `n = 2 · 10^5` ke liye ye 10^6 se kam saade steps hain, brute force ke lagbhag `10^{10}` ke muqaable.

**Space complexity:** Dinon ke array ke liye O(n), jo ghataav ko chahiye. Uske alawa sirf 2 numbers, `s` aur `count`, rakhe jaate hain.

Dilchasp observations:

- **Window aasaan hissa hai; remainder seekh hai.** Yahan ke zyaadatar galat submissions ka slide perfect hai aur `%` galat.
- **`r = 0` bug chhupa deta hai.** Divisibility checks dono `%` ke saath same result dete hain, to ek hal kai "divisible by m" problems pass karke bhi galat ho sakta hai.
- **Python aur baaki bhashayein `%` par alag hain.** Python quotient ko neeche (minus infinity ki taraf) round karta hai, baaki 0 ki taraf. Wahi ek chunaav remainder ka sign tay karta hai.
- **Type window par tika hai, din par nahi.** 1 din `int` me aata hai; 3 din shayad nahi.
- **2 `if` wala ek loop pehli window, slide aur aakhri window ek saath sambhaalta hai.**

Humne kaise test kiya:

- Har window shuru se jodne wale brute force ne har chhota test jaancha.
- Negative totals aur `r > 0` wali windows (sirf nuksaan wale din, aur chhoti mili-juli values) `s % m == r` pakadti hain.
- `10^9` aur `-10^9` ke paas ke din totals ko `2^31 - 1` se bahut aage le jaate hain aur `int` total pakadte hain.
- Wo tests jahan sirf aakhri window match karti hai, aur samples, jaldi rukne wala loop pakadte hain.
- `k = 1`, `k = n`, `m = 1`, sabse bada `m`, aur saare zero wale din kinaare jaanchte hain.
- `10^5` ke paas `k` ke saath 2 · 10^5 din O(n · k) wala dobara jodna pakadte hain.

Aam galtiyan:

- C++, Java, C ya JavaScript me negative `s` ke saath `s % m == r` jaanchna.
- `s` ko 32-bit `int` me rakhna.
- Sirf `n - k` windows jaanchna, ya checks `i = k` se shuru karna.
- `p[i - k]` ki jagah `p[i - k + 1]` ghataana, jo window ko 1 din chhota kar deta hai.
- `(s + m) % m` likhna, jo sirf `-m..-1` ke totals theek karta hai, `m = 5` ke saath `-17` jaisa total nahi.

Is chapter ke related problems: `k-hour-rain-average` (basic fixed window sum), `circular-group-ones-swaps` (window jiska size data se aata hai, ring par) aur `min-diff-k-students` (sorted data par window, jahan slide ko running total ki zaroorat hi nahi).

Interview follow-ups:

- **Agar windows sirf `k` nahi, kisi bhi lambai ki ho sakein to?** Same remainder (`r` se khiske) wale prefix sums ke pairs gino: ab tak dekhe `pre[j]` ke har remainder ki ginti rakho, aur jawab gintiyon ka jod hai. Ye hash map ke saath O(n) hai.
- **Agar `m` `10^{18}` tak ho to?** Tab `(s % m) + m` 64 bits paar kar sakta hai. `s % m` use karo, aur `m` sirf tab jodo jab result negative ho.
- **Agar din ek-ek karke aayein, aur har din ke baad ab tak ki ginti print karni ho to?** Wahi slide online chalta hai: har naya din 1 nayi window khatam karta hai.
- **Agar har matching window ka shuru wala din print karna ho to?** Har match ke liye `i - k + 2` ikattha karo; tab output me `n - k + 1` tak numbers hain.
- **Agar `m` 0 ho sakta ho to?** 0 se remainder undefined hai; interviewer se poochho. Aam taur par iska matlab "total `r` ke barabar hai", jo saada comparison hai.

**Revision card:** window ka running total `s` (64-bit): `+ p[i]`, `- p[i - k]`, `i = k - 1` se jaancho; remainder `((s % m) + m) % m`; O(n); jaal: negatives par `%`, `int` total, aakhri window chhootna, har window dobara jodna.

**Jab sawaal remainders ka ho to window sum aadha hi kaam hai: type sabse bade total se tay karo, aur remainder statement se tay karo, bhasha ke `%` se kabhi nahi.**
