## Samasya

**`n` readings `a[1..n]` di hain. Tay karo ki unme se theek 1 chhodne par baaki strictly increasing banti hain ya nahi. Kaam karne wali sabse chhoti position `k` ke saath `YES k` print karo, ya `NO`.**

```
Input:
7
2 4 6 3 8 9 11

Output:
YES 4
```

Log 6 tak badhta hai aur phir 3 par gir jaata hai. 6 chhodne par `2 4 3 8 9 11` milta hai, jo ab bhi girta hai. 3 chhodne par `2 4 6 8 9 11` milta hai, jo poora chadhta hai. To position 4 kaam karti hai, aur sirf wahi.

Stress-testing chapter me is problem ka khaas kirdaar hai: isme **4 lalchaane wale shortcuts** hain, aur har ek saare 3 samples pass karta hai. Hum har shortcut se milenge, dekhenge ki wo sahi kyun lagta hai, aur phir ek chhota random-test program har ek ke liye failing log dhoondhega, zyaadatar apni bilkul pehli koshish me.

## Samasya samjho

Turant code par mat koodo. Jis haan/na sawaal ke saath "sabse chhoti position" judi ho, use aadha padhna aasan hai.

Statement ke **4 hisse** hain:

- **Readings:** `a[1..n]`, odometer ki values. Ye repeat ho sakti hain, aur log kahin bhi neeche ja sakta hai.
- **Strictly increasing:** har reading apne se pehle wali se **badi** hai. **Lagaatar barabar readings allowed nahi.** To `3 5 5 8` strictly increasing nahi hai.
- **Theek 1 removal:** hume 1 reading chhodni hi hai, **chahe log pehle se sahi ho.** Hum 0 nahi chhod sakte aur 2 nahi chhod sakte.
- **Jawab:** `YES k` jahan `k` wo **sabse chhoti** position hai jiska removal kaam kare, ya `NO`.

Niyamon se 2 chhote cases nikalte hain, aur kisi bhi code se pehle inhe likh lena chahiye:

- **Sahi log:** koi bhi reading hatao, log sahi rehta hai, to har position kaam karti hai aur jawab `YES 1` hai.
- **2 readings ka log:** removal ke baad 1 reading bachti hai, aur akeli 1 reading strictly increasing hai. To jawab hamesha `YES 1` hai, `5 5` ya `9 3` ke liye bhi.

