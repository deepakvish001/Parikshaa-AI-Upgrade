## Samasya

**`n` windows `[l, r]` ko sort karo: pehle khatam hone wali pehle; end same ho to baad me shuru hone wali pehle; window same ho to chhota number pehle. Window numbers print karo.**

```
Input:
5
0 50
-20 30
10 50
40 50
-100 -60

Output:
5 2 4 3 1
```

Window 5 -60 par khatam hoti hai, baaki har window se pehle, to uska review sabse pehle hota hai. Window 2 30 par khatam hoti hai. Baaki 3 windows sab 50 par khatam hoti hain, to unke starts faisla karte hain. Baad wala start pehle jaata hai: 40 window 4 hai, phir 10 window 3 hai, phir 0 window 1 hai.

## Samasya samjho

Turant code par mat koodo. Sorting ek library call hai. Asli kaam wo **rule** hai jo batata hai ki 2 windows me kaun pehle jaati hai. Ye chapter isi rule ko khud likhna sikhata hai, ek comparator ke roop me.

Statement ko tod kar dekho:

- **Ek window 3 values hai jo saath rehti hain.** Uska start `l`, uska end `r` aur uska number. Hum numbers print karte hain, to ye nahi khona chahiye ki kaunsa number kis window ka hai.
- **Rule ke 3 level hain.** Pehle end. Sirf ends barabar hon tab start. Sirf dono barabar hon tab number.
- **Levels alag alag disha me chalte hain.** End me **chhoti** value pehle jaati hai. Start me **badi** value pehle jaati hai. Number me **chhoti** value pehle jaati hai.
- **Time negative ho sakte hain aur bahut door door.** Ek window −2 · 10^9 par khatam ho sakti hai aur doosri 2 · 10^9 par.

Aakhri point maasoom lagta hai. Yahi is samasya ka jaal hai, aur hum is par wapas aayenge.

Hal pata nahi, par dhaancha pata hai:

```
read n windows -> keep the numbers 1..n -> sort the numbers with our rule -> print them
```

> **Note:** Kisi bhi multi-key sort me code likhne se pehle har key uski disha ke saath bolo: "end ascending, start descending, number ascending". Zyada tar comparator bugs me 1 key galat taraf jaati hai.

### Input ke sawaal

- Kitni windows? **1 se 4 · 10^4 tak.**
- Time kitne bade? **−2 · 10^9 se 2 · 10^9 tak.** Har value 32-bit `int` me aati hai, kyunki sabse bada `int` 2147483647 hai. Par 2 times ka **difference** 4 · 10^9 ho sakta hai, aur wo nahi aata.
- Kya hamesha `l ≤ r`? **Haan.** Window ki length 0 ho sakti hai, jab `l = r`.
- Kya 2 windows bilkul same ho sakti hain? **Haan.** Tab window number faisla karta hai.

### Output ke sawaal

- Kya print karna hai? **`n` window numbers 1 line me**, review ke order me.
- Kya order unique hai? **Haan.** 2 alag windows ke numbers hamesha alag hote hain, to rule kabhi "barabar" nahi kehta.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote windows ke sets haath se order karte hain.

**Example 1:** `[0, 50]`, `[-20, 30]`, `[10, 50]`, `[40, 50]`, `[-100, -60]` → `5 2 4 3 1`.

**Kyun ye example?** Isme pehle 2 levels kaam aate hain. Ends -60, 30 aur 50 windows ko groups me baant dete hain. 50 par khatam hone wale group me start faisla karta hai, aur sabse bada start pehle jaata hai. Agar us group ko start ke hisaab se chhote se bade sort karo, to `4 3 1` ki jagah `1 3 4` milta hai.

**Example 2:** `[-9, -7]`, `[-7, -7]`, `[5, 6]`, `[-7, -7]` → `2 4 1 3`.

**Kyun ye example?** Isme negative times hain aur 2 windows bilkul same hain, window 2 aur window 4. Sirf teesra level unhe alag karta hai. Aur -7 -9 se bada hai, to `[-7, -7]` `[-9, -7]` se baad me shuru hoti hai aur pehle jaati hai. Negative numbers me "baad me" aur "chhota" ko mila dena aasaan hai.

