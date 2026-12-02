## Samasya

**`q` sawaal diye hain, har ek me 2 dates jinke saal 10^9 tak jaate hain. Har sawaal ke liye print karo ki 2 dates kitne din door hain. Gregorian leap rule har saal par lagta hai: 4 se divisible leap hai, sivaay 100 se divisible ke, jab tak wo 400 se bhi divisible na ho.**

```
Input:
3
15 8 1947 26 1 1950
1 1 2001 1 1 2025
28 2 2024 1 3 2024

Output:
895
8766
2
```

15 August 1947 se 26 January 1950 tak 895 din hain. 1 January 2001 se 1 January 2025 tak 24 saal hain 6 leap days ke saath, to `24 · 365 + 6 = 8766`. Aur 2024 leap year hai, to 28 February se 1 March tak 2 din hain.

Ye problem stress testing wale chapter me ek wajah se hai. Date ke formula ke 3 ya 4 chhote hisse hote hain, aur har hisse ka ek lalchane wala galat version hai jo **saare 3 samples pass kar leta hai**. Upar ke samples 1901 aur 2099 ke beech ke saal aur chhote numbers use karte hain, aur us khidki ke andar galat versions sahi wale se match karte hain. Hidden tests us khidki me nahi rehte. To hum problem solve karenge, aur phir har lalchane wale galat version ko ek brute force aur random chhote tests se pakdenge, waise hi jaise contest me WA ke baad karte.

## Samasya samjho

Seedha code par mat kudo. Pehle tay karo ki "din door" ka matlab kya hai. **Ye 1 din ke steps ki ginti hai jo earlier date se baad wali date tak chalne me lagte hain.** Ek hi date do baar 0 hai. Aaj aur kal 1 hain. 31 December 2023 aur 1 January 2024 bhi 1 hain. Sawaal ke andar order se farak nahi padta: jawab kabhi negative nahi hota.

Calendar hamara hi hai, 1 twist ke saath: rule **har** saal par lagta hai, year 1 se, un saalon par bhi jab ye calendar asal me apnaya hi nahi gaya tha. Computer wale ise proleptic Gregorian calendar kehte hain. Matlab bas itna hai: 1 rule, koi exception nahi:

- 4 se divisible saal leap hai: 2024, 1996, 8.
- Par 100 se divisible saal leap nahi hai: 1900, 2100, 1700.
- Jab tak wo 400 se bhi divisible na ho: 2000, 1600, 10^9 leap hain.

To 400 saalon me `100 - 4 + 1 = 97` leap years hote hain, aur 400 saalon me `400 · 365 + 97 = 146097` din. Ye number check ke roop me wapas aayega.

Solution ka shape, use jaanne se pehle:

```
read q -> for each question: turn each date into 1 number -> print the difference
```

> **Note:** Saal 10^9 tak jaate hain. Ek arab saal lagbhag `3.65 · 10^11` din hai. Ye 32-bit `int` me fit nahi hota, jiski sabse badi value 2147483647 hai. Har din ki ginti C++ me `long long` aur Java me `long` honi chahiye. Samples itne chhote hain ki ye dikhta hi nahi.

### Input ke baare me sawaal

- Kitne sawaal? **1 se 2 · 10^4 tak.**
- Saal kitna bada? **1 se 10^9 tak.** Year 0 nahi hai.
- Kya har date asli hai? **Haan.** 29 February sirf leap year me aata hai, aur 31 April kabhi nahi.
- Kya 2 dates same ho sakti hain? **Haan,** aur tab jawab 0 hai.
- Kya baad wali date pehle aa sakti hai? **Haan.** Hum absolute farak print karte hain.

### Output ke baare me sawaal

- Kitni lines? **Har sawaal ki 1.**
- Jawab kitna bada ho sakta hai? Year 1 ki 1 January se year 10^9 ki 31 December tak `365242499999` din hain. **64 bits chahiye.**
- Kya ye negative ho sakta hai? **Nahi.**

