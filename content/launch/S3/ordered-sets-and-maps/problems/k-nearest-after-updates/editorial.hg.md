## Samasya

**Ek dabba alag alag integers rakhta hai. Lines `insert v` aur `erase v` use badalti hain. Har line `near x k` ke liye dabbe ke wo `k` numbers print karo jo `x` ke sabse paas hain, sabse paas wala pehle, tie par chhota number pehle, ya sab agar `k` se kam hon, ya `NONE` agar dabba khaali ho.**

```
Input:
8
insert 10
insert 4
insert 20
insert 7
near 8 3
near 15 2
erase 7
near 7 5

Output:
7 10 4
10 20
4 10 20
```

Dabbe me 4, 7, 10 aur 20 ke saath number 8 7 se 1 door, 10 se 2 door, 4 se 4 door aur 20 se 12 door hai. To `near 8 3` `7 10 4` print karta hai. 15 ke liye 10 aur 20 dono 5 door hain, aur chhota 10 pehle jaata hai. 7 nikalne ke baad `near 7 5` 5 numbers chahta hai par dabbe me sirf 3 hain. Wo saare 3 print karta hai: 4 aur 10 dono 3 door (4 pehle), phir 20.

## Samasya samjho

Turant code par mat koodo. Pehle pakka kar lete hain ki kya print hota hai.

Statement ko tod kar dekho:

- **Dabba ek set hai.** Koi number 2 baar nahi aata. Pehle se maujood number ka `insert v` kuch nahi badalta, aur na maujood number ka `erase v` kuch nahi badalta.
- **"Sabse paas" ka matlab sabse chhota `|v − x|`.** Isse farak nahi padta ki `v` `x` ke upar hai ya neeche.
- **Order tay hai.** Distance se sort karo, aur barabar distance par khud number se. To line unique hai: kabhi koi choice nahi karni padti.
- **`x` khud dabbe me ho bhi sakta hai aur nahi bhi.** Agar hai, to uska distance 0 hai aur wo pehle aata hai.
- **`k` dabbe se bada ho sakta hai.** Tab hum dabbe ka har number usi order me print karte hain.

Hal pata nahi, par dhaancha pata hai:

```
keep the box sorted -> for near x k, find where x would go -> walk outward, 1 number at a time, always taking the nearer side -> stop after k numbers or when both sides run out
```

> **Note:** Is chapter ki pichhli samasya, `closest-value-queries`, ko sirf akela sabse paas wala number chahiye tha. Yahan hume poori ranking ke pehle `k` chahiye. `x` ke 2 padosi ab bhi shuruaat hain, par ab hum chalte rehte hain, aur walk ke beech me dono sides khatam ho sakti hain.

### Input ke sawaal

- Kitni lines? **1 se 4 · 10^4 tak.** Dabba 4 · 10^4 tak numbers rakh sakta hai.
- `k` kitna bada? **1 se 4 · 10^4 tak, aur saare `k` ka jod zyada se zyada 7 · 10^4 hai.** Ye bound zaroori hai. Iska matlab kul output chhota hai, isliye har `near` line par O(k) kaam chal sakta hai, par O(dabbe ka size) nahi.
- Numbers kitne bade? **−2 · 10^9 se 2 · 10^9 tak.** Har ek 32-bit `int` me aata hai. Par distance nahi: −2 · 10^9 se 2 · 10^9 tak 4 · 10^9 hai, aur `int` zyada se zyada 2147483647 rakhta hai. **Distances ko 64 bits chahiye**: C++ me `long long`, Java me `long`.

### Output ke sawaal

- Kya print karna hai? **Har `near` ki 1 line**: ek ek space se alag numbers, ya `NONE`.
- Ek line par kitne numbers? **`min(k, dabbe ka size)`**, aur jab wo 0 ho to `NONE`.
- Kya ye unique hai? **Haan**, tie rule ki wajah se.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle chhote cases haath se dekhte hain.

**Example 1:** pehla sample, jo `7 10 4`, `10 20`, `4 10 20` par khatam hota hai.

