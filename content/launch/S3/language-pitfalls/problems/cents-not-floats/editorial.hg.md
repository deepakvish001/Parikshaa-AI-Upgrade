## Samasya

**Ek dukaan ke ledger me `n` paise ki entries decimal text me likhi hain. `q` sawaalon ka exact jawab do: entries `l` se `r` ka total, ya kitne balances exactly `x` the.**

```
Input:
5 6
0.1
0.2
-0.3
12.5
-0.05
1 1 3
2 0.3
2 0
1 5 5
1 4 5
1 2 5

Output:
0.00
1
1
-0.05
12.45
12.35
```

Balance 0 se shuru hota hai. 5 entries ke baad wo 0.10, 0.30, 0.00, 12.50 aur 12.45 hota hai. Entries 1 se 3 ka jod 0.1 + 0.2 - 0.3 hai, jo exactly 0 hai, to hum 0.00 print karte hain. Balance 0.30 1 baar dikha, entry 2 ke baad. Balance 0 1 baar dikha, entry 3 ke baad. Akeli entry 5 -0.05 hai. Entries 4 se 5 dete hain 12.45, aur entries 2 se 5 dete hain 12.35.

Idea simple hai: running totals aur barabar values ki ginti. Khatra khud paison me hai. 0.1 aur 0.29 jaise amounts maasoom lagte hain, par unhe rakhne ka aam tareeka, ek `double`, unhe exact store nahi kar sakta. Ye problem language traps wale chapter me isliye hai kyunki lagbhag har lubhane wala solution unme se 1 par phisalta hai: float compare, float se integer cast, `int` overflow, khoya hua minus sign, ya C++ aur Java negative numbers ko kaise divide karte hain.

## Samasya samjho

Seedha code par mat kudo. Pehle pakka karo ki poocha kya gaya hai.

Statement ko hisson me todo:

- **Entry text hai, number nahi.** Wo `1250`, `12.5`, `12.05`, `7.0` ya `-0.75` ho sakti hai. Point optional hai, aur uske baad 1 ya 2 digits hote hain.
- **`12.5` matlab 12 rupees 50 paise.** Point ke baad 1 digit paise ki dahai hai, ikai nahi.
- **Entry `i` ke baad ka balance** entries 1 se `i` ka sum hai. `n` balances hain, har entry ke baad 1. Shuru wala 0 unme nahi gina jaata.
- **Sawaal `1 l r`** entries `l` se `r` ka sum maangta hai, exactly 2 decimals ke saath print.
- **Sawaal `2 x`** poochta hai ki `n` balances me se kitne exactly `x` hain. Exactly matlab aakhri paise tak.

Solution ka dhaancha, use jaanne se pehle hi:

```
read the text -> turn each amount into whole paise -> running totals -> count the balances -> answer each question fast -> print all answers at once
```

> **Note:** 2 decimals wale rupees asal me paise ki ek poori ginti hain. 12.5 rupees 1250 paise hain. -0.05 rupees -5 paise hain. Poore numbers exact jud-te, ghat-te aur compare hote hain. To plan ye hai ki paise ko kabhi fraction ki tarah rakho hi mat.

### Input ke baare me sawaal

- Kitni entries aur sawaal? **Har ek 1 se 10^5 tak.** Agar har sawaal saari entries par chale, to 10^10 steps tak. Bahut slow.
- 1 amount kitna bada? **10^12 rupees tak**, yaani 10^14 paise. 32-bit `int` sirf 2147483647 tak rakhta hai, jo paise me lagbhag 2.1 · 10^7 rupees hai. To paise ko 64 bits chahiye: C++ me `long long`, Java me `long`.
- Balance kitna bada? Saare `|a|` ka sum zyada se zyada 10^15 rupees hai, to har balance aur har total size me zyada se zyada 10^17 paise hai. Ye 64 bits me fit hota hai, jo lagbhag 9.2 · 10^18 tak jaate hain.
- `x` kitna bada? 10^15 rupees tak, amount ki tarah likha.
- Kya amount 0 ho sakta hai? **Haan,** `0`, `0.0` ya `0.00` likha. Minus sign sirf nonzero amount par hota hai, to input me `-0` nahi aata.

### Output ke baare me sawaal