> **Note:** Jab output "kaam karne wali sabse chhoti position" maange, interviewer se poochho ki positions 1-based hain ya nahi aur jab har position kaam kare to kya print karna hai. Yahan wo 1-based hain, aur "har position kaam karti hai" ka matlab `YES 1` hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and a[1..n] -> find where the log first goes wrong -> try the few removals that could fix it -> print YES k or NO
```

### Input ke sawaal

- Kitni readings? **2 se 10^5 tak.**
- Reading kitni badi? **1 se 10^9 tak.** Har value `int` me aati hai, par aaraam ke liye hum `long long` / `long` rakhte hain.
- Kya readings repeat ho sakti hain? **Haan,** aur lagaatar repeat ek bad place hai.
- Kya log sorted hai? **Zaroori nahi.** Poora sawaal yahi hai.

### Output ke sawaal

- Kya print hota hai? **1 line:** `YES k` ya `NO`.
- Kai kaam karein to kaunsa `k`? **Sabse chhota.**
- Kya `k` `n` ho sakta hai? **Haan,** jab fix aakhri reading chhodna ho.
- Kya `n = 2` ke liye `NO` ho sakta hai? **Nahi,** jaisa upar dekha.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** Sample 1, `2 4 6 3 8 9 11` → `YES 4`.

**Kyun ye example?** Isme theek 1 giraav hai, aur uske aas-paas ki 2 readings me se sirf 1 ja sakti hai: baad wali.

**Example 2:** Sample 2, `3 1 4 1 5` → `NO`.

**Kyun ye example?** Log do baar girta hai, `3 1` par aur `4 1` par. 1 removal log ko sirf 1 position ke aas-paas badalta hai, to itni door ke 2 giraav theek nahi kar sakta.

**Example 3:** Sample 3, `10 20 30 40` → `YES 1`.

**Kyun ye example?** Log pehle se sahi hai, aur "theek 1 removal" ka niyam phir bhi laagu hai. Har position kaam karti hai, to 1 print hota hai.

**Example 4:** `1 5 3 4` → `YES 2`.

**Kyun ye example?** Giraav `5 3` hai, par is baar gunahgaar **pehli** reading hai, 5. 3 chhodne par `1 5 4` milta hai, ab bhi giraav. 5 chhodne par `1 3 4` milta hai. Ek bhi sample aisa nahi dikhta.

**Example 5:** `5 6 1 2` → `NO`.

**Kyun ye example?** Isme sirf 1 giraav hai, `6 1`, phir bhi koi removal use theek nahi karta. 6 chhodne par `5 1 2`; 1 chhodne par `5 6 2`. "Sirf 1 giraav" ka matlab "theek ho sakta hai" nahi.

**Example 6:** `1 3 3 5` → `YES 2`.

**Kyun ye example?** Bad place 2 barabar readings hain. Koi bhi 3 chhodo, kaam karta hai, to positions 2 aur 3 dono kaam karti hain, aur sabse chhoti, 2, print honi chahiye.

Chalo position 1 se shuru karte hain aur Example 1 seedhe tareeke se karte hain: har position baari-baari chhodo aur baaki check karo.

- Position 1 chhodo (2): `4 6 3 8 9 11`. 6 phir 3 girta hai. Nahi.
- Position 2 chhodo (4): `2 6 3 8 9 11`. 6 phir 3 girta hai. Nahi.
- Position 3 chhodo (6): `2 4 3 8 9 11`. 4 phir 3 girta hai. Nahi.
- Position 4 chhodo (3): `2 4 6 8 9 11`. Poora chadhta hai. **Haan**, yahin ruko: ye kaam karne wali sabse chhoti position hai.

Observations:

- **Bad place wo `i` kaho jahan `a[i] ≥ a[i + 1]`.** Log strictly increasing theek tab hai jab usme koi bad place na ho. `≥` par dhyaan do: barabar joda bura hai.
- **Pehla bad place `i` dekho.** Agar hum `a[i]` aur `a[i + 1]` ke alaawa koi bhi reading chhodein, to ye dono rehti hain, ab bhi bagal-bagal, to ye bad place rehta hai. **To sirf positions `i` aur `i + 1` (0-based) kaam kar sakti hain.**
- **Pehle bad place se pehle sab theek hai,** "pehla" ki definition se. Uske baad sab anjaana hai: aur bad places ho sakte hain.
- **Sabse chhoti position:** 2 candidates me `i` pehle aata hai. To pehle `i` aazmao, aur sirf uske fail hone par `i + 1`.

Wahi aakhri observation poora tareeka hai. Par pehle, shortcuts.

**Galat raasta 1: hamesha baad wali hatao.** "Giraav us chhote number se hai jo bahut jaldi aa gaya, to `a[i + 1]` hatao." Sample 1 par ye 3 hatata hai: sahi. Sample 2 par ye pehla 1 hatata hai, `3 4 1 5` milta hai, ab bhi bura, NO print karta hai: sahi. Sample 3 par koi bad place nahi: `YES 1`, sahi. **Lekin ye galat jawab hai** Example 4 par: ye 3 hatata hai, `1 5 4` milta hai, aur NO print karta hai, jabki 5 hatana kaam karta hai. Aur Example 6 par ye `YES 2` ki jagah `YES 3` print karta hai. **Seekh: jab 2 candidates hon, dono aazmao. Kaun "aksar" gunahgaar hota hai, aisa andaaza bas andaaza hai, aur samples andaaze aur proof me fark nahi bata sakte.**

**Galat raasta 2: bad places gino.** "1 removal 1 bad place theek kar sakta hai. To 0 bad places `YES 1` hai, 1 bad place YES hai, aur 2 ya zyada NO." Samples: 1 bad place, `YES 4` (baad wali position ke saath); 2 bad places, NO; 0, `YES 1`. Sab pass. **Lekin ye galat jawab hai** Example 5, `5 6 1 2` par: 1 bad place, to ye YES kehta hai, par koi removal kaam nahi karta. Niyam ka pehla aadha sach hai: 2 ya zyada bad places kabhi theek nahi ho sakte (neeche saabit karte hain). Doosra aadha galat hai: 1 bad place ko aisa removal chahiye ho sakta hai jo naya bad place bana de. **Seekh: ginti batati hai kitni dikkatein hain, ye nahi ki fix kaam karta hai. Fix check karo.**

**Galat raasta 3: `≥` ki jagah `>`.** Sahi tareeka, par bad place `a[i] > a[i + 1]` likha hai, jaise "log neeche jaata hai". Samples me barabar readings nahi hain, to ye pass hota hai. **Lekin ye galat jawab hai** `3 3 3` par: ise koi bad place nahi dikhta aur ye `YES 1` print karta hai, jabki `3 3` strictly increasing nahi. **Seekh: "strictly increasing" `≥` par fail hota hai, `>` par nahi. "Strictly" shabd ko comparison me padho.**

**Galat raasta 4: sirf padosi check karo, aur sire bhool jao.** Ek chatur shortcut: theek 1 bad place `i` ke saath, `a[i]` hatana kaam karta hai agar `a[i - 1] < a[i + 1]`, aur `a[i + 1]` hatana kaam karta hai agar `a[i] < a[i + 2]`, kyunki baaki har joda pehle se theek hai. Ye sahi hai. Par array ke bahar padhne se bachne ke liye ise `i - 1 >= 0 && a[i - 1] < a[i + 1]` likha gaya. Jab `i = 0` ho, check false hai, aur code maan leta hai ki `a[0]` hatana fail hota hai. **Lekin wo kaam karta hai!** Pehle kuch na ho to pehli reading hatane se bas bura joda chala jaata hai. `5 1 2 3` par ye `YES 1` ki jagah NO print karta hai. Doosre sire par wahi chook `2 3 4 1` par `YES 4` ki jagah NO print karwaati hai. **Seekh: jab check me padosi na ho, tay karo ki sawaal ke liye "koi padosi nahi" ka matlab kya hai. Yahan iska matlab "hamesha theek" hai, "kabhi theek nahi" nahi.**

### Brute force

Seedha tareeka upar wala haath ka hisaab hai: baayein se har position chhodo, aur baaki check karo.

```
for j = 1 .. n:
    if the log without position j is strictly increasing:
        print "YES", j and stop
