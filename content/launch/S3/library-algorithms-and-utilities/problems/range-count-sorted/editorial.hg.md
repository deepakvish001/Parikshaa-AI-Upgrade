## Samasya

**Kisi bhi order me `n` amounts aur `q` sawaal `l r` diye hain; har sawaal ke liye print karo ki kitne amounts `v` ke liye `l ≤ v ≤ r` sach hai.**

```
Input:
7 5
450 -120 900 450 0 -120 300
0 450
-500 -120
100 299
901 5000
-2000000000 2000000000

Output:
4
2
0
0
7
```

Sorted order me ledger -120, -120, 0, 300, 450, 450, 900 hai. 1st sawaal 0 se 450 tak ke amounts poochhta hai: wo 0, 300, 450 aur 450 hain, to jawab 4 hai. 2nd -500 se -120 tak poochhta hai aur -120 ki 2 entries paata hai. 3rd range, 100 se 299, 0 aur 300 ke beech ke gap me padti hai, to 0. 4th range sabse bade amount se upar shuru hoti hai, to 0. Aakhri range sab kuch cover karti hai, to saare 7.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Dono sire shaamil hain.** `l` ke barabar amount gina jaata hai. `r` ke barabar amount bhi gina jaata hai. Zyadatar galat jawab isi detail par galti karte hain.
- **Copies alag alag gini jaati hain.** Agar 2 entries dono 450 hain, to 450 wali range 2 ginti hai, 1 nahi.
- **Ledger sorted nahi hai.** Amounts us order me aate hain jisme likhe gaye the. Statement kisi order ka wada nahi karta.
- **Ledger kabhi nahi badalta.** Saare `q` sawaal unhi `n` amounts ke baare me hain. Sawaalon ke beech kuch joda ya hataya nahi jaata.
- **Amounts negative ho sakte hain.** Withdrawals 0 se neeche hain, aur ek range poori tarah 0 se neeche baith sakti hai.
- **Range me koi amount na ho, ye bhi ho sakta hai.** Tab jawab seedha 0 hai.

Hal pata nahi, par dhaancha pata hai:

```
read the amounts -> prepare them once -> for each question: count the amounts in [l, r] fast -> print
```

> **Note:** "Data kabhi nahi badalta, par sawaal bahut aate hain" ek mazboot ishaara hai. Iska matlab hai ki hum shuru me ek baar time laga kar data ko jama sakte hain. Uske baad har sawaal sasta hona chahiye. Yahan wo jamaana sorting hoga.

### Input ke sawaal

- Kitne amounts aur sawaal? **Dono 1.5 · 10^5 tak.**
- Amount kitna bada? **-2 · 10^9 se 2 · 10^9 tak.** 32-bit `int` 2147483647 tak ki values rakhta hai, to har amount C++ aur Java me `int` me aa jaata hai. Hum amounts ko sirf compare karte hain; kabhi 2 amounts ko jodte ya ghatate nahi. To kuch overflow nahi hota. Agar hum `r - l` nikaalte, to wo 4 · 10^9 tak ja sakta tha aur fit nahi hota, par hume uski zaroorat nahi.
- Kya `l`, `r` se bada ho sakta hai? **Nahi.** Constraints `l ≤ r` ka wada karte hain.

### Output ke sawaal

- Kitni lines? **Theek `q`, har sawaal ki 1**, input ke order me.
- Jawab kitna bada ho sakta hai? Zyada se zyada `n`, to `int` kaafi hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** amounts 450, -120, 900, 450, 0, -120, 300 aur upar wale sawaal → `4 2 0 0 7`.

**Kyun ye example?** Isme copies hain (450 do baar, -120 do baar), ek range jiska right end copy wali value hai (0 se 450), ek range jiska right end sabse chhoti value hai (-500 se -120), gap me ek range (100 se 299), sabse upar ki ek range, aur sabse chaudi allowed range. Jo hal `r` ki copies chhod deta hai, wo 1st sawaal ke liye 4 ki jagah 2 print karta hai.

**Example 2:** amounts 5, 1, 4, 2, 3 aur sawaal `2 4`, `3 3`, `6 10` → `3 1 0`.

**Kyun ye example?** Ledger ulta pulta hai. Jo hal sort karna bhool jaata hai aur phir bhi search karta hai, use yahan bekaar jawab milta hai. Sawaal `3 3` theek 1 value ki range hai, to dono sire mil jaate hain.