- Total kaise print hota hai? Negative ho to minus sign, phir rupees, point aur exactly 2 digits. Zero total `0.00` hai, kabhi `-0.00` nahi.
- Kya jawab unique hai? **Haan.** Har jawab 1 fixed format me 1 number hai.

Ab task samajh aa gaya. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chhote cases haath se dekho aur samjho kya hota hai.

**Example 1:** upar wala sample, jawab 0.00, 1, 1, -0.05, 12.45 aur 12.35.

**Kyun ye example?** Isme sabse mashhoor float trap hai. `double` me 0.1 + 0.2 0.30000000000000004 hai, 0.3 nahi. To jo program balance `double` me rakhta hai aur `balance == 0.3` poochta hai, use false milta hai, aur wo sawaal `2 0.3` ke liye 0 print karta hai. `2 0` ke saath bhi yahi hota hai: `double` me 0.1 + 0.2 - 0.3 5.551115123125783e-17 hai, 0 nahi. Sample me 2 chhote refunds bhi hain, -0.3 aur -0.05, jinka whole part 0 hai. Wo test karte hain ki hum minus sign kaise padhte hain.

**Example 2:**

```
4 5
1000000000000
-0.29
-999999999999.71
1.15
1 1 1
1 1 2
2 0
1 4 4
2 1.15
```

Jawab hain 1000000000000.00, 999999999999.71, 1, 1.15 aur 1.

**Kyun ye example?** Pehla amount 10^12 rupees hai, sabse bada allowed. Paise me ye 10^14 hai, jo `int` me fit nahi hota. Amounts -0.29 aur 1.15 maasoom lagte hain, par `double` me 0.29 · 100 28.999999999999996 hai aur 1.15 · 100 114.99999999999999 hai. Jo program seedhe cast se integer banata hai use 28 aur 114 paise milte hain. Tab balances kabhi exactly 0 aur 1.15 par wapas nahi aate, aur count wale sawaal 0 print karte hain.

**Example 3:**

```
10 3
0.1
0.1
0.10
0.1
0.1
0.1
0.1
0.1
0.1
0.10
2 1
2 0.3
1 1 10
```

Jawab hain 1, 1 aur 1.00.

**Kyun ye example?** Kaagaz par das baar 0.1 1 hai. `double` me 0.1 das baar jodne par 0.9999999999999999 milta hai. To `double` program kehta hai ki balance 1 kabhi nahi dikha. Ye ye bhi dikhata hai ki `0.1` aur `0.10` ek hi amount hain: hamara parser dono ke liye 10 paise de.

Humne kya notice kiya?

- **Sums aasaan hain, numbers nahi.** Algorithm running totals hai. Mushkil hissa har amount ko program me exact pahunchana hai.
- **Paise sab kuch exact bana dete hain.** Agar har amount paise ki poori ginti ban jaaye, to sums, differences aur equality checks exact integer operations hain.
- **Barabar balances ki ginti ek counting problem hai.** Har balance `pre[i]` 1 integer hai. Balance se count tak ka hash map `2 x` ka jawab 1 lookup me deta hai.
- **Print karna parse ka ulta hai.** Hum paise ko wapas rupees text me badalte hain, aur wahan bhi sign par dhyaan chahiye.

Par pehle ek slow solution banate hain jis par poora bharosa ho.

### Brute force

Exact numbers lo, aur har sawaal ke liye entries ko dobara dekho.

```
for each question:
    if type 1: total = 0; for i from l to r: total = total + amount[i]; print total
    if type 2: bal = 0; count = 0; for i from 1 to n: bal = bal + amount[i]; if bal == x: count = count + 1; print count
```

Apne checker me hum ise Python me `Fraction` ke saath likhte hain, jo 12.5 ko exact fraction 25/2 ki tarah rakhta hai. Kuch bhi round nahi hota. Total ko phir 100 se multiply karke paise banate hain aur print karte hain.

Ye sahi kyun hai? Ye statement ki definition seedhe lagata hai, exact arithmetic ke saath.

Kitna fast hai? Count wala sawaal hamesha saari `n` entries par chalta hai, aur total bhi saari `n` par chal sakta hai. `n = q = 10^5` ke saath 10^10 steps tak. Humne yahi scan C++ me `long long` paise ke saath likha aur apne test par chalaya jisme 90000 entries aur 10^5 count sawaal hain. Hamari machine par lagbhag 4 seconds lage. Limit 1 second hai. To brute force sirf chhote tests ke liye hamara checker hai.

