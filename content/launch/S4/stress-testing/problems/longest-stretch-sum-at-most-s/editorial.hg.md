## Samasya

**`n` dinon ki net energy `a[1..n]` (positive, negative ya 0) aur ek limit `S` di hai. Lagaatar dinon ke us sabse lambe stretch ki lambai print karo jiska total `S` se zyada na ho, ya 0 agar aisa koi stretch nahi.**

```
Input:
6 5
8 2 -5 -6 5 8

Output:
5
```

Din 1 se 5 ka total `8 + 2 - 5 - 6 + 5 = 4` hai, aur din 2 se 6 ka total `2 - 5 - 6 + 5 + 8 = 4`. Dono 5 se zyada nahi, to 5 dinon ka stretch fit hota hai. Saare 6 dinon ka total 12 hai, jo limit se upar hai, isliye jawab 5 hai.

Ye problem stress-testing chapter me kisi wajah se hai. Ek chhota, tez hal hai jo sliding-window chapter padhne wala har learner 2 minute me likh deta hai. Wo saare 3 samples pass karta hai. Wo ek hidden test par fail hota hai. Hum use likhenge, use pass hote dekhenge, fail hote dekhenge, aur phir ek chhote program se failing test khud dhoondhwayenge.

## Samasya samjho

Turant code par mat koodo. Jo problem kisi pehle hal ki hui problem jaisi dikhe, wahin dhyaan se padhna sabse zyada kaam aata hai.

Statement ke **3 hisse** hain:

- **Values:** `a[i]` **positive, negative ya 0** ho sakta hai. Positive din ne grid se bijli li; negative din ne bijli wapas bheji.
- **Niyam:** stretch `l..r` achha hai jab `a[l] + ... + a[r] ≤ S`. **`S` ke barabar bhi achha hai.** Aur `S` khud negative ho sakta hai.
- **Sawaal:** sabse lambe achhe stretch ki **lambai**. Uska total nahi, uski shuruaat nahi. Agar koi stretch achha nahi, to jawab 0 hai.

"**Negative ho sakta hai**" ye shabd hi poori problem hain. S4 ke sliding-window chapter me bhi budget wala stretch problem tha, par wahan har value 0 ya usse zyada thi. Usi ek baat ne wahan window ko sahi banaya tha, aur yahan wo baat nahi hai.

> **Note:** Jab koi problem pehle hal ki hui problem jaisi dikhe, purana code dobara lagaane se pehle likho ki kya alag hai. Yahan list me ek hi line hai, "values negative ho sakti hain", aur wahi line tay karti hai ki kaunse tareeke ab bhi sahi hain.

Hal ka dhaancha, hal jaane se pehle:

```
read n, S and a[1..n] -> for each end day r, find the earliest start that keeps the total <= S -> print the longest
```

### Input ke sawaal

- Kitne din? **1 se 2 · 10^5 tak.** Kam se kam 1 din hamesha hai.
- Value kitni badi? **-10^9 se 10^9 tak.** Ye 0 bhi ho sakti hai aur negative bhi.
- `S` kitna bada? **-10^15 se 10^15 tak.** Ye negative, 0 ya positive ho sakta hai.
- Kya total `int` ki range se bahar ja sakta hai? **Haan.** 10^9 ke 3 din hi 3 · 10^9 bana dete hain, aur `int` 2,147,483,647 par ruk jaata hai. Saare dinon ka total size me 2 · 10^14 tak ja sakta hai. **64 bits use karo:** C++ me `long long`, Java me `long`.

### Output ke sawaal

- Kya print hota hai? **1 number,** sabse lambe achhe stretch ki lambai.
- Kya ye 0 ho sakta hai? **Haan,** jab sabse achha akela din aur har lamba stretch bhi `S` se upar ho. Ye tab hota hai, jaise, jab `S` bahut negative ho.
- Kya ye `n` ho sakta hai? **Haan,** jab poore record ka total `S` se zyada na ho.
- Ties? **Farak nahi padta,** kyunki sirf lambai print hoti hai.

Ab task saaf hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples haath se karte hain.

**Example 1:** Sample 1, `a = 8 2 -5 -6 5 8`, `S = 5` → `5`.

