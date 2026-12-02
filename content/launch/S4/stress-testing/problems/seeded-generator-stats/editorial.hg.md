## Samasya

**Generator `x[i] = (A · x[i-1] + C) mod M` chalao, jahan `M = 2^31 - 1`, seed `x[0]` se shuru karke, `i = 1..n` ke liye, aur har `x[i]` ko `v[i] = lo + (x[i] mod (hi - lo + 1))` me badlo. `v[1..n]` ki sabse chhoti, sabse badi value aur sum print karo.**

```
Input:
9 5 24 31 -9 9

Output:
-7 7 -2
```

Seed 31 se: `x[1] = 5 · 31 + 24 = 179`, `x[2] = 5 · 179 + 24 = 919`, aur aage aise hi. Width `9 - (-9) + 1 = 19` hai, to `v[1] = -9 + 179 mod 19 = -9 + 8 = -1`. 9 values `-1, -2, -7, 6, -5, -3, 7, 0, 3` hain: sabse chhoti -7, sabse badi 7, sum -2.

## Samasya samjho

Ye har stress test ki teesri file hai: **generator**. Stress test hazaaron random inputs banata hai, aur jab unme se koi tumhara program tode, to tumhe **bilkul wahi input dobara** bana paana chahiye, use print karne, shrink karne aur debug karne ke liye. Seed isi ke liye hai. Seeded generator ek formula hai: same seed hamesha same numbers deta hai.

Yahan ka formula use me sabse purana hai, ek **linear congruential generator**. Task use exact implement karna hai, aur "exact" me 4 jaal chhupe hain jo chhote samples kabhi nahi dikhaate:

- **Pehli value kaunsa `x` hai?** `x[0]` seed hai, aur wo kabhi nahi dikhaya jaata. Pehli value `x[1]` se aati hai.
- **`A · x[i-1]` kitna bada hai?** Dono `2^31` se neeche hain, to product `2^62` se neeche hai. Wo signed 64-bit integer me fit hota hai (lagbhag `9.2 · 10^18` tak), par 32 bits me nahi.
- **Range kitni chaudi hai?** `hi - lo + 1` `2 · 10^9 + 1` ho sakta hai. Wo abhi bhi 32-bit `int` me fit hota hai (lagbhag `2.1 · 10^9` tak), par bas mushkil se, aur values `lo + ...` `-10^9 .. 10^9` me kahin bhi ho sakti hain.
- **Sum kitna bada hai?** Size me `10^6 · 10^9 = 10^15` tak. Isse 64 bits chahiye.

Solution ka aakaar:

```
x = seed -> repeat n times: x = (A·x + C) mod M (64-bit); v = lo + x mod width; update min, max, sum -> print
```

> **Note:** Output sirf 3 numbers hai, par kaam `n = 10^6` kadam hai. Ye jaan boojh kar hai: ek million values print karne se output bahut bada ho jaata. Kai asli tasks isi wajah se input ko generator ki tarah dete hain.

### Input ke baare me sawaal

- Kitni values? **1 se 10^6 tak.**
- `A`, `C` aur seed kya hain? **0 se `M - 1` tak ke integers.** `A = 0` ya `C = 0` allowed hain, aur wo ajeeb sequences dete hain (constant, ya 0 par atki hui); formula phir bhi chalta hai.
- `lo` aur `hi` kya hain? **-10^9 se 10^9 tak, `lo ≤ hi` ke saath.** `lo = hi` allowed hai: tab har value `lo` hai.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan,** kyunki `n ≥ 1`.
- Kya values store karte hain? **Zaroorat nahi.** Chalta hua min, max aur sum kaafi hai.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `9 5 24 31 -9 9` → `-7 7 -2`.

**Kyun ye example?** Har kadam itna chhota hai ki kaagaz par ho jaaye, aur values negatives wali range me faili hain, to saare 3 outputs kuch batate hain.

**Example 2:** `6 13 49 60 1 6` → `1 6 21`.

