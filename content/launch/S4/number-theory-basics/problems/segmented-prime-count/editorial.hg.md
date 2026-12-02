## Samasya

**20 tak windows `[L, R]` diye hain, `R ≤ 10^12` aur `R - L ≤ 10^6` ke saath. Har window me primes gino.**

```
Input:
2
1 30
100 120

Output:
10
5
```

1 se 30 tak primes `2 3 5 7 11 13 17 19 23 29` hain: 10, aur 1 nahi gina jaata. 100 se 120 tak wo `101 103 107 109 113` hain: 5.

## Samasya samjho

Turant code par mat koodo. Pehle is samasya ke 2 sizes dekhte hain, kyunki wo ulti dishaon me kheenchte hain.

**Values** bahut badi hain: ek serial `10^12` ke kareeb ho sakta hai. **Windows** chhoti hain: har ek me zyada se zyada `10^6 + 1` numbers, aur zyada se zyada 20 windows. To `10^12` tak ke zyaadatar numbers hum kabhi dekhenge hi nahi. Hume sirf ek bahut lambi sadak par kahin pade 20 chhote tukdon ke andar ke primes chahiye.

Isse wo 2 tools baahar ho jaate hain jo hum pehle se jaante hain:

- **`R` tak plain sieve** ko `10^12` tak har number ke liye 1 box chahiye. 1 bit per box par bhi ye lagbhag 125 GB memory hai. Namumkin.
- **Window ke har number ka trial division** har prime `x` ke liye lagbhag `sqrt(x)` kadam leta hai. `10^12` ke paas ye har prime par `10^6` tak divisions hai, aur `10^6` numbers ki window me das hazaaron primes hote hain. Bahut slow, jaisa hum neeche ginenge.

Trick dono ko jodna hogi: sirf window ko sieve karo, par ek chhote, normal sieve ki madad se.

Wo details jo output tay karti hain:

- **Dono sire gine jaate hain.** Window `L, L + 1, ..., R` hai, to usme `R - L + 1` numbers hain. `L = R` wali window me 1 number hai.
- **1 prime nahi hai.** 1 se shuru hone wali window use nahi ginti.
- **Window me chhote primes ho sakte hain.** Agar `L = 1` hai, to primes 2, 3, 5, ... andar hain, aur unhe gina jaana chahiye, khud ke multiples samajh kar kaata nahi.
- **Jawab 0 ho sakta hai.** `24 28` jaisi window me koi prime nahi.

Solution ka dhaancha, use jaanne se pehle:

```
read the windows -> for each window: mark every composite in L..R -> count what stays (not 1) -> print
```

### Input ke baare me sawaal

- Kitni windows? **1 se 20 tak.**
- `L` aur `R` kitne bade? **1 se 10^12 tak.** Ye `2^31 - 1` se upar hai, to `L`, `R` aur `p · p` jaise har product ko C++ me `long long` aur Java me `long` chahiye. JavaScript me `Number`, `2^53` tak exact hai, lagbhag `9 · 10^15`, to `10^12` safe hai.
- Window kitni lambi? **Zyada se zyada `10^6 + 1` numbers.**

### Output ke baare me sawaal

- Kya jawab hamesha hai? **Haan,** ek ginti, shayad 0.
- Ginti kitni badi ho sakti hai? **Zyada se zyada `10^6 + 1`,** to `int` use rakh leta hai. 1 se `10^6 + 1` tak ki window me 78498 primes hain, kisi window me sabse zyada.
- Kya jawab unique hai? **Haan.**

Ab task samajh aa gaya. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** windows `1 30` aur `100 120` → `10` aur `5`.

**Kyun ye example?** Pehli window 1 se shuru hoti hai, to usme 1 aur chhote primes 2, 3, 5 khud hain. Doosri window 1 se door hai, jahan window ka koi prime chhota nahi. Saath me ye dono tareeke dikhate hain jinse window par sieve galat ho sakta hai.

**Example 2:** windows `1000000000000 1000000000000` aur `999999999989 999999999989` → `0` aur `1`.

**Kyun ye example?** Range ke bilkul upar 1 number ki windows. `10^12` even hai. `999999999989`, `10^12` se neeche ka sabse bada prime hai, to jo program window ka aakhri number chhod deta hai, ya 32-bit integers use karta hai, wo yahan fail hota hai.

**Example 3:** windows `999999999900 1000000000000` aur `1 1000` → `4` aur `168`.

