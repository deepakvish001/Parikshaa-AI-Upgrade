## Samasya

**Rozana ki readings `a[1..n]` aur `q` sawaal `(l, r, k)` diye hain. Jab `a[l..r]` ka average kam se kam `k` ho to YES print karo, warna NO.**

```
Input:
5 4
520 480 610 390 500
1 3 537
2 4 493
1 5 500
4 4 391

Output:
NO
YES
YES
NO
```

Din 1 se 3 me 520 + 480 + 610 = 1610 millilitre aata hai. 3 din me kam se kam 537 ke average ke liye 3 · 537 = 1611 chahiye. 1 kam hai, isliye jawab NO hai. Din 1 se 5 me theek 2500 = 5 · 500 aata hai, aur target ke barabar average ginta hai, isliye wo jawab YES hai.

## Samasya samjho

Turant code par mat koodo. Pehle ek system: usse galti ke chhupne ki jagah kam hoti hai.

Har sawaal ek **dinon ke stretch** ke baare me hai, din `l` se din `r` tak, **dono shaamil**. Us stretch ke liye hume 2 numbers chahiye:

- **Total:** `a[l] + a[l + 1] + ... + a[r]`.
- **Length:** dinon ki ginti, jo `r - l + 1` hai, `r - l` nahi. Din 4 se 4 tak 1 din hai.

Average `total / length` hai. Sawaal hai **"kya average kam se kam `k` hai?"**, to average theek `k` ke barabar ho to YES. Average fraction ho sakta hai, jaise 536.67, aur `k` poora number hai.

Hal pata nahi, par dhaancha pata hai:

```
read a -> prepare something once -> for each question: total of days l..r, length, compare -> YES / NO
```

> **Note:** Interview me code se pehle poochho. "Kya din 1-based hain?", "Kya aakhri din shaamil hai?", "Kya barabar ginta hai?" Yahan har chhota jawab code ka ek character badalta hai, aur galat andaaza lagaya to wahi ek character bug hai.

### Input ke sawaal

- Kitne din? **1 se 2 · 10^4 tak.**
- Reading kitni badi? **0 se 10^9 tak.** Koi reading negative nahi.
- Kitne sawaal? **1 se 2 · 10^4 tak.**
- Kya hamesha `l ≤ r`? **Haan,** aur dono 1 aur `n` ke beech hain. Stretch kabhi khaali nahi.
- `k` kitna bada? **0 se 10^9 tak.** Target 0 hamesha poora hota hai.

### Output ke sawaal

- Kitni lines? **Theek `q`,** har sawaal ki ek, diye gaye order me.
- Line par kya? **`YES` ya `NO`,** capital letters me.
- Kya total overflow ho sakta hai? **Haan, 32 bits me.** 10^9 ke 2 · 10^4 din 2 · 10^13 banate hain, aur `int` lagbhag 2.1 · 10^9 par ruk jaata hai. Product `k · length` bhi 10^9 · 2 · 10^4 = 2 · 10^13 tak ja sakta hai.

Ye aakhri jawab types tay karta hai. Har total aur har product 64-bit integer me jaata hai: C++ me `long long`, Java me `long`. 64-bit signed integer lagbhag 9.2 · 10^18 tak rakhta hai, 2 · 10^13 se kahin upar.

Kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch sawaalon ka jawab haath se dete hain.

**Example 1:** `a = 520 480 610 390 500`, sawaal `(1, 3, 537)`, `(2, 4, 493)`, `(1, 5, 500)`, `(4, 4, 391)` → `NO YES YES NO`.

**Kyun ye example?** Har sawaal bilkul kinaare par hai. Pehla total me 1 millilitre se chookta hai, doosra 1 se paas hota hai, teesra theek barabar hai, aur aakhri ek hi din ka stretch hai. Jo hal `≥` ki jagah `>` use kare, ya length `r - l` le, ya average round kare, wo inme se kam se kam ek galat karta hai.

**Example 2:** `a = 1000000000 1000000000 999999999`, sawaal `(1, 3, 1000000000)`, `(1, 2, 1000000000)`, `(2, 3, 999999999)` → `NO YES YES`.