### Optimal

Hum 2 hisse alag se theek karte hain: pehle numbers, phir speed.

**Step 1: text se paise, haath se.** Token ko text ki tarah padho, `double` ki tarah nahi. Phir:

1. Agar pehla character `-` hai, to sign yaad rakho aur aage badho. Ye sabse pehle karo, kisi bhi cheez se pehle.
2. Point se pehle ke digits padho. Ye poore rupees hain, inhe `w` kaho.
3. Agar point hai, to uske baad ke 1 ya 2 digits padho. Agar sirf 1 digit hai, to aakhir me 0 jodo: `5` ban jaata hai `50`. Agar point nahi hai, to paise wala hissa `00` hai. Ise `c` kaho.
4. Value hai `w · 100 + c`, sign wapas lagakar.

Chalo mushkil walon par chalate hain:

- `12.5`: `w = 12`, 1 digit `5` ban jaata hai `50`, to 12 · 100 + 50 = 1250 paise.
- `12.05`: `w = 12`, `c = 05 = 5`, to 1205 paise.
- `7`, `7.0` aur `7.00`: teeno 700 paise dete hain.
- `-0.05`: sign pehle padha jaata hai, phir `w = 0`, `c = 5`, value 5, sign ke saath -5 paise.
- `-999999999999.71`: -99999999999971 paise. Ise 64 bits chahiye.

Digit loop wahi idea hai jo integer ko haath se padhne me hota hai: `v = v * 10 + digit`. Asal me hamare C++ aur Java references poore rupees aur paise ke digits ek hi `v` me padhte hain, aur phir agar point ke baad 2 se kam digits aaye to 10 se ek ya do baar multiply karte hain. `12.5` deta hai `v = 125`, phir `v = 1250`.

**Step 2: running totals.** `n + 1` size ka `pre` banao:

- `pre[0] = 0`
- `pre[i] = pre[i - 1] + entry i ke paise`

`pre[i]` exactly entry `i` ke baad ka balance hai. Entries `l` se `r` ka total `pre[r] - pre[l - 1]` hai.

Example 1 me entries 10, 20, -30, 1250 aur -5 paise hain. To `pre` hai `0 10 30 0 1250 1245`.

- `1 1 3`: `pre[3] - pre[0] = 0 - 0 = 0`, print `0.00`.
- `1 5 5`: `pre[5] - pre[4] = 1245 - 1250 = -5`, print `-0.05`.
- `1 4 5`: `pre[5] - pre[3] = 1245 - 0 = 1245`, print `12.45`.
- `1 2 5`: `pre[5] - pre[1] = 1245 - 10 = 1235`, print `12.35`.

**Step 3: balances gino.** `pre[1], ..., pre[n]` ko value se count wale hash map me daalo. Example 1 ke liye map hai `{10: 1, 30: 1, 0: 1, 1250: 1, 1245: 1}`. Dhyaan do ki `pre[0]` bahar hai: shuru wala 0 kisi entry ke baad ka balance nahi hai.

- `2 0.3`: `x` 30 paise hai. Map kehta hai 1.
- `2 0`: `x` 0 paise hai. Map kehta hai 1, `pre[3]` se.

Hash map ki jagah tum `pre[1..n]` ki copy sort karke `x` ko 2 binary searches se gin sakte ho: C++ me `upper_bound(x) - lower_bound(x)`. Hamare C++, Java aur C references yahi karte hain. Ye deterministic hai, aur koi aisa test nahi bana sakta jo ise slow kare. Python `dict` use karta hai.

> **Note:** Integers exact compare hote hain, to paise par hash map ya `==` safe hai. `double` keys wala hash map safe nahi: 0.30000000000000004 aur 0.3 2 alag keys hain, aur map nahi jaanta ki tum unhe barabar maanna chahte the.

**Step 4: paise se wapas text.** Pehle sign lo, phir absolute value ke saath kaam karo:

```
sign = "-" if p < 0 else ""
a = |p|
print sign, a / 100, ".", a % 100 with 2 digits
```

