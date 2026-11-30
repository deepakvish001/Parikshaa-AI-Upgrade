## Samasya

**Khate ki `n` entries `a[1..n]` di hain. Tum lagaataar entries ka zyada se zyada 1 block chun sakte ho aur usme har entry ka sign ek baar badal sakte ho. Saari `n` entries ka sabse bada possible total print karo.**

```
Input:
6
5 -3 -4 2 -6 1

Output:
17
```

Seedha total `5 - 3 - 4 + 2 - 6 + 1 = -5` hai. 4 cards `-3 -4 2 -6` palto. Wo `3 4 -2 6` ban jaate hain, aur total `5 + 3 + 4 - 2 + 6 + 1 = 17` ho jaata hai. Koi aur block isse behtar nahi karta.

## Samasya samjho

Lesson **sabse bade** sum wala block dhoondhne ke baare me tha. Ye problem block sum maangta hi nahi. Ye 1 optional badlaav ke baad **poore** khate ka total maangta hai. To koi block dhoondhne se pehle saaf kar lete hain ki badlaav kya karta hai aur hum kya print karte hain.

- **Hum saari `n` entries ka total print karte hain.** Palte gaye block ka sum nahi. Block ke bahar ki entries bhi ginti hain, bina badle.
- **Block lagaataar hai.** Hum ek start `l` aur ek end `r` chunte hain aur `l` se `r` tak har card palatte hain. Hum card 1 aur 3 palat kar card 2 chhod nahi sakte.
- **Block ka har card theek ek baar palta jaata hai.** Jo card `-4` dikhata tha wo ab `4` dikhata hai. Jo card `2` dikhata tha wo ab `-2` dikhata hai. Block ke andar ke positive cards bure ho jaate hain, aur ye allowed hai.
- **Palatna optional hai.** "Zyada se zyada 1 block" me 0 blocks bhi shaamil hain. Agar har card positive hai, to sabse achhi chaal kuch na chhoona hai.

Ye raha Sample 1 ek table me, un 0-based indexes ke saath jo hum code me use karenge:

| index | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| a | 5 | -3 | -4 | 2 | -6 | 1 |

Kuch candidate chaalein aur unke totals:

- Kuch na palto: `-5`.
- Sirf index 4 palto (`-6`): `-5 + 12 = 7`.
- Indexes 1 aur 2 palto (`-3 -4`): `-5 + 14 = 9`.
- Indexes 1 se 4 palto (`-3 -4 2 -6`): `-5 + 22 = 17`.
- Sab kuch palto: total `5` ho jaata hai, jo bas `-(-5)` hai.

Sabse achha 17 hai. Dhyaan do ki jeetne wale block me ek positive card hai, `2`, jo bura ho jaata hai. Phir bhi ye faayde ka hai, kyunki isse block apne peeche wale `-6` tak pahunch jaata hai.

> **Note:** Jab koi problem tumhe array ka ek hissa ek baar badalne de, to naye array par seedha mat socho. Likho ki chaal ki wajah se **jawab kitna badalta hai**. Yahan wo badlaav bahut simple roop me hai, aur poora problem usi se nikal aata hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and a[0..n-1] -> 1 pass over the array -> print 1 number
```

### Input ke sawaal

- Kitni entries? **1 se 2 · 10^5 tak.**
- Entry kitni badi? **-10^9 se 10^9 tak.** Ye 0 ho sakti hai, aur negative bhi.
- Kya har entry negative ho sakti hai? **Haan.** Tab sabse achha block poora khata hai.
- Kya har entry positive ho sakti hai? **Haan.** Tab sabse achhi chaal koi chaal nahi hai.

### Output ke sawaal

- Kya print karte hain? **1 number, sabse bada total.** Block nahi.
- Kya jawab negative ho sakta hai? **Nahi.** Poora khata palatne se total `T` ban jaata hai `-T`, to jawab kam se kam `T` aur `-T` me se bada hai, jo kabhi 0 se neeche nahi. Ye 0 tabhi hai jab koi chaal madad na kar sake, jaise zeros wale khate par. Code ko is baat ki zaroorat nahi, par ye tumhare output ka achha check hai.
- Ye kitna bada ho sakta hai? Har entry total me zyada se zyada `10^9` deti hai, to jawab zyada se zyada `2 · 10^5 · 10^9 = 2 · 10^14` hai. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`. Ek `int` sirf `2,147,483,647` tak rakhta hai, lagbhag `2.1 · 10^9`, to `10^9` ki 3 entries bhi use overflow kar deti hain.

