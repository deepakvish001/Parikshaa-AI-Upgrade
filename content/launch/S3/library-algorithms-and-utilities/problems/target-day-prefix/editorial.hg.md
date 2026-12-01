## Samasya

**`n` dinon ki sales aur `q` targets `T` diye hain. Har target ke liye wo pehla din print karo jis din sales ka running total kam se kam `T` tak pahunchta hai, ya `NEVER`.**

```
Input:
6 5
300 0 500 200 0 400
800
1000
1
1401
301

Output:
3
4
1
NEVER
3
```

Har din ke baad running totals 300, 300, 800, 1000, 1000 aur 1400 hain. Total pehli baar 800 tak din 3 par pahunchta hai, aur 1000 tak din 4 par. Din 1 hi 1 ko paar kar leta hai. Grand total 1400 hai, isliye 1401 kabhi nahi pahunchta. 301 300 se zyada hai, isliye din 1 aur 2 kaafi nahi, aur jawab din 3 hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Din order me aate hain.** Din 1 pehla number hai, din `n` aakhri. Is chapter ki bahut si problems ke ulat, yahan amounts ko sort nahi karna: order hi kahani hai.
- **Amount 0 ho sakta hai.** Dukaan band thi, ya kuch nahi bika. Aise din running total wahi rehta hai.
- **"Kam se kam `T` tak pahunchta hai" ka matlab `≥ T` hai.** Agar kisi din ke baad total theek `T` hai, to wo din ginta hai.
- **Hume pehla aisa din chahiye.** Baad ke dinon ka total kam se kam utna hi bada hai, isliye wo bhi `T` tak pahunchte hain, par wo jawab nahi.
- **Target bahut bada ho sakta hai.** Agar grand total bhi `T` se neeche hai, to hum `NEVER` print karte hain.

Hal pata nahi, par dhaancha pata hai:

```
read the amounts -> running totals -> for each target, search the totals
```

> **Note:** Har amount `≥ 0` hai, isliye running totals kabhi neeche nahi jaate. Jo list kabhi neeche nahi jaati, wo sorted hai. Yahi ek baat "total `≥ T` wala pehla din" ko binary search bana deti hai.

### Input ke sawaal

- Kitne din aur targets? **2 · 10^5 din tak aur 10^5 targets tak.**
- 1 amount kitna bada? **0 se 10^9 tak.** Ek amount `int` me aata hai, jo 2147483647 tak rakhta hai.
- Running total kitna bada? Yahi jaal hai. 10^9 ke 2 · 10^5 din 2 · 10^14 banate hain. 10^9 ke 3 din bhi 3 · 10^9 hain, jo pehle hi `int` ki limit ke paar hai. To totals ko C++ me `long long` aur Java me `long` chahiye.
- Target kitna bada? **10^14 tak.** Use bhi 64-bit type chahiye.

### Output ke sawaal

- Kitni lines? **`q`.** Har target ki 1 line, targets ke order me.
- Kya print hota hai? **1 se `n` tak ka din number, ya shabd `NEVER`.**

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** upar ke 6 din aur 5 targets → `3 4 1 NEVER 3`.

**Kyun ye example?** Isme 2 din 0 sales wale hain, isliye totals 300 aur 1000 dono do-do baar aate hain. Target 1000 ek total ke theek barabar hai, aur wo total din 4 aur din 5 dono ka hai. Jawab pehle wala hona chahiye, din 4. Target 800 bhi ek total ke theek barabar hai. Targets 1 aur 1401 2 siron ko test karte hain: pehla din, aur grand total se upar ka target.

**Example 2:** 1000000000 ke 3 din, targets 3000000000, 2147483648 aur 100000000000000 → `3 3 NEVER`.

**Kyun ye example?** Totals 10^9, 2 · 10^9 aur 3 · 10^9 hain. Aakhri wala `int` me nahi aata. Target 2147483648 sabse bade `int` se theek 1 zyada hai. Jo program `int` me jodta hai, use yahan din 3 par kachra milta hai.

