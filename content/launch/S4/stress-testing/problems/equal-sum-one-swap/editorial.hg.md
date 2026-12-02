## Samasya

**Integers ki 2 lists `a[1..n]` aur `b[1..m]` di hain (negatives allowed). `a` ke theek 1 element ko `b` ke theek 1 element se swap karo taaki baad me dono lists ka sum same ho. Koi bhi chalne wala pair `i j` print karo, ya `-1` agar koi nahi chalta.**

```
Input:
4 3
2 5 7 10
3 8 5

Output:
3 1
```

Totals `SA = 24` aur `SB = 16` hain. `a[3] = 7` ko `b[1] = 3` se swap karne par `24 - 7 + 3 = 20` aur `16 - 3 + 7 = 20` milte hain.

Jo bhi pair chale wo accept hota hai, aur ek **checker** tumhara pair input ke against test karta hai. Isse hamare apne code ko test karne ka tareeka bhi badalta hai: 2 sahi programs alag pairs print kar sakte hain, to outputs ko akshar dar akshar compare karna kaafi nahi. Hum dekhenge ki stress test ise kaise sambhaalta hai, aur wo is problem ke 4 lubhaane wale bugs kaise pakadta hai, jinme se har ek saare 3 samples pass karta hai.

## Samasya samjho

Seedha code par mat kudo. `a[i]` aur `b[j]` ka swap ek saath 2 kaam karta hai: `a[i]` A chhod kar B me jaata hai, aur `b[j]` B chhod kar A me. To:

- A ka naya total `SA - a[i] + b[j]` hai;
- B ka naya total `SB - b[j] + a[i]` hai.

Hum chahte hain ki ye 2 barabar hon. **Theek 1 swap hota hai**, hamesha. Agar `SA = SB` pehle se hai, tab bhi auditor har taraf 1 account swap karti hain, aur tab totals barabar tabhi rehte hain jab swap kiye 2 balances barabar hon.

Balances negative ho sakte hain. -4 rupaye ka overdrawn account apni branch ka total 4 se ghataata hai. Aur kuch nahi badalta: wahi formulas chalte hain.

Solution ka shape, use jaanne se pehle:

```
read a and b -> compute SA, SB -> find the 1 number a[i] - b[j] must be -> look it up fast -> print i j or -1
```

> **Note:** Output **input ki positions** hai, 1-based. Agar tum tez search ke liye copy sort karte ho, to yaad rakhna padega ki har value kahan se aayi. Sorted copy ki position ek alag number hai.

### Input ke baare me sawaal

- Kitne accounts? **Har branch me 1 se 2 · 10^5 tak.**
- Balance kitna bada? **-10^9 se 10^9 tak.**
- Kya balances dohra sakte hain? **Haan,** ek branch me bhi aur branches ke beech bhi.
- Kya lists sorted hain? **Nahi.**

### Output ke baare me sawaal

- Agar kai pairs chalein to? **Koi bhi ek print karo.** Checker har sahi pair accept karta hai.
- Agar koi na chale to? **`-1` print karo.**
- Totals kitne bade hain? Size me `2 · 10^5 · 10^9 = 2 · 10^14` tak. **Inhe 64 bits chahiye:** C++ me `long long`, Java me `long`.

Ab task pata hai. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Kuch haath se solve karte hain.

**Example 1:** `a = 2 5 7 10`, `b = 3 8 5` → `3 1`.

**Kyun ye example?** Ye seedha case hai: totals me 8 ka farak hai, aur theek 1 pair gap band karta hai.

**Example 2:** `a = 1 2`, `b = 4` → `-1`.

**Kyun ye example?** Totals 3 aur 4 hain. Unme 1 ka farak hai, odd number. Hum dekhenge ki odd gap kabhi swap se band nahi hota.

**Example 3:** `a = 5`, `b = 5` → `1 1`.

**Kyun ye example?** Totals pehle se barabar hain. Swap phir bhi zaroori hai, aur 5 ko 5 se swap karna unhe barabar rakhta hai. Jo program kehta hai "pehle se barabar, -1 print karo", wo yahan galat hai.

