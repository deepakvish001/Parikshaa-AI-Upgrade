## Samasya

**`n` venue costs aur `m` caterer costs hain. `q` budgets `t` me se har ek ke liye, 1 venue aur 1 caterer ke wo pairs gino jinka total cost zyada se zyada `t` hai.**

```
Input:
3 4 2
7 3 5
4 2 9 4
9 11

Output:
7
9
```

Venues ki cost 7, 3 aur 5 hai, aur caterers ki cost 4, 2, 9 aur 4. Budget 9 lo. Cost 7 wale venue ke saath sirf cost 2 wala caterer fit hota hai, kyunki 7 + 2 = 9. Cost 3 wale venue ke saath cost 2, 4 aur 4 wale caterers fit hote hain, par 9 nahi. Cost 5 wale venue ke saath cost 4, 2 aur 4 wale caterers fit hote hain: 5 + 4 = 9 theek budget hai, aur wo allowed hai. To 1 + 3 + 3 = 7 pairs hain. Budget 11 ke liye har venue cost 2, 4 aur 4 wale caterers ke saath jaata hai, to jawab 3 + 3 + 3 = 9 hai.

## Samasya samjho

Seedha code par mat kudo. Pehle pakka karo ki poocha kya gaya hai.

Statement ko hisson me todo:

- **Pair matlab 1 venue aur 1 caterer.** Har list se 1 item chunte hain. Kul `n · m` pairs hain.
- **Items gine jaate hain, costs nahi.** Same cost wale 2 venues ab bhi 2 alag venues hain. Agar dono ek caterer ke saath fit hon, to wo 2 pairs hain.
- **"Zyada se zyada `t`" me `t` shaamil hai.** Jis pair ka total theek budget ke barabar hai, wo fit hota hai.
- **Har budget alag sawaal hai.** Lists wahi rehti hain. Sirf budget badalta hai.

Solution ka shape, use jaanne se pehle:

```
read both lists -> prepare them once -> for each budget, count the pairs fast -> print all answers at once
```

> **Note:** Lists me items ka order jawab ke liye maayne nahi rakhta. Pairs ginte waqt ye farak nahi padta ki item kahan khada hai. To ginne se pehle hum list sort kar sakte hain, aur yahi is problem ka key idea hai.

### Input ke baare me sawaal

- Lists kitni lambi? **Har ek 1 se 10^5 tak.** To 10^5 · 10^5 = 10^10 pairs ho sakte hain. Sab try karna bahut dheema hai, jaisa hum dekhenge.
- Costs kitni badi? **1 se 2 · 10^9 tak.** 32-bit `int` 2147483647 tak rakhta hai, to har cost `int` me fit hoti hai. Par 2 costs ka sum 4 · 10^9 ho sakta hai, aur wo fit nahi hota.
- Budgets kitne bade? **1 se 4 · 10^9 tak.** Budget bhi `int` me fit nahi hota. Use C++ me `long long` aur Java me `long` chahiye.
- Kitne budgets? **1 se 20 tak.** Sawaal kam hain, par har ek bahut lambi lists par hai.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **10^10 tak**, jab har pair fit ho. Ye 2147483647 se bahut zyada hai, to count bhi 64-bit hona chahiye.
- Kya jawab unique hai? **Haan.** Har jawab 1 number hai.

Ab hum task jaante hain. Chalo solution dhoondte hain.

## Hal tak pahuncho

Chalo chhote cases haath se dekhte hain aur dekhte hain kya hota hai.

**Example 1:** upar wala sample, jawab 7 aur 9.

**Kyun ye example?** Cost 5 wale venue aur cost 4 wale caterer ke pair ka total theek 9 hai, pehla budget. Aur cost 4 wale 2 caterers hain, to ye do baar hota hai. Jo program sirf budget se strictly neeche wale totals ginta hai, wo ye dono pairs aur pair 7 + 2 chhod deta hai. Wo 7 ki jagah 4 print karta hai.

**Example 2:**

