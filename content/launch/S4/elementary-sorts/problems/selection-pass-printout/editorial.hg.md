## Samasya

**Ek shelf par `n` dibbe hain jinke wajan `w_1 … w_n` hain. Us par selection sort chalao: pass `i` me jagah `i` se `n` tak sabse halka dibba dhoondho (tie par sabse baayein wala) aur use jagah `i` wale dibbe se swap karo. Har ek `n − 1` pass ke baad poori shelf print karo.**

```
Input:
6
300 150 500 150 250 100

Output:
100 150 500 150 250 300
100 150 500 150 250 300
100 150 150 500 250 300
100 150 150 250 500 300
100 150 150 250 300 500
```

Ye chapter ka pehla problem hai, aur jis file se tum shuru karte ho wo khaali hai. Input padhna, loops aur printing sab tum khud likhte ho. Kaam tez sort karna nahi hai. Kaam ek exact algorithm ka **har step** dikhana hai, to har line wahi honi chahiye jo selection sort sach me karta hai.

## Samasya samjho

> **Note:** Jab problem har step ke baad state print karne ko kahe, to har step ke rules utne hi zaroori hain jitna final answer. Do programs same sorted shelf par khatam ho sakte hain aur phir bhi beech me alag lines print kar sakte hain.

Statement ko tod kar dekho:

- **Pass `i` sirf jagah `i` se `n` tak dekhta hai.** Jagah `1` se `i − 1` par pehle se sabse halke dibbe order me hain, aur unhe phir kabhi nahi chhuaa jaata.
- **Har pass me ek swap.** Baaki ka sabse halka dibba jagah `i` wale dibbe se jagah badalta hai. Aur kuch nahi hilta.
- **Tie sabse baayein wale ko jaata hai.** Agar jagah 2 aur 4 dono par sabse halka wajan hai, to jagah 2 wala dibba chuna jaata hai.
- **Ek pass kuch na hilaaye, ye ho sakta hai.** Agar sabse halka dibba pehle se jagah `i` par hai, to swap khud se hi hota hai. Line phir bhi print hoti hai.
- **Theek `n − 1` lines.** Pass `n − 1` ke baad sirf 1 dibba bachta hai, aur wo sabse bhaari hai, to pass `n` hota hi nahi.

Hal ka dhaancha:

```
weights -> n - 1 lines, the shelf after each pass
```

### Input ke sawaal

- Kitne dibbe? **2 se 200.** Kam se kam 1 pass hamesha hai.
- Kitne bhaari? **1 se 10^6 gram**, to `int` kaafi hai.
- Kya 2 dibbon ka wajan same ho sakta hai? **Haan.** Wahin tie ka rule kaam aata hai.

### Output ke sawaal

- Kitna print karna hai? 200 numbers ki 199 lines tak, lagbhag 40,000 numbers. Output ek string me banao aur ek baar print karo.

## Hal tak pahuncho

Chalo kuch shelves haath se karte hain. Code me jagah 0-based hai, to "jagah 1" index 0 hai.

**Example 1:** upar wala sample. Index 0 se haath se chalao:

- Pass 1, `i = 0`: scan `m = 0` (300) se shuru hota hai. Index 1 (150) halka hai, to `m = 1`. Index 3 phir 150 hai, strictly halka nahi, to `m` 1 hi rehta hai. Index 5 (100) halka hai, to `m = 5`. Index 0 aur 5 swap karo: `100 150 500 150 250 300`.
- Pass 2, `i = 1`: `m` 1 (150) se shuru hota hai. Baad me kuch bhi 150 se halka nahi, to `m = 1` aur swap kuch nahi badalta. Line pehle jaisi hai.
- Pass 3, `i = 2`: `m` 2 (500) se shuru hokar 3 (150) par jaata hai. Swap: `100 150 150 500 250 300`.
- Pass 4 250 ko aage laata hai, pass 5 300 ko aage laata hai.