**Example 4:** `a = 0`, `b = 1` → `-1`.

**Kyun ye example?** Gap -1 hai, phir se odd, par ab Python me `(SA - SB) // 2` `-1` hai, aur `0 - 1 = -1`. Jo program odd check bhool jaata hai wo "pair" `1 1` dhoondh leta hai, jo totals 1 aur 0 deta hai.

Example 1 ko formulas se nikaalo. Hume chahiye `SA - a + b = SB - b + a`. Terms idhar udhar karo: `SA - SB = 2a - 2b`, to

```
a - b = (SA - SB) / 2 = d
```

Example 1 ke liye `d = (24 - 16) / 2 = 4`. To hume A me ek balance `a[i]` aur B me ek balance `b[j]` chahiye jinke liye `a[i] - b[j] = 4`. A ko pehli position se dekho: `a[1] = 2` ko `b = -2` chahiye, B me nahi. `a[2] = 5` ko 1 chahiye, B me nahi. `a[3] = 7` ko 3 chahiye, aur `b[1] = 3`. Mil gaya: `3 1`.

**Wahi baat doosri taraf se.** Swap poore bank ka paisa kabhi nahi badalta: `SA + SB` same rehta hai, kyunki dono balances sirf jagah badalte hain. Agar 2 branches barabar khatam hon, to har ek `(SA + SB) / 2` par khatam hoti hai. To `SA + SB` even hona chahiye, aur `SA + SB` aur `SA - SB` me `2 · SB` ka farak hai, jo even number hai, to wo saath me even ya saath me odd hote hain. Dono nazariye ek hi baat kehte hain, aur jis fact par aage kuch banana hai use 2 tareekon se dekh paana achha hai. Example 2 ke liye `SA + SB = 7` odd hai, to koi 2 barabar totals jod kar ye nahi bana sakte.

Observations:

- **Har chalne wale pair ka farak same hai, `a[i] - b[j] = d`.** Problem 1 fixed farak ki search hai.
- **`d` tabhi hai jab `SA - SB` even ho.** Swap `SA - SB` ko `2 · (b[j] - a[i])` se badalta hai, jo even number hai, to odd gap kabhi 0 tak nahi pahunchta.
- **`d = 0` matlab barabar balances.** Jab `SA = SB`, hume koi `a[i] = b[j]` chahiye.
- **Search hai "har `a[i]` ke liye, kya `a[i] - d` B me hai?".** Ye set me lookup hai, jo hash map average O(1) me karta hai.

**Pehle ek galat mod.** "Hume `a - b = d` chahiye, to dono lists sort karo aur 2 pointers chalao, classic pair-difference search ki tarah." Search sahi hai, aur Example 1 par sorted lists `2 5 7 10` aur `3 5 8` hain, pointers 7 aur 3 par rukte hain, aur hum unki positions `3 1` print karte hain. Ye sahi hai, par sirf isliye ki A pehle se sorted tha aur 3 pehle se B me pehla tha. `a = 1 0` aur `b = -1` lo: `d = (1 - (-1)) / 2 = 1`, to hume `a[i] = 0` chahiye, jo `a[2]` hai. Sort karne par A `0 1` hai, aur pointers position 1 par rukte hain. `1 1` print karna `a[1] = 1` ko swap karta hai aur totals -1 aur 1 deta hai. **Par ye galat jawab deta hai!** **Seekh: agar search ke liye sort karte ho, to original positions saath le chalo, ya bina sort kiye search karo.**

### Brute force

Brute force har pair try karta hai aur arithmetic me sach me swap karta hai:

```
for i = 1 .. n:
    for j = 1 .. m:
        if SA - a[i] + b[j] == SB - b[j] + a[i]: print i j; stop
print -1
```