**Kyun ye example?** Isme ek tie hai (15 10 aur 20 dono se 5 door hai) aur dabbe se zyada numbers ki maang hai. Aakhri line me bhi bilkul pehle step par tie hai: 4 aur 10 dono 7 se 3 door hain. Pehli line bhi dekho: 8 ke sabse paas ke 3 hain 7, phir 10, phir 4. Walk left, right, left jaati hai. Wo pehle ek side poori nahi leti.

**Example 2:** dabba `−2000000000`, `1500000000`, `2000000000`, `near 1000000000 3` aur `near -1999999999 2` ke saath → `1500000000 2000000000 -2000000000` aur `-2000000000 1500000000`.

**Kyun ye example?** Har number `int` me aata hai, par distances nahi. 10^9 se neeche −2 · 10^9 tak 3000000000 hai. `int` me wo wrap ho kar −1294967296 ban jaata hai, jo sabse chhota distance lagta hai. `int` distances wala program pehle `-2000000000` print karta hai.

**Example 3:** khaali dabbe par `near 0 2`, phir dabba `5`, `−5` aur `near 0 4`, phir `erase 5` ke baad `near 0 1` → `NONE`, `-5 5`, `-5`.

**Kyun ye example?** Khaali dabbe ko `NONE` print karna hai. Phir 5 aur −5 distance 5 par tie karte hain, aur chhota −5 pehle aana chahiye. 2 numbers hone par 4 maangne se sirf 2 print hote hain. `erase 100` kuch nahi hataata aur kuch nahi todna chahiye.

### Brute force

Seedha tareeka: dabbe ko kisi bhi set me rakho. Har `near x k` ke liye saare numbers ek list me copy karo, unhe pair `(|v − x|, v)` se sort karo, aur pehle `k` print karo.

```
for each near x k:
    if box is empty: print NONE
    else:
        order = sort(box, key = (abs(v - x), v))
        print the first min(k, len(order)) of order
```

Ye sahi kyun hai? Pair se sort karna statement ke order ki hi definition hai: pehle distance se, phir number se. Us list ke pehle `k` theek wahi hain jo hume print karne hain.

Ye kitna tez hai? Har `near` line poora dabba sort karti hai: `n` numbers ke dabbe ke liye O(n log n). Dabbe me 2 · 10^4 numbers aur 2 · 10^4 `near` lines ke saath ye 2 · 10^4 numbers ke 2 · 10^4 sorts hain, arabon comparisons. Iska hamara C++ version aise test par 12 seconds se zyada chala. Hum ise chhote tests check karne ke liye rakhte hain.

Dikkat ye hai ki hum sab kuch sort karte hain, par print sirf `k` numbers karte hain, aur `k` aksar bahut chhota hota hai. Hume ranking aage se, 1 number ek baar me, baaki ko chhue bina banane ka tareeka chahiye.

### Optimal

**Step 1: sabse paas wale numbers `x` ke aas paas baithte hain.** Dabbe ko sorted order me socho, aur wo jagah mark karo jahan `x` jaata. Left ka sab kuch `x` se chhota hai, right ka sab kuch kam se kam `x` hai.

Left side par numbers left jaate hue `x` se door hote jaate hain. Agar `a < b < x`, to `x − a > x − b`. Right side par wo right jaate hue door hote jaate hain. To left side ka sabse paas wala number jagah ke theek left wala hai, aur right side ka sabse paas wala uske theek right wala. Kul milakar sabse paas wala in 2 me se ek hai.

**Step 2: `k` sabse paas wale jagah ke aas paas ek window hain.** Ye chaabi wali baat hai. Maan lo left ka ek number `a` print hone wale `k` me hai. Tab `a` aur `x` ke beech ka har number `a` se zyada paas hai (strictly, kyunki numbers alag hain), isliye wo `a` se pehle print hota hai. Right par bhi yahi hota hai. To print hone wale numbers hamesha ye hain: jagah ke theek left ke kuch numbers, bina chhed ke, aur uske theek right ke kuch numbers, bina chhed ke. Wo `x` ke aas paas 1 window banate hain.

Isse ek walk milti hai. 2 pointers rakho:

- `l`: left ka agla bina use hua number (window ke neeche ka sabse bada number);
- `r`: right ka agla bina use hua number (window ke upar ka sabse chhota number).

Har step par ranking ka agla number ya to `l` wala hai ya `r` wala: koi bhi aur bina use hua number Step 1 ke hisaab se inme se kisi ek se door hai. To hum 2 ko compare karte hain, paas wala lete hain, aur sirf wahi pointer bahar ki taraf hilaate hain. Hum ye `k` baar dohraate hain, ya jab tak dono pointers ends se bahar na nikal jaayein.

**Step 3: tie rule.** Jab dono barabar paas hon, to pehle kaun? `l` wala `x` se neeche hai aur `r` wala kam se kam `x` hai, isliye `l` wala chhota number hai. Statement kehta hai chhota pehle, isliye tie par hum left lete hain. Code me ye `<=` hai:

```
take left  if  x - left <= right - x
```

`<` ke saath tie right ko, bade number ko, jaata, aur Example 1 `near 15 2` ke liye `20 10` print karta.

Kya ek hi side ke 2 numbers me tie ho sakta hai? Nahi. 1 side par saare distances alag hain, kyunki saare numbers alag hain. To 2 pointers ke beech `<=` hi poora tie rule hai.

**Step 4: pointers kahan se shuru hote hain?** C++ me `lower_bound(x)` kam se kam `x` wala sabse chhota number deta hai. Wo right side ka pehla number hai, isliye `r` wahan se shuru hota hai. Left ka pehla number usse theek pehle wala hai. Hum left pointer ko ek iterator `l` ki tarah rakhte hain jo `r` ke barabar shuru hota hai, aur left number ko `*prev(l)` se padhte hain. Jab use lete hain, to `--l` karte hain.

```cpp
auto r = vals.lower_bound(x);
auto l = r;
for (int got = 0; got < k && (l != vals.begin() || r != vals.end()); got++) {
    long long w;
    if (r == vals.end() || (l != vals.begin() && x - *prev(l) <= *r - x)) {
        --l;
        w = *l;
    } else {
        w = *r;
        ++r;
    }
    // print w
}
```

`l` ko seedha left number par point karne ki jagah usse "1 aage" kyun rakhte hain? Kyunki `set` ka iterator `begin()` se pehle point nahi kar sakta. Jab left side khatam ho jaaye, to left pointer ko "kuch nahi bacha" kehna chahiye. Hamare layout me wo `l == vals.begin()` hai, ek valid iterator. Agar hum seedha left number par point karte, to "kuch nahi bacha" ke liye `begin()` se pehle ka iterator chahiye hota, aur `prev(begin())` undefined behaviour hai. Standard library ke andar `reverse_iterator` bhi isi layout se kaam karta hai.

Condition dhyaan se padho. Hum right number lete hain jab left side khaali ho, ya jab right side khaali na ho aur strictly zyada paas ho. Hum left number lete hain jab right side khaali ho, ya jab left side khaali na ho aur kam se kam utna hi paas ho. Har `*prev(l)` `l != vals.begin()` se guarded hai, aur har `*r` `r != vals.end()` se. Tests ka order maayne rakhta hai: `r == vals.end() ||` pehle aata hai, isliye `*r` sirf tab padha jaata hai jab `r` valid ho. Aur `l != vals.begin() &&` `*prev(l)` se pehle aata hai, isliye `prev` sirf tab call hota hai jab allowed ho.

Loop tab bhi rukta hai jab dono sides khaali hon, isliye dabbe se bada `k` bina kisi special case ke sambhal jaata hai.

**Step 5: types.** `x − *prev(l)` aur `*r − x` me se har ek 4 · 10^9 tak ho sakta hai. Hum set me numbers `long long` ki tarah rakhte hain, isliye har antar 64 bits me nikalta hai. Agar tum unhe `int` me rakho, to ghataane se pehle cast karo: `(long long)x - *prev(l)`. `(long long)(x - *prev(l))` likhna bahut der hai, kyunki ghataana `int` me pehle hi overflow ho chuka.

Chalo ise Example 1 par chalaate hain. Dabba `4 7 10 20` hai.

