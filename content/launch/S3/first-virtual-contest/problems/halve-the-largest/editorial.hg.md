## Samasya

**`t` carts hain. Har cart me `n` keematein aur `k` coupons hain. Ek coupon abhi ki sabse oonchi keemat `x` ko `x / 2` bana deta hai, neeche round karke. Saare `k` coupons ek ke baad ek use karo, aur har cart ka total print karo.**

```
Input:
3
4 2
7 20 5 12
3 3
9 9 9
2 1
1000000000 1000000000

Output:
28
12
1500000000
```

Pehle cart me 20 sabse oonchi hai, to wo 10 ban jaati hai. Ab 12 sabse oonchi hai, to wo 6 ban jaati hai. Total 7 + 10 + 5 + 6 = 28 hai. Doosre cart me teeno 9 me se har ek ko 1 coupon milta hai aur wo 4 ban jaata hai. Teesre cart me do barabar keematon me se sirf 1 ko coupon milta hai.

## Samasya samjho

Ye Practice set B ka problem B5 hai. Asli round me tum ab contest me lagbhag ek ghante andar ho, aur yahi wo jagah hai jahan tez par laaparwah solution sabse mehenga padta hai. To chalo dheere padhte hain.

Kahani: Diwali sale, Priya, items ka ek cart aur HALF coupons ka dher. Kahani hata do to: humare paas numbers ki ek list hai. `k` baar, hum sabse bada number chunte hain aur use uske aadhe se badal dete hain, neeche round karke. Phir sum print karte hain.

Wo phrases jo problem tay karte hain:

- **"Wo item jo abhi sabse mehenga hai."** Wo item nahi jo shuru me sabse mehenga tha. Har coupon ke baad keematein badalti hain, aur agla coupon nayi keematein dekhta hai.
- **"Ek item ko kai coupons mil sakte hain."** To wahi item dobara chuna ja sakta hai. Ye wo ek line hai jise zyaadatar log chhod dete hain.
- **"Neeche round karke."** C++, Java aur C me integers par `x / 2` 0 ya usse bade numbers ke liye pehle se neeche round karta hai. Python me hum `x // 2` likhte hain. JavaScript me hum `Math.floor(x / 2)` likhte hain, kyunki wahan `/` fraction deta hai.
- **"Saare `k` coupons use karo."** Tab bhi jab har keemat pehle se 0 ho. 0 par coupon use 0 hi rakhta hai, to isse nuksaan nahi, par program ko is par crash nahi hona chahiye.
- **`n` ka sum aur `k` ka sum dono zyaada se zyaada 10^5.** Saare carts milkar chhote hain. Phir bhi ek cart me `n = 10^5` aur `k = 10^5` ho sakta hai.
- **`a_i ≤ 10^9`.** Aisi 10^5 keematon ka total 10^14 tak ja sakta hai. Ye 32-bit `int` me fit nahi hota, jiski sabse badi value 2147483647 hai.

Solution ka shape, method jaanne se pehle:

```
read t -> for each cart: read n, k and the prices -> k times: find the largest, halve it -> add up -> print
```

### Input ke baare me sawaal

- Kya `k` `n` se bada ho sakta hai? **Haan.** Kahin nahi likha ki har item ko zyaada se zyaada 1 coupon milta hai.
- Kya `k` itna bada ho sakta hai ki saari keematein 0 ho jaayein? **Haan.** 10^9 ki keemat 30 baar aadhi hone ke baad 0 ho jaati hai, kyunki 2^30 10^9 se zyaada hai. 3 items aur 100 coupons ke saath, sab kuch aakhir se kaafi pehle 0 ho jaata hai.
- Kya keematein barabar ho sakti hain? **Haan.** Tab coupon unme se kisi par bhi lag sakta hai. Hum dekhenge ki total ko isse farak kyun nahi padta.

### Output ke baare me sawaal

- Har cart ka ek number, apni line par.
- Number 10^14 jitna bada ho sakta hai, to use 64-bit value me rakhna aur print karna hoga.

Ab method dhoondhte hain.

## Hal tak pahuncho

> **Note:** Set B, problem B5. Suggested time: 25 minutes. Agar wo time khatam hone par bhi atke ho, to aage badho aur set ke baad lauto; hints sirf upsolve karte waqt padho.

Pehle chhote cases haath se chalate hain. Wo dikhate hain ki rule asal me kya karta hai.