**Kyun ye example?** Numbers utne bade hain jitne limits allow karti hain. Pehle sawaal ko 3 · 10^9 chahiye, jo `int` me nahi aata. Uska asli average 999999999.67 hai, 10^9 ke itna paas ki `float` dono me farak nahi kar paata.

**Example 3:** `a = 0 0 7 0`, sawaal `(1, 4, 0)`, `(1, 2, 1)`, `(3, 3, 7)` → `YES NO YES`.

**Kyun ye example?** Zeros. Target 0 hamesha poora hota hai. Jis stretch me kuch nahi aaya wo kisi bhi positive target se chookta hai. Aur target ke barabar ek din YES hai.

Sochne ke liye hum Example 1 chunte hain. Isme chhote numbers hain jo dimaag me jud jaate hain, alag kism ke 4 sawaal hain, aur unme se 3 YES aur NO ki line se 1 ke andar hain.

### Pehle comparison

Speed sochne se pehle comparison sahi karte hain, kyunki zyaadatar galat jawab yahin se aate hain.

"Average kam se kam `k` hai" matlab `total / length ≥ k`. Length positive hai, to hum dono taraf use multiply kar sakte hain, sign palte bina:

```
total / length >= k      <=>      total >= k * length
```

**Right side me koi division hai hi nahi.** Dono taraf poore numbers hain, aur comparison bilkul exact hai. Sawaal `(1, 3, 537)` ke liye hum 1610 ko 537 · 3 = 1611 se compare karte hain. Koi 536.666... round karne ko nahi.

Agar divide karein to? 3 tareeke hain, aur koi achha nahi:

- **Integer division**, C++ ya Java me `total / length`, fraction phenk deta hai: 1610 / 3 = 536. Yahan sanyog se sahi jawab aata hai, kyunki poore number `k` ke liye "average ka floor ≥ k" wahi hai jo "average ≥ k". Par ek chhota badlaav, jaise fractional target ya "average `k` se strictly upar", aur integer division toot jaata hai. Ye wo wajah bhi chhupata hai jisse jawab sahi hai.
- **`float`**, jo sirf lagbhag 7 significant digits rakhta hai. 10^9 ke paas 2 padosi floats ka farak 64 hai. To 999999999.67 theek 1000000000.0 ban jaata hai, aur Example 2 ka pehla sawaal galat YES ban jaata hai.
- **`double`**, jo lagbhag 16 digits rakhta hai. Hamari limits me ye sanyog se chal jaata hai: average `k` se kam se kam `1 / length ≥ 1 / (2 · 10^4)` alag hai, aur 10^9 ke paas double lagbhag 10^-7 tak sahi hai. Par ye ek daleel hai jo tumhe deni padti hai, aur badi limits me ye fail hota hai.

Auzaar ke thaile ke liye seekh: **jab ratio ko kisi number se compare karo, divide ki jagah multiply karo.** Poore numbers bilkul exact compare hote hain.

### Brute force

Ab total. Seedha tareeka har sawaal ke liye stretch jodta hai:

```
for each question (l, r, k):
    total = 0
    for d = l to r: total += a[d]
    print YES if total >= k * (r - l + 1) else NO
```

Chalo ise Example 1 par chalate hain, pehle sawaal se:

- `(1, 3, 537)`: total = 520 + 480 + 610 = 1610; chahiye 537 · 3 = 1611; 1610 < 1611, to NO.
- `(2, 4, 493)`: total = 480 + 610 + 390 = 1480; chahiye 493 · 3 = 1479; 1480 ≥ 1479, to YES.
- `(1, 5, 500)`: total = 520 + 480 + 610 + 390 + 500 = 2500; chahiye 500 · 5 = 2500; barabar, to YES.
- `(4, 4, 391)`: total = 390; chahiye 391 · 1 = 391; 390 < 391, to NO.