print "NO"
```

Ye saaf taur par sahi hai. Ye har position aazmaata hai, badhte kram me, to jo pehli kaam kare wahi sabse chhoti hai. Check `≤` ko fail maanta hai, to barabar readings sambhal jaati hain. Pehli aur aakhri position baaki sab jaisi treat hoti hain. Isme galat karne ko koi shortcut nahi, aur yahi ise hamare stress test ka referee banata hai.

Ye kitna dheema hai? Har check `n - 1` readings tak chalta hai, aur `n` positions hain: `n = 10^5` ke liye lagbhag `n^2 = 10^10` steps tak. Scan pehle giraav par jaldi ruk sakta hai, to jab dikkat shuru ke paas ho tab ye tez hai. Jab akeli dikkat ant ke paas ho, har scan lagbhag poora log chalta hai. Hamara C++ version un tests par 6 se 8 second leta hai, 1 second ki limit ke saamne.

### Optimal

Observations use karo:

```
find the first i (0-based) with a[i] >= a[i + 1]
if there is none: print "YES 1"
else if the log without position i is strictly increasing: print "YES", i + 1
else if the log without position i + 1 is strictly increasing: print "YES", i + 2
else: print "NO"
```

Log ke zyada se zyada 3 scans: 1 bad place dhoondhne ke liye aur 2 checks. O(n).

Chalo Example 1 chalaate hain, `2 4 6 3 8 9 11` (scan me 0-based positions, jawab me 1-based):

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| a[i] | 2 | 4 | 6 | 3 | 8 | 9 | 11 |

- `i = 0`: 2 < 4, theek.
- `i = 1`: 4 < 6, theek.
- `i = 2`: 6 ≥ 3. **Pehla bad place, `bad = 2`.**
- Index 2 chhodkar aazmao (position 3, 6): baaki `2 4 3 ...` hai, aur 4 phir 3 fail hota hai.
- Index 3 chhodkar aazmao (position 4, 3): baaki `2 4 6 8 9 11` hai, sab theek. **`YES 4`.**

Aur Example 4, `1 5 3 4`: pehla bad place index 1 par hai (5 ≥ 3). Index 1 chhodne par `1 3 4`, theek, to jawab `YES 2` hai, aur hum index 2 aazmaate bhi nahi. Example 5, `5 6 1 2`: bad place index 1 par (6 ≥ 1); index 1 ke bina `5 1 2` fail; index 2 ke bina `5 6 2` fail; `NO`. Example 6, `1 3 3 5`: bad place index 1 par (3 ≥ 3); index 1 ke bina `1 3 5` kaam karta hai; `YES 2`.

**2 bad places 1 removal se kabhi theek kyun nahi hote?** `a[j]` hatane se `j` ko chhoone wale 2 jode mit jaate hain, `(j - 1, j)` aur `(j, j + 1)`, aur 1 naya joda banta hai, `(j - 1, j + 1)`. Baaki har joda rehta hai. To 2 bad places tabhi dono mit sakte hain jab dono `j` ko chhoone wale jode hon: `a[j - 1] ≥ a[j]` aur `a[j] ≥ a[j + 1]`. Par tab `a[j - 1] ≥ a[j + 1]`, aur naya joda bura hai. Dono haalat me ek bad place bach jaata hai. Hamare tareeke ko is baat ki zaroorat nahi (wo removal ke baad poora log check karta hai), par ye samjhaata hai ki Sample 2 NO kyun hai aur ginti wala shortcut "2 ya zyada" par sahi kyun hai.

> **Note:** Tareeka har removal ke baad **poora** log check karta hai, sirf padosi nahi. Isme 2 extra scans lagte hain, par edge-case galti ka har mauka khatam ho jaata hai: girne ke liye koi `i - 1` ya `i + 2` nahi. Jab poora check sasta ho, use chatur local check se behtar maano.

**C++.**

```cpp
int bad = -1;
for (int i = 0; i + 1 < n; i++)
    if (a[i] >= a[i + 1]) { bad = i; break; }