**Example 1:** keematein `7 20 5 12`, `k = 2` → 28.

**Kyun ye example?** Ye seedha case hai. Pehla coupon 20 par jaata hai, jo 10 ban jaata hai. Ab keematein `7 10 5 12` hain, aur sabse oonchi 12 hai. Doosra coupon use 6 bana deta hai. Keematein `7 10 5 6` hain, aur total 28 hai. Yahan 2 coupons un 2 items par jaate hain jo shuru me sabse mehenge the.

**Example 2:** keematein `40 9`, `k = 2` → 19.

**Kyun ye example?** Ye trap dikhata hai. Pehla coupon 40 ko 20 bana deta hai. Ab keematein `20 9` hain. Sabse oonchi ab bhi wahi item hai: 20 9 se zyaada hai. To doosra coupon phir usi par jaata hai, aur wo 10 ban jaata hai. Keematein `10 9` hain, aur total 19 hai. Jo bhi doosra coupon 9 ko deta hai use `20 4` milta hai, total 24. Wo galat hai.

**Example 3:** keematein `1 1 1`, `k = 5` → 0.

**Kyun ye example?** Isme kaam se zyaada coupons hain. 3 coupons ke baad saari keematein 0 hain. Coupon 4 aur 5 0 keemat wale item par jaate hain aur use 0 hi rakhte hain. Jawab 0 hai. Program ko error ke saath jaldi nahi rukna chahiye, aur 0 se neeche nahi jaana chahiye.

**Example 4:** keematein `9 9 9`, `k = 3` → 12.

**Kyun ye example?** Ties. Pehla coupon teeno 9 me se kisi par bhi ja sakta hai. Maan lo wo pehle par jaata hai: `4 9 9`. Agla coupon phir ek 9 par jaana chahiye, kyunki 9 4 se zyaada hai. 3 coupons ke baad humare paas `4 4 4` hai, aur total 12 hai, chahe pehle humne koi bhi 9 chuna ho.

Humne kya notice kiya?

- **Coupons ka order matter karta hai.** Har coupon pichhle coupon ki chhodi hui keematein dekhta hai. Hum saare coupons shuru me tay nahi kar sakte.
- **Ties matter nahi karti.** Agar 2 items dono `x` ke hain, to kisi ko bhi aadha karne se keematon ki list same rehti hai: ek `x / 2` aur ek `x`, baaki sab ke saath. Positions alag hain, par total sirf values par depend karta hai. To jawab saaf tay hai.
- **Ek item top par reh sakta hai.** Aadha hone ke baad `x / 2` ab bhi baaki har keemat se bada ho sakta hai, jaise Example 2 me. Tab agla coupon bhi wahi leta hai.
- **Har keemat zyaada se zyaada 30 coupons me khatam ho jaati hai.** 10^9 30 steps me aadha hote hote 0 ho jaata hai. Ye achchha fact hai, par humare method ko iski zaroorat nahi.

To rule ek **simulation** hai: humein sach me "sabse bada dhoondho, aadha karo" `k` baar dohraana hai. Sawaal ye hai ki badalti hui list me sabse badi value baar baar jaldi kaise milegi.

### Brute force

Seedha tareeka: har coupon se pehle saari `n` keematon par chalo, sabse badi dhoondho, aur use aadha karo.

```
for each cart:
    repeat k times:
        i = position of the largest price
        a[i] = a[i] / 2  (rounded down)
    print sum of a
```

Ye sahi kyun hai? Ye wahi karta hai jo statement kehta hai. Har coupon us item par jaata hai jiski keemat us waqt sabse oonchi hai. Ties pehle aise item par jaati hain, jo theek hai, jaisa humne dekha.

Ye kitna tez hai? Har coupon scan ke liye `n` steps leta hai. To ek cart `n · k` steps leta hai. `n = 10^5` aur `k = 10^5` ke liye ye 10^10 steps hain. Computer ek second me lagbhag 10^8 se 10^9 simple steps karta hai, to isme kai seconds lagte hain. Humare tests me aisa cart hai, aur ye method **TLE** paata hai. Humari machine par C++ me isse lagbhag 5 se 6 seconds lagte hain. Hum ise chhote tests ke checker ki tarah rakhte hain.

### Lalchane wala galat mod