**Kyun ye example?** Isme bade positive din aur negative din mile hue hain, aur jawab lamba hai par poora record nahi. Lambai 5 ke 2 alag stretch dono fit hote hain, to ye ye bhi dikhata hai ki sirf lambai maayne rakhti hai.

**Example 2:** Sample 2, `a = 2 -1 4 -2 1`, `S = -3` → `0`.

**Kyun ye example?** `S` negative hai, to achha banne ke liye stretch ko bijli wapas bhejni padegi. Kisi bhi stretch ka sabse chhota total -2 hai, to kuch fit nahi hota aur jawab 0 hai. Jo code apna jawab 1 se shuru karta hai "kyunki akela din to hamesha ginta hai", wo yahan fail hota hai.

**Example 3:** Sample 3, `a = -2 4 -1 3`, `S = 5` → `4`.

**Kyun ye example?** Poora record fit hota hai, to jawab `n` hai. Ye check karta hai ki din 1 se shuru hone wala stretch gina jaaye.

**Example 4:** `a = 8 -6`, `S = 5` → `2`.

**Kyun ye example?** Ye chhota hai aur yahi jaal hai. Din 1 akela limit se upar hai, 8 > 5, par din 1 se 2 milkar 2 dete hain, jo theek hai. Jo tareeka din 1 ko limit paar karte hi phenk deta hai wo ye stretch kabhi nahi dhoondh sakta. Ye example hum phir milenge: ek stress test ise khud dhoondh leta hai.

Chalo din 1 se shuru karte hain aur Example 1 seedhe tareeke se karte hain: har shuruaat, har ant.

- Din 1 se shuru: totals `8, 10, 5, -1, 4, 12`. Achhe wale din 3, 4 aur 5 par khatam hote hain (totals 5, -1, 4). Sabse lamba din 1 se 5, lambai 5.
- Din 2 se shuru: totals `2, -3, -9, -4, 4`. Saare 5 achhe hain. Sabse lamba din 2 se 6, lambai 5.
- Din 3 se shuru: totals `-5, -11, -6, 2`. Sab achhe, sabse lamba lambai 4.
- Din 4 se shuru: `-6, -1, 7`. Din 5 tak achha, lambai 2.
- Din 5 se shuru: `5, 13`. Sirf din 5, lambai 1.
- Din 6 se shuru: `8`. Achha nahi.

Sabse achha 5 hai. Pehli line dekho: total 8 (bura), 10 (bura), 5 (phir achha), -1 (achha) jaata hai. **Jo stretch limit se upar hai wo wapas neeche aa sakta hai** jab baad me negative din aayein. Ye yaad rakho; musibat yahin se shuru hoti hai.

Observations:

- **Din `l + 1..r` ka total `pre[r] - pre[l]` hai,** jahan `pre[i] = a[1] + ... + a[i]` aur `pre[0] = 0`. S4 ke prefix-sums chapter ke prefix sums kisi bhi stretch ka total O(1) me dete hain.
- **"Achha" 1 pehle wale prefix sum par condition ban jaata hai.** `pre[r] - pre[l] ≤ S` wahi hai jo `pre[l] ≥ pre[r] - S`. Fixed ant `r` ke liye, `need = pre[r] - S` kaho.
- **Fixed ant ke liye, sabse pehli achhi shuruaat sabse lamba stretch deti hai.** Lambai `r - l` hai, to hume `0..r-1` me sabse chhota `l` chahiye jiska `pre[l] ≥ need` ho.
- **Prefix sums sorted nahi hain.** Negative dinon ke saath `pre` upar-neeche hota hai, to hum seedhe `pre` par binary search nahi kar sakte.

**Pehle ek galat raasta, aur lalchaane wala.** Sliding-window chapter ne "total `S` se zyada na ho aisa sabse lamba stretch" 2 pointers se hal kiya tha: ant `r` aage badhao, `a[r]` jodo, aur jab tak total `S` se upar hai, baayein se din hatao. Ye chhota aur tez hai. Chalo ise saare 3 samples par aazmaate hain.

