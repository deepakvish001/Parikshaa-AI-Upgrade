## Samasya

**Ek seedhe beach par `n` alag tower positions di hain; 2 towers ke beech sabse chhoti doori dhoondho aur theek usi doori wali har jodi ki list do, south se north tak.**

```
Input:
6
14 -2 20 -10 9 3

Output:
5 2
-2 3
9 14
```

South se north towers −10, −2, 3, 9, 14 aur 20 par khade hain. Beach par neighbours 8, 5, 6, 5 aur 6 door hain. Sabse chhoti doori 5 hai, aur 2 jodiyon ki hai: −2 aur 3, aur 9 aur 14.

## Samasya samjho

Turant code par mat koodo. "Kinhi bhi 2 towers" sun kar lagta hai ki har jodi dekhni padegi. Chalo statement dheere padhte hain aur dekhte hain ki kya ye sach me zaroori hai.

Statement ko tod kar dekho:

- **Beach ek line hai.** Har tower 1 number hai. 2 towers ki doori badi position minus chhoti position hai.
- **Hume 2 cheezein chahiye.** Sabse chhoti doori `d`, aur theek `d` door wali **saari** jodiyan, sirf unme se 1 nahi.
- **Jodiyon ka ek order hai.** Har jodi me south tower pehle print hota hai, aur jodiyan south se north jaati hain.
- **Saari positions alag hain.** To har doori kam se kam 1 hai, kabhi 0 nahi.

Hal pata nahi, par dhaancha pata hai:

```
read the positions -> put them in order -> look at the gaps -> print the smallest and its pairs
```

> **Note:** Jab samasya "best value wali saari jodiyan" maange, to wo asal me 2 cheezein maangti hai: best value, aur list. Shuru se dono ka plan banao. Aam chook ye hai ki best value sahi mil jaaye aur phir wo jodiyan phenkna bhool jaao jo kisi purani, badtar value ke liye jamaa hui thi.

### Input ke sawaal

- Kitne towers? **2 se 4 · 10^4 tak.** Kam se kam 1 jodi hamesha hai.
- Position kitni badi? **−2 · 10^9 se 2 · 10^9 tak.** 32-bit `int` 2147483647 tak jaata hai, to har position usme aati hai. Par **doori** 2 · 10^9 − (−2 · 10^9) = 4 · 10^9 tak ho sakti hai. Wo `int` me **nahi** aati. Minus karte waqt ye yaad rakhna hai.
- Kya positions sorted hain? **Nahi**, wo kisi bhi order me aati hain.
- Jawab `d` ko kaunsa type chahiye? **64-bit integer**: C++ me `long long`, Java me `long`. Uski sabse chhoti value 1 hai aur sabse badi 4 · 10^9.

### Output ke sawaal

- Kitni lines? **1 + c**, jahan `c` sabse paas wali jodiyon ki ginti hai. `c` n − 1 tak ho sakta hai, jab saare towers barabar doori par hon.
- Kya output unique hai? **Haan**, jaisa hum dekhenge: 2 sabse paas wali jodiyan kabhi ek hi tower se shuru nahi hoti.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote beaches haath se hal karte hain.

**Example 1:** towers `14 -2 20 -10 9 3` → `5 2`, phir `-2 3` aur `9 14`.

**Kyun ye example?** Sabse chhota gap, 5, 2 baar aata hai, 2 alag jagah. To hume list jamaa karni hai, 1 jodi nahi. Saath hi, sort ke baad pehla gap jo milta hai wo 8 hai, jo jawab nahi: hamara "ab tak ka best" gir kar dobara shuru ho sakna chahiye.

**Example 2:** towers `-2000000000 2000000000` → `4000000000 1`, phir `-2000000000 2000000000`.

**Kyun ye example?** Ye sabse badi mumkin doori hai, 4 · 10^9. Agar program gap ko 32-bit `int` me rakhe, to number ghoom kar negative ban jaata hai. Tab "sabse chhota" gap ek bekaar number hai.