Contest me ye sochna bahut lalchata hai: "Coupons sabse mehenge items par jaate hain. To keematein bade se chhote sort karo aur pehle `k` ko aadha karo." Ye chhota hai, O(n log n) hai, aur 5 lines me aa jaata hai:

```
sort a from high to low
for i in 0 .. min(k, n) - 1:
    a[i] = a[i] / 2
print sum of a
```

Ise dono samples par try karo. Sample 1, cart 1: sorted `20 12 7 5`, 20 aur 12 aadhe karo: total 10 + 6 + 7 + 5 = 28. Sahi. Cart 2: `9 9 9`, sab aadhe: 12. Sahi. Cart 3: ye bhi sahi. Sample 2: sorted `50 40 31 26 8`, pehle 3 aadhe karo: 25 + 20 + 15 + 26 + 8 = 94. Phir sahi.

**Lekin ye galat jawab deta hai!** Ise Example 2 par chalao, `40 9` aur `k = 2`. Ye 40 aur 9 ko ek ek baar aadha karta hai aur 20 + 4 = 24 print karta hai. Sahi jawab 19 hai, kyunki aadha hua 40 ab bhi sabse ooncha tha. Ye method maan leta hai ki aadha hua item race se bahar ho jaata hai. Ye sirf tab sach hai jab `x / 2` agli keemat se chhota ho. Dono samples me ye sach nikalta hai, aur isiliye ye solution safe lagta hai.

> **Note:** Live contest me "samples pass ho gaye" ek kamzor signal hai. Greedy idea submit karne se pehle, 1 minute apne ek chhote case se use todne ki koshish karo. Yahan `40 9` aur `k = 2` wala case check karne me 10 seconds lagte hain aur ek galat submission aur uski penalty bacha leta hai.

### Optimal

Humein ek container chahiye jo 2 kaam jaldi kare:

1. Abhi ki sabse badi value bataaye.
2. Wo value bahar nikaale aur ek nayi value andar daale.

Ye bilkul ek **priority queue** hai, jo **binary heap** ki tarah bani hoti hai. Max-heap apni sabse badi value top par rakhta hai. Top padhna O(1) hai. Top hataana aur nayi value daalna dono O(log n) hain, kyunki heap top se neeche tak sirf 1 raasta theek karta hai.

Ek cart ka plan:

```
put all n prices into a max-heap
repeat k times:
    x = top of heap; remove it
    push x / 2 (rounded down)
total = sum of everything in the heap   (64-bit)
print total
```

**Ye sahi kyun hai?** Hum ek fact sach rakhte hain, ek **invariant**: har coupon se pehle heap me cart ki abhi ki keematein theek theek hain, ek multiset ki tarah. Shuru me ye sach hai, kyunki humne saari `n` keematein daali. Ab ek coupon lo. Heap ka top abhi ki sabse badi keemat `x` hai. Hum `x` ki 1 copy hataate hain aur `x / 2` jodte hain. Coupon keematon ki list ke saath bilkul yahi karta hai. To coupon ke baad heap me phir abhi ki keematein hain. `k` coupons ke baad usme aakhri keematein hain, aur unka sum jawab hai. Agar kai items top keemat share karte hain, to heap unme se ek deta hai. Humne dikhaya ki ties multiset nahi badalti, to ye choice safe hai.

Chalo ise Example 2 par chalate hain, `40 9`, `k = 2`:

- Heap me `{40, 9}`. Top 40 hai. Use hatao, 20 push karo. Heap me `{20, 9}`.
- Top 20 hai. Use hatao, 10 push karo. Heap me `{10, 9}`.
- Sum: 19. Sahi.

**Ye kitna tez hai?** `n` values se heap banana O(n) hai. Har coupon pop aur push ke liye O(log n) leta hai. To ek cart O(n + k log n) leta hai. Saare carts me `n` ka sum aur `k` ka sum dono zyaada se zyaada 10^5 hain, to kul kaam zyaada se zyaada lagbhag 10^5 · 17 ≈ 1.7 · 10^6 heap steps hai. Ye C++ me kuch milliseconds me aur Python me ek second se kaafi kam me chalta hai.

**C++: `priority_queue` pehle se max-heap hai.**

```cpp
priority_queue<long long> pq(a.begin(), a.end());   // top() is the largest
long long x = pq.top();
pq.pop();
pq.push(x / 2);
```

Vector se range constructor ke saath queue banana O(n) leta hai. Hum `long long` rakhte hain taaki aakhri sum wala loop bina extra cast ke 64-bit values use kare.