**Example 3:** 4 din `0 0 7 0`, targets 7, 1 aur 8 → `3 3 NEVER`.

**Kyun ye example?** Dukaan pehle 2 din kuch nahi bechti. Totals 0, 0, 7, 7 hain. Target 7 aur target 1 dono pehli baar din 3 par pahunchte hain. Target 8 kabhi nahi pahunchta.

Humne haath se kya kiya? Humne **har din ke baad ka running total likh liya**. Phir har target ke liye humne **totals ki us line me pehla aisa total dhoondha jo kam se kam target ho**. Humne har target ke liye din dobara nahi jode. Ek baar joda, phir sirf dekha.

Observations:

- Din `d` ke baad running total `a1 + a2 + ... + ad` hai. Ek pass in sabko nikaal deta hai.
- Koi amount negative nahi, isliye totals ek sorted list banate hain (0 wale dinon ke baad ties ke saath).
- Sorted list me "pehla total `≥ T`" theek wahi hai jo `lower_bound` return karta hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Ye definition ko shabd-ba-shabd follow karta hai.

```
for each target T:
    total = 0
    for day = 1 to n:
        total += a[day]
        if total >= T: print day; stop
    if no day was printed: print NEVER
```

Ye saaf sahi hai: ye dinon ko order me jodta hai aur `T` tak pahunchne wale pehle din par ruk jaata hai. Par har target ke liye ye `n` tak amounts jodta hai. Hamare sabse bade anti test me 2 · 10^5 din, 8 · 10^4 targets hain, aur har target grand total ke paas hai. Tab har target ke liye lagbhag har din judta hai: lagbhag 1.5 · 10^10 additions. Humne C++ me is version ko 1 second ki limit ke saamne lagbhag 7 seconds naapa. Hum ise chhote tests ke checker ki tarah rakhte hain.

> **Note:** Brute force wahi additions baar-baar dohraata hai. Din 1, din 2, din 3 ke baad ke totals har target ke liye same hain. Unhe ek baar nikaal kar rakh lena hi prefix sum ka poora idea hai.

### Optimal

Library calls ke saath plan ye hai.

```
pre = running totals of a, in a 64-bit type      # partial_sum
for each target T:
    i = first index with pre[i] >= T               # lower_bound
    if i == n: print NEVER
    else: print i + 1
```

Ye sahi kyun hai? `pre[i]` din `i + 1` ke baad ka total hai. Kyunki har amount `≥ 0` hai, `pre` kabhi neeche nahi jaata, isliye ye sorted hai. Sorted range par `lower_bound` pehli position deta hai jiski value `T` se kam nahi. Har pehle ki position ka total `T` se neeche hai, isliye wo din target tak nahi pahunche. Jo position ye deta hai uska total `≥ T` hai, isliye wo din pahuncha. Isse wo pehla din ban jaata hai. Agar koi total `≥ T` nahi, to `lower_bound` end deta hai, aur jawab `NEVER` hai.

**C++: `partial_sum` aur `lower_bound`.** Reference amounts ko `vector<long long>` me padhta hai aur likhta hai:

```cpp
partial_sum(a.begin(), a.end(), pre.begin());
auto it = lower_bound(pre.begin(), pre.end(), t);
```

`partial_sum` `pre` me pehle `a[0]` likhta hai, phir `a[0] + a[1]`, aur aise hi aage. `it - pre.begin()` index hai, aur din index plus 1 hai. Agar `it == pre.end()` hai, to koi din kaafi nahi tha.

