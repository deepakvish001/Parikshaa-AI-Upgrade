## Samasya

**`n` keematein aur ek voucher value `T` di hai, sab text me, dot ke baad zyada se zyada 2 digits ke saath. 2 alag items ke aise jode gino jinki keemat milkar theek `T` ho.**

```
Input:
6 250.3
100.1 150.2 125.15 125.15 99.99 150.31

Output:
3
```

100.1 + 150.2 = 250.3. 125.15 wale 2 items bhi 250.30 banaate hain. Aur 99.99 + 150.31 = 250.30. Ye 3 jode hain. Koi aur joda milkar theek 250.30 nahi banaata.

## Samasya samjho

Seedha code par mat koodo. Task sabse aam pair counting jaisa lagta hai. Trap 1 shabd me chhupa hai: "theek". Chalo statement dheere se padhte hain aur har fact nikaalte hain.

Statement ko hisson me todo:

- **Joda 2 alag items ka hai.** Hum `(i, j)` jode ginte hain jinme `i < j`. Ek item kabhi khud se joda nahi banaata, aur joda `(i, j)` wahi hai jo `(j, i)`, isliye hum use ek baar ginte hain.
- **Barabar keematein phir bhi alag items hain.** 125.15 wale 2 items 1 joda banaate hain agar `T` 250.30 hai.
- **Ek hi keemat kai tarah likhi ja sakti hai.** `10`, `10.0` aur `10.00` 1 keemat hain. `12.5` 12 rupaye 50 paise hai, `12.50` ke barabar, aur `12.05` ke barabar nahi.
- **Sum theek `T` hona chahiye.** "`T` ke kareeb" nahi. 1 paisa zyada ya kam nahi ginta.
- **Output 1 number hai.** Agar koi joda match nahi karta, to wo `0` hai.

Solution ka shape, use jaanne se pehle hi:

```
read n, T and the prices as text -> turn each price into an exact number -> count the pairs that sum to T
```

> **Note:** Ye chapter language traps ke baare me hai. Yahan counting ka idea counts ki ek table ke saath ek standard 1 pass hai. Is problem ka har lubhaane wala galat solution counting sahi karta hai aur numbers galat.

### Input ke baare me sawaal

- Kitne items? **10^5 tak.** Har joda try karna lagbhag 5 · 10^9 checks hai, 1 second ke liye bahut dheema. Humein har item par lagbhag 1 step chahiye.
- Ek keemat kitni badi hai? **Zyada se zyada 9999.99 rupaye, yaani 999999 paise.** Poore paise me har keemat `int` me aati hai, aur `T` bhi, jo zyada se zyada 2000000 paise hai.
- Kitne jode ho sakte hain? Agar saari 10^5 keematein barabar hain aur `T` us keemat ka double hai, to har joda match karta hai: 10^5 · (10^5 - 1) / 2 = 4999950000 jode. Ye 2147483647 se aage hai, isliye ginti ko C++ me `long long` aur Java me `long` chahiye.
- Kya ek akeli keemat `T` ke barabar ya usse badi ho sakti hai? **Haan.** Tab uske partner ki keemat 0 rupaye ya usse kam hogi, aur kisi item ki itni keemat nahi, isliye aisa item kisi jode me nahi. Hamare code ko negative ya zero keemat look up nahi karni chahiye.

### Output ke baare me sawaal

- Hum kya print karte hain? **1 integer, jodon ki ginti.** Na rupaye ka sign, na decimals.
- Kya 2 items ka order maayne rakhta hai? **Nahi.** Item 1 ke saath item 2 wahi joda hai jo item 2 ke saath item 1, isliye wo ek baar ginta hai.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se solve karte hain, aur dekhte hain ki hamare haath kya karte hain.

**Example 1:** `T = 250.3`, keematein `100.1 150.2 125.15 125.15 99.99 150.31` → `3`.

**Kyun ye example?** Keematein bekhatar lagti hain, par binary floating point me inme se koi bhi exact nahi. Hum dekhenge ki `double` wala program in 3 me se sirf 1 joda paata hai. Isme 2 barabar keematein bhi hain jo ek joda banaati hain.

**Example 2:** `T = 20`, keematein `10 10.0 10.00 9.99 10.01` → `4`.