Ab hum task jaante hain. Chalo hal dhoondte hain.

## Hal tak pahuncho

Chalo kuch chhote khate haath se hal karte hain.

**Example 1:** `5 -3 -4 2 -6 1` → `17`.

**Kyun ye example?** Sabse achhe block ke andar ek positive card hai. Akela sabse negative card, `-6`, apne aap sirf 7 deta hai. Block `-3 -4 2 -6` 17 deta hai. Ye dikhata hai ki hamein blocks ke baare me sochna hai, akele cards ke baare me nahi.

**Example 2:** `4 1 3 2` → `10`.

**Kyun ye example?** Har entry positive hai. Jo bhi block hum palatte hain wo total ghataata hai, to jawab seedha total, 10, hai. Jo solution hamesha kuch na kuch palatta hai wo sabse chhota card `1` palat kar `10 - 2 = 8` print karega.

**Example 3:** `-2 -5 -1` → `8`.

**Kyun ye example?** Har entry negative hai. Sabse achha block poora khata hai, aur jawab `2 + 5 + 1 = 8` hai. Ye check karta hai ki block pehli se aakhri tak har entry cover kar sakta hai.

**Example 4:** `6 -10 5 -4 -4 -4 7` → `30`.

**Kyun ye example?** Akeli sabse negative entry `-10` hai. Use akele palatne par `-4 + 20 = 16` milta hai. Par block `-10 5 -4 -4 -4` ka sum `-17` hai, aur use palatne par `-4 + 34 = 30` milta hai. Block apne peeche ki teen `-4` entries tak pahunchne ke liye ek `5` bhi nigal leta hai.

Ab Example 1 ke haath wale run ko ek alag nazar se dekhte hain. Seedhe total ke liye `T` likho aur palte gaye block ke sum ke liye `s`.

- Chaal se pehle, block `T` me `s` jodta hai.
- Chaal ke baad, block ka har card negate ho jaata hai, to block `-s` jodta hai.
- Block ke bahar sab kuch wahi hai.

To naya total `T - s + (-s)` hai, yaani

```
new total = T - 2 · s
```

Upar wali chaalon par check karo: `-3 -4 2 -6` palatne me `s = -11` hai, to naya total `-5 - 2 · (-11) = -5 + 22 = 17` hai. Akela `-6` palatne me `s = -6` hai, to `-5 + 12 = 7`. Sab kuch palatne me `s = T = -5` hai, to `-5 + 10 = 5`. Teeno table se milte hain.

Observations:

- **Naya total block par sirf uske sum `s` se nirbhar karta hai.** Block kahan hai, kitna lamba hai, aur andar kya hai, ye us ek number ke aage maayne nahi rakhte.
- **`T - 2 · s` tab sabse bada hai jab `s` sabse chhota ho.** To hamein **sabse chhote sum** wala block chahiye, khate ka "sabse bura stretch".
- **`s ≥ 0` wala block palatna kabhi madad nahi karta.** Ye total ko `-2 · s ≤ 0` se badalta hai. To agar sabse chhota block sum 0 ya positive hai, hum kuch nahi palatte.
- **Sabse chhota block sum `max` ki jagah `min` wala Kadane hai.** Lesson ka rule "naya shuru karo ya aage badhao" doosri disha me bhi utna hi achha kaam karta hai.

**Pehle ek galat mod.** Card-dar-card sochna lalchaata hai: "negative card palatne par faayda deta hai, to sabse negative wala palto". Example 4 par ye `-10` palat kar 16 print karta hai. **Par ye galat jawab deta hai!** Jawab 30 hai. 1 card palatna bas length 1 ka block palatna hai. Block `-10 5 -4 -4 -4` ka sum kisi bhi akele card se chhota hai, to wo zyada faayda deta hai. **Seekh: jab chaal ek block par kaam kare, to blocks ki tulna karo, cards ki nahi. Sabse achha block lamba ho sakta hai, aur usme aise cards bhi ho sakte hain jo bure ho jaate hain.**

**Doosra galat mod.** Koi observation "sabse chhote sum wala block palto" padhta hai aur theek wahi code karta hai, hamesha: sabse chhota block sum `w` dhoondho aur `T - 2 · w` print karo. Example 2 par sabse chhota block sum akela card `1` hai, to ye `10 - 2 = 8` print karta hai. **Par ye galat jawab deta hai!** Jawab 10 hai. Yahan sabse chhota block sum positive hai, aur positive block palatne se paisa jaata hai. **Seekh: "zyada se zyada 1" ka matlab hai 0 bhi ek choice hai. Sabse achhi chaal lagaane se pehle poochho ki koi chaal na chalna behtar to nahi.**