`p = -5` ke liye: sign `-` hai, `a = 5`, `a / 100 = 0`, `a % 100 = 5` jo `05` print hota hai. Text hai `-0.05`. `p = 0` ke liye sign khaali hai, to hum `0.00` print karte hain, kabhi `-0.00` nahi. `|p|` zyada se zyada 10^17 hai, to use lena safe hai. Sabse chhoti 64-bit value par `abs` wala mashhoor trap yahan ho hi nahi sakta.

Chalo Example 2 bhi chalate hain. Paise me entries hain 100000000000000, -29, -99999999999971 aur 115.

- `pre` hai `0 100000000000000 99999999999971 0 115`.
- `1 1 1`: 100000000000000 paise, print `1000000000000.00`.
- `1 1 2`: 99999999999971 paise, print `999999999999.71`.
- `2 0`: balance 0 1 baar aata hai, entry 3 ke baad.
- `1 4 4`: 115 paise, print `1.15`.
- `2 1.15`: balance 115 1 baar aata hai.

Sab sahi, kahin koi rounding nahi.

**Ye sahi kyun hai?** Zyada se zyada 2 decimals wala har amount exactly `w · 100 + c` paise hai, aur hamara parser exactly wahi nikaalta hai, sign ke saath. Integer addition exact hai, to `pre[i]` exactly entry `i` ke baad ka balance hai. Phir `pre[r] - pre[l - 1]` exactly entries `l` se `r` ka sum hai. Map har `pre[i]` ko ek baar ginta hai, to `x` ka lookup exactly `x` ke barabar balances ki ginti deta hai. Print bina rounding ke parse ko ulta karta hai.

**Kitna fast hai?** Parsing O(input ki total length) hai. `pre` banana O(n) hai. Map bharna O(n) hai, ya sort O(n log n). Har sawaal total ke liye O(1) aur count ke liye O(1) ya O(log n) hai. Kul milake sorting ke saath O(n log n + q log n), kuch million steps. Hamara C++ reference sabse bade test par lagbhag 20 ms me chala, aur Python wala lagbhag 0.1 seconds me.

### Lubhane wale galat raaste

Ab is problem ka main hissa: ye kaise galat hota hai. Har ek asli program hai jo humne apne tests par chalaya.

**Galat raasta 1: rupees `double` me rakho.** Ye sabse natural code hai: `pre[i] = pre[i - 1] + stod(t)`, `%.2f` se print, aur `map<double, int>` se count.

**Lekin ye galat jawab deta hai!** Example 1 par sawaal `2 0.3` aur `2 0` 1 aur 1 ki jagah 0 aur 0 print karte hain. Wajah binary hai. `double` number ko binary fraction ki tarah rakhta hai. Binary me 0.1 0.000110011001100... hai, hamesha repeat hota hua, to wo kaat diya jaata hai aur thoda galat store hota hai. 0.2 aur 0.3 bhi. 3 chhoti galtiyan cancel nahi hoti, to 0.1 + 0.2 stored 0.3 se 1 step upar girta hai. Equality fail.

Range ke upar ye aur bigad jaata hai. `double` me precision ke 53 bits hote hain, kul lagbhag 15 se 16 decimal digits. 10^15 rupees ke paas saare 16 digits point se pehle hi use ho jaate hain. Wahan 2 padosi doubles ke beech ka gap 0.125 hai. To `1e15 + 0.07` `%.2f` se 1000000000000000.12 print hota hai. 10^12 ke paas ke 1000 amounts wale hamare bade test par pehla sawaal entries 989 se 999 maangta hai, aur usne 998987473119.09 ki jagah 998987473119.03 print kiya: wahan running totals bahut bade hain, aur unki rounding galtiyan paise tak pahunch jaati hain.

Aur ek ajeeb baat: entries 1, -1.01 aur 0.01 par, `double` me 3 ka total -8.6736173798840355e-18 hai. `%.2f` se print karo to `-0.00`. Judge `0.00` chahta hai.

**Galat raasta 2: epsilon use karo.** Lesson kehta hai: floats ko tolerance se compare karo, `fabs(a - b) < 1e-9`. Isse Example 1 aur Example 3 theek ho jaate hain. Par bade values theek nahi hote. 10^15 ke paas doubles khud 0.125 door hain. 1 paise ke fark wale 2 balances ek hi double ban sakte hain, aur jo storage ne pehle hi mila diya, use epsilon alag nahi kar sakta. Epsilon printing bhi theek nahi karta. Humne try kiya: `fabs(b - x) < 1e-9` ke saath saare 3 samples pass hote hain, par 10^12 ke paas ke 1000 amounts aur sirf count sawaalon wale hamare test par 50000 me se 22442 jawab galat the. Lesson ki doosri aadat yahan sahi hai: integers ko tarjeeh do.

