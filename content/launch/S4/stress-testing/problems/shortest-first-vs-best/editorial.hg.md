## Samasya

**`n` half-open time slots `[l, r)` diye hain. 2 numbers print karo: rule "shortest first" kitne slots book karta hai (slots ko sabse chhote se sabse lambe tak dekho, tie me chhota `l` pehle, aur har wo slot book karo jo ab tak ke booked slots me se kisi se overlap nahi karta), aur bina overlap ke zyada se zyada kitne slots book ho sakte hain. Phir YES print karo agar dono barabar hain, warna NO.**

```
Input:
4
1 4
3 5
5 8
7 9

Output:
2 2
YES
```

Shortest first `[3, 5)` aur `[7, 9)` book karta hai, lambai 2 wale 2 slots. Phir `[1, 4)` `[3, 5)` se overlap karta hai aur `[5, 8)` `[7, 9)` se, to dono mana hote hain. Yahan koi choice 3 slots book nahi kar sakti, to rule ne jitna ho sakta tha utna achha kiya: YES.

Ye problem formula se zyada ek aadat ke baare me hai. Shortest first **sunne me** sahi lagta hai: chhota gig baaki gigs ke liye sabse zyada time chhodta hai. Bahut log ise "zyada se zyada gigs book karo" ke jawab ki tarah submit kar denge. Ye saare 3 samples par sahi count bhi deta hai. Task tumse rule aur sach dono nikalwata hai, aur editorial me hum yahi idea stress test ki tarah use karte hain: **kisi lubhaane wale greedy par bharosa karne se pehle use random chhote inputs par brute ke against chalao.**

Ye S5 ke intervals chapter se kaise alag hai? Wahan task intervals ko achhe se schedule ya merge karna hai. Yahan task ek **rule check karna** hai: hum ek khaas greedy ko bilkul waise simulate karte hain, sahi optimum nikaalte hain, aur input par dono ko compare karte hain.

## Samasya samjho

Seedha code par mat kudo. Pehle, slot ka matlab kya hai? `[l, r)` un minutes `t` ko use karta hai jinke liye `l ≤ t < r`. To `[1, 4)` minutes 1, 2 aur 3 use karta hai, aur uski lambai `4 - 1 = 3` hai. End `r` use nahi hota.

**2 slots kab overlap karte hain?** Jab wo koi minute share karein. `[a, b)` aur `[c, d)` ke liye ye theek tab hai jab `max(a, c) < min(b, d)`: baad wala start pehle wale end se pehle aata hai. Kuch cases:

- `[1, 4)` aur `[3, 5)`: `max(1, 3) = 3 < min(4, 5) = 4`. Dono minute 3 share karte hain: overlap.
- `[3, 5)` aur `[5, 8)`: `max = 5`, `min = 5`, aur `5 < 5` false hai. Wo **chhoote** hain par overlap nahi karte. Band minute 5 par khatam karke minute 5 par agla gig shuru kar sakta hai.
- `[0, 10)` aur `[2, 3)`: `max = 2 < min = 3`. Ek doosre ke andar: overlap.

**Shortest first theek kya hai?** Requests ko lambai se sort karo, aur same lambai wali requests ko `l` se. Us order me unhe dekho. Request book karo agar wo ab tak booked kisi request se overlap nahi karti, warna mana karo. Bas itna. Rule kabhi peeche nahi jaata aur kabhi booking undo nahi karta.

**"Best" kya hai?** Requests ki sabse badi ginti jo tum apni marzi se chun kar book kar sakte ho, aise ki koi 2 booked requests overlap na karein.

Solution ka shape, use jaanne se pehle:

```
read the n slots -> simulate shortest first -> compute the true maximum -> print both and YES or NO
```

### Input ke baare me sawaal

- Kitni requests? **1 se 4 · 10^4 tak.**
- Times kitne bade? **`0 ≤ l < r ≤ 10^9`,** to har slot ki lambai kam se kam 1 hai.
- Kya 2 requests same slot ho sakti hain? **Haan.** Sirf 1 copy book ho sakti hai, kyunki copies overlap karti hain.
- Kya requests sorted hain? **Nahi,** wo kisi bhi order me aati hain.