Ye definition se sahi hai, aur ise parity ya `d` ke baare me sochne ki zaroorat nahi, aur theek isiliye ye achha referee banta hai. Iski Time complexity O(n · m) hai: limits par `4 · 10^10` pairs tak. Hamare sabse kathin tests me, har branch me `1.2 · 10^5` balances aur koi chalne wala pair nahi ya sirf aakhri, ye `1.44 · 10^10` pairs check karta hai, aur C++ version 1 second ki limit ke saamne 6 second se zyada chalta hai.

Dhyaan do ki brute me kya **nahi** hai: na `d`, na parity, na division, na map. Har line statement ko zor se padhna hai. Yahi baat hai. Agar brute wahi formula use karta jo fast solution, to formula ki galti dono me hoti, aur stress test khushi se "koi farak nahi" bata deta. **Referee ko jawab tak ek alag, zyada seedhe raaste se pahunchna chahiye.** Ise fast solution ke ideas se tez mat karo; uski jagah tests chhote rakho.

### Optimal

**Step 1: parity check.** `SA` aur `SB` ko 64 bits me nikaalo. Agar `SA - SB` odd hai, `-1` print karo.

**Step 2: target farak.** `d = (SA - SB) / 2`. Ye exact hai, kyunki `SA - SB` even hai, to C++ aur Java ka division (jo 0 ki taraf round karta hai) aur Python ka `//` (jo neeche round karta hai) yahan match karte hain.

**Step 3: B ka index.** B ke har balance ko value se uski **pehli** position ke hash map me daalo. Repeats pehli wali rakhte hain, jisse output har language me same aata hai; koi bhi position accept hoti.

**Step 4: search.** `i = 1..n` ke liye `a[i] - d` dhoondho. Pehla hit jawab deta hai, `i` aur stored position. Agar kuch hit na ho, `-1` print karo.

Example 3 par check karo: `SA = SB = 5`, `d = 0`, B ka map `{5: 1}` hai, aur `a[1] - 0 = 5` map me hai: `1 1`. Aur Example 4: `SA - SB = -1` odd hai, to hum Step 1 par hi `-1` ke saath ruk jaate hain, isse pehle ki koi rounding gumraah kar sake.

**Ye sahi kyun hai?** Agar program `i j` print karta hai, to `a[i] - b[j] = d`, to `2a[i] - 2b[j] = SA - SB`, jo rearrange hokar `SA - a[i] + b[j] = SB - b[j] + a[i]` banta hai: totals barabar hain. Agar koi chalne wala pair hai, to `SA - SB = 2(a[i] - b[j])` even hai, to Step 1 hume nahi rokta, aur `b[j] = a[i] - d` map me hai, to Step 4 is `i` par ya pehle wale par hit paata hai. To program `-1` tabhi print karta hai jab koi pair nahi chalta.

Sample 3 par bhi chalao, jahan negatives aate hain: `a = -4 4 2`, `b = -1 6 3`. `SA = 2` aur `SB = 8`, to gap -6 hai, even, aur `d = -3`. B ka map `{-1: 1, 6: 2, 3: 3}` hai. `a[1] = -4` ko `-4 - (-3) = -1` chahiye, jo position 1 par hai: jawab `1 1` hai. Swap karke check karo: A `-1 4 2` banta hai total 5 ke saath, aur B `-4 6 3` total 5 ke saath. Negative `d` ko koi khaas dhyaan nahi chahiye: negative number ghataana use jodta hai, aur map ko signs se farak nahi padta.

**Map ki keemat kya hai?** Har insert aur har lookup average O(1) hai, to unke `2 · 10^5` kuch milliseconds lete hain. C++ me `unordered_map` bharne se pehle `reserve` call karo, taaki badhte hue wo baar baar rehash na kare; Java me isi wajah se `HashMap` ko shuruaati capacity do. References dono karte hain.

**Doosra tareeka: positions ke saath sort.** A aur B ke pairs (value, position) sort karo, aur 2 pointers chalao: agar `a - b < d`, A ka pointer aage badhao; agar `a - b > d`, B ka pointer aage badhao; agar barabar, 2 **stored** positions print karo. Ye O((n + m) log(n + m)) hai aur isme hashing bilkul nahi. Galat mod ka bug sirf printing me tha.