auto worksWithout = [&](int skip) {
    long long last = -1;   // every reading is at least 1
    for (int k = 0; k < n; k++) {
        if (k == skip) continue;
        if (a[k] <= last) return false;
        last = a[k];
    }
    return true;
};
if (bad == -1) cout << "YES 1\n";
else if (worksWithout(bad)) cout << "YES " << bad + 1 << '\n';
else if (worksWithout(bad + 1)) cout << "YES " << bad + 2 << '\n';
else cout << "NO\n";
```

**Java.**

```java
int bad = -1;
for (int i = 0; i + 1 < n; i++)
    if (a[i] >= a[i + 1]) { bad = i; break; }
String out;
if (bad == -1) out = "YES 1";
else if (worksWithout(a, bad)) out = "YES " + (bad + 1);
else if (worksWithout(a, bad + 1)) out = "YES " + (bad + 2);
else out = "NO";
System.out.println(out);

// elsewhere in the class:
static boolean worksWithout(long[] a, int skip) {
    long last = -1;   // every reading is at least 1
    for (int k = 0; k < a.length; k++) {
        if (k == skip) continue;
        if (a[k] <= last) return false;
        last = a[k];
    }
    return true;
}
```

`last = -1` "abhi kuch nahi rakha" ki tarah kaam karta hai kyunki har reading kam se kam 1 hai. Agar readings koi bhi number ho sakti, to hum flag use karte ya pehli rakhi reading se shuru karte.

**Complexity ke dabbe.** Brute force O(n^2) hai. O(n) ka matlab hai constant ginti ke passes, jo hamare paas hain. Sorting wahi kram mita degi jise hum check kar rahe hain, aur hash map ke paas dhoondhne ko kuch nahi. O(n) sabse achha bhi hai, kyunki koi bhi reading buri ho sakti hai aur hume sab padhni hain.

### Stress test kaise pakadta hai

Chalo maan lo humne Examples 4 se 6 ke baare me socha hi nahi. Humne ek shortcut likha, wo samples pass kar gaya, aur judge ne Wrong Answer kaha. Ye raha stress test, **3 hisson** me:

1. **Seed wala generator:** 2 se 9 readings ke logs, har size ke 2500, har reading 1 se 5 tak random. Sirf 5 values ke saath barabar readings aur giraav har jagah hain.
2. **Ek brute force jis par bharosa ho:** baayein se har position chhodo aur baaki check karo.
3. **Compare loop:** 2 functions jawab 1 number ki tarah lautaate hain, YES ke liye position aur NO ke liye 0, aur loop pehle mismatch par rukta hai.

**Seed** dono bhashaon me wahi chhota generator hai, 64-bit wrap-around ke saath `state = state · 6364136223846793005 + 1442695040888963407`, to C++ aur Java wahi tests banate hain.

Ye raha program, pehle shortcut, "hamesha baad wali hatao", ke saath `fast` me.

```cpp
#include <bits/stdc++.h>
using namespace std;