**Kyun ye example?** `10^12` ke theek neeche 101 numbers ki window, aur 1 se 1000 numbers ki window. Ginti 168, 1000 tak ke primes ki mashhoor ginti hai, ek kaam ka check.

Example 1 ki doosri window, `100 120`, par index 0 se shuru karte hain aur har number haath se tay karte hain. Composite number `x` ka hamesha ek prime factor `≤ sqrt(x)` hota hai. Yahan `sqrt(120)` 11 se kam hai, to hume sirf primes 2, 3, 5 aur 7 chahiye:

- Window me 2 ke multiples: `100 102 104 106 108 110 112 114 116 118 120`.
- 3 ke multiples: `102 105 108 111 114 117 120`.
- 5 ke multiples: `100 105 110 115 120`.
- 7 ke multiples: `105 112 119`.

100 se 120 tak ka har number jo kisi list me nahi aata, prime hai: `101 103 107 109 113`. Ye 5 hain. 101 ko kisi se bhaag dene ki zaroorat nahi padi; humne sirf 4 chhote primes ke multiples par kadam rakhe.

Observations:

- **Composite `x ≤ 10^12` ka ek prime factor `≤ 10^6` hota hai.** Agar `x = a · b` hai `1 < a ≤ b` ke saath, to `a · a ≤ a · b = x`, to `a ≤ sqrt(x) ≤ 10^6`, aur `a` ka sabse chhota prime factor aur bhi chhota hai.
- **To sirf `10^6` tak ke primes kabhi kuch kaatte hain.** Ye 78498 hain, aur 1 normal sieve sabko dhoondh leta hai. Hum inhe **base primes** kehte hain.
- **Window ke andar `p` ke multiples kaatne ke liye sirf pehla chahiye.** Uske baad hum `p` ke kadam lete hain.
- **Base prime khud ko nahi kaatna chahiye.** Window `1 30` me prime 2, 2 ka multiple hai, par composite nahi hai.

### Brute force

Seedha tareeka window ke har number ko trial division se test karta hai:

```
for each window L R:
    count = 0
    for x = L to R:
        if x >= 2 and no d in 2..sqrt(x) divides x: count += 1
    print count
```

Ye saaf taur par sahi hai: number `x ≥ 2` theek tab prime hai jab 2 se `sqrt(x)` tak koi `d` use divide na kare. Hamara `brute.py` yahi karta hai, sirf 2, 3 aur phir `6k - 1`, `6k + 1` test karne ki aam speed-up ke saath.

Ye kitna slow hai? Composite aksar jaldi fail hota hai, kisi chhote divisor par. Prime kabhi fail nahi hota, to wo poora `sqrt(x)` loop chukaata hai. `10^12` ke paas ye `10^6` tak divisors hai, even chhod do to lagbhag `5 · 10^5`. `10^12` ke paas `10^6` numbers ki window me kitne primes hain? Lagbhag har `ln(10^12) ≈ 27.6` numbers me 1 prime hai, to mote taur par 36000 primes. Isse **har window par** lagbhag `36000 · 5 · 10^5 ≈ 1.8 · 10^10` divisions bante hain, aur 20 windows tak. Lagbhag `10^9` simple steps per second wale C++ ko bhi har window par lagbhag 20 seconds chahiye. Hamare tests me theek aisi windows hain, to ye idea TLE paata hai.

> **Note:** 1 number ke liye trial division tez hai, bada number ho tab bhi: `x ≈ 10^12` ke liye `10^6` kadam. Ye tab slow hota hai jab tum ise **kai** bade numbers ke liye karo, aur bade primes ki window sabse bura case hai, kyunki har prime poori keemat chukaata hai.

### Optimal

Idea hai **segmented sieve**: ek sieve jo `[1, R]` ki jagah 1 window `[L, R]` par kaam karta hai.

**Kadam 1: base primes.** `sqrt(max R)` tak, zyada se zyada `10^6`, ek normal sieve of Eratosthenes chalao. Primes ko ek list me rakho. Ye saari windows ke liye ek baar hota hai.

**Kadam 2: ek window.** `R - L + 1` boxes ka array `seg` banao, sab "nahi kata". Box `k` number `L + k` ka hai. Har base prime `p` ke liye jahan `p · p ≤ R`:

- `p` ka wo pehla multiple dhoondho jo kaata jaana chahiye: `start = max(p · p, ceil(L / p) · p)`.
- `R` tak `start, start + p, start + 2p, ...` kaato, yaani boxes `start - L`, `start - L + p`, ...

