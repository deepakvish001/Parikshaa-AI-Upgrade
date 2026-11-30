## Samasya

**`m` shops ki price lists ek ke baad ek aati hain. Har list ke baad print karo ki ab tak kitni alag prices dikhi hain, sabse chhoti kaunsi aur sabse badi kaunsi. Aakhir me har alag price badhte order me print karo.**

```
Input:
3
4 250 120 250 300
2 120 90
3 400 300 90

Output:
3 120 300
4 90 300
5 90 400
90 120 250 300 400
```

1st shop 250, 120, 250 aur 300 bhejti hai. Price 250 2 baar aati hai par ek hi baar gini jaati hai, to 3 alag prices hain, 120 se 300 tak. 2nd shop sirf 1 nayi price jodti hai, 90, jo nayi sabse chhoti hai. 3rd shop sirf 400 jodti hai, nayi sabse badi. Aakhri line 5 alag prices ko chhoti se badi tak likhti hai.

## Samasya samjho

Ye revision problem hai. Statement nahi batata ki kaunsa container lena hai. Use chunna aadha kaam hai, to chalo dheere padhte hain aur theek se likhte hain ki program ko kya kya karna hai.

Statement ko tod kar dekho:

- **Jo price dobara aaye wo ek hi baar ginti hai.** 1 list ke andar bhi aur lists ke beech bhi. 1st list me 250 aur baad me phir 250 abhi bhi 1 hi price hai.
- **Lines ab tak ke sab kuch ke baare me hain, sirf aakhri list ke baare me nahi.** 2nd shop ke baad hum shops 1 aur 2 ki prices saath me ginte hain.
- **Prices sirf aati hain.** Koi price kabhi hatti nahi. To ginti sirf badh sakti hai, sabse chhoti sirf neeche ja sakti hai, aur sabse badi sirf upar.
- **Har list me kam se kam 1 price hai.** To 1st list ke baad sabse chhoti aur sabse badi hamesha maujood hain.
- **Aakhri line chhoti se badi sorted hai**, har alag price ek baar.

Hal pata nahi, par dhaancha pata hai:

```
for each list: add its prices to "what we have seen" -> print count, smallest, largest
at the end: print what we have seen, in increasing order
```

> **Note:** Container chunne se pehle likho ki program ko kaunse operations chahiye, aur kitni baar. Yahan ye hain: "price jodo, repeat ko ignore karo" (6 · 10^4 baar tak), "kitni, sabse chhoti, sabse badi" (har list par ek baar, 10^4 baar tak), aur "sab kuch order me" (ek baar). Sabse achha container wo hai jo baar baar hone wale operations ko sasta bana de.

### Input ke sawaal

- Kitni lists? **1 se 10^4 tak.**
- Kul kitni prices? **Zyada se zyada 6 · 10^4**, aur har list me kam se kam 1.
- Price kitni badi? **1 se 10^6 paise tak.** Hum prices sirf compare karte hain, kabhi jodte nahi, to har language me plain `int` safe hai.

### Output ke sawaal

- Kitni lines? **Theek `m + 1`**: har list ki 1, phir aakhri list.
- List wali line par kya hai? 3 numbers: ginti, sabse chhoti aur sabse badi.
- Aakhri line par kya hai? Har alag price ek baar, chhoti se badi, spaces ke saath.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** upar wala sample → `3 120 300`, `4 90 300`, `5 90 400`, phir `90 120 250 300 400`.

**Kyun ye example?** Isme 1 list ke andar repeat hai (250 do baar) aur lists ke beech repeats hain (120, 300 aur 90 phir aate hain). Sabse chhoti line 2 par badalti hai aur sabse badi line 3 par. Aur prices ka input order, 250, 120, 300, 90, 400, sorted se bahut door hai, to jo program prices ko usi order me print kare jisme usne rakhi, wo aakhri line par fail hota hai.

**Example 2:** shops `500 500 500` bhejti hain, phir `500` → `1 500 500`, `1 500 500`, phir `500`.

**Kyun ye example?** Har price same hai. Ginti 1 hi rehni chahiye, aur sabse chhoti aur sabse badi ek hi number hain. Jo program alag prices ki jagah aane wali prices gine, wo 3 aur phir 4 print karta hai.