Ab task pata hai. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Kuch sawaal haath se solve karte hain.

**Example 1:** `28 2 2024 1 3 2024` → `2`.

**Kyun ye example?** Ye leap year ki 29 February ko paar karta hai. Agar tumhara code sochta hai ki February me hamesha 28 din hote hain, to wo 1 print karega.

**Example 2:** `31 12 1999 1 1 2001` → `367`.

**Kyun ye example?** Ye poora saal 2000 paar karta hai, jo 100 se divisible hai par 400 se bhi, isliye leap hai. Jo rule kehta hai "century years kabhi leap nahi hote", wo 366 print karega.

**Example 3:** `1 1 1900 1 1 1901` → `365`.

**Kyun ye example?** 1900 4 se divisible hai par leap nahi hai. Sabse common lalchane wala rule, "har 4tha saal", 366 print karta hai. Dhyaan do ki ye example samples me **nahi** hai. Ye jaan boojh kar hai: jo learner sirf "har 4tha saal" wala rule jaanta hai, wo saare 3 samples pass kar leta hai.

**Example 4:** `31 12 2023 1 1 2024` → `1`.

**Kyun ye example?** 2 padosi din, par sirf doosra leap year me hai. Ye us formula ko pakadta hai jo saal ke leap day ko galat jagah rakhta hai.

Example 2 ko haath se gino, pehli date se shuru karke. 31 December 1999 se hum 1 step lete hain aur 1 January 2000 par pahunchte hain. Saal 2000 me 366 din hain, to 366 steps aur 1 January 2001 tak le jaate hain. Kul `1 + 366 = 367`.

Ab Sample 1, sawaal 1, haath se. 15 August 1947 se: August me 31 din hain, to 16 steps 31 August tak le jaate hain, aur phir September, October, November aur December `30 + 31 + 30 + 31 = 122` jodte hain. Ye 31 December tak 138 steps hain, aur 1 aur 1 January 1948 tak: 139. 1948 leap hai: 366 steps aur 1 January 1949 tak. 1949 nahi hai: 365 aur 1 January 1950 tak. Phir 25 steps 26 January tak. Kul `139 + 366 + 365 + 25 = 895`.

Observations:

- **Ek date dinon ki 1 lambi line par ek position hai.** Agar hum har din ko ek fixed shuruaat se number dein, to jawab bas 2 numbers ka farak hai.
- **Ek poora saal 365 ya 366 jodta hai,** aur kaunsa, ye sirf saal par nirbhar hai.
- **Saal ke andar date hai "usse pehle ke mahinon ke din, plus din".** Sirf February ki lambai badalti hai.
- **Saal `y` ka leap day saal `y` ki 28 February aur 1 March ke beech baitha hai.** Leap year ki January ya February ki date abhi wahan tak pahunchi nahi.

**Pehle ek galat mod.** Sabse pehle dimaag me ek loop aata hai jo chalta hai: "earlier date se shuru karo, 1 din at a time jodo jab tak baad wali date na aa jaaye". Sample 1 par ye sahi jawab deta hai. **Par ye bahut zyada dheema hai!** Saal 10^9 tak jaate hain, to 1 sawaal `3.65 · 10^11` steps le sakta hai. 1 saal at a time chalne par bhi har sawaal me 10^9 steps tak, aur sawaal `2 · 10^4` hain. **Seekh: jab koi quantity 10^9 ho sakti hai, to uske liye formula chahiye, uske upar loop nahi.**

### Brute force

Brute force wahi walk hai, par 1 din ki jagah 1 saal at a time, kyunki wo ab bhi simple aur saaf sahi hai:

```
put the 2 dates in order: (y1, m1, d1) <= (y2, m2, d2)
days = 0
for y = y1 .. y2 - 1: days += (leap(y) ? 366 : 365)
days += dayOfYear(d2, m2, y2) - dayOfYear(d1, m1, y1)
```