**Java: `PriorityQueue` default me min-heap hai.** Iska `peek()` aur `poll()` **sabse chhoti** value dete hain. Hum ise ek comparator se palat dete hain:

```java
PriorityQueue<Long> pq = new PriorityQueue<>(n, Collections.reverseOrder());
long x = pq.poll();   // the largest, thanks to reverseOrder
pq.add(x / 2);
```

Tum comparator ki tarah `(a, b) -> b - a` bhi dekhoge. 10^9 tak ki `Integer` values ke saath difference `int` me fit hota hai, to yahan ye chalta hai. Par 2 · 10^9 ke paas ki values ya negative numbers ke saath `b - a` overflow ho kar galat sign de sakta hai. `Collections.reverseOrder()` ya `(a, b) -> Long.compare(b, a)` hamesha safe hain, to inhe use karna achchhi aadat hai.

**Python: `heapq` ek list par min-heap hai.** Aam trick hai `x` ki jagah `-x` rakhna. Tab sabse chhota rakha hua number sabse badi keemat hai:

```python
heap = [-v for v in a]
heapq.heapify(heap)              # O(n)
x = -heap[0]                     # the largest price
heapq.heapreplace(heap, -(x // 2))
```

`heapreplace` top ko pop karta hai aur nayi value ek hi step me push karta hai, jo `heappop` plus `heappush` se thoda tez hai.

**C aur JavaScript** me built-in priority queue nahi hai. References ek chhota array heap likhte hain `sink` step ke saath: `heap[0]` ko aadha karo, phir use uske bade child ke saath neeche swap karte raho jab tak dono children chhote na hon. Ye lagbhag 15 lines hai, aur contests ke liye apne template me rakhne laayak hai.

### 64-bit total

Har keemat 32-bit `int` me fit hoti hai. Total nahi hota. 10^9 ke paas ki `n = 10^5` keematon ke saath sum lagbhag 10^14 hai. Sabse bada 32-bit `int` 2147483647 hai, lagbhag 2.1 · 10^9.

- C++ me `long long total = 0;` use karo. Agar tum `int` values ko `long long` me jodte ho, to har addition 64 bits me hota hai, jo theek hai.
- Java me `long total = 0;` use karo. Java ka `int` jo 2147483647 se aage jaata hai program ko nahi rokta. Wo chupchaap ghoom kar negative number ban jaata hai, aur tumhe bina kisi ishaare ke **WA** milta hai.
- Python integers kabhi overflow nahi hote.
- JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to 10^14 safe hai.

> **Note:** Code ki pehli line likhne se pehle limits dekho aur pucho: "Jawab kitna bada ho sakta hai?" Yahan ye 10^5 · 10^9 = 10^14 hai. Wo ek multiplication batata hai ki 64 bits use karo. Values `int` me fit hoti hain, par unka sum nahi.

### Carts ke beech reset

Har cart ka apna heap hai. Carts wale loop ke andar naya heap banao. Agar tum loop ke bahar 1 heap rakhte ho aur use clear karna bhool jaate ho, to purane cart ki keematein ab bhi andar hain, aur har agla cart galat hai. Humare tests me ek input me kai carts hain, to ye bug chhup nahi sakta.

## Code likho

Code se pehle jaldi checks:

- Kya heap **max**-heap hai (C++ default, Java `reverseOrder`, Python minus signs ke saath)?
- Kya har coupon top pop karke aadhi value waapas push karta hai?
- Kya aadha karna neeche round hota hai (integers par `x / 2`, Python me `x // 2`, JavaScript me `Math.floor`)?
- Kya total 64-bit value hai?
- Kya har cart ke liye naya heap banta hai?
- Kya output ek string me banta hai aur ek baar print hota hai?

[[code-tabs]]

C++ aur Java versions line by line milte hain: cart padho, heap banao, `k` coupons chalao, jodo, total append karo. C++ input ek chhote `fread` parser se padhta hai. Java `DataInputStream` se bytes padhta hai, kyunki 10^5 numbers ke liye `Scanner` dheema hai. Python minus signs ke saath `heapq` use karta hai. C aur JavaScript sink step ke saath apna array heap likhte hain.