### Output ke baare me sawaal

- Kya print hota hai? **Line 1 par 2 numbers, phir line 2 par YES ya NO.**
- Kya `g` `best` se bada ho sakta hai? **Nahi.** Rule slots ka ek valid set book karta hai, aur `best` sabse bada valid set hai. To hamesha `g ≤ best`, aur NO ka matlab `g < best` hai.
- Size kya hain? Dono counts zyada se zyada `n` hain, to `int` kaafi hai. Times bhi `int` me fit hote hain, par hum unhe phir bhi 64-bit variables me padhte hain, taaki times ka koi farak ya jod kabhi overflow na ho.

Ab task pata hai. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Kuch inputs haath se solve karte hain.

**Example 1:** `[0, 5)`, `[4, 6)`, `[5, 10)` → `1 2`, NO.

**Kyun ye example?** Ye sabse chhota input hai jahan shortest first haarta hai. `[4, 6)` sabse chhota hai (lambai 2), to rule use pehle book karta hai. Par wo dono lambe slots se overlap karta hai: `[0, 5)` minute 4 share karta hai, aur `[5, 10)` minute 5. To rule sirf 1 book karta hai. Best plan `[0, 5)` aur `[5, 10)` book karta hai, jo chhoote hain: 2.

**Example 2:** `[1, 3)`, `[3, 5)`, `[5, 7)`, `[7, 9)` → `4 4`, YES.

**Kyun ye example?** Chhoote slots ki ek chain. Saare 4 book ho sakte hain, kyunki chhoona overlap nahi hai. Jo program slots ko closed, `[l, r]`, maanta hai, wo sirf har doosra book karta hai aur `2 2` print karta hai.

**Example 3:** `[0, 100)`, `[10, 20)`, `[30, 40)`, `[50, 60)` → `3 3`, YES.

**Kyun ye example?** 3 chhote slots ke upar 1 lamba slot. Shortest first 3 chhote book karta hai aur lambe ko mana karta hai, jo yahan sahi hai. Par jo "maximum" slots ko unke **start** ke order me leta hai, wo pehle `[0, 100)` leta hai aur phir ruk jaata hai: wo 1 kehta hai.

**Example 4:** `[0, 3)`, `[2, 6)` → `1 1`, YES.

**Kyun ye example?** Rule chhota wala `[0, 3)` book karta hai. Phir `[2, 6)` 2 par shuru hota hai, booked slot ke **andar**. Jo check sirf `l = 2` par ya uske baad shuru hone wale booked slots dekhta hai, use kuch nahi dikhta aur wo ise bhi book kar deta hai, jo galat hai.

Sample 1 par shortest first haath se chalao, shuru se. Lambaiyaan hain: `[1, 4)` 3, `[3, 5)` 2, `[5, 8)` 3, `[7, 9)` 2. (lambai, `l`) se sorted: `[3, 5)`, `[7, 9)`, `[1, 4)`, `[5, 8)`.

- `[3, 5)`: kuch booked nahi hai. Book karo. `g = 1`.
- `[7, 9)`: kya ye `[3, 5)` se overlap karta hai? `max(7, 3) = 7 < min(9, 5) = 5`? Nahi. Book karo. `g = 2`.
- `[1, 4)`: `[3, 5)` se overlap karta hai (minute 3). Mana karo.
- `[5, 8)`: `[7, 9)` se overlap karta hai (minute 7). Mana karo.

To `g = 2`. Aur best 2 hai, kyunki `[1, 4)` aur `[3, 5)` overlap karte hain aur `[5, 8)` aur `[7, 9)` bhi, to kisi bhi valid set me har jodi se zyada se zyada 1 slot hai.

Observations:

- **Shortest first hamesha best nahi hai.** Example 1 ye dikhata hai: ek chhota slot 2 lambe slots ke beech baith kar dono ko rok sakta hai.
- **Par ye best se zyada kabhi nahi hota.** Ye ek valid set book karta hai, to `g ≤ best`.
- **Chhoote slots saath chal sakte hain.** Har comparison sahi jagah strict hona chahiye: overlap `max(l) < min(r)` hai.
- **Order maayne rakhta hai.** Start wala greedy Example 3 par fail hota hai, lambai wala greedy Example 1 par. **End** time wala greedy hi hamesha sahi hai, jaise hum prove karenge.