Aakhri line kyun? Loop `y1` ki 1 January se `y2` ki 1 January tak ginta hai. Pehli date `y1` ki 1 January ke `dayOfYear(d1, m1, y1) - 1` din baad hai, aur doosri date `y2` ki 1 January ke `dayOfYear(d2, m2, y2) - 1` din baad. Dono `-1` cancel ho jaate hain. `dayOfYear` `m` se pehle ke mahinon ki lambai jodta hai, leap year me February 29 din ka, aur phir `d` jodta hai.

Ye kitna dheema hai? Loop `y2 - y1` baar chalta hai, to Time complexity O(q · Y) hai, jahan Y saalon ka gap hai. Saal 50 se saal `9.5 · 10^8` tak ke sawaal ke liye ye lagbhag `10^9` steps hai, aur hidden tests me aise `2 · 10^4` sawaal hain: `2 · 10^13` steps. C++ me lagbhag `10^9` simple steps per second par ye ghanton ka kaam hai, 1 second ki limit ke saamne.

Par 1 se 2500 tak ke saalon ke liye ye turant hai, aur itna seedha hai ki hum us par bharosa kar sakte hain. **Isse ye stress test ke liye perfect brute banta hai.** Ise yaad rakho; hum ise thodi der me use karenge.

### Optimal

Har din ko ek number do. **Din 1 saal 1 ki 1 January hai.** Ek date `(d, m, y)` ke liye:

1. **Usse pehle ke poore saal.** Saal 1 se `y - 1` tak poore hain. `p = y - 1` kaho. Unme `365 · p` din hain, plus unme se har leap year ke liye 1.
2. **Saal 1 se `p` tak ke leap years.** `p` tak 4 ke multiples: `p / 4` (integer division). Minus 100 ke multiples: `p / 100`. Plus 400 ke multiples, jo humne abhi hataaye par leap hain: `p / 400`. To `p / 4 - p / 100 + p / 400`.
3. **Saal `y` me `m` se pehle ke mahine.** Ek table `CUM[m]` rakho, ek non-leap saal ke mahine `1..m-1` ke din: `m = 0..12` ke liye `CUM = 0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334`.
4. **Din khud:** `+ d`.
5. **Saal `y` ka leap day:** agar `m > 2` hai aur `y` leap hai, to 29 February peeche chhoot chuki hai: `+ 1`.

```
N(d, m, y) = 365 · p + p / 4 - p / 100 + p / 400 + CUM[m] + d + (m > 2 and leap(y) ? 1 : 0),   p = y - 1
answer = |N(second) - N(first)|
```

Example 2 par check karo. 31 December 1999 ke liye: `p = 1998`, `365 · 1998 = 729270`, `1998 / 4 = 499`, `1998 / 100 = 19`, `1998 / 400 = 4`, to poore saal dete hain `729270 + 499 - 19 + 4 = 729754`. `CUM[12] = 334`, `d = 31`, aur 1999 leap nahi hai: `N = 729754 + 334 + 31 = 730119`. 1 January 2001 ke liye: `p = 2000`, `730000 + 500 - 20 + 5 = 730485`, `CUM[1] = 0`, `d = 1`: `N = 730486`. Farak `730486 - 730119 = 367` hai. Match karta hai.

Aur 400 saal wala check: 1 January 1600 ka `p = 1599` hai, to `365 · 1599 = 583635` aur `N = 583635 + 399 - 15 + 3 + 1 = 584023`. 1 January 2000 ka `p = 1999` hai, to `365 · 1999 = 729635` aur `N = 729635 + 499 - 19 + 4 + 1 = 730120`. Farak `730120 - 584023 = 146097` hai, theek 400 saal ki ginti. Haath se ye dhyaan maangta hai: 6 digit ke product me 1 galti aur check fail. Ye achhi yaad dilaata hai ki hum haath ke hisaab par, ya apne formula par, machine check ke bina bharosa kyun nahi karenge.