**Example 3:** towers `40 10 30 50 20` → `10 4`, phir `10 20`, `20 30`, `30 40`, `40 50`.

**Kyun ye example?** Sort karne par saare 4 gaps 10 hain, to har neighbour jodi print hoti hai. Par input dekho: wahan 40 aur 10 bagal me hain, aur wo 30 door hain. 10 aur 30 20 door hain. Input ka order kuch nahi batata ki beach par kaun kiske bagal me khada hai.

Har baar haath se humne kya kiya? Humne **towers ko south se north ek line par banaya**. Phir sirf line par ek doosre ke bagal wale towers dekhe. Kabhi kisi tower se 2 jagah door wale tak nahi naapa. Kyun nahi? Kyunki beech wala tower hamesha zyada paas hai.

Chalo ise prove karte hain, kyunki poora hal isi par khada hai. Sorted order me 3 towers lo, a < b < c. Tab

c − a = (c − b) + (b − a).

Dono hisse kam se kam 1 hain, kyunki positions alag hain. To c − a b − a se **bada** hai. Shabdon me: jodi (a, c) hamesha apne andar wali jodi (a, b) se zyada door hai. Yahi baat har us jodi par lagti hai jo kam se kam 1 tower chhodti hai. To jo jodi neighbours ki nahi, wo kabhi sabse paas nahi ho sakti, aur sabse paas wali ki barabari bhi nahi kar sakti.

Observations:

- Sort ke baad sabse paas wali jodiyan hamesha **neighbours** hoti hain. Sirf n − 1 neighbour jodiyan hain.
- To n − 1 gaps par 1 scan sabse chhota gap `d` aur us gap wali har jodi dhoondh leta hai.
- Scan south se north chalta hai, to jodiyan pehle se sahi order me nikalti hain. 2 alag neighbour jodiyan 2 alag towers se shuru hoti hain, to order unique hai.

### Brute force

Seedha tareeka wahi karna hai jo statement kehta hai: har jodi dekho.

```
best = infinity, found = empty list
for each i:
    for each j > i:
        d = |a[i] - a[j]|
        if d < best: best = d, found = [the pair]
        else if d == best: add the pair to found
sort found by the south tower
print best, the size of found, and the pairs
```

Ye saaf taur par sahi hai. Par n = 4 · 10^4 towers se n · (n − 1) / 2, lagbhag 8 · 10^8 jodiyan banti hain. Python me isme minute lagte hain. Hum ise chhote tests ke liye rakhte hain.

Ek lalchaane wala aadha kadam hai pehle sort karna aur phir **bhi** har jodi i < j check karna. Har check sahi hai, to jawab sahi hain. Par jodiyon ki ginti abhi bhi 8 · 10^8 hai: sirf sort karne se kuch nahi bachta jab tak sort jo batata hai uska use na karo. Hamara proof kehta hai: har wo jodi chhodo jo 2 neighbours ki nahi.

Ab ulti galti. Koi sunta hai "sirf neighbours maayne rakhte hain" aur bina sort kiye sirf wo towers check karta hai jo **input me** bagal me hain. **Lekin ye galat jawab deta hai!** Example 3 me input ke neighbours hain 40 aur 10, 10 aur 30, 30 aur 50, 50 aur 20. Unki dooriyan 30, 20, 20 aur 30 hain. Program `20 2` print karta hai, par sahi jawab 10 hai. Hamare proof me "neighbours" ka matlab beach ke neighbours hai, aur sirf sorting unhe array me bagal bagal rakhti hai.

### Optimal

To plan ye hai: **sort karo, phir neighbours scan karo.**

```
sort a from small to big
best = a[1] - a[0], pairs = empty
for i from 0 to n - 2:
    gap = a[i + 1] - a[i]
    if gap < best:  best = gap, pairs = [i]     # a new record: start again
    else if gap == best: add i to pairs
print best, the size of pairs, then a[i] a[i + 1] for each i in pairs
```