Ye saaf sahi hai. Par kaam dekho: sawaal `(1, 5, 500)` ne 5 numbers jode, aur unme se har ek pehle ke kisi sawaal ne already joda tha. Worst case me har sawaal lagbhag saare `n` din leta hai, to hum lagbhag `n · q` = 2 · 10^4 · 2 · 10^4 = 4 · 10^8 additions karte hain. Python ek second me lagbhag 10^7 simple steps karta hai, to ye lagbhag 40 seconds hai. C++ me ye 1 second ki limit ke paas hai, bina kisi margin ke. Brute force chhote tests ke liye achha checker hai, aur hum use waise hi use karte hain.

### Optimal

Brute force kya dohraata hai? **Wahi additions, shuru se, baar-baar.** Lesson wala ilaaj: har din ek baar jodo, ek **prefix array** me:

```
pre[0] = 0
pre[i] = pre[i - 1] + a[i]      for i = 1 .. n
```

`pre[i]` din 1 se `i` tak ka total hai. `pre[0] = 0` kisi bhi din ka nahi, yaani khaali total hai. Phir din `l` se `r` ka total hai `r` tak sab kuch minus `l` se pehle ka sab kuch:

```
total(l, r) = pre[r] - pre[l - 1]
```

Chalo ise Example 1 par banate hain, index 0 se:

- `pre[0] = 0`.
- `pre[1] = pre[0] + a[1] = 0 + 520 = 520`.
- `pre[2] = pre[1] + a[2] = 520 + 480 = 1000`.
- `pre[3] = pre[2] + a[3] = 1000 + 610 = 1610`.
- `pre[4] = pre[3] + a[4] = 1610 + 390 = 2000`.
- `pre[5] = pre[4] + a[5] = 2000 + 500 = 2500`.

Ab har sawaal 1 subtraction, 1 multiplication aur 1 comparison hai:

- `(1, 3, 537)`: `pre[3] - pre[0] = 1610 - 0 = 1610`; chahiye 1611; NO.
- `(2, 4, 493)`: `pre[4] - pre[1] = 2000 - 520 = 1480`; chahiye 1479; YES.
- `(1, 5, 500)`: `pre[5] - pre[0] = 2500`; chahiye 2500; YES.
- `(4, 4, 391)`: `pre[4] - pre[3] = 2000 - 1610 = 390`; chahiye 391; NO.

Brute force wale wahi 4 jawab, sawaal ke andar koi loop nahi. Isiliye `pre[0] = 0` hai: din 1 se shuru hone wala stretch `pre[0]` ghataata hai, aur hume kabhi `if (l == 1)` nahi chahiye.

**Ye sahi kyun hai?** Jaise hum banate hain, `pre[i] = a[1] + ... + a[i]`. To `pre[r] - pre[l - 1] = (a[1] + ... + a[r]) - (a[1] + ... + a[l - 1]) = a[l] + ... + a[r]`, yaani stretch ka total. Aur `total ≥ k · (r - l + 1)` theek "average ≥ k" hai, kyunki humne `total / length ≥ k` ke dono taraf positive length se multiply kiya.

Ab lalchaane wale galat raaste, ek-ek karke.

**Galat raasta 1: length `r - l`.** Ye natural lagta hai, kyunki `r - l` "`l` se `r` ki doori" hai. **Lekin ye galat jawab hai!** Din 1 se 3 tak 3 din hain, aur `3 - 1 = 2`. Sawaal `(1, 3, 537)` par galat code ko sirf 537 · 2 = 1074 chahiye aur wo YES bolta hai. Aur ek din par, `l = r`, length 0 ban jaati hai, to har ek-din wala sawaal YES ho jaata hai. Yaad rakhne ka niyam: **inclusive range `[l, r]` me `r - l + 1` elements hain.** Sabse chhote case par jaancho: `[4, 4]` me 1 element hai.

**Galat raasta 2: `k` ya length ke liye `int`.** Bahut log `pre` ko `long long` banakar befikar ho jaate hain. Phir likhte hain

```cpp
int k, len = r - l + 1;
if (total >= k * len) ...
```

`k * len` ek `int` guna ek `int` hai, to product `int` me nikalta hai, 64-bit `total` se compare hone se **pehle**. `k = 10^9` aur 3 din ke liye asli product 3 · 10^9 ghoomkar -1294967296 ban jaata hai, aur koi bhi total negative number se bada hai. Example 2 ka pehla sawaal YES ban jaata hai. Ilaaj: `k` ko `long long` (Java me `long`) banao, taaki product 64 bits me nikle.