> **Note:** Hum heap ko saare coupons ke baad hi jodte hain. Humein ye jaanne ki zaroorat nahi ki kaunsa item kahan khatam hua. Jab problem sirf total ya count poochhe, to aksar tum positions bhool kar sirf values ke saath kaam kar sakte ho.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalte hue dekhte hain. Heap ke pehle cell par nazar rakho: wo minus sign ke saath sabse oonchi keemat hai.

[[visual:half-coupon-dry-run]]

Cart 1 me pehla coupon 20 leta hai aur 10 chhodta hai. Ab top 12 hai, aur doosra coupon use 6 bana deta hai. Total 28 hai. Cart 2 me har 9 baari baari 1 coupon leta hai, kyunki naya 9 hamesha 4 se upar hai. Total 12 hai. Cart 3 me 1000000000 ki do keematon me se 1 500000000 ban jaati hai, aur total 1500000000 hai. Hum 28, 12 aur 1500000000 print karte hain.

**Time complexity:** har cart O(n + k log n): heap banane ke liye O(n) aur har coupon ke liye O(log n). Saare carts milakar ye zyaada se zyaada lagbhag 1.7 · 10^6 heap steps hai. Brute force ko 10^10 tak chahiye.

**Space complexity:** heap ke liye O(n).

Dilchasp baatein:

- **"Sabse bada, baar baar, jab cheezein badal rahi hon" ke liye heap tool hai.** Ek baar sort karna kaafi nahi jab values dekhne ke baad badal jaati hain.
- **Yahan ties nuksaan nahi karti** kyunki jawab sirf keematon ke multiset par depend karta hai.
- **Bada `k` sasta hai.** Agar `k` bahut bada bhi hota, to har item par zyaada se zyaada 30 coupons hi kuch karte hain. Neeche ek follow-up isse use karta hai.

Humne kaise test kiya:

- Brute force ne, jo har baar sabse bada scan karta hai, har chhota test check kiya.
- Jin tests me 1 item kai coupons tak top par rehta hai, wo "ek baar sort, ek baar aadha" idea pakadte hain.
- `n = 10^5` aur `k = 10^5` wala cart scan method se 10^10 steps karwata hai aur use TLE milta hai.
- 10^9 ke paas ki 10^5 keematon wale carts total ko lagbhag 10^14 tak le jaate hain aur `int` total pakadte hain.
- Kai carts wale inputs carts ke beech reset check karte hain. Ek input me 10^4 carts hain.
- Jin carts me har keemat 0 tak pahunchti hai, wo check karte hain ki extra coupons sambhal liye jaate hain.

Aam galtiyan:

- Ek sort ke baad `k` sabse mehenge items ko ek ek baar aadha karna.
- Har coupon se pehle poori list me maximum scan karna.
- Galti se min-heap use karna, Java me (`PriorityQueue` bina comparator) ya Python me (`heapq` bina minus signs).
- Galat taraf round karna, jaise `(x + 1) / 2`.
- Total ko 32-bit `int` me jodna.
- Saare carts ke liye ek heap rakhna aur use clear na karna.

Follow-ups:

- **Agar `k` 10^18 tak ho sakta ho to?** Har coupon ab bhi top par jaata hai. Jab top 0 ho, to har keemat 0 hai aur tum ruk sakte ho. Har item zyaada se zyaada 30 coupons me 0 ban jaata hai, to zyaada se zyaada `30 · n` coupons kuch kaam karte hain. Tab tak loop chalao jab tak coupons bache hon aur top 0 se zyaada ho.
- **Agar coupon `x` ko `x / 2` upar round karke de to?** Tab 1 kabhi 0 tak nahi pahunchta, aur top 1 par atak sakta hai. Heap method same hai. Sirf aadha karne wali line badalti hai.
- **Kya ye rule sabse chhota mumkin total deta hai?** Haan. Keemat `x` par coupon `x - x / 2` rupaye bachata hai, jo `x` ke saath badhta hai. Sabse badi keemat lena abhi sabse zyaada bachata hai, aur baad ki kisi bachat ko chhota nahi karta. Iske liye lamba exchange argument chahiye, par tum chhote cases par brute force se ise check kar sakte ho.

Is problem me live contest me penalty dilaane wali sabse sambhav galti `int` total hai: samples aur zyaadatar chhote tests pass hote hain, aur phir submission pehle bade test par wrong answer ke saath fail hota hai.

**Jab bhi tumhe badalti hui values me sabse badi value baar baar chahiye, max-heap uthao, aur nateeja 64 bits me jodo.**
