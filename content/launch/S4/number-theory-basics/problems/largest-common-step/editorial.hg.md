## Samasya

**`n` token numbers `a[1..n]` diye hain, har ek `10^18` tak. Sabse bada `d ≥ 1` dhoondho taaki `d` se bhaag dene par har token ka remainder same aaye. Agar saare tokens barabar hain, to `-1` print karo.**

```
Input:
5
10 22 34 4 46

Output:
6
```

Har token ko 6 se bhaag do: `10 = 1 · 6 + 4`, `22 = 3 · 6 + 4`, `34 = 5 · 6 + 4`, `4 = 0 · 6 + 4`, `46 = 7 · 6 + 4`. Har remainder 4 hai, to poori family counter 4 par khadi hoti hai. `d = 7` ke saath remainders 3, 1, 6, 4 aur 4 hain, sab same nahi, aur 6 se upar koi bhi `d` nahi chalta. Isliye hum 6 print karte hain.

## Samasya samjho

Turant code par mat koodo. Pehle seedhe shabdon me bolte hain ki "same remainder" ka matlab kya hai, aur jawab kaisa dikhta hai.

Hum 1 number `d` chunte hain. Har token `x` ki jagah `x mod d` aa jaata hai, `0` se `d - 1` tak ka ek number. Hum chahte hain ki wo saare `n` remainders barabar hon. Jitne `d` ye kar dete hain, unme se hume **sabse bada** chahiye.

2 chhote facts poore task ka dhaancha banate hain:

- **`d = 1` hamesha chalta hai.** 1 se bhaag dene par har number ka remainder 0 hai. To jawab hamesha maujood hai, aur wo kam se kam 1 hai.
- **Agar saare tokens barabar hain, to har `d` chalta hai.** 3 tokens `7 7 7` ka remainder `d = 1`, `d = 100` aur `d = 10^18` sab ke liye same hai. Koi sabse bada nahi hai, aur statement `-1` maangta hai. Yahi baat `n = 1` par bhi hai: akela token hamesha khud se sehmat hai.

Agar kam se kam 2 tokens alag hain, to kya `d` bahut bada ho sakta hai? Tokens `4` aur `10` lo. `d = 1000` ke saath unke remainders 4 aur 10 hain, jo alag hain. Asal me `10 - 4 = 6` se bada koi `d` nahi chalta: `d = 7` par remainders 4 aur 3 hain, `d = 8` par 4 aur 2, aur `d = 11` par 4 aur 10. To jawab tokens ke **phailaav** `max - min` se bandha hua hai. Ye pehla ishaara hai ki differences maayne rakhte hain.

Solution ka dhaancha, use jaanne se pehle:

```
read a -> find every d that gives one remainder -> take the largest -> print it (or -1 if all equal)
```

### Input ke baare me sawaal

- Kitne tokens? **1 se 10^5 tak.**
- Token kitna bada? **1 se 10^18 tak.** Ye 32-bit `int` (lagbhag `2.1 · 10^9`) me fit nahi hota, to C++ me `long long` aur Java me `long` chahiye. JavaScript me `Number` sirf `2^53` tak exact hai, lagbhag `9 · 10^15`, to `BigInt` chahiye.
- Kya tokens repeat ho sakte hain? **Haan.** 2 logon ke paas same number ho sakta hai.

### Output ke baare me sawaal

- Kya jawab hamesha hai? **Haan:** ek positive `d`, ya `-1` jab saare tokens barabar hon.
- Jawab kitna bada ho sakta hai? **`10^18 - 1` tak,** tokens `1` aur `10^18` ke liye. Use poora print karna hai, scientific form me nahi.
- Kya jawab unique hai? **Haan.** Numbers ke set ka sabse bada 1 hi number hai.

Ab task samajh aa gaya. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `10 22 34 4 46` → `6`.