**Example 3:** `[-2000000000, 2000000000]`, `[-2000000000, -1000000000]`, `[1500000000, 2000000000]` → `2 3 1`.

**Kyun ye example?** Values bahut badi hain. Window 2 −10^9 par khatam hoti hai aur window 1 2 · 10^9 par, to unke ends me 3 · 10^9 ka fark hai. Aankh se order aasaan hai. Par jo comparator 2 ends ko ghatata hai wo galat karta hai, jaisa hum dekhenge.

Har baar haath se humne kya kiya? Humne 2 windows li aur poocha: **kaun pehle jaati hai?** Ends compare karo: alag hain to chhota end pehle, kaam khatam. Warna starts compare karo: bada start pehle. Warna numbers compare karo.

Observations:

- Sort ko kinhi bhi 2 items ke liye bas isi ek sawaal ka jawab chahiye.
- Sawaal values ko fixed order me dekhta hai aur pehli alag value par ruk jaata hai.
- 3 me se 1 level "bada pehle" chalta hai. Use jaan boojh kar sambhalna hoga.

### Brute force

Seedha tareeka wahi hai jaise kaagaz par list bharoge. Bachi hui saari windows dekho, jo pehle aani chahiye use dhoondho, uska number likho, use kaat do, aur dohraao.

```
while windows are left:
    best = the first window left
    for each window w left:
        if w comes before best:     # end, then start, then number
            best = w
    print best's number and remove it
```

Ye **selection sort** hai. Ye saaf taur par sahi hai: har baar wahi window print karta hai jo agli honi chahiye.

Isme lagbhag n · (n − 1) / 2 comparisons lagte hain. n = 4 · 10^4 par ye lagbhag 8 · 10^8 comparisons hain. Python me ye minutes leta hai. Phir bhi ye kaam ka hai: chhote tests par is par bharosa karke tez hal jaanchte hain.

### Optimal

Library sort lagbhag n · log2(n) comparisons karta hai. n = 4 · 10^4 par log2(n) lagbhag 15 hai, to 8 · 10^8 ki jagah lagbhag 6 · 10^5 comparisons. Hume bas apna sawaal ek **comparator** ke roop me dena hai.

**Comparator kya hai.** C++ me `sort` ek function `comp(a, b)` leta hai jo `true` lautata hai jab `a` ko `b` se **strictly pehle** aana ho. Java me `Arrays.sort` ek `Comparator` leta hai jiska `compare(a, b)` negative number lautata hai jab `a` pehle jaaye, positive jab `b` pehle jaaye, aur 0 jab dono barabar hon. Dono languages me ye function wahin likh sakte hain jahan `sort` call karte ho, ek **lambda** ke roop me.

**Hum kya sort karte hain.** Hum windows ko khud sort nahi karte. Hum **numbers** 0 se n − 1 sort karte hain, aur comparator har number ke liye `l` aur `r` dekh leta hai. Ye common pattern hai: data 2 arrays me rehta hai, aur sort ke dauraan sirf chhote integers move hote hain.

**C++: `[&]` wala lambda.**

```cpp
sort(order.begin(), order.end(), [&](int a, int b) {
    if (r[a] != r[b]) return r[a] < r[b];   // the earlier end first
    if (l[a] != l[b]) return l[a] > l[b];   // same end: the later start first
    return a < b;                           // same window: the smaller number first
});
```

`[&]` hissa **capture** hai. Ye lambda ko bahar wale function ke arrays `l` aur `r` reference se padhne deta hai, to kuch copy nahi hota. Har line 1 level sambhalti hai. Jo pehli line fark dhoondhti hai wahi return karti hai. Doosri line dekho: `l[a] > l[b]`, `>` ke saath, `<` nahi. Wo ek sign start ko ulat deta hai, to bada start pehle jaata hai.