Sample 1 par: `r = 1` 8 jodta hai, total 5 se upar hai, to din 1 hat jaata hai aur window khaali hai. Phir 2 (window din 2, lambai 1), -3 (din 2 se 3), -9 (din 2 se 4), -4 (din 2 se 5), 4 (din 2 se 6, lambai 5). Ye 5 print karta hai. **Sahi.** Sample 2 par har din judte hi hat jaata hai, kyunki koi total kabhi -3 tak nahi pahunchta, aur ye 0 print karta hai. **Sahi.** Sample 3 par total -2, 2, 1, 4 rehta hai, kabhi 5 se upar nahi, aur ye 4 print karta hai. **Sahi.**

3 samples, 3 sahi jawab. Ab hum submit karte hain, aur verdict hai hidden test par **Wrong Answer**. Example 4 par window 8 jodti hai, 8 > 5 dekhti hai, din 1 hatati hai, phir -6 jodti hai aur 1 print karti hai. **Lekin jawab 2 hai!** Din 1 se 2 ka total 2 hai. Window ne din 1 ko theek usi pal phenk diya jab uski zaroorat thi, kyunki use pata nahi tha ki ek negative din aane wala hai.

Sliding-window chapter me window sahi kyun thi? Values 0 ya zyada hon to do baatein sach hain: stretch lamba karne se uska total kabhi nahi ghatta, aur baayein se din hatane se total kabhi nahi badhta. To jab ek shuruaat `l` kisi ant ke liye limit se upar ho gayi, wo har baad wale ant ke liye bhi upar rahegi, aur use hamesha ke liye chhod dena safe hai. **Negative value ke saath dono baatein toot jaati hain.** Jo shuruaat abhi limit se upar hai wo 1 din baad neeche ho sakti hai.

**Seekh: two-pointer window ko monotone total chahiye. Use lagaane se pehle check karo ki window badhane se total sirf badh sakta hai. Agar values negative ho sakti hain, to us par bharosa nahi kiya ja sakta.**

Aur dekho samples ne kya kiya. Wo proof nahi hain. Wo ek insaan ke chune hue 3 tests hain, aur yahan 3 ne sanyog se wahi ek shakal chhod di jo window ko todti hai. Yahi wo haalat hai jahan stress test apni jagah kamaata hai.

### Brute force

Seedha tareeka upar wala haath ka hisaab hai: har shuruaat aazmao, aur har shuruaat ke liye running total ke saath ant badhao.

```
ans = 0
for l = 1 .. n:
    total = 0
    for r = l .. n:
        total += a[r]
        if total <= S: ans = max(ans, r - l + 1)
print ans
```

Ye saaf taur par sahi hai: ye har stretch ko theek ek baar dekhta hai, uska sahi total 64 bits me nikaalta hai, aur sabse lamba achha stretch rakhta hai. Isme kuch bhi values ke sign par tika nahi hai. Ye itna chhota bhi hai ki ise galat likhna mushkil hai, aur isliye ye ek achha **referee** hai.

Ye kitna dheema hai? `n · (n + 1) / 2` stretches hain. `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^10` steps hain. Iska C++ version sabse bade tests par 12 se 15 second leta hai, 1 second ki limit ke saamne. Kuch hazaar tak ke `n` ke liye ye tez hai, aur `n ≤ 10` ke liye turant. Wahi aakhri baat stress test use karega.

### Optimal

Hume har ant `r` ke liye sabse chhota `l < r` chahiye jiska `pre[l] ≥ need` ho, jahan `need = pre[r] - S`. Dikkat ye hai ki `pre` sorted nahi, to "pehla index jiski value kam se kam `need` ho" `pre` par binary search se nahi mil sakta.

**Trick: iske bajaay running maximum par search karo.** Maan lo

```
best[i] = max(pre[0], pre[1], ..., pre[i])
```

`best` kabhi neeche nahi jaata: har kadam par ya to apni value rakhta hai ya badhta hai. Aur yahi key baat hai:

**Pehla `l` jiska `best[l] ≥ need` hai, theek wahi pehla `l` hai jiska `pre[l] ≥ need` hai.**