**Example 3:** amounts 2000000000, -2000000000, 2000000000 aur sawaal `2000000000 2000000000` aur `-2000000000 1999999999` → `2 1`.

**Kyun ye example?** Ye sabse bade aur sabse chhote allowed amounts use karta hai. 2nd range top value se 1 paisa neeche ruk jaati hai, to use 2000000000 ki 2 entries nahi ginni chahiye. Ye ye bhi dikhata hai ki har value `int` me aa jaati hai.

Humne haath se kya kiya? Example 1 ke liye humne ulta pulta ledger baar baar nahi dekha. Humne use ek baar sorted order me likha. Phir har range ke liye humne 1 ungli kam se kam `l` wale pehle amount par rakhi, aur doosri ungli zyada se zyada `r` wale aakhri amount ke theek aage. Jawab ungliyon ke beech ke amounts ki ginti tha.

Observations:

- Sorted order me `l` se `r` tak ke amounts **1 bina toote block** hain. Block se pehle ka har amount `l` se chhota hai. Block ke baad ka har amount `r` se bada hai.
- To jawab hai "block kahan khatam hota hai" minus "kahan shuru hota hai".
- Block us pehle index par shuru hota hai jiska amount `≥ l` hai.
- Block us pehle index par khatam hota hai jiska amount `> r` hai. Wo index hamare gine gaye aakhri amount se 1 aage hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Har sawaal ke liye har amount par chalo aur gino.

```
for each question (l, r):
    cnt = 0
    for each amount v:
        if l <= v <= r: cnt += 1
    print cnt
```

Ye saaf sahi hai, kyunki ye har entry ko statement ke niyam se check karta hai. Ise sorting ki bhi zaroorat nahi. Par har sawaal saare `n` amounts par chalta hai. 1.5 · 10^5 sawaal aur 1.5 · 10^5 amounts ke saath ye `1.5 · 10^5 · 1.5 · 10^5 = 2.25 · 10^10` checks hain. Computer lagbhag 10^9 simple steps per second karta hai, to ise lagbhag 20 seconds chahiye. Hamare C++ version ne sabse bade test par lagbhag 13 seconds liye. Time limit 1 second hai. Python brute ko hum sirf chhote tests ke checker ki tarah rakhte hain.

### Optimal

Observation hi plan deta hai. Ek baar sort karo, phir block ke 2 sire binary search se dhoondho. Chapter hume theek wahi 2 searches deta hai jo chahiye.

- `lower_bound(first, last, x)` wo pehli position deta hai jiski value `≥ x` hai.
- `upper_bound(first, last, x)` wo pehli position deta hai jiski value `> x` hai.

To block ki shuruaat `lower_bound(l)` hai aur block ka end `upper_bound(r)` hai:

```
sort(vals)
for each question (l, r):
    lo = lower_bound(vals, l)    # first amount >= l
    hi = upper_bound(vals, r)    # first amount > r
    print hi - lo
```

Chalo ise Example 1 par check karte hain. Sorted array ye hai:

```
index:  0     1     2   3    4    5    6
value: -120  -120   0   300  450  450  900
```

`0 450` ke liye: `lower_bound(0)` index 2 hai, pehli value `≥ 0`. `upper_bound(450)` index 6 hai, pehli value `> 450`, jo 900 hai. Jawab 6 - 2 = 4 hai. Match karta hai.

`-500 -120` ke liye: `lower_bound(-500)` index 0 hai, kyunki har value `≥ -500` hai. `upper_bound(-120)` index 2 hai, yaani 0. Jawab 2 - 0 = 2 hai.

`100 299` ke liye: `lower_bound(100)` index 3 hai (300 wala). `upper_bound(299)` bhi index 3 hai. Jawab 3 - 3 = 0 hai. Jab 2 ungliyan mil jaati hain, block khaali hai, aur ghatana apne aap 0 deta hai. Kisi special case ki zaroorat nahi.

`901 5000` ke liye: dono searches index 7 deti hain, jo `end()` hai, aakhri element se 1 aage. Phir se 7 - 7 = 0.