**Example 3:** 1 shop `9 90 900 9000 90000` bhejti hai aur 2nd `10 100 1000` → `5 9 90000`, `8 9 90000`, phir `9 10 90 100 900 1000 9000 90000`.

**Kyun ye example?** Ye check karta hai ki "badhta order" ka matlab value ka order hai. Agar in numbers ko text ki tarah sort karo, to milta hai `10 100 1000 9 90 900 9000 90000`, kyunki text "10" text "9" se pehle aata hai. JavaScript ka default `sort()` theek yahi karta hai.

Hamare haathon ne kya kiya? Humne ab tak dikhi alag prices ki ek chhoti list rakhi. Har nayi price par poocha "kya ye pehle dekhi hai?" Agar nahi, to use likh liya aur dekha ki kya ye nayi sabse chhoti ya nayi sabse badi hai. List ke end par 3 numbers padh liye. Bilkul end me list ko chhoti se badi likh diya.

Observations:

- Sabse zyada poocha jaane wala sawaal hai "kya ye price dekhi hai?" Ye har price par ek baar poocha jaata hai, 6 · 10^4 baar tak.
- Sabse chhoti aur sabse badi har list par ek baar chahiye, 10^4 baar tak.
- Sorted order sirf ek baar chahiye, end me.
- Kyunki kuch kabhi hatta nahi, sabse chhoti aur sabse badi 2 plain variables me rakhi ja sakti hain. Unhe kabhi purani value par "wapas" nahi jaana padta.

### Kaunsa auzaar aur kyun

Revision problem ka dil yahi hai, to chalo candidates ko upar likhe operations se compare karte hain.

| Container | "seen this price?" | count, smallest, largest | everything in order |
|---|---|---|---|
| plain list or `vector` | O(D) walk | O(D) walk | sort once |
| hash set + 2 variables | O(1) on average | O(1) | sort once, O(D log D) |
| ordered set | O(log D) | O(1) or O(log D) | walk it, O(D) |

Yahan `D` ab tak ki alag prices ki ginti hai, zyada se zyada 6 · 10^4.

- **Plain list** baar baar wale sawaal ko dheema bana deti hai. 6 · 10^4 alag prices ke saath ye lagbhag 1.8 · 10^9 comparisons tak hai. Bahut dheema.
- **Hash set** (`unordered_set`, `HashSet`, Python `set`, JavaScript `Set`) "dekhi hai?" ka jawab average O(1) me deta hai. Use apni sabse chhoti ya sabse badi value nahi pata, par hum wo 2 variables me rakh sakte hain, kyunki prices sirf aati hain. Ye koi order bhi nahi rakhta, to end me ek baar sort karna padega.
- **Ordered set** (C++ `set`, Java `TreeSet`) har sawaal ka jawab khud deta hai. Insert repeats ko ignore karta hai, size ginti hai, 1st element sabse chhota hai, aakhri sabse bada, aur us par chalne se sorted order milta hai. Har step O(log D) hai.

Hash set aur ordered set dono yahan kaafi tez hain. Ordered set saadgi me jeetta hai: bhoolne ke liye koi extra variable nahi aur end me koi sort nahi. Hash set sirf tab jeetta hai jab hume aakhri thodi si speed ki parwah ho.

Ek 4th auzaar bhi hai, sirf is problem ke liye: prices zyada se zyada 10^6 hain. 10^6 + 1 flags ka array, jahan `seen[p]` batata hai ki `p` aaya hai ya nahi, chhote numbers ke liye perfect set hai. Hamara C reference yahi use karta hai, kyunki C me set type nahi hai. Flags par 1 se 10^6 tak chalne se sorted order bhi muft me milta hai.

> **Note:** "Kaunsa container?" ka ek jaldi wala test hai. Operations zor se bolo. Agar "sabse chhota", "sabse bada", "agla bada" ya "order me" sunai de, to ordered set socho. Agar sirf "dekha hai?" ya "kitni baar?" sunai de, to hash set socho. Agar values chhote integers hain, to plain array socho.

### Brute force