Kyun? Maan lo `l*` pehla index hai jiska `pre[l*] ≥ need`. Usse pehle ke har index `j` ka `pre[j] < need` hai, to unka maximum `best[j]` bhi `need` se neeche hai. Aur `best[l*] ≥ pre[l*] ≥ need`. To `l*` hi wo pehli jagah hai jahan `best` `need` tak pahunchta hai. Record todne wale prefixes ke beech `best` ki values bas pichhle record ki copies hain, aur kisi bhi record ki pehli copy khud wo record hai.

To har `r` ke liye hum binary-search chapter wala closed binary search `best[0..r-1]` par chalaate hain: `lo = 0`, `hi = r - 1`, jawab `l = r` se shuru hota hai ("koi shuruaat nahi mili"), aur jab bhi `best[mid] ≥ need` ho, hum `mid` yaad rakhte hain aur baayein search karte hain. Stretch me `r - l` din hain; agar `l = r` to ye 0 hai, jo sahi taur par kuch nahi ginta.

Chalo Example 1 chalaate hain, `a = 8 2 -5 -6 5 8`, `S = 5`:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| a[i] | - | 8 | 2 | -5 | -6 | 5 | 8 |
| pre[i] | 0 | 8 | 10 | 5 | -1 | 4 | 12 |
| best[i] | 0 | 8 | 10 | 10 | 10 | 10 | 12 |

- `r = 1`: `need = 8 - 5 = 3`. `best[0] = 0 < 3`, to koi shuruaat kaam nahi karti: lambai 0. Din 1 akela 8 deta hai, limit se upar. Sahi.
- `r = 2`: `need = 10 - 5 = 5`. `best[0] = 0`, `best[1] = 8 ≥ 5`, to `l = 1`: din 2 se 2, lambai 1.
- `r = 3`: `need = 5 - 5 = 0`. `best[0] = 0 ≥ 0`, to `l = 0`: din 1 se 3, lambai 3. Unka total theek 5 hai, `S` ke barabar, jo chalta hai.
- `r = 4`: `need = -1 - 5 = -6`. `l = 0`: din 1 se 4, lambai 4.
- `r = 5`: `need = 4 - 5 = -1`. `l = 0`: din 1 se 5, lambai 5.
- `r = 6`: `need = 12 - 5 = 7`. `best[0] = 0 < 7`, `best[1] = 8 ≥ 7`, to `l = 1`: din 2 se 6, lambai 5.

Sabse lamba 5 hai. Aur Example 4, `a = 8 -6`, `S = 5`: `pre = 0 8 2`, `best = 0 8 8`. `r = 2` ke liye `need = 2 - 5 = -3`, aur `best[0] = 0 ≥ -3`, to `l = 0` aur lambai 2. Prefix wala tareeka kabhi koi shuruaat nahi phenkta; wo har ant ke liye sawaal naye sire se poochhta hai.

`r = 3` ko ek baar aur dekho. Wahan achhe stretch ka total **theek** `S` hai. Agar search `≥` ki jagah `best[l] > need` poochhta, to wo `l = 0` chhod deta aur us ant ke liye 2 batata. Sample 1 me is chook se koi nuksaan nahi hota, kyunki baad me ek lamba stretch waise bhi jeet jaata hai. Theek isi wajah se `>` banaam `≥` wala bug har sample pass karke bhi galat ho sakta hai.

> **Note:** Condition pehle shabdon me likho, "total `S` se zyada nahi", phir use usi tarah ke sign ke saath `pre[l] ≥ pre[r] - S` me badlo. Statement ka `≤` terms idhar-udhar karne ke baad bhi non-strict rehna chahiye. Zyaadatar strict-banaam-non-strict bugs isi ek kadam me bante hain.

**C++.**

```cpp
vector<long long> pre(n + 1, 0), best(n + 1, 0);
int ans = 0;
for (int r = 1; r <= n; r++) {
    pre[r] = pre[r - 1] + a[r - 1];
    long long need = pre[r] - S;
    int lo = 0, hi = r - 1, l = r;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (best[mid] >= need) { l = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    ans = max(ans, r - l);
    best[r] = max(best[r - 1], pre[r]);
}
```

**Java.**