Ye sahi kyun hai? Kyunki array sorted hai, `≥ l` wali values `lo` se shuru hone wala ek suffix banati hain, aur `≤ r` wali values `hi` se theek pehle khatam hone wala ek prefix. Hume jo amounts chahiye wo theek wahi hain jo dono me hain: `lo` se `hi - 1` tak ki positions. Wo `hi - lo` hain. Aur `lo ≤ hi` hamesha sach hai: kyunki `l ≤ r`, `> r` wali value `≥ l` bhi hai, to `≥ l` wali pehli value kabhi `> r` wali pehli value ke baad nahi aa sakti. To difference kabhi negative nahi hota.

Ab lalchane wala galat mod. Naam `lower_bound` aur `upper_bound` aise lagte hain jaise range ka "neeche ka sira" aur "upar ka sira". Koi sochta hai "`lower_bound` value dhoondhta hai, to main ise dono siron ke liye use karunga" aur likhta hai:

```cpp
auto lo = lower_bound(vals.begin(), vals.end(), l);
auto hi = lower_bound(vals.begin(), vals.end(), r);
cout << hi - lo;
```

Chalo ise Example 1 ke 1st sawaal par chalate hain. `lower_bound(0)` index 2 hai, theek. `lower_bound(450)` index 4 hai: pehli value `≥ 450`, yaani pehla 450. Code 4 - 2 = 2 print karta hai. **Lekin ye galat jawab deta hai!** Sahi jawab 4 hai. Block ko 450 ki dono copies tak aur unhe milakar chalna chahiye, par `lower_bound(450)` unke saamne ruk jaata hai. Ye version range `[l, r)` ginta hai, `r` ko chhod kar. Jis test me koi amount `r` ke barabar nahi, wahan ye sahi nikal aata hai, isliye ye haath ke jaldi wale check me bach sakta hai.

> **Note:** Sorted data par closed range `[l, r]` ke liye ginti `upper_bound(r) - lower_bound(l)` hai. Ise aise padho: "`r` tak aur use milakar sab kuch, minus `l` se sakht roop se neeche ka sab kuch". Agar kabhi `[l, r)` chahiye, to ye `lower_bound(r) - lower_bound(l)` ban jaata hai. Jodi siron ke matlab se chuno, naamon se nahi.

Ek 2nd jaal hai jisme girna aur bhi aasaan hai: sort bhool jaana. `lower_bound` aur `upper_bound` check nahi karte ki data sorted hai. Wo bas binary search karte hain, aur unsorted data par binary search aisi positions deta hai jinka koi matlab nahi. Example 2 ko bina sort kiye lo: array 5, 1, 4, 2, 3 hai, aur sawaal `3 3` hai. Search beech ka element dekhta hai, 4. Kyunki 4, 3 se bada hai, wo tay karta hai ki jawab baayen hona chahiye, aur aakhri element ko kabhi nahi dekhta, jo wahi 3 hai jo hume chahiye. Dono searches index 2 deti hain, aur code 0 print karta hai. Sahi jawab 1 hai.

> **Note:** Library ki har binary search ka ek hi contract hai: range usi order se sorted honi chahiye jo search use karti hai. Ise todna aisi galti nahi jo compiler ya run pakad sake. Bas galat number milta hai. Pehle sort karo, aur usi comparison se sort karo jisse search karte ho.

**C++.** Amounts ko `vector<int>` me padho, ek baar `sort(vals.begin(), vals.end())` call karo, phir har sawaal ke liye `upper_bound(vals.begin(), vals.end(), r) - lower_bound(vals.begin(), vals.end(), l)` nikaalo. 2 iterators seedhe ghataye jaate hain; result ek `ptrdiff_t` hai, aur `to_string` use text banata hai. Dono calls `<algorithm>` ke library functions hain, aur dono O(log n) lete hain.

**Java.** `Arrays.sort(vals)` ek `int[]` ko tezi se sort karta hai. Searches ke liye `Arrays.binarySearch` use karne ka mann karta hai. Par copies ke saath `Arrays.binarySearch` key ke barabar **kisi** element ka index deta hai, pehle ya aakhri ka nahi. Key na ho to bhi wo koi seedha jawab nahi deta. To wo block ke sire nahi dhoondh sakta. Java me arrays ke liye `lower_bound` ya `upper_bound` nahi hai, isliye reference dono khud likhta hai, har ek 8 lines ka:

```java
static int lowerBound(int[] a, int x) {   // first index with a[i] >= x
    int lo = 0, hi = a.length;
    while (lo < hi) {
        int mid = (lo + hi) >>> 1;
        if (a[mid] < x) lo = mid + 1; else hi = mid;
    }
    return lo;
}
```

`upperBound` wahi hai bas `a[mid] <= x` ke saath. In 2 me farak sirf wo 1 comparison hai, aur wahi theek "`≥ x`" aur "`> x`" ka farak hai.

> **Note:** Java me `(lo + hi) >>> 1` beech ko bina dikkat nikaalta hai chahe `lo + hi` `int` ki limit paar kar jaaye, kyunki `>>>` bits ko unsigned maanta hai. Yahan `hi ≤ 1.5 · 10^5` hai, to `(lo + hi) / 2` bhi safe hota. Par ye aadat kuch kharch nahi karti.

**Python.** Yahan library `bisect` module hai. `bisect_left(vals, l)` wo pehla index hai jiski value `≥ l` hai, bilkul `lower_bound` jaisa. `bisect_right(vals, r)` wo pehla index hai jiski value `> r` hai, bilkul `upper_bound` jaisa. Jawab `bisect_right(vals, r) - bisect_left(vals, l)` hai.

**C.** `qsort` sort karta hai, comparator `(a > b) - (a < b)` ke saath. Comparator me `a - b` mat likho: ±2 · 10^9 ke paas ke amounts ke saath `a - b` 4 · 10^9 tak ja sakta hai aur `int` overflow karta hai, aur tab sort ka order galat hota hai. 2 searches haath se likhi hain, Java jaisi.

**JavaScript.** Saare amounts 32 bits me aate hain, to reference unhe `Int32Array` me rakhta hai aur `.sort()` call karta hai. Typed array number se sort karta hai. Bina comparator ke plain array ka `.sort()` text ki tarah sort karta, aur `-120`, `-2000000000` se pehle aata, ulta. 2 searches phir haath se likhi hain.

Ek aakhri idea jise khatam karna zaroori hai: har sawaal par `std::count_if` se kyun na gine? Ye library call hai, aur saaf suthri hai. Par ye phir bhi saare `n` amounts par chalti hai, to ye achhe kapdon me brute force hai, aur isko bhi TLE milta hai. Library call tabhi tez hai jab uske andar ka algorithm tez ho.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya array kisi bhi search se pehle ek baar sort hua, aur phir kabhi nahi?
- Kya block ki shuruaat `lower_bound(l)` hai aur end `upper_bound(r)`?
- Kya khaali block bina special case ke 0 nikalta hai?
- Java me kya humne siron ke liye `Arrays.binarySearch` se bacha?
- C me kya comparator `a - b` se bachta hai?
- Kya saara output jama karke ek baar print hota hai?

[[code-tabs]]

C++ aur Java code ka dhaancha ek jaisa hai. Pehle saare `n` amounts `int` ke array me padhe jaate hain. Phir 1 sort. Phir 1 loop har sawaal padhta hai, 2 binary searches karta hai, aur unka difference output me jodta hai. C++ me jawab 1 `string` me jaate hain jo 1 `cout` se likhi jaati hai. Java me `StreamTokenizer` numbers tezi se padhta hai aur `StringBuilder` 1 `print` ke liye output jama karta hai. `StreamTokenizer` har number ko `double` ki tarah padhta hai, jo 2^53 tak har integer ko exact rakhta hai, to ±2 · 10^9 bina nuksaan ke padha jaata hai. Python version jawab list `out` me rakhta hai aur aakhir me join karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur sort aur har block dekhte hain.

[[visual:ledger-dry-run]]

Pehle 7 amounts sort hokar -120, -120, 0, 300, 450, 450, 900 bante hain. Sawaal 0 se 450: block index 2 se shuru hota hai aur index 6 se pehle khatam, to 4. Sawaal -500 se -120: index 0 se index 2 se pehle tak, to 2. Sawaal 100 se 299: dono sire index 3 hain, to 0. Sawaal 901 se 5000: dono sire index 7 hain, to 0. Sawaal -2000000000 se 2000000000: index 0 se index 7 se pehle tak, to 7.