**Pehle ek galat mod.** "Shortest first sabse zyada time free chhodta hai, to wo sabse zyada gigs dega." Chalo ye likhte hain aur `g` ko dono numbers ki tarah print karte hain. Saare 3 samples par ye sahi `2 2`, `1 1` aur `2 2` print karta hai. **Par ye galat jawab deta hai!** Example 1 par ye `1 1` aur YES print karta hai, jabki sach `1 2` aur NO hai. Chhota slot wo slot nahi hai jo kam rokta hai: maayne ye rakhta hai ki **wo kahan khatam hota hai**. **Seekh: jo greedy sahi sunta hai wo ek andaza hai. Bharosa karne se pehle use chhote inputs par brute ke against test karo.**

### Brute force

Brute force dono kaam sabse seedhe tareeke se karta hai:

```
shortest first, literally:
    repeat: among the requests that are not booked and overlap nothing booked,
            pick the shortest (ties: smaller l); stop if there is none; book it
best, by trying everything:
    for every subset of the requests: if no 2 of them overlap, best = max(best, its size)
```

Pehla hissa rule apne hi shabdon me hai. Doosra hissa saare `2^n` subsets try karta hai. Dono saaf sahi hain. Par Time complexity `O(2^n · n^2)` hai: `n = 20` ke liye ye lagbhag `4 · 10^8` steps hai, aur `n = 4 · 10^4` ke liye subsets ki ginti me 12000 se zyada digits hain. Solution ki tarah bekaar, aur `n ≤ 10` wale tests ke liye referee ki tarah perfect.

### Optimal

Hume 2 fast tukde chahiye.

**Tukda 1: sahi maximum, end time se.** Slots ko `r` se sort karo. `last` rakho, pichhle liye gaye slot ka end, 0 se shuru. Order me har slot ke liye: agar `l ≥ last`, use lo aur `last = r` karo.

Ye sahi kyun hai? Us slot ko dekho jo sabse pehle khatam hota hai, use `F` kaho. Koi bhi best plan lo, aur uska wo slot dekho jo sabse pehle khatam hota hai, use `X` kaho. `F` `X` se baad me khatam nahi hota. Plan me `X` ki jagah `F` rakh do. Kya kuch tootta hai? Plan ka har doosra slot `X` ke end par ya uske baad shuru hota hai (wo `X` se overlap nahi karte, aur `X` se baad me khatam hote hain, to wo uske end par ya baad shuru hote hain), to wo `F` ke end par ya baad bhi shuru hote hain, jo pehle hai. To plan valid rehta hai aur size wahi rehta hai. **To ek best plan hai jo `F` leta hai.** `F` aur usse overlap karne wale har slot ko hatao, aur bache hue par wahi argument dohrao. Loop theek yahi karta hai. Ye exchange argument hai, aur yahi wajah hai ki end time wala greedy textbook jawab hai.

Strict aur non-strict signs dekho. Slot pichhle wale ke saath chal sakta hai jab `l ≥ last`, `l > last` nahi, kyunki chhoona allowed hai.

**Tukda 2: shortest first, fast.** Rule kehta hai: slots ko (lambai, `l`) ke order me dekho aur har wo book karo jo kisi booked se overlap nahi karta. Booked slots ki saadi list se har check O(n) hota hai, to kul O(n^2), `4 · 10^4` slots ke liye lagbhag `1.6 · 10^9` steps. Bahut dheema.

Booked slots kabhi ek doosre se overlap nahi karte. To agar hum unhe start se sort karein, to wo end se bhi sorted hain. Ab naya slot `[l, r)` lo. Kaunse booked slots isse overlap kar sakte hain? Sirf wo jo `r` se pehle shuru hote hain (jo slot `r` par ya baad shuru hota hai wo `[l, r)` ke saath koi minute share nahi kar sakta). Unme se **sabse bade start** wale ka end bhi sabse bada hai. Agar wo bhi `l` par ya pehle khatam hota hai, to baaki sab bhi, aur naya slot free hai. Agar wo `l` ke baad khatam hota hai, to wo overlap karta hai.