**Sort aur uska comparator.** C++ me reference comparator likh kar deta hai:

```cpp
sort(a.begin(), a.end(), [](int x, int y) { return x < y; });
```

Ye "kya `x` `y` se pehle jaata hai?" ka jawab deta hai "haan, jab `x` chhota ho". Yahi south se north hai. Ye strict hai: barabar values ke liye `x < y` aur `y < x` dono false hain. Yahan waise bhi koi 2 positions barabar nahi, to theek 1 sorted order hai. Java me `int[]` par `Arrays.sort(a)` chhote se bade sort karta hai; primitive array comparator nahi leta, aur kisi ki zaroorat bhi nahi.

Disha kyun maayne rakhti hai? Agar north se south sort karte, `x > y` ke saath, to gaps `a[i + 1] - a[i]` saare negative hote, aur jodiyan north se south nikalti. Tab dono ko ulatna padta. Chhote se bade sort karne se gaps positive hote hain aur jodiyan pehle se output order me. Comparator chunna ye chunna hai ki baaki code kya maan kar chal sakta hai.

**Gap 64-bit hona chahiye.** Sabse bada gap 4 · 10^9 hai. C++ me:

```cpp
long long gap = (long long)a[i + 1] - a[i];
```

Cast minus se **pehle** aata hai. Tab `a[i + 1]` `long long` ban jaata hai, aur subtraction 64 bits me hota hai. Agar `(long long)(a[i + 1] - a[i])` likho, to subtraction pehle hota hai, 32 bits me, aur cast se pehle hi ghoom chuka hota hai. Example 2 ke liye 32-bit result 4000000000 − 4294967296 = −294967296 hai. Ye negative hai, to ye sabse chhote gap ki tarah "jeet" jaata hai, aur program negative doori print karta hai. Java me bhi rule same hai: `long gap = (long) a[i + 1] - a[i];`.

Apni testing me ye bug kaise pakdoge? Doori kabhi negative nahi ho sakti. Agar program kabhi negative `d` print kare, ya aisa `d` jo haath se dikhne wale kisi gap se chhota ho, to pehle overflow par shak karo. Isiliye Example 2 samples me hai: ye bug ko pehle hi run par dikha deta hai.

> **Note:** "Har value `int` me aati hai" ka matlab ye nahi ki "har result aata hai". 2 values ka sum ya farak 2 guna bada ho sakta hai. Sirf input ki nahi, har **result** ki range check karo.

**List dobara shuru karna.** Jab koi gap `best` se chhota ho, to ab tak jamaa har jodi galat hai: wo kisi purane, bade gap ki hai. To list sirf nayi jodi ke saath dobara shuru hoti hai. C++ me ye `pairs.assign(1, i)` hai; Java me reference ek `int[]` aur ek `count` rakhta hai, aur `count = 1` kar deta hai. Jab gap `best` ke barabar ho, hum jodi jodte hain. Jab bada ho, kuch nahi karte.

Hum sirf `i` rakhte hain, south tower ka index, 2 positions nahi. North tower hamesha `a[i + 1]` hai, to 1 number kaafi hai.

Dhyan do ki kya **nahi** chahiye tha: doosra sort. Brute force jodiyan kisi bhi order me jamaa karta hai aur aakhir me unhe sort karna padta hai. Wo tuples (south, north) sort karta hai, aur tuple pehle apna 1st field aur phir 2nd compare karta hai, to jodiyan apne south tower se lagti hain. Hamara scan jodiyon ko pehle se south se north dekhta hai, kyunki array sorted hai. To list sahi order me hi paida hoti hai, aur jodiyon ke liye koi comparator nahi chahiye. Ek achha pehla sort aksar doosra bacha leta hai.

