## Samasya

**`L` metre ke ek band raaste par, marks `0..L-1` ke saath, `n` diye rakhe hain (2 diye ek mark share kar sakte hain). 2 diyon ki doori raaste ke saath chhota raasta hai. 2 alag diyon ke beech sabse chhoti doori print karo.**

```
Input:
5 20
3 17 8 12 6

Output:
2
```

Sort karne par marks `3 6 8 12 17` hain. Padosi 3, 2, 4 aur 5 metre door hain, aur 17 se gate paar karke wapas 3 tak `20 - 17 + 3 = 6` metre hai. Sabse chhota 2 hai, mark 6 aur 8 wale diyon ke beech.

Ye stress-testing chapter ki problem hai, to plan ye hai. "Sort karo aur padosi dekho" wo pehla idea hai jo lagbhag har kisi ko aata hai, aur wo saare 3 samples pass karta hai. Phir bhi wo galat hai. Hum kaagaz par dekhenge kyun, phir ek 40 line ka program likhenge jo failing test khud 2 koshishon me dhoondh leta hai.

## Samasya samjho

Turant code par mat koodo. Raasta ek **loop** hai, aur loop un aadaton ko todte hain jo humne seedhi lines par banayi hain.

Statement ke **3 hisse** hain:

- **Raasta:** `L` metre lamba, marks `0, 1, ..., L - 1`, gate se clockwise gine hue. **Mark `L - 1` ke baad 1 aur metre aapko wapas mark 0 par le aata hai.** To `L - 1` se 0 ka kadam bhi raaste ka ek asli metre hai, kisi bhi aur kadam jaisa.
- **Diye:** `n` diye, marks `p[i]` par, **kisi bhi kram me**, aur **2 diye ek mark share kar sakte hain**.
- **Doori:** jin 2 diyon ke marks me `d` ka fark hai, unke beech aap ek taraf `d` metre chal sakte ho ya doosri taraf, gate paar karke, `L - d` metre. Doori **chhota** wala hai, `min(d, L - d)`.

Sawaal hai **alag diyon** ke saare jodon par sabse chhoti doori. "Alag diye" ka matlab "alag marks" nahi: 1 mark par 2 diye 2 alag diye hain jinki doori 0 hai.

> **Note:** Circle, ghadi ya loop wali kisi bhi problem me code se pehle 2 sawaal zor se poochho: "jod ke paar kya hota hai?" (yahan, gate) aur "uske paar ka kadam kitna lamba hai?" Zyaadatar loop bugs theek wahin rehte hain.

Hal ka dhaancha, hal jaane se pehle:

```
read n, L and the marks -> sort them -> look at the arcs between neighbours, including the one across the gate -> print the smallest
```

### Input ke sawaal

- Kitne diye? **2 se 2 · 10^5 tak.** Hamesha ek joda hai.
- Raasta kitna lamba? **1 se 10^9 metre tak.** `L = 1` par sirf mark 0 hai.
- Kya marks sorted hain? **Nahi.** Wo kisi bhi kram me aate hain.
- Kya marks repeat ho sakte hain? **Haan.** Tab jawab 0 hai.
- Kya numbers `int` me aate hain? **Haan,** har mark aur har doori 10^9 se neeche hai. Hum phir bhi `long long` / `long` use karte hain; isme kuch kharch nahi aur aadat bani rehti hai.

### Output ke sawaal

- Kya print hota hai? **1 number,** metre me sabse chhoti doori.
- Sabse bada mumkin jawab kya hai? **`L / 2` neeche round kiya hua**, theek aamne-saamne khade 2 diyon ke liye. Koi joda loop ke aadhe se zyada door nahi ho sakta.
- Kya ye 0 ho sakta hai? **Haan,** theek tab jab 2 diye ek mark share karein.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** Sample 1, `L = 20`, marks `3 17 8 12 6` → `2`.

**Kyun ye example?** Marks unsorted aate hain, aur sabse paas wala joda (6 aur 8) input me ek doosre ke bagal me nahi. Isme gate ke paar ka ek arc bhi hai (17 se 3, 6 metre) jise hume kam se kam dekhna to padega.

**Example 2:** Sample 2, `L = 100`, marks `60 30` → `30`.

