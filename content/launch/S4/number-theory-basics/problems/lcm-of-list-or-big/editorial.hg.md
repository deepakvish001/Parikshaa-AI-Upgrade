## Samasya

**`n` blink periods `a[1..n]` diye hain, har ek 10^9 tak. Unka least common multiple print karo, yaani 0 ke baad wo pehla pal jab lights ki har ladi saath jhapakti hai. Agar wo number 10^18 se upar hai, to uski jagah `BIG` print karo.**

```
Input:
6
4 6 10 15 7 9

Output:
1260
```

Ladi 1 4, 8, 12, ... second par jhapakti hai, ladi 2 6, 12, 18, ... par, aur aise hi aage. Pehla time jo ek saath 4, 6, 10, 15, 7 aur 9 ka multiple hai wo 1260 = 2^2 · 3^2 · 5 · 7 hai. Ye 10^18 se upar nahi, to hum ise print karte hain.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki kaunsa number chahiye, aur limit 10^18 kyun di gayi hai.

Saari ladiyan time 0 par jhapakti hain. Ladi `i` `a[i]` ke har multiple par phir jhapakti hai. Ek pal `t > 0` jab **saari** ladiyan jhapakti hain, aisa number hai jise har `a[i]` divide karta hai: ek **common multiple**. Aisa pehla pal **least common multiple** hai, `lcm(a[1], ..., a[n])`.

Zaroori details:

- **lcm bahut bada ho sakta hai.** 10^9 ke paas ke 10 alag primes hi lagbhag 10^90 ka product dete hain. Koi built-in integer type use nahi rakh sakta, isliye statement use cap karta hai: **10^18 se upar hum shabd `BIG` print karte hain**.
- **Theek 10^18 BIG nahi hai.** Niyam hai "10^18 se upar". (Hum dekhenge ki yahan lcm kabhi theek 10^18 nahi ho sakta, par code ko phir bhi `>` sahi tareeke se use karna chahiye.)
- **Output ek number ya ek shabd hai.** lcm ko seedhe integer ki tarah print karo, ya 3 letters `BIG`.
- **Repeat aur 1 allowed hain.** 1 ka period har second jhapakta hai, aur kuch nahi badalta. Same period wali 2 ladiyan bhi kuch nahi badalti.

Hal ka dhaancha, hal jaanne se pehle:

```
read a[1..n] -> cur = 1 -> for each a[i]: cur = lcm(cur, a[i]), stop if it passes 10^18 -> print cur or BIG
```

> **Note:** Jab statement kehta hai "X print karo, ya X bahut bada ho to ek shabd", to limit types ke baare me ishaara hai. Yahan 10^18 sabse bade `long long` se thoda neeche hai, jo lagbhag 9.22 · 10^18 hai. To har number jo hum print karte hain 64 bits me fit hota hai, par aise 2 numbers ka product nahi. Poori problem isi baare me hai ki wo product kabhi na bane.

### Input ke baare me sawaal

- Kitne periods? **1 se 10^5 tak.**
- Ek period kitna bada? **1 se 10^9 tak.** Wo `int` me fit hota hai, par lcm nahi.
- Kya period 1 ho sakta hai? **Haan.** `lcm(x, 1) = x`.
- Kya periods repeat ho sakte hain? **Haan.** `lcm(x, x) = x`.
- Kya periods sorted hain? **Nahi.** Order lcm nahi badalta, par ye badalta hai ki BIG hume kab dikhta hai.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan,** 10^18 tak ka number ya `BIG`.
- Sabse bada number jo hum print karte hain kitna? **10^18 tak,** to running lcm 64-bit hona chahiye.
- Kya kai output sahi ho sakte hain? **Nahi.** lcm ek tay number hai.

Chhote sawaal, par har ek zaroori hai: 64-bit type, rukne ka niyam aur 10^18 ke saath exact comparison.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `4 6 10 15 7 9` → `1260`.

**Kyun ye example?** Periods aapas me factors share karte hain (4 aur 6 me 2 common hai, 10 aur 15 me 5), to lcm product 226800 se bahut chhota hai. Ye dikhata hai ki gcd asli kaam kar raha hai.

**Example 2:** `1000000000 999999999 7` → `BIG`.