> **Note:** C++ aur Java me `x * y` ka type sirf `x` aur `y` ke types par tikta hai, us variable par kabhi nahi jo result leta hai. 2 `int`s ke saath `long long p = a * b;` pehle overflow hota hai aur baad me convert. Kam se kam ek factor 64-bit banao.

**Galat raasta 3: `float` average.** `float avg = (float)total / len; if (avg >= k)` statement jaisa padhta hai, isiliye lalchaata hai. Example 2 par total 2999999999 turant float 3000000000.0 ban jaata hai, average theek 1000000000.0 hai, aur comparison YES bolta hai. Asli average 999999999.67 hai, aur sahi jawab NO hai.

**Galat raasta 4: `≥` ki jagah `>`.** Statement "kam se kam" kehta hai, aur barabar ginta hai. Example 1 ke sawaal `(1, 5, 500)` ka average theek 500 hai, to strict `>` wahan NO print karta hai.

Jo mila uska recap:

1. Har din ek baar `pre` me jodo, `pre[0] = 0` ke saath.
2. Har sawaal: `total = pre[r] - pre[l - 1]`, `need = k · (r - l + 1)`.
3. YES agar `total ≥ need`. Sab 64-bit integers me, bina division ke.

Chalo ise C++ me likhte hain:

```cpp
vector<long long> pre(n + 1, 0);
for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + a[i];
while (q--) {
    int l, r;
    long long k;
    cin >> l >> r >> k;
    long long total = pre[r] - pre[l - 1];
    long long need = k * (r - l + 1);
    out += (total >= need) ? "YES\n" : "NO\n";
}
```

Aur wahi Java me:

```java
long[] pre = new long[n + 1];
for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + a[i];
while (q-- > 0) {
    int l = in.nextInt(), r = in.nextInt();
    long k = in.nextLong();
    long total = pre[r] - pre[l - 1];
    long need = k * (r - l + 1);
    out.append(total >= need ? "YES\n" : "NO\n");
}
```

Dono me `k` 64-bit hai, to `k * (r - l + 1)` 64-bit product hai. Java ka `long[]` zeros se bhara shuru hota hai, to `pre[0] = 0` muft me milta hai. C++ me `0` wala `vector` constructor yahi karta hai.

## Code likho

Agar examples aur plan saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `pre` ka size `n + 1` hai, `pre[0] = 0` ke saath?
- Kya build loop `i = 1` se `n` tak chalta hai, taaki `pre[n]` bhare?
- Kya total `pre[r] - pre[l - 1]` hai, `pre[r] - pre[l]` nahi?
- Kya length `r - l + 1` hai?
- Kya `pre`, `k`, total aur product sab 64-bit hain?
- Kya comparison `≥` hai, `>` nahi?
- Kya kahin bhi division aur floating point nahi hai?
- Kya jawab 1 string me ikatthe hokar ek baar print hote hain, fast input ke saath?

[[code-tabs]]

5 programs wahi 3 kadam chalte hain: 1 pass me `pre` banao, har sawaal ka jawab 1 subtraction aur 1 multiplication se do, aur print karo. C++ `ios::sync_with_stdio(false)` ke baad `cin` se padhta hai, aur Java chhota `In` reader use karta hai, kyunki 8 · 10^4 numbers par `Scanner` dheema hai. JavaScript plain numbers use karta hai: har value 2 · 10^13 se neeche rehti hai, 2^53 se kahin kam, to wo exact hain. Python ke integers kabhi overflow nahi hote, par bina division wala wahi comparison use bhi exact rakhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain. Hum `pre` ko bharte dekhte hain, phir har sawaal ko apna total aur apni zaroorat lete hue.

[[visual:average-dry-run]]

`pre` ban jaata hai `0 520 1000 1610 2000 2500`. 4 sawaal 1610 ko 1611 se, 1480 ko 1479 se, 2500 ko 2500 se aur 390 ko 391 se compare karte hain, aur `NO YES YES NO` print karte hain.

