## Samasya

**Repeats wali token numbers ki list ko alag-alag tokens ki sorted list me badlo, uska size aur list print karo, phir har query `x` ke liye us list me `x` ka serial number print karo, ya `ABSENT`.**

```
Input:
8 5
42 17 42 8 99 17 17 60
42
50
8
100
99

Output:
5
8 17 42 60 99
3
ABSENT
1
ABSENT
5
```

8 tokens me sirf 5 alag values hain: 8, 17, 42, 60 aur 99. Token 17 3 baar likha gaya aur token 42 do baar, par final list me har ek ek baar aata hai. Us list me 42 serial number 3 par hai, 8 serial number 1 par aur 99 serial number 5 par. Kisi ke paas token 50 ya token 100 nahi hai, isliye wo queries `ABSENT` print karti hain.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Tokens kisi bhi order me aate hain.** 2 desks ne unhe donors ke aane ke order me likha, isliye list sorted nahi hai.
- **Token repeat ho sakta hai.** Jo donor dono desks par gaya, wo do baar likha gaya, ya 3 baar bhi. Repeats list me door-door ho sakte hain.
- **Final list me har token ek baar hai, badhte order me.** Hum print karte hain ki kitne hain, aur phir khud list 1 line me.
- **Query serial number poochti hai.** `x` ka serial number final list me uski position hai, 1 se ginti karke. To sabse chhote token ka serial number 1 hai.
- **Query aisa token bhi bol sakti hai jo kisi ke paas nahi.** Tab hum `ABSENT` print karte hain. Ye error nahi hai; ye samples me hota hai.

Hal pata nahi, par dhaancha pata hai:

```
read the tokens -> sort -> drop the repeats -> print -> answer each query with a search
```

> **Note:** "Sorted list me `x` ka serial number" wahi hai jo "kitne alag tokens `x` se chhote hain, plus 1". Binary search ye ginti O(log n) me nikaal deta hai. C++ me ye kaam `lower_bound` ka hai aur Java me `Arrays.binarySearch` ka.

### Input ke sawaal

- Kitne tokens aur queries? **Dono 10^5 tak.**
- Token kitna bada? **1 se 10^6 tak.** Ye `int` me aata hai, aur yahan kuch joda nahi jaata, isliye is problem me overflow ka khatra nahi hai.
- Kya query har token se chhoti, ya badi ho sakti hai? **Haan.** Tab jawab `ABSENT` hai.

### Output ke sawaal

- Kitni lines? **2 + `q`.** Ginti, list, phir queries ke order me har query ki 1 line.
- List kaise print hoti hai? **Values ek-ek space se alag, 1 line me.**
- Mili hui query kya print karti hai? **1 se ginti tak ka ek number.**

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** upar ke 8 tokens aur 5 queries → `5`, `8 17 42 60 99`, phir `3 ABSENT 1 ABSENT 5`.

**Kyun ye example?** 42 ke repeats ek doosre ke bagal me nahi hain: ek aage hai aur ek teesra. 17 ki 3 copies bhi bikhri hain, jinme se 2 bagal-bagal hain. Queries cover karti hain beech ka token (42), 2 tokens ke beech ki gayab value (50), sabse chhota token (8), har token se upar ki gayab value (100) aur sabse bada token (99).

**Example 2:** 4 tokens `5 5 5 5`, queries 5 aur 4 → `1`, `5`, phir `1 ABSENT`.

**Kyun ye example?** Har token same hai. Final list me sirf 1 value hai. Jo program repeats hatane ke baad list kaatna bhool jaata hai, wo yahan ginti 4 print karta hai, jaise hum dekhenge.

**Example 3:** 3 tokens `1000000 1 500`, queries 1, 1000000 aur 499 → `3`, `1 500 1000000`, phir `1 3 ABSENT`.

**Kyun ye example?** Yahan koi repeat nahi hai, aur tokens sabse chhote aur sabse bade allowed hain. Query 499 ek asli token se 1 neeche hai, isliye jo search sirf jawab ke "paas" dekhti hai, use bhi `ABSENT` kehna hoga.

Humne haath se kya kiya? Pehle humne dimaag me tokens ko **sort kiya**: 8, 17, 17, 17, 42, 42, 60, 99. Phir humne **har wo token kaat diya jo apne theek pehle wale ke barabar hai**. Bache 8, 17, 42, 60, 99. Query ke liye humne **sorted list me token dhoondha** aur uski position padhi.

Observations:

- Sort ke baad ek value ki saari copies 1 block me saath khadi hoti hain. To "repeats hatao" ban jaata hai "value tabhi rakho jab wo apne left padosi se alag ho".
- Final list sorted hai aur usme repeats nahi. To har value ki theek 1 position hai, aur binary search use dhoondh sakta hai.
- Gayab value ki bhi ek jagah hoti hai jahan wo jaati. Hume check karna hoga ki us jagah ki value sach me `x` hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Ye definition ko shabd-ba-shabd follow karta hai.