```
2 2 3
2000000000 1500000000
2000000000 1
4000000000 2000000001 1
```

Jawab 4, 2 aur 0 hain.

**Kyun ye example?** Costs utni badi hain jitni problem allow karti hai. 2000000000 + 2000000000 = 4000000000, jo theek pehla budget hai, to saare 4 pairs fit hote hain. Budget 2000000001 ke liye sirf cost 1 wale caterer ke pairs fit hote hain. 32-bit `int` me 2000000000 + 2000000000 ghoom kar negative number ban jaata hai, aur negative number har budget me fit hota dikhta hai. Tab program saare 3 budgets ke liye 4 print karta.

**Example 3:**

```
4 3 2
1 1 1 1
1 1 1
2 1
```

Jawab 12 aur 0 hain.

**Kyun ye example?** Har cost 1 hai, to har total 2 hai. Budget 2 ke liye saare 4 · 3 = 12 pairs fit hote hain, jabki alag total sirf 1 hai. Ye dikhata hai ki hum items ginte hain, alag costs nahi. Budget 1 ke liye kuch fit nahi hota, aur jawab 0 ek normal jawab hai, special case nahi.

Hum kya notice karte hain?

- **Venue fix karo, aur sawaal simple ho jaata hai.** Agar venue ki cost `a` hai, to cost `b` wala caterer tab fit hota hai jab `a + b ≤ t`, jo `b ≤ t - a` ke barabar hai. To is venue ke liye bas itna jaanna hai: **kitne caterers ki cost zyada se zyada `t - a` hai?**
- **Ye 1 list par ginti ka sawaal hai.** Agar caterer list sorted hai, to zyada se zyada `x` cost wale saare caterers list ke aage ek saath baithe hain. Unki ginti us pehle caterer ki position hai jiski cost `x` se zyada hai.
- **Ek baar sort karna saare sawaalon ke kaam aata hai.** Caterer list kabhi nahi badalti, to hum use 1 baar sort karte hain aur phir har venue aur har budget ka jawab usi se dete hain.

Par pehle ek dheema solution banate hain jis par poora bharosa ho.

### Brute force

Har budget ke liye har venue ko har caterer ke saath try karo.

```
for each budget t:
    count = 0
    for each venue cost a:
        for each caterer cost b:
            if a + b <= t: count = count + 1
    print count
```

Ye sahi kyun hai? Ye har pair theek ek baar dekhta hai aur statement wala rule lagata hai.

Ye kitna tez hai? 10^10 tak pairs hain, aur hum 20 tak budgets me se har ek ke liye sab dekhte hain. Ye 2 · 10^11 checks hain. C++ me 10^9 saade steps per second par bhi ye minutes hai, seconds nahi. Iska hamara C++ version 20 budgets 10 seconds me khatam nahi kar paaya. Is method ko hum sirf chhote tests ke checker ke roop me rakhte hain.

### Optimal

Hum observation use karte hain: cost `a` wale venue ke liye, `t - a` tak cost wale caterers gino. Sorted list par ye ginti theek wahi hai jo `upper_bound` deta hai.

**`upper_bound` aur `lower_bound` kya return karte hain.** Dono sorted range par kaam karte hain aur binary search use karte hain, to har call O(log m) ki hai.

- `lower_bound(x)` pehli aisi value par point karta hai jo `x` se **chhoti nahi**, yaani pehli value `≥ x`.
- `upper_bound(x)` pehli aisi value par point karta hai jo `x` se **badi** hai.

Sample ki sorted caterer list `2 4 4 9` lo, positions 0 se 3.

- `lower_bound(4)` position 1 hai, pehla 4.
- `upper_bound(4)` position 3 hai, 9, aakhri 4 ke theek baad.

Ab dekho positions ka matlab kya hai. `upper_bound(4)` se pehle sab kuch, positions 0, 1 aur 2, ek value `≤ 4` hai. To **`≤ x` values ki ginti `upper_bound(x) - begin` hai**. `lower_bound(4)` se pehle sab kuch ek value `< 4` hai, to `< x` values ki ginti `lower_bound(x) - begin` hai. Aur `equal_range(x)` dono ek saath deta hai; dono ke beech ka farak `x` ki copies ki ginti hai, yahan 3 - 1 = 2.