### Brute force

Seedha tareeka har block try karta hai. Ek fixed start `l` ke liye `r` ko right ki taraf badhao aur `a[l..r]` ka running sum `s` rakho. Har block candidate `T - 2 · s` deta hai. Jawab ko `T` se shuru karo, jo "kuch na palto" wali choice hai.

```
T = a[0] + a[1] + ... + a[n-1]
best = T
for l = 0 .. n-1:
    s = 0
    for r = l .. n-1:
        s += a[r]
        best = max(best, T - 2 * s)
print best
```

Ye saaf taur par sahi hai: ye har legal chaal dekhta hai, koi chaal nahi samet, aur sabse achha total rakhta hai. Running sum har block ko O(1) banata hai, to kul O(n^2).

Ye kitna dheema hai? `n(n + 1) / 2` blocks hain, `n = 2 · 10^5` ke liye lagbhag `2 · 10^10`. Hamari machine par C++ version `2 · 10^5` entries ke khate par lagbhag 13.7 seconds leta hai, 1 second ki limit ke saamne. Chhote tests ke liye ye phir bhi achha checker hai.

Barbaadi kahan hai? Zyaadatar blocks bekaar hain. Jo block bade positive card se shuru hota hai wo kabhi sabse chhota nahi hota, phir bhi hum uske saare extensions try karte hain. Hamein sirf sabse chhota sum chahiye, aur lesson ne pehle hi ek extreme block sum dhoondhne ka 1-pass tareeka de diya hai.

### Optimal

Hamein 2 numbers chahiye: seedha total `T` aur sabse chhota block sum `w`.

**Sabse chhota block sum.** Maan lo `cur` us block ka sabse chhota sum hai jo **index `i` par khatam hota hai**. `i` par khatam hone wala block ya to `i` par naya shuru hota hai, sum `a[i]` ke saath, ya `i - 1` par khatam hone wale sabse achhe block ko aage badhata hai, sum `cur + a[i]` ke saath. Hamein chhota wala chahiye:

```
cur = a[0], w = a[0]
for i = 1 .. n-1:
    cur = min(a[i], cur + a[i])
    w = min(w, cur)
```

Ye lesson ka Kadane hai jisme har `max` ko `min` bana diya gaya. Dono values asli pehli entry, `a[0]`, se shuru karo, taaki block kabhi khaali na ho.

**Jawab.**

```
answer = T - 2 · w   if w < 0
answer = T           otherwise
```

Chalo Example 1 chalte hain:

| i | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| a[i] | 5 | -3 | -4 | 2 | -6 | 1 |
| cur | 5 | -3 | -7 | -5 | -11 | -10 |
| w | 5 | -3 | -7 | -7 | -11 | -11 |

Har `cur` kaise aata hai:

- `i = 1`: `min(-3, 5 - 3) = -3`. Naya shuru karo: pehle wala `5` sum ko sirf bada karega.
- `i = 2`: `min(-4, -3 - 4) = -7`. Aage badhao.
- `i = 3`: `min(2, -7 + 2) = -5`. Aage badhao, jabki card positive hai: `-5` abhi bhi akele `2` se chhota hai.
- `i = 4`: `min(-6, -5 - 6) = -11`. Aage badhao. Ye sabse chhota sum hai, index 1 se index 4 tak ka block.
- `i = 5`: `min(1, -11 + 1) = -10`. Aage badhao, par `w` `-11` par hi rehta hai.

`T = -5` aur `w = -11 < 0`, to jawab `-5 - 2 · (-11) = 17` hai.

Example 2, `4 1 3 2`: `cur = 4 1 3 2`, kyunki har baar naya shuru karna positive sum ko aage badhane se chhota hai. To `w = 1`, jo negative nahi, aur jawab `T = 10` hai.

Example 3, `-2 -5 -1`: `cur = -2 -7 -8`, `w = -8 = T`. Jawab `-8 - 2 · (-8) = 8` hai. Sabse chhota block poora khata hai, aur formula ko iske liye koi special case nahi chahiye.

Example 4, `6 -10 5 -4 -4 -4 7`: `cur = 6 -10 -5 -9 -13 -17 -10`, to `w = -17`, aur `T = -4`. Jawab `-4 + 34 = 30` hai.