**Python aur JavaScript.** Integers par Python ka `sorted(...)` chhote se bade hai, aur Python integers kabhi overflow nahi hote, to `a[i + 1] - a[i]` hamesha exact hai. JavaScript ko `a.sort((x, y) => x - y)` chahiye, kyunki default sort text compare karta hai. Uske numbers 4 · 10^9 ko exact rakhte hain, to wahan bhi gap theek hai.

Chalo plan ko Example 1 par check karte hain. Sorted: −10, −2, 3, 9, 14, 20. `best` 8 se shuru hota hai. i = 0: gap 8, barabar, to `pairs = [0]`. i = 1: gap 5, chhota, to `best = 5` aur `pairs = [1]`. i = 2: gap 6, bada. i = 3: gap 5, barabar, to `pairs = [1, 3]`. i = 4: gap 6, bada. Hum `5 2` print karte hain, phir `a[1] a[2]` = `-2 3` aur `a[3] a[4]` = `9 14`. Sahi.

## Code likho

Plan saaf ho to code chhota hai. Pehle sanity checks:

- Kya gaps dekhne se pehle sort karte hain?
- Kya comparator chhote se bade hai, taaki gaps positive hon aur jodiyan order me niklein?
- Kya gap `long long` (C++) ya `long` (Java) hai, cast minus se **pehle**?
- Jab chhota gap aaye, kya purani jodiyan phenk dete hain?
- Kya count `c` pehli line par, jodiyon se pehle, print hota hai?
- Kya output 1 string me banta hai? 4 · 10^4 tak jodi lines ke saath, line by line print karna dheema hai.

[[code-tabs]]

C++ aur Java code line by line milte hain: padho, sort karo, `best` ko pehle gap se shuru karo, scan karo, print karo. Dono readers minus sign haath se sambhalte hain. C me `qsort` ek compare function leta hai jo `(x > y) - (x < y)` lautata hai, aur gaps `long long` hain, `%lld` se print.

Output bada ho sakta hai. Jab towers barabar doori par hon, to saari 39999 neighbour jodiyan sabse paas wali hain, aur har line me 11 characters tak ke 2 numbers hain. Ye lagbhag 1 MB text hai. Isliye har reference lines ko 1 string me jamaa karta hai (C++ me `string`, Java me `StringBuilder`, Python me ek baar join hui list) aur 1 call se likhta hai. `endl` ya `println` se 4 · 10^4 lines print karna output ko 4 · 10^4 baar flush karta.

> **Note:** `best` ko kisi bahut badi value se bhi shuru kar sakte ho, jaise C++ me `LLONG_MAX` ya Java me `Long.MAX_VALUE`, aur pehle gap ko use badalne do. Dono tareeke chalte hain. Pehle gap se shuru karna magic number se bachata hai, aur n ≥ 2 pakka karta hai ki wo gap hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain. Hum sort, `best` ki shuruaati value, aur har gap dekhte hain jab scan south se north chalta hai.

[[visual:gap-dry-run]]

Sort deta hai −10, −2, 3, 9, 14, 20, aur `best` 8 se shuru hota hai. Pehla gap, 8, uske barabar hai, to list me index 0 wali jodi hai. Agla gap, 5, naya record hai: `best` 5 par girta hai aur list index 1 se dobara shuru hoti hai. Gap 6 kuch nahi badalta. Gap 5 barabar hai, to index 3 list me judta hai. Gap 6 kuch nahi badalta. Jawab 5 hai, 2 jodiyon ke saath.

**Time complexity:** sort ke liye O(n log n), n = 4 · 10^4 par lagbhag 6 · 10^5 comparisons. Scan O(n) hai. Padhna aur print karna O(n) hai.

**Space complexity:** positions, jodiyon ki list aur output ke liye O(n).

Dilchasp observations:

- **Sorting "har jodi" ko "neighbours" bana deti hai.** 8 · 10^8 jodiyan 4 · 10^4 gaps ban jaati hain, aur proof 1 line ka hai: c − a = (c − b) + (b − a).
- **Comparator tay karta hai ki baaki code kya maan sakta hai.** Chhote se bade se positive gaps aur output order me jodiyan muft milti hain.
- **Minus karne se range badhti hai.** Positions 32 bits me aati hain; unke farak ko 64 chahiye.

Humne kaise test kiya:

- Brute force, jo har jodi check karke apni list sort karta hai, ne har chhota test jaancha.
- 4 · 10^4 towers wale tests har jodi check karne wale hal ko pakadte hain.
- −2 · 10^9 aur 2 · 10^9 par 2 towers wala test, aur beach ke 2 siron par 2 groups wale tests, 32-bit gap pakadte hain.
- Jin tests me sabse paas wale towers input me door door hain wo bina sort wale version ko pakadte hain.
- Barabar doori wale towers har jodi ko sabse paas wali bana dete hain: sabse bada output.

Aam galtiyan:

- Sort na karna, aur sirf input ke neighbours naapna.
- Sort karna, par phir bhi har jodi check karna.
- `int` gap, ya subtraction ke baad cast.
- Chhota gap aane par list saaf karna bhool jaana.
- Sirf 1 jodi print karna, ya pehli line par count bhool jaana.

Is chapter ki related problems: `kth-after-sort` (ek baar sort karo, phir positions padho) aur `min-max-pair-sum` (ek aur samasya jahan sorting batati hai ki kaunsi jodiyan banani hain).

Interview follow-ups:

- **Agar 2 towers ek hi jagah khade ho sakein to?** Tab sabse chhoti doori 0 ho sakti hai. Sort ke baad barabar positions bagal bagal aati hain, to scan phir bhi chalta hai, par ab ek jagah ke 3 towers 3 jodiyan banate hain, 2 nahi: (x, x) 3 baar, aur unme se 2 neighbours nahi. k barabar positions ke har group ko k · (k − 1) / 2 jodiyan ginna hoga.
- **Agar neighbours ke beech sabse bada gap chahiye to?** Wahi scan, `<` ki jagah `>` ke saath. Dhyan do ki **kinhi bhi** 2 towers ke beech sabse badi doori bas `a[n − 1] − a[0]` hai, bina kisi scan ke.
- **Agar sabse chhoti nahi, balki D tak ki doori wali jodiyan ginni hon to?** Sort karo, phir 2 pointers use karo: har tower ke liye doosre pointer ko north ki taraf badhao jab tak doori D tak rahe. Ye sort ke liye O(n log n) aur ginti ke liye O(n) hai.
- **Agar towers 2D maidan par points hon to?** Sirf x se sort karna ab sabse paas wale points ko bagal bagal nahi rakhta. Classic jawab O(n log n) ka divide-and-conquer algorithm hai, jo phir bhi sort se shuru hota hai.
- **Agar beach ek circle ho, jaise L lambai ka running track?** Tab aakhri tower aur pehla bhi neighbours hain, start line ke paar, L − (a[n − 1] − a[0]) ki doori par. Scan me wo 1 extra gap jodo; baaki sab same rehta hai.
- **Agar towers ek ek karke jude, aur har ek ke baad sabse chhota gap chahiye to?** Positions ko ordered set (`std::set`, Java `TreeSet`) me rakho. Naya tower sirf set me apne 2 neighbours ke saath gaps banata hai, jo O(log n) me milte hain.

**Revision card:** chhote se bade sort karo, n − 1 neighbour gaps ko `(long long)a[i + 1] - a[i]` (Java `(long)`) ki tarah scan karo, `best` rakho aur chhota gap aane par list dobara shuru karo; O(n log n). Kabhi saari jodiyan check mat karo, sort kabhi mat chhodo, gap kabhi `int` me mat rakho.

**Sort ke baad sabse paas wali jodi hamesha 2 neighbours hoti hai, to gaps ka 1 scan sab kuch bata deta hai.**