To 1 lookup kaafi hai: **`r` se neeche sabse bade start wala booked slot**. Booked slots ko start se end tak ke ordered map me rakho:

- C++: `auto it = taken.lower_bound(r);` pehla booked start `≥ r` deta hai. Agar `it` `begin()` nahi hai, to `prev(it)` `r` se neeche sabse bade start wala booked slot hai. Slot free hai agar aisa koi nahi hai, ya agar `prev(it)->second ≤ l`.
- Java: `taken.lowerEntry(r)` theek `r` se neeche sabse badi key wali entry deta hai, ya `null`.

2 booked slots kabhi same start share nahi karte (wo overlap karte), to start key ki tarah chalta hai. Har lookup aur har insert O(log n) hai.

Sorted order me scan rule ke barabar kyun hai? Rule requests ko ek fixed order me dekhta hai aur sirf bookings jodta hai. Mana hui request mana hi rehti hai, kyunki booked slots ka set sirf badhta hai. To (lambai, `l`) order me 1 pass theek wahi karta hai jo rule kehta hai.

Example 1 par Tukda 1 chalao: `r` se sorted ye `[0, 5)`, `[4, 6)`, `[5, 10)` hai. `[0, 5)`: `0 ≥ 0`, lo, `last = 5`. `[4, 6)`: `4 ≥ 5`? Nahi. `[5, 10)`: `5 ≥ 5`, lo. `best = 2`. Aur Tukda 2 sirf `[4, 6)` book karta hai, to output `1 2` aur NO hai.

### Stress test ise kaise pakadta hai

Yahan ke lubhaane wale programs sahi wale se 1 chhota badlaav door hain, aur har ek saare 3 samples pass karta hai:

- **(A) Rule par bharosa.** `g` ko maximum ki tarah bhi print karo, hamesha YES.
- **(B) Closed ends.** Chhoote slots ko overlap maano: jahan `>` hona chahiye wahan `>=`, jahan `lower_bound` hona chahiye wahan `upper_bound`.
- **(C) Maximum ke liye start wala greedy.** `r` ki jagah `l` se sort karo.
- **(D) Sirf agla booked start check karo.** Pehla booked slot dhoondho jo `l` par ya baad shuru hota hai, aur wo bhool jao jo `l` se pehle shuru hua aur ab bhi chal raha hai.

Contest judge sirf WA dikhata hai. Stress test **input** dikhata hai. Iske 3 hisse hain: brute (upar ke 2 seedhe hisse), wo fast solution jis par shak hai, aur seed wale chhote random inputs ka generator. Phir ek loop unhe compare karta hai. Ye raha poora program C++ me, version (A) `fast` ki tarah:

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef pair<long long, long long> Slot;

bool overlap(Slot a, Slot b) { return max(a.first, b.first) < min(a.second, b.second); }

// brute: Raju's rule done literally, and the maximum by trying every set of slots
pair<int, int> brute(const vector<Slot> &s) {
    int n = s.size();
    vector<Slot> chosen;
    vector<bool> used(n, false);
    while (true) {
        int pick = -1;
        for (int i = 0; i < n; i++) {
            bool free = !used[i];
            for (Slot c : chosen) if (overlap(s[i], c)) free = false;
            if (!free) continue;
            if (pick == -1 || make_pair(s[i].second - s[i].first, s[i].first) < make_pair(s[pick].second - s[pick].first, s[pick].first)) pick = i;
        }
        if (pick == -1) break;
        used[pick] = true;
        chosen.push_back(s[pick]);
    }
    int best = 0;
    for (int mask = 0; mask < (1 << n); mask++) {
        bool ok = true;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < i; j++)
                if ((mask >> i & 1) && (mask >> j & 1) && overlap(s[i], s[j])) ok = false;
        if (ok) best = max(best, __builtin_popcount(mask));
    }
    return {(int)chosen.size(), best};
}