```
vals = empty list
for each token t:
    if t is not in vals: add t to vals
sort vals
print len(vals) and vals
for each query x:
    walk vals from the start; if vals[i] == x, the answer is i + 1
    if nothing matched, the answer is ABSENT
```

Ye saaf sahi hai. Har token `vals` me ek baar aata hai, list sorted hai, aur walk har value dekh kar position dhoondh leta hai. Par ye do tarah se slow hai. Check "kya `t` `vals` me hai" `vals` par chalta hai, isliye list banana O(n^2) hai: 10^5 alag tokens ke saath ye lagbhag 5 · 10^9 steps hain. Har query phir `vals` par chalti hai: 10^5 values par 10^5 queries 10^10 steps hain. Hum ise sirf chhote tests ke checker ki tarah rakhte hain.

Ab ek tez idea jo bahut log pehle try karte hain. C++ me `std::unique` hai, aur uska naam lagta hai "values ko unique bana do". To kyun na use raw list par call karein, phir sort karein?

Example 1 par try karte hain. Raw list `42 17 42 8 99 17 17 60` hai. `unique` sirf padosiyon ko dekhta hai. Sirf aakhir ke paas 17 ki 2 copies barabar padosi hain, isliye ye `42 17 42 8 99 17 60` rakhta hai. Use sort karne par `8 17 17 42 42 60 99` milta hai, jisme 7 values hain. **Lekin ye galat jawab deta hai!** Ginti 5 honi chahiye. 42 ki 2 copies kabhi padosi thi hi nahi, isliye `unique` ne unhe kabhi repeat nahi maana. Yahi baat pehle 17 aur baad wale 17s ki hai.

To 2 calls ka order maayne rakhta hai. Pehle sort karo, taaki barabar values padosi ban jaayein. Sirf tab "barabar padosi hatao" ka matlab hota hai "har repeat hatao".

> **Note:** `std::unique` sirf **lagataar** barabar elements hatata hai. Use kahin aur khadi copy ka pata nahi hota. Sorted range par har copy lagataar hoti hai, isliye pattern hamesha pehle `sort`, phir `unique` hai.

### Optimal

Library calls ke saath plan ye hai.

```
sort a
remove each value that equals the value just before it (keep the first of each block)
print the new size and the list
for each query x:
    i = first position with vals[i] >= x        # lower_bound
    if i < size and vals[i] == x: print i + 1
    else: print ABSENT
```

Ye sahi kyun hai? Sort ke baad har barabar value ka 1 block banta hai, aur blocks badhte order me aate hain. Har block ki pehli value rakhne se har alag value theek ek baar rehti hai, abhi bhi badhte order me. To `vals` theek statement ki final list hai. Query ke liye `lower_bound` pehli position deta hai jiski value kam se kam `x` hai. Agar `x` list me hai, to us position par `x` hai, kyunki koi pehle ki value `≥ x` nahi hai. Uska serial number position plus 1 hai. Agar `x` list me nahi hai, to us position ki value `x` se badi hai, ya position end ke paar hai. Dono cases check `vals[i] == x` me fail hote hain, isliye hum `ABSENT` print karte hain.

**C++: `sort`, `unique`, `erase`, `lower_bound`.** Mashhoor line ye hai:

```cpp
sort(a.begin(), a.end());
a.erase(unique(a.begin(), a.end()), a.end());
```

`unique` vector ko chhota nahi karta. Kar hi nahi sakta: use sirf 2 iterators milte hain, khud vector nahi. Ye har value ki 1 copy aage le aata hai aur naye end ka iterator return karta hai. Us iterator ke baad ke slots abhi bhi hain, aur unme bachi hui values hain. `erase` unhe kaat deta hai. Is line ke baad `a.size()` alag tokens ki ginti hai.

Query ke liye `lower_bound(a.begin(), a.end(), x)` ek iterator return karta hai. `it - a.begin()` use index bana deta hai. `*it` padhne se pehle `it != a.end()` check karo, kyunki end iterator padhna undefined behaviour hai. Agar `*it == x` hai, to index plus 1 print karo.

Agar tum `unique(a.begin(), a.end());` akele, apni line par likho, aur `a.size()` use karte raho to? Example 2 nuksaan dikhata hai. `unique` ke baad vector `5 5 5 5` ka size abhi bhi 4 hai. Aage 1 asli value hai, aur uske baad ke 3 slots me puraani values hain. Program ginti 4 aur list `5 5 5 5` print karta hai. **Size nahi badla, kyunki kisi ne tail erase nahi ki.** Example 1 me yahi galti ginti 8 aur list `8 17 42 60 99 42 60 99` print karti hai.