Ye comparator sahi kyun hai? Ye `true` theek tab lautata hai jab 3 rules ke hisaab se `a` `b` se pehle aata hai, aur kabhi `comp(a, b)` aur `comp(b, a)` dono ke liye `true` nahi lautata. `a == b` ke liye saari 3 lines barabar values dekhti hain, aur `a < b` false hai. To rule **strict** hai, jo `sort` ko chahiye. Ye values ko sirf **compare** karta hai. Kabhi jodta ya ghatata nahi, to kuch overflow nahi ho sakta.

**Java: `Long.compare` lautane wala lambda.**

```java
Arrays.sort(order, (a, b) -> {
    if (r[a] != r[b]) return Long.compare(r[a], r[b]);
    if (l[a] != l[b]) return Long.compare(l[b], l[a]);   // sides swapped: big first
    return Integer.compare(a, b);
});
```

`order` ek `Integer[]` hai, `int[]` nahi. Comparator ke saath `Arrays.sort` sirf objects ke arrays par chalta hai, to numbers boxed hone chahiye. `Long.compare(x, y)` `x` aur `y` ko compare karke −1, 0 ya 1 lautata hai. Ye kabhi ghatata nahi. Doosri line me 2 sides badli hui hain, pehle `l[b]`, aur wahi start ko ulat deta hai, bilkul C++ ke `>` ki tarah.

Ye comparator sahi kyun hai? Ye negative number theek tab lautata hai jab `a` pehle aaye, positive theek tab jab `b` pehle aaye, aur 0 sirf jab `a == b`. Aur `compare(a, b)` ka sign hamesha `compare(b, a)` ka ulta hota hai, kyunki `Long.compare` me khud ye property hai.

Java yahi rule ek chain ke roop me bhi bana sakta hai:

```java
Comparator<Integer> c = Comparator.<Integer>comparingLong(i -> r[i])
        .thenComparing(Comparator.<Integer>comparingLong(i -> l[i]).reversed())
        .thenComparingInt(i -> i);
```

Dekho `.reversed()` kahan baitha hai. Wo andar hai, sirf start wale comparator par. Agar tum `.thenComparingLong(i -> l[i]).reversed()` likho, to reverse ab tak bani **poori** chain par lagta hai, aur end ka order bhi ulat jaata hai. Ye Java ki classic galti hai. 3 `if` lines lambi hain par unme galti mushkil hai.

**Python aur JavaScript.** Python tuples ko field by field sort karta hai, to key `(r, -l, number)` sab kar deti hai. Minus sign start ko ulat deta hai. Python integers kabhi overflow nahi hote, to `-l` hamesha safe hai. JavaScript ka `sort` Java jaisa comparator leta hai. Hamari saari values 2^53 se neeche hain, to JavaScript `Number` unhe bilkul sahi rakhta hai, aur reference `<` aur `>` se compare karta hai.

**Sort hamare rule par bharosa kyun karta hai?** Sort tabhi chalta hai jab rule ek asli order ki tarah behave kare. 2 cheezein zaroori hain. Pehli, rule kabhi "a b se pehle" aur "b a se pehle" dono nahi kahe. Doosri, wo **transitive** ho: agar a b se pehle aur b c se pehle, to a c se pehle. Hamare rule me dono hain. Har window ko triple (r, −l, number) socho. Hamara rule bilkul "a ka triple b ke triple se dictionary order me chhota hai" hai. Numbers ke triples par dictionary order asli order hai, to sort us par bharosa kar sakta hai. Ghatane wala comparator theek yahi todta hai: overflow ke saath wo ek saath a < b, b < c aur c < a keh sakta hai.

**Numbers sort karein ya structs?** Hum har window ko ek `struct` (C++) ya chhoti class (Java) me rakh kar unhe bhi sort kar sakte the. Dono tareeke O(n log n) hain. Numbers sort karne se input arrays waise hi rehte hain, jo tab kaam aata hai jab baaki code ko original order chahiye. Structs sort karne se har window ka data memory me ek jagah rehta hai, jo bahut bade `n` ke liye thoda tez hai. 4 · 10^4 windows ke liye dono limit ke bahut andar hain.