// fast: the solution under test (here: shortest first is trusted as the maximum)
int shortestFirst(vector<Slot> s) {
    sort(s.begin(), s.end(), [](Slot a, Slot b) {
        return make_pair(a.second - a.first, a.first) < make_pair(b.second - b.first, b.first);
    });
    map<long long, long long> taken;   // start -> end
    int g = 0;
    for (auto [l, r] : s) {
        auto it = taken.lower_bound(r);
        if (it != taken.begin() && prev(it)->second > l) continue;
        taken[l] = r;
        g++;
    }
    return g;
}

pair<int, int> fast(const vector<Slot> &s) {
    int g = shortestFirst(s);
    return {g, g};
}

int main() {
    for (int seed = 1; seed <= 100000; seed++) {
        mt19937 rng(seed);
        int n = 1 + rng() % 6;
        vector<Slot> s(n);
        for (auto &x : s) {
            x.first = rng() % 20;
            x.second = x.first + 1 + rng() % 8;
        }
        pair<int, int> want = brute(s), got = fast(s);
        if (want != got) {
            printf("seed %d\n%d\n", seed, n);
            for (auto x : s) printf("%lld %lld\n", x.first, x.second);
            printf("brute %d %d, fast %d %d\n", want.first, want.second, got.first, got.second);
            return 0;
        }
    }
    printf("no difference in 100000 tests\n");
}
```

Aur wahi program Java me, `java.util.Random` aur seed ke saath:

```java
import java.util.*;

public class Main {
    static boolean overlap(long[] a, long[] b) { return Math.max(a[0], b[0]) < Math.min(a[1], b[1]); }

    // brute: Raju's rule done literally, and the maximum by trying every set of slots
    static int[] brute(long[][] s) {
        int n = s.length;
        List<long[]> chosen = new ArrayList<>();
        boolean[] used = new boolean[n];
        while (true) {
            int pick = -1;
            for (int i = 0; i < n; i++) {
                boolean free = !used[i];
                for (long[] c : chosen) if (overlap(s[i], c)) free = false;
                if (!free) continue;
                long li = s[i][1] - s[i][0];
                if (pick == -1 || li < s[pick][1] - s[pick][0] || (li == s[pick][1] - s[pick][0] && s[i][0] < s[pick][0])) pick = i;
            }
            if (pick == -1) break;
            used[pick] = true;
            chosen.add(s[pick]);
        }
        int best = 0;
        for (int mask = 0; mask < (1 << n); mask++) {
            boolean ok = true;
            for (int i = 0; i < n; i++)
                for (int j = 0; j < i; j++)
                    if ((mask >> i & 1) == 1 && (mask >> j & 1) == 1 && overlap(s[i], s[j])) ok = false;
            if (ok) best = Math.max(best, Integer.bitCount(mask));
        }
        return new int[] {chosen.size(), best};
    }

    // fast: the solution under test (here: shortest first is trusted as the maximum)
    static int shortestFirst(long[][] s0) {
        long[][] s = s0.clone();
        Arrays.sort(s, (a, b) -> a[1] - a[0] != b[1] - b[0] ? Long.compare(a[1] - a[0], b[1] - b[0]) : Long.compare(a[0], b[0]));
        TreeMap<Long, Long> taken = new TreeMap<>();   // start -> end
        int g = 0;
        for (long[] x : s) {
            Map.Entry<Long, Long> before = taken.lowerEntry(x[1]);
            if (before != null && before.getValue() > x[0]) continue;
            taken.put(x[0], x[1]);
            g++;
        }
        return g;
    }

    static int[] fast(long[][] s) {
        int g = shortestFirst(s);
        return new int[] {g, g};
    }