**Kyun ye example?** Sirf 2 diye, sabse chhota `n`. Loop ke 2 raaste 30 aur 70 metre hain, to jawab chhota wala hai.

**Example 3:** Sample 3, `L = 10^9`, marks `750000000 250000007 250000000` → `7`.

**Kyun ye example?** Bade numbers. Jawab raaste ke mukaable bahut chhota hai, aur ye check karta hai ki kuch overflow ya round na ho.

**Example 4:** `L = 7`, marks `5 1` → `3`.

**Kyun ye example?** Ye sabse chhota test hai jo loop dikhata hai. Marks me 4 ka fark hai, par 5 se 6, phir gate par 0, phir 1 tak chalna 3 metre hai. Chhota raasta gate paar karta hai.

**Example 5:** `L = 3`, marks `0 0` → `0`.

**Kyun ye example?** 1 mark par 2 diye. Jawab 0 hai, sabse chhota mumkin, aur jo bhi tareeka repeated marks "saaf" karta hai wo ise kho deta hai.

Chalo pehle diye se shuru karte hain aur Example 1 seedhe tareeke se karte hain: har joda, `d = |p[i] - p[j]|`, doori `min(d, 20 - d)`.

- `3` aur `17`: `d = 14`, doori `min(14, 6) = 6`.
- `3` aur `8`: `d = 5`, doori 5.
- `3` aur `12`: `d = 9`, doori 9.
- `3` aur `6`: `d = 3`, doori 3.
- `17` aur `8`: `d = 9`, doori 9.
- `17` aur `12`: `d = 5`, doori 5.
- `17` aur `6`: `d = 11`, doori `min(11, 9) = 9`.
- `8` aur `12`: `d = 4`, doori 4.
- `8` aur `6`: `d = 2`, doori 2.
- `12` aur `6`: `d = 6`, doori 6.

10 jode, aur sabse chhota 2 hai. Aam taur par ye `n · (n - 1) / 2` jode hain.

Observations:

- **Sorted kram me marks loop ko `n` arcs me kaat dete hain.** Example 1 ke liye: `3→6`, `6→8`, `8→12`, `12→17`, aur `17→(gate)→3`. Unki lambaiyan 3, 2, 4, 5 aur 6 hain, aur milkar poora loop banati hain: `3 + 2 + 4 + 5 + 6 = 20`.
- **Har joda kam se kam 1 poore arc ki doori par hai.** Ek diye se doosre tak kisi bhi taraf chalo, beech ke har arc se guzarte ho. To koi joda sabse chhote arc se zyada paas nahi.
- **Sabse chhote arc ke 2 sire theek utni hi door hain.** Agar ek arc sabse chhota hai, to doosri taraf baaki `n - 1` arcs hain, jo kam se kam utne lambe hain. To sabse chhota arc ek asli doori hai.
- To **jawab `n` arcs me se sabse chhota hai.** Unme se `n - 1` sorted padosiyon ke beech ke gaps hain, aur 1 aur gate ke paar wala arc hai, `L - last + first`.

**Pehle ek galat raasta, aur lalchaane wala.** Seedhi sadak par sabse paas ka joda hamesha sorted kram ke 2 padosi hote hain. To haath likhta hai: sort karo, phir sabse chhota `p[i] - p[i - 1]`. Chalo ise samples par chalaate hain. Sample 1: gaps `3, 2, 4, 5`, ye 2 print karta hai. **Sahi.** Sample 2: 1 gap, `60 - 30 = 30`, ye 30 print karta hai. **Sahi.** Sample 3: gaps `7` aur `499999993`, ye 7 print karta hai. **Sahi.**

Phir verdict Wrong Answer aata hai. Example 4 par, `L = 7` aur marks 5 aur 1, code `1 5` me sort karta hai, 4 ka 1 gap dekhta hai aur 4 print karta hai. **Lekin jawab 3 hai!** Chhota raasta 5 se gate paar karke 1 tak jaata hai. Seedhi sadak ke 2 sire hote hain; loop ka koi sira nahi. Aakhri diya aur pehla diya bhi padosi hain, gate ke through, aur samples ko kabhi iski zaroorat nahi padi, kyunki 3 me se har ek me gate ke paar wala arc lamba hai.