- `near 8 3`: `lower_bound(8)` 10 hai, to right pointer 10 par hai aur left number 7 hai. 8 − 7 = 1 ko 10 − 8 = 2 se compare karo: 7 lo. Ab left number 4 hai. 8 − 4 = 4 ko 2 se compare karo: 10 lo. Ab right number 20 hai. 4 ko 20 − 8 = 12 se compare karo: 4 lo. Hamare paas 3 hain. `7 10 4` print karo.
- `near 15 2`: `lower_bound(15)` 20 hai. Left number 10 hai. 15 − 10 = 5 ko 20 − 15 = 5 se compare karo: tie, `<=` left leta hai, 10. Ab left number 7 hai. 8 ko 5 se compare karo: 20 lo. `10 20` print karo.
- `erase 7`: dabba `4 10 20` hai.
- `near 7 5`: `lower_bound(7)` 10 hai. Left number 4 hai. 3 ko 3 se compare karo: tie, 4 lo. Ab left side khaali hai (`l == begin()`), to 10 lo, phir 20. Ab dono sides khaali hain, aur loop 3 numbers ke baad rukta hai. `4 10 20` print karo.

Saari 3 lines match karti hain.

**Ye sahi kyun hai?** Hum ek invariant saabit karte hain: har step se pehle, ab tak liye gaye numbers theek ranking ke pehle numbers hain, order me, aur wo 2 pointers ke beech ki window bharte hain.

- Shuru me kuch nahi liya gaya, aur window khaali hai: dono pointers `x` ki jagah par baithe hain. Sahi.
- Ek step par har bina use hua number window ke bahar hai, ya to `l` ke left me ya `r` ke right me. Step 1 ke hisaab se left ka sabse paas bina use hua number `l` wala hai, aur right ka `r` wala. To ranking ka agla number in 2 me se ek hai. Hamara comparison, Step 3 ke tie rule ke saath, theek wahi chunta hai jise ranking pehle rakhti hai. Use lene se window us side 1 badh jaati hai. Invariant phir sahi hai.

`min(k, n)` steps ke baad humne ranking ke pehle `min(k, n)` numbers print kar diye, jo jawab hai.

**Ye kitna tez hai?** Har `near` line O(log n) me 1 `lower_bound` karti hai, phir zyada se zyada `k` steps. Har step O(1) kaam aur 1 iterator move hai. `set` iterator par `++` ya `--` kuch tree nodes chal sakta hai, par moves ki ek series par ye average O(1) per move padta hai. To 1 line ka kharcha O(log n + k) hai. Saari lines par ye O(q log n + k ka jod) hai. Bound "`k` ka jod ≤ 7 · 10^4" ke saath ye 10^6 steps se kaafi kam hai. `insert` aur `erase` har ek O(log n) hain.

> **Note:** `k` ke jod par bound sajaawat nahi hai. Iske bina `near x 40000` ki 4 · 10^4 lines ko 1.6 · 10^9 numbers print karne padte, aur koi tareeka time me nahi kar paata. Jab samasya kisi jod par bound deti hai, to aksar wo bata rahi hoti hai ki O(us jod) kaam allowed hai.

**Java: `TreeSet`, `lower`, `ceiling`, `higher` aur `null`.** Java me aisa iterator nahi jise dono taraf hila sako aur `begin()` se compare kar sako. Iski jagah usme methods hain jo padosi value seedha lautate hain, ya `null`:

- `lower(x)`: `< x` wala sabse bada number, ya `null`.
- `ceiling(x)`: `≥ x` wala sabse chhota number, ya `null`.
- `higher(v)`: `> v` wala sabse chhota number, ya `null`.

```java
Integer lo = vals.lower(x), hi = vals.ceiling(x);
for (int got = 0; got < k && (lo != null || hi != null); got++) {
    int w;
    if (hi == null || (lo != null && (long) x - lo <= (long) hi - x)) {
        w = lo;
        lo = vals.lower(lo);
    } else {
        w = hi;
        hi = vals.higher(hi);
    }
    // print w
}
```