2-pointer version ko positions ke saath galat mod wale input `a = 1 0`, `b = -1` par chalao, jahan `d = 1`. Value se sorted pairs A ke liye `(0, 2), (1, 1)` aur B ke liye `(-1, 1)` hain. Dono pointers pehle pair par shuru karo: `0 - (-1) = 1 = d`, hit. **Stored** positions print karo: `2 1`. `a[2] = 0` ko `b[1] = -1` se swap karne par A ka total `1 - 0 - 1 = 0` aur B ka total `-1 + 1 + 0 = 0` hota hai. Barabar, jaisa chahiye. Sample 1 par sorted pairs `(2, 1), (5, 2), (7, 3), (10, 4)` aur `(3, 1), (5, 3), (8, 2)` hain, `d = 4` ke saath: `2 - 3 = -1 < 4`, A badhao; `5 - 3 = 2 < 4`, A badhao; `7 - 3 = 4`, stored positions `3 1` ke saath hit.

### Stress test ise kaise pakadta hai

Ye rahe 4 lubhaane wale versions. Har ek saare 3 samples pass karta hai:

- **(A) Parity check nahi.** `d = (SA - SB) // 2` aur search. Odd gap par rounded `d` aisa pair dhoondh sakta hai jo balance nahi karta.
- **(B) `int` totals.** Chhote balances par perfect.
- **(C) Sorted positions.** 2-pointer search, sorted copies ki positions ke saath.
- **(D) "Pehle se barabar, -1 print karo".** `SA = SB` ko "swap ki zaroorat nahi" maanta hai.

Doosre stress tests ke mukaable yahan ek twist hai. Kyunki koi bhi sahi pair accept hota hai, brute `1 2` print kar sakta hai jabki ek sahi fast program `3 1` print kare. **To hum 2 outputs compare nahi karte; hum verdicts compare karte hain.** Agar brute -1 kehta hai, to fast program ko bhi -1 kehna chahiye. Agar brute pair dhoondhta hai, to fast program ko aisa pair print karna chahiye jo sach me totals balance kare. Jo chhota function ye tay karta hai wo tumhara apna chhota checker hai.

Ye raha poora stress program C++ me, version (A) `fast` ki tarah:

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef vector<long long> V;

long long total(const V &v) { return accumulate(v.begin(), v.end(), 0LL); }

// brute: try every pair, really swap, compare the totals; {-1, -1} means no pair
pair<int, int> brute(const V &a, const V &b) {
    long long sa = total(a), sb = total(b);
    for (int i = 0; i < (int)a.size(); i++)
        for (int j = 0; j < (int)b.size(); j++)
            if (sa - a[i] + b[j] == sb - b[j] + a[i]) return {i + 1, j + 1};
    return {-1, -1};
}

// ok: does the pair (i, j) really balance the totals? (the job of the checker)
bool ok(const V &a, const V &b, pair<int, int> p) {
    if (p.first < 1 || p.first > (int)a.size() || p.second < 1 || p.second > (int)b.size()) return false;
    long long x = a[p.first - 1], y = b[p.second - 1];
    return total(a) - x + y == total(b) - y + x;
}

// fast: the solution under test (here: no check that SA - SB is even)
pair<int, int> fast(const V &a, const V &b) {
    long long diff = total(a) - total(b);
    long long d = diff >= 0 ? diff / 2 : -((-diff + 1) / 2);   // rounded down, like Python's //
    unordered_map<long long, int> first;
    for (int j = 0; j < (int)b.size(); j++) if (!first.count(b[j])) first[b[j]] = j + 1;
    for (int i = 0; i < (int)a.size(); i++) {
        auto it = first.find(a[i] - d);
        if (it != first.end()) return {i + 1, it->second};
    }
    return {-1, -1};
}