> **Note:** Check `w < 0` hi poora "palatna optional hai" rule hai. Iske bina code theek un khaton par galat hai jahan har entry positive hai. Iske saath code un sab par sahi hai. Ek line, aur yahi line zyaadatar log bhool jaate hain.

**Ye sahi kyun hai?** Har chaal ya to koi chaal nahi hai, jo `T` deti hai, ya sum `s` wala koi block palatna, jo `T - 2 · s` deta hai. Saare `T - 2 · s` me sabse bada sabse chhote `s` se aata hai, jo `w` hai, aur minimum wala Kadane `w` dhoondhta hai kyunki har block kisi index `i` par khatam hota hai, aur us index par `cur` us block ke sum se zyada nahi hota. To sabse achhi chaal `max(T, T - 2 · w)` deti hai, aur wo theek tab `T - 2 · w` hai jab `w < 0`.

**Ek tasveer jo madad karti hai.** Khate ke running total ko ek line ki tarah banao jo kamaai par upar aur kharche par neeche jaati hai. Block ka sum batata hai ki line uske paar kitna girti (ya chadhti) hai. Sabse chhota block sum line ki **sabse gehri giraavat** hai: ek choti se baad ki ek ghaati tak. Us block ko palatne se giraavat usi oonchaai ki chadhaai ban jaati hai, to line ka ant gehraai ke do guna upar chala jaata hai. Agar line kahin girti hi nahi, to palatne ko kuch nahi.

**Complexity boxes.** Brute force O(n^2) hai. Kya sorting madad kar sakti hai? Nahi: block asli kram me lagaataar hona chahiye. Kya prefix sums madad kar sakte hain? Haan, aur wo wahi idea doosre kapdon me dete hain: block `l..r` ka sum `P[r + 1] - P[l]` hai, to sabse chhota block sum `l ≤ r` ke saath sabse chhota `P[r + 1] - P[l]` hai, jo tum `P` ke running maximum se 1 pass me dhoondh sakte ho. Dono tareeke O(n) hain, aur isse behtar nahi ho sakta, kyunki hamein har entry padhni hai.

**Prefix view, number ke saath.** Chalo Example 1 par "sabse gehri giraavat" wali tasveer numbers ke saath check karte hain. Prefix sums hain `P[0] = 0` aur `P[i + 1] = P[i] + a[i]`:

| k | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| P[k] | 0 | 5 | 2 | -2 | 0 | -6 | -5 |

Index `l` se index `r` tak ke block ka sum `P[r + 1] - P[l]` hai. Ise sabse chhota banane ke liye hamein jaldi ek ooncha `P[l]` aur baad me ek neecha `P[r + 1]` chahiye. Sabse neeche point se pehle ka sabse ooncha point `P[1] = 5` hai, aur uske baad ka sabse neecha point `P[5] = -6` hai. Unka fark `-6 - 5 = -11` hai, wahi `w` jo Kadane ne dhoondha, aur wo usi block ka hai, index 1 se index 4. Code me ye ek doosra 1-pass tareeka hai: `k` ko 1 se `n` tak chalao, `k` se pehle dekha gaya sabse bada `P` rakho, aur sabse chhota `P[k] - best` rakho jahan `best` wahi sabse badi value hai. Dono tareeke O(n) hain. Hum Kadane wala roop use karte hain kyunki wo is chapter ka tool hai aur use extra array nahi chahiye, par ye dekhna faayde ka hai ki 2 tareeke ek hi idea hain: "yahan khatam hone wala sabse chhota block" hai "abhi ka prefix minus usse pehle ka sabse ooncha prefix".

**Ties se fark nahi padta.** Kadane step me, jab `a[i]` aur `cur + a[i]` barabar hon, to fark nahi padta ki hum kaunsa rakhte hain: `cur` ki value dono taraf wahi hai, aur sirf value use hoti hai. Yahi baat ek hi sabse chhote sum wale 2 alag blocks par lagti hai, jaise khata `-3 4 -3`, jahan pehla `-3` akela aur aakhri `-3` akela, dono ka sum -3 hai. Dono wahi naya total `T - 2 · w` dete hain, aur statement sirf total maangta hai.

## Code likho

Plan kuch lines me aa jaata hai. Pehle sanity checks:

- Kya `T` 64-bit hai, aur kya wo **saari** entries ka sum hai?
- Kya `cur` aur `w` asli pehli entry `a[0]` se shuru hote hain, 0 se nahi? `w` ko 0 se shuru karna yahan sanyog se wahi jawab dega, kyunki khaali block ka matlab hai "kuch na palto". `cur` ko 0 se aur loop ko index 1 se shuru karna `a[0]` chhod dega aur saaf galat hai. Asli shuruaati values har Kadane variant ke liye safe aadat hain.
- Kya update `cur = min(a[i], cur + a[i])` hai, `min` ke saath, `max` nahi?
- Kya kuch bhi palatne se pehle `w < 0` check hai?
- Kya `2 * w` 64 bits me compute hota hai? C++ me `long long w` ke saath `2 * w` 64-bit hai. Java me `long w` ke saath `2 * w` bhi.

Ye raha C++ program, wahi jo code tabs me hai:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        total += a[i];
    }
    long long cur = a[0], worst = a[0];
    for (int i = 1; i < n; i++) {
        cur = min(a[i], cur + a[i]);
        worst = min(worst, cur);
    }
    long long ans = worst < 0 ? total - 2 * worst : total;
    cout << ans << '\n';
    return 0;
}
```

Code me `w` ka naam `worst` hai. Yahan `min` 2 `long long` values par `std::min` hai. Dono arguments ka type ek hona chahiye, jo `a` ko `long long` rakhne ki ek aur wajah hai.

Aur Java program, line-ba-line wahi:

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        long total = 0;
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            total += a[i];
        }
        long cur = a[0], worst = a[0];
        for (int i = 1; i < n; i++) {
            cur = Math.min(a[i], cur + a[i]);
            worst = Math.min(worst, cur);
        }
        long ans = worst < 0 ? total - 2 * worst : total;
        System.out.println(ans);
    }
}
```

Poore program ki `In` class numbers ko `BufferedReader` aur `StringTokenizer` se padhti hai, kyunki `2 · 10^5` numbers itna input hai ki dheema reader fark daal de.

**Yahan overflow kaisa dikhta hai.** 4 entries wala edge test lo, saari `-10^9`. Sahi jawab `4 · 10^9` hai: sab kuch palto. Jo Java version `total`, `cur` aur `worst` ko `int` me rakhta hai wo 0 print karta hai. Total `-4 · 10^9` wrap hokar `294967296` ban jaata hai, `2 * worst` wrap hokar wahi number ban jaata hai, aur unka fark 0 hai. Kuch crash nahi hota aur koi warning nahi aati. `-10^9` ki 70000 entries wale test par wahi code `70000000000000` ki jagah `-917977088` print karta hai.

**Brute force ke against test karo.** Ek chhota stress script un 5 minute ke laayak hai jo use likhne me lagte hain: `n` 8 tak aur entries -5 se 5 tak ke random khate banao, har ek par fast solution aur brute force chalao, aur pehle fark par ruk jao. Chhoti values ties aur zeros ko aam bana deti hain, jahan `w < 0` versus `w <= 0` aur khaali-block wale sawaal rehte hain. Aisa loop "hamesha palto" ko kuch hi koshishon me pakad leta hai, kyunki chhote `n` par sirf positive entries wale random khate aksar aate hain. Ye "sabse negative card palto" ko turant pakadta hai. Ye `int` overflow nahi pakadta, kyunki chhoti values chhote totals deti hain; uske liye jaan-boojh kar `10^9` ke paas ki entries wala test chahiye, isiliye hidden tests me aise kai hain.

[[code-tabs]]

Saare 5 versions wahi 1 pass karte hain. Python wala list ko `sum` se jodta hai aur phir `min` loop chalata hai; Python integers kabhi overflow nahi hote, to wahan type ka sawaal nahi uthta, par `worst < 0` check uthta hai. C version array store bhi nahi karta: wo har number padhte hi `total`, `cur` aur `worst` update karta hai. JavaScript version plain numbers use karta hai, jo lagbhag `9 · 10^15` tak exact hain, hamare sabse bade totals lagbhag `2 · 10^14` se safely upar.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum `cur` dekhte hain, har index par khatam hone wala sabse chhota block sum, aur `worst`, ab tak ka sabse chhota, aur phir aakhri formula.

[[visual:flip-block-dry-run]]

Pehli entry ke baad `cur` -3, -7, -5, -11, -10 banta hai, `worst` -11 par khatam hota hai, aur program `-5 - 2 · (-11) = 17` print karta hai.

**Time complexity:** O(n). Padhne aur jodne ka 1 pass, Kadane ka 1 pass, har entry par O(1) kaam. `n = 2 · 10^5` ke liye ye lagbhag `4 · 10^5` simple steps hain, brute force ke lagbhag `2 · 10^10` ke saamne.