**Kyun ye example?** Ye itna chhota hai ki dimaag me bhaag ho jaaye, tokens sorted nahi hain, aur 1 token (`4`) pehle wale se chhota hai, to pehle token se 1 difference negative hai. Ye ye bhi dikhata hai ki jawab tokens ka gcd nahi hai: `gcd(10, 22, 34, 4, 46) = 2`, par jawab 6 hai.

**Example 2:** `7 7 7` → `-1`.

**Kyun ye example?** Har `d` chalta hai. Jo program ye case bhool jaata hai wo 0 print karta hai, ya "sabse bada" `d` dhoondhte hue hamesha ke liye loop me phans jaata hai.

**Example 3:** `3 900000000000000003 600000000000000003 3` → `300000000000000000`.

**Kyun ye example?** Values `10^18` ke kareeb hain, jawab `3 · 10^17` hai, aur 1 difference 0 hai kyunki pehla aur aakhri token barabar hain. 32-bit program yahan toot jaata hai, aur JavaScript ka `Number` aakhri digits kho deta hai.

Example 1 par index 0 se shuru karte hain aur kuch `d` ke remainders dekhte hain:

- `d = 2`: remainders `0 0 0 0 0`. Sab same. Achha.
- `d = 3`: remainders `1 1 1 1 1`. Achha.
- `d = 4`: remainders `2 2 2 0 2`. Token 4 ise tod deta hai.
- `d = 6`: remainders `4 4 4 4 4`. Achha.
- `d = 12`: remainders `10 10 10 4 10`. Token 4 phir tod deta hai.

Ab tak achhi values 1, 2, 3 aur 6 hain. Ye theek 6 ke divisors hain. Ye sanyog nahi hai, aur iska kaaran dhoondhna hi poori samasya hai.

Observations:

- **2 numbers ka mod `d` remainder theek tab same hai jab `d` unke difference ko divide kare.** Agar `x = q1 · d + r` aur `y = q2 · d + r`, to `y - x = (q2 - q1) · d`, `d` ka ek multiple. Aur ulta bhi: agar `d`, `y - x` ko divide karta hai, to `y = x + k · d`, aur `d` ka multiple jodne se remainder nahi badalta.
- **"Saare tokens sehmat hain" aur "har token pehle wale se sehmat hai" ek hi baat hai.** Agar har token ka remainder `a[1]` wala hai, to sabka remainder same hai.
- **To `d` theek tab achha hai jab `d` har `a[i] - a[1]` ko divide kare.** Example 1 me differences `12, 24, -6, 36` hain.
- **Numbers ki list ko divide karne wala sabse bada number unka gcd hai.** `gcd(12, 24, 6, 36) = 6`.

### Brute force

Seedha tareeka `d` ke candidates aazmaata hai aur check karta hai. Koi bhi achha `d` zyada se zyada `max - min` hai, to wahan se shuru karke neeche aa sakte hain:

```
span = max(a) - min(a)
if span == 0: print -1
for d = span down to 1:
    r = a[1] mod d
    if every a[i] mod d == r: print d, stop
```

Ye saaf taur par sahi hai: ye definition ko seedha check karta hai, aur upar se pehla mila `d` sabse bada hai. Thoda smart version pehla observation use karta hai: har achha `d`, `span` ko divide karta hai, to wo sirf `span / 1, span / 2, span / 3, ...` aazmaata hai jab wo poore numbers hon. Hamara `brute.py` yahi karta hai, aur jab bhi jawab phailaav ke kareeb ho, wo tez hai.

Ye kitna slow hai? Tokens `10^18` tak jaate hain, to `span` lagbhag `10^18` ho sakta hai. Jab jawab chhota ho, maan lo 1, to loop lagbhag `10^18` candidates aazmaata hai, har ek me `n` remainders. `10^9` simple steps per second par bhi ye 30 saal se zyada hai. Chhote tests ke liye ye achha checker hai, isse zyada kuch nahi.

> **Note:** **Values** par brute force (yahan, `max - min` tak har `d`) **items** par brute force se alag cheez hai. `10^18` tak ki values ke saath, value range par chalne wala koi bhi loop bekaar hai, chahe `n` kitna bhi chhota ho.