**Seekh: loop par aakhri aur pehla padosi hain. Har "padosi dekho" wale idea ko jod ke liye 1 extra comparison chahiye.**

**Doosra galat raasta.** Koi jod yaad rakhta hai par use `(L - 1 - last) + first` naapta hai: "raasta mark `L - 1` par khatam hota hai, to aakhri diye se ant tak `L - 1 - last` hai, aur shuru se pehle diye tak `first`." Example 4 par ye `(7 - 1 - 5) + 1 = 2` deta hai. **Lekin jawab 3 hai!** Mark `L - 1` se wapas mark 0 ka kadam bhi raaste ka ek metre hai, aur ye formula use chhod deta hai. Samples par wrap arc kabhi sabse chhota nahi, to gayab metre kabhi nahi dikhta. **Seekh: kadam gino, marks nahi. Gate paar karke `last` se `first` tak `(L - last) + first` kadam hain.**

**Teesra galat raasta.** C++ me "marks sort karo" `std::set` se aasan hai: sab insert karo aur kram me wapas padho. Par set har value ek baar rakhta hai. Example 5 par mark 0 ke 2 diye 1 diya ban jaate hain, koi gap hi nahi bachta, aur code wrap arc, 3, print karta hai. **Lekin jawab 0 hai!** **Seekh: set batata hai "kaunsi values aati hain", ye nahi ki "kaunsi cheezein maujood hain". Jab cheezon ki ginti maayne rakhe, list sort karo.**

### Brute force

Seedha tareeka upar wala haath ka hisaab hai: diyon ka har joda, 2 raaston me se chhota.

```
ans = L
for i = 0 .. n - 1:
    for j = i + 1 .. n - 1:
        d = |p[i] - p[j]|
        ans = min(ans, d, L - d)
print ans
```

Ye saaf taur par sahi hai: ye alag diyon ka har joda dekhta hai (index `i < j`, to repeated marks 2 diye hain), aur har jode ke liye chhota raasta leta hai, gate paar karke ya bina. Isko sorting ki zaroorat nahi aur gate ke liye koi special case nahi, kyunki `L - d` hi uske paar ka raasta hai. Isiliye ye achha referee hai: ise galat karna mushkil hai.

Ye kitna dheema hai? `n · (n - 1) / 2` jode hain: `10^5` diyon ke liye lagbhag `5 · 10^9` aur `2 · 10^5` ke liye `2 · 10^10`. Hamara C++ version hamare `10^5`-diye wale tests par 5 se 7 second leta hai aur `2 · 10^5`-diye wale test par lagbhag 20 second, 1 second ki limit ke saamne. 10 diyon par ye turant hai.

### Optimal

Sort karo, phir `n` arcs me se sabse chhota lo.

```
sort p
ans = L
for i = 1 .. n - 1: ans = min(ans, p[i] - p[i - 1])
ans = min(ans, L - p[n - 1] + p[0])
print ans
```

Chalo sort karne ke baad Example 1 chalaate hain:

| i | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| p[i] | 3 | 6 | 8 | 12 | 17 |
| p[i] - p[i - 1] | - | 3 | 2 | 4 | 5 |

- `ans = 20` se shuru karo, poora loop, jahan tak koi jawab nahi pahunch sakta.
- `i = 1`: gap 3, `ans = 3`.
- `i = 2`: gap 2, `ans = 2`.
- `i = 3`: gap 4, `ans` 2 rehta hai.
- `i = 4`: gap 5, `ans` 2 rehta hai.
- Wrap arc: `20 - 17 + 3 = 6`, `ans` 2 rehta hai.

Aur Example 4, `L = 7`, sorted `1 5`: gap 4 hai, phir wrap arc `7 - 5 + 1 = 3` hai, to `ans = 3`. Example 5, `L = 3`, sorted `0 0`: gap `0 - 0 = 0` hai, to `ans = 0`, aur wrap arc `3 - 0 + 0 = 3` use nahi badalta. **Repeated marks ko koi special code nahi chahiye;** wo bas sorted list me rehte hain aur 0 ka gap dete hain.