**Galat raasta 3: `double` se parse karo, phir paise me cast.** `long long p = (long long)(stod(t) * 100);` chaalak lagta hai: double sirf 1 pal ke liye use hota hai.

**Lekin ye galat jawab deta hai!** Integer me cast fraction ko kaat deta hai, 0 ki taraf. `double` me 0.29 · 100 28.999999999999996 hai, aur cast 28 deta hai. 1.15 · 100 114.99999999999999 hai, jo 114 deta hai. Example 2 par ye program 999999999999.71, 1, 1.15 aur 1 ki jagah 999999999999.72, 0, 1.14 aur 0 print karta hai. Isi idea ke andar fix hai C++ me `llround(stod(t) * 100)` ya Java me `Math.round(Double.parseDouble(t) * 100)`: sabse paas ke integer tak round karna. 10^12 rupees tak ke amounts ke liye double ki galti aadhe paise se bahut kam hai, to yahan rounding sahi hai. Par text ko haath se parse karna bharose ke liye aasaan hai aur kisi argument ki zaroorat nahi.

**Galat raasta 4: paise `int` me.** Parser exact hai, par `v` aur `pre` `int` hain. 10^12 rupees 10^14 paise hain, 2147483647 se bahut upar. Example 2 par pehla total 1000000000000.00 ki jagah 2764472.32 print hota hai. `int` todne wala sabse chhota amount 21474836.48 rupees hai, jo 2^31 paise hai, `int` ki capacity se 1 zyada. Hamare ek test me exactly yahi amount hai.

**Galat raasta 5: sign whole part se.** Ek aam parser point par todta hai: `whole = stoll("-0")`, `frac = 50`, aur phir `whole * 100 + (whole < 0 ? -frac : frac)`.

**Lekin ye galat jawab deta hai!** `stoll("-0")` bas 0 hai, aur 0 negative nahi. To `-0.50` +50 paise ban jaata hai. Minus sign text par tha, number 0 par nahi. Example 1 par ye program -0.3 ko +0.30 aur -0.05 ko +0.05 padhta hai, aur 0.60, 1, 0, 0.05, 12.55 aur 13.05 print karta hai. Fix hamare parser ka order hai: pehle text se sign padho, phir digits, phir poori value par sign lagao. Java me `Long.parseLong("-0")` ke saath bhi yahi trap hai, jo 0 hai.

**Galat raasta 6: `p / 100` aur `p % 100` se print.** Maan lo paise sahi hain, aur Java code `p / 100 + "." + String.format("%02d", Math.abs(p % 100))` print karta hai.

**Lekin ye galat jawab deta hai!** C++ aur Java dono me integer division 0 ki taraf round hota hai. To -5 / 100 0 hai, -1 nahi, aur -5 % 100 -5 hai: remainder `p` ka sign rakhta hai. Program rupees ke liye `0` print karta hai, phir `05`, aur minus sign gayab: `-0.05` ki jagah `0.05`. -105 ke liye ye `-1.05` print karega, jo sahi hai, to ye bug sirf -1 aur 0 rupees ke beech ke totals par dikhta hai. Java ka `Math.floorDiv(-5, 100)` -1 hai aur `Math.floorMod(-5, 100)` 95 hai, jo `-1.95` deta hai: wo bhi galat. Safe tareeka wahi 1 hai jo hum use karte hain: sign print karo, phir absolute value ko divide karo.

**Galat raasta 7: har sawaal ka jawab entries par chal kar.** Ye C++ me brute force hai. Exact hai, par 10^10 steps tak chahiye aur TLE milta hai.

> **Note:** In 7 programs me se har ek kuch tests pass karta hai. Galat raasta 4 chhote amounts wale har test ko pass karta hai. Galat raasta 5 har us test ko pass karta hai jisme 1 rupee se kam ka refund nahi. Galat raasta 6 har us test ko pass karta hai jisme -1 aur 0 rupees ke beech koi total nahi. Test set ko har trap jaan-boojh kar chhoona chahiye, aur submit se pehle tumhare apne tests ko bhi.