**Space complexity:** Jaisa likha hai, array ke liye O(n), aur input ke alaawa O(1) agar Kadane step ko padhne wale loop me mila do, jaise C version karta hai.

Dilchasp observations:

- **Chaal jawab ko `-2 · s` se badalti hai.** Poore-array wale sawaal ko "chaal kya badalti hai?" me badalne se problem 1 block sum tak simat gaya.
- **Sabse bada total matlab sabse chhota block.** Lesson ka Kadane sabse achha block dhoondhta hai; yahan hamein uska aaina chahiye, sabse bura block, `max` ki jagah `min` ke saath.
- **"Zyada se zyada 1" matlab ek check.** Optional chaal 1 line `if (w < 0)` ban jaati hai.
- **Jawab kabhi negative nahi hota.** Sab kuch palatne se `-T` milta hai, to jawab kam se kam `T` aur `-T` me se bada hai.
- **Block me aise cards ho sakte hain jo bure ho jaate hain.** 2 negative runs ke beech ka chhota positive card unhe jodne ke liye qurbaan karne laayak hai.

Humne kaise test kiya:

- Brute force, jo har block aur koi-chaal-nahi try karta hai, ne har chhota test check kiya.
- Khate jinme har entry positive hai, chhote aur `2 · 10^5` entries par, "hamesha palto" pakadte hain.
- Khate jinme kuch chhote positives wala ek lamba negative block hai, aur usse door 1 akeli bahut negative entry, "sabse negative card palto" pakadte hain.
- `10^9` aur `-10^9` ki entries, unme se 70000 tak, totals ko lagbhag `7 · 10^13` tak le jaati hain aur `int` pakadti hain.
- Random chhoti values wali `2 · 10^5` entries O(n^2) brute force pakadti hain: wo 1 second ki limit ke saamne lagbhag 13.7 seconds chalta hai.
- 1-entry khate check karte hain ki 1 entry ka block, ya koi block nahi, sabse chhote size par chalta hai.

Aam galtiyaan:

- Sabse chhote sum wala block palatna tab bhi jab wo sum positive ho.
- Sirf sabse negative entry palatna.
- Total ya block sums ko 32-bit `int` me rakhna.
- Aadat se Kadane step me `max` use karna, jo sabse bure ki jagah sabse achha block dhoondhta hai.
- Poore khate ke total ki jagah palte gaye block ka sum print karna.

Is chapter ke related problems: `worst-loss-stretch` (akela sabse chhota block sum, theek wahi tool jo yahan use hua), `best-stretch-one-deletion` (block me ek alag 1-baar ka badlaav, dono taraf se Kadane se hal) aur `circular-ring-best-sum` (jahan "total minus sabse bura block" phir aata hai, ek gol ghere ke liye).

Interview follow-ups:

- **Agar theek 1 block palatna zaroori ho to?** Tab `w < 0` check hat jaata hai, aur jawab hamesha `T - 2 · w` hai. All-positive khate par ye sabse chhota card palatta hai.
- **Agar tum 2 tak blocks palat sako jo overlap na karein to?** Tumhe sabse chhote kul sum wale 2 disjoint blocks chahiye: minimum wala Kadane left se aur right se chalao, aur har split point par ek left block ko ek right block se jodo.
- **Agar block palatne ki fee `c` ho to?** Tab sirf tab palto jab `-2 · w > c`, yaani jab faayda fee se zyada ho.
- **Agar block print karna ho to?** Wo index yaad rakho jahan abhi ka `cur` block shuru hua, aur har baar `w` behtar hone par use end index ke saath save karo.
- **Agar palatne ki jagah tum block ko double kar sako to?** Sum `s` wala block double karne se `s` judta hai, to ab tumhe **sabse bade** sum wala block chahiye, seedha Kadane, aur chaal tabhi madad karti hai jab wo sum positive ho.

**Revision card:** sum `s` wala block palatne se total `T - 2 · s` ho jaata hai; `cur = min(a[i], cur + a[i])` se sabse chhota block sum `w` dhoondho; `w < 0` ho to jawab `T - 2 · w`, warna `T`; O(n); 64-bit.

**Jab koi chaal array ka ek hissa badle, to pehle likho ki chaal jawab me kya jodti hai: yahan wo `-2 · s` hai, aur sabse achhi chaal bas sabse chhote sum wala block hai, sirf tab use ki jaaye jab wo madad kare.**