**Kyun ye example?** 1 keemat 3 tarah likhi gayi. Text ki tarah ye 3 alag strings hain, par paise ki tarah barabar hain, aur 3 jode deti hain. Isme 2 near misses bhi hain: 9.99 + 10 = 19.99 aur 10 + 10.01 = 20.01, har ek `T` se 1 paisa door. Ye nahi ginne chahiye.

**Example 3:** `T = 25`, keematein `12.5 12.50 12.05 13` → `1`.

**Kyun ye example?** Ye test karta hai ki hum dot ke baad 1 digit kaise padhte hain. `12.5` 1250 paise hai. Jo program "12" aur "5" padhkar unhe 12 · 100 + 5 = 1205 ki tarah jodta hai, wo ise `12.05` se mila deta hai.

Hamare haathon ne kya kiya? Humne dot wale rupayon me nahi socha. Humne "250 rupaye 30 paise" socha aur dimaag me poore numbers jode. Phir har item ke liye poocha: kaunsi keemat ise `T` tak poora karegi? Aur ab tak kitne items ki wo keemat hai?

Observations:

- Paise ki ek sabse chhoti unit hai, paisa. Paise me har keemat poora number hai, aur poore numbers exact judte hain.
- Keemat `x` ke liye partner ki keemat theek `T - x` honi chahiye. Sirf 1 value kaam karti hai.
- Counting aasaan hai agar hum yaad rakhein ki ab tak har keemat ke kitne items dekhe.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hamein pakka bharosa ho. Har keemat ko exact value me badlo, aur har joda try karo.

```
p = every price as an exact value (for example a Fraction in Python)
count = 0
for i in 0 .. n-1:
    for j in i+1 .. n-1:
        if p[i] + p[j] == T: count = count + 1
print count
```

Ye saaf taur par sahi hai: ye har jode ke liye definition check karta hai, aur values exact hain. Par ye lagbhag `n^2 / 2` checks karta hai. `n = 10^5` ke liye ye 5 · 10^9 hai, bahut dheema. Ise hum chhote tests ke checker ki tarah rakhte hain.

### Optimal

Pehle har keemat ko seedha text se poore paise me padho. Dot se pehle ka hissa rupaye hai, guna 100. Dot ke baad 0, 1 ya 2 digits hote hain. 2 digits paise hain. 1 digit paise ke das hain, isliye `.5` 50 hai, 5 nahi. Koi digit nahi matlab 0 paise.

```
paise("149.5")  = 149 * 100 + 50 = 14950
paise("149.05") = 149 * 100 + 5  = 14905
paise("149")    = 149 * 100      = 14900
```

Phir items par ek baar chalo, left se right:

```
cnt[p] = 0 for every p      (p is a price in paise, at most 999999)
ans = 0
for each item:
    x = paise(text of the item)
    need = T - x
    if 1 <= need <= 999999: ans = ans + cnt[need]
    cnt[x] = cnt[x] + 1
print ans
```

Ye sahi kyun hai? Koi bhi matching joda `(i, j)` lo jisme `i < j`. Jab loop item `j` par pahunchta hai, item `i` pehle hi `cnt` me gina ja chuka hai, aur `need` theek item `i` ki keemat hai. To joda step `j` par `ans` me 1 jodta hai. Wo sirf wahin ginta hai: step `i` par item `j` abhi dekha nahi gaya. Item `j` apne lookup ke baad hi `cnt` me judta hai, isliye wo kabhi khud se joda nahi banaata. To har joda theek ek baar ginta hai. Har step O(1) hai. Kyunki paise zyada se zyada 999999 hain, 10^6 counters ka saada array kaam karta hai; hash map bhi kaam karega.

Ab wo hissa jiske baare me ye chapter sach me hai.

**double trap.** Ye raha lubhaane wala galat mod. Keematon me dot hai, isliye ek C++ programmer unhe `double` se padhta hai. Counting wahi hai, keemat se ginti tak ek hash map ke saath:

```
double target, x;
unordered_map<double, long long> cnt;
... ans += cnt[target - x] (if present); cnt[x]++;
```

Sab kuch sahi plan jaisa hai, sirf type alag hai. **Lekin ye galat jawab deta hai!** Sample 1 par ye `3` ki jagah `1` print karta hai.