`lo` aur `hi` `Integer` hone chahiye, `int` nahi, kyunki wo `null` ho sakte hain. Yahan `null` C++ ke `l == begin()` ya `r == end()` ka kaam karta hai. Arithmetic me `lo` ka har use `lo != null` se guarded hai, aur `hi` ka har use `hi != null` se. Agar hum `int lo = vals.lower(x);` likhte, to Java `null` ko `int` me unbox karne ki koshish karta aur turant `NullPointerException` phenkta.

`(long) x - lo` pehle `x` ko `long` me cast karta hai, isliye `lo` unbox ho kar `long` tak badhta hai, aur ghataana 64 bits me hota hai. Har step `lower` ya `higher` call karta hai, jo O(log n) hai. To Java walk har line par O(k) ki jagah O(k log n) hai, `k` ke jod par bound ke saath phir bhi bahut chhoti.

**Python aur JavaScript: ek sorted list.** Dono me sorted set nahi hai. Hum dabbe ko ek sorted list ki tarah rakhte hain, aur `bisect_left(vals, x)` `lower_bound` ka kaam karta hai. 2 pointers saade indexes hain: `a` `bisect_left(vals, x) − 1` se shuru ho kar neeche jaata hai, `b` `a + 1` se shuru ho kar upar jaata hai. "Left side khaali hai" matlab `a < 0`, "right side khaali hai" matlab `b == len(vals)`. `insert` aur `erase` list ko khiskaate hain, har ek O(n), par 4 · 10^4 lines ke saath ye ek tez memory copy hai. Python integers kabhi overflow nahi hote. JavaScript me har distance 4 · 10^9 se neeche rehta hai, 2^53 se bahut neeche, isliye saada `Number` exact hai.

**C: Fenwick tree.** C me bhi sorted set nahi hai. C reference pehle saari lines padhta hai, alag numbers sort karta hai, aur dabbe wale numbers ek Fenwick tree me mark karta hai. Agar dabbe ke `t` numbers `x` se neeche hain, to left pointer `t`-th number hai aur right pointer `(t + 1)`-th. Chalna bas in ranks ko badalna hai, aur har rank ek O(log n) search se number banta hai.

### Lalchaane wale galat mod

**Galat mod 1: `int` distances.** Saare inputs `int` me aate hain, isliye `int dl = x - *prev(l)` safe lagta hai.

**Lekin ye galat jawab deta hai!** Example 2 par `x = 10^9` aur left number −2 · 10^9 hai. Asli distance 3000000000 wrap ho kar −1294967296 ban jaata hai, jo right number ke 500000000 se "zyada paas" hai. Program pehle −2 · 10^9 leta hai aur `-2000000000 1500000000 2000000000` print karta hai. `near -1999999999 2` ke liye iski jagah right distance overflow hota hai, aur wo `1500000000 2000000000` print karta hai, jo sirf 1 door wale number ko chhod deta hai. Java me `int` bhi chupchaap isi tarah wrap hota hai. C++ me signed overflow undefined behaviour hai, jo aur bhi bura hai.

**Galat mod 2: `<=` ki jagah `<`.** "Left sirf tab lo jab wo strictly zyada paas ho" likhna har tie ko right, bade number ko bhejta hai. Example 1 par ye `near 15 2` ke liye `20 10` aur `near 7 5` ke liye `10 4 20` print karta hai. Example 3 par ye `5 -5` print karta hai. Rule "chhota pehle" theek "left pehle" hai, kyunki left number hamesha `x` se neeche hai.

**Galat mod 3: sirf 1 side guard karo.** Java walk jo `hi == null` check karti hai par `lo != null` bhool jaati hai, kai tests me theek lagti hai, kyunki left side me aksar numbers hote hain. Wo tab tootti hai jab left side khatam ho. Example 1 par `near 7 5` 4 leta hai, aur phir `lower(4)` `null` hai. Agla step `lo == null` ke saath `x - lo` nikaalta hai, Java `null` ko unbox karta hai, aur program `NullPointerException` se mar jaata hai: runtime error. Loop ko `min(k, size)` steps tak seemit karna madad nahi karta, kyunki 1 side khatam ho sakti hai jabki doosri me abhi numbers hon. C++ me yahi galti `l == begin()` hone par `prev(l)` call karna hai, jo undefined behaviour hai aur bina kisi error ke kachra print kar sakta hai.