**Ye sahi kyun hai?** `N` ek date ke liye saal 1 ki 1 January se us date tak (us date ko milake) har din ginta hai. Hisse 1 aur 2 `y` se pehle ke saare poore saalon ke din ginte hain (har saal 365 deta hai, har leap year 1 aur). Hisse 3 aur 4 saal `y` ke date tak ke din ginte hain, jaise February me 28 din hon. Hissa 5 29 February theek tab jodta hai jab leap year me date uske baad ho. To `N(date)` dinon ki line par date ki position hai, aur 2 positions ke beech ke steps unka farak hain.

**Ye kitna bada hota hai?** `y = 10^9` ke liye `365 · p` lagbhag `3.65 · 10^11` hai. `long long` lagbhag `9.2 · 10^18` tak rakhta hai, to bahut jagah hai. Dhyaan do ki multiplication `365 * p` 64 bits me hona chahiye: C++ me `p` `long long` hai, to `365 * p` bhi hai.

### Stress test ise kaise pakadta hai

Formula ke 5 hisse hain. Har hisse ka ek version hai jo sahi lagta hai, aur samples bata nahi sakte. Ye rahe 3 lalchane wale versions jo sabse zyada aate hain:

- **(A) Har 4tha saal leap hai.** `N = 365 · p + p / 4 + ...` aur `leap(y) = (y % 4 == 0)`. 1901 se 2099 tak ke saalon me ye sahi hai, kyunki 2000 waise bhi 400 ka multiple hai.
- **(B) Leap years `y - 1` ki jagah `y` tak gine.** `N = 365 · (y - 1) + y / 4 - y / 100 + y / 400 + ...`. Ye saal `y` ka khud ka leap day bhi gin leta hai, January ki date ke liye bhi. Leap year ki har date 1 din late aati hai. Agar sawaal ki dono dates leap years me hain, ya dono nahi, to 2 galtiyaan cancel ho jaati hain.
- **(C) `long long` ki jagah `int`.** Chhote saalon par perfect, lagbhag year `5.9 · 10^6` se kachra.

Saare 3 versions 3 samples pass karte hain. Contest judge WA kahega, aur tum apne code ko ghoorte rahoge. Uski jagah ek stress test banao: **3 hisse, ek brute jo pakka sahi hai, wo fast solution jis par shak hai, aur seed wale chhote random tests ka generator.** Phir ek loop unhe tab tak chalata hai jab tak wo alag jawab na dein.

Ye raha poora stress program C++ me. `fast` version (A) hai, jaisa ka taisa copy kiya:

```cpp
#include <bits/stdc++.h>
using namespace std;

const int MONTH[13] = {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
const long long CUM[13] = {0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334};

bool isLeap(long long y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }

int daysIn(int m, long long y) { return MONTH[m] + (m == 2 && isLeap(y) ? 1 : 0); }

// brute: put the dates in order and walk the years, 1 at a time
long long brute(long long d1, int m1, long long y1, long long d2, int m2, long long y2) {
    if (make_tuple(y1, m1, d1) > make_tuple(y2, m2, d2)) { swap(d1, d2); swap(m1, m2); swap(y1, y2); }
    long long days = 0;
    for (long long y = y1; y < y2; y++) days += isLeap(y) ? 366 : 365;
    for (int k = 1; k < m2; k++) days += daysIn(k, y2);
    for (int k = 1; k < m1; k++) days -= daysIn(k, y1);
    return days + d2 - d1;
}

// fast: the solution under test (here the "every 4th year is leap" version)
long long dayNumber(long long d, int m, long long y) {
    long long p = y - 1;
    long long n = 365 * p + p / 4 + CUM[m] + d;
    if (m > 2 && y % 4 == 0) n += 1;
    return n;
}

long long fast(long long d1, int m1, long long y1, long long d2, int m2, long long y2) {
    return llabs(dayNumber(d2, m2, y2) - dayNumber(d1, m1, y1));
}

int main() {
    for (int seed = 1; seed <= 100000; seed++) {
        mt19937 rng(seed);
        auto pick = [&](long long lo, long long hi) { return lo + (long long)(rng() % (hi - lo + 1)); };
        long long y1 = pick(1, 2500), y2 = pick(1, 2500);
        int m1 = pick(1, 12), m2 = pick(1, 12);
        long long d1 = pick(1, daysIn(m1, y1)), d2 = pick(1, daysIn(m2, y2));
        long long want = brute(d1, m1, y1, d2, m2, y2), got = fast(d1, m1, y1, d2, m2, y2);
        if (want != got) {
            printf("seed %d\n1\n%lld %d %lld %lld %d %lld\nbrute %lld, fast %lld\n", seed, d1, m1, y1, d2, m2, y2, want, got);
            return 0;
        }
    }
    printf("no difference in 100000 tests\n");
}
```