Ek aur, jahan gate hi sab tay karta hai: `L = 100`, marks `10 95 40 70`. Sort karne par `10 40 70 95`, aur gaps 30, 30 aur 25 hain. Seedhi sadak wala scan yahin rukta hai aur 25 kehta hai. Wrap arc `100 - 95 + 10 = 15` hai: 95 se 5 metre gate tak chalo aur 10 aur mark 10 wale diye tak. To jawab 15 hai, aur mark 95 aur 10 wale diye, list ke sabse bade aur sabse chhote numbers, sabse paas ka joda hain. Line par wo sabse door hote. Yahi palat line aur loop ka poora fark hai.

Chalo ab tak jo pata hai uska recap karte hain:

1. Sorting har diye ko un diyon ke bagal me rakh deti hai jo uske sabse paas ho sakte hain.
2. `n` diyon ke loop me `n` arcs hain, `n - 1` nahi; extra wala gate paar karta hai aur `L - last + first` lamba hai.
3. Repeated marks 2 diye hain, to wo list me rehte hain aur 0 ka gap dete hain.
4. Jawab sabse chhota arc hai, kyunki har joda kam se kam 1 arc ghertaa hai aur sabse chhota arc ek asli doori hai.

`n = 2` ka kya? 2 arcs `d` aur `L - d` hain, to tareeka `min(d, L - d)` deta hai, theek definition. `L = 1` ka kya? Har mark 0 hai, har gap 0 hai, aur jawab 0 hai.

**Ye sahi kyun hai?** Humne observations me dikhaya, par 1 line me kehte hain: `n` arcs loop ko dhak lete hain, har joda kam se kam 1 arc door hai, aur sabse chhote arc ke 2 sire theek utni door hain (doosri taraf ka raasta lamba ya barabar hai). To sabse chhota arc jawab hai.

> **Note:** Dhyaan do ki hum padosi gap ke liye kabhi `min(gap, L - gap)` nahi nikaalte. Iski zaroorat nahi: agar koi padosi gap loop ke aadhe se lamba hota, to baaki arcs milkar chhote hote, aur unme se koi pehle se minimum hota. `L - gap` jodna nuksaan nahi karta, par wo wrap arc ki jagah **nahi** leta. "Maine `L - gap` use kiya, to circle sambhal gaya" apne aap me ek jaal hai.

**C++.**

```cpp
sort(p.begin(), p.end());
long long ans = L;
for (int i = 1; i < n; i++) {
    long long gap = p[i] - p[i - 1];
    ans = min(ans, gap);
}
long long wrap = L - p[n - 1] + p[0];
ans = min(ans, wrap);
```

**Java.**

```java
Arrays.sort(p);
long ans = L;
for (int i = 1; i < n; i++) {
    long gap = p[i] - p[i - 1];
    ans = Math.min(ans, gap);
}
long wrap = L - p[n - 1] + p[0];
ans = Math.min(ans, wrap);
```

Java me `p` ek `long[]` hai. Primitive array par `Arrays.sort` ek quicksort hai, jo hamare tests par tez hai; `Integer[]` par ye boxing ke saath merge sort hota, dheema par is size par phir bhi theek.

**Complexity ke dabbe.** Brute force O(n^2) hai. Sorting O(n log n) hai, aur uske baad O(n) ka 1 pass kaafi hai. Kya sorting chhod sakte hain? Sirf tab jab marks chhote hon: kuch million tak ke `L` ke saath marks ka counting array O(n + L) deta. 10^9 tak ke `L` ke saath sorting hi seedha auzaar hai, aur lagbhag `2 · 10^5 · 18 ≈ 3.6 · 10^6` comparisons limit ke kaafi andar hain.

### Stress test kaise pakadta hai

Ab maan lo humne gate ke baare me socha hi nahi. Humne "sort karo aur padosi dekho" likha, wo samples pass kar gaya, aur judge ne Wrong Answer kaha. Failing input khud dhoondhne ka tareeka ye raha, **3 hisson** ke saath:

1. **Seed wala generator:** ye chhote random tests banata hai, ek hi seed ke liye wahi tests.
2. **Ek brute force jis par bharosa ho:** `min(d, L - d)` wala all-pairs loop.
3. **Compare loop:** har test par dono chalao, aur pehle us test par ruko jahan dono alag hon.