int main() {
    for (int seed = 1; seed <= 100000; seed++) {
        mt19937 rng(seed);
        int n = 1 + rng() % 5, m = 1 + rng() % 5;
        V a(n), b(m);
        for (auto &x : a) x = (long long)(rng() % 11) - 5;
        for (auto &x : b) x = (long long)(rng() % 11) - 5;
        pair<int, int> want = brute(a, b), got = fast(a, b);
        bool good = (want.first == -1) ? (got.first == -1) : ok(a, b, got);
        if (!good) {
            printf("seed %d\n%d %d\n", seed, n, m);
            for (int i = 0; i < n; i++) printf("%lld%c", a[i], i + 1 < n ? ' ' : '\n');
            for (int j = 0; j < m; j++) printf("%lld%c", b[j], j + 1 < m ? ' ' : '\n');
            printf("brute %d %d, fast %d %d\n", want.first, want.second, got.first, got.second);
            return 0;
        }
    }
    printf("no difference in 100000 tests\n");
}
```

Aur wahi program Java me, `java.util.Random` ke saath:

```java
import java.util.*;

public class Main {
    static long total(long[] v) { long s = 0; for (long x : v) s += x; return s; }

    // brute: try every pair, really swap, compare the totals; {-1, -1} means no pair
    static int[] brute(long[] a, long[] b) {
        long sa = total(a), sb = total(b);
        for (int i = 0; i < a.length; i++)
            for (int j = 0; j < b.length; j++)
                if (sa - a[i] + b[j] == sb - b[j] + a[i]) return new int[] {i + 1, j + 1};
        return new int[] {-1, -1};
    }

    // ok: does the pair (i, j) really balance the totals? (the job of the checker)
    static boolean ok(long[] a, long[] b, int[] p) {
        if (p[0] < 1 || p[0] > a.length || p[1] < 1 || p[1] > b.length) return false;
        long x = a[p[0] - 1], y = b[p[1] - 1];
        return total(a) - x + y == total(b) - y + x;
    }

    // fast: the solution under test (here: no check that SA - SB is even)
    static int[] fast(long[] a, long[] b) {
        long d = Math.floorDiv(total(a) - total(b), 2);   // rounded down, like Python's //
        HashMap<Long, Integer> first = new HashMap<>();
        for (int j = 0; j < b.length; j++) first.putIfAbsent(b[j], j + 1);
        for (int i = 0; i < a.length; i++) {
            Integer j = first.get(a[i] - d);
            if (j != null) return new int[] {i + 1, j};
        }
        return new int[] {-1, -1};
    }

    public static void main(String[] args) {
        for (int seed = 1; seed <= 100000; seed++) {
            Random rng = new Random(seed);
            int n = 1 + rng.nextInt(5), m = 1 + rng.nextInt(5);
            long[] a = new long[n], b = new long[m];
            for (int i = 0; i < n; i++) a[i] = rng.nextInt(11) - 5;
            for (int j = 0; j < m; j++) b[j] = rng.nextInt(11) - 5;
            int[] want = brute(a, b), got = fast(a, b);
            boolean good = want[0] == -1 ? got[0] == -1 : ok(a, b, got);
            if (!good) {
                System.out.printf("seed %d%n%d %d%n%s%n%s%n", seed, n, m,
                    Arrays.toString(a).replaceAll("[\\[\\],]", ""), Arrays.toString(b).replaceAll("[\\[\\],]", ""));
                System.out.printf("brute %d %d, fast %d %d%n", want[0], want[1], got[0], got[1]);
                return;
            }
        }
        System.out.println("no difference in 100000 tests");
    }
}
```

Generator har branch me 1 se 5 balances banata hai, har ek -5 se 5 tak. Itne chhote numbers ke saath barabar totals, odd gaps, repeats aur negatives sab baar baar aate hain, aur brute ke zyada se zyada 25 pairs ki koi keemat nahi.

**(A) ke liye loop kya dhoondhta hai.** C++ loop seed 4 par rukta hai:

```
seed 4
1 5
3
-3 -1 -2 -5 5
brute -1 -1, fast 1 2
```

`SA = 3` aur `SB = -6`, to gap 9 hai, odd: koi swap nahi chal sakta. Par `9 // 2 = 4`, aur `3 - (-1) = 4`, to fast version 3 aur -1 ko swap karta hai aur totals -1 aur -2 paata hai. Java loop seed 2 par usi tarah ke failure ke saath rukta hai: `4 3 4 -4` aur `1 -2 -1`, 9 ka gap, aur nakli pair `2 3`. **Ise shrink karo.** Har branch me 1 balance ke saath nakli pair ko `a - b = (a - b) // 2` chahiye, jo sirf `a - b = 0` (asli jawab) aur `a - b = -1` ke liye sach hai. To sabse chhota failing test `a = 0`, `b = 1` hai, jo Example 4 hai: brute `-1`, fast `1 1`. Fix Step 1 hai.