Phir agar `L = 1` hai to box 0 saaf karo, kyunki 1 prime nahi hai par koi base prime use nahi kaatta. Jo boxes nahi kate unhe gino: wahi window ke theek primes hain.

Plain sieve se memory compare karo. Base sieve me `10^6 + 1` boxes hain aur 1 window me zyada se zyada `10^6 + 1` boxes, to program ko kul lagbhag 2 MB chahiye, `L` kuch bhi ho. `10^12` tak plain sieve ko `10^12` boxes chahiye, lagbhag 500000 guna zyada. Base primes saari 20 windows me share hote hain, to hum unhe sirf ek baar sieve karte hain, saari windows ke sabse bade `R` tak, aur har window wahi list dobara use karti hai.

`ceil(L / p) · p` kyun? Ye `p` ka sabse chhota multiple hai jo kam se kam `L` ho. Integers me `ceil(L / p) = (L + p - 1) / p`, integer division ke saath. `L = 100` aur `p = 3` ke liye: `(100 + 2) / 3 = 34`, aur `34 · 3 = 102`, window me 3 ka pehla multiple. `L = 100` aur `p = 5` ke liye: `(100 + 4) / 5 = 20`, to khud 100.

`p · p` ke saath `max` kyun? 2 kaaran, wahi jo normal sieve me hain:

1. **`p` khud bachna chahiye.** Agar window me `p` hai, to `ceil(L / p) · p` khud `p` ho sakta hai, aur use kaatna ek prime mita dega. `p · p`, `p` ka pehla multiple hai jo **`p` ki wajah se** pakka composite hai, to wahan se shuru karna `p` ko bachaata hai.
2. **Chhote multiples pehle hi sambhaale ja chuke hain.** `k < p` wale multiple `k · p` ka ek prime factor `p` se chhota hai (`k` ka factor), aur wo chhota prime use kaat deta hai. To `p · p` se shuru karne me kuch nahi chhootta.

`p · p > R` par kyun rukna? Tab `start`, `R` se upar hoga, aur `p` ke paas is window me kaatne ko kuch nahi. Kyunki base primes badhte order me hain, har baad wale prime ke paas bhi kaatne ko kuch nahi, to hum loop se break kar lete hain.

Example 1 par chalte hain. Sabse bada `R` 120 hai, to base primes 10 tak ke primes hain: `2 3 5 7`.

**Window `1 30`.** 30 boxes, numbers 1 se 30 ke liye.

- `p = 2`: `p · p = 4`, `ceil(1 / 2) · 2 = 2`, to `start = max(4, 2) = 4`. `4 6 8 ... 30` kaato. Prime 2 bachta hai.
- `p = 3`: `start = max(9, 3) = 9`. `9 12 15 ... 30` kaato. Prime 3 bachta hai.
- `p = 5`: `start = max(25, 5) = 25`. `25` aur `30` kaato.
- `p = 7`: `7 · 7 = 49 > 30`, to ruko.
- Box 0 saaf karo, kyunki `L = 1`.

Jo bacha: `2 3 5 7 11 13 17 19 23 29`. Ginti 10.

**Window `100 120`.** 21 boxes, 100 se 120 ke liye.

- `p = 2`: `start = max(4, 100) = 100`. Har even number kaato.
- `p = 3`: `start = max(9, 102) = 102`. `102 105 ... 120` kaato.
- `p = 5`: `start = max(25, 100) = 100`. `100 105 110 115 120` kaato.
- `p = 7`: `start = max(49, 105) = 105`. `105 112 119` kaato.

Jo bacha: `101 103 107 109 113`. Ginti 5. Haath wale jaisa hi, zaahir hai: window sieve theek haath wala tareeka hai, bas vyavasthit.

**Ye sahi kyun hai?** Window ka number `x` sirf tab kat-ta hai jab wo kisi base prime `p` ka multiple ho aur `x ≥ p · p`, to `x = p · m` jahan `m ≥ p ≥ 2`: asli composite. To koi prime kabhi nahi kat-ta. Doosri disha me, window ke har composite `x` ka sabse chhota prime factor `p ≤ sqrt(x) ≤ sqrt(R)` hai, to `p` ek base prime hai jahan `p · p ≤ x ≤ R`. Phir `x`, `p` ka multiple hai, kam se kam `p · p` aur kam se kam `L`, to `x` us list me hai jo `p` kaatta hai. To har composite kat-ta hai. Number 1 na prime hai na kata hua, aur use hum haath se saaf karte hain. Jo bachta hai wo theek primes hain.