### C++ aur Java me safe forms

**Parsing.** Har amount ko string ki tarah padho (C++ me `cin >> t`, Java me `BufferedReader` ya byte reader se token) aur upar ke 4 steps se `long long` ya `long` me parse karo. Agar Java me library pasand hai, to `new BigDecimal(t).movePointRight(2).longValueExact()` exact hai: `"12.5"` ke liye 1250 deta hai, aur `"-0.50"` ke liye -50. Ye haath ke parser se slow hai, par 10^5 amounts ke liye theek hai.

**Totals.** C++ me `vector<long long> pre(n + 1)` aur Java me `long[] pre = new long[n + 1]`. Kabhi `int` nahi, kabhi `double` nahi.

**Ginti.** C++ me `unordered_map<long long, int>` ya `equal_range` ke saath sorted `vector<long long>`. Java me `HashMap<Long, Integer>`, ya 2 haath se likhe lower bounds ke saath sorted `long[]`. `HashMap<Long, Integer>` ke saath counts ko `.equals` se compare karo ya unbox karo, 2 `Integer` objects par `==` kabhi nahi: wo references compare karta hai, aur sirf -128 se 127 tak ki values ke liye kismat se chalta hai.

**Printing.** C++ me:

```cpp
long long a = p < 0 ? -p : p;
printf("%s%lld.%02lld\n", p < 0 ? "-" : "", a / 100, a % 100);
```

Java me, `p < 0` ho to `'-'` append karo, phir `a / 100`, `'.'`, aur `a % 100` ke 2 digits. Hamara Java reference `a % 100 / 10` aur `a % 10` ko 2 single digits ki tarah append karta hai, to `String.format` ki zaroorat nahi.

**JavaScript.** `Number` ek `double` hai, to usme wahi problems hain, aur 2^53 ≈ 9 · 10^15 ke upar wo har integer bhi nahi rakh sakta. Hamara JavaScript reference paise `BigInt` me rakhta hai. `BigInt` keys wala `Map` unhe value se compare karta hai, to wo balances sahi ginta hai.

> **Note:** Java ka `StreamTokenizer` har number ko `double` bana deta hai. Yahan wo pehla hi step tod dega, kyunki `0.29` binary me pehle se round hokar aayega. Jab input me aise decimals hon jo exact rehne chahiye, to tokens text ki tarah padho.

## Code likho

Plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya har amount text ki tarah padha gaya aur 64-bit paise me parse hua, sign pehle padhkar?
- Kya point ke baad 1 digit paise ki dahai gina jaata hai?
- Kya `pre` 64-bit hai, size `n + 1`, `pre[0] = 0` ke saath?
- Kya sirf `pre[1]` se `pre[n]` balances gine gaye?
- Kya total sign, `|p| / 100`, point aur 2 digits ki tarah print hota hai, taaki zero `0.00` ho?
- Kya jawab 1 string me jama karke ek baar print hue?

[[code-tabs]]

C++ aur Java code line by line milte hain: `n` aur `q` padho, har amount ko paise me parse karo, running totals banao, balances ki copy sort karo, phir har sawaal ka jawab 1 subtraction ya 2 binary searches se do. C++ `equal_range` use karta hai. Java ek chhota `lowerBound` likhta hai aur use `x` aur `x + 1` ke liye bulata hai. Python `dict` use karta hai. C `qsort` ke saath Java jaisa hi karta hai. JavaScript `BigInt` aur `Map` use karta hai.

## Jaancho aur seekho

Chalo Python reference ko Example 1 par chalate hain aur paise, balances aur jawab dekhte hain.

[[visual:paise-ledger-dry-run]]

5 entries ban jaati hain 10, 20, -30, 1250 aur -5 paise, aur balance chalta hai 10, 30, 0, 1250, 1245. Phir har sawaal poore numbers par 1 subtraction ya 1 lookup hai.

**Time complexity:** sorted copy ke saath O(n log n + q log n), ya hash map ke saath average O(n + q), plus input padhna. Brute force ko O(q · n) chahiye, 10^10 steps tak.

**Space complexity:** `pre` aur balance counts ke liye O(n).

Dilchasp baatein:

- **Zyadatar decimal fractions ka koi exact binary roop nahi.** 0.5 aur 0.25 ka hai, kyunki wo 2 ki powers hain. 0.1, 0.2, 0.3 aur 0.29 ka nahi. Isiliye `double` me paise ek trap hain aur paise ki ginti me nahi.
- **Integer me cast 0 ki taraf round karta hai.** 28.999999999999996 28 ban jaata hai. Agar double se integer banana hi hai, to `llround` ya `Math.round` se sabse paas tak round karo.
- **C++ aur Java me integer division aur remainder bhi 0 ki taraf jaate hain.** -5 / 100 0 hai aur -5 % 100 -5 hai. Print karte waqt sign khud sambhalo.
- **Sign text ka hai.** `-0.50` ka whole part 0 hai, aur 0 ka koi sign nahi. Minus pehle padho.

Humne ise kaise test kiya:

- Brute force ne, Python me exact fractions ke saath, har chhota test check kiya.
- Example 1 aur Example 3 `==` wale `double` balances pakadte hain.
- 0.29, 0.57, 1.15 aur 4.35 wala test kaatne wala cast pakadta hai.
- 10^12 rupees ke paas ke amounts wale tests `int` paise aur `double` totals pakadte hain, aur exactly 21474836.48 rupees wala test `int` limit se 1 paisa upar baitha hai.
- `-0.5`, `-0.50` aur 1 rupee se kam ke kai refunds wale tests khoya sign pakadte hain.
- -1 aur 0 rupees ke beech totals wale tests printing bug pakadte hain.
- 1, -1.01 aur 0.01 ke baad total exactly 0 wala test `-0.00` pakadta hai.
- 90000 entries aur 10^5 count sawaalon wale tests scan ka time khatam kar dete hain.

Aam galtiyan:

- Paise `float` ya `double` me rakhna.
- Doubles ko `==` se compare karna, ya unhe map keys banana.
- `0.29 * 100` ko integer me cast karna.
- Paise `int` me rakhna.
- `-0.50` ko +50 paise padhna.
- `12.5` ko 1205 paise padhna.
- `-0.05` ko `0.05` print karna, ya zero total ko `-0.00`.
- Shuru wale balance 0 ko balances me se 1 ginna.

Is chapter ke related problems: `epsilon-price-match` (prices jinka jod theek ek target ke barabar hona chahiye, jahan tolerance bhi galat ginti deta hai) aur `product-limit-check` (bina floats ke 64-bit overflow).

Interview follow-ups:

- **Agar amounts me 4 decimals tak hon to?** Chhoti unit lo: rupee ka 1/10000. Tab 10^12 rupees 10^16 units hain, aur 10^15 rupees ka total 10^19 units. Wo signed 64-bit integer me fit nahi hota, to C++ me `__int128` ya Java me `BigInteger` chahiye, ya total par tighter promise.
- **Agar jawab percentage ho, jaise total par 18% tax?** Paise me `total * 18` nikaalo aur ek tay rounding rule ke saath 100 se divide karo, sab integers me. Rule likh lo: round half up, half to even, ya 0 ki taraf.
- **Agar hum un stretches `l..r` ki ginti bhi poochein jinka total exactly 0 hai?** Wo `i < j` wale un pairs ki ginti hai jinme `pre[i] == pre[j]`, `pre[0]` ko bhi ginke. Usi hash map ke saath, har `pre[j]` store karne se pehle `count[pre[j]]` jodo. O(n).
- **Kya `double` kabhi paise ke liye use ho sakta hai?** Jaldi ke andaaze ke liye, haan. Jo bhi paise tak match hona chahiye, uske liye integers use karo, ya Java ke `BigDecimal` jaisa decimal type.
- **`printf("%.2f")` `double` version ko kyun nahi bachata?** Wo stored binary value ko round karta hai. Agar stored value pehle hi aadhe paise se zyada galat hai, jaise 10^15 ke paas, ya 0 ke theek neeche baithi hai, to printed text bhi galat hai.

**Revision card:** text ko 64-bit paise me parse karo, sign pehle; `pre[i] = pre[i - 1] + paise`; total = `pre[r] - pre[l - 1]`; balances hash map ya sorted copy me gino; print sign, `|p| / 100`, `.`, 2 digits; kahin bhi `double` nahi; O(n log n + q log n).

**2 decimals wale paise poori ginti hain: text ko 64-bit integer me parse karo, sign pehle, aur har sum, compare aur print exact ho jaata hai.**
