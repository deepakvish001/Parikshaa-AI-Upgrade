## Samasya

**`n` signed 64-bit amounts diye hain jisme har amount theek 3 baar aata hai sivaay ek amount ke jo theek ek baar aata hai; wo amount print karo jo ek baar aata hai.**

```
Input:
7
22 11 22 25 11 22 11

Output:
25
```

22 3 parchiyon par hai, 11 3 parchiyon par hai, aur 25 sirf 1 parchi par. To jawab 25 hai.

## Samasya samjho

Turant code par mat koodo. Problem chhota hai, aur isi wajah se dimaag me aane wali pehli trick pakad lena aasaan hai. To chalo ise dheere padhte hain.

- **Input numbers ka ek dher hai, kisi bhi order me.** Kuch bhi sorted nahi, aur ek amount ki 3 copies ka saath baithna zaroori nahi.
- **Ek ko chhod kar har amount theek 3 baar hai.** "Kam se kam 3" nahi, "odd baar" nahi. Theek 3.
- **Ek amount theek ek baar hai.** Wahi jawab hai.
- **Amounts signed 64-bit hain.** Wo negative ho sakte hain, aur `-2^63` jitne chhote ya `2^63 - 1` jitne bade ho sakte hain.

Aakhri point hi code badalta hai. 64-bit amount `int` me nahi aata. Negative amount ka sabse upar wala bit set hota hai. Jo bhi idea bits ko dekhta hai use saare 64 bits sambhalne honge, sign bit bhi.

> **Note:** Interview me kuch bhi design karne se pehle poochho "kya baaki har value theek 3 baar hai, ya koi 6 baar bhi ho sakti hai?". Jawab tay karta hai ki kaunsi tricks chalengi. Yahan theek 3 hai, to baaki har value hamari banayi kisi bhi ginti me 3 ka multiple jodti hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and a[1..n] -> look at the numbers in some clever way -> print 1 number
```

### Input ke sawaal

- Kitni parchiyan? **1 se 10^5 tak.** Aur `n` ko 3 se divide karne par remainder 1 bachta hai, kyunki `n = 3k + 1`.
- Kya `n` 1 ho sakta hai? **Haan.** Tab akeli parchi hi jawab hai.
- Kya amount negative ho sakta hai? **Haan.** Refund negative amount hai.
- Kya amount 0 ho sakta hai? **Haan.** Akela amount bhi 0 ho sakta hai.
- Kitna bada? **Jo bhi `long long` (C++) ya `long` (Java) rakh sake:** `-9223372036854775808` se `9223372036854775807` tak.
- Kya 2 alag amounts kuch bits me ek jaise dikh sakte hain? **Haan, bilkul.** Do amounts kai bits share kar sakte hain. Ye baad me maayne rakhega.

### Output ke sawaal

- Kitne numbers? **Theek 1.**
- Kya jawab hamesha hai? **Haan,** statement vaada karta hai ki theek 1 amount ek baar hai.
- Kya jawab negative ho sakta hai? **Haan,** aur tab use minus sign ke saath, ek normal signed number ki tarah, print karte hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se dekhte hain.

**Example 1:** `22 11 22 25 11 22 11` → `25`.

**Kyun ye example?** Ye chhota hai, saare amounts positive hain aur 5 bits me aa jaate hain, to har number binary me likh kar bit-ba-bit dekh sakte hain ki kya hota hai. Isme 2 tripled amounts bhi hain jo kuch bits share karte hain, aur wahi dilchasp case hai.

**Example 2:** `-5 7 -5 7 0 -5 7 0 0 -12` → `-12`.

**Kyun ye example?** Negative amounts. Unke two's-complement roop me sign bit (bit 63) set hai aur kai aur upar ke bits bhi set hain. Jo bhi idea milega use yahan bhi chalna chahiye. Akela amount 0 yahan ek tripled value ki tarah aata hai, to 0 dher me hai par jawab nahi.

**Example 3:** `9223372036854775807 5 -9223372036854775808 9223372036854775807 5 5 9223372036854775807` → `-9223372036854775808`.

**Kyun ye example?** Ye 64-bit range ke kinaaron par baitha hai. `2^63 - 1` me bits 0 se 62 set hain, aur `-2^63` me sirf bit 63 set hai. Agar koi hal 32-bit shift use karta hai ya sign bhool jaata hai, to ye example use pakad leta hai.

**Example 4:** `3 1 3 2 3 1 1` → `2`.

**Kyun ye example?** Ye sabse mashhoor trick ka jaal hai. Is par hum wapas aayenge.

Kisi chaalaaki se pehle, chalo Example 1 seedhe tareeke se hal karte hain, index 0 se shuru karke. Har parchi lo aur poore dher me uska amount gino.

- Parchi 0 par 22 hai. Dher scan karo: 22 positions 0, 2 aur 5 par hai. Ginti 3. Jawab nahi.
- Parchi 1 par 11 hai. 11 positions 1, 4 aur 6 par hai. Ginti 3. Jawab nahi.
- Parchi 2 par phir 22 hai. Phir ginti 3.
- Parchi 3 par 25 hai. 25 sirf position 3 par hai. Ginti 1. **Yahi jawab hai: 25.**

Ye chalta hai, aur yahi hamara brute force hai. Chalo ise likhte hain aur dekhte hain iski keemat kya hai.

### Brute force

Har parchi `i` ke liye saari `n` parchiyan scan karo aur gino kitni par wahi amount hai. Pehla amount jiski ginti 1 hai, wahi jawab hai.

```
for i = 0 .. n - 1:
    c = 0
    for j = 0 .. n - 1:
        if a[j] == a[i]: c = c + 1
    if c == 1: print a[i], stop