Kyun? `double` number ko binary me store karta hai. 0.1 ka koi exact binary roop nahi, jaise 1/3 ka koi exact decimal roop nahi. To `100.1` sabse paas wale binary number ki tarah store hota hai, thoda sa alag. Yahi `150.2` aur `250.3` ke saath hota hai. Jab program `250.3 - 100.1` nikaalta hai, chhoti galtiyan cancel nahi hotin. Hamari machine par result `150.20000000000002` aaya, jabki text "150.2" se padha gaya `double` ek alag number hai. Hash map exact bits dhoondhta hai, unhe nahi paata, aur joda kho jaata hai. Yahi 99.99 + 150.31 ke saath hota hai. Sirf 2 barabar keematein 125.15 sanyog se chal gayin. Classic chhota case wahi kahaani hai:

```
0.1 + 0.2       -> 0.30000000000000004   (C++, Java, Python and JavaScript all agree)
0.1 + 0.2 == 0.3 -> false
```

**epsilon trap.** Real numbers ke liye aam fix tolerance ke saath compare karna hai: C++ me `fabs(a - b) < EPS`, Java me `Math.abs(a - b) < EPS`. Hash map "kareeb" look up nahi kar sakta, isliye Java version keematein sort karta hai aur har item ke liye 2 binary searches se range `[T - x - EPS, T - x + EPS]` me partners ginta hai. Wo idea sahi ho sakta hai. Khatra `EPS` ke size me hai. Programmer sochta hai "keematon me 2 decimals hain" aur `EPS = 0.01` chunta hai. Sample 2 par wo program `4` ki jagah `10` print karta hai. Near misses 9.99 + 10 aur 10 + 10.01 `T` se lagbhag 0.01 alag hain, jo range ke andar hai, isliye wo matches gine jaate hain.

> **Note:** Tolerance sabse chhote asli antar se bahut chhoti honi chahiye, yahan 1 paisa = 0.01, aur rounding error se bahut badi, yahan 20000 tak ke sums ke liye lagbhag 10^-12. In limits ke liye `1e-9` kaam karega. `0.01` khud step jitna bada hai, isliye ye galat jodon ko andar aane deta hai. Jab values ki ek sabse chhoti unit ho, to andaaza chhodo aur integers use karo.

**truncation trap.** Kuch log jaante hain ki paise use karne chahiye, par wo `double` ke raaste badalte hain: C++ me `(long long)(stod(s) * 100)`, ya Java me `(long) (Double.parseDouble(s) * 100)`. Sample 1 par ye `2` print karta hai. 150.2 ka `double`, guna 100, 15019.999999999998 hai, aur cast point ke baad sab kaat deta hai, 15019 paise deta hai. Joda 100.1 + 150.2 1 paise se kho jaata hai. Hamari machine par 0.29, 0.57, 1.15, 4.35, 8.2 aur 19.99 sab isi tarah 1 paisa kam aaye. Kaatne ki jagah round karna, C++ me `llround(x * 100)` ya Java me `Math.round(x * 100)`, 15020 deta hai aur in limits ke liye kaam karega. Par text ko seedha padhna zyada saada hai aur kuch bhi kismat par nahi chhodta.

**Padhne ke traps.** 2 aur galtiyan tab dikhti hain jab log text ko haath se parse karte hain. Pehli dot ke baad ke digits ko jaise hain waise jod deti hai, to `12.5` 12 · 100 + 5 = 1205 ban jaata hai, `12.05` ke barabar. Sample 3 ise pakadta hai: dot ke baad 1 digit ko 10 se guna karna hai. Doosri keematon ko strings rakhti hai aur string ko map key ki tarah use karti hai. Tab `10`, `10.0` aur `10.00` 3 alag keys hain, aur sample 2 3 jode kho deta hai. Java me un strings ko `==` se compare karna aur bhi bura hai, kyunki `==` references compare karta hai, text nahi.

> **Note:** Java ka `BigDecimal` exact hai, par uska `equals` scale bhi compare karta hai. Hamari machine par `new BigDecimal("10.0").equals(new BigDecimal("10.00"))` `false` tha, jabki `compareTo` ne `0` return kiya. Agar tum paise ke liye `BigDecimal` use karte ho, to `compareTo` se compare karo, ya key ki tarah use karne se pehle `stripTrailingZeros()` bulao.