    public static void main(String[] args) {
        for (int seed = 1; seed <= 100000; seed++) {
            Random rng = new Random(seed);
            int n = 1 + rng.nextInt(6);
            long[][] s = new long[n][];
            for (int i = 0; i < n; i++) {
                long l = rng.nextInt(20);
                s[i] = new long[] {l, l + 1 + rng.nextInt(8)};
            }
            int[] want = brute(s), got = fast(s);
            if (want[0] != got[0] || want[1] != got[1]) {
                System.out.printf("seed %d%n%d%n", seed, n);
                for (long[] x : s) System.out.printf("%d %d%n", x[0], x[1]);
                System.out.printf("brute %d %d, fast %d %d%n", want[0], want[1], got[0], got[1]);
                return;
            }
        }
        System.out.println("no difference in 100000 tests");
    }
}
```

Generator jaan boojh kar chhota hai: zyada se zyada 6 slots, starts 20 se neeche, lambai 1 se 8. Itne kam minutes me random slots aksar overlap karte hain, chhoote hain, ek doosre ke andar aate hain aur dohraate hain, jo theek wahi cases hain jahan lubhaane wale versions alag hote hain. Aur 6 slots matlab zyada se zyada 64 subsets, to brute turant chalta hai.

**(A) ke liye loop kya dhoondhta hai.** C++ loop seed 66 par rukta hai:

```
seed 66
5
12 20
3 6
13 21
6 12
11 14
brute 2 3, fast 2 2
```

Java loop seed 81 par rukta hai, 6 slots aur usi tarah ke failure ke saath: brute `2 3`, fast `2 2`. **C++ wale ko shrink karo.** Slots 1 at a time hatao aur hatana tabhi rakho jab 2 programs ab bhi alag hon. `[13, 21)` hatane par failure rehta hai. `[3, 6)` hatane par bhi: ab rule sirf `[11, 14)` book karta hai, aur best `[6, 12)` aur `[12, 20)` hai. Aur kuch nahi hat sakta. Times neeche le jao: `[0, 6)`, `[5, 8)`, `[6, 14)`, aur gol karo: `[0, 5)`, `[4, 6)`, `[5, 10)`. Ye Example 1 hai: 2 lambe slots ke beech chhota slot. Ab bug code me nahi balki idea me hai: fix ye hai ki maximum end time wale greedy se nikaalo.

**Failure kitna kam hota hai?** Loop ko rokne ki jagah saare 100000 seeds chalne do aur gino: version (A) unme se 1262 par fail hota hai, lagbhag 80 me 1 test. Itni kam dikhne wali shape ko kuch haath se bane tests aasaani se miss kar sakte hain, par ek loop jo har second hazaaron tests chalata hai, nahi. Ulta, jo loop 100000 tests chala kar kuch nahi dhoondhta wo achha saboot hai, proof nahi: ho sakta hai generator kabhi wo shape banaye hi nahi jo code todti hai. Ye raha ek tez example. Agar har slot ki lambai same hai, to shortest first sirf `l` se sort karta hai, aur 1 lambai ke slots ke liye start ka order end ka order hai, to tab rule theek end time wala greedy hai aur hamesha optimal. Jo generator sirf lambai 3 ke slots banata, wo hamesha chalta rehta aur kabhi (A) nahi dhoondhta. **Generator me input ka har dimension badlo: sizes, lambaiyaan, positions, repeats.**

**(B) ke liye loop kya dhoondhta hai.** Closed-end version ko `fast` banane par C++ loop seed 3 par rukta hai: slots `8 10`, `7 8`, `0 1`, `5 11`, `19 22`, brute `4 4`, fast `3 3`. Java me bhi ye seed 3 par rukta hai, `0 1`, `1 2`, `2 9` ke saath: brute `3 3`, fast `2 2`. Shrink: slots `7 8` aur `8 10` minute 8 par chhoote hain, aur closed version dono book nahi kar sakta. Sabse chhota failing test `[0, 5)` aur `[5, 9)` hai: brute `2 2`, fast `1 1`. Fix: overlap `max(l) < min(r)` hai, to slot free hai jab booked end `≤ l` ho, aur end wala greedy slot leta hai jab `l ≥ last`.

**(C) ke liye loop kya dhoondhta hai.** C++ loop phir seed 3 par, unhi 5 slots par, rukta hai: brute `4 4`, fast `4 3`. Java me seed 14. Shrink: `[5, 11)` pehle shuru hota hai aur `[7, 8)` aur `[8, 10)` ko rokta hai. Sabse chhota failing test `[0, 10)`, `[1, 2)`, `[3, 4)` hai: brute `2 2`, fast `2 1`. Fix: start se nahi, end se sort karo.

**(D) ke liye loop kya dhoondhta hai.** C++ loop seed 8 par rukta hai: `8 10`, `9 15`, `6 7`, `15 16`, brute `3 3`, fast `4 3`. Rule `[8, 10)` book karta hai, aur baad me `[9, 15)` sirf 9 ya baad shuru hone wale booked slots ke against check hota hai; use `[15, 16)` milta hai, jo 15 se, yaani `[9, 15)` ke end se, pehle shuru nahi hota, to wo `[9, 15)` ko `[8, 10)` ke upar book kar deta hai. Java me seed 2, jahan fast count 4 hai sahi 2 ke saamne. Sabse chhota failing test `[0, 2)`, `[1, 3)` hai: brute `1 1`, fast `2 1`. Fix: **`r` se neeche** sabse bade start wala booked slot dekho, jo baayein taraf se `[l, r)` me ghus sakta hai.

> **Note:** Dhyaan do ki (D) ne `g` ko **bada** bana diya, `best` se bhi bada. Sahi program me aisa ho hi nahi sakta, kyunki rule ek valid set book karta hai. Apne code ke andar ek sasta check, `assert(g <= best)`, (D) ko pehle hi random test par pakad leta. Jaane hue facts ko assert karna doosri tarah ka stress test hai.

## Code likho

Code se pehle sanity checks:

- Kya shortest first ka order (lambai, phir `l`) hai, lambai `r - l` ke saath?
- Kya free check **`r` se neeche** sabse bade start wala booked slot use karta hai, aur free ke liye test `end ≤ l` hai?
- Kya maximum `r` se sorted hai, `l ≥ last` ke saath aur `last` 0 se shuru?
- Kya 2 sorts copies par hue hain, ya sahi order me, taaki 1 sort doosre ko kharab na kare?
- Kya output theek line 1 par `g best` aur line 2 par `YES` ya `NO` hai?

**C++.**

```cpp
// shortest first
sort(order.begin(), order.end(), byLengthThenStart);
map<long long, long long> taken;   // start -> end of every taken slot
int g = 0;
for (auto [l, r] : order) {
    auto it = taken.lower_bound(r);
    if (it != taken.begin() && prev(it)->second > l) continue;   // overlaps
    taken[l] = r;
    g++;
}
// the true maximum
sort(slots.begin(), slots.end(), byEnd);
int best = 0;
long long last = 0;
for (auto [l, r] : slots)
    if (l >= last) { best++; last = r; }