Wahi program Java me. Ye seed ke saath `java.util.Random` use karta hai, to iski random dates C++ wali se alag hain, par idea bilkul same hai:

```java
import java.util.*;

public class Main {
    static final int[] MONTH = {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
    static final long[] CUM = {0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334};

    static boolean isLeap(long y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }

    static int daysIn(int m, long y) { return MONTH[m] + (m == 2 && isLeap(y) ? 1 : 0); }

    // brute: put the dates in order and walk the years, 1 at a time
    static long brute(long d1, int m1, long y1, long d2, int m2, long y2) {
        if (y1 > y2 || (y1 == y2 && (m1 > m2 || (m1 == m2 && d1 > d2)))) {
            long td = d1; d1 = d2; d2 = td;
            int tm = m1; m1 = m2; m2 = tm;
            long ty = y1; y1 = y2; y2 = ty;
        }
        long days = 0;
        for (long y = y1; y < y2; y++) days += isLeap(y) ? 366 : 365;
        for (int k = 1; k < m2; k++) days += daysIn(k, y2);
        for (int k = 1; k < m1; k++) days -= daysIn(k, y1);
        return days + d2 - d1;
    }

    // fast: the solution under test (here the "every 4th year is leap" version)
    static long dayNumber(long d, int m, long y) {
        long p = y - 1;
        long n = 365 * p + p / 4 + CUM[m] + d;
        if (m > 2 && y % 4 == 0) n += 1;
        return n;
    }

    static long fast(long d1, int m1, long y1, long d2, int m2, long y2) {
        return Math.abs(dayNumber(d2, m2, y2) - dayNumber(d1, m1, y1));
    }

    public static void main(String[] args) {
        for (int seed = 1; seed <= 100000; seed++) {
            Random rng = new Random(seed);
            long y1 = 1 + rng.nextInt(2500), y2 = 1 + rng.nextInt(2500);
            int m1 = 1 + rng.nextInt(12), m2 = 1 + rng.nextInt(12);
            long d1 = 1 + rng.nextInt(daysIn(m1, y1)), d2 = 1 + rng.nextInt(daysIn(m2, y2));
            long want = brute(d1, m1, y1, d2, m2, y2), got = fast(d1, m1, y1, d2, m2, y2);
            if (want != got) {
                System.out.printf("seed %d%n1%n%d %d %d %d %d %d%nbrute %d, fast %d%n", seed, d1, m1, y1, d2, m2, y2, want, got);
                return;
            }
        }
        System.out.println("no difference in 100000 tests");
    }
}
```

Isme kuch choices aisi hain jo apne stress tests me copy karne layak hain:

- **Seed loop ka counter hai.** Har test apne seed se dobara banaya ja sakta hai, to failure kabhi "random kismat jo dohra na sako" nahi hota.
- **Chhoti ranges.** Saal sirf 2500 tak. Brute fast rehta hai, aur failing test itna chhota rehta hai ki padha ja sake.
- **Har test me 1 sawaal.** 1 sawaal wala failing test pehle se lagbhag minimal hai.
- **Test ko input format me print karo.** Tum use seedha apne asli program me paste kar sakte ho.