Chalo Example 2 par rule check karte hain. Windows hain 1 `[-9, -7]`, 2 `[-7, -7]`, 3 `[5, 6]` aur 4 `[-7, -7]`. Windows 1, 2 aur 4 ka end -7 hai, jo 6 se chhota hai. Unme -7 > -9, to 2 aur 4 1 se pehle jaate hain. Windows 2 aur 4 dono values par barabar hain, aur 2 < 4. Phir window 3. Order 2, 4, 1, 3 hai. Sahi.

Ab lalchaane wale galat mod. Pehla ye ki start ko bhi end ki tarah compare karo: `l[a] < l[b]`. Har level `<` se likhna natural lagta hai. **Lekin ye galat jawab deta hai!** Example 1 me 50 par khatam hone wala group 1, 3, 4 nikalta hai: sabse lambi window pehle, rule ka ulta. Baaki har level sahi hai, to bug tab tak chhupa rehta hai jab tak 2 windows ka end same na ho.

Doosra galat mod hai **ghatane wala comparator**. Bahut log Java sorting `return a.r - b.r;` se seekhte hain. Maan lo fields `long` hain. `compare` ko `int` lautana hai, to code ban jaata hai `return (int) (a.r - b.r);`. Difference khud `long` me sahi nikalta hai. Dikkat cast me hai: wo sirf neeche ke 32 bits rakhta hai.

Example 3 lo. Window 1 2 · 10^9 par khatam hoti hai aur window 2 −10^9 par. Difference 3 · 10^9 = 3000000000 hai. 32 bits me wo ban jaata hai 3000000000 − 4294967296 = −1294967296, ek negative number. To comparator kehta hai window 1 window 2 se pehle jaati hai, jo galat hai. Order galat nikalta hai, aur bade inputs par Java ka sort "Comparison method violates its general contract!" bhi phenk sakta hai, kyunki jawab ek doosre ko kaatte hain.

Yahi jaal plain `int` fields ke saath bhi hai. `2000000000 - (-1000000000)` `int` me overflow hota hai aur negative number ban jaata hai. Sirf 2147483647 tak ke differences safe hain. Yahan wo 4 · 10^9 tak jaate hain.

> **Note:** Java comparator ko `Integer.compare` ya `Long.compare` lautana chahiye, kabhi ghatav nahi. Ghatav chhote numbers par chalta hai aur bade numbers par chupchaap toot jaata hai.

Teesra, shaant sawaal number wale level ka hai. Kya wo zaroori bhi hai? Objects par Java ka `Arrays.sort` **stable** hai: barabar items apna input order rakhte hain, to 2 barabar windows waise bhi number order me rehti. C++ ka `std::sort` stable **nahi** hai: wo barabar items ko badal sakta hai. Aakhri level me `a < b` likhne se rule poora ho jaata hai, to jawab is par nirbhar nahi karta ki tum kaunsa sort use karte ho.

## Code likho

Rule saaf ho to code chhota hai. Pehle sanity checks:

- Kya end `<` se compare hota hai, taaki pehle khatam wala pehle jaaye?
- Kya start `>` (C++) ya badle sides (Java) se compare hota hai, taaki baad wala start pehle jaaye?
- Kya number aakhri level hai, taaki 2 alag windows kabhi "barabar" na hon?
- Kya comparator sirf compare karta hai, kahin koi ghatav nahi?
- C++ me kya lambda `[&]` capture karta hai, taaki arrays copy na hon?
- Kya input tez padha jaata hai, aur output ek string me banakar ek baar print hota hai?

[[code-tabs]]

C++ aur Java code line by line milte hain. Dono times ko 2 arrays me padhte hain, numbers 0 se n − 1 ko comparator se sort karte hain, aur har number plus 1 print karte hain. C++ code times ko `long long` me rakhta hai aur Java `long` me. Yahan har time `int` me aa jaata, par `long` ki koi keemat nahi aur limits badhein to jagah rehti hai. C me reference ek `struct` use karta hai jisme 2 times aur number hain, aur ek `qsort` compare function jo comparisons se −1 ya 1 lautata hai. C ke `qsort` compare function ka rule Java jaisa hai: negative, 0 ya positive, aur wahi ghatav wala jaal.