Pehle kuch aisa jo pakka sahi ho. Alag prices ek plain list me rakho. Har price ke liye list par chalo aur dekho ki wo hai ya nahi, aur nahi hai to append karo. Har shop ke baad list par phir chal kar ginti, sabse chhoti aur sabse badi nikaalo. End me list sort karo.

```
kept = empty list
for each shop:
    for each price p: if p is not in kept: append p
    print len(kept), min(kept), max(kept)
print sorted(kept)
```

Ye saaf saaf sahi hai, aur hamara `brute` chhote tests isi se check karta hai. Par "hai kya?" wali walk `D` steps tak leti hai, aur hum ye har price par karte hain. 6 · 10^4 alag prices ke saath ye lagbhag 1.8 · 10^9 steps hain. Bade tests ke liye bahut dheema.

C++ me ek alag dheemi idea me girna aasan hai. Prices ek `vector` me rakho, aur har shop ke baad use `sort` aur `unique` karo, taaki ginti size ho, sabse chhoti front ho, aur sabse badi back. Dikhne me saaf lagta hai. Par ye 10^4 tak shops me se har ek ke baad 6 · 10^4 tak numbers sort karta hai, kul lagbhag 10^10 steps. Sorting "end me" wala auzaar hai, "har step ke baad" wala nahi.

### Optimal

Ordered set use karo. Plan ye hai:

```
prices = empty ordered set
for each shop:
    for each price p: insert p into prices    (a repeat changes nothing)
    print size(prices), first(prices), last(prices)
print every element of prices, from first to last
```

Ye sahi kyun hai? Ordered set har value zyada se zyada ek baar rakhta hai, to inserts ke baad isme theek ab tak ki saari shops ki alag prices hain. Iska size unki ginti hai. Ye apne elements sorted rakhta hai, to iska 1st element sabse chhota hai aur aakhri element sabse bada. 1st se aakhri element tak chalne par har alag price ek baar, badhte order me milti hai. Wahi aakhri line hai.

Har insert O(log D) leta hai, to saari prices O(N log D) leti hain, jahan `N` prices ki kul ginti hai. Sabse chhoti aur sabse badi padhna C++ me O(1) aur Java me O(log D) hai. Aakhri walk O(D) hai.

Ab lalchaane wala galat mod. Bahut log pehle hash set uthate hain, kyunki "alag prices" sunne me hash set wala problem lagta hai. Wo sabse chhoti aur sabse badi ke liye 2 variables rakhte hain, aur wo hissa sahi hai. Phir end me set ko for-each loop se print kar dete hain. **Lekin ye galat jawab deta hai!** Example 1 par hamare C++ program ne `unordered_set<int>` ke saath `400 90 300 120 250` print kiya (hamari machine par GCC). Har shop wali line sahi thi; sirf aakhri line galat thi. Hash set values ko hash se chune gaye buckets me rakhta hai, aur uska for-each buckets ko unke apne order me ghoomta hai. Wo order na sorted hai na input order, aur compilers aur runs ke beech badal sakta hai. Agar hash set use karo, to print karne se pehle use ek array me copy karke sort karna hi padega.

Java ka `HashSet<Integer>` aur bhi chaalaak hai. Chhote numbers ke liye iska order aksar sorted *dikhta* hai, kyunki `Integer` ka hash khud number hi hai. Chhoti prices wala test pass hota hai, aur badi prices wala fail. Hash set ke order par kabhi bharosa mat karo.

Ab har language ko dekhte hain, kyunki ye chapter library ko achhe se jaanne ke baare me hai.

**C++: `set<int>`.** `insert(p)` `p` ko jodta hai agar wo nahi hai; ye ek pair lautata hai jiska `.second` repeat par `false` hota hai. `size()` ginti hai, `*begin()` sabse chhota hai, aur `*rbegin()` sabse bada. Dono O(1) hain. Range-for ise badhte order me ghoomta hai. Khaali set par `*begin()` kabhi mat bulao: ye undefined behaviour hai. Yahan har shop me kam se kam 1 price hai, to padhte waqt set kabhi khaali nahi hota.