Kitna kaam hai? 1 window ke liye base prime `p` lagbhag `(R - L + 1) / p + 1` boxes kaatta hai. 78498 base primes par jodne se pehla hissa `(R - L + 1) · (1/2 + 1/3 + 1/5 + ...)` hai, aur `10^6` tak ke primes par `1/p` ka jod sirf lagbhag 3 hai. To lagbhag `3 · 10^6` crossings, plus primes ke liye 78498 loop steps. 20 windows ke liye ye lagbhag `6 · 10^7` simple steps hai: C++ aur Java me tez. Python me andar ka kaatna har base prime par 1 slice assignment hai, to Python lagbhag `20 · 78498 ≈ 1.6 · 10^6` slice operations karta hai, kul lagbhag 1 second.

Ab lalchaane wale galat mod.

Pehla hai kaatna `p` ke us pehle multiple se shuru karna jo kam se kam `L` ho, `p · p` ke saath `max` bhool kar. Ye natural lagta hai: "window `L` se shuru hoti hai, to window ke pehle multiple se shuru karo". Example 1 ki doosri window `100 120` par ye 5 bhi deta hai, kyunki us window me koi base prime nahi hai. **Par ye galat jawab deta hai!** Window `1 30` par 2 ka wo pehla multiple jo kam se kam 1 hai, khud 2 hai, to 2 kat jaata hai; yahi 3 aur 5 ke saath hota hai. Program 10 ki jagah 7 print karta hai. Seekh: sieve **`p` ke alawa multiples** kaatta hai; `p · p` wala start hi `p` ko zinda rakhta hai.

Doosra hai 1 ko bhoolna. Koi prime 1 ko divide nahi karta, to 1 kabhi nahi kat-ta, aur prime gina jaata hai. Tab window `1 30`, 11 print karti hai. Har sieve ko 1 haath se saaf karna hota hai, aur segmented sieve me iska matlab hai `L = 1` par box 0.

Teesra window ka size hai. Window `L..R` me `R - L + 1` numbers hain. Jo program `R - L` boxes banata hai wo `R` ko kabhi nahi dekhta, to prime par khatam hone wali window 1 kam aati hai. Example 2 ki window `999999999989 999999999989` us version me `R - L = 0` boxes paati hai aur 0 print karti hai. 1 number ki window window bounds ka sabse sasta test hai.

Chautha hai base sieve jo 1 pehle ruk jaaye. Maan lo program limit floating point square root se nikaalta hai, `top = (long long) sqrt(R)`. Zyaadatar `R` ke liye ye theek hai. Par `double` me lagbhag 16 digits hote hain, aur kisi perfect square ke paas wale kuch `R` ke liye result `k` ki jagah `k - 0.0000001` aa sakta hai, aur cast use `k - 1` kar deta hai. Tab base prime `k` gayab hai. Number `k · k` ka koi aur prime factor nahi, to use kuch nahi kaatta, aur wo prime gina jaata hai. Ek thos case: `999983`, `10^6` se neeche ka sabse bada prime hai, aur `999983^2 = 999966000289`. Jis window me `999966000289` hai use ise kaatna hoga, aur sirf base prime `999983` kaat sakta hai. Isiliye references square root ko theek karte hain: wo floating point value se shuru karte hain, phir jab tak `top · top > R` use neeche, aur jab tak `(top + 1) · (top + 1) ≤ R` use upar le jaate hain. Python ka `math.isqrt` aur ye 2 chhote loops har integer ke liye exact hain.

> **Note:** Jab array ek range `L..R` ke liye ho, to 2 maps ek baar likh lo: box `k` number `L + k` hai, aur number `x` box `x - L` hai. Phir unhe `L = R` par check karo: theek 1 box hona chahiye, box 0.

**C++: base primes ek baar, phir window ke har number ka 1 boolean box.**

```cpp
for (int i = 0; i < t; i++) {
    long long L = Ls[i], R = Rs[i];
    seg.assign(R - L + 1, 1);
    for (long long p : primes) {
        if (p * p > R) break;
        long long start = std::max(p * p, (L + p - 1) / p * p);
        for (long long m = start; m <= R; m += p) seg[m - L] = 0;
    }
    if (L == 1) seg[0] = 0;
    long long cnt = 0;
    for (char c : seg) cnt += c;
    cout << cnt << "\n";
}
```