**(A) ke liye loop kya dhoondhta hai.** C++ loop turant, seed 1 par, ruk jaata hai:

```
seed 1
1
7 1 846 14 9 1140
brute 107631, fast 107634
```

Fast version 3 din zyada hai. Java loop bhi seed 1 par rukta hai, `16 8 1486 7 10 2089` ke saath, brute `220294`, fast `220298`. **Ab ise chhota karo (shrink).** Saal 846 aur 1140 wala test haath se check karna mushkil hai, to hum ise chhota karte hain jab tak wo fail hota rahe. Dono dates ko 1 January par le jao: ab bhi 3 zyada. Saal paas laao: 1 January 1100 se 1 January 1101 ab bhi fail hota hai (brute 365, fast 366), aur 1 January 1101 se 1 January 1102 nahi. To bug saal 1100 me rehta hai, 100 ka ek multiple jo 400 ka multiple nahi hai. Sabse chhota saaf failing test `1 1 1900 1 1 1901` hai: brute 365, fast 366. Ab fix saaf hai: `p / 100` ghatao, `p / 400` jodo, aur hisse 5 me poora leap rule use karo. Pehle test ke 3 extra din saal 900, 1000 aur 1100 hain.

**(B) ke liye loop kya dhoondhta hai.** `fast` ko version (B) se badlo aur phir chalao. C++ loop phir seed 1 par, unhi dates ke saath, rukta hai: brute `107631`, fast `107632`, 1 din zyada. (Java me ye seed 5 par rukta hai: `28 3 1988 6 9 93`, brute `691972`, fast `691973`.) Shrink karo: pehli date ko non-leap saal me aur doosri ko leap saal me rakho, jitna paas ho sake. Sabse chhota `31 12 2023 1 1 2024` hai: brute 1, fast 2. Is test ko haath me lekar formula padhne par galti dikh jaati hai: `y / 4` 2024 ko khud gin leta hai, par 1 January 2024 ko uska leap day abhi 2 mahine door hai. Fix hai saare 3 divisions me `p = y - 1`.

**Shrink karna, step by step.** Rule simple hai: 1 cheez badlo, dono programs chalao, aur badlaav tabhi rakho jab wo ab bhi alag jawab dein. Is order me try karne layak cheezein: numbers paas laao (saal ek doosre ke kareeb), unhe gol banao (din 1, mahina 1), aur hisse hatao (yahan sawaal me hamesha 2 dates hoti hain, par arrays wali problem me tum elements delete karte ho). Tab ruko jab koi bhi akela badlaav failure na bachaaye. Jo bacha wo sabse chhota failing test hai, aur wo aksar code ki 1 line ki taraf ishaara karta hai. Shrinking loop se bhi karwa sakte ho: use 10 tak ke saalon ke saath chalao, phir 100 tak, phir 2500 tak, aur sabse chhoti range ka pehla failure rakho. Version (A) ke liye 10 tak aur 100 tak ki ranges kuch nahi dhoondhti, kyunki pehla saal jahan wo galat hota hai wo khud 100 hai. Ye chuppi bhi ek clue hai: bug ko 3 digits ka saal chahiye, to wo centuries ke baare me hai.

**Loop kya nahi dhoondh sakta: (C).** 2500 tak ke saalon ke saath `int` version kabhi fail nahi hota, kyunki har day number `10^6` se neeche hai. Ye stress testing ki ek asli seema hai: **chhote random tests galat logic pakadte hain, galat size nahi.** Size ke liye tum jaan boojh kar sabse badi limits par 1 test jodte ho, aur uska jawab soch kar jaante ho: year 1 ki 1 January se year 10^9 ki 31 December tak 146097 din ke `10^9 / 400 = 2.5 · 10^6` poore 400 saal ke blocks hain, minus 1, jo `365242499999` hai. `int` version wahan kachra print karta hai. Uska pehla failure `1 1 1 1 1 5879612` par hai, jahan sahi jawab 2147483820 abhi abhi `2^31 - 1` paar kar chuka hai.