**Galat mod 4: sirf 1 side chalo.** "`lower_bound(x)` se shuru karo aur right ke agle `k` numbers lo" left side ko poori tarah nazarandaaz karta hai. Example 1 par `near 8 3` `10 20` print karta aur 7 ko chhod deta, jo sabse paas hai. Left side har step par maayne rakhti hai, sirf pehle par nahi.

**Galat mod 5: har line ke liye poora dabba sort karo.** Ye brute force hai. Ye sahi jawab deta hai, par 2 · 10^4 numbers aur 2 · 10^4 `near` lines wala hamara test ise TLE se pakadta hai.

> **Note:** Tie rule aur walk ki disha yahan sirf isliye fit hote hain kyunki left side hamesha chhoti hai. Agar statement kehta "tie par bada number pehle", to fix bas `<=` ki jagah `<` hota. Comparison chunne se pehle hamesha check karo ki tumhara tie rule kis side ko favour karta hai.

## Code likho

Plan saaf hai, isliye code chhota hai. Pehle sanity checks:

- Kya khaali dabba `NONE` print karta hai?
- Kya right pointer `lower_bound(x)` se shuru hota hai, aur left pointer usse theek pehle?
- Kya C++ me har `*prev(l)` `l != begin()` se aur har `*r` `r != end()` se guarded hai, aur Java me `lo` aur `hi` ka har use `null` test se?
- Kya tie `<=` se left ko bheja jaata hai?
- Kya distances 64 bits me nikalte hain?
- Kya loop dono sides khaali hone par rukta hai, taaki bada `k` safe ho?
- Kya ek line ke numbers ek ek space se alag hain, end me bina space ke?

[[code-tabs]]

C++ aur Java code line by line match karte hain: khaali dabba sambhalo, `lower_bound` se shuruaat dhoondho (Java me `lower` aur `ceiling`), phir ek loop jo paas wali side leta hai aur wahi pointer hilaata hai. Python aur JavaScript yahi sorted list me 2 indexes ke saath karte hain, aur C Fenwick tree me 2 ranks ke saath.

> **Note:** Hum har line ek string me banaate hain aur poora output end me ek baar print karte hain. 7 · 10^4 tak numbers print karne hon to unhe `cout << ... << endl` se 1 ek karke print karna har baar stream flush karta aur dheema hota.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain. 2 pointers `a` aur `b` ko sorted dabbe me bahar ki taraf chalte dekho, aur dekho ki 15 par tie left ko kaise jaata hai.

[[visual:k-nearest-dry-run]]

`near 8 3` ke liye pointers 7 aur 10 par shuru hote hain. Walk 7, 10 aur 4 leti hai: left, right, left. `near 15 2` ke liye wo 10 aur 20 par shuru hote hain, aur tie 10 ko jaata hai. 7 nikalne ke baad `near 7 5` tie wala 4 leta hai, phir left pointer shuruaat se bahar nikal chuka hai, to wo right se 10 aur 20 leta hai. Phir dono pointers bahar nikal chuke hain, aur line me 5 nahi, 3 numbers hain.

**Time complexity:** C++ me har `near` line O(log n + k) (Java me O(k log n), jahan har step ek `lower` ya `higher` call hai), aur har `insert` aur `erase` O(log n). Poore input par ye O(q log n + k ka jod) hai, 10^6 steps se kaafi kam. Brute force har baar poora dabba sort karta hai: sabse bade tests par arabon comparisons.

**Space complexity:** set ke liye O(n), saath me output.

Dilchasp baatein:

- **Beech se ranking.** `x` se distance ke hisaab se sort karna 2 sorted lists ko merge karne jaisa hai: left side left ki taraf padhi hui aur right side right ki taraf. Walk theek wahi merge hai.
- **Window me chhed nahi.** Kyunki numbers alag hain, `k` sabse paas wale hamesha `x` ke aas paas ek block bharte hain. Isiliye 2 pointers kaafi hain.
- **"1 aage" pointers `prev(begin())` se bachaate hain.** Left iterator ko left number se 1 jagah right rakhna "left side khaali hai" ko safe test `l == begin()` bana deta hai.
- **`null` Java ka `end()` hai.** `lower`, `higher`, `floor` aur `ceiling` edges par `null` lautate hain. Result ko number ki tarah use karne se pehle har ek ko check chahiye.