**Kyun ye example?** Isme ek dibba poori shelf paar karta hai, ek pass me kuch nahi hilta, aur do dibbe barabar hain, to ek saath saare 3 rules test hote hain.

**Example 2:** `40 30 20 10` → `10 30 20 40`, `10 20 30 40`, `10 20 30 40`.

**Kyun ye example?** Ek swap dono siron ko ek saath theek kar deta hai. Aakhri pass ko shelf pehle se sorted milti hai, aur line phir bhi print honi chahiye.

**Example 3:** `5 2 2` → `2 5 2`, phir `2 2 5`.

**Kyun ye example?** Sabse baayein 2 chunne se `2 5 2` milta hai. Sabse daayein 2 chunne se pass 1 ke baad hi `2 2 5` mil jaata. Final shelf same, pehli line alag. Yahi test do rules ko alag karta hai.

Observations:

- Pass `i` ke baad jagah 1 se `i` par `i` sabse halke dibbe sorted hain. Ye selection sort ka **invariant** hai.
- Swaps zyada se zyada `n − 1` hote hain, isliye jab swap mehenga ho tab selection sort use hota hai.
- Selection sort **stable nahi** hai: lamba swap ek dibbe ko same wajan wale doosre dibbe ke upar se kooda sakta hai. Sample 1 me jagah 1 ka 300 jagah 6 par koodta hai. Sirf numbers print hote hain to hum nahi dekh sakte kaunsa 150 kaunsa hai, par tie ka rule phir bhi lines tay karta hai.

### Brute force

Search language ko karne do. Har pass me `min(a[i:])` baaki ka sabse halka wajan deta hai, aur `a.index(value, i)` `i` se uski pehli jagah deta hai, jo theek sabse baayein wala hai. Swap karo aur print karo.

```
for i in 0 .. n - 2:
    m = a.index(min(a[i:]), i)
    swap a[i], a[m]
    print a
```

Ye sahi hai aur is par bharosa karna aasaan hai. Ye har pass me baaki shelf do baar padhta hai (ek baar `min` ke liye, ek baar `index` ke liye), kul lagbhag `n²` steps: `n = 200` ke liye 40,000, kuch bhi nahi.

### Optimal

Saaf version lesson wala selection sort hai, do loops me likha hua. `m` rakho, is pass me ab tak dekhe sabse halke dibbe ki jagah. Use sirf tab hilao jab koi dibba **strictly** halka ho. Scan khatam hone par ek baar swap karo.

Yahan isse tez koi tareeka nahi hai, aur ye seedhe kehna chahiye: humein `n` numbers ki `n − 1` lines print karni hain, jo pehle se lagbhag `n²` numbers hain. To brute force aur optimal dono ki time complexity O(n²) hai. Do loops bas wo program hain jo tum C++ ya Java me likhoge, jahan ek line me `min` aur `index` nahi hota.

Ab lalchaane wale galat raaste.

**Galat raasta 1: `a[j] <= a[m]`.** Ye nuksaan-rahit lagta hai, wajan to same hai. **Par ye galat answer deta hai!** `<=` ke saath `m` same wajan ke baad wale dibbon par chalta rehta hai, to sabse daayein halka jeet jaata hai. `5 2 2` par pehli line `2 5 2` ki jagah `2 2 5` ban jaati hai.

**Galat raasta 2: scan ke dauraan swap.** Kuch log inner loop ke andar `if (a[j] < a[i]) swap(a[i], a[j]);` likhte hain. Shelf phir bhi sorted khatam hoti hai, par ek pass me dibbe kai baar hilte hain. Sample 1 par pass 1 `100 150 500 150 250 300` nahi, balki `100 300 500 150 250 150` print karta hai.

> **Note:** Selection sort har pass me **ek** swap karta hai. Agar tumhara inner loop swap karta hai, to tumne alag algorithm likha hai, chahe final answer same ho.