Hume "zyada se zyada" chahiye, to hume `upper_bound` chahiye.

Poora method:

1. Caterer costs `B` ko ek baar sort karo.
2. Har budget `t` ke liye: `total = 0` rakho. Har venue cost `a` ke liye `total` me `upper_bound(B, t - a)` jodo.
3. `total` print karo.

Chalo sample chalate hain. Sorted, `B` `2 4 4 9` hai.

- Budget 9, venue 7: `t - a = 2`. `≤ 2` values bas `2` hai, to `upper_bound` 1 deta hai. `total = 1`.
- Budget 9, venue 3: `t - a = 6`. `≤ 6` values `2 4 4` hain, to hum 3 jodte hain. `total = 4`.
- Budget 9, venue 5: `t - a = 4`. `≤ 4` values `2 4 4` hain, to hum 3 jodte hain. `total = 7`.
- Budget 11, venue 7: `t - a = 4`, 3 jodo. Venue 3: `t - a = 8`, 3 jodo. Venue 5: `t - a = 6`, 3 jodo. `total = 9`.

Jawab 7 aur 9 hain. Sahi.

Agar `t - a` har caterer cost se chhota ho, 0 ya negative bhi, to? Tab koi value `≤ t - a` nahi, `upper_bound` list ki shuruaat return karta hai, aur hum 0 jodte hain. Agar `t - a` har cost se bada ho, to? Tab `upper_bound` end return karta hai, aur hum `m` jodte hain. Koi special case nahi chahiye.

**Venues par loop aur caterers me search kyun?** Rule `a + b ≤ t` dono lists ke saath ek jaisa bartaav karta hai, to hum venues ko sort karke har caterer ke liye unme ek baar search bhi kar sakte the. Dono same jawab dete hain. Ek case me cost `log m` steps ke `n` searches hai aur doosre me `log n` steps ke `m` searches. Dono lists 10^5 tak lambi hain, to 2 costs lagbhag barabar hain, isliye hum bas `B` sort karte hain. Jab 1 list doosri se bahut chhoti ho, to lambi list par loop aur chhoti me search karna tez hai: tab searches kam steps leti hain.

**Ye sahi kyun hai?** Cost `a` wale fixed venue ke liye fit hone wale caterers theek wahi hain jinke liye `b ≤ t - a`. Sorted list me wo pehli `upper_bound(t - a)` values hain, na zyada na kam. Har pair me theek 1 venue hai, to saare venues par counts jodne se har fit pair theek ek baar gina jaata hai. `B` sort karne se ye nahi badalta ki kaun se pairs fit hain, kyunki rule sirf costs dekhta hai.

**Ye kitna tez hai?** `B` sort karna O(m log m) hai, lagbhag 10^5 · 17 ≈ 1.7 · 10^6 steps. Har budget `n` searches karta hai, har ek lagbhag 17 steps ki, to 20 budgets lagbhag 20 · 10^5 · 17 ≈ 3.4 · 10^7 steps karte hain. Ye C++ aur Java me 1 second se bahut kam me chalta hai, aur Python me lagbhag 1 second me.

**Muft ka speed-up: venues bhi sort karo.** Hamare references `A` bhi sort karte hain. Jawab nahi badalta, kyunki har venue ab bhi ek baar dekha jaata hai. Par ab keys `t - a` ghatte order me aati hain, to har search wahin ke paas khatam hoti hai jahan pichhli hui thi, aur computer ko `B` ka wo hissa pehle se apne tez cache me milta hai. Hamare sabse bade tests par isse C++ loop lagbhag 3 guna tez hua.