```java
long[] pre = new long[n + 1], best = new long[n + 1];
int ans = 0;
for (int r = 1; r <= n; r++) {
    pre[r] = pre[r - 1] + a[r - 1];
    long need = pre[r] - S;
    int lo = 0, hi = r - 1, l = r;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (best[mid] >= need) { l = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    ans = Math.max(ans, r - l);
    best[r] = Math.max(best[r - 1], pre[r]);
}
```

`best[r]` search ke **baad** bharta hai, to `r` ka search sirf `best[0..r-1]` dekhta hai: shuruaat ant se pehle aani chahiye. `need` size me `2 · 10^14 + 10^15` tak ja sakta hai, phir bhi 64 bits ke kaafi andar.

**Complexity ke dabbe.** Brute force O(n^2) hai. Kya O(n) ho sakta hai? Haan, thodi aur saavdhaani se: sirf "record" prefixes (har ek apne se pehle sab se bada) hi kabhi sabse pehli shuruaat ban sakte hain, aur unka ek stack pointer se chala ja sakta hai. Par O(n log n) lagbhag `2 · 10^5 · 18 ≈ 3.6 · 10^6` steps hai, limit ke kaafi andar, aur binary search wo auzaar hai jis par ye stage pehle se bharosa karti hai. Sorting madad nahi karti, kyunki dinon ka kram bana rehna chahiye. Hash map madad nahi karta, kyunki hume "kam se kam `need`" chahiye, "`need` ke barabar" nahi.

### Stress test kaise pakadta hai

Ab maan lo humne sochkar window ka bug nahi pakda. Humne window likhi, wo samples pass kar gayi, aur judge kehta hai Wrong Answer. Stress test wo tareeka hai jisse hum failing input khud dhoondhte hain. Iske **3 hisse** hain:

1. **Seed wala generator:** ye chhote random tests banata hai. Ek hi seed hamesha wahi tests banata hai, to failure dobara dekha ja sakta hai.
2. **Ek brute force jis par bharosa ho:** upar wala O(n^2) loop. Ye dheema hai, par 10 dinon par turant hai aur ise galat karna lagbhag namumkin hai.
3. **Compare loop:** har test par dono chalao, aur pehle us test par ruko jahan dono alag hon. Wo test print karo.

**Tests chhote rakho.** 10 dinon ka failing test haath se padhna aasan hai. 2 · 10^5 dinon ka failing test kuch nahi batata. To loop 1 din se shuru hota hai aur dheere badhta hai: 1 se 10 tak har size ke 2000 tests, values aur `S` -9 se 9 tak.

**Seed.** Hum apna chhota random generator use karte hain, C++ aur Java me ek jaisa: `state = state · 6364136223846793005 + 1442695040888963407`, 64 bits me wrap hota hua, aur upar ke 31 bits random number hain. C++ ka `unsigned long long` aur Java ka `long` ek hi tarah wrap hote hain, isliye dono programs bilkul wahi tests banate hain aur ek hi jagah rukte hain. Naye tests ke liye seed badlo.

Ye raha poora program. `fast` wo hal hai jise test kar rahe hain, yahan lalchaane wali window, aur `brute` referee hai.