**Time complexity:** `pre` banane me O(n), phir har sawaal O(1), to kul O(n + q). n = q = 2 · 10^4 ke liye ye lagbhag 4 · 10^4 steps hain, brute force ke 4 · 10^8 ke muqable.

**Space complexity:** `pre` ke liye O(n). `pre` banne ke baad readings ki zaroorat nahi, aur C reference unhe rakhta bhi nahi.

Dilchasp observations:

- **Prefix array ek baar ka kharcha hai.** Uske baad har sawaal O(1) hai, stretch kitna bhi lamba ho.
- **`pre[0] = 0` ek special case hata deta hai.** Din 1 se shuru hone wala stretch `pre[l - 1] = pre[0]` use karta hai, aur koi `if` nahi chahiye.
- **Multiply karne se sab poora rehta hai.** `total ≥ k · len` exact hai; `total / len ≥ k` ko rounding ki daleel chahiye.
- **Product ka type uske factors se aata hai.** 64-bit `pre` ek `int * int` ko nahi bachaata.
- **Average ke sawaal bhes badle sum ke sawaal hain.** Ek baar `total ≥ k · len` dikh gaya, to problem range sum hai.

Humne kaise test kiya:

- Brute force ne, har stretch seedha jodkar, har chhota test check kiya.
- Jo totals zaroorat se theek 1 kam hain, aur jo theek barabar hain, wo `>` aur `r - l` length pakadte hain.
- 3 ya zyada din ke saath 10^9 ke paas readings aur targets `k · len` ko 2^31 ke paar le jaate hain, jo `int` product pakadta hai.
- 999999999.5 aur 999999999.67 jaise averages `float` average pakadte hain.
- Saare zeros ke saath targets 0 aur 1, ek-ek din, lagbhag poori list wale stretch, aur aise tests jahan har jawab YES ya har jawab NO hai.

Aam galtiyan:

- Dinon ki ginti `r - l` lena.
- `pre[r] - pre[l]` likhna, jo total se din `l` gira deta hai.
- `k` ko `int` me rakhna, to `k * len` comparison se pehle overflow hota hai.
- `float` (ya `double` bhi) average ko `k` se compare karna.
- Jahan statement "kam se kam" kehta hai wahan `>` lagaana.
- `n + 1` ki jagah size `n` ka `pre` array, to `pre[n]` bounds ke bahar.

Is chapter ke related problems: `rainfall-range-totals` (`pre[r] - pre[l - 1]` wala seedha range sum), `over-runs-zero-based` (wahi idea jab input 0-based ho) aur `best-k-day-stretch` (fixed length ke har stretch me sabse achha total).

Interview follow-ups:

- **Agar target strictly `k` se upar hota?** `≥` ko `>` karo. Multiply wali trick tab bhi chalti hai: `total / len > k` matlab `total > k · len`.
- **Agar `k` fraction hota, jaise 536.5?** Use fraction `p / s` likho aur `total · s ≥ p · len` compare karo, tab bhi poore numbers ke saath. Products ka size dekho.
- **Agar readings negative ho sakti?** Kuch nahi badalta: prefix array aur comparison kisi bhi sign ke saath chalte hain, jab tak length positive hai.
- **Agar officer ko sabse lamba stretch chahiye jiska average kam se kam `k` ho?** Har reading se `k` ghatao. Tab "average ≥ k" ban jaata hai "total ≥ 0", aur tum non-negative total wala sabse lamba stretch dhoondhte ho, ek mushkil problem jo bhi prefix sums se shuru hoti hai.
- **Agar sawaalon ke beech readings badal sakti?** Har badlaav ke baad prefix array dobara banana padega. Fenwick tree har update aur har sawaal par O(log n) me range totals rakhta hai.

**Revision card:** `pre[0] = 0` ke saath `pre[i] = pre[i - 1] + a[i]`; `total = pre[r] - pre[l - 1]`; YES agar `total ≥ k · (r - l + 1)`; sab 64-bit, koi division nahi; O(n + q). Jaal: `r - l`, `int` product, `float` average, `>`.

**Average ek total divided by length hai: totals ko prefix array se pehle se nikaal lo, aur compare multiply karke karo, kabhi divide karke nahi.**