**Kyun ye example?** 10^9 aur 10^9 - 1 me koi factor common nahi, to unka lcm unka product hai, 999999999000000000, abhi bhi 10^18 se neeche. Phir 7 dono me se kisi ko divide nahi karta, to lcm 7 guna bada ho jaata hai, lagbhag 7 · 10^18. Ye limit se upar hai, par phir bhi `long long` me fit hota hai. Kai lists bilkul aakhri number par 10^18 paar karti hain.

**Example 3:** `333667 81081 36963037 81081` → `999999999999999999`.

**Kyun ye example?** Pehle 3 periods coprime hain aur unka product theek 10^18 - 1 hai, limit se neeche ka sabse bada number. 4th period 81081 dohraata hai, to lcm wahi rehta hai. Jo program gcd se divide karne se pehle `999999999999999999 · 81081` multiply karta hai, wo us pal 2^63 paar kar jaata hai, jabki jawab fit hota hai.

Chalo Example 1 par index 0 se shuru karte hain aur ek running lcm `cur` rakhte hain, 1 se shuru:

- `a[0] = 4`: `gcd(1, 4) = 1`, to `cur = 1 · 4 = 4`.
- `a[1] = 6`: `gcd(4, 6) = 2`. 4 pehle se 6 ka ek factor 2 dhakta hai, to sirf `6 / 2 = 3` naya hai: `cur = 4 · 3 = 12`.
- `a[2] = 10`: `gcd(12, 10) = 2`, naya hissa `10 / 2 = 5`: `cur = 60`.
- `a[3] = 15`: `gcd(60, 15) = 15`, naya hissa `15 / 15 = 1`: `cur` 60 hi rehta hai.
- `a[4] = 7`: `gcd(60, 7) = 1`, naya hissa 7: `cur = 420`.
- `a[5] = 9`: `gcd(420, 9) = 3`, naya hissa `9 / 3 = 3`: `cur = 1260`.

Hum 1260 print karte hain, factor wale view `2^2 · 3^2 · 5 · 7` jaisa hi.

Observations:

- **List ka lcm 1 number karke banaya ja sakta hai:** `lcm(a, b, c) = lcm(lcm(a, b), c)`. Saare 3 ka common multiple `lcm(a, b)` aur `c` ka common multiple hai, aur ulta bhi.
- **`lcm(x, y) = x / gcd(x, y) · y`.** Prime factors me, gcd har prime ki chhoti power leta hai aur lcm badi wali, to `gcd · lcm = x · y`.
- **lcm kabhi chhota nahi hota.** `lcm(cur, x)` `cur` ka multiple hai, to wo kam se kam `cur` hai. Jaise hi wo 10^18 paar kare, jawab `BIG` hai, aage kuch bhi aaye.
- **Naya factor `step = x / gcd(cur, x)` hai.** Wo zyada se zyada `x ≤ 10^9` hai, aur `cur` ban jaata hai `cur · step`.

### Brute force

Sabse seedha idea kahani ko follow karta hai: sabse dheemi ladi ke jhapakne ke time `m, 2m, 3m, ...` par chalo, `m = max(a)` ke saath, aur pehle aise time par ruko jise har period divide kare.

```
m = max(a)
for t = m, 2m, 3m, ...:
    if t > 10^18: print BIG, stop
    if every a[i] divides t: print t, stop
```

Ye saaf taur par sahi hai: lcm `m` ka multiple hai, aur hum `m` ka har multiple kram se aazmaate hain. Par kaam gino. Example 2 me lcm 10^18 paar karta hai, to loop tab tak chalta hai jab tak `t` 10^18 paar na kare: `t` ki lagbhag `10^18 / 10^9 = 10^9` values. Har ek 10^5 periods tak check karti hai. Ye **10^14 operations** tak hai. Example 3 bhi, jiska jawab fit hota hai, apne sabse bade period 36963037 ke multiples 10^18 - 1 tak chalta hai: `t` ki lagbhag 2.7 · 10^10 values. Koi umeed nahi.

Doosra brute force big integers use karta hai: Python me `lcm(cur, x)` se (ya Java me `BigInteger` se) exact lcm nikaalo aur aakhir me compare karo. Ye sahi hai, aur yahi hamara `brute.py` hai. Par 10^5 numbers ke exact lcm me laakhon digits ho sakte hain, to har kadam us length ke hisaab se time leta hai. Kai coprime periods ke saath ye lagbhag 10^10 digit operations tak badhta hai. Ye asli sabak bhi chhupa deta hai: C++ aur Java me tumhe har kadam par tay karna padta hai ki agla number abhi bhi fit hota hai ya nahi.