> **Note:** Stress test utna hi achha hai jitna uska brute aur uska generator. Brute itna simple hona chahiye ki tum bina test kiye us par bharosa karo. Generator un cases tak pahunche jo maayne rakhte hain. Yahan 2500 tak ke saal 1700, 1800, 1900, 2100 waghairah paar karte hain, isliye usne (A) ko pehli koshish me pakad liya. Sirf 1901 se 2099 ke saalon ke saath wo 100000 tests chala kar bhi kuch nahi dhoondhta.

## Code likho

Code se pehle sanity checks:

- Kya poore saalon ki ginti ke saare 4 hisson me `p = y - 1` use hua hai?
- Kya leap test poora rule hai, `y % 4 == 0 && (y % 100 != 0 || y % 400 == 0)`?
- Kya extra din sirf tab juda hai jab `m > 2` aur `y` leap hai?
- Kya saare day numbers, aur `365 * p`, 64-bit hain?
- Kya jawab absolute farak hai, taaki dates ke order se farak na pade?
- Kya output 1 string me bana hai, kyunki `2 · 10^4` lines ho sakti hain?

**C++.**

```cpp
const long long CUM[13] = {0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334};

bool isLeap(long long y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }

long long dayNumber(long long d, long long m, long long y) {
    long long p = y - 1;
    long long n = 365 * p + p / 4 - p / 100 + p / 400 + CUM[m] + d;
    if (m > 2 && isLeap(y)) n += 1;
    return n;
}
// for each question: llabs(dayNumber(d2, m2, y2) - dayNumber(d1, m1, y1))
```

**Java.**

```java
static final long[] CUM = {0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334};

static boolean isLeap(long y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }

static long dayNumber(long d, int m, long y) {
    long p = y - 1;
    long n = 365 * p + p / 4 - p / 100 + p / 400 + CUM[m] + d;
    if (m > 2 && isLeap(y)) n += 1;
    return n;
}
// for each question: Math.abs(dayNumber(d2, m2, y2) - dayNumber(d1, m1, y1))
```

Java me `p` `long` ho to `365 * p` 64 bits me compute hota hai. Agar `p` `int` hota, to product 32 bits me compute hokar wrap ho jaata, chahe baad me use `long` me store karo. Yahi version (C) ka bug hai.

Yahan saari divisions positive numbers par hain (`p ≥ 0`), to C++ aur Java ka integer division, jo 0 ki taraf round karta hai, wahi floor deta hai jo hume chahiye. JavaScript me integer division nahi hai, isliye reference `Math.floor(p / 4)` use karta hai. JavaScript numbers 64-bit floats hain jo lagbhag `9 · 10^15` tak har poora number exact rakhte hain, aur hamare day numbers `4 · 10^11` se neeche rehte hain, to plain numbers safe hain.

[[code-tabs]]

C++, Java aur Python references same steps follow karte hain: `q` padho, aur har sawaal ke liye `n1`, `n2` aur unka absolute farak nikaalo. C version `%lld` se 1 buffer me print karta hai. Python version `//` use karta hai, jo floor division hai aur bade numbers ke liye bhi exact hai.

## Jaancho aur seekho

Sample 1 par code chalao. Hum dekhte hain ki har date apne day number me kaise badalti hai, aur har jawab ek farak ke roop me kaise nikalta hai.

[[visual:far-dates-dry-run]]

15 August 1947 day 710988 hai aur 26 January 1950 day 711883: 895 door. 1 January 2001 aur 1 January 2025 days 730486 aur 739252 hain: 8766 door. 28 February aur 1 March 2024 days 738944 aur 738946 hain: 2 door, kyunki day 738945 29 February hai.