**Ek aur optimal tareeka: 2 pointers.** Dono lists sort karo. Ek budget ke liye venues ko sabse saste se sabse mehenge tak `i` se chalo, aur ek pointer `j` us aakhri caterer par rakho jo venue `i` ke saath ab bhi fit hota hai. Jab venue mehenga hota hai, to fit hone wale caterers sirf kam ho sakte hain, to `j` sirf left jaata hai. Har pointer zyada se zyada `n` ya `m` steps chalta hai, to sort ke baad ek budget O(n + m) ka hai. Ye thoda tez hai, par isme fisalne ki jagah zyada hain: pointer ko -1 par rukna hai, aur sum `a[i] + b[j]` 64 bits me nikalna hai. Binary search wala version chhota hai aur is chapter ka tool use karta hai, to wahi hamara reference hai.

Chalo ise sample par budget 9 ke saath chalate hain. Sorted, venues `3 5 7` hain aur caterers `2 4 4 9`. Pointer `j` aakhri caterer, position 3, se shuru hota hai.

- Venue 3: 3 + 9 = 12 budget 9 se upar hai, to `j` position 2 par jaata hai. 3 + 4 = 7 fit hota hai, to `j` ruk jaata hai. Positions 0 se 2 ke caterers fit hain: 3 jodo.
- Venue 5: 5 + 4 = 9 fit hota hai, to `j` 2 par rehta hai. 3 jodo.
- Venue 7: 7 + 4 = 11 upar hai, to `j` 1 par jaata hai. 7 + 4 = 11 ab bhi upar hai, to `j` 0 par jaata hai. 7 + 2 = 9 fit hota hai. 1 jodo.

Total 3 + 3 + 1 = 7 hai, pehle jaisa. Poore budget me `j` sirf 3 steps chala, aur kul milakar ye kabhi `m` steps se zyada nahi chal sakta.

**C++: budget, key aur total ke liye `long long`.**

```cpp
vector<long long> B(m);
sort(B.begin(), B.end());
long long total = 0;
for (long long a : A) total += upper_bound(B.begin(), B.end(), t - a) - B.begin();
```

`upper_bound` ek iterator return karta hai. Usme se `B.begin()` ghatane par wo position ban jaata hai, jo count hai. Budget `t` `long long` me padha jaata hai, kyunki 4 · 10^9 `int` me fit nahi hota. Agar `t` `int` hota, to `cin` 4000000000 par fail hota: C++11 se wo 2147483647 store karta hai aur padhna band kar deta hai, to aage ka har number kho jaata hai.

> **Note:** `total` `long long` hona chahiye. `int total` ke saath count 10^10 modulo 2^32 ghoom jaata hai aur 1410065408 print hota hai. Har akela jod bekhatra lagta hai, to bug sirf bade tests par dikhta hai.

**Java: `upper_bound` nahi hai, aur `Arrays.binarySearch` wo nahi hai.** Java me `Arrays.binarySearch(B, key)` hai. Agar key array me hai to ye uska index return karta hai, warna `-(insertion point) - 1`. Insertion point wo jagah hai jahan key jaati, jo key se chhoti values ki ginti hai. Jab key missing hai, to wo theek hamara count hai, aur hum use `-(idx + 1)` se decode kar sakte hain. Par jab key maujood hai aur uski copies hain, to `binarySearch` **kisi** copy ka index deta hai, aakhri ka nahi. `2 4 4 9` par 4 dhoondne se position 1 aa sakti hai, aur tab `idx + 1` 3 ki jagah 2 deta hai. To hum apna `upperBound` likhte hain:

```java
static int upperBound(long[] b, long key) {
    int lo = 0, hi = b.length;
    while (lo < hi) {
        int mid = (lo + hi) >>> 1;
        if (b[mid] <= key) lo = mid + 1;   // b[mid] fits: the answer is to the right
        else hi = mid;                      // b[mid] is too big: the answer is here or left
    }
    return lo;                              // the first index with b[lo] > key
}
```