```cpp
#include <bits/stdc++.h>
using namespace std;

unsigned long long state = 1;   // the seed: change it to get other tests
long long rnd(long long lo, long long hi) {
    state = state * 6364136223846793005ULL + 1442695040888963407ULL;
    return lo + (long long)((state >> 33) % (unsigned long long)(hi - lo + 1));
}

int brute(const vector<long long>& a, long long S) {
    int n = a.size(), ans = 0;
    for (int l = 0; l < n; l++) {
        long long total = 0;
        for (int r = l; r < n; r++) {
            total += a[r];
            if (total <= S) ans = max(ans, r - l + 1);
        }
    }
    return ans;
}

int fast(const vector<long long>& a, long long S) {   // the solution under test
    long long sum = 0;
    int l = 0, ans = 0;
    for (int r = 0; r < (int)a.size(); r++) {
        sum += a[r];
        while (sum > S && l <= r) sum -= a[l++];
        ans = max(ans, r - l + 1);
    }
    return ans;
}

int main() {
    for (int t = 1; t <= 20000; t++) {
        int n = 1 + (t - 1) / 2000;   // 2000 tests of each size 1..10
        vector<long long> a(n);
        for (auto& x : a) x = rnd(-9, 9);
        long long S = rnd(-9, 9);
        int b = brute(a, S), f = fast(a, S);
        if (b != f) {
            printf("test %d: n = %d, S = %lld\n", t, n, S);
            for (long long x : a) printf("%lld ", x);
            printf("\nbrute %d, fast %d\n", b, f);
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

    static int brute(long[] a, long S) {
        int n = a.length, ans = 0;
        for (int l = 0; l < n; l++) {
            long total = 0;
            for (int r = l; r < n; r++) {
                total += a[r];
                if (total <= S) ans = Math.max(ans, r - l + 1);
            }
        }
        return ans;
    }

    static int fast(long[] a, long S) {   // the solution under test
        long sum = 0;
        int l = 0, ans = 0;
        for (int r = 0; r < a.length; r++) {
            sum += a[r];
            while (sum > S && l <= r) sum -= a[l++];
            ans = Math.max(ans, r - l + 1);
        }
        return ans;
    }

    public static void main(String[] args) {
        for (int t = 1; t <= 20000; t++) {
            int n = 1 + (t - 1) / 2000;   // 2000 tests of each size 1..10
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = rnd(-9, 9);
            long S = rnd(-9, 9);
            int b = brute(a, S), f = fast(a, S);
            if (b != f) {
                System.out.println("test " + t + ": n = " + n + ", S = " + S);
                StringBuilder sb = new StringBuilder();
                for (long x : a) sb.append(x).append(' ');
                System.out.println(sb);
                System.out.println("brute " + b + ", fast " + f);
                return;
            }
        }
        System.out.println("all 20000 tests agree");
    }
}
```

**Har lalchaane wale hal ke liye ye kya dhoondhta hai** (seed 1, dono bhashayein wahi print karti hain):

- **Window.** 1 din wale saare 2000 tests milte hain, jaisa hona chahiye: akela din ya to limit se upar hai ya nahi. Loop **test 2009** par rukta hai, 2 din wala 9th test: `n = 2`, `S = 5`, din `8 -6`. Brute 2, fast 1. Ye pehle se itna chhota hai jitna failing test ho sakta hai, to shrink karne ko kuch nahi. Padho aur bug saaf hai: din 1 hata diya gaya kyunki 8 > 5, aur -6 jo total ko 2 par wapas laata, der se aaya.
- **Strict search,** `≥` ki jagah `best[mid] > need`. Ise `fast` me daalo aur loop **test 33** par rukta hai: `n = 1`, `S = 6`, akela din `6`. Brute 1, fast 0. Ek din jiska total theek limit hai. `≥` hona chahiye tha wahan `>` ki isse saaf tasveer nahi mil sakti.
- **`int` prefix sums.** Sahi tareeka `int pre[]` ke saath `fast` me daalo (Java me, jahan overflow ek tay tareeke se wrap hota hai) aur loop `all 20000 tests agree` print karta hai. **Chhoti values kabhi overflow nahi kar sakti**, to chhoti values wala stress test is bug ke liye andha hai. Ye stress testing ki asli seema hai, aur isiliye hum sabse badi values ka 1 test bhi rakhte hain. Generator ko -10^9 se 10^9 tak ki values aur -3 · 10^9 se 3 · 10^9 tak ke `S` par badlo, aur loop test 4018 par rukta hai: `n = 3`, `S = -2999459490`, din `972990048 840399743 821176621`. Brute 0, fast 1.

**Shrinking.** Overflow wala test size me chhota hai par uske numbers bhadde hain. Shrinking ka matlab hai failing test ko tab tak saral banana jab tak wo fail hota rahe: ek din hatao aur phir chalao; agar ab bhi fail ho, chhota test rakho. Phir numbers gol karo aur phir chalao. Yahan shrunk test hai `n = 3`, `S = 10^9`, din `10^9 10^9 10^9`. Brute 1 kehta hai (koi bhi akela din). `int` version `pre[3] = 3 · 10^9` nikaalta hai, jo -1294967296 par wrap hota hai, to `need` bahut chhota dikhta hai, `best[0] = 0` test paar kar leta hai, aur ye 3 kehta hai. Is test ka har 1 din aur 2 din wala roop pass hota hai, jo dikhata hai ki bug ko bas 2^31 - 1 se upar ka prefix sum chahiye, aur kuch nahi.