**Chhote aur ghane.** Loop 2 diyon se shuru hota hai aur 9 tak badhta hai, har size ke 2500 tests. Raaste ki lambai `L` 1 se 12 tak random hai, aur har mark `0..L-1` me random. Itne chhote raaston par marks aksar repeat hote hain aur diye aksar gate ke paas baithte hain. 10^9 tak ke `L` wala generator lagbhag kabhi mark repeat nahi karta, aur set wala bug kabhi nahi pakadta.

**Seed.** Dono bhashaon me wahi chhota random generator: `state = state · 6364136223846793005 + 1442695040888963407`, 64 bits me wrap hota hua, aur upar ke 31 bits random number hain. C++ ka `unsigned long long` aur Java ka `long` ek hi tarah wrap hote hain, to dono programs wahi tests banate hain.

Ye raha program. `fast` lalchaane wala "sirf padosi" hal hai.

```cpp
#include <bits/stdc++.h>
using namespace std;

unsigned long long state = 1;   // the seed: change it to get other tests
long long rnd(long long lo, long long hi) {
    state = state * 6364136223846793005ULL + 1442695040888963407ULL;
    return lo + (long long)((state >> 33) % (unsigned long long)(hi - lo + 1));
}

long long brute(vector<long long> p, long long L) {
    long long ans = L;
    for (size_t i = 0; i < p.size(); i++)
        for (size_t j = i + 1; j < p.size(); j++) {
            long long d = llabs(p[i] - p[j]);
            ans = min({ans, d, L - d});
        }
    return ans;
}

long long fast(vector<long long> p, long long L) {   // the solution under test
    sort(p.begin(), p.end());
    long long ans = L;
    for (size_t i = 1; i < p.size(); i++) ans = min(ans, p[i] - p[i - 1]);
    return ans;
}

int main() {
    for (int t = 1; t <= 20000; t++) {
        int n = 2 + (t - 1) / 2500;   // 2500 tests of each size 2..9
        long long L = rnd(1, 12);
        vector<long long> p(n);
        for (auto& x : p) x = rnd(0, L - 1);
        long long b = brute(p, L), f = fast(p, L);
        if (b != f) {
            printf("test %d: n = %d, L = %lld\n", t, n, L);
            for (long long x : p) printf("%lld ", x);
            printf("\nbrute %lld, fast %lld\n", b, f);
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

    static long brute(long[] p, long L) {
        long ans = L;
        for (int i = 0; i < p.length; i++)
            for (int j = i + 1; j < p.length; j++) {
                long d = Math.abs(p[i] - p[j]);
                ans = Math.min(ans, Math.min(d, L - d));
            }
        return ans;
    }

    static long fast(long[] q, long L) {   // the solution under test
        long[] p = q.clone();
        Arrays.sort(p);
        long ans = L;
        for (int i = 1; i < p.length; i++) ans = Math.min(ans, p[i] - p[i - 1]);
        return ans;
    }

    public static void main(String[] args) {
        for (int t = 1; t <= 20000; t++) {
            int n = 2 + (t - 1) / 2500;   // 2500 tests of each size 2..9
            long L = rnd(1, 12);
            long[] p = new long[n];
            for (int i = 0; i < n; i++) p[i] = rnd(0, L - 1);
            long b = brute(p, L), f = fast(p, L);
            if (b != f) {
                System.out.println("test " + t + ": n = " + n + ", L = " + L);
                StringBuilder sb = new StringBuilder();
                for (long x : p) sb.append(x).append(' ');
                System.out.println(sb);
                System.out.println("brute " + b + ", fast " + f);
                return;
            }
        }
        System.out.println("all 20000 tests agree");
    }
}
```

Java me `fast` ek copy sort karta hai (`q.clone()`), taaki test array print ke liye apna kram rakhe. C++ me vectors by value pass hote hain, jo unki copy banata hai, isi wajah se.

**Har lalchaane wale hal ke liye ye kya dhoondhta hai** (seed 1; C++ aur Java wahi print karte hain):