Ab ek jaal jo dhyaan se kaam karne waalon ko bhi chaunka deta hai. Maan lo tum amounts ko `vector<int>` me padhte ho, jo theek lagta hai kyunki har amount usme aata hai, aur `pre` ko `vector<long long>` banate ho. Kya ab jod safe hai? **Nahi.** `partial_sum` apni running value **input** elements ke type me rakhta hai, yahan `int`. Ye `int` me jodta hai aur uske baad hi result ko `long long` slot me copy karta hai. Example 2 me doosra total, 2 · 10^9, abhi bhi aata hai, par teesra, 3 · 10^9, ghoom kar negative number ban jaata hai. List ab sorted nahi, aur `lower_bound` bekaar jawab deta hai: wo program teeno 3 targets ke liye `NEVER` print karta hai. Fix ye hai ki input bhi `long long` ho. Yahi niyam `accumulate` ko bhi kaatta hai: `accumulate(a.begin(), a.end(), 0)` `int` me jodta hai kyunki shuruaati value `0` ek `int` hai. `0LL` likho.

Chalo us galat program ke numbers Example 2 par follow karte hain, taaki failure rahasya na rahe. Din 1 deta hai 1000000000, theek. Din 2 deta hai 2000000000, abhi bhi 2147483647 se neeche, theek. Din 3 ko 3000000000 dena chahiye, par `int` use nahi rakh sakta. Practice me value 2^32 = 4294967296 se ghoom jaati hai, isliye `int` me 3000000000 - 4294967296 = -1294967296 rehta hai. Rakhe gaye totals ab 1000000000, 2000000000, -1294967296 hain. Target 3000000000 ke liye `lower_bound` beech ki value 2000000000 se compare karta hai, dekhta hai ki wo chhoti hai, aur right jaata hai. Aakhri value negative hai, phir chhoti, isliye search end se gir jaati hai: `NEVER`. Target 2147483648 bhi yahi raasta leta hai. Na kuch crash hua na kisi ne warning di; jawab bas galat hain. C++ me signed overflow undefined behaviour bhi hai, isliye compiler ko wrap karne se bhi ajeeb kuch karne ki chhoot hai.

> **Note:** C++ me `accumulate` me jod ka type shuruaati value se aata hai, aur `partial_sum` me input elements se. Jis jagah tum result rakhte ho uska type madad nahi karta. Jab total 2147483647 ke paar ja sakta hai, to shuruaati value `0LL` banao, ya input `long long`.

Doosra jaal bound ka chunaav hai. `upper_bound(T)` pehla total deta hai jo `T` se **bada** hai. Ye lagbhag same sunai deta hai, aur zyaadatar targets ke liye same jawab deta hai. Example 1 par target 800 ke saath try karte hain. Totals 300, 300, 800, 1000, 1000, 1400 hain. `upper_bound(800)` 800 ko chhod kar pehle 1000 par aata hai, isliye din 4 print karta hai. **Lekin ye galat jawab deta hai!** Din 3 ke baad total theek 800 hai, aur "kam se kam 800" me 800 shaamil hai. Target 1000 aur bura hai: `upper_bound` 1000 wale dono din chhod deta hai aur din 6 print karta hai. "Kam se kam `T`" `lower_bound` hai. "`T` se zyada" `upper_bound` hota.

**Java: `Arrays.parallelPrefix` aur haath se likha `lower_bound`.** Java me running totals ki library call hai: `Arrays.parallelPrefix(pre, Long::sum)` amounts ke `long[]` ko wahin running totals me badal deta hai. Naam "parallel" kehta hai, par result plain loop jaisa hi hai; is size ke array ke liye ye loop likhne ka bas chhota tareeka hai. Array `long[]` banao, `int[]` nahi, C++ wale hi overflow ke kaaran se.

Search ke liye Java me `lower_bound` nahi hai. Lubhaane wali call `Arrays.binarySearch(pre, t)` hai. Ye tab kaam karti hai jab har total alag ho. Par Java ka documentation kehta hai ki agar array me key ke barabar kai elements hain, to koi waada nahi ki kaunsa milega. 0 sales wale din barabar totals banate hain. Example 1 me `Arrays.binarySearch(pre, 1000)` sanyog se index 4 par rukta hai, jo din 5 hai, aur 4 ki jagah 5 print karta hai. Isliye Java reference 6-line ka `lower_bound` loop khud likhta hai:

```java
int lo = 0, hi = n;
while (lo < hi) {
    int mid = (lo + hi) >>> 1;
    if (pre[mid] < t) lo = mid + 1;
    else hi = mid;
}
```