> **Note:** Jab stress test har test par sahmat ho, poochho ki uska generator kya nahi bana sakta. -9 se 9 tak ki values overflow nahi kar sakti, fixed `n` kabhi `n = 1` test nahi kar sakta, aur sirf positive generator window ko kabhi nahi pakadta. Generator hi tay karta hai ki stress test kya dekh sakta hai.

## Code likho

Agar upar ki table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `pre` aur `best` size `n + 1` ke hain, `pre[0] = best[0] = 0` ke saath?
- Kya search `0..r-1` par hai, aur kya `best[r]` uske baad hi bharta hai?
- Kya search `best[mid] >= need` use karta hai, non-strict, taaki `S` ke barabar total gine?
- Kya "koi shuruaat nahi mili" `l = r` deta hai, taaki lambai 0 ho, negative nahi aur 1 nahi?
- Kya `pre`, `best` aur `need` teeno 64-bit hain?
- Kya jawab 0 se shuru hota hai, taaki jis record me kuch fit na ho wo 0 print kare?

**Input size ke baare me.** Sabse bade tests me 2 · 10^5 din hain. Kaam kam hai, par ise `ios::sync_with_stdio(false)` ke bina saade `cin` se ya Java ke `Scanner` se padhna bekaar me samay khaata hai. C++ sync band karta hai, aur Java chhoti `In` class use karta hai (`StringTokenizer` ke saath ek `BufferedReader`).

[[code-tabs]]

C++ aur Java code ek jaise kadam chalte hain: `n`, `S` aur din padho, phir ant ke din par 1 loop jiske andar closed binary search hai, phir 1 number print karo. Python version `bisect_left(best, need, 0, r)` use karta hai, jo standard library ka likha wahi search hai: ye `0..r-1` me pehla index lautaata hai jiski value kam se kam `need` ho, ya `r` agar koi nahi. C version sirf running `pre` ek variable me rakhta hai aur `best` store karta hai, kyunki search sirf `best` par hota hai. JavaScript numbers ko 64-bit floats me rakhta hai, jo lagbhag 9 · 10^15 tak ka har poora number theek rakhte hain; hamare prefix sums size me 2 · 10^14 se neeche aur `need` 1.2 · 10^15 se neeche rehte hain, to saade numbers safe hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Har ant ke din ke liye hum `need`, binary search ki dhoondhi pehli shuruaat `l`, aur stretch ki lambai dekhte hain.

[[visual:power-plan-dry-run]]

6 ant ke dinon ki lambaiyan 0, 1, 3, 4, 5 aur 5 hain, aur jawab 5 hai. Din 3 par stretch ka total theek 5 hai; din 6 par search `l = 0` chhodta hai kyunki `best[0] = 0 < 7`, aur `l = 1` par rukta hai.

**Time complexity:** O(n log n): `n` ant ke dinon me se har ek ke liye zyada se zyada 18 kadam ka 1 binary search, `n = 2 · 10^5` ke liye lagbhag `3.6 · 10^6` steps, brute force ke lagbhag `2 · 10^10` ke saamne.

**Space complexity:** `pre` aur `best` ke liye O(n). `pre` ek running variable bhi ho sakta hai, jaisa C version dikhata hai.

Dilchasp observations:

- **Running maximum ek unsorted array ko searchable bana deta hai** sawaal "pehla index jiski value kam se kam `x` ho" ke liye. Ye "pehla index jiski value zyada se zyada `x` ho" ka jawab nahi de sakta; uske liye running minimum chahiye.
- **Sirf record prefixes maayne rakhte hain.** Sabse pehli achhi shuruaat hamesha ek aisa prefix hai jo apne se pehle har prefix se bada ho. Isiliye `best`, jo sirf records yaad rakhta hai, kuch nahi khota.
- **Sliding window monotonicity ka vaada hai.** Ye tabhi sahi hai jab stretch badhane se uska total kabhi na ghate. Negative values vaada tod deti hain.
- **Samples chune jaate hain, stress tests nahi.** 3 haath se chune tests ne galat window pass kar di; 2009 random tests ne uski kami pakad li, aur failing test me sirf 2 din the.
- **Stress test sirf wahi dekhta hai jo uska generator banata hai.** Overflow bug ko alag generator chahiye tha, badi values wala.