**(C) ke liye loop kya dhoondhta hai.** C++ loop seed 2 par rukta hai: `a = 0 5 -5 -3`, `b = 5 4 -4`, brute `1 2`, fast `3 2`. Gap -8 hai, `d = -4`, aur pair `a[1] = 0` ke saath `b[2] = 4` hai. Sorted copies `-5 -3 0 5` aur `-4 4 5` me 0 position 3 par baitha hai, to fast version `3 2` print karta hai, jo uski jagah -5 aur 4 ko swap karta hai. Shrink: sabse chhota failing test `a = 1 0`, `b = -1` hai: brute `2 1`, fast `1 1`. Fix: sort ke beech original positions saath le chalo.

**(D) ke liye loop kya dhoondhta hai.** C++ loop seed 15 par rukta hai: `a = 1 0 -2`, `b = -5 5 1 1 -3`. Dono totals -1 hain. Brute A ke 1 ko B ke pehle 1 se swap karta hai, `1 3`; fast version -1 kehta hai. Shrink: `a = 5`, `b = 5`, Example 3: brute `1 1`, fast `-1`. Fix: `d = 0` ko usi search se jaane do, jo tab barabar balances dhoondhti hai.

**Har bug kitni baar dikhta hai?** Loop ko saare 100000 seeds chalne do aur failures gino: (A) unme se 26121 par fail hota hai, (C) 20296 par, aur (D) sirf 3101 par. (D) ko barabar totals **aur** ek barabar pair chahiye, jo random lists me kam hota hai, to lagbhag 32 me 1 test ise dikhata hai. Haath se likhe kuch tests shayad kabhi barabar totals try hi na karein. Isiliye hidden tests kismat par nahi chalte: unme ek group hai jahan B, A ka shuffle hai, to aise har test me barabar totals aur barabar balances hain.

**Loop kya nahi dhoondh sakta: (B).** -5 se 5 tak ke balances ke saath totals size me kabhi 25 se aage nahi jaate, to `int` version 100000 tests bina ek bhi farak ke chalta hai. Chhote random tests galat logic pakadte hain, galat size nahi. Size ke liye jaan boojh kar limits par tests jodo, aur unke jawab soch kar jaano. `a = 10^9 10^9 10^9 10^9` aur `b = -10^9 -10^9 10^9 10^9` lo: `SA = 4 · 10^9`, `SB = 0`, `d = 2 · 10^9`, aur `a[1]` ko `b[1]` se swap karna chalta hai, kyunki `10^9 - (-10^9) = 2 · 10^9`. `int` me `SA` -294967296 par wrap hota hai, version `d = -147483648` nikaalta hai, koi partner nahi paata aur `-1` print karta hai. Dhyaan do ki sirf overflow hote totals kaafi nahi: agar sahi gap `SA - SB` ab bhi `int` me fit hota hai, to wrap subtraction me cancel ho jaata hai aur `int` version kismat wala nikalta hai. Isiliye hidden tests aisa pair plant karte hain jiska gap lagbhag `3.6 · 10^9` hai.