`p` `long long` me store hota hai, to `p * p` aur `(L + p - 1) / p * p` 64 bits me compute hote hain. Array `seg` har window ke liye `assign` se dobara use hota hai, to program kabhi `10^6 + 1` se zyada boxes nahi rakhta. Base primes sabse bade `R` ke exact integer square root tak ke ordinary sieve se aate hain; reference use `sqrtl` se nikaalta hai aur phir kisi bhi disha me 1 se theek karta hai, taaki floating point square root ki rounding galti aakhri base prime na gira de.

**Java: wahi, kate hue numbers ke `boolean[]` ke saath.**

```java
for (int i = 0; i < t; i++) {
    long L = Ls[i], R = Rs[i];
    boolean[] crossed = new boolean[(int) (R - L + 1)];
    for (int j = 0; j < np; j++) {
        long p = primes[j];
        if (p * p > R) break;
        long start = Math.max(p * p, (L + p - 1) / p * p);
        for (long m = start; m <= R; m += p) crossed[(int) (m - L)] = true;
    }
    if (L == 1) crossed[0] = true;
    int cnt = 0;
    for (boolean c : crossed) if (!c) cnt++;
    out.append(cnt).append('\n');
}
```

Naya `boolean[]` poora `false` hota hai, jiska yahan matlab hai "abhi nahi kata". Index `m - L` zyada se zyada `10^6` hai, to `int` me cast safe hai, par `m` khud `long` hona chahiye.

## Code likho

Agar window sieve saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya base primes exact `sqrt(max R)` tak ke saare primes hain, 1 kam nahi?
- Kya har window me `R - L + 1` boxes hain, box `k` ka matlab `L + k`?
- Kya kaatna `max(p · p, ceil(L / p) · p)` se shuru hota hai?
- Kya `ceil(L / p)` integers me compute hota hai, `(L + p - 1) / p` ki tarah?
- Kya base primes ka loop `p · p > R` hote hi rukta hai?
- Kya `L = 1` par 1 saaf hota hai?
- Kya `L`, `R`, `p · p` aur `m` 64-bit hain?

[[code-tabs]]

Saare 5 programs base primes ko ek baar sieve karte hain, sabse bade `R` ke exact integer square root tak, phir har window ko har number ke 1 byte ya 1 boolean ke saath sieve karte hain. Python 1 base prime ke saare multiples ko 1 slice assignment `seg[start - L::p] = bytes(count)` se kaatta hai, jo use 1 second ke paas rakhta hai; wo `math.isqrt` bhi use karta hai, jo har integer ke liye exact hai. JavaScript pehla multiple floating point division ki jagah `L % p` se nikaalta hai, to kuch round nahi hota. Java input `In` reader se padhta hai aur output `StringBuilder` me jama karta hai.

## Jaancho aur seekho

Example 1 par code chalaate hain aur har base prime ko har window me apna pehla multiple dhoondhte dekhte hain.

[[visual:segment-sieve-dry-run]]

Window `1 30` me primes 2, 3 aur 5 apne squares 4, 9 aur 25 se shuru karte hain, to wo bach jaate hain. Window `100 120` me har start window ke andar hai, 100, 102, 100 aur 105 par, kyunki squares `L` se bahut neeche hain. Phir bina kate boxes gine jaate hain.

**Time complexity:** base primes ke liye O(sqrt(R) log log R), plus har window par lagbhag O((R - L + 1) log log R + π(sqrt(R))), jahan π(sqrt(R)) ≤ 78498 base primes ki ginti hai. `10^6` numbers ki 20 windows ke liye ye lagbhag `6 · 10^7` simple steps hai, trial division ke lagbhag `3.6 · 10^11` divisions ke mukaable.

**Space complexity:** base sieve ke liye O(sqrt(R)) aur 1 window ke liye O(R - L): har ek lagbhag 1 MB.

Dilchasp observations:

- **Sirf base primes maayne rakhte hain.** `10^12` tak ke har composite ka `10^6` tak ka prime factor hai, to `10^6` ka sieve `10^12` se neeche kahin bhi window tay kar deta hai.
- **Window ko sirf pehla multiple chahiye.** `ceil(L / p) · p` seedha window me koodta hai; `L` se pehle kuch nahi chhua jaata.
- **`p · p` 2 kaam karta hai:** `p` ko zinda rakhta hai, aur wo multiples chhodta hai jo chhota prime pehle hi kaat chuka.
- **Kaam lagbhag is baat se aazaad hai ki window kahan hai.** `10^12` ke paas ki window `10^7` ke paas ki window jitni hi padti hai, jabki trial division numbers badhne ke saath slow hota jaata hai.
- **Primes dheere kam hote hain.** `10^12` ke paas lagbhag 27.6 me 1 number prime hai, to `10^6` ki window me ab bhi lagbhag 36000 primes hain.