### Optimal

Observations pehle hi jawab de dete hain: **jawab `gcd(|a[2] - a[1]|, |a[3] - a[1]|, ..., |a[n] - a[1]|)` hai**, aur agar wo gcd 0 hai to `-1`.

gcd sahi kyun nikalta hai, aur 0 sahi signal kyun hai? Ise 3 chhote kadmon me lete hain.

1. **Har achha `d` har difference ko divide karta hai,** to wo unke gcd `g` ko bhi divide karta hai. Matlab koi achha `d`, `g` se bada nahi hai.
2. **`g` khud achha hai,** kyunki gcd ki definition se `g` har difference ko divide karta hai. To `g` sabse bada achha `d` hai.
3. **Agar saare tokens barabar hain, to har difference 0 hai,** aur zeros ka gcd 0 hai. Kyunki `d ≥ 1` hona chahiye, asli jawab kabhi 0 nahi hota, to `g = 0` ka matlab theek "sab barabar" hai, aur hum `-1` print karte hain.

gcd ko hum 1 pass me fold karte hain. `g = 0` se shuru karo, kyunki `gcd(0, x) = x`: 0 gcd ki "khaali" value hai, jaise 0 jod ki khaali value hai. Phir har `i ≥ 2` ke liye `g = gcd(g, |a[i] - a[1]|)`. 0 ka difference, jaise Example 3 ka aakhri token, `g` ko nahi badalta, kyunki `gcd(g, 0) = g`.

Example 1 par chalte hain. Pehla token 10 hai.

- `i = 2`: `|22 - 10| = 12`, `g = gcd(0, 12) = 12`.
- `i = 3`: `|34 - 10| = 24`, `g = gcd(12, 24) = 12`.
- `i = 4`: `|4 - 10| = 6`, `g = gcd(12, 6) = 6`.
- `i = 5`: `|46 - 10| = 36`, `g = gcd(6, 36) = 6`.

Hum 6 print karte hain. Haath se mili achhi values 1, 2, 3 aur 6 iske divisors hain, jaisa kadam 1 ne vaada kiya tha.

Example 3: 3 se differences `9 · 10^17`, `6 · 10^17` aur 0 hain. `gcd(9 · 10^17, 6 · 10^17) = 3 · 10^17`, aur 0 kuch nahi badalta. Hum `300000000000000000` print karte hain.

Itne bade numbers par Euclid kitna tez hai? `gcd(x, y) = gcd(y, x mod y)` jodi ko jaldi chhota karta hai: har 2 kadam me bada number kam se kam aadha ho jaata hai. To `10^18` tak ke 2 numbers ka gcd zyada se zyada lagbhag 90 kadam leta hai, aur poora pass lagbhag `10^5 · 90 ≈ 10^7` kadam. Practice me running `g` jaldi girta hai, aur baad ke zyaadatar gcd sirf kuch kadam lete hain.

Ab lalchaane wale galat mod.

Pehla hai differences ke gcd ki jagah **tokens ka gcd** lena. Ye natural lagta hai, kyunki ye gcd chapter hai aur samasya bhaag dene ki baat karti hai. `6 12 18` par ye sahi jawab 6 bhi deta hai. **Par ye galat jawab deta hai!** Example 1 par ye `gcd(10, 22, 34, 4, 46) = 2` print karta hai, jabki 6 chalta hai. Tokens ka gcd wo sabse bada `d` hai jo sabko remainder **0** deta hai; hume wo sabse bada `d` chahiye jo **same** remainder de, aur remainder kuch bhi ho sakta hai. Seekh: "same remainder" differences ki baat hai, "remainder 0" values ki.

Doosra galat mod `-1` wala case bhoolna hai. Jo program `g` seedha print karta hai, wo Example 2 par 0 print karta hai. 0 to legal `d` bhi nahi hai. Jab gcd ka fold apni shuruaati value 0 par khatam ho sakta hai, to print karne se pehle tay karo ki uska matlab kya hai.