> **Note:** C++ me `sort` ko strict rule chahiye: `comp(x, x)` false hona chahiye. `<` ki jagah `<=` likhne se ye toot jaata hai, aur tab `std::sort` array ke bahar padh kar crash ho sakta hai.

## Jaancho aur seekho

Chalo code ko 4 windows par chalate hain: `[-5, 10]`, `[3, 10]`, `[-8, 2]` aur `[3, 10]`. Hum har key ka rakha jaana, sort, aur review list dekhte hain.

[[visual:window-dry-run]]

Keys hain (10, 5, 1), (10, -3, 2), (2, 8, 3) aur (10, -3, 4). Sort ke baad (2, 8, 3) pehle hai, kyunki 2 sabse chhota end hai. Baaki 3 ka end 10 hai. −3 wali 2 keys 5 wali key se pehle aati hain, kyunki wo baad me shuru hoti hain. Unme number 2 number 4 se pehle jaata hai. Review hai 3, 2, 4, 1.

**Time complexity:** sort ke liye O(n log n) comparisons, n = 4 · 10^4 par lagbhag 6 · 10^5. Har comparison numbers ke 3 jodon tak dekhta hai, to wo O(1) hai. Padhna aur print karna O(n) hai.

**Space complexity:** 2 arrays, numbers aur output ke liye O(n).

Dilchasp observations:

- **Comparator hi poori samasya hai.** Har galat hal wahi sort call karta hai. Wo bas "kaun pehle?" ka jawab galat deta hai.
- **Ek sign ek level ulat deta hai.** C++ me `<` ki jagah `>`, Java me badle sides, Python key me minus sign.
- **Compare karna safe hai, ghatana nahi.** `Long.compare` aur `<` har value par chalte hain. Difference ko return type me aana padta hai.

Humne kaise test kiya:

- Brute force, rule likha hua seedha selection sort, har chhote test ko jaanchta hai.
- Sirf 3 alag ends aur bahut se starts wale tests galat disha wale start ko pakadte hain.
- Sirf 5 alag windows wale tests, har ek kai baar repeat, number level check karte hain.
- Jin tests me har time −2 · 10^9 ya 2 · 10^9 se 10^4 ke andar hai, wo ghatane wale comparator ko pakadte hain.
- Length 0 wali windows (`l = r`) aur extreme times wali windows limits check karti hain.

Aam galtiyan:

- Start ko bhi end ki tarah `<` se compare karna.
- Java comparator se `(int) (a.r - b.r)` ya `a.r - b.r` lautana.
- Java comparator chain ke aakhir me `.reversed()` lagana, jo har level ulat deta hai.
- C++ comparator me `<=` use karna.
- Java me `int[]` ke saath sort karna: comparator wale `Arrays.sort` ko `Integer[]` chahiye.

Is chapter ke related problems: `sort-heights-desc` (1 key, bada pehle, comparator ke saath) aur `closest-gap-pairs` (pehle sort, phir padosi dekho).

Interview follow-ups:

- **Agar zyada se zyada aisi windows chunni hon jo overlap na karein?** End se sort karo, phir har wo window lo jo pichhli li hui window ke khatam hone ke baad shuru ho. End se sort karna theek hamare rule ka pehla level hai.
- **Agar review length se ho, sabse chhoti pehle?** Length `r − l` 4 · 10^9 ho sakti hai, to compare se pehle use `long long` ya `long` me nikalo.
- **Agar `n` 10^7 ho aur memory kam ho?** Har window ko ek 64-bit key me pack karke plain numbers sort karo, ya C++ me structs ka array sort karo taaki extra index lookups na hon.
- **Agar times 9 · 10^18 tak bade ho sakein?** `<` aur `Long.compare` tab bhi chalte hain. Koi bhi difference `long` me bhi overflow ho jaata.

**Revision card:** numbers ko 1 comparator se sort karo, end `<`, start `>`, number `<`; Java me start ke liye badle sides wala `Long.compare`, kabhi ghatav nahi; O(n log n).

**Comparator ek sawaal ka jawab deta hai, "kaun pehle?", aur use ye jawab compare karke dena chahiye, ghata kar kabhi nahi.**