Humne kaise test kiya:

- O(n^2) brute force ne har chhota test check kiya.
- Stress run ka 2 din wala test `8 -6` `S = 5` ke saath, ek stretch jo upar jaakar wapas aata hai (`-5 3 -5 3` `S = -5` ke saath), negative dinon se chukaaya gaya ek bada pehla din, aur negative values wale random tests sliding window pakadte hain.
- Records jahan har total `S` ke barabar hai (`S = 0` ke saath saare zero), `S` ke barabar 1 din, aur generated tests jahan `S` ek random stretch ka total hai, strict search pakadte hain.
- `S = 10^9` ke saath 10^9 ke 3 din, 10^9 ke 7 · 10^4 din, aur 10^9 tak ki random values `int` prefix sums pakadte hain.
- `S = 10^15` (sab fit, jawab `n`), `S = -10^15` (kuch fit nahi, jawab 0) aur negative `S` jawab ki range ke dono sire check karte hain.
- 2 · 10^5 din O(n^2) brute force pakadte hain: wo 12 second se zyada leta hai.

Aam galtiyan:

- Is problem ke non-negative version wali two-pointer window use karna.
- `best[mid] > need` (ya `bisect_right`), jo `S` ke barabar totals chhod deta hai.
- Khud `pre` par binary search karna, jo sorted nahi.
- `r` ke search se pehle `best[r]` bhar dena, jisse stretch khatam hone ke baad shuru ho sakta hai (lambai 0 ko theek ginna, ya usse bura).
- Jawab 1 se shuru karna, jo tab galat hai jab kuch fit na ho.
- 32-bit sums.

Is chapter ke related problems: `closest-pair-on-circle` (ek sorted scan jisme bhoola hua wrap-around case samples chhupa dete hain) aur `delete-one-strictly-increasing` (ek one-pass check jiske lalchaane wale shortcuts samples pass kar jaate hain). Is problem ka non-negative version sliding-window chapter me hai, jahan window sahi hai.

Interview follow-ups:

- **Kya O(n) me kar sakte ho?** Haan. Record prefixes ek list me rakho (har ek pichhle se bada). Ant ke liye `r` ko daayein se baayein us list me ek pointer ke saath chalao, ya classic "suffix minimum aur 2 pointers" wala roop lo: dono O(n) hain kyunki har pointer sirf ek taraf chalta hai.
- **Agar sawaal ho total kam se kam `K` wala sabse chhota stretch?** Uske liye alag structure chahiye, prefix sums ka monotonic deque; S4 sliding-window chapter me wo problem hai.
- **Agar stretch kahan shuru hota hai wo bhi print karna ho?** Jawab update karte waqt `l` aur `r` rakho. Interviewer se tay karo ki tie par kaunsa print karna hai, jaise sabse pehli shuruaat.
- **Agar sawaalon ke beech values badlein?** Tab prefix arrays purane pad jaate hain, aur ek segment tree chahiye jo kam se kam `need` wala pehla prefix dhoondh sake, har sawaal O(log n) me.
- **Apna O(n) version kaise test karoge?** Wahi stress program: use `fast` me daalo, brute rakho, aur negative values ke saath aur badi values ke saath chalao.

**Revision card:** values negative ho sakti hain, to sliding window nahi; `pre[i]` aur `best[i] = max(pre[0..i])`; har `r` ke liye pehle `l` ka closed binary search jiska `best[l] ≥ pre[r] - S`; lambai `r - l`; O(n log n); 64-bit; chhote random tests par jinme negative values hon, O(n^2) brute se jaancho.

**Jab ek tez hal samples pass kar le, to samples ne sirf itna dikhaya hai ki wo un cases ko sambhalta hai jo kisi ne soche the: ek brute, ek seed wala generator aur ek compare loop wo case dhoondh lenge jo kisi ne nahi socha, aksar sirf 2 numbers ke saath.**