Teesra sign hai. C++ aur Java me `x % y` ka sign `x` wala hota hai, to `-6 % 12` hai `-6`, 6 nahi. Signed difference `a[i] - a[1]` ke saath haath se likha Euclid **negative** `g` par khatam ho sakta hai, jaise `-6`. Pehle har difference ki absolute value lo. C++17 ka `std::gcd` apne aap non-negative result deta hai, par `abs` ki aadat ki koi keemat nahi, aur wo har haath se likhe version ko bachaati hai.

> **Note:** `10^18` tak ki values ke saath, 2 tokens ka difference size me `10^18` se kam hai, aur `2^63 - 1` lagbhag `9.2 · 10^18` hai. To yahan `a[i] - a[1]` signed 64-bit integer me kabhi overflow nahi hota. Agar values `2^63 - 1` tak ja saktin, to subtraction khud overflow ho sakta tha, aur tum unsigned type me bade me se chhota ghataate.

**C++: 64-bit differences, `<numeric>` se `std::gcd`.**

```cpp
long long g = 0;
for (int i = 1; i < n; i++) {
    long long diff = a[i] >= a[0] ? a[i] - a[0] : a[0] - a[i];
    g = std::gcd(g, diff);
}
cout << (g > 0 ? g : -1) << "\n";
```

Yahan array 0-based hai, to `a[0]` pehla token hai. Hum `std::gcd` ko uske namespace ke saath likhte hain, aur apne kisi function ka naam `gcd` kabhi nahi rakhte, taaki wo library se na takraaye.

**Java: wahi `long` aur 4 line ke Euclid ke saath.**

```java
static long euclid(long x, long y) {
    while (y != 0) { long t = x % y; x = y; y = t; }
    return x;
}

long g = 0;
for (int i = 1; i < n; i++) g = euclid(g, Math.abs(a[i] - a[0]));
System.out.println(g > 0 ? g : -1);
```

Java ki standard library me `long` ke liye gcd nahi hai (sirf `BigInteger.gcd`), to Euclid hum khud likhte hain. Dono inputs non-negative hain, to result bhi.

## Code likho

Agar 3 observations saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya tokens 64-bit integers ki tarah padhe gaye (JavaScript me `BigInt`)?
- Kya har difference **same** pehle token se liya gaya, aur non-negative banaya gaya?
- Kya `g` 0 se shuru hota hai, taaki pehla difference jaisa hai waisa `g` ban jaaye?
- Kya 0 ka difference bekhatra hai? (`gcd(g, 0) = g`, haan.)
- Kya `g = 0` par `-1` print hota hai, aur sirf tabhi?
- `n = 1` par, kya loop bas chalta hi nahi, `g = 0` chhodta hai aur `-1` print karta hai?

[[code-tabs]]

Saare 5 programs pehle token se absolute differences ka gcd 1 pass me fold karte hain. C++ `std::gcd` use karta hai; Java aur C Euclid ko ek chhote loop me likhte hain; Python ke paas big integers ke saath `math.gcd` built in hai. JavaScript har token ko `BigInt(...)` se padhta hai, kyunki `10^18`, `2^53` se upar hai aur `Number` use round kar dega. Java input ko `In` reader se padhta hai, to 10^5 numbers jaldi aa jaate hain.

## Jaancho aur seekho

Example 1 par code chalaate hain aur gcd ko jawab tak sikudte dekhte hain.

[[visual:common-step-dry-run]]

10 se differences 12, 24, 6 aur 36 hain. Running gcd 12, 12, 6, 6 chalta hai. Jab wo 6 ho jaata hai, to baad wala difference 36 uska multiple hai aur kuch nahi badalta.

**Time complexity:** O(n · log(max)). `n - 1` gcds hain, `10^18` tak ke numbers ke liye har ek zyada se zyada lagbhag 90 kadam. `n = 10^5` ke liye ye zyada se zyada lagbhag `10^7` kadam hai, 1 second ke kaafi andar.