- **Sirf padosi.** Loop **test 2** par rukta hai: `n = 2`, `L = 7`, marks `5 1`. Brute 3, fast 4. Ye hamara Example 4 hai, 2 koshishon me mila. 2 diyon ke saath ye pehle se jitna ho sakta utna chhota hai, to shrink karne ko kuch nahi.
- **1 kam wala wrap arc,** `fast` me line `ans = min(ans, (L - 1 - p.back()) + p[0]);` jodkar. Ye usi **test 2** par rukta hai: brute 3, fast 2. 7 metre ke loop par 5 aur 1 wale 2 diyon par, jahan brute 3 kehta hai wahan 2 dekhna, seedha gate ke paar gayab metre ki taraf ishaara karta hai.
- **`std::set`,** scan se pehle marks set se guzaarkar (aur sahi wrap arc ke saath). Ye **test 1** par rukta hai: `n = 2`, `L = 3`, marks `0 0`. Brute 0, fast 3. Bilkul pehla random test hi repeated mark hai.
- **Sahi hal,** sort, padosi aur `L - p.back() + p[0]`, `all 20000 tests agree` print karta hai.

**Shrinking.** 3 failing tests me pehle se 2 diye hain, minimum. Loop ko sabse chhote size se shuru karne ka yahi inaam hai: jo pehla failure milta hai wo bina extra kaam ke chhota hota hai. Agar kabhi stress run 9 diyon wale test par ruke, to use haath se ya loop me shrink karo: 1 diya hatao, 2 hal phir chalao, aur agar ab bhi alag hon to chhota test rakho. Phir isi tarah chhote numbers aazmao.

> **Note:** 7 ke loop par 2 diyon wala random test aisa hai jise koi sample ki tarah nahi likhega, kyunki wo bahut aasan dikhta hai. Theek isiliye random tests wo bugs pakadte hain jo samples chhod dete hain: unhe nahi pata kaunse cases zaroori dikhte hain.

## Code likho

Agar arcs saaf hain, to code chhota hai. Pehle sanity checks:

- Kya marks numbers ki tarah sort hue, aur kya repeated marks rakhe gaye?
- Kya scan `i = 1` se shuru hota hai aur `i - 1` se compare karta hai?
- Kya wrap arc `L - p[n - 1] + p[0]` hai, bina `- 1` ke?
- Kya `ans` `L` se shuru hota hai, jo kisi bhi asli jawab se bada hai?
- Kya `n = 2` ke liye jawab print hota hai, jahan loop me sirf 1 gap hai?

**Input size ke baare me.** Sabse bade tests me 2 · 10^5 marks hain, ya 9 digits tak ke 8 · 10^4 marks. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class se padhta hai (`StringTokenizer` ke saath ek `BufferedReader`).

[[code-tabs]]

C++ aur Java code line-by-line milte hain: padho, sort karo, padosiyon par 1 pass, phir wrap arc. C version `qsort` ek aise comparison ke saath use karta hai jo `(a > b) - (a < b)` lautaata hai, jo bade values par `a - b` ki tarah kabhi overflow nahi karta. JavaScript version 1 aur lalchaane wala bug chhupata hai: plain array ka bina comparison wala `sort()` numbers ko **text** ki tarah sort karta hai, to `[10, 9, 100]` ban jaata hai `[10, 100, 9]`. Hum iske bajaay ek `Float64Array` sort karte hain, jo value se sort karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum sorted marks, har padosi gap, aur gate ke paar ka arc dekhte hain.

[[visual:lamp-gaps-dry-run]]

Gaps 3, 2, 4 aur 5 hain, to sabse chhota `i = 2` par 2 tak girta hai. Gate ke paar ka arc `20 - 17 + 3 = 6` hai, to jawab 2 rehta hai.

**Time complexity:** sort ke liye O(n log n) aur scan ke liye O(n), to kul O(n log n). `n = 2 · 10^5` ke liye ye kuch million steps hain, brute force ke `2 · 10^10` jodon ke saamne.

**Space complexity:** marks rakhne ke liye O(n).

Dilchasp observations:

- **Sorting "sabse paas ka joda" ko "sabse paas ke padosi" bana deti hai**, 1 dimension me. Line par `n - 1` padosi gaps hain; loop par `n`, kyunki sire mil jaate hain.
- **Arcs jodkar `L` banate hain.** Ye muft ka sanity check deta hai, aur ye bhi saabit karta hai ki sabse chhota arc zyada se zyada `L / n` hai.
- **Jod hi wo jagah hai jahan loops toot-te hain.** Bhoola hua wrap arc aur 1 metre kam wala wrap arc ek hi jagah ke 2 alag bugs hain.
- **Data structures data badal dete hain.** Set repeats hata deta hai, text sort numbers ka kram badal deta hai. Jaano ki tumhara container tumhare input ke saath kya karta hai.
- **Chhota, ghana generator loop bugs jaldi pakadta hai.** Chhote loops diyon ko hamesha gate ke paas aur ek hi mark par rakhte hain.

Humne kaise test kiya:

- All-pairs brute force ne har chhota test check kiya.
- Tests jahan gate ke paar ka arc akela sabse chhota hai (1 se 5 metre), loop ke aadhe se zyada door 2 diye, aur sabse lambe raaste ke sire (`0` aur `999999999`) bhoola hua wrap arc pakadte hain.
- Barabar doori par rakhe diye, jahan wrap arc har gap ke barabar hai, aur marks 0 aur 1 wala 2 metre ka loop 1 kam wala wrap arc pakadte hain.
- Share kiye marks (beech me, dono siron par, saare diye 1 mark par, aur 1000 metre ke loop par 2 · 10^5 diye) set pakadte hain.
- 10^5 aur 2 · 10^5 diye all-pairs brute force pakadte hain.
- Theek aamne-saamne 2 diye, aur odd `L`, sabse bade jawab check karte hain.

Aam galtiyan:

- Gate ke paar ka arc bhoolna.
- Use `L - 1 - last + first` naapna.
- Set se sort karna, ya "safe rehne ke liye" duplicates hatana.
- Bina sort kiye input ke kram me padosi compare karna.
- Padosi gaps par `min(gap, L - gap)` use karna aur maan lena ki isse loop sambhal gaya.
- JavaScript me numbers ko text ki tarah sort karna.

Is chapter ke related problems: `longest-stretch-sum-at-most-s` (ek sliding window jo samples pass karti hai aur negative values par toot-ti hai) aur `delete-one-strictly-increasing` (ek one-pass check jiske shortcuts pehli aur aakhri position par toot-te hain, hamare gate jaisa hi kinaara).

Interview follow-ups:

- **Agar ye bhi print karna ho ki kaunse 2 diye sabse paas hain?** Marks ki jagah indices ko mark ke hisaab se sort karo, aur jab `ans` behtar ho to joda yaad rakho. Interviewer se tay karo ki tie par kaunsa joda print karna hai.
- **1 naya diya kahan rakhein taaki wo baaki sab se jitna ho sake door ho?** Sabse lambe arc ke beech me, wrap arc samet. Wahi arcs, par minimum ki jagah maximum.
- **Agar diye ek-ek karke jude, aur har ek ke baad jawab print karna ho?** Marks ko counts ke saath ek ordered set me rakho (ya multiset), aur jab diya jude, sirf uske 2 padosi dekho, siron par wrap karte hue. Har kadam O(log n) hai.
- **Agar positions decimals wale degrees me angles hon?** `L = 360` ke saath wahi tareeka, par dhyaan se compare karo: floating point me 2 barabar angles aakhri digit me alag ho sakte hain.
- **Multiset version kaise test karoge?** Wahi stress loop: har jude diye ke baad all-pairs brute, chhote loops par jahan marks repeat hote hain.

**Revision card:** marks sort karo (repeats rakho); jawab padosi gaps aur wrap arc `L - last + first` me se sabse chhota hai; O(n log n); jaal: wrap arc nahi, 1 kam wala wrap arc, 0 chhupaane wala set, text sort; chhote random loops par all-pairs `min(d, L - d)` se jaancho.

**Loop ek line hai jiske sire jude hain: line par kaam karne wala har idea phir bhi kaam karta hai, bas yaad rakho ki aakhri aur pehla bhi padosi hain, aur chhote loops wala stress test bhool jaane par yaad dila dega.**