Humne ise kaise test kiya:

- Brute force ne, jo har line ke liye poora dabba sort karta hai, har chhota test check kiya.
- −10 se 10 tak ke numbers wale chhote tests me bahut ties aur dono ends se bahar jaane wali bahut walks hain.
- "Ties" tests numbers ko ek grid par aur `x` ko theek beech me rakhte hain, isliye `<=` zyaadatar lines tay karta hai.
- "Wide" tests numbers ko −2 · 10^9 aur 2 · 10^9 ke paas rakhte hain, isliye distances 2^31 − 1 paar karte hain.
- "Edges" tests `x` ko har number se bahut neeche ya bahut upar maangte hain, isliye shuru se 1 side khaali hai. Wo chhoota hua `null` check pakadte hain.
- "Bigk" tests dabbe se zyada numbers maangte hain.
- "Sortall" tests dabbe ko 2 · 10^4 numbers se bharte hain aur phir 2 · 10^4 `near` lines poochhte hain. Wo sab-kuch-sort karne wale tareeke ko TLE se pakadte hain.

Aam galtiyan:

- Distances `int` me nikaalna.
- `<` use karna aur ties ko bade number ko bhejna.
- `l != begin()` check kiye bina `*prev(l)` padhna, ya `r != end()` check kiye bina `*r`.
- Java me `lower(...)` ko `int` me rakhna, ya `null` check se pehle `lo` use karna.
- Sirf `lower_bound(x)` ke right me chalna.
- Bhool jaana ki dabbe me `k` se kam numbers ho sakte hain.

Is chapter ki related samasyayein: `closest-value-queries` (sirf akela sabse paas wala number, is walk ka pehla step) aur `floor-price-lookup` (zyada se zyada `x` wala sabse bada number, akela left padosi).

Interview follow-ups:

- **Agar dabba repeated numbers rakh sake?** `multiset` use karo. Barabar numbers ka distance barabar hai, isliye wo 1 ke baad ek nikalte hain, aur walk wahi hai. Yaad rakho ki `multiset` par `erase(v)` har copy hata deta hai; 1 hataane ke liye `erase(find(v))` use karo.
- **Agar dabba kabhi na badle?** Use ek baar array me sort karo aur 2 indexes use karo, Python reference ki tarah. Tab har line bina kisi tree ke O(log n + k) hai.
- **Agar sirf `k`-th sabse paas wala chahiye, saare `k` nahi?** Tum distance `d` par binary search kar sakte ho: `[x − d, x + d]` ke numbers 2 searches se gino, aur sabse chhota `d` dhoondho jahan ginti `k` tak pahunche. Ye har line ka O(log n · log(range)) hai, `k` se independent, agar structure range me gin sake (sorted array gin sakta hai, saada `set` nahi).
- **Agar ranking alag distance use kare, maan lo sirf `x` ke upar wale numbers gine jaayein?** Tab sirf 1 side hai, aur jawab bas `lower_bound(x)` se agle `k` numbers hain.
- **Agar numbers 2 dimensions ke points hon?** Window ka idea toot jaata hai, kyunki "zyada paas" ab ek sorted order ke saath nahi chalta. Uske liye k-d tree ya koi aur spatial structure chahiye, is chapter se kaafi aage.

**Revision card:** `r = lower_bound(x)`, `l = r`; `k` baar dohraao: agar `l != begin()` aur (`r == end()` ya `x − *prev(l) <= *r − x`) to `*--l` lo, warna `*r++` lo; jab dono sides khaali hon to ruko; ties `<=` se left jaate hain; distances 64 bits me; Java `lower`/`higher` use karta hai aur `null` check karta hai; har line O(log n + k).

**lower_bound se shuru karo, paas wali side par bahar chalo, ties left bhejo, aur har edge ko paar karne se pehle check karo.**