**Contest me ise chalana.** Tumhe 1 badi file ki zaroorat nahi. Bahut log 3 programs rakhte hain, `brute`, `fast` aur `gen` (jo apni command line se seed padhta hai), aur ek chhota shell loop: har seed ke liye `gen` se input banao, dono programs chalao, aur 2 outputs par apna checker chalao; pehle failure par ruko aur input print karo. Upar wala single-file version dikhaane me aasaan hai, aur uska 1 asli fayda hai: use na files chahiye na shell, to wo har judge ke custom-run box me ek jaisa chalta hai. Dono tarah, code dobara padhte waqt loop chalne do: agar wo 10 second me kuch na dhoondhe, to judge ko dosh dene se pehle generator chauda karo (badi values, zyada elements).

> **Note:** Jab problem kai jawab accept karti hai, to stress test text nahi, **validity** compare karta hai. Pehle ek `check(input, output)` function likho. Wo aksar solution se bahut simple hota hai: yahan wo arithmetic ki 1 line hai. Wahi function, "pair hone par -1" ke 1 aur test ke saath, wo checker hai jo judge use karta hai.

## Code likho

Code se pehle sanity checks:

- Kya `SA`, `SB`, gap aur `d` sab 64-bit hain?
- Kya `d` use hone se pehle parity check hui hai, taaki odd gap `-1` print kare?
- Kya `d = 0` khaas case ki jagah usi search se jaata hai?
- Kya map input ki position rakhta hai, 1-based?
- Kya output 1 line hai: `i j` ya `-1`?

**C++.**

```cpp
long long diff = accumulate(a.begin(), a.end(), 0LL) - accumulate(b.begin(), b.end(), 0LL);
string ans = "-1";
if (diff % 2 == 0) {
    long long d = diff / 2;
    unordered_map<long long, int> first;
    for (int j = 0; j < m; j++)
        if (!first.count(b[j])) first[b[j]] = j + 1;
    for (int i = 0; i < n; i++) {
        auto it = first.find(a[i] - d);
        if (it != first.end()) { ans = to_string(i + 1) + " " + to_string(it->second); break; }
    }
}
```

**Java.**

```java
long diff = sa - sb;
String ans = "-1";
if (diff % 2 == 0) {
    long d = diff / 2;
    HashMap<Long, Integer> first = new HashMap<>();
    for (int j = 0; j < m; j++)
        if (!first.containsKey(b[j])) first.put(b[j], j + 1);
    for (int i = 0; i < n; i++) {
        Integer j = first.get(a[i] - d);
        if (j != null) { ans = (i + 1) + " " + j; break; }
    }
}
```

`accumulate` me `0LL` dekho: running sum ka type start value ka type hota hai. Saade `0` ke saath wo `int` hai, aur har step wapas `int` me badalta hai, chahe elements `long long` hon. Ye library call ke andar chhupa version (B) hai. C++ me negative odd `diff` ke liye `diff % 2` -1 hai, 1 nahi, to test `diff % 2 == 0` (ya `!= 0`) hona chahiye, kabhi `diff % 2 == 1` nahi. Java ka `%` bhi aisa hi karta hai.

[[code-tabs]]

C++, Java aur Python references upar wala code hain, input aur output ke saath. C reference me hash map nahi hai, to wo doosra tareeka use karta hai: wo B ke balances ko unki positions ke saath sort karta hai aur har `a[i] - d` ko binary search karta hai, barabar balances me sabse chhoti position leta hai taaki uska output baakiyon se match kare. JavaScript `Map` use karta hai, aur plain numbers exact hain kyunki totals `2^53` se neeche rehte hain.

## Jaancho aur seekho

Sample 1 par code chalao. Hum dekhte hain ki B map me jaata hai, phir har `a[i]` apna partner dhoondhta hai.

[[visual:one-swap-dry-run]]

`d = 4`. B ke balances 3, 8 aur 5 positions 1, 2 aur 3 ke saath stored hain. Phir `a[1] = 2` ko -2 chahiye, `a[2] = 5` ko 1, aur `a[3] = 7` ko 3, jo position 1 par hai: jawab `3 1` hai.