**Kyun ye example?** Ye ek dice hai: 1 se 6 tak values. 6 values `2, 3, 4, 5, 6, 1` hain. Seed dekho: `60 mod 6 = 0`, to seed ki apni value 1 hoti, aakhri value jaisi. Jo program seed se shuru kare wo `1, 2, 3, 4, 5, 6` dikhata hai, alag kram par **same** min, max aur sum. Sample ye bug nahi dekh sakta.

**Example 3:** `1 65536 0 65536 0 9` → `2 2 2`.

**Kyun ye example?** `A · x[0] = 65536 · 65536 = 2^32`. 64 bits me `2^32 mod (2^31 - 1) = 2`, to `v[1] = 2`. Unsigned 32-bit arithmetic me `2^32` 0 hai, to 32-bit program `0 0 0` print karta hai. Use todne ke liye 1 kadam kaafi hai, aur kisi sample me itna bada product nahi.

Example 1 ko seed se chalao:

- `x[0] = 31` (dikhaya nahi jaata).
- `x[1] = 5 · 31 + 24 = 179`. `179 = 9 · 19 + 8`, to `v[1] = -9 + 8 = -1`. min -1, max -1, sum -1.
- `x[2] = 5 · 179 + 24 = 919`. `919 mod 19 = 7`, `v[2] = -2`. min -2, sum -3.
- `x[3] = 4619`, `v[3] = -7`. min -7, sum -10.
- `x[4] = 23119`, `v[4] = 6`. max 6, sum -4.
- Baaki: `v = -5, -3, 7, 0, 3`. max 7, aur sum -2 par khatam.

Ye saare `x` `M` se bahut neeche rehte hain, to `mod M` ne abhi tak kuch nahi badla. Bade `A` ke saath ye har kadam par value badalta hai.

Observations:

- **Kaam `n` kadam ka ek seedha loop hai;** tez karne ko kuch nahi. Poori problem details me hai.
- **Kram maayne rakhta hai:** pehle `x` update karo, phir use value me badlo.
- **Har beech ke size ki planning chahiye:** product, width, sum.
- **Chalta hua min, max aur sum** `10^6` values ki list ki jagah le lete hain.

### Brute force

Seedha sahi tareeka definition ko likh deta hai aur arithmetic Python ke exact big integers par chhod deta hai:

```
x = seed, values = empty list
repeat n times:
    x = (A * x + C) mod M
    append lo + x mod (hi - lo + 1) to values
print min(values), max(values), sum(values)
```

Python me integer kabhi overflow nahi hota, to `A * x` kitna bhi bada ho exact hai, aur `sum` bhi exact hai. Ye saari `n` values rakhta hai, jisme memory lagti hai, par isme sizes galat karna namumkin hai. Ye hamara `brute.py` hai. C++ stress test me wahi brute product ke liye `__int128` use karta hai; Java me `BigInteger`.

### Lalchane wale tez versions, aur samples unhe kyun nahi pakadte

Saare 3 samples me `A` aur seed chhote hain, har product `A · x + C` `2^31` se neeche rehta hai, ranges chhoti hain aur sums bahut chhote. To ye 4 versions sab paas karte hain:

**Lalchana version 1: unsigned 32-bit.** "`x < 2^31`, to `unsigned` kaafi hai, aur unsigned overflow to defined bhi hai." Defined hai, par galat hai: unsigned product sirf apne neeche ke 32 bits rakhta hai. **Ye galat jawab deta hai** jaise hi `A · x + C ≥ 2^32`, jo random `A` aur `x` ke liye lagbhag har kadam hai.

**Lalchana version 2: Java `int`.** `int x; x = (A * x + C) % M;` Product 32 bits me wrap hota hai, aksar negative number me. Java ka `%` left side ka sign rakhta hai, to `x` negative ho jaata hai, aur `lo + x % width` **`lo` se neeche** gir jaata hai. Ye classic "negative mod" bug hai: ek value us range ke bahar jiska formula ne vaada kiya tha.