**Time complexity:** har sawaal O(1), to kul O(q): har date ke liye kuch multiplications aur divisions. Brute force O(q · Y) hai jahan Y saalon ka gap hai, limits par `2 · 10^13` steps tak.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Fixed origin ek "beech me" wale sawaal ko 2 alag sawaalon me badal deta hai.** Hum dono dates ko kabhi saath nahi dekhte. Yahi trick din ke time (midnight se seconds) aur kisi bhi line par positions ke liye chalti hai.
- **Multiples ginna inclusion aur exclusion hai.** `p / 4 - p / 100 + p / 400` 4 wale jodta hai, 100 wale hataata hai, aur 400 wale wapas jodta hai.
- **400 saal ka cycle 146097 din ka hai.** Ye ek badhiya check value hai: 1 January 1600 se 1 January 2000 tak theek itna aana chahiye.
- **Leap day ki saal ke andar ek jagah hai.** Wo 28 February ke baad baitha hai, to leap year ki January ki date wahan tak pahunchi nahi.
- **Samples aaraam wale saalon me baithe hain.** 1901 se 2099 dono leap-rule bugs chhupa deta hai. Test tabhi kaam ka hai jab wo sahi program ko galat se alag kar sake.

Humne ise kaise test kiya:

- Saal-dar-saal walk ne har chhota test check kiya, jisme 2500 tak century saalon ke paas ki 300 dates aur leap years ki January ya February ki 300 dates shaamil hain.
- `10^9` tak ke saalon wale century sawaal version (A) ko poore size par pakadte hain.
- Wo sawaal jahan sirf 1 date leap year me hai, us saal ke shuru me, version (B) ko pakadte hain.
- Door ke saal, aur sabse bada jawab `365242499999` dono orders me, `int` ko pakadte hain.
- 100 se neeche ke saalon se `10^9` ke paas ke saalon tak `2 · 10^4` sawaal saal wali walk ko pakadte hain.

Common galtiyaan:

- Har 4the saal ko leap maanna.
- Century saalon ko kabhi leap na maanna, jo 2000 aur 1600 ko tod deta hai.
- Leap years ko `y - 1` ki jagah `y` tak ginna.
- Leap year ki January aur February dates ke liye bhi leap day jodna.
- Day numbers, ya product `365 * p`, 32 bits me rakhna.
- Baad wali date pehle aaye to negative jawab print karna.

Interview follow-ups:

- **Agar sawaal ek date aur kuch din de, aur nayi date poochhe?** Date ko `N` me badlo, jodo, aur wapas badlo: saal ka andaza `y ≈ N / 365.2425` se lagao aur 1 upar ya neeche theek karo, phir zyada se zyada 12 mahine chalo.
- **Date kaunsa weekday hai?** Is calendar me year 1 ki 1 January Monday hai, to weekday Monday se gina hua `(N - 1) % 7` hai.
- **Agar calendar kisi saal par rules badle, jaise asli itihaas me 1582 me hua?** Tab formula ke 2 tukde chahiye, aur switch ka sabse surakshit check brute walk hai.
- **Agar `q` `10^6` ho?** Formula ab bhi har sawaal O(1) hai. Tab sirf input padhna maayne rakhta hai.

**Revision card:** saal 1 ki 1 January se day number, `p = y - 1` ke saath: `365p + p/4 - p/100 + p/400 + CUM[m] + d`, plus 1 agar `m > 2` aur `y` leap hai; jawab `|N2 - N1|` 64 bits me; ise 2500 tak ke random saalon par saal-dar-saal walk ke against check karo.

**Jab samples pass hon aur verdict WA ho, to code ko ghoorte mat raho: seedha brute likho, seed wale random chhote tests ko failing case dhoondhne do, aur use tab tak chhota karo jab tak bug saaf na dikhe.**