> **Note:** Python ke big integers par tika brute force chhote tests ke liye accha checker hai, par C++ ya Java ka hal nahi. Jab statement jawab ko 10^18 par cap karta hai, to wo keh raha hai ki jaldi ruko aur har multiplication ko karne se pehle check karo.

### Optimal

`cur` rakho, ab tak padhe periods ka lcm, aur use zyada se zyada 10^18 rakho. Har naye period `x` ke liye:

1. `g = gcd(cur, x)`. Isme Euclid ke algorithm ke O(log x) kadam lagte hain.
2. `step = x / g`. Ye exact hai, kyunki `g` `x` ko divide karta hai, aur `step ≤ 10^9`.
3. Naya lcm `cur · step` hai. **Multiply karne se pehle check karo ki wo 10^18 paar nahi karta.**
4. Agar paar karega, to jawab `BIG` hai. Ruko.
5. Warna `cur = cur · step`.

Kadam 3 ka check khud `cur · step` compute nahi kar sakta, kyunki `cur` 10^18 ke paas aur `step` 10^9 ke paas ho sakta hai, aur product 10^27 ke paas hota. To hum ise integer division se palat dete hain:

```
cur · step > LIMIT   exactly when   cur > LIMIT / step   (integer division, all values positive)
```

Ye exact kyun hai? Maan lo `q = LIMIT / step`, neeche round kiya hua, to `q · step ≤ LIMIT < (q + 1) · step`. Agar `cur ≤ q`, to `cur · step ≤ q · step ≤ LIMIT`. Agar `cur ≥ q + 1`, to `cur · step ≥ (q + 1) · step > LIMIT`. To `cur > q` wahi test hai jo `cur · step > LIMIT`, aur isme sirf 10^18 tak ke numbers aate hain.

Chalo is check ke saath Example 3 chalaate hain. `LIMIT = 10^18`.

- `x = 333667`: `g = 1`, `step = 333667`. `LIMIT / 333667` lagbhag 3 · 10^12 hai, aur `cur = 1` chhota hai, to `cur = 333667`.
- `x = 81081`: `g = 1`, `step = 81081`. `cur = 333667 ≤ LIMIT / 81081`, to `cur = 27054054027`.
- `x = 36963037`: `g = 1`, `step = 36963037`. `LIMIT / 36963037 = 27054054027` theek, neeche round karke, aur `cur` iske barabar hai, bada nahi. To fit hota hai: `cur = 999999999999999999`.
- `x = 81081`: `g = gcd(999999999999999999, 81081) = 81081`, `step = 1`. `cur ≤ LIMIT / 1`, to `cur` wahi rehta hai.

Hum `999999999999999999` print karte hain. Teesre number par check sabse kareebi mamla hai jo limits allow karti hain: `cur` theek `LIMIT / step` par baitha hai, aur strict `>` use jaane deta hai, jaisa hona chahiye.

**Ye sahi kyun hai?** Observation `lcm(a, b, c) = lcm(lcm(a, b), c)` se, `i` periods padhne ke baad `cur` unka exact lcm hai, jab tak hum ruke nahi. Har kadam `lcm(cur, x) = cur · step` exact nikaalta hai. Check hume theek tab rokta hai jab ye value 10^18 se upar ho, aur kyunki lcm kabhi chhota nahi hota, aakhri lcm bhi 10^18 se upar hai. To hum `BIG` theek tab print karte hain jab asli lcm 10^18 se upar ho, aur warna asli lcm.

Ab lalchaane wale galat mod.

Pehla school ka formula `lcm = cur * x / g` hai, pehle multiply. Ye `cur / g * x` jaisa dikhta hai, aur Example 1 par 1260 deta hai. **Par ye galat jawab deta hai!** Example 3 par, aakhri kadam me `cur · x = 999999999999999999 · 81081`, lagbhag 8.1 · 10^22, 2^63 se bahut aage. Java me `long` chupchaap wrap ho jaata hai, aur C++ me signed overflow undefined behaviour hai. Phir program ek kachre number ko `g` se divide karta hai. Sabak: **multiply se pehle divide karo**. `x / g` exact aur chhota hai, to `cur * (x / g)` hi akela product hai jo chahiye, aur hum use banane se pehle check karte hain.