Ek aur jaal hai, aur wo mashhoor hai. `set` me dhoondhne ke liye **member** function `prices.lower_bound(p)` use karo, jo O(log D) hai. **Free** function `std::lower_bound(prices.begin(), prices.end(), p)` bhi compile hota hai, aur same jawab deta hai. Par wo arrays ke liye likha gaya tha. `set` ka iterator ek baar me sirf 1 step chal sakta hai, to free function set ko node by node chalta hai: har call par O(D). 6 · 10^4 prices ke loop me ye lagbhag 1.8 · 10^9 steps hain, aur program bahut zyada dheema hai. `std::find` ke saath bhi yahi sach hai; uski jagah `prices.count(p)` ya `prices.find(p)` use karo.

**Java: `TreeSet<Integer>`.** `add(p)` repeat par `false` lautata hai. `size()` ginti hai. `first()` aur `last()` sabse chhota aur sabse bada dete hain, O(log D) me. Khaali set par ye `NoSuchElementException` phenkte hain, jabki `pollFirst()` aur `pollLast()` `null` lautate hain. For-each `TreeSet` ko badhte order me ghoomta hai. Java reference numbers ek chhote haath se likhe reader se `DataInputStream` par padhta hai aur output 1 `StringBuilder` me jodta hai.

Agar tumhe `HashSet<Integer>` pasand hai, to sabse chhote aur sabse bade ke liye 2 `int` variables rakho, aur end me set ko ek `int[]` me copy karke `Arrays.sort` bulao. Ye bhi sahi hai.

**Python: `set` ya `dict`.** Python ki standard library me ordered set nahi hai. Hamara reference `dict` ko hash set ki tarah use karta hai, har price ko us list se jodta hai jahan wo pehli baar aayi. `len(first)` ginti hai, 2 variables sabse chhoti aur sabse badi rakhte hain, aur `sorted(first)` aakhri line deta hai, ek baar.

**JavaScript: `Set`.** Ye values ko us order me rakhta hai jisme wo jodi gayi, jo sorted order nahi hai. Sabse chhoti aur sabse badi 2 variables me rakho. End me set ko array me spread karo aur `(a, b) => a - b` se sort karo. Plain `sort()` numbers ko text ki tarah compare karta hai, jo theek Example 3 wali galti hai.

**C: flags ka array.** Price `p` aate hi `seen[p]` 1 ho jaata hai. Ek counter aur 2 variables baaki kaam karte hain, aur 1 se 10^6 tak ka loop aakhri list order me print karta hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya repeat price ginti ko waisa hi chhodti hai?
- Kya line ke 3 numbers ab tak ki saari shops ke baare me hain, sirf aakhri ke nahi?
- Kya sabse chhoti set ke front se aur sabse badi back se padhi jaati hai?
- Kya aakhri line value ke badhte order me hai, text ke order me nahi aur hash order me nahi?
- Kya set par har search uske member functions se hoti hai, `std::lower_bound` ya `std::find` se nahi?
- Kya saara output 1 buffer me jud kar ek baar print hota hai?

[[code-tabs]]

C++ aur Java code plan ko line by line follow karte hain. Har shop ke liye wo har price insert karte hain, aur phir set ka size, 1st element aur aakhri element print karte hain. End me wo set par ek baar chal kar aakhri line print karte hain. C++ me ye `set<int>` hai `*begin()` aur `*rbegin()` ke saath, aur output 1 `string` me banta hai. Java me ye `TreeSet<Integer>` hai `first()` aur `last()` ke saath, aur ek `StringBuilder`. Python version `dict` ko hash set ki tarah use karta hai, sabse chhoti aur sabse badi 2 variables me rakhta hai, aur end me ek baar sort karta hai.

## Jaancho aur seekho

Chalo Python code ko ek chhote input par chalaate hain: 3 shops, prices `40 15 40`, phir `60 15`, phir `5 60`. Nayi prices, 2 variables aur har print hui line dekho.

[[visual:mandi-dry-run]]

1st shop 40 aur 15 laati hai. 2nd 40 repeat hai aur kuch nahi badalta. To line 1 `2 15 40` hai. 2nd shop 60 laati hai, nayi sabse badi; 15 repeat hai. Line 2 `3 15 60` hai. 3rd shop 5 laati hai, nayi sabse chhoti; 60 repeat hai. Line 3 `4 5 60` hai. Aakhri line `5 15 40 60` hai.