```

Ye saaf sahi hai: tripled amount ki ginti 3 hai, akele amount ki ginti 1, aur hum pehli ginti 1 par ruk jaate hain.

Ye kitna dheema hai? Har parchi `n` parchiyon ka ek scan leti hai. Agar akeli parchi dher ke ant ke paas hai, to use dhoondhne se pehle hum lagbhag `n` scans karte hain: `n = 10^5` ke liye lagbhag `n^2 = 10^10` comparisons. Hamari machine par aise test par C++ version lagbhag 4 seconds leta hai, jabki limit 1 second hai. To chhote dheron par checker ki tarah theek hai, aur asli dheron ke liye bahut dheema.

2 aur tez ideas hain jinme koi bit trick nahi lagti, aur unka naam lena chahiye:

- **Sort karo, phir groups me chalo.** Sort ke baad barabar amounts saath baithte hain. 3 ke steps me chalo: agar `a[i] != a[i + 1]`, to `a[i]` hi akela hai. Ye `O(n log n)` hai aur chalta hai. Ye dher ka order badalta hai aur sort maangta hai, par achha jawab hai.
- **Counts ka hash map.** Har amount ko map me gino, phir ginti 1 wala print karo. Ye average me `O(n)` hai, aur hamara `brute.py` checker yahi karta hai. Isko `n / 3` tak keys ki memory chahiye.

Dono sahi hain. Par ye chapter bits ka hai, aur bit wala idea chhota bhi hai aur mashhoor interview sawaal bhi, kyunki ye input ke alaawa sirf `O(1)` extra memory leta hai. To chalo use dhoondhte hain.

**Pehle ek galat raasta.** "Har value do baar, sivaay ek ke" ki sabse jaani-maani trick XOR hai. Hum jaante hain `v ^ v = 0` aur `v ^ 0 = v`, aur XOR ko order se fark nahi padta. To pairs ke dher me har pair cancel ho jaata hai, aur sabka XOR akeli value hai. Haath apne aap chal padta hai: saari parchiyon ka XOR karo.

Ise Example 4 par aazmao: `3 1 3 2 3 1 1`. XOR hai `3 ^ 1 ^ 3 ^ 2 ^ 3 ^ 1 ^ 1`. Teen 3 dete hain `3 ^ 3 ^ 3 = 3`. Teen 1 dete hain `1 ^ 1 ^ 1 = 1`. To total `3 ^ 1 ^ 2 = 0` hai. **Lekin ye galat jawab hai!** Jawab 2 hai. 3 baar dikha amount cancel nahi hota: `v ^ v ^ v = (v ^ v) ^ v = 0 ^ v = v`. To dher ka XOR har alag amount ka XOR hai, jo akele amount ko baaki sab ke saath mila deta hai. **Seekh: XOR har bit ko modulo 2 ginta hai. Ye un values ko cancel karta hai jo even baar aati hain. Jo values 3 baar aati hain unke liye ginti modulo 3 chahiye.**

Yahi seekh poora idea hai. Chalo dekhte hain "XOR har bit ko modulo 2 ginta hai" ka matlab kya hai, aur phir wahi 3 ke saath karte hain.

**Ek baar me 1 bit dekho.** Bits 0 se gine jaate hain, sabse neeche wala bit. Example 1 ko binary me likho, har ek 5 bits, bit 4 baayein aur bit 0 daayein:

| amount | bit 4 | bit 3 | bit 2 | bit 1 | bit 0 |
|---|---|---|---|---|---|
| 22 | 1 | 0 | 1 | 1 | 0 |
| 11 | 0 | 1 | 0 | 1 | 1 |
| 22 | 1 | 0 | 1 | 1 | 0 |
| 25 | 1 | 1 | 0 | 0 | 1 |
| 11 | 0 | 1 | 0 | 1 | 1 |
| 22 | 1 | 0 | 1 | 1 | 0 |
| 11 | 0 | 1 | 0 | 1 | 1 |
| **ginti** | 4 | 4 | 3 | 6 | 4 |
| **ginti % 3** | 1 | 1 | 0 | 0 | 1 |

Ab aakhri row ko binary number ki tarah padho: `11001`. Ye `16 + 8 + 1 = 25` hai. Jawab!

Ye kyun chalta hai? Koi bhi ek bit position `b` lo. Har tripled amount me bit `b` ya to set hai ya nahi. Agar set hai, to uski 3 copies bit `b` ki ginti me theek 3 jodti hain. Agar nahi, to 0 jodti hain. Dono tarah wo 3 ka multiple jodti hain. To bit `b` ki ginti hai

```
count[b] = (a multiple of 3) + (bit b of the single amount)
```

aur akela amount sirf 0 ya 1 jodta hai. `count[b] % 3` lene se 3 ka multiple hat jaata hai aur theek akele amount ka bit `b` bachta hai. Hume ye jaanne ki zaroorat nahi ki kaunse amounts tripled hain, wo kahan hain, ya kitne hain.

Observations:

- **Har bit position akele hal ho sakti hai.** Bit 3 ki ginti bit 2 par bilkul nahi tiki.
- **Tripled amounts aazaadi se bits share kar sakte hain.** Example 1 me bit 1 22 aur 11 dono me set hai, to uski ginti 6 hai. Ye phir bhi 3 ka multiple hai, to phir bhi gayab ho jaata hai.
- **Kisi bhi bit ki ginti zyada se zyada `n` hai,** to wo `int` me aa jaati hai.
- **XOR trick yahi idea hai `% 2` ke saath.** Bits ke ek column ka XOR 1s ki ginti modulo 2 hai. Isiliye XOR pairs hal karta hai aur hamari ginti triples. Yahi proof kisi bhi `k` ke liye chalta hai: agar baaki har value `k` baar aati hai, to har ginti modulo `k` lo.

### Optimal

0 se 63 tak har bit ke liye column ginti karo.

```
ans = 0
for b = 0 .. 63:
    cnt = number of slips with bit b set
    ans = ans with bit b set to (cnt % 3)