Doosra galat mod galat product check karna hai: `if (cur * x > LIMIT) BIG`, `g` se divide karne se pehle. Python me wo product kabhi overflow nahi hota, to check safe lagta hai. Par Example 3 par, aakhri kadam me `cur · x` lagbhag 8.1 · 10^22 hai jabki lcm 10^18 - 1 par rehta hai. Check bahut jaldi `BIG` print kar deta hai. Compare karne wali cheez naya lcm `cur · step` hai, `cur · x` nahi.

Teesra poori list ke liye formula `lcm = product / gcd` hai. Ye sirf 2 numbers ke liye sach hai. `4, 6, 10` ke liye product 240 hai aur saare 3 ka gcd 2, to ye 120 deta hai, par lcm 60 hai. Factor wala view batata hai kyun: lcm har prime ki **sabse badi** power leta hai, jo product ko ek akele gcd se divide karna nahi hai.

Check karne ka ek aur exact tareeka bhi hai. C++ me tum `(__int128)cur * step` nikaal kar `LIMIT` se compare kar sakte ho; Java me `Math.multiplyHigh(cur, step) != 0` (ya `Math.multiplyExact` ko catch karna) batata hai ki product 64 bits se bahar gaya. Division wala check har language me chalta hai, C me bhi, to hum wahi use karte hain.

**C++: division check ke saath running lcm.**

```cpp
const long long LIMIT = 1000000000000000000LL;
long long cur = 1;
bool big = false;
for (int i = 0; i < n; i++) {
    long long g = std::gcd(cur, a[i]);
    long long step = a[i] / g;
    if (cur > LIMIT / step) { big = true; break; }
    cur = cur * step;
}
if (big) cout << "BIG\n"; else cout << cur << "\n";
```

`std::gcd` C++17 se `<numeric>` me hai. Hum apna function `gcd` naam se nahi likhte, kyunki `using namespace std;` ke saath wo `std::gcd` se takra sakta hai.

**Java: wahi `long` aur ek chhote Euclid ke saath.**

```java
final long LIMIT = 1000000000000000000L;
long cur = 1;
boolean big = false;
for (int i = 0; i < n; i++) {
    long g = gcdOf(cur, a[i]);
    long step = a[i] / g;
    if (cur > LIMIT / step) { big = true; break; }
    cur = cur * step;
}
System.out.println(big ? "BIG" : String.valueOf(cur));
```

Yahan `gcdOf` ye loop hai: `while (b != 0) { long t = a % b; a = b; b = t; } return a;`. `1000000000000000000L` me `L` dhyaan do: uske bina Java ise `int` literal padhta hai aur compile karne se mana kar deta hai.

## Code likho

Agar check saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya `cur` 64-bit type hai, 1 se shuru, 0 se nahi?
- Kya `step = x / gcd(cur, x)` kisi bhi multiplication se pehle nikalta hai?
- Kya test `cur > LIMIT / step` hai, strict `>` ke saath?
- `BIG` ke baad kya hum multiply karna band karte hain (aur C me baaki input padhte rehte hain)?
- Kya output shabd `BIG` theek capitals me print karta hai?

[[code-tabs]]

Saare 5 programs running lcm ko zyada se zyada 10^18 rakhte hain aur har multiplication se pehle division check use karte hain. C++ `std::gcd` use karta hai; Java aur C doosre naam se 4 line ka Euclid likhte hain. JavaScript ke numbers sirf 2^53 tak exact hain, lagbhag 9 · 10^15, jo 10^18 se kam hai, to JavaScript program ye sab `BigInt` se karta hai. Java input `In` reader se padhta hai, kyunki 10^5 numbers `Scanner` se dheeme padhte.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain kaise running lcm har period ke sirf naye hisse se badhta hai.

[[visual:lcm-dry-run]]

Steps 4, 3, 5, 1, 7 aur 3 hain, to running lcm 4, 12, 60, 60, 420, 1260 chalta hai. Period 15 par step 1 gcd ka kaam hai: 60 me pehle se 3 aur 5 hain.