**Space complexity:** tokens store karne ke liye O(n). Aage sirf `a[1]` chahiye, to jo version baaki ko ek-ek karke padhta hai use O(1) chahiye.

Dilchasp observations:

- **Same remainder matlab difference multiple hai.** `x mod d = y mod d` theek tab jab `d`, `y - x` ko divide kare.
- **1 fixed token se compare karna kaafi hai.** Sehmati "transitive" hai: agar har token `a[1]` se sehmat hai, to sab aapas me sehmat hain.
- **List ka gcd 0 se fold hota hai.** `gcd(0, x) = x`, jaise jod 0 se aur gunaa 1 se shuru hota hai.
- **0 ka gcd ek sandesh hai,** jawab nahi: yahan iska matlab "sab barabar" hai.
- **Values ka gcd alag sawaal ka jawab deta hai:** remainder 0, same remainder nahi.

Humne kaise test kiya:

- Brute force ne, `k = 1, 2, ...` ke liye `span / k` aazma kar, har chhota test aur samples check kiye.
- Jin tests me pehla token sabse bada hai, unme har difference negative hai, aur wo signed Euclid pakadte hain.
- Barabar tokens wale tests, `n = 1` samet, 0 print karne wala program pakadte hain.
- Jin tests me values ka gcd jawab se alag hai, jaise Example 1 aur `4 10 16 22`, wo tokens ka gcd pakadte hain.
- `10^18` ke kareeb values aur `2^31` se kaafi upar differences wale tests 32-bit differences pakadte hain.
- `n = 10^5` wale tests speed check karte hain.

Aam galtiyan:

- Differences ki jagah tokens ka gcd lena.
- Saare tokens barabar hon to `-1` ki jagah 0 print karna.
- Difference ko 32-bit `int` me rakhna.
- Haath se likhe Euclid ko negative difference dena.
- `10^18` ko JavaScript `Number` me padhna.
- Padosiyon ka `a[i] - a[i - 1]` compare karna par absolute value bhoolna. (Padosiyon wala version theek hai, wo same gcd deta hai; sirf sign jaal hai.)

Is chapter ke related problems: `gcd-after-removal` (1 item ke bina list ka gcd, prefix aur suffix gcds ke saath), `lcm-of-list-or-big` (overflow check ke saath list ka lcm), aur `max-gcd-pair` (kinhi bhi 2 items ka sabse bada gcd, count array ke saath).

Interview follow-ups:

- **Agar remainder ek diya hua `r` bhi hona chahiye to?** Tab har `a[i] - r`, `d` ka multiple hona chahiye, aur jawab saare `a[i] - r` ka gcd hai (upar se `d > r` zaroori hai).
- **Agar `d` bada karne ke liye 1 token phenka ja sakta ho to?** Ek fixed token se differences ke, ya sort karke padosi differences ke, prefix aur suffix gcds use karo, jaise `gcd-after-removal` me.
- **Agar tokens ek-ek karke aayein aur har ek ke baad jawab dena ho to?** `a[1]` aur running `g` rakho; har naya token 1 gcd ka kharcha hai.
- **Agar query range `a[l..r]` par jawab maange to?** `l..r - 1` par padosi differences ka gcd ek range gcd hai, jiska jawab sparse table O(n log n) kaam ke baad O(1) me deta hai.
- **Agar values `2^63 - 1` tak pahunchein to?** Difference signed 64-bit type ko overflow kar sakta hai; use unsigned me, ya `__int128` me, ya Python me compute karo.

**Revision card:** mod `d` me same remainder ⇔ `d` difference ko divide karta hai; jawab = `g = 0` se `|a[i] - a[1]|` ka `gcd`; `g = 0` → `-1`; 64-bit, `abs`, JavaScript me `BigInt`.

**Jab samasya "same remainder" kahe, pehle ghataao: differences use gcd me badal dete hain, aur gcd ki khaali value 0 batati hai ki kab har `d` chalta hai.**
