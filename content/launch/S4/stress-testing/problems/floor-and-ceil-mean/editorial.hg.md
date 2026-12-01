## Samasya

**`n` integers `a[1..n]` diye hain (wo negative ho sakte hain aur size me 10^12 tak bade), unke mean `(a[1] + ... + a[n]) / n` ka floor aur ceiling exact print karo.**

```
Input:
7
12 -5 7 0 -3 9 3

Output:
3 4
```

Sum `12 - 5 + 7 + 0 - 3 + 9 + 3 = 23` hai, aur `23 / 7` lagbhag 3.29 hai. Neeche round karke 3, upar round karke 4.

## Samasya samjho

Task code ki 1 line jaisa dikhta hai: jodo, divide karo, round karo. Aur theek isi wajah se ye stress testing chapter me hai. **1 line wale versions har sample paas karte hain aur hidden tests par fail hote hain**, 3 alag wajahon se, aur unme se koi bhi chhote positive numbers par nahi dikhti.

Pehle, 2 shabd:

- `x` ka **floor**: sabse bada integer `≤ x`. `⌊3.29⌋ = 3`, `⌊-3.5⌋ = -4`, `⌊-3⌋ = -3`.
- `x` ki **ceiling**: sabse chhota integer `≥ x`. `⌈3.29⌉ = 4`, `⌈-3.5⌉ = -3`, `⌈-3⌉ = -3`.

`-3.5` ko phir dekho. Uska floor -4 hai, jo **0 se aur door** hai. Kai log sochte hain "neeche round" matlab "point ke baad ka hissa hata do", jo -3 deta hai. Ise **truncation** kehte hain, 0 ki taraf round karna, aur negative numbers ke liye ye ceiling hai, floor nahi.

Solution ka aakaar:

```
s = a[1] + ... + a[n]   (exact, 64-bit) -> floor(s / n) and ceil(s / n) with integer arithmetic only
```

> **Note:** "Neeche round" matlab minus infinity ki taraf, 0 ki taraf nahi. Positive numbers ke liye 2 ek hi hain, isiliye yahan bug tab tak chhupa rehta hai jab tak negative sum na aaye.

### Input ke baare me sawaal

- Kitni values? **1 se 2 · 10^5 tak.**
- Ek value kitni badi? **-10^12 se 10^12 tak.** 1 value bhi 32-bit `int` me fit nahi hoti.
- Sum kitna bada? **Size me `2 · 10^5 · 10^12 = 2 · 10^17` tak.** 64-bit integer lagbhag `9.2 · 10^18` rakhta hai, to `long long` / `long` safe hai. `double` integers ko sirf `2^53` tak exact rakhta hai, lagbhag `9 · 10^15`, to wo safe **nahi** hai.
- Kya sum negative ho sakta hai? **Haan,** aur wo negative aur `n` se divisible ho sakta hai, ya negative aur divisible nahi. Kai galat programs ke liye ye 2 alag cases hain.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan,** kyunki `n ≥ 1`.
- 2 numbers kab barabar hote hain? **Theek tab jab `n` sum ko divide kare.** Warna ceiling floor plus 1 hai.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `12 -5 7 0 -3 9 3` → `3 4`.

**Kyun ye example?** Isme nuksaan hain, par sum positive hai, 23. Ye wo case hai jahan har simple formula chal jaata hai, to ye seedha idea dikhata hai: sab jodo, phir divide karo.

**Example 2:** `-3 -4` → `-4 -3`.

**Kyun ye example?** Sum -7 hai, 2 se divisible nahi. Mean -3.5 hai. C++ aur Java `-7 / 2 = -3` nikaalte hain, jo ceiling hai, floor nahi. Ye test samples me nahi hai.

**Example 3:** `-3 -3 -3 -3` → `-3 -3`.

**Kyun ye example?** Sum -12 hai, 4 se divisible. Mean exact -3 hai, to dono jawab -3 hain. Jo program negative sums ko har baar 1 ghata kar "theek" karta hai wo isme galat hota hai.

Example 1 ko shuru se chalao:

- Din 1: `s = 12`.
- Din 2: `s = 12 - 5 = 7`.
- Din 3: `s = 14`. Din 4: `s = 14`. Din 5: `s = 11`. Din 6: `s = 20`. Din 7: `s = 23`.
- `23 = 3 · 7 + 2`, to mean 3 aur 4 ke beech hai: floor 3, ceiling 4.

Observations:

- **Sirf sum maayne rakhta hai.** `s` milne ke baad jawab sirf `s` aur `n` par nirbhar hai.
- **Round karne ki disha `s` ke sign par nirbhar hai** C++ aur Java me, kyunki unka `/` truncate karta hai.
- **Divisible aur not divisible alag bartaav karte hain.** Har fix ko `s % n != 0` check karna hoga.
- **Numbers `int` aur `double` dono ke liye bahut bade hain.** Yahan sirf 64-bit integers exact hain.

### Brute force

Seedha sahi tareeka mean ko exact fraction me rakhta hai. Python me ye built in hai:

```
mean = Fraction(sum of a, n)
print floor(mean), ceil(mean)
```

`Fraction` numerator aur denominator ko exact integers me rakhta hai, aur `Fraction` par `math.floor` aur `math.ceil` exact hain. Kahin bhi rounding nahi, to galat hone ko kuch nahi. Ye plain integers se har kadam par thoda dheema hai, par phir bhi O(n) hai, aur ye hamara `brute.py` hai.

C++ ya Java me stress test ke liye, jahan `Fraction` nahi hai, chhote sums ke liye aur bhi simple brute chalta hai: **`k` ko tab tak chalao jab tak wo mean ko paar na kare.** Floor sabse bada `k` hai jiske liye `k · n ≤ s`, aur ceiling sabse chhota `k` jiske liye `k · n ≥ s`. `|s| ≤ 20` ke saath -1000 se loop turant hai, aur ye sirf multiplication aur comparison use karta hai, jinme galat hone ke liye koi rounding disha nahi.

### Lalchane wale tez versions, aur samples unhe kyun nahi pakadte

Saare 3 samples ka sum **positive** hai (23, 2 aur 14) aur values chhoti hain. Yahan 4 versions hain jo teeno paas karte hain, yaani saare 3.

**Lalchana version 1: school wala idiom.** `floor = s / n` aur `ceil = s / n + (s % n != 0)`. `s ≥ 0` ke liye perfect. **Par ye galat jawab deta hai!** `s = -7`, `n = 2` ke liye C++ `s / n = -3` aur `s % n = -1` deta hai, to ye `-3 -2` print karta hai. Sach `-4 -3` hai. Dono numbers galat, har ek 1 se.

**Lalchana version 2: negatives ke liye patch.** "Negative `s` ke liye `/` galat taraf round karta hai, to 1 ghata do." Ye `-7 / 2` theek kar deta hai: `-3 - 1 = -4`. **Par jab `n` `s` ko divide kare to ye toot ta hai.** `-12 / 4` ke liye ye `-3 - 1 = -4` deta hai, aur sahi floor -3 hai. Patch `s % n != 0` wali condition bhool gaya.

**Lalchana version 3: floats.** Python me `math.floor(s / n)`, ya C++ me `floor((double)s / n)`. Chhote numbers par sahi. **Par `double` sirf lagbhag 16 significant digits rakhta hai.** `10^12` ke 16383 din aur `10^12 - 1` ka 1 din lo. Sum `16384 · 10^12 - 1` hai, aur mean `10^12 - 1/16384`, `10^12` se zara neeche. `10^12` ke paas, 2 padosi doubles `2^-13`, lagbhag `1.2 · 10^-4`, door hote hain. Doori `1/16384 = 2^-14` us kadam ki sirf aadhi hai, rakhne ke liye bahut chhoti, to mean round hokar exact `10^12` ban jaata hai. Float version `1000000000000 1000000000000` print karta hai; sach `999999999999 1000000000000` hai.

**Lalchana version 4: `int` sum.** Java me `int sum = 0; sum += Long.parseLong(token);` compile bhi ho jaata hai, kyunki `+=` ek cast chhupa deta hai. Ye `2^31 - 1` ke paar wrap hota hai. Samples par sums chhote hain; `10^12` ke 1 din par sum kachra hai.

> **Note:** Chhote random tests **logic** ke bugs pakadte hain (signs, divisibility, off-by-one). Wo **size** ke bugs nahi pakadte (overflow, float precision), kyunki chhote numbers kabhi overflow nahi hote. Unke liye kuch nishaana lagaaye bade tests haath se jodne padte hain.

### Stress test ise kaise pakadta hai

Ye raha version 1 ke liye C++ me poora stress loop. Generator ek seed se `-5 .. 5` me 1 se 4 values banata hai, brute `k` chalata hai, aur loop pehle farak par rukta hai:

```cpp
#include <bits/stdc++.h>
using namespace std;

// brute: walk k until it passes the mean; only for small sums, but obviously right
pair<long long, long long> brute(long long s, long long n) {
    long long lo = -1000;
    while ((lo + 1) * n <= s) lo++;   // largest lo with lo * n <= s
    long long hi = 1000;
    while ((hi - 1) * n >= s) hi--;   // smallest hi with hi * n >= s
    return {lo, hi};
}

pair<long long, long long> fast(long long s, long long n) {  // the idea we doubt
    return {s / n, s / n + (s % n != 0 ? 1 : 0)};
}

int main() {
    for (int seed = 1; seed <= 100000; seed++) {
        mt19937 rng(seed);
        int n = 1 + rng() % 4;                       // 1 to 4 values
        vector<long long> a(n);
        for (auto& x : a) x = (long long)(rng() % 11) - 5;  // -5 to 5
        long long s = accumulate(a.begin(), a.end(), 0LL);
        if (brute(s, n) != fast(s, n)) {
            printf("seed %d\n%d\n", seed, n);
            for (long long x : a) printf("%lld ", x);
            printf("\nbrute %lld %lld, fast %lld %lld\n", brute(s, n).first, brute(s, n).second,
                   fast(s, n).first, fast(s, n).second);
            return 0;
        }
    }
    puts("no difference found");
}
```

Aur Java me, version 2, "negative hai to minus 1" wala patch test karte hue:

```java
import java.util.*;

public class Stress {
    static long[] brute(long s, long n) {  // walk k until it passes the mean
        long lo = -1000, hi = 1000;
        while ((lo + 1) * n <= s) lo++;
        while ((hi - 1) * n >= s) hi--;
        return new long[]{lo, hi};
    }

    static long[] fast(long s, long n) {  // the idea we doubt: "negative, so minus 1"
        long lo = s / n;
        if (s < 0) lo--;
        return new long[]{lo, lo + (s % n != 0 ? 1 : 0)};
    }

    public static void main(String[] args) {
        for (int seed = 1; seed <= 100000; seed++) {
            Random rng = new Random(seed);
            int n = 1 + rng.nextInt(4);
            long[] a = new long[n];
            long s = 0;
            for (int i = 0; i < n; i++) { a[i] = rng.nextInt(11) - 5; s += a[i]; }
            if (!Arrays.equals(brute(s, n), fast(s, n))) {
                System.out.println("seed " + seed + ": " + Arrays.toString(a)
                    + " brute " + Arrays.toString(brute(s, n)) + ", fast " + Arrays.toString(fast(s, n)));
                return;
            }
        }
        System.out.println("no difference found");
    }
}
```

C++ loop seed 4 par `-4 3 -3` ke saath rukta hai: 3 dino par sum -4 hai, brute `-2 -1` kehta hai, idiom `-1 0`. Java loop seed 17 par `1 0 -4` ke saath rukta hai: 3 dino par sum -3 hai, exact -1, aur patch `-2 -2` kehta hai. Dono ek second ke hisse me.

Har ek ko **shrink** karo: ek value hatao ya ek value ko 0 ki taraf le jao, aur badlaav tab tak rakho jab tak brute aur tez alag rahein. Sabse chhote fail hone wale tests:

- **School idiom:** `2` / `-1 0`. Mean -0.5 hai: brute `-1 0`, idiom `0 1`.
- **"Negative hai to minus 1":** `1` / `-1`. Mean exact -1 hai: brute `-1 -1`, patch `-2 -2`.
- **Float mean:** koi chhota test fail nahi hota, aur upar wala loop saare 100000 seeds chalata hai aur "no difference found" kehta hai. Is roop ka sabse chhota fail hone wala test `n = 16384` ka hai: `10^12` ki 16383 values aur `10^12 - 1` ki 1.
- **`int` sum:** isme bhi koi chhota test fail nahi hota. Sabse chhota `1` / `2147483648` hai: `int` wrap hokar -2147483648 ban jaata hai.

Aakhri 2 lines is problem ka asli sabak hain. **Stress test utna hi accha hai jitna uska generator.** `-5 .. 5` ki values ke saath wo kabhi `2^31` ya `2^53` ke paar sum tak nahi pahunch sakta. To poore test plan ke 2 hisse hain: logic ke liye brute ke saamne random chhote tests, aur sizes ke liye kuch haath se bane maximum tests.

### Optimal

Ab sahi division. C++ aur Java me `s / n` truncate karta hai. `n > 0` ke liye hum theek jaante hain ki ye floor se kab alag hai: jab sahi quotient integer nahi hai (`s % n != 0`) aur negative hai (`s < 0`), truncation **upar** gaya, to hum 1 neeche aate hain. Ceiling iska aaina hai: jab `s % n != 0` aur `s > 0`, truncation **neeche** gaya, to hum 1 upar jaate hain.