**Time complexity:** O(n · log(max a)). Har period ka 1 gcd lagta hai, aur Euclid ka algorithm O(log) kadam leta hai, 10^18 tak ke numbers ke liye lagbhag 90 tak. `n = 10^5` ke liye ye kuch million operations hain, jabki multiples par chalne me 10^14 tak.

**Space complexity:** periods rakhne ke liye O(n), ya O(1) agar unhe padhte padhte process karein.

Dilchasp observations:

- **lcm baayein se daayein banta hai:** `lcm(a, b, c) = lcm(lcm(a, b), c)`, bilkul gcd ki tarah.
- **Period ka naya hissa `x / gcd(cur, x)` hai.** Jab `cur` me unke factors aa jaate hain, zyadatar periods kam ya kuch nahi jodte.
- **Jawab par cap kaam par cap hai:** lcm kabhi chhota nahi hota, to 10^18 paar hote hi hum ruk sakte hain.
- **`a · b > L` wahi hai jo `a > L / b`** positive integers ke liye, integer division ke saath. Product ko bina banaye test karne ka yahi standard tareeka hai.
- **Yahan 10^18 lcm nahi ho sakta:** use factor 5^18 chahiye, aur 10^9 tak ke kisi period me 5^12 se zyada nahi hota. Hamare tests me limit se neeche ka sabse bada lcm 10^18 - 1 hai.

Humne kaise test kiya:

- Har chhota test Python ke big-integer brute force se check hua.
- 10^18 tak ke ek target number ke divisors se bani lists, 10^5 periods tak, running lcm ko 10^18 ke paas rakhti hain jabki kai periods usse bade factors share karte hain. Wahan `cur · x` 2^63 paar karta hai par jawab fit hota hai, jo multiply-first aur `cur · x` wale check ko pakadta hai.
- Jo lists bilkul aakhri period par 10^18 paar karti hain, aur coprime primes ki lists, `BIG` niyam check karti hain.
- 3 coprime periods ke roop me `10^18 - 1`, aur common factors wale 3 ya zyada periods ki list, `product / gcd` ko pakadti hai.
- Saare 1 wali lists, saare barabar periods, aur akela period chhote kone dhakte hain.

Aam galtiyan:

- `cur / g * x` ya `x / g * cur` ki jagah `cur * x / g`.
- `cur > LIMIT / (x / g)` ki jagah `cur * x > LIMIT` test karna.
- `LIMIT` ko `1e18` likhna, ek `double`, aur floating point me compare karna.
- `cur` ko 0 se shuru karna, jo har lcm ko 0 bana deta hai.
- `cur` ke liye `int`.
- 2 se zyada numbers ke liye `product / gcd` use karna.

Is chapter ke related problems: `gcd-after-removal` (1 number chhod kar baaki sabka gcd, prefix aur suffix gcd ke saath), `largest-common-step` (10^18 tak ke numbers ke differences ka gcd) aur `sieve-primes-factorize-big` (wo prime factors jinse ye lcm banta hai).

Interview follow-ups:

- **Agar lcm modulo 10^9 + 7 chahiye, bina cap ke?** Tab remainders lene ke baad gcd se divide nahi kar sakte. Har period ko factorize karo, har prime ki sabse badi power rakho, aur un powers ko prime ke modulo me multiply karo. Modular hissa agla chapter sikhata hai.
- **Agar kai queries hon "`a[l..r]` ka lcm, ya BIG"?** lcm associative hai, aur BIG sab kuch nigal leta hai, to capped lcms ki sparse table ya segment tree har range ka jawab O(log) gcd kadmon me deti hai.
- **`T` tak kitne pal hain jab saari ladiyan jhapakti hain?** `T / lcm`, neeche round karke, aur 0 jab lcm `BIG` ho aur `T ≤ 10^18`.
- **Agar ladiyan alag alag time par shuru hon?** Tab sabhi `i` ke liye `t ≡ s[i] (mod a[i])` chahiye, jo Chinese remainder theorem hai, aage ka topic.

**Revision card:** `cur = 1`; har `x` ke liye: `g = gcd(cur, x)`, `step = x / g`; agar `cur > 10^18 / step` to `BIG` print karke ruko; warna `cur = cur · step`. Multiply se pehle divide karo, multiply se pehle test karo. O(n log max a).

**Jo lcm 64 bits me fit hona chahiye wo 1 period karke banta hai, aur har multiplication hone se pehle ek division se check hota hai.**