unsigned long long state = 1;   // the seed: change it to get other tests
long long rnd(long long lo, long long hi) {
    state = state * 6364136223846793005ULL + 1442695040888963407ULL;
    return lo + (long long)((state >> 33) % (unsigned long long)(hi - lo + 1));
}

bool increasingWithout(const vector<long long>& a, int skip) {
    long long last = -1;
    for (int k = 0; k < (int)a.size(); k++) {
        if (k == skip) continue;
        if (a[k] <= last) return false;
        last = a[k];
    }
    return true;
}

int brute(const vector<long long>& a) {   // smallest 1-based position that works, 0 for NO
    for (int j = 0; j < (int)a.size(); j++)
        if (increasingWithout(a, j)) return j + 1;
    return 0;
}

int fast(const vector<long long>& a) {   // the solution under test
    int n = a.size();
    for (int i = 0; i + 1 < n; i++)
        if (a[i] >= a[i + 1]) return increasingWithout(a, i + 1) ? i + 2 : 0;
    return 1;
}

int main() {
    for (int t = 1; t <= 20000; t++) {
        int n = 2 + (t - 1) / 2500;   // 2500 tests of each size 2..9
        vector<long long> a(n);
        for (auto& x : a) x = rnd(1, 5);
        int b = brute(a), f = fast(a);
        if (b != f) {
            printf("test %d: n = %d\n", t, n);
            for (long long x : a) printf("%lld ", x);
            printf("\nbrute %d, fast %d (0 means NO)\n", b, f);
            return 0;
        }
    }
    printf("all 20000 tests agree\n");
    return 0;
}
```

Wahi program Java me:

```java
import java.util.*;

public class Main {
    static long state = 1;   // the seed: change it to get other tests
    static long rnd(long lo, long hi) {
        state = state * 6364136223846793005L + 1442695040888963407L;
        return lo + (state >>> 33) % (hi - lo + 1);
    }

    static boolean increasingWithout(long[] a, int skip) {
        long last = -1;
        for (int k = 0; k < a.length; k++) {
            if (k == skip) continue;
            if (a[k] <= last) return false;
            last = a[k];
        }
        return true;
    }

    static int brute(long[] a) {   // smallest 1-based position that works, 0 for NO
        for (int j = 0; j < a.length; j++)
            if (increasingWithout(a, j)) return j + 1;
        return 0;
    }

    static int fast(long[] a) {   // the solution under test
        int n = a.length;
        for (int i = 0; i + 1 < n; i++)
            if (a[i] >= a[i + 1]) return increasingWithout(a, i + 1) ? i + 2 : 0;
        return 1;
    }