**count trap.** Aakhri trap decimals ke baare me bilkul nahi hai. Keematein chhoti hain, isliye `int ans` natural lagta hai. 100000 barabar keematon ke saath sahi jawab 4999950000 hai. Java `int` wrap ho jaata hai, aur hamare galat version ne 704982704 print kiya. C++ me signed overflow undefined behaviour hai, isliye kisi value par bharosa mat karo. `ans` ko `long long` ya `long` me rakho.

**C++.** Fast I/O lines ke baad har keemat ko `cin >> s` se `std::string` me padho, aur ek chhote loop se parse karo: dot se pehle ke digits `whole` me, dot ke baad ke digits `frac` me, aur jab sirf 1 digit tha to `frac *= 10`. `vector<int> cnt(1000000)` counts rakhta hai. `ans` `long long` hai.

**Java.** `BufferedReader` aur `StringTokenizer` se tokens padho, aur har token ko isi tarah `charAt` se parse karo. `int[] cnt = new int[1000000]` aur `long ans`. Keematon ke liye kabhi `Double.parseDouble` nahi.

**Python.** Python ka `float` wahi IEEE double hai, wahi `0.1 + 0.2` problem ke saath. Reference har token ko `partition` se dot par todta hai. `fractions.Fraction("150.2")` aur `decimal.Decimal("150.2")` bhi exact hain, aur brute force `Fraction` use karta hai, par ye dheeme hain.

**JavaScript.** `Number` bhi double hai. Reference text ko paise me parse karta hai. Jawab zyada se zyada 4999950000 hai, 2^53 se neeche, isliye saada `Number` ise exact rakhta hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya kisi keemat ke paas kahin bhi `double`, `float` ya `stod` nahi hai?
- Kya dot ke baad 1 digit paise ke das banta hai?
- Kya `cnt` me index karne se pehle partner ko range 1 se 999999 ke andar check kiya?
- Kya hum current item ginne se pehle partner look up karte hain, taaki item kabhi khud se joda na banaye?
- Kya `ans` `long long` (C++) ya `long` (Java) hai?

[[code-tabs]]

C++ code har token ko ek chhote `paise` function se parse karta hai, phir `cnt[need]` jodta hai aur `x` ginta hai. Java code `charAt` ke saath yahi hai. Python version har item ka text `s` rakhta hai, taaki dry run me tum dekh sako ki text paise me kaise badalta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur ginti ko badhte dekhte hain.

[[visual:voucher-dry-run]]

`T` 250.3 hai, yaani 25030 paise. Item 1 `100.1` hai, 10010 paise. Ise 15020 paise chahiye, aur abhi kuch dekha nahi, isliye 0 jode. Item 2 `150.2` hai, 15020 paise. Ise 10010 chahiye, aur 1 pehle ke item ki ye keemat hai: 1 joda. Item 3 `125.15` hai, 12515 paise. Ise 12515 chahiye, aur abhi koi dekha nahi. Item 4 2nd `125.15` hai. Ise 12515 chahiye, aur item 3 ki ye keemat hai: 2 jode. Item 5 `99.99` hai, 9999 paise, aur ise 15031 chahiye, abhi dekha nahi. Item 6 `150.31` hai, 15031 paise. Ise 9999 chahiye, aur item 5 ki ye keemat hai: 3 jode. Hum 3 print karte hain.

### Apni machine par ise kaise dekho

Default printing galti chhupa deti hai. C++ me `cout << 250.3 - 100.1` `150.2` dikhata hai, kyunki `cout` sirf 6 significant digits print karta hai. 17 digits maango aur sach saamne aa jaata hai:

```
cout << setprecision(17) << 250.3 - 100.1 << '\n';   // 150.20000000000002
System.out.println(250.3 - 100.1);                   // Java prints 150.20000000000002
```

Java ka `double` wala `println` pehle se itne digits print karta hai ki 2 doubles alag dikhein, isliye galti turant dikhti hai. Python ka `print` bhi yahi karta hai. Jab bhi 2 values "barabar dikhein" par `==` na kahe, to kuch aur shak karne se pehle unhe 17 significant digits ke saath print karo.