**Time complexity:** ordered set ke saath O(N log D), jahan `N` prices ki ginti hai (zyada se zyada 6 · 10^4) aur `D` alag prices ki. Har insert O(log D) hai, har line C++ me O(1) hai (Java me O(log D)), aur aakhri walk O(D) hai. Hash set ke saath ye average O(N) hai plus 1 sort, O(D log D). C ke flag array ke saath ye O(N + 10^6) hai.

**Space complexity:** set ke liye O(D), plus output.

Dilchasp baatein:

- **Kyunki prices sirf aati hain, sabse chhoti aur sabse badi aasan hain.** 2 variables kaafi hain. Agar prices hat bhi sakti, to 2 variables toot jaate, aur sirf ordered set (ya multiset, agar copies maayne rakhein) hi kaam karta.
- **Hash set ka koi kaam ka order nahi hota.** Uska for-each order buckets par tika hai, values ya input order par nahi.
- **End me ek baar sort karna sasta hai; har step ke baad sort karna nahi.** Wahi `sort` call ek baar O(D log D) hai, par loop ke andar baithe to O(m · D log D).
- **Free algorithms ko sahi iterators chahiye.** `std::lower_bound` array par O(log n) hai aur `set` par O(n).

Humne kaise test kiya:

- Brute force ne, apni plain list ke saath, har chhota test check kiya.
- Kuch se zyada badi prices wala har test aakhri line par hash-order wali galti pakadta hai.
- 10^4 shops aur 6 · 10^4 alag prices wale tests har-shop-ke-baad-sort wale program aur `std::lower_bound` wale program ko unki limit se bahut aage le jaate hain.
- Badhti aur ghatti prices check karti hain ki sabse chhoti aur sabse badi sahi pal par badlein.
- 9, 10, 90 aur 100 jaisi prices wala test text ki tarah sort karna pakadta hai.

Aam galtiyan:

- Alag prices ki jagah har aane wali price ginna.
- Hash set ko for-each se print karke use sorted maan lena.
- JavaScript me numbers ko text ki tarah sort karna.
- `set` par uske member functions ki jagah `std::lower_bound` ya `std::find` bulana.
- Har shop ke baad poora collection sort karna.
- Khaali set par `*begin()` ya `first()` bulana.

Is chapter ke related problems: `plate-stack-max` (phir har step ke baad ab tak ka sabse bada, par wahan cheezein nikalti bhi hain, to 1 variable kaafi nahi) aur `top-k-frequent` (hash map se words ginna aur unka ek sorted view rakhna).

Interview follow-ups:

- **Agar shop price wapas bhi le sake to?** Tab 2 variables kaafi nahi: agar sabse chhoti wapas li gayi, to hume agli sabse chhoti chahiye. Copies ko C++ `map<int, int>` ya Java `TreeMap<Integer, Integer>` me gino (price → board par kitni baar hai), count 0 hote hi key delete karo, aur 1st aur aakhri key padho.
- **Agar har shop ke baad median bhi chahiye to?** Ordered set apne beech me jump nahi kar sakta. 2 heaps rakho, neeche wale aadhe ke liye max-heap aur upar wale aadhe ke liye min-heap, aur unke size balance karo.
- **Agar prices 10^18 tak ho sakti to?** Flag array fit nahi hota, par set phir bhi kaam karta hai. C++ me `long long`, Java me `long`, aur JavaScript me `BigInt` use karo, kyunki 10^18 2^53 se aage hai.

**Revision card:** pehle operations likho: "jodo, repeats ignore karo", "ginti, sabse chhoti, sabse badi" aur "sab order me". Ordered set ye sab karta hai: C++ `set<int>` `size()`, `*begin()` aur `*rbegin()` ke saath, Java `TreeSet` `size()`, `first()` aur `last()` ke saath, phir us par chalo. Hash set plus 2 variables bhi kaam karta hai, par sirf tab jab end me ek baar sort karo; use uske apne order me kabhi print mat karo. `set` par `s.lower_bound(x)` use karo, kabhi `std::lower_bound` nahi.

**Pehle operations ka naam lo; sahi container wo hai jo un sabko sasta bana de.**