```

**Java.**

```java
// shortest first
Arrays.sort(order, byLengthThenStart);
TreeMap<Long, Long> taken = new TreeMap<>();   // start -> end of every taken slot
int g = 0;
for (long[] s : order) {
    Map.Entry<Long, Long> before = taken.lowerEntry(s[1]);
    if (before != null && before.getValue() > s[0]) continue;   // overlaps
    taken.put(s[0], s[1]);
    g++;
}
// the true maximum
Arrays.sort(slots, byEnd);
int best = 0;
long last = 0;
for (long[] s : slots)
    if (s[0] >= last) { best++; last = s[1]; }
```

Java me `TreeMap<Long, Long>` boxed numbers rakhta hai. `before.getValue() > s[0]` unbox karke values compare karta hai, jo theek hai. 2 boxed `Long` objects ko `==` se compare karna references compare karta, aur wo bug chhote tests pass karta hai (chhoti values cached hoti hain) aur bade tests par fail hota hai: ek aur wajah ki sirf unboxed values par `>` aur `<` se compare karo.

[[code-tabs]]

C++ aur Java references upar ke snippets hain, input aur output ke saath. Python reference booked starts aur ends ko 2 sorted lists me rakhta hai aur position `bisect_left(starts, r)` se dhoondhta hai; Python list me insert O(n) ka padta hai, par zyada se zyada `4 · 10^4` slots ke saath wo ek tez memory move hai aur limit se bahut neeche rehta hai. C aur JavaScript versions yahi binary search aur array insert ke saath karte hain.

## Jaancho aur seekho

Sample 1 par code chalao. Pehle shortest first book aur mana karta hai, phir end time wala greedy sach ginta hai.

[[visual:shortest-first-dry-run]]

Shortest first `[3, 5)` aur `[7, 9)` book karta hai aur `[1, 4)` aur `[5, 8)` ko mana karta hai. End time se `[1, 4)` liya jaata hai, phir `[5, 8)`, jo 4 ke baad shuru hota hai. Dono counts 2 hain, to output `2 2` aur YES hai.

**Time complexity:** `n` slots ke 2 sorts, O(n log n), plus `n` map lookups aur zyada se zyada `n` inserts, O(n log n). Kul O(n log n), `n = 4 · 10^4` ke liye lagbhag `10^6` steps. Brute force `2^n` subsets try karta hai.

**Space complexity:** copies aur map ke liye O(n).

Dilchasp observations:

- **Greedy ko proof ya counterexample chahiye.** Shortest first ka 3-slot counterexample hai; end time wale greedy ka exchange-argument proof hai. Chhote random tests counterexample seconds me dhoondh lete hain.
- **2 results ka ek order hai.** Hamesha `g ≤ best`. Jo program `g > best` print kare wo galat hai, brute ki zaroorat nahi.
- **Bina overlap ke slots start se sorted hon to end se bhi sorted hain.** Isiliye overlap check ke liye 1 padosi kaafi hai.
- **Chhoona intervals ka classic off-by-one hai.** `[l, r)` rule ko simple banata hai: free jab `end ≤ l`.
- **Samples meharbaani se chune gaye the.** Teeno 3 par rule optimal hai, to wo andaze ko sach se alag nahi kar sakte.

Humne ise kaise test kiya:

- Brute, seedha rule plus saare subsets, ne 14 tak slots wala har chhota test check kiya.
- "Lamba, beech me chhota, lamba" ke blocks shortest first ko lagbhag 3 me 1 se harwaate hain aur version (A) ko poore size par pakadte hain, ek test samet jahan `g` 13333 hai aur `best` 26666.
- Chhoote slots ki chains closed ends ko pakadti hain.
- Kai chhote slots ke upar 1 lamba slot start wale greedy ko pakadta hai.
- Chhote slots jinke andar ek lamba slot shuru hota hai, sirf agla start check karne ko pakadte hain.
- `4 · 10^4` slots subsets par kisi bhi search ko pakadte hain.

Common galtiyaan:

- Shortest first ki ginti ko maximum ki tarah print karna.
- `[l, r)` ko `[l, r]` maanna, jisse chhoote slots takraate hain.
- Maximum ke liye start se, ya lambai se, sort karna.
- Sirf `l` ke baad wala booked slot check karna, pehle wala nahi.
- Same array ko do baar sort karna aur doosre tukde ke liye zaroori order kho dena.

Interview follow-ups:

- **Best plan kaunse slots book karta hai?** Unhe end-time loop me rakh lo. Koi bhi best plan chalta hai; greedy sabse pehle end wala deta hai.
- **Agar har gig ki fees alag ho aur Raju sabse zyada paisa chahe?** Tab end time wala greedy fail hota hai. End se sort karo aur DP use karo: `best[i] = max(best[i - 1], fee[i] + best[j])`, jahan `j` `l[i]` par ya pehle khatam hone wala aakhri slot hai, binary search se mila.
- **Agar band 2 groups me bant sake?** Tab 2 gigs overlap kar sakte hain. End se sort karo aur har slot us group ko do jiska aakhri end `l` par ya pehle wala sabse late end hai.
- **Kya shortest first se behtar koi rule hai jo phir bhi simple ho?** "Sabse kam overlaps pehle" smart lagta hai aur uske bhi counterexamples hain. Sirf end time ke saath proof aata hai. Kisi bhi rule ke liye pata lagaane ka tareeka stress test hai.

**Revision card:** maximum = `r` se sort, lo jab `l ≥ last`; shortest first = (`r - l`, `l`) se sort, start se end ka ordered map, free jab `r` se neeche sabse bade start wala booked slot `≤ l` par khatam ho; `g ≤ best`; counterexample `[0, 5)`, `[4, 6)`, `[5, 10)`.

**Jo greedy sahi sunta hai wo tab tak andaza hai jab tak wo kuch hazaar random chhote inputs par brute se bach na jaaye; jab wo fail ho, input ko chhota karo aur uske andar wajah padho.**