**Time complexity:** O(n + P), jahan P = 10^6 count array ka size hai. Har item parse karne me kuch character steps aur ginne me O(1) leta hai. Array ki jagah hash map ke saath ye average O(n) hai.

**Space complexity:** counts ke array ke liye O(P), lagbhag 4 MB `int`s.

Dilchasp observations:

- **Zyaadatar decimal fractions binary me exact nahi hote.** 0.5 aur 0.25 exact hain; 0.1, 0.2 aur 150.2 nahi. Galti chhoti hai, par `==` aur hash lookups use dekhte hain.
- **Epsilon ka ek size hota hai, aur size maayne rakhta hai.** Bahut chhota sachche matches chhod deta hai; data ke step jitna bada jhoothe matches andar aane deta hai.
- **double ke raaste badalna phir bhi galat ho sakta hai.** `x * 100` pehle binary me nikalta hai, aur cast neeche wale integer tak kaat deta hai.
- **Text me exact value pehle se hai.** Digits khud padhna sabse saada aur sabse safe tareeka dono hai.

Humne ise kaise test kiya:

- Brute force ne, exact `Fraction` values ke saath, har chhota test check kiya.
- 0.1, 0.2 aur 100.1 jaisi keematein jo `double` sums todti hain, samples me, edge tests me aur generated tests ki ek poori family me aati hain.
- 0.29, 8.2 aur 19.99 jaisi keematein kaatne wale cast ko pakadti hain.
- `T / 2` ke aas-paas 1 paise ke antar wali bahut saari keematon wale tests bade epsilon ko pakadte hain.
- Har test keemat likhne ke tareeke milaata hai, jaise `8.2`, `8.20` aur `10.0`.
- 100000 barabar keematein 4999950000 jode deti hain aur `int` ginti ko pakadti hain.
- 1 bade test me koi matching joda hai hi nahi.

Aam galtiyan:

- Keematein `double` me padhna aur sums ko `==` se compare karna.
- 0.01 jitna bada epsilon chunna.
- `(long long)(x * 100)` se badalna, jo round karne ki jagah neeche kaatta hai.
- `12.5` ko 1205 paise padhna.
- Keemat ke text ko map key banana, taaki `10` aur `10.0` alag hon.
- Jodon ki ginti `int` me rakhna.

Is chapter ki related problems: `cents-not-floats` (paise ka aur hisaab, integers me safely) aur `product-limit-check` (jahan khatra rounding karne wala `double` nahi, overflow hone wala `int` hai).

Interview follow-ups:

- **Agar keematein 10^9 rupaye tak ho sakti hon to?** Tab paise 10^11 tak jaate hain, `int` se aage, aur itne size ka array namumkin hai. `long long` paise aur hash map (`unordered_map<long long, int>`, `HashMap<Long, Integer>`) use karo, ya paise sort karke 2 pointers se gino.
- **Agar un jodon ko ginna ho jinka sum zyada se zyada `T` hai to?** Keematein paise me sort karo. Har sire par 1 pointer rakho. Agar 2 sire fit hote hain, to unke beech ka har item left wale ke saath joda banaata hai, to `right - left` jodo aur left badhao; warna right ghatao. Ye O(n log n) hai, aur ab bhi sab integers me.
- **Agar keematon me 3 decimals tak hon to?** Paise ki jagah hazaarven hisse use karo: rupayon ko 1000 se guna karo aur dot ke baad ke digits ko 3 tak pad karo. Rule "1 sabse chhoti unit, sab integers" wahi rehta hai.

**Revision card:** fixed decimals wala paisa chhupa hua integer hai. Text ko seedha paise me padho (rupaye · 100 + paise, dot ke baad 1 digit ka matlab das), kabhi `double` ke raaste nahi. Phir 1 pass me `ans += cnt[T - x]; cnt[x]++` se jode gino, aur `ans` ko 64 bits me rakho. Agar doubles use karne hi padein, to epsilon data ke step se bahut chhota hona chahiye.

**Jab values ki ek sabse chhoti unit ho, to usi unit me gino: integers exact judte hain, doubles sirf lagbhag.**