Loop 1 vaada nibhata hai: `lo` se pehle sab kuch `≤ key` hai, aur `hi` se aage sab kuch `> key`. Jab `lo` `hi` se milta hai, wo jagah `key` se badi pehli value hai. Chalo ise `2 4 4 9` par key 4 ke saath check karte hain. Shuru me `lo = 0` aur `hi = 4`. `mid = 2`, aur `b[2] = 4` `≤ 4` hai, to `lo = 3`. Phir `mid = 3`, aur `b[3] = 9` bahut bada hai, to `hi = 3`. Ab `lo = hi = 3`, aur jawab 3 hai: values `2 4 4` zyada se zyada 4 hain. Key 1 ke saath har `b[mid]` bahut bada hai, `hi` neeche 0 tak chalta hai, aur jawab 0 hai. Test `b[mid] <= key` dekho. Agar `b[mid] < key` likho, to wahi loop `lowerBound` ban jaata hai, aur sirf key se neeche wali values ginta hai. `>>> 1` ek unsigned shift hai. Ye `lo + hi` ko sahi aadha karta hai, chahe sum kabhi `int` range paar kar jaaye. Hum costs `long[]` me rakhte hain, taaki `t - a` aur har comparison 64 bits me ho, aur `total` ek `long` hai.

**Python, C aur JavaScript.** Python me `bisect_right(B, x)` hai, jo theek `upper_bound` hai, aur Python integers kabhi overflow nahi hote. C me `bsearch` hai, par usme Java ke `binarySearch` wali hi problem hai, to C reference Java jaisa hi loop likhta hai. Uska `qsort` comparator `(x > y) - (x < y)` return karta hai. Wo kabhi `x - y` return nahi karta, kyunki wo farak overflow ho sakta hai. JavaScript `B` ko `Float64Array` me rakhta hai, jiska `sort()` numbers compare karta hai. Saade array ka default `sort()` text compare karta hai, aur wo 10 ko 9 se pehle rakhta.

> **Note:** Yahan saare numbers 2^53 se neeche rehte hain, to JavaScript ka `Number` exact hai: budgets zyada se zyada 4 · 10^9 aur counts zyada se zyada 10^10. C++ aur Java me dhyan ki line 2 values ka sum ya farak hai, kabhi akeli value nahi.

### Lalchaane wale galat mod

**Galat mod 1: count `int` me.** Search sahi hai, par total `int total = 0;` ke roop me declare hai.

**Lekin ye galat jawab deta hai!** 10^5 venues aur 10^5 caterers lo jinki costs zyada se zyada 1000 hain, aur budget 4000000000. Har pair fit hota hai, to jawab 10^10 hai. `int` sirf modulo 2^32 value rakhta hai, aur program 1410065408 print karta hai. Java me `int total` ke saath bhi yahi hota hai. Fix `long long` ya `long` hai.

**Galat mod 2: `upper_bound` ki jagah `lower_bound`.** `lower_bound(t - a)` `b < t - a` wale caterers ginta hai. Ye har wo pair chhod deta hai jiska total theek budget hai. Example 1 me ye 7 aur 9 ki jagah 4 aur 7 print karta hai. Hamare kai tests grid par costs use karte hain, jahan budget ke barabar totals aam hain.

**Galat mod 3: `int` sum ke saath 2 pointers.** Java me costs ko `int[]` me rakhna natural hai, kyunki har ek fit hoti hai. Tab `a[i] + b[j] > t` pehle `int` me nikalta hai. 2000000000 + 2000000000 ghoom kar -294967296 ban jaata hai, jo har budget se kam hai, to pointer bahut jaldi ruk jaata hai aur budget se upar wale pairs gin liye jaate hain. Example 2 me ye 4, 2 aur 0 ki jagah 4, 4 aur 4 print karta hai. `(long) a[i] + b[j]` likho, ya costs `long[]` me rakho.

**Galat mod 4: `Arrays.binarySearch` ko aise decode karna jaise aakhri copy mili ho.** `idx >= 0 ? idx + 1 : -(idx + 1)` tab sahi hai jab key missing ho aur jab uski copies na hon. Copies ke saath ye galat hai. Example 1 me `2 4 4 9` me 4 dhoondne se position 1 aati hai, to us venue ka count 3 nahi, 2 hota hai, aur program 6 aur 8 print karta hai.