Jaani pehchaani values kisi bhi prime counter ke achhe sanity checks hain, aur unhe aazmane me kuch nahi lagta: 100 tak 25 primes hain, 1000 tak 168, 10000 tak 1229 aur `10^6` tak 78498. To window `1 1000001` ko 78498 print karna hoga, kyunki `1000001 = 101 · 9901` prime nahi hai. Upar ki window, jaise `10^12` tak ke aakhri 101 numbers, ka koi mashhoor jawab nahi, par use brute force se check kiya ja sakta hai, jo 101 numbers ke liye ab bhi tez hai: unme se sirf lagbhag 4 prime hain, aur sirf wahi poore `5 · 10^5` divisions chukaate hain.

Humne kaise test kiya:

- Brute force ne, har number ka trial division, har chhota test aur samples check kiye, `10^12` ke paas ki windows samet.
- 1 se shuru hone wali aur chhote primes wali windows, kam se kam `L` wale pehle multiple se kaatna, aur 1 ginna, pakadti hain.
- Jin windows ka aakhri number prime hai, 1 number wali windows samet, wo `R - L` boxes pakadti hain.
- `999983^2`, sabse bade base prime ke square, ke aas paas ki windows check karti hain ki base sieve exact square root tak pahunchta hai.
- `10^12` ke paas `10^6 + 1` numbers ki 20 windows trial division ko time limit se bahut upar chalaati hain.
- Bina prime ki 10 numbers wali window, aur akele squares, check karte hain ki 0 ki ginti print hoti hai.

Aam galtiyan:

- Kam se kam `L` wale pehle multiple se shuru karke `p` ko khud kaatna.
- 1 ko prime ginna.
- `R - L + 1` ki jagah `R - L` boxes banana.
- `ceil(L / p)` floating point division se nikaalna.
- `L`, `R` ya `p · p` ko 32 bits me rakhna.
- Round hue square root ki wajah se base primes sirf `sqrt(R) - 1` tak sieve karna.
- 1 window ki jagah `R` tak 1 array allocate karna.

Is chapter ke related problems: `prime-count-queries` (normal sieve aur prefix counts, jab har `n ≤ 10^6`), `sieve-primes-factorize-big` (wahi base primes, `10^12` tak ke kuch numbers ke trial division ke liye), aur `prime-gap-largest` (normal sieve par ek walk).

Interview follow-ups:

- **Agar window `10^9` lambi ho sakti ho to?** Use lagbhag `10^6` ke blocks me kaato aur blocks ko ek ke baad ek unhi base primes se sieve karo. Ye poora segmented sieve hai, aur ye `10^9` tak ke saare primes kuch MB memory me list karta hai.
- **Agar `R` `10^14` tak jaaye to?** Base primes `10^7` tak jaate hain (unme se 664579), ab bhi 1 normal sieve. Har window ka kharcha base primes ki ginti ke saath badhta hai, to bahut saari chhoti windows slow case ban jaati hain.
- **Agar window ke primes ginne ki jagah list karne hon to?** Boxes par chalo aur har bina kate box `k` ke liye `L + k` print karo.
- **Agar window ke har number ka sabse chhota prime factor chahiye to?** Boolean ki jagah wo pehla base prime store karo jo har box tak pahunche; jo numbers ankhue rahe wo primes hain, ya 1.
- **Agar 1 length ki `10^5` windows hon to?** Tab window sieve har window par 78498 kadam barbaad karta hai. Fixed bases wala deterministic Miller–Rabin test `10^12` tak ka 1 number kuch sau multiplications me tay kar deta hai, jo kai akele numbers ke liye behtar tool hai.

**Revision card:** `sqrt(max R)` tak base primes 1 sieve se; har window `R - L + 1` boxes; har `p` jiske liye `p · p ≤ R`, `max(p · p, (L + p - 1) / p · p)` se `p` ke kadmon me kaato; 1 saaf karo; gino; 64-bit.

**Jab numbers bahut bade hon par window chhoti, to sadak nahi, window ko sieve karo: `sqrt(R)` tak ke chhote primes har us composite ko jaante hain jisse tum miloge.**