**Time complexity:** average O(n + m): sum ke liye 1 pass, map bharne ke liye 1 pass, search ke liye 1 pass. Brute force O(n · m) hai, `4 · 10^10` tak.

**Space complexity:** map ke liye O(m).

Dilchasp observations:

- **2 taraf ki shart 1 number ban gayi.** "Swap ke baad barabar totals" "`a - b = d`" me badal gaya. Shart ko equation ki tarah likhna aksar poori trick hai.
- **Parity kisi bhi search se pehle tay karti hai ki mumkin hai ya nahi.** Swap gap ko even amount se hilaata hai.
- **`d = 0` khaas nahi hai.** Ye wahi search hai, barabar values ke liye.
- **Checker solution se simple hai.** Use sirf 1 pair par arithmetic chahiye, plus `-1` confirm karne ke liye 1 set lookup.
- **Sorting positions kho deti hai.** Agar speed ke liye sort karo, to pairs (value, position) sort karo.

Humne ise kaise test kiya:

- Pair-dar-pair brute ne har chhota test check kiya, custom checker ke through.
- Ghane chhote balances ke saath odd gaps missing parity check ko pakadte hain: rounded `d` lagbhag hamesha nakli pair dhoondh leta hai.
- B ko A ki shuffled copy banana, barabar totals ke saath, "pehle se barabar par -1" ko pakadta hai.
- Shuffled lists sorted copies ki positions ko pakadti hain.
- `±10^9` ke paas balances wale planted pairs `int` totals ko pakadte hain.
- Har branch me `1.2 · 10^5` balances, bina pair ke ya sirf aakhri pair ke saath, O(n · m) search ko pakadte hain.

Common galtiyaan:

- Bhoolna ki `SA - SB` even hona chahiye.
- Totals ko `int` me rakhna, ya `accumulate` ko `0LL` ki jagah `0` se shuru karna.
- Sorted copy ki positions print karna.
- Totals pehle se barabar hon to `-1`, ya `0 0`, print karna.
- Oddness ko `% 2 == 1` se test karna, jo C++ aur Java me negative numbers ke liye fail hota hai.

Interview follow-ups:

- **Agar koi swap na karna bhi allowed ho?** Tab sirf `SA = SB` kaafi hai, aur jawab "0 swaps" ho sakta hai. Poochho kaunsa output chahiye.
- **Agar theek 2 swaps allowed hon?** Gap ko `2(a1 - b1) + 2(a2 - b2)` se band hona chahiye. Ye saare pair differences par 2-sum hai, jo bahut mushkil hai; chhoti values ke saath ek swap wale reachable differences ka set madad karta hai.
- **Agar judge `unordered_map` ko hack kare?** Takraane ke liye bane inputs use har lookup par O(n) bana dete hain. Random seed wala hash use karo, ya sorted 2-pointer method, jis par attack nahi ho sakta.
- **Agar saare pairs print karne hon, ya ginne hon?** Value se B me uski ginti wale map se gino: pairs ki ginti har `i` ke liye `a[i] - d` ki ginti ka jod hai. Ye lagbhag `4 · 10^10` ho sakta hai, to phir 64 bits.
- **Agar lists bahut badi hon aur stream ki tarah aayein, memory se badi?** Sirf B ko store karna hai, set ki tarah; `d` pata hone ke baad A ko ek baar, 1 value at a time, padha ja sakta hai. Par `d` ko `SA` chahiye, to A ko do baar padhna padega, ya uska sum pehle dena hoga. Poochho input kya allow karta hai.

**Revision card:** `a[i] - b[j] = d = (SA - SB) / 2`; odd gap matlab `-1`; B ki values ko unki pehli positions se map karo aur `a[i] - d` dhoondho; 64-bit totals; `d = 0` ko barabar balances chahiye; text compare nahi, validity check ke saath stress test.

**Jab kai jawab sahi hon, to text nahi, jawab test karo: pehle chhota checker likho, aur brute aur random tests ko batane do ki fast program kab kuch aisa print karta hai jo sach nahi hai.**