**Lalchana version 3: seed se shuru karna.** Loop `x` pehle use karta hai aur baad me update, to wo `x[0] .. x[n-1]` dikhata hai. Har sample par seed ki value aakhri value ke barabar hai (`x[0]` ka `v` `x[n]` ke `v` ke barabar), to min, max aur sum match karte hain. **Zyadatar inputs par nahi karte.**

**Lalchana version 4: `int` sum.** Har value `int` me fit hoti hai, to sum bhi "hona chahiye". `10^9` ki 3 values hi `3 · 10^9 > 2^31 - 1` bana deti hain.

> **Note:** In 4 me se 3 bugs numbers ke **size** ke baare me hain, logic ke nahi. Stress test unhe tabhi pakadta hai jab uska generator bade values use kare. "Chhote tests" ka matlab chhota `n` hona chahiye, chhote `A` aur `x` nahi.

### Stress test ise kaise pakadta hai

Yahan stress generator me ek twist hai: wo `n` ko bahut chhota rakhta hai (1 se 5 values) par `A`, `C` aur seed ko **poori range** `0 .. M - 1` se chunta hai. Chhota `n` fail hone wale test ko chhota rakhta hai; poori range ki values size ke bugs ko turant dikha deti hain. Ye raha version 1 ke liye C++ me loop:

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
const ll M = 2147483647LL;

// brute: 128-bit product, every value stored, then min / max / sum of the list
string brute(ll n, ll A, ll C, ll x, ll lo, ll hi) {
    vector<ll> v;
    for (ll i = 0; i < n; i++) {
        x = (ll)(((__int128)A * x + C) % M);
        v.push_back(lo + x % (hi - lo + 1));
    }
    return to_string(*min_element(v.begin(), v.end())) + " " +
           to_string(*max_element(v.begin(), v.end())) + " " + to_string(accumulate(v.begin(), v.end(), 0LL));
}

string fast(ll n, ll A, ll C, ll x0, ll lo, ll hi) {  // the idea we doubt: 32-bit unsigned
    unsigned a = A, c = C, x = x0;
    ll mn = hi, mx = lo, s = 0;
    for (ll i = 0; i < n; i++) {
        x = (a * x + c) % (unsigned)M;
        ll v = lo + x % (hi - lo + 1);
        mn = min(mn, v), mx = max(mx, v), s += v;
    }
    return to_string(mn) + " " + to_string(mx) + " " + to_string(s);
}

int main() {
    for (int seed = 1; seed <= 100000; seed++) {
        mt19937 rng(seed);
        ll n = 1 + rng() % 5;                         // few values...
        ll A = rng() % M, C = rng() % M, x = rng() % M;  // ...but the FULL range of A, C, x0
        ll lo = (ll)(rng() % 21) - 10, hi = lo + rng() % 10;
        if (brute(n, A, C, x, lo, hi) != fast(n, A, C, x, lo, hi)) {
            printf("seed %d: %lld %lld %lld %lld %lld %lld\nbrute %s\nfast  %s\n", seed, n, A, C, x, lo, hi,
                   brute(n, A, C, x, lo, hi).c_str(), fast(n, A, C, x, lo, hi).c_str());
            return 0;
        }
    }
    puts("no difference found");
}
```

Aur Java me version 2 ke liye, brute ke roop me `BigInteger`:

```java
import java.math.BigInteger;
import java.util.*;

public class Stress {
    static final long M = 2147483647L;

    static String brute(long n, long A, long C, long x, long lo, long hi) {  // BigInteger: no overflow
        BigInteger bx = BigInteger.valueOf(x);
        List<Long> v = new ArrayList<>();
        for (long i = 0; i < n; i++) {
            bx = bx.multiply(BigInteger.valueOf(A)).add(BigInteger.valueOf(C)).mod(BigInteger.valueOf(M));
            v.add(lo + bx.longValue() % (hi - lo + 1));
        }
        long s = 0;
        for (long t : v) s += t;
        return Collections.min(v) + " " + Collections.max(v) + " " + s;
    }