> **Note:** Agar erase nahi karna, to iterator rakh lo: `int d = unique(a.begin(), a.end()) - a.begin();` alag values ki ginti hai, aur uske baad tumhe `d` hi use karna hai, kabhi `a.size()` nahi, aur sirf `a.begin()` se `a.begin() + d` tak search karna hai. Jab tum `unique` ka result chhod dete ho to compiler warning nahi deta, isliye ye bug tab tak chup rehta hai jab tak output galat na ho.

**Java: `Arrays.sort` aur `Arrays.binarySearch`.** Java me `unique` nahi hai. Reference `int[]` ko `Arrays.sort` se sort karta hai, phir `unique` wala kaam 1 loop me karta hai: ek write position `d` rakhta hai, aur `a[i]` ko `a[d]` me tabhi copy karta hai jab `a[i]` aakhri rakhi value `a[d - 1]` se alag ho. Loop ke baad pehle `d` slots final list hain.

Query ke liye reference `Arrays.binarySearch(a, 0, d, x)` call karta hai. Range wala form maayne rakhta hai: ye sirf pehle `d` slots me search karta hai aur unke baad ki puraani values ko ignore karta hai. Agar `x` hai to result `x` ka index hai. Agar `x` gayab hai, to result negative hai: ye `-(insertion point) - 1` hai. To "mila" bas "result `≥ 0`" hai, aur serial number result plus 1 hai. Iski jagah poore array me `Arrays.binarySearch(a, x)` se search karna "erase bhool gaye" bug ka Java roop hai: puraani tail aage wale hisse ke saath sorted nahi hai, aur search usme ja sakti hai.

Java me `TreeSet<Integer>` kyun nahi? Ye bhi repeats hatata hai aur order rakhta hai, par O(log n) me value ki position nahi bata sakta. Tumhe `headSet(x).size()` chahiye hoga, aur ye tree me `x` se neeche ki har value par chalta hai, isliye har query O(n) hai. Binary search ke saath sorted `int[]` yahan aasaan bhi hai aur tez bhi.

**Python: `sort` aur `bisect_left`.** Reference list sort karta hai aur value tabhi rakhta hai jab wo aakhri rakhi value se alag ho, `unique` wala hi idea. 1 line me `sorted(set(a))` wahi final list deta hai. `bisect_left(vals, x)` Python ka `lower_bound` hai.

**JavaScript: typed array.** `Int32Array.from(...).sort()` numbers ki tarah sort karta hai. Plain array ka bina compare function wala `sort()` values ko strings ki tarah compare karta hai aur 100 ko 20 se pehle rakhta hai, isliye wahan dhyaan rakho.

Queries ke liye ek aur lubhaane wala shortcut hai: bas final list me aage se search karo. Java me ye `list.indexOf(x)` hai, aur C++ me `std::find`. Ye sahi hai. Par ye linear search hai: gayab value list ki har value se compare hoti hai. Hamare tests me 7 · 10^4 alag tokens aur 7 · 10^4 queries hain jo sab gayab hain. Ye lagbhag 4.9 · 10^9 comparisons hain. Humne Java `indexOf` version ko 2 seconds ki limit ke saamne 5 seconds se zyada naapa. Binary search iski jagah har query me lagbhag 17 steps karta hai.

> **Note:** Ek thumb rule: unsorted container me kuch "dhoondhne" wali har library call, jaise `find`, `count`, `indexOf`, list par `contains`, ya `Collections.frequency`, poore container par ek loop hai. Sirf sorted ranges aur trees O(log n) searches dete hain.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya repeats hatane se **pehle** list sort hui?
- `unique` ke baad kya tail erase hui, taaki size alag tokens ki ginti ho?
- Java me kya search range wala form `binarySearch(a, 0, d, x)` use karti hai?
- Kya `lower_bound` ka iterator padhne se pehle `end()` se check hua?
- Kya mili hui query position **plus 1** print karti hai?
- Kya saara output 1 string me bana aur ek baar print hua?

[[code-tabs]]

C++ code tokens ko `vector<int>` me padhta hai, sort karta hai, aur repeats hatane ke liye `erase(unique(...))` wali line use karta hai. Ye size aur values print karta hai, phir har query ka jawab 1 `lower_bound` se deta hai. Java code numbers ko `DataInputStream` par ek chhote haath se likhe reader se padhta hai, jo `Scanner` se bahut tez hai. Ye `Arrays.sort` se sort karta hai, array ko 1 loop me compact karta hai, aur har query ka jawab pehle `d` slots par `Arrays.binarySearch` se deta hai. Dono poora output ek `string` ya `StringBuilder` me banate hain aur ek baar print karte hain. Python version sort karta hai, usi tarah compact karta hai, aur `bisect_left` use karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur sorted list, rakhi gayi values aur jawab dekhte hain.