**Galat raasta 3: `n` passes.** Loop `for i in 0 .. n − 1` end me ek extra line print karta hai. Aakhri pass me sirf 1 dibba hai, to `n − 2` par ruko.

## Code likho

Pehle sanity checks:

- Kya outer loop theek `n − 1` baar chalta hai?
- Kya `m` `i` se shuru hota hai aur sirf `a[j] < a[m]` par hilta hai?
- Kya har pass me theek ek swap hai, inner loop ke baad?
- Kya har pass ke baad shelf print hoti hai, `m == i` hone par bhi?
- Kya numbers single spaces se alag hain, line ke end me koi space nahi?

C++ program. `swap(a[i], a[m])` vector ke do elements swap karta hai:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    string out;
    for (int i = 0; i < n - 1; i++) {
        int m = i;
        for (int j = i + 1; j < n; j++)
            if (a[j] < a[m]) m = j;
        swap(a[i], a[m]);
        for (int k = 0; k < n; k++) {
            if (k > 0) out += ' ';
            out += to_string(a[k]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
```

Wahi program Java me. Java me do `int` values ke liye swap nahi hota, to hum ek temporary variable `t` lete hain:

```java
for (int i = 0; i < n - 1; i++) {
    int m = i;
    for (int j = i + 1; j < n; j++)
        if (a[j] < a[m]) m = j;
    int t = a[i]; a[i] = a[m]; a[m] = t;
    for (int k = 0; k < n; k++) {
        if (k > 0) out.append(' ');
        out.append(a[k]);
    }
    out.append('\n');
}
System.out.print(out);
```

[[code-tabs]]

Python me `a[i], a[m] = a[m], a[i]` ek line me swap karta hai, aur `" ".join(map(str, a))` ek line banata hai. C Java ki tarah temporary variable leta hai, aur JavaScript `a.join(" ")` print karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur har pass ke baad `m` aur shelf dekhte hain. Pass 2 par dhyaan do, jahan `m` `i` par hi rehta hai.

[[visual:jar-pass-dry-run]]

**Time complexity:** O(n²). Har pass baaki shelf scan karta hai, `n − 1 + n − 2 + … + 1` comparisons, aur printing `n − 1` lines ke liye har line me `n` numbers hai.

**Space complexity:** shelf ke liye O(n), plus output string.

Tests jo edge cases cover karte hain:

- 2 dibbe, order me aur bina order ke.
- Har dibba barabar: har line same hai.
- Pehle se sorted shelf: kabhi kuch nahi hilta.
- `2 1 1` aur `5 1 4 1` jaise ties, jahan sabse baayein ka rule pehli line tay karta hai.
- Sabse halka dibba bilkul end par, to pass 1 poori shelf ke paar swap karta hai.

Aam galtiyan:

- `<` ki jagah `<=`, to sabse daayein halka jeet jaata hai.
- Inner loop ke andar swap karna.
- `n` lines print karna, ya us pass ki line chhod dena jisne kuch nahi hilaya.
- Har line ke end me ek space.

Is chapter ke related problems: `selection-swap-log` khud swaps print karta hai, aur `bubble-swap-tally` ek alag sort ke swaps ginta hai.

Interview follow-ups:

- **Selection sort zyada se zyada kitne swaps karta hai?** `n − 1`, har pass me ek. Bubble sort lagbhag `n²/2` kar sakta hai.
- **Kya selection sort ko stable bana sakte ho?** Swap ki jagah sabse halka dibba nikaalo aur `i` aur `m` ke beech ke dibbon ko ek jagah daayein shift karo. Tab barabar dibbon ka order bana rehta hai, par har pass me kai dibbe hil sakte hain.

**Revision card:** sabse baayein minimum ke liye strict `<`; scan ke baad har pass me ek swap; `n − 1` lines, un passes ke liye bhi jo kuch nahi hilaate.

**Jab tum har step print karte ho, to har step ke exact rules hi answer hain, sirf sorted result nahi.**