Loop ek seedha niyam rakhta hai: `lo` se neeche ke har index ka total `< t` hai, aur `hi` ya to `n` hai ya aisa index jiska total `≥ t` hai. Jab `lo == hi`, wo index pehla total `≥ t` hai. `>>> 1` unsigned shift hai. Ye `lo + hi` ke us overflow se bachata hai jo tab kaatta hai jab 2 numbers 2 · 10^9 ke paas hon; yahan wo chhote hain, par aadat achhi hai.

**Python: loop ya `itertools.accumulate`, phir `bisect_left`.** Python integers kabhi overflow nahi hote, isliye totals hamesha sahi hain. `bisect_left(pre, t)` Python ka `lower_bound` hai, aur ye kai barabar values me se pehli hi deta hai.

**JavaScript: plain numbers.** Sabse bada total 2 · 10^14 hai. Ye 2^53 se neeche hai, jo JavaScript `number` me exact whole numbers ki limit hai, isliye `BigInt` ki zaroorat nahi.

**C: 2 chhote loops.** C me `partial_sum` aur `lower_bound` nahi hain. Uski library search, `bsearch`, sirf key ke **barabar** element dhoondhti hai, isliye jab `T` 2 totals ke beech ho to wo "pehla total `≥ T`" nahi bata sakti, aur barabar totals me wo koi bhi de sakti hai. C reference padhte-padhte running total `long long` me rakhta hai, aur Java code wala hi binary search loop likhta hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya amounts `long long` (C++) ya `long` (Java) me padhe gaye, sirf totals nahi?
- Kya search "pehla total `≥ T`" hai, yaani `lower_bound`, `upper_bound` nahi?
- Kya 2 barabar totals ke tie me pehla din milta hai?
- Kya din index **plus 1** hai?
- Kya grand total se upar ka target `NEVER` print karta hai, end ke paar padhe bina?
- Kya target khud 64-bit number ki tarah padha gaya?

[[code-tabs]]

C++ code amounts ko `vector<long long>` me padhta hai, `partial_sum` ki 1 call se totals banata hai, aur har target ka jawab 1 `lower_bound` se deta hai. Java code numbers ko `DataInputStream` par ek chhote reader se padhta hai, `Arrays.parallelPrefix` se totals banata hai, aur apna `lower_bound` loop chalata hai, kyunki `Arrays.binarySearch` kai barabar totals me se kisi par bhi ruk sakta hai. Dono jawab ek `string` ya `StringBuilder` me jama karte hain aur ek baar print karte hain. Python version loop me running total rakhta hai aur `bisect_left` use karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur dekhte hain totals kaise badhte hain aur targets apne din kaise dhoondhte hain.

[[visual:sales-dry-run]]

Totals 300, 300, 800, 1000, 1000, 1400 ki tarah badhte hain. Target 800: `lower_bound` index 2 par rukta hai, pehla total jo 800 se neeche nahi, isliye jawab din 3 hai. Target 1000: ye index 3 par rukta hai, index 4 par nahi, kyunki dono me 1000 hai aur `lower_bound` pehla deta hai; jawab din 4 hai. Target 1: index 0, din 1. Target 1401: har total usse neeche hai, isliye search index 6 par khatam hoti hai, jo `n` hai, aur jawab `NEVER` hai. Target 301: phir index 2, din 3.

Example 3 ko bhi haath se jaldi check karna faayde ka hai. Totals 0, 0, 7, 7 hain. Target 7: index 0 aur 1 me 0 hai, jo 7 se neeche hai, aur index 2 me 7 hai, isliye `lower_bound` index 2 deta hai aur jawab din 3 hai. Target 1 wahi index deta hai, kyunki 0 1 se neeche hai aur 7 nahi. Target 8: har total 8 se neeche hai, isliye jawab `NEVER` hai. Dhyaan do ki 2 alag targets ka jawab same ho sakta hai, aur shuru me 0 sales wale dinon ki line ko kisi khaas code ki zaroorat nahi.