[[visual:donor-dry-run]]

Sort ke baad list `8 17 17 17 42 42 60 99` hai. Pehli value, 8, rakhi jaati hai. Phir 17 8 se alag hai, to rakhi jaati hai. 17 ki agli 2 copies aakhri rakhi value ke barabar hain, to skip hoti hain. 42 rakhi jaati hai, uski copy skip hoti hai, aur 60 aur 99 rakhi jaati hain. Final list `8 17 42 60 99` hai, 5 values ke saath. Query 42: `lower_bound` position 2 par aata hai, jahan 42 hai, to jawab 3 hai. Query 50: ye position 3 par aata hai, jahan 60 hai, 50 nahi, to jawab `ABSENT` hai. Query 8 position 0 par aata hai, to jawab 1 hai. Query 100 end ke paar aata hai, to jawab `ABSENT` hai. Query 99 position 4 par aata hai, to jawab 5 hai.

**Time complexity:** O(n log n + q log n). Sort O(n log n) hai. `unique` aur `erase` dono 1 pass hain, O(n). `q` queries me se har ek 1 binary search hai, O(log n).

**Space complexity:** tokens ke array ke liye O(n). Repeats wahin hataye jaate hain, doosre array ke bina.

Dilchasp baatein:

- **`unique` ko padosi chahiye.** Pehle sort karo, taaki har copy baaki ke bagal me ho.
- **`unique` size nahi badalta.** Ye naya end return karta hai; wahan se `end()` tak `erase` kaam poora karta hai.
- **Bina repeats ki sorted list "`x` ki position" ko binary search bana deti hai.** C++ me `lower_bound`, Java me `Arrays.binarySearch`, Python me `bisect_left`.
- **Fail hui binary search error nahi hai.** Position ki value check karo, ya Java ke result ka sign.

Humne kaise test kiya:

- Brute force, jo har token ko ab tak ki list se check karke list banata hai, ne har chhota test check kiya.
- Aisi lists jinme ek value ki copies door-door hain, bina sort wale `unique` ko pakadti hain.
- Kuch values ki bahut copies wali lists gayab `erase` ko pakadti hain: ginti bahut badi aati hai.
- Sabse chhote token se neeche, sabse bade se upar, aur asli tokens se 1 door wali queries "kya ye sach me `x` hai" test ko check karti hain.
- 7 · 10^4 alag tokens aur 7 · 10^4 gayab queries linear search ko pakadti hain.

Aam galtiyan:

- `sort` se pehle `unique` call karna.
- `unique` ka result ignore karke puraana size rakhna.
- Pehle `d` slots ki jagah poore Java array me search karna.
- Jab `lower_bound` ne `end()` diya ho tab `*it` padhna.
- Index ko bina `+ 1` ke print karna.
- Har query ke liye `indexOf` ya `find` use karna.

Is chapter ki related problems: `frequency-by-search` (sorted values aur binary search, par copies hatane ki jagah ginna) aur `target-day-prefix` (running totals ki list par `lower_bound`).

Interview follow-ups:

- **Agar ye bhi chahiye ki har token kitni baar likha gaya?** Copies mat phenko. Sort ke baad har block ka size uski ginti hai. C++ me sorted list par (`unique` se pehle) `equal_range` ek value ka block deta hai, aur uski lambaai ginti hai.
- **Agar queries ke beech naye tokens aate rahein to?** Sorted array update karna mehenga hai, kyunki har insert values ko khiskata hai. Ranks wala balanced tree, ya token values par Fenwick tree, insert aur rank query dono O(log n) me karta hai.
- **Agar tokens 10^18 tak hote to?** Type ke alawa kuch nahi badalta: C++ me `long long` aur Java me `long[]`. Sorting aur binary search ko farak nahi padta ki values kitni badi hain.
- **Agar query serial number `k` wala token pooche to?** Wo bas final list me `vals[k - 1]` hai, O(1).

**Revision card:** list ki alag values order me paane ke liye use sort karo, phir C++ me `a.erase(unique(a.begin(), a.end()), a.end())`, ya Java me 1-pass compaction. `x` ki position `lower_bound` (C++) ya `Arrays.binarySearch(a, 0, d, x)` (Java) hai, plus 1, ye check karne ke baad ki wahan ki value `x` hai.

**Pehle sort karo taaki copies padosi ban jaayein, phir `unique` aur `erase` unhe hata dein, aur binary search har query ka jawab de.**