**Galat mod 5: har pair try karna.** Ye brute force hai. Sahi hai, par har budget par 10^10 pairs bahut dheema hai. Hamare sabse bade tests par ye 10 seconds se zyada chalta hai aur TLE paata hai.

**Galat mod 6: budget `int` me.** Java me `Integer.parseInt("4000000000")` `NumberFormatException` phenkta hai, aur program crash hota hai. C++ me 4000000000 ko `int` me padhna fail hota hai, jaisa upar bataya. Budgets `long` ya `long long` me padho.

## Code likho

Plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `B` kisi bhi budget se pehle ek baar sort hota hai?
- Kya search `upper_bound` hai (`b ≤ t - a` ki ginti), `lower_bound` nahi?
- Java me kya search hamara apna loop hai, decode kiya hua `Arrays.binarySearch` nahi?
- Kya budget, `t - a` aur total 64-bit hain?
- Kya jawab 1 string me ikatthe hokar ek baar print hote hain?

[[code-tabs]]

C++ aur Java code line by line milte hain: `n`, `m` aur `q` padho, dono lists 64-bit arrays me padho, `B` sort karo, phir har budget ke liye saare venues par `t - a` ka `upper_bound` jodo aur total append karo. C++ library ka `upper_bound` use karta hai. Java hamara `upperBound` loop use karta hai. Java `StreamTokenizer` se padhta hai: 2 · 10^5 numbers ke liye ye tez hai, aur 2^53 tak ke poore numbers ke liye iski `double` value exact hai. Python `bisect_right` use karta hai. C aur JavaScript Java jaisa hi loop likhte hain.

> **Note:** `long[]` par Java ka `Arrays.sort` ek quicksort hai. Random data par ye tez hai, par uske khilaaf bana test use dheema kar sakta hai. Kuch judges par aise tests hote hain. Agar fikar ho, to pehle array shuffle karo, ya `Long[]` sort karo, jo merge sort use karta hai. Hamare tests aise nahi bane.

## Jaancho aur seekho

Chalo Example 1 par Python reference chalate hain aur budget `t`, venue cost `a`, search ka result `k` aur chalta hua `total` dekhte hain.

[[visual:budget-pairs-dry-run]]

Pehle `B` sort hokar `2 4 4 9` banta hai, aur `A` `3 5 7`. Budget 9 ke liye cost 3 aur 5 wale venues har ek 3 caterers paate hain, aur cost 7 wala venue 1 paata hai, to pehla jawab 7 hai. Budget 11 ke liye har venue 3 caterers paata hai, aur doosra jawab 9 hai.

**Time complexity:** O(m log m + q · n log m). `B` ko ek baar sort karna O(m log m) hai. Har budget `B` par `n` binary searches karta hai, har ek O(log m). 10^5 items aur 20 budgets ke liye ye lagbhag 3.6 · 10^7 steps hai. Brute force ko O(q · n · m) chahiye, 2 · 10^11 steps tak.

**Space complexity:** 2 lists ke liye O(n + m).

Dilchasp baatein:

- **1 side fix karne se pair ka sawaal list ka sawaal ban jaata hai.** "`a + b ≤ t` wale pairs gino" ban gaya "har `a` ke liye `b ≤ t - a` gino".
- **"`≤ x` kitni values" `upper_bound` hai.** "`< x` kitni" `lower_bound` hai. "`= x` kitni" `equal_range` hai. Ye 3 sorted list par zyaadatar ginti sambhaal lete hain.
- **Jab order maayne na rakhe, sorting allowed hai.** Yahan sirf costs maayne rakhti hain, to `B` sort karna bilkul theek hai.
- **Akeli values fit hoti hain, sums nahi.** Har cost `int` me fit hoti hai, par sums, budgets aur counts nahi. Overflow jodne wali line me hai, padhne wali line me nahi.

Humne kaise test kiya:

- Brute force, jo har pair try karta hai, ne har chhota test check kiya.
- Grid par costs wale tests budget ke barabar kai totals aur kai copies banate hain. Ye `lower_bound` aur decode kiya hua `Arrays.binarySearch` pakadte hain.
- 2 · 10^9 ke paas costs aur 4 · 10^9 ke paas budgets wale tests `int` sum pakadte hain.
- Dono lists me 10^5 items aur bahut bade budgets wale tests 10^10 ke counts dete hain, aur ek test theek 46341 · 46341 = 2147488281 deta hai, `int` limit ke theek paar. Ye `int` count pakadte hain.
- Har total se neeche ke budgets jawab 0 check karte hain, aur budget 4 · 10^9 jawab `n · m` check karta hai.
- Bade tests har pair try karne wale ka time khatam kar dete hain.

Aam galtiyan:

- `int` me ginna.
- Jab rule "zyada se zyada" kehta hai tab `lower_bound` use karna.
- Array me copies hone par `Arrays.binarySearch` decode karna.
- 64 bits me badalne se pehle 2 `int` costs jodna.
- Budget ko `int` me padhna.
- JavaScript array ko default text sort se sort karna.
- Items ki jagah alag costs ginna.

Is chapter ke related problems: `sorted-count-lookup` (sorted list me ek value kitni baar aati hai, `lower_bound` aur `upper_bound` se) aur `range-count-sorted` (kitni values `L` aur `R` ke beech hain, har sawaal par 2 searches ke saath).

Interview follow-ups:

- **Agar sawaal `L ≤ a + b ≤ R` ho to?** Zyada se zyada `R` total wale pairs gino, aur zyada se zyada `L - 1` total wale pairs ghatao.
- **Agar theek `t` total wale pairs chahiye to?** Har `a` ke liye `equal_range(t - a)` use karo; us range ki lambai cost `t - a` wale caterers ki ginti hai. Ya `B` ka count map rakho.
- **Agar 10^5 budgets hon to?** Tab `q · n log m` lagbhag 1.7 · 10^11 hai, bahut dheema. Agar costs chhoti hon, maan lo zyada se zyada 10^5, to har cost ke items gino aur 2 count lists ko jodo; tez convolution se saare totals ek saath gine ja sakte hain. Wo aage ka chapter hai.
- **Agar dono items 1 hi list se aayein, `i < j` ke saath?** List sort karo, aur har `i` ke liye sirf `i` ke baad wale hisse me search karo, ya ek doosre ki taraf chalne wale 2 pointers use karo.
- **Kaun si list sort karein?** Jawab ke liye koi bhi chalegi. Speed ke liye chhoti list sort karo aur lambi list ke har item ke liye usme ek baar search karo: sort sasta hai, aur har search kuch hi steps leti hai.
- **Agar family ko sabse mehenga pair chahiye jo ab bhi fit ho?** Har venue `a` ke liye fit hone wala sabse mehenga caterer `upper_bound(t - a)` se theek pehle baitha hai, agar wo position shuruaat nahi hai. Saare venues par sabse bada `a + b` lo. Ye wahi search hai, 1 kadam left padha hua.
- **Agar costs 0 ya negative ho sakti to?** Method me kuch nahi badalta. Sirf ranges badalti hain: -2 · 10^9 tak ki costs ke saath `t - a` 6 · 10^9 tak ja sakta hai, jo ab bhi 64 bits me aaram se fit hota hai.

**Revision card:** `B` ek baar sort karo; har budget ke liye total = saare `a` par `upper_bound(B, t - a)` ka sum; `upper_bound` `≤` ginta hai, `lower_bound` `<` ginta hai; Java me `upper_bound` nahi, aur `Arrays.binarySearch` koi bhi copy deta hai, to loop likho; budgets, `t - a` aur totals 64-bit hain; O(m log m + q · n log m).

**Venue fix karo, aur sawaal ban jaata hai "kitne caterers ki cost zyada se zyada `t - a` hai": caterers ek baar sort karo aur upper bound ko 64 bits me ginne do.**