**Time complexity:** O(n + q log n). Running totals 1 pass lete hain, O(n). `q` targets me se har ek 1 binary search hai, O(log n).

**Space complexity:** totals ke liye O(n). C++ aur Java me tum totals ko amounts wale array me hi bana sakte ho.

Dilchasp baatein:

- **Non-negative amounts running totals ko sorted bana dete hain.** Isiliye yahan bina sorting ke binary search kaam karta hai.
- **"Kam se kam" `lower_bound` hai, "se zyada" `upper_bound` hai.** Wo case test karo jahan total theek target ke barabar ho.
- **Jab amount 0 ho to barabar totals normal hain.** Tumhe pehla chahiye; `lower_bound` aur `bisect_left` wo dete hain, `Arrays.binarySearch` iska waada nahi karta.
- **`partial_sum` me jod ka type input se aata hai, aur `accumulate` me shuruaati value se.** Result kahan rakhte ho usse nahi.

Humne kaise test kiya:

- Brute force, jo har target ke liye din jodta hai, ne har chhota test check kiya.
- 10^9 ke paas wale amounts total ko din 3 par 2147483647 ke paar le jaate hain, jo `int` jod ko pakadta hai.
- 0 sales wale bahut din aur total ke theek barabar targets `upper_bound` aur `Arrays.binarySearch` ko pakadte hain.
- 1, grand total, grand total + 1, aur 10^14 wale targets dono sire check karte hain.
- Grand total ke paas targets ke saath 2 · 10^5 chhote amounts din 1 se scan ko pakadte hain.

Aam galtiyan:

- Amounts ko `int` me padhna aur bharosa karna ki `long long` output jod ko bacha lega.
- `accumulate(..., 0LL)` ki jagah `accumulate(..., 0)`.
- `upper_bound` use karna, ya barabar totals ke saath `Arrays.binarySearch`.
- Index plus 1 ki jagah index print karna.
- Jab `lower_bound` ne end diya ho tab `*it` padhna.
- Har target ke liye din dobara jodna.

Is chapter ki related problems: `dedupe-sorted-list` (alag values ki sorted list par `lower_bound`) aur `frequency-by-search` (sorted values par `equal_range`, jahan ties hi poori baat hain).

Interview follow-ups:

- **Agar amount negative ho sakta, maan lo refund?** Tab totals neeche ja sakte hain, list sorted nahi, aur binary search toot jaata hai. Iski jagah running maximum rakho: `best[i] = max(best[i - 1], pre[i])` kabhi neeche nahi jaata, aur jis pehle din total `T` tak pahunchta hai wo pehla `i` hai jisme `best[i] ≥ T`. To `best` par `lower_bound` abhi bhi kaam karta hai.
- **Agar sawaal din `l` se din `r` ka total ho?** Wo `pre[r] - pre[l - 1]` hai, har sawaal O(1), `pre[0] = 0` ke saath.
- **Agar targets ke beech naye din judte rahein?** End me total jodne se list sorted rehti hai, isliye `push_back` wala `vector` aur wahi `lower_bound` abhi bhi kaam karta hai.
- **Agar target pooche ki aakhri `k` dinon ka total kab pehli baar `T` tak pahunchta hai?** Wo sliding window hai, alag tool; running totals phir bhi madad karte hain, kyunki window ka jod `pre[d] - pre[d - k]` hai.

**Revision card:** amounts `≥ 0` ke saath "pehla din jab running total `T` tak pahunche" ke liye, totals ek baar `partial_sum` (C++, input `long long` me) ya `long[]` par `Arrays.parallelPrefix` (Java) se banao. Har target ka jawab `lower_bound` se do, jo barabar totals me se pehla deta hai; Java me ye loop khud likho, kyunki `Arrays.binarySearch` koi bhi barabar element de sakta hai. `end()` ka matlab `NEVER`.

**Din ek baar jodo, totals rakh lo, aur `lower_bound` ko wo pehla din dhoondhne do jo kam se kam target ho.**