    static String fast(long n, long A, long C, long x0, long lo, long hi) {  // the idea we doubt: int state
        int a = (int) A, c = (int) C, x = (int) x0;
        long mn = hi, mx = lo, s = 0;
        for (long i = 0; i < n; i++) {
            x = (a * x + c) % (int) M;
            long v = lo + x % (hi - lo + 1);
            mn = Math.min(mn, v); mx = Math.max(mx, v); s += v;
        }
        return mn + " " + mx + " " + s;
    }

    public static void main(String[] args) {
        for (int seed = 1; seed <= 100000; seed++) {
            Random rng = new Random(seed);
            long n = 1 + rng.nextInt(5);
            long A = rng.nextInt((int) M), C = rng.nextInt((int) M), x = rng.nextInt((int) M);
            long lo = rng.nextInt(21) - 10, hi = lo + rng.nextInt(10);
            String want = brute(n, A, C, x, lo, hi), got = fast(n, A, C, x, lo, hi);
            if (!want.equals(got)) {
                System.out.println("seed " + seed + ": " + n + " " + A + " " + C + " " + x + " " + lo + " " + hi);
                System.out.println("brute " + want + "\nfast  " + got);
                return;
            }
        }
        System.out.println("no difference found");
    }
}
```

Dono bilkul pehle seed par ruk jaate hain. C++ loop `1 2135392492 946286477 1857819721 0 3` print karta hai: brute `2 2 2`, fast `1 1 1`. Java loop `1 215764588 880641847 874970313 10 14` print karta hai: brute `14 14 14`, fast `10 10 10`. Poori range ke random `A` aur `x` ke saath product lagbhag har kadam par 32 bits paar kar jaata hai.

In numbers par sochna mushkil hai, to inhe **shrink** karo: `n = 1` rakho, `C = 0` karo, aur `A` aur seed ko jitna ho sake chhota karo jab tak 2 programs alag rahein. Sabse chhote fail hone wale tests:

- **Unsigned 32-bit:** `1 65536 0 65536 0 9`. `A · x = 2^32`: brute `2 2 2`, fast `0 0 0`.
- **Java `int`:** `1 2 0 1073741824 0 9`. `A · x = 2^31` wrap hokar `-2^31` banta hai, phir `% M` -1 deta hai aur `v = -1`, `lo = 0` se neeche: brute `1 1 1`, fast `-1 0 -1`.
- **Seed se shuru karna:** `1 0 0 1 0 9`. `x[1] = 0`, to brute 0 dikhata hai; galat loop seed 1 dikhata hai: brute `0 0 0`, fast `1 1 1`. Normal chhoti range wala stress loop bhi ise dhoondh leta hai.
- **`int` sum:** `3 0 0 0 1000000000 1000000000`. `10^9` ki 3 values: brute sum 3000000000, fast -1294967296. Yahan generator ko `10^9` ke paas `lo` aur `hi` chahiye, to uske liye ek mode jodo.

Har shrink kiya hua test 1 line hai jise calculator se check kar sakte ho, aur har ek apne bug ka naam leta hai.

Contest me tum aksar 3 hisson ko 1 file ki jagah 3 alag programs ki tarah rakhte ho: ek generator jo seed padhta hai aur 1 test print karta hai, brute, aur tumhara tez solution. Ek chhota script phir seed 1, 2, 3 wagairah ke liye generator ko ek file me chalata hai, dono programs us file par chalata hai, aur ruk jaata hai jab 2 outputs alag hon (`compare-two-outputs` ke compare niyamon ke saath). Seed hi ise kaam karne deta hai: jab script seed 4127 par rukta hai, tum generator ko 4127 ke saath phir chalate ho aur wahi test paate ho, jitni baar chaho, jab tak apne code me prints jodte ho. Jo generator ghadi ya bina seed ka random device use kare wo tumhe failure ek baar dikhayega aur phir kabhi nahi. Isiliye is problem ka generator ek formula hai aur library call nahi: same formula C++, Java aur Python me same numbers deta hai, to 1 language me mila test doosri me dobara chalaya ja sakta hai.

### Optimal

Sahi program khud loop hai, har size ki planning ke saath:

```
x = seed (64-bit), width = hi - lo + 1 (64-bit)
mn = hi, mx = lo, s = 0 (64-bit)
repeat n times:
    x = (A * x + C) mod M        // A * x < 2^62: fits in a signed 64-bit integer
    v = lo + x mod width          // x >= 0, so x mod width >= 0 and v is in lo..hi
    mn = min(mn, v); mx = max(mx, v); s = s + v