    public static void main(String[] args) {
        for (int t = 1; t <= 20000; t++) {
            int n = 2 + (t - 1) / 2500;   // 2500 tests of each size 2..9
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = rnd(1, 5);
            int b = brute(a), f = fast(a);
            if (b != f) {
                System.out.println("test " + t + ": n = " + n);
                StringBuilder sb = new StringBuilder();
                for (long x : a) sb.append(x).append(' ');
                System.out.println(sb);
                System.out.println("brute " + b + ", fast " + f + " (0 means NO)");
                return;
            }
        }
        System.out.println("all 20000 tests agree");
    }
}
```

**Har shortcut ke liye ye kya dhoondhta hai** (seed 1; C++ aur Java wahi print karte hain):

- **Hamesha baad wali hatao.** Ye **test 1** par rukta hai: `n = 2`, readings `5 4`. Brute 1, fast 2. Bilkul pehla random log 2 readings ka giraav hai, jahan dono removals kaam karte hain aur chhoti position 1 hai. Shortcut pehli wali kabhi nahi aazmaata.
- **Bad places gino** (ginti wala niyam `fast` me daalo). Ye bhi **test 1**, `5 4`: brute 1, fast 2, usi wajah se. Maan lo hum ise akele bad place ki pehli position print karke "theek" karte hain. Phir chalao, aur loop **test 2510** par rukta hai: `n = 3`, readings `2 3 1`. Brute 3, fast 2. 1 bad place, aur pehla removal `2 1` chhodta hai. Ginti nahi bata sakti kaunsa removal kaam karta hai, ya koi karta bhi hai ya nahi.
- **`≥` ki jagah `>`.** Ye har 2 reading wala log pass karta hai (waise bhi sab `YES 1` hain) aur **test 2503** par rukta hai, 3 readings ka 3rd log: `5 1 1`. Brute 0 (NO), fast 1. Ise `5 > 1` dikhta hai, ye 5 hatata hai, aur `1 1` ko increasing maan leta hai.
- **Sire bhoolne wale padosi checks.** **Test 1**, `5 4`: brute 1, fast 0. 2 readings ke saath dono candidates sire hain, to dono checks skip hote hain aur ye NO kehta hai.
- **Sahi tareeka**, full scans ke saath index `bad` aur phir `bad + 1` aazmaana, `all 20000 tests agree` print karta hai.

**Shrinking.** Loop jo tests dhoondhta hai wo pehle se chhote hain, kyunki wo 2 readings se shuru hota hai. `5 4` ko bilkul shrink nahi kiya ja sakta, aur `2 3 1` aur `5 1 1` se koi bhi reading hatane par unka matlab khatam ho jaata hai. Jab loop kisi bade test par ruke, use aam tareeke se shrink karo: 1 reading hatao, dono functions chalao, aur jab tak wo alag rahein chhota log rakho; phir numbers chhote karo.

Dhyaan do ki samples aur stress test me kya common hai, aur kya nahi. Dono tests hain. Samples ek insaan ne chune, to wo wahi dhakte hain jiske baare me us insaan ne socha. Loop ka bilkul pehla test, `5 4`, aisa hai jise koi insaan sample ki tarah nahi chunega, kyunki wo bahut saral dikhta hai. Usne 4 me se 3 shortcuts tod diye.

> **Note:** Stress test utna hi achha hai jitna uska brute force. Brute force ko jitna ho sake saada rakho: siron ke liye koi early "if" nahi, koi ginti ki trick nahi, bas "har position aazmao aur sab check karo". Agar brute me khud bug ho, to dono programs ek galat jawab par sahmat ho sakte hain.

## Code likho

Agar 2 candidates saaf hain, to code chhota hai. Pehle sanity checks:

- Kya bad place `a[i] >= a[i + 1]` se mila, taaki barabar readings ginein?
- Kya "koi bad place nahi" `YES 1` print karta hai, `YES n` ya gayab line nahi?
- Kya position `bad` `bad + 1` se pehle aazmaayi gayi, taaki sabse chhoti kaam karne wali position jeete?
- Kya check **poora** log scan karta hai, sirf 1 index chhodkar?
- Kya jawab 1-based print hote hain (`bad + 1`, `bad + 2`)?
- Kya `n = 2` har case me `YES 1` deta hai?

**Input size ke baare me.** 10^5 tak readings. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class se padhta hai (`StringTokenizer` ke saath ek `BufferedReader`).

[[code-tabs]]

C++, Java aur Python references 2 koshishon ko candidates `bad` aur `bad + 1` par ek chhote loop ki tarah likhte hain, taaki dry run har koshish dikha sake. C aur JavaScript versions scan ko ek helper function, `increasing_without` / `increasingWithout`, me rakhte hain aur use do baar call karte hain, bilkul pseudocode jaisa. Sab `last = -1` ko "abhi kuch nahi rakha" value ki tarah use karte hain, jo safe hai kyunki har reading kam se kam 1 hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum scan ko pehle bad place par rukta dekhte hain, aur phir 2 koshishein.

[[visual:odometer-dry-run]]

Scan 2 aur 4, 4 aur 6 compare karta hai, phir 6 aur 3 paata hai. Position 3 chhodna fail hota hai, position 4 chhodna kaam karta hai, aur `YES 4` print hota hai.

**Time complexity:** O(n): pehla bad place dhoondhne ke liye 1 scan aur zyada se zyada 2 checks, har ek `n` readings ka. `n = 10^5` ke liye ye lagbhag `3 · 10^5` steps hain, brute force ke `10^10` tak ke saamne.

**Space complexity:** readings rakhne ke liye O(n). Checks O(1) extra space lete hain, kyunki wo naya array banaane ki jagah ek index chhod dete hain.

Dilchasp observations:

- **Pehla bad place `n` candidates ko 2 tak le aata hai.** Baaki sab usi ek vaakya se nikalta hai.
- **2 candidates aazmaana 1 ka andaaza lagaane se behtar hai.** Isme 1 extra scan lagta hai aur galat jawabon ka poora parivaar khatam ho jaata hai.
- **Poora check local check se behtar hai.** Local padosi check theory me sahi hai, par uske edge cases me hi bugs rehte hain.
- **"Strictly" failure test me ek `≥` hai.** Bahut si array problems ka jawab "increasing" aur "strictly increasing" ke beech badal jaata hai; padho ki tumhare paas kaunsa hai.
- **Sabse chhota failing test aksar sabse chhota mumkin input hota hai.** 4 me se 3 shortcuts `5 4` par fail hote hain, 2 readings ka log.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya.
- Aise logs jahan sirf pehli reading ja sakti hai (`1 5 3 4`, beech me bahut badi reading) aur 2 barabar readings jahan dono kaam karti hain (`1 3 3 5`) "hamesha baad wali hatao" pakadte hain.
- Bina fix wala 1 bad place (`5 6 1 2`, aur 2 increasing halves jahan doosra neecha hai) bad-place ginti pakadte hain.
- Barabar readings (`3 3 3`, `1 2 2 2 3`, aur 1 barabar jode wale lambe logs) `≥` ki jagah `>` pakadte hain.
- Pehli position par fix (`5 1 2 3`), aakhri par (`2 3 4 1`, aur 10^5 readings ka log jo sirf position `n` par theek hota hai), aur 2 readings ke logs bhoole hue sire pakadte hain.
- 10^5 readings jinki akeli dikkat aakhri 5 me hai O(n^2) brute force pakadti hain.

Aam galtiyan:

- Bad place ki sirf baad wali (ya sirf pehli) reading hatana.
- Sirf bad places ki ginti se jawab dena.
- `≥` ki jagah `>`.
- Padosi checks jo gayab padosi ko failure maan lete hain.
- Pehle se sahi log ke liye `YES n` (ya `NO`) print karna.
- Output me 0-based positions.

Is chapter ke related problems: `longest-stretch-sum-at-most-s` (ek jaana-pehchaana tareeka jo samples pass karta hai aur negative values par toot-ta hai) aur `closest-pair-on-circle` (ek sorted scan jo aakhri aur pehle ke beech ka jod bhool jaata hai). 3 me se har ek me samples pass hote hain aur hidden kinaara code tod deta hai; 3 me se har ek me chhota stress test use dhoondh leta hai.

Interview follow-ups:

- **Agar theek 1 ki jagah zyada se zyada 1 reading hata sakte ho?** Tab sahi log ko removal ki zaroorat nahi. Poochho us case me kya print karna hai, jaise `YES 0`.
- **Agar log ko non-decreasing hona ho?** Checks me failure test `≤` se `<` karo aur bad place `≥` se `>`; 2-candidate wala idea wahi hai.
- **Agar hatane ki jagah 1 reading ko koi bhi value de sakte ho?** Pehle bad place par `a[i]` ko `a[i - 1] + 1` tak ghataana ya `a[i + 1]` ko `a[i] + 1` tak badhaana aazmao, aur har ek check karo, phir se 2 candidates.
- **Log ko strictly increasing banaane ke liye kam se kam kitne removals?** Wo hai `n` minus sabse lambi strictly increasing subsequence, alag auzaar wali O(n log n) problem.
- **Us version ko kaise test karoge?** Wahi stress loop, ek aise brute force ke saath jo 10 readings tak ke logs par har subset aazmaaye.

**Revision card:** pehla `i` dhoondho jahan `a[i] ≥ a[i + 1]`; koi nahi → `YES 1`; warna sirf `i` aur `i + 1` kaam kar sakte hain; pehle `i`, phir `i + 1` check karo, har ek full scan se jisme `≤` failure hai; O(n); samples pass karke fail hone wale shortcuts: hamesha baad wali, bad places ginna, `≥` ki jagah `>`, bhoole hue sire; 1 se 5 tak ki values wale 2 se 9 readings ke logs par saade brute se stress-test karo.

**Jab sirf 2 candidates hon, dono aazmao aur har ek ko poora check karo: andaaza lagaane wala shortcut 1 scan bachaata hai aur ek Wrong Answer dilaata hai, aur 20 line ka stress loop use bilkul pehle random log par dikha deta hai.**