```
q = s / n               (truncated)
floor = q - 1  if s % n != 0 and s < 0,   else q
ceil  = q + 1  if s % n != 0 and s > 0,   else q
```

Ise 3 mushkil cases par check karo:

- `s = -7, n = 2`: `q = -3`, `s % n = -1 ≠ 0`, `s < 0`, to floor = -4. `s > 0` galat hai, to ceil = -3. Sahi.
- `s = -12, n = 4`: `q = -3`, `s % n = 0`, to floor = ceil = -3. Sahi.
- `s = 23, n = 7`: `q = 3`, `s % n = 2 ≠ 0`, `s > 0`, to floor = 3, ceil = 4. Sahi.

**Ye sahi kyun hai?** `n > 0` ke liye C++ aur Java `s / n` ko sahi quotient ke roop me define karte hain jiska fractional hissa 0 ki taraf hata diya gaya. Agar `n` `s` ko divide kare, to quotient integer hai aur `q` floor aur ceiling dono hai. Agar nahi, to sahi quotient 2 integers ke theek beech me hai, aur `q` wo hai jo 0 ke paas hai: `s < 0` par ceiling, `s > 0` par floor. Doosra 1 door hai, 0 se door wali taraf. 2 corrections theek yahi karte hain.

C++ aur Java ke `/` aur `%` ke peeche ka niyam jaanna madad karta hai, kyunki corrections usi par tike hain. C++11 se (aur Java me hamesha), 2 operators 1 identity se bandhe hain: `s == (s / n) * n + s % n`, jahan `s / n` 0 ki taraf truncate hota hai. To `s % n` **`s` ka sign** leta hai: `-7 % 2` -1 hai, 1 nahi. Isiliye `s % n != 0` dono signs ke liye sahi "divisible nahi" check hai, jabki `s % n > 0` jaisa test chupchaap har negative case chhod dega. Python alag hai: uska `%` `n` ka sign leta hai, to wahan `-7 % 2` 1 hai, uske floor wale `//` se match karta hua.

Yahi niyam ek popular ceiling formula samjhata hai, `(s + n - 1) / n`. `s ≥ 0` ke liye ye "lagbhag 1 aur `n`" jodta hai taaki truncation ceiling par utre. `s = -7, n = 2` ke liye ye `(-7 + 1) / 2 = -6 / 2 = -3` nikaalta hai, aur -3.5 ki sahi ceiling -3 hai, to ye sahi dikhta hai. Par `s = -8, n = 2` ke liye ye `-7 / 2 = -3` deta hai, jabki -4 ki sahi ceiling -4 hai. Formula is maanyata par bana tha ki `/` neeche round karta hai, aur negative `s` ke liye wo nahi karta.

Python me ye aur bhi simple hai: `//` pehle se har sign ke liye floor karta hai, aur `-((-s) // n)` ceiling deta hai, kyunki `⌈x⌉ = -⌊-x⌋`. Java me `Math.floorDiv` hai, jo Python ke `//` jaisa hi karta hai.

**C++: 2 chhote functions, har jagah `long long`.**

```cpp
long long floorDiv(long long s, long long n) {
    long long q = s / n;
    if (s % n != 0 && s < 0) q--;
    return q;
}

long long ceilDiv(long long s, long long n) {
    long long q = s / n;
    if (s % n != 0 && s > 0) q++;
    return q;
}
```

Naam `floorDiv` aur `ceilDiv` `std` me kisi se nahi takraate. Inhe `floor` aur `ceil` mat kaho: wo `<cmath>` me pehle se hain aur `double` par kaam karte hain.

**Java: `long` ke saath `Math.floorDiv`.**

```java
long s = 0;
for (int i = 0; i < n; i++) s += a[i];
long lo = Math.floorDiv(s, (long) n);
long hi = -Math.floorDiv(-s, (long) n);
System.out.println(lo + " " + hi);
```

Yahan `-s` safe hai: `|s| ≤ 2 · 10^17`, `long` ke kinaare se bahut door.

## Code likho

Pehle sanity checks:

- Kya values 64-bit me padhi jaati hain (`long long`, `long`, `%lld`, JavaScript me `BigInt`)?
- Kya sum 64-bit hai, aur kya kahin bhi `double` nahi hai?
- Kya floor sirf tab 1 neeche jaata hai jab `s % n != 0` **aur** `s < 0`?
- Kya ceiling sirf tab 1 upar jaati hai jab `s % n != 0` **aur** `s > 0`?
- Kya tumne sirf samples nahi, `-7 / 2` aur `-12 / 4` bhi haath se test kiye?