print mn, mx, s
```

**Ye sahi kyun hai?** Har kadam theek definition nikaalta hai: `A · x` `(2^31 - 1)^2 < 2^62` se neeche hai, aur `A · x + C` `2^62 + 2^31` se neeche, `2^63` se abhi bhi bahut neeche, to kuch overflow nahi hota aur `%` sahi remainder deta hai. Kyunki `x ≥ 0` aur `width ≥ 1`, `x mod width` `0 .. width - 1` me hai, to `v` `lo .. hi` me hai. `mn` ko `hi` se aur `mx` ko `lo` se shuru karna safe hai kyunki har `v` us range me hai: pehli value ke baad `mn` aur `mx` dono asli values hain. Zyada se zyada `10^9` size ki zyada se zyada `10^6` values ka sum size me zyada se zyada `10^15` hai.

**C++: har variable ke liye `long long`.**

```cpp
long long n, A, C, x, lo, hi;
cin >> n >> A >> C >> x >> lo >> hi;
const long long M = 2147483647LL;
long long width = hi - lo + 1;
long long mn = hi, mx = lo, s = 0;
for (long long i = 1; i <= n; i++) {
    x = (A * x + C) % M;
    long long v = lo + x % width;
    if (v < mn) mn = v;
    if (v > mx) mx = v;
    s += v;
}
cout << mn << " " << mx << " " << s << "\n";
```

`A` aur `x` ko `long long` me padhna hi poora fix hai: tab `A * x` 64-bit multiplication hai. Agar `A` `int` hota aur `x` `long long`, to bhi theek hota, kyunki C++ pehle `A` ko `long long` me badalta hai; agar dono `int` hote, to product kisi bhi conversion se pehle overflow ho jaata.

**Java: har variable ke liye `long`.**

```java
long n = in.nextLong(), A = in.nextLong(), C = in.nextLong(), x = in.nextLong();
long lo = in.nextLong(), hi = in.nextLong();
final long M = 2147483647L;
long width = hi - lo + 1;
long mn = hi, mx = lo, s = 0;
for (long i = 1; i <= n; i++) {
    x = (A * x + C) % M;
    long v = lo + x % width;
    if (v < mn) mn = v;
    if (v > mx) mx = v;
    s += v;
}
System.out.println(mn + " " + mx + " " + s);
```

Java me unsigned wala jaal nahi hai, par uska `int` chupchaap wrap hota hai, aur negative number ka `%` negative hota hai. Sab kuch `long` me ho to `x` kabhi negative nahi hota.

## Code likho

Pehle sanity checks:

- Kya `A`, `C`, `x`, `lo`, `hi`, width aur sum sab 64-bit hain?
- Kya `x` value me badalne se **pehle** update hota hai, taaki `x[0]` kabhi na dikhe?
- Kya value `lo + x % width` hai, `width = hi - lo + 1` ke saath?
- Kya `mn` aur `mx` aisi values se shuru hote hain jinhe pehli asli value sahi tarah badal de?
- Kya Example 3, `1 65536 0 65536 0 9`, `2 2 2` print karta hai?

[[code-tabs]]

Saare 5 programs same loop chalate hain. C, C++ aur Java poore samay 64-bit integers use karte hain. Python ke integers apne aap exact hain, aur uska `10^6` kadam ka loop time limit ke aadhe se bahut kam leta hai. JavaScript numbers sirf `2^53` tak exact hain, jo `A · x` ke `2^62` se neeche hai, to JavaScript version `A` ko 16 bits ke 2 hisson me todta hai: `A · x mod M` ban jaata hai `((A_high · x) mod M) · 2^16 + A_low · x`, aur har tukda `2^47` se neeche rehta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur `x`, value aur 3 chalte stats dekhte hain.

[[visual:seed-dry-run]]

`x` 179, 919, 4619 wagairah badhta hai, har ek `mod 19` se -9 aur 9 ke beech ki value me badalta hai. Chalta min teesri value par -7 tak pahunchta hai aur max saatvi value par 7 tak; sum -2 par khatam hota hai.

**Time complexity:** O(n), har value par 1 multiplication aur 2 remainders, `n = 10^6` ke liye lagbhag `3 · 10^6` operations.

**Space complexity:** O(1). Brute force saari values rakhta hai, O(n).

Dilchasp observations:

- **Seed randomness ko dohraane laayak banata hai,** jo theek wahi hai jo stress test ko failure replay karne ke liye chahiye.
- **Size ke bugs ko bade values chahiye, bada `n` nahi.** Bade `A` ke saath 1 kadam 32-bit program todne ke liye kaafi hai.
- **"Defined" ka matlab "sahi" nahi.** C++ me unsigned overflow aur Java me int overflow defined hain, aur dono galat numbers dete hain.
- **Wrap hua `int` negative mod ban jaata hai,** aur value apni range chhod deti hai.
- **Seed value nahi hai.** Jo loop pehle dikhaye aur baad me update kare wo 1 se off hai.

Humne kaise test kiya:

- Brute ne, exact big integers ke saath, har chhota test check kiya.
- `M` ke paas `A`, `C` aur seed wale tests 32-bit products pakadte hain, unsigned ya signed.
- Jahan seed ki value `v[n]` se alag hai, wo tests "seed se shuru karna" pakadte hain.
- `10^9` ke paas `lo` aur `hi` aur `n = 10^6` wale tests `int` sum pakadte hain.
- `A = 0`, `A = 1`, `lo = hi` aur sabse chaudi range formula ke kone check karte hain.

Aam galtiyan:

- `x` ya `A` ko 32 bits me rakhna.
- Seed ko pehli value ki tarah use karna.
- Sum ko `int` me rakhna.
- `x % (hi - lo + 1)` ki jagah `x % (hi - lo)` likhna, jo kabhi `hi` nahi deta.
- `mn` ya `mx` ko 0 se shuru karna, jo galat hai jab saari values negative ya saari positive hon.

Is chapter ke related problems: `coin-greedy-counterexample` (seeded generator ke saath poora stress loop), `compare-two-outputs` (compare step), aur `floor-and-ceil-mean` (jahan chhote random tests bhi size ke bugs chhod dete hain).

Interview follow-ups:

- **`M = 2^31 - 1` kyun?** Ye prime hai, to ek acche `A` (jaise 48271) aur `C = 0` ke saath sequence dohraane se pehle 1 se `M - 1` tak har value se guzarti hai.
- **Agar `M` `2^63` ke kareeb hota?** Tab `A · x` 64 bits me fit nahi hota. C++ me `__int128`, Java me `Math.multiplyHigh` ya `BigInteger`, ya JavaScript reference jaisa "hisson me multiply" trick use karo.
- **Kya seedha `x[10^18]` par kood sakte ho?** Haan: kadam `x → A·x + C` ek affine map hai, aur use khud se jodna jodiyon `(A, C)` par fast exponentiation hai, lagbhag 60 kadam.
- **Stress test me language ki apni random library kyun nahi?** Kar sakte ho, fixed seed ke saath. Par uske numbers languages ke beech aur versions ke beech bhi alag hote hain, to C++ me mila fail hone wala seed Java me reproduce nahi hota. Jo formula tum khud likhte ho wo har jagah same hai.

**Revision card:** har jagah 64-bit; pehle `x = (A·x + C) % M`, phir `v = lo + x % (hi - lo + 1)`; chalta min, max, sum; seed value nahi hai; chhote `n` aur poori range ke `A`, `x` se stress karo.

**Generator par bharosa karne se pehle use exact hona chahiye: har product aur sum ke size ki planning karo, aur yaad rakho ki stress test size ke bugs tabhi pakadta hai jab uske random numbers bade hon.**