print ans as a signed 64-bit number
```

**Amount ka bit `b` kaise padhein?** Use `b` se right shift karo aur sabse neeche wala bit rakho: `(x >> b) & 1`. **Jawab ka bit `b` kaise set karein?** `b` se left shift kiya 1 OR karo: `ans |= 1 << b`. Dono is chapter ki basic chaalein hain. Par yahan amounts 64-bit hain, aur ye 2 chhoti baaton ko jaal bana deta hai.

**Jaal 1: shift me literal.** C++ aur Java me literal `1` ek `int` hai, 32 bits. To `1 << b` ek `int` shift hai.

- C++ me 32-bit `int` ko 32 ya zyada se shift karna undefined behaviour hai, aur `1 << 31` hi signed `int` ko overflow kar deta hai. Kuch bhi nikal sakta hai. Hume `1ULL << b` (ek `unsigned long long`, 64 bits) ya `1LL << b` likhna hoga.
- Java me result defined hai par galat: `int` shift `b` ke sirf sabse neeche ke 5 bits use karta hai, to `1 << 40` wahi hai jo `1 << 8`, yaani 256. Aur `1 << 31` negative `int` `-2147483648` hai; jab use `long` me OR karte hain, Java use uske sign ke saath chauda karta hai, to wo 31 se 63 tak har bit ek saath on kar deta hai. Hume `1L << b` likhna hoga.

Hamare code me hum literal `1` ko shift hi nahi karte: hum `rem` ko shift karte hain, remainder `cnt % 3`, jo 0 ya 1 hai. To `rem` khud 64-bit hona chahiye: C++ me `unsigned long long rem` aur Java me `long rem`. `int rem` wahi jaal wapas le aata.

**Jaal 2: sign.** Negative amount two's complement me rakha jaata hai. 64 bits me `-1` saare 64 bits set hai, `-12` hai `...11110100`, aur `-2^63` me sirf bit 63 set hai. Bit 63 sign bit hai: uski keemat `-2^63` hai, `+2^63` nahi. Hamari column ginti in patterns par bina badlaav chalti hai, kyunki negative amount ki 3 copies ke patterns bhi ek jaise hain, to wo har column me 3 ka multiple hi jodti hain, sign column me bhi. Jo badalta hai wo hai har language me bits padhne aur likhne ka tareeka.

- **C++:** amount `long long` me padho, phir use `unsigned long long` me badlo. Signed se unsigned ka conversion well defined hai: wo wahi 64-bit pattern rakhta hai. `unsigned` value par `>>` ek seedha logical shift hai, to `(u >> 63) & 1` sign bit hai. (Negative signed value ka right shift GCC aur Clang par arithmetic hai aur C++20 se aisa hi defined hai, to `long long` par `(x >> b) & 1` bhi wahi bit deta hai; unsigned roop bas is sawaal se bachata hai.) Ant me pattern ko `(long long)ans` se wapas badlo: bit 63 phir sign ban jaata hai.
- **Java:** `long` pehle se hi 64-bit pattern hai. `>>>` use karo, unsigned right shift, to `(x >>> 63) & 1` sign bit 0 ya 1 ki tarah hai. (`(x >> b) & 1L` bhi wahi bit deta hai, kyunki `& 1` sirf sabse neeche ka bit rakhta hai, par `>>>` wahi kehta hai jo hum chahte hain.) `1L << 63` se bit 63 set karna `Long.MIN_VALUE` deta hai, jo `-2^63` hai, to `ans` pehle se sahi signed number hai. Koi conversion nahi chahiye.
- **Python:** integers ka koi fixed size nahi. Negative number aise bartaav karta hai jaise uske baayein anant 1s hon. To pehle hum `x & (2^64 - 1)` lete hain, 64-bit pattern ek number ki tarah, `0` se `2^64 - 1` tak. `ans` usi tarah banane ke baad uska bit 63 sign batata hai: agar wo set hai, to asli value `ans - 2^64` hai.

Chalo sign ko kaam karte dekhne ke liye Example 2 chalate hain: `-5 7 -5 7 0 -5 7 0 0 -12`. Yahan har negative number ke 4 se 63 tak saare bits set hain, kyunki `-5` hai `...11111011` aur `-12` hai `...11110100`. 7 aur 0 me un bits me se koi nahi.

| bit | -5 (×3) | 7 (×3) | 0 (×3) | -12 (×1) | ginti | ginti % 3 |
|---|---|---|---|---|---|---|
| 0 | 1 | 1 | 0 | 0 | 6 | 0 |
| 1 | 1 | 1 | 0 | 0 | 6 | 0 |
| 2 | 0 | 1 | 0 | 1 | 4 | 1 |
| 3 | 1 | 0 | 0 | 0 | 3 | 0 |
| 4 se 63 | 1 | 0 | 0 | 1 | 4 | 1 |

Result pattern me bit 2 set hai, bit 3 clear hai aur 4 se 63 tak har bit set hai: ye `...11110100` hai, `-12` ka pattern. C++ aur Java me cast ya `long` ise seedhe `-12` padhta hai. Python me pattern number `2^64 - 12` hai, uska bit 63 set hai, to hum `2^64` ghataate hain aur `-12` milta hai.

Aur Example 3: `2^63 - 1` (bits 0 se 62) teen baar, 5 teen baar, aur `-2^63` (sirf bit 63) ek baar. Bits 0 aur 2 ki ginti `3 + 3 = 6` hai, 1 se 62 tak ke baaki bits ki ginti 3 hai, aur bit 63 ki ginti 1. Sirf bit 63 bachta hai, to jawab `-2^63 = -9223372036854775808` hai. Jo hal unsigned pattern print karta hai wo iski jagah `9223372036854775808` print karega, jo valid `long long` bhi nahi.

> **Note:** "Har bit ko modulo `k` gino" ke liye zaroori hai ki baaki har value `k` ke multiple baar aaye. Agar statement kehta "baaki har value 3 ya 6 baar aati hai", to bhi chalta hai. Agar kehta "kam se kam 2 baar", to toot jaata hai. Modulo trick use karne se pehle hamesha dekho ki ginti kya hai.

**C++.**

```cpp
vector<unsigned long long> u(n);   // u[i] = (unsigned long long)a[i], the same 64-bit pattern
unsigned long long ans = 0;
for (int b = 0; b < 64; b++) {
    int cnt = 0;
    for (int i = 0; i < n; i++) cnt += (int)((u[i] >> b) & 1ULL);
    if (cnt == 0) continue;
    unsigned long long rem = cnt % 3;   // 0 or 1: bit b of the answer
    ans |= rem << b;                    // a 64-bit shift, never 1 << b on an int
}
long long res = (long long)ans;   // bit 63 becomes the sign bit again
```

**Java.**

```java
long ans = 0;
for (int b = 0; b < 64; b++) {
    int cnt = 0;
    for (int i = 0; i < n; i++) cnt += (int) ((a[i] >>> b) & 1L);
    if (cnt == 0) continue;
    long rem = cnt % 3;   // 0 or 1: bit b of the answer
    ans |= rem << b;      // a long shift, never 1 << b on an int
}
// ans is already signed: 1L << 63 is Long.MIN_VALUE
```

`if (cnt == 0) continue;` line sahi hone ke liye zaroori nahi, kyunki `0 % 3 = 0` kuch set nahi karta. Ye bas khaali bits chhod deti hai, jisse neeche ka dry run chhota rehta hai.

**Ye sahi kyun hai?** Har bit `b` ke liye har tripled amount `cnt` me 0 ya 3 jodta hai, aur akela amount apna bit `b` jodta hai, 0 ya 1. To `cnt % 3` theek akele amount ka bit `b` hai. Saare 64 bits ke liye karne se uska poora 64-bit pattern dobara ban jaata hai, aur us pattern ko two's complement ki tarah padhne se signed amount wapas milta hai.

**Ek badhiya follow-up jo mil sakta hai: 64 gintiyon ki jagah 2 variables.** Har column alag ginne ki jagah, hum saare 64 columns ek saath, modulo 3, 2 bit masks se gin sakte hain: `ones` un bits ko rakhta hai jinki ab tak ki ginti 1 mod 3 hai, aur `twos` unhe jinki ginti 2 mod 3 hai. Har `x` ke liye: `ones = (ones ^ x) & ~twos; twos = (twos ^ x) & ~ones;`. Ant me `ones` jawab hai. Ye `O(1)` memory ke saath ek pass hai, par dabaav me ise sochna mushkil hai aur galat karna aasaan. Column ginti wahi baat seedhe shabdon me kehti hai, aur yahan kaafi tez hai: `64 · 10^5 = 6.4 · 10^6` steps.

**Complexity ke dabbe.** Brute force `O(n^2)` hai. Sorting `O(n log n)` deta hai. Hash map `O(n)` extra memory ke saath average `O(n)` deta hai. Column ginti `O(64 · n)` hai, yaani 64 ke constant ke saath `O(n)`, aur isko map nahi chahiye. Hum `O(n)` se behtar nahi kar sakte, kyunki akela amount kahin bhi ho sakta hai aur hume har parchi padhni hi hai.

## Code likho

Agar column table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya loop saare 64 bits par hai, `b = 0` se `63`, sirf 32 par nahi?
- Kya har shift jo bit 32 ya upar tak pahunch sakta hai 64-bit value par hai (`1ULL`, `1L`, ya 64-bit `rem`)?
- Kya bit aise shift se padha gaya jo sign ko andar nahi kheenchta? (C++ me `unsigned`, Java me `>>>`, Python me 64-bit mask.)
- Kya ginti ek `int` hai, har bit ke liye 0 se shuru?
- Kya aakhri pattern wapas signed number me badla gaya? (C++ me cast; Java me kuch nahi; Python me bit 63 set ho to `ans - 2^64`.)
- Kya input tez padha ja raha hai? Sabse bade dheron me `10^5` numbers hain.

**Ise ek seedhe checker se jaancho.** Hash map wala brute force stress test ka perfect saathi hai: 4 se 30 parchiyon ke random dher banao, random signed amounts ke saath jinme negatives aur bahut bade values hon, dono chalao, aur pehle fark par ruk jao. Dhyaan rakho ki random amounts `2^32` se aage aur 0 se neeche tak jaayein; warna 32-bit loop ya `int` shift har random test pass kar leta hai aur hidden tests me fail hota hai.

**Galat hone par int shift kaisa dikhta hai.** Dher `7 2147483648 7 7` lo. Jawab `2^31 = 2147483648` hai. Java ki line `ans |= 1 << b` `b = 31` par pahunchti hai aur `int` `1 << 31 = -2147483648` OR karti hai. `long` me chauda hone par wo `0xFFFFFFFF80000000` hai, to ye `-2147483648` print karta hai. Dher `0 4294967297 0 0` me jawab `2^32 + 1` hai; `b = 32` par `int` shift `1 << 32` hai `1 << 0 = 1`, to bit 32 kho jaata hai aur ye `1` print karta hai. Na kuch crash hota hai na koi chetaavni aati hai.

[[code-tabs]]

C++ aur Java code step-ba-step milte hain: dher padho, phir har bit ke liye wo parchiyan gino jinme wo set hai, ginti modulo 3 lo, aur use position `b` par jawab me OR karo. Python wahi masked 64-bit patterns par karta hai aur ant me sign theek karta hai. C version C++ program hi hai, `scanf` aur `printf` ke saath. JavaScript ki ek khaas dikkat hai: `Number` whole numbers ko sirf `2^53` tak exact rakhta hai, to 64-bit amount `Number` nahi ban sakta. Hamara JavaScript har amount ek baar `BigInt` ki tarah padhta hai, `BigInt.asUintN(64, x)` se uska 64-bit pattern leta hai, aur use ek low aur ek high 32-bit half me todta hai jo `Uint32Array`s me rakhe jaate hain. Phir ginti seedhe 32-bit numbers par `>>>` ke saath chalti hai, jo tez hai, aur jawab ke 2 halves wapas ek `BigInt` me jode jaate hain aur `BigInt.asIntN(64, ...)` se signed padhe jaate hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum har us bit ko dekhte hain jo kam se kam 1 parchi par set hai: uski ginti, remainder, aur jawab ka ek baar me 1 bit badhna.

[[visual:thrice-seen-dry-run]]

Bit 0 ki ginti 4 hai, bit 1 ki 6, bit 2 ki 3, bit 3 ki 4 aur bit 4 ki 4. Remainders 1, 0, 0, 1, 1 jawab ko 1, 1, 1, 9, 25 banaate hain. Bits 5 se 63 har parchi par 0 hain, to wo chhoot jaate hain, aur 25 print hota hai.

**Time complexity:** `O(64 · n)`: dher par 64 passes, har ek `O(n)`. `n = 10^5` ke liye ye `6.4 · 10^6` seedhe steps hain, brute force ke `10^10` tak ke muqaable.

**Space complexity:** dher rakhne ke liye `O(n)`, kyunki hum use ek baar padhte hain aur 64 baar scan karte hain, aur uske alaawa `O(1)`: 1 ginti aur 1 jawab. 2-mask wala version har amount ek baar padhta hai aur use koi array nahi chahiye.

Dilchasp observations:

- **XOR ek ginti modulo 2 hai.** Ise aise dekhna ek trick ko ek parivaar bana deta hai: triples ke liye modulo 3, `k` baar aane wali values ke liye modulo `k`.
- **Bits alag-alag columns hain.** Kai bit problems aasaan ho jaate hain jab poore numbers dekhna chhod kar ek baar me ek column dekhte ho.
- **Two's complement ko koi special case nahi chahiye.** Negative amount ki 3 copies ke patterns ek jaise hain, to sign bit baaki bits ki tarah gina jaata hai. Sirf print karne me dhyaan chahiye.
- **Shift ka literal width tay karta hai.** `1 << b`, `1LL << b` aur `1L << b` lagbhag ek jaise dikhte hain, aur `b ≥ 31` ke liye sirf aakhri 2 surakshit hain.

Humne kaise test kiya:

- Hash map brute force ne har chhota test jaancha, aur har sample ke saath explanation hai jise haath se follow kar sakte ho.
- 1 parchi ke dher, `0`, `-2^63` aur `2^63 - 1` samet, jaanchte hain ki loop tab bhi chale jab kuch tripled nahi.
- Ek dher jiska jawab `2^31` hai aur ek jiska `2^32 + 1` hai, Java ka `int` shift pakadte hain.
- Negative jawab wale dher, `-1` aur `-2^63` samet, unsigned pattern print karna pakadte hain.
- Dher jahan 2 tripled amounts bits share karte hain (Example 4 aur zyadatar random tests) sabka XOR pakadte hain.
- `10^5` parchiyon ke dher jahan akeli parchi ant ke paas hai, `O(n^2)` scan pakadte hain, jo un par lagbhag 4 seconds leta hai.

Aam galtiyan:

- Sabka XOR karna, jo pairs ki trick hai.
- 64 ki jagah 32 bits par loop chalana.
- `int` literal ke saath `1 << b` likhna, C++ me (undefined) ya Java me (`b % 32` se ghoomta hai aur 31 par sign-extend karta hai).
- Unsigned pattern print karna, jisse negative jawab `answer + 2^64` ban kar nikalta hai.
- Python me negative numbers ke bits 64-bit mask ke bina jaanchna, phir bhool jaana ki result ka koi sign nahi.

Is chapter ke related problems: `extra-parcel-code` (pairs ke beech ek extra value ke liye XOR trick), `common-feature-flags` (kai masks par per-bit gintiyan, aur XOR "theek ek" kyun nahi bata sakta) aur `signed-pattern-reader` (bit pattern ko two's-complement signed value ki tarah padhna).

Interview follow-ups:

- **Agar baaki har value `k` baar aaye to?** Har bit ki ginti modulo `k` lo. Proof wahi hai.
- **Agar 2 values ek baar aayein aur baaki do baar?** Sabka XOR karke `x ^ y` lo, uska koi set bit chuno (jaise sabse neeche wala, `d & -d`), aur dher ko us bit se baanto; har aadha ek "pairs plus ek" dher hai.
- **Kya ise `O(1)` memory ke saath ek pass me kar sakte ho?** Haan, upar bataaye `ones` aur `twos` masks se.
- **Agar akeli value do baar aaye aur baaki 3 baar?** Tab uske bits ke liye ginti modulo 3 2 hai: jab `cnt % 3 == 2` ho tab bit `b` set karo.
- **Agar amounts 128-bit hote to?** 128 bits par loop chalao, jawab ke liye 128-bit type ke saath (C++ me `__int128`), ya har amount ko do 64-bit halves me todo.

**Revision card:** har bit `b = 0..63` ke liye wo values gino jinme bit `b` set hai; `count % 3` jawab ka bit `b` hai; use 64-bit shift se set karo; bit 63 sign hai; XOR sirf pairs ke liye chalta hai.

**Jab ek ko chhod kar har value `k` baar dohraaye, to poore numbers dekhna chhodo: har bit column ko modulo `k` gino, aur jo bachta hai wahi akeli value hai.**