[[code-tabs]]

Saare 5 programs exact integers me jodte hain aur phir sirf integer operations se round karte hain. JavaScript ko `BigInt` chahiye, kyunki uske normal numbers doubles hain aur `2^53` ke baad exactness kho dete hain, jise ye sum paar kar sakta hai; `BigInt` division bhi 0 ki taraf truncate karta hai, to ye C++ wale hi 2 corrections use karta hai. Java reference floor ke liye `Math.floorDiv` aur ceiling ke liye aaina wala trick use karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur sum ko badhte dekhte hain, phir 2 divisions.

[[visual:mean-dry-run]]

Sum 12, 7, 14, 14, 11, 20, 23 chalta hai. Phir `23 // 7 = 3`, aur `-(-23 // 7) = -(-4) = 4`. To `3 4` print hota hai.

**Time complexity:** sum ke liye O(n), phir 2 divisions ke liye O(1).

**Space complexity:** padhi hui values rakhne ke liye O(n); akele sum ko O(1) chahiye.

Dilchasp observations:

- **Truncation floor nahi hai.** Negative numbers ke liye C++ aur Java ka `/` ceiling deta hai.
- **Har fix ko divisibility check chahiye.** `s % n != 0` tay karta hai ki round karne ko kuch hai bhi ya nahi.
- **`⌈x⌉ = -⌊-x⌋`.** 1 sahi floor tumhe muft me sahi ceiling deta hai.
- **Floats chupchaap fail hote hain, upar ke paas.** `n ≤ 2 · 10^5` ke saath float version lagbhag `4 · 10^10` se neeche har mean ke liye sahi hai, aur `10^12` se zara neeche galat.
- **Random chhote tests size ke bugs nahi dekh sakte.** Maximum tests haath se jodo.

Humne kaise test kiya:

- Brute, ek exact `Fraction`, ne har chhota test check kiya.
- Wo negative sums jinhe `n` divide nahi karta school idiom ko pakadte hain.
- Wo negative sums jinhe `n` divide karta hai "minus 1" patch ko pakadte hain.
- `10^12` ke paas 55000 values, jinka mean kisi integer se zara neeche ya upar hai, float version ko pakadti hain.
- `10^12` ki akeli values aur `2^31` ke paar sums `int` sum ko pakadte hain.
- Chhoti values ke saath `n = 2 · 10^5` speed aur padhna check karta hai.

Aam galtiyan:

- Negative sums ke liye C++/Java ke `/` ko floor maanna.
- Har negative sum ke liye 1 ghataana, tab bhi jab `n` use divide kare.
- Mean `double` me nikaalna.
- Sum ko, ya values padhne ko bhi, `int` me rakhna.
- Ceiling ko `(s + n - 1) / n` likhna, jo bhi sirf `s ≥ 0` ke liye chalta hai.

Is chapter ke related problems: `coin-greedy-counterexample` (ek stress loop jo galat search limit pakadta hai), `compare-two-outputs` (khud compare step), aur `seeded-generator-stats` (ek seeded generator, jahan 32-bit products jaal hain).

Interview follow-ups:

- **Agar `n` bhi negative ho sake?** Tab quotient ka sign dono signs par nirbhar hai. Sabse saaf fix hai pehle divisor ko positive banana: `s, n` ko `-s, -n` se badlo.
- **Agar mean nearest integer tak round chahiye, halves 0 se door?** Wo `s ≥ 0` ke liye `floor((2s + n) / (2n))` hai, `s < 0` ke liye aaina, phir se integers me.
- **Agar values jodne par 64 bits me bhi fit na hon?** 128-bit (`__int128` GCC me), Java me `BigInteger`, ya jodte waqt sum ko `n` se quotient aur remainder ke roop me rakho.
- **Exact mean ko 2 decimal places ke saath kaise print karoge?** Integers me kaam karo: `100 · s`, phir `n` se floor-divide, phir point lagao; paise ke liye double par kabhi `printf("%.2f")` nahi.

**Revision card:** 64 bits me sum; `q = s / n`; floor `q - 1` agar `s % n != 0 && s < 0`; ceil `q + 1` agar `s % n != 0 && s > 0`; Python `s // n`, `-(-s // n)`; Java `Math.floorDiv`; koi `double` nahi.

**Chhote random tests sign ke bugs pakadte hain aur kuch haath se bane bade tests size ke bugs; accha stress plan hamesha dono rakhta hai, kyunki 1 line ka formula dono tarah ke bug chhupa sakta hai.**