**Time complexity:** O((n + q) log n). Sorting ek baar O(n log n) leti hai. `q` sawaalon me se har ek O(log n) ki 2 binary searches karta hai. `n = q = 1.5 · 10^5` ke saath ye sort ke liye lagbhag 1.5 · 10^5 · 17 steps aur sawaalon ke liye 2 · 1.5 · 10^5 · 17 hain: kul milakar 10^7 steps se kaafi kam.

**Space complexity:** sorted amounts ke liye O(n).

Dilchasp baatein:

- **Ek baar sort, kai jawab.** Jab data nahi badalta, ek baar ka sort har sawaal ko O(n) se O(log n) bana deta hai.
- **Sorted data par range ek block hai.** Uska size hamesha "end minus start" hai, aur dono sire binary search se aate hain.
- **`upper_bound(r)` `r` ko shaamil karta hai; `lower_bound(r)` use chhodta hai.** Closed range ki jodi `upper_bound(r) - lower_bound(l)` hai.
- **Binary search aap par bharosa karti hai.** Unsorted data par wo aaraam se chalti hai aur kachra lauta deti hai.

Humne kaise test kiya:

- Brute force ne, jo har sawaal ke liye har amount check karta hai, har chhota test check kiya.
- Jin tests me kai amounts `r` ke barabar hain, wo right end ke liye `lower_bound(r)` pakadte hain.
- Ulta pulta ya girta hua ledger wale tests chhoota hua sort pakadte hain.
- ±2 · 10^9 wale amounts ke tests check karte hain ki values bina dikkat padhi aur compare hoti hain.
- Gaps me, sabse neeche aur sabse upar ki ranges khaali block check karti hain.
- 1.5 · 10^5 amounts aur 1.4 · 10^5 sawaal wale tests, jisme har sawaal har amount cover karta hai, har sawaal par scan pakadte hain.

Aam galtiyan:

- Right end ke liye `lower_bound(r)` use karna, jo `r` ki copies chhod deta hai.
- Aisa array search karna jo kabhi sort hi nahi hua.
- Copies ke block ke sire dhoondhne ke liye Java ka `Arrays.binarySearch` use karna.
- ±2 · 10^9 ke paas ki values ke saath C comparator me `a - b` likhna.
- Har sawaal par `count_if` call karna aur use tez maanna.

Is chapter ke related problems: `sorted-count-lookup` (ek hi value par wahi 2 searches) aur `frequency-by-search` (`equal_range` se ek value ki copies ginna).

Interview follow-ups:

- **Agar har sawaal `l < v < r` poochhe, dono sire chhod kar?** `lower_bound(r) - upper_bound(l)` use karo. Ab shuruaat `l` ki copies chhod deti hai aur end `r` ki copies se pehle ruk jaata hai. Kyunki `l = r` par ye negative ho sakta hai, ise 0 par clamp karo.
- **Agar har sawaal range ke amounts ka total bhi poochhe?** Sorted array par `partial_sum` se prefix sums banao, aur `pre[hi] - pre[lo]` jawab do. Total 1.5 · 10^5 · 2 · 10^9 = 3 · 10^14 tak ja sakta hai, to prefix array C++ me `long long` aur Java me `long` hona chahiye.
- **Agar sawaalon ke beech nayi entries judti hain?** Tab sorted `vector` ko har baar O(n) insert chahiye. Kai inserts ke saath compressed values par Fenwick tree use karo, jo course me aage aata hai.
- **Agar sirf 1 sawaal ho?** Tab sorting faayde ki nahi: O(n) ka 1 scan O(n log n) ke sort ko harata hai. Sorting tabhi faayda deti hai jab sawaal bahut hon.

**Revision card:** fixed data par kai "`[l, r]` me kitni values" sawaalon ke liye ek baar sort karo, phir C++ me `upper_bound(r) - lower_bound(l)` ya Python me `bisect_right(r) - bisect_left(l)` print karo. Java me `Arrays.sort` se sort karo aur 2 bounds haath se likho, kyunki `Arrays.binarySearch` kisi bhi copy par ruk sakta hai. Closed right end ke liye kabhi `lower_bound(r)` mat use karo, aur sort se pehle kabhi search mat karo.

**Ek baar sort karo, phir har range 1 block hai: uska size upper_bound(r) minus lower_bound(l) hai.**
