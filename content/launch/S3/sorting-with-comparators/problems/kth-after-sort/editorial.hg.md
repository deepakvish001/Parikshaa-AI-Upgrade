## Samasya

**`n` cycle keematein aur `q` sawaal diye hain; har sawaal ke liye k-th sabse sasti keemat print karo.**

```
Input:
6 4
4500 1200 9800 1200 3000 7600
1
3
6
2

Output:
1200
3000
9800
1200
```

6 keematon ko sasti se mehngi order me rakho: 1200, 1200, 3000, 4500, 7600, 9800. 1st sabse sasti 1200 hai. 3rd hai 3000. 6th, sabse mehngi, 9800 hai. 2nd phir se 1200 hai, kyunki 2 cycles 1200 ki hain aur har ek ginti hai.

## Samasya samjho

Turant code par mat koodo. Kaam chhota dikhta hai, par isme 3 chhote jaal hain, aur har ek ne bahut logon ko pakda hai. Chalo dheere padhte hain.

Statement ko tod kar dekho:

- **Keematein fixed hain.** Sawaalon ke beech Harpreet na cycle bechti hai na khareedti hai. List 1st sawaal ke liye bhi wahi hai aur aakhri ke liye bhi.
- **Sawaal bahut hain.** 5 · 10^4 tak, 5 · 10^4 tak keematon par. Jo bhi plan har sawaal par zyada kaam kare, wo dheema hoga.
- **"k-th sabse sasti" har cycle ginti hai.** Barabar keematein mila nahi di jaati. Agar 2 cycles 1200 ki hain aur wahi sabse sasti hain, to k = 1 aur k = 2 dono ka jawab 1200 hai.
- **k 1 se shuru hota hai.** Sabse sasti cycle k = 1 hai, k = 0 nahi. Sabse mehngi k = n hai.

Hal pata nahi, par dhaancha pata hai:

```
read the prices -> do some work once -> answer each question fast
```

> **Note:** Jab koi samasya aise data par bahut saare sawaal de jo kabhi nahi badalta, to khud se poochho: "Pehle sawaal se pehle main ek baar kya compute kar sakta hoon?" Ye ek sawaal kai dheemi samasyaon ko tez bana deta hai.

### Input ke sawaal

- Kitni keematein? **1 se 5 · 10^4 tak.**
- Keemat kitni badi? **1 se 10^9 paise tak.** Ye 32-bit `int` me aati hai, jiski sabse badi value 2147483647 hai. Hum keematein sirf compare karte hain, kabhi jodte nahi, to kuch overflow nahi ho sakta.
- Kitne sawaal? **1 se 5 · 10^4 tak.**
- Kya k hamesha valid hai? **Haan, `1 ≤ k ≤ n`.** Hume kabhi "no answer" print nahi karna.

### Output ke sawaal

- Kitni lines? **`q`**, har line me 1 keemat, usi order me jis order me sawaal poochhe gaye.
- Kya same sawaal 2 baar aa sakta hai? **Haan.** Use 2 baar same jawab milta hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain.

**Example 1:** keematein `4500 1200 9800 1200 3000 7600`, sawaal `1 3 6 2` → `1200 3000 9800 1200`.

**Kyun ye example?** Isme ek repeat keemat hai, 1200, bilkul neeche. To k = 1 aur k = 2 ka jawab same aata hai. Ye k = 6 = n bhi poochhta hai, sabse mehngi cycle, jahan off-by-one bugs dikhte hain. Aur sawaal ulte-seedhe order me aate hain, 1, 2, 3 nahi.

**Example 2:** keematein `90 100 9 1000 10`, sawaal `2 4 5` → `10 100 1000`.

**Kyun ye example?** Keematon me 1, 2, 3 aur 4 digits hain. Numbers ki tarah order hai 9, 10, 90, 100, 1000. Par agar program unhe text ki tarah compare kare, dictionary ke shabdon jaisa digit by digit, to use milta hai 10, 100, 1000, 9, 90. Text order pehla digit pehle dekhta hai, aur "1" "9" se chhota hai, to 1 se shuru hone wali har keemat 9 se pehle aa jaati hai. Ye example wo bug pakadta hai.

**Example 3:** keematein `700 700 250`, sawaal `3 3 1 2` → `700 700 250 700`.

**Kyun ye example?** Sirf 3 keematein, aur same sawaal k = 3 = n 2 baar. Jo program 1 jagah aage padhe, wo yahan array ke end ke paar padh lega.

Har baar haath se humne kya kiya? Humne **pehle keematein order me likhi**, aur phir bas k-th jagah tak gina. Har sawaal ke liye dobara sort nahi kiya. Ek baar list order me aa gayi, to har sawaal 1 nazar me ho gaya.

Observations:

- Sasti se mehngi sort karne ke baad k-th sabse sasti keemat position k par hai. Code me arrays index 0 se shuru hote hain, to wo index **k − 1** hai.
- Sorted list har sawaal ke liye same hai, kyunki keematein kabhi nahi badalti.
- To hum **ek baar** sort karte hain, aur phir har sawaal 1 array read hai.

Sorted list ka index k − 1 sach me k-th sabse sasti kyun hai, repeats ke saath bhi? Brute force wali definition use karo. Maan lo sorted list me index k − 1 par value v hai. Index k − 1 se pehle ki har keemat v tak hai, aur uske baad ki har keemat kam se kam v hai. v se strictly kam saari keematein v se pehle hi honi chahiye, to wo k se kam hain. Index 0 se k − 1 tak ki saari keematein v tak hain, to kam se kam k keematein v tak hain. Dono countings definition se milti hain, to v jawab hai. Repeats kuch nahi badalte: wo bas sorted list me ek doosre ke bagal me baith jaate hain.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume pakka bharosa ho, bina kisi sorting ke. "v k-th sabse sasti hai" ka matlab kya hai? Matlab k se kam keematein v se strictly kam hain, aur kam se kam k keematein v tak hain. Example 1 me v = 1200 lo: 0 keematein usse kam hain aur 2 keematein 1200 tak hain. To 1200 k = 1 aur k = 2 dono ka jawab hai. v = 3000 lo: 2 keematein usse kam hain aur 3 keematein 3000 tak hain, to 3000 k = 3 ka jawab hai.

```
for each question k:
    for each price v:
        below   = count of prices < v
        at_most = count of prices <= v
        if below < k <= at_most:
            print v and stop
```

Ye saaf taur par sahi hai. Par har sawaal ke liye ye saari `n` keematein try kar sakta hai, aur har ek ke liye saari `n` keematon par ginta hai. 1 sawaal ke liye ye n^2 = 2.5 · 10^9 steps tak hai, aur hamare paas 5 · 10^4 tak sawaal hain. Bahut zyada dheema. Phir bhi kaam ka hai: chhote tests par hum tez hal ko jaanchne ke liye ispar bharosa karte hain.

Ek behtar idea hai har sawaal ke andar sort karna: keematon ki copy banao, copy sort karo, index k − 1 padho. 5 · 10^4 numbers ka 1 sort lagbhag 8 · 10^5 comparisons hai. 1 sawaal ke liye ye tez hai. **Lekin ye galat jawab deta hai!** Galat number nahi: galat verdict. Har print hui keemat sahi hai, par 5 · 10^4 sawaal guna 8 · 10^5 comparisons 4 · 10^10 steps hain. C++ ko bhi iske liye kai seconds chahiye, aur limit 1 second hai. Program sahi baat bahut der se bolta hai, aur judge par wo fail ginta hai: Time Limit Exceeded.

### Optimal

Fix wahi observation hai jo haath ke kaam se mila: **ek baar sort karo, pehle sawaal se pehle.**

```
read n, q and the prices
sort the prices from cheap to dear     # once
for each question k:
    print prices[k - 1]
```

Sort me lagbhag n · log2(n) comparisons lagte hain. n = 5 · 10^4 ke liye log2(n) lagbhag 16 hai, to ye lagbhag 8 · 10^5 comparisons hain, 1 baar. Phir har sawaal 1 array read hai, to saare sawaal milkar q steps lete hain. Kul milakar 4 · 10^10 ki jagah lagbhag 8.5 · 10^5 steps.

Ab sort ko khud dekhte hain, kyunki ye chapter library ko ye batane ke baare me hai ki compare **kaise** karna hai.

**C++: comparator ke saath `sort`.** `sort(v.begin(), v.end())` `<` use karke chhote se bade sort karta hai. Rule hum khud bhi de sakte hain, ek lambda ke roop me:

```cpp
sort(prices.begin(), prices.end(), [](int a, int b) { return a < b; });
```

Lambda ek sawaal ka jawab deta hai: "Kya `a` `b` se pehle jaana chahiye?" Yahan ye tabhi haan kehta hai jab `a` sasta ho. Yahi hamara order hai, sasta pehle. Ye default jaisa hi result deta hai; ise likh kar dikhana wo shakal dikhata hai jo is chapter ke har comparator ki hogi. Agar kabhi mehnga pehle chahiye, to `return a > b;` likhte, ya `greater<int>()` dete.

Ye comparator sahi kyun hai? `sort` ko aisa rule chahiye jo **strict** ho: 2 barabar keematon ke liye `a < b` aur `b < a` dono false hone chahiye. `<` ke saath ye sach hai: 1200 < 1200 false hai. Rule consistent bhi hona chahiye: agar `a` `b` se pehle jaaye aur `b` `c` se pehle, to `a` `c` se pehle jaaye. Numbers par `<` hamesha aisa hai. To `sort` uspar bharosa kar sakta hai.

> **Note:** C++ comparator me kabhi `return a <= b;` mat likho. 2 barabar keematon ke liye ye "a pehle b" bhi kehta hai aur "b pehle a" bhi. Ye strict rule tod deta hai, aur tab `sort` vector ke bahar padh kar crash kar sakta hai. Hamare tests me bahut barabar keematein hain, to `<=` wala comparator yahan safe daav nahi.

**Java: `int[]` par `Arrays.sort`.** Primitive type `int` ke array ke liye `Arrays.sort(prices)` chhote se bade sort karta hai, aur ye koi comparator leta hi **nahi**. Chhote se bade hi hume chahiye, to poora call yahi hai. Agar rule dena hai, to objects ka array chahiye, `Integer[]`, aur phir:

```java
Arrays.sort(boxed, (a, b) -> Integer.compare(a, b));
```

`Integer.compare(a, b)` negative number lautata hai jab `a` chhota ho, 0 jab barabar hon, aur positive number jab `a` bada ho. Negative result ka matlab "a pehle", to ye phir se sasta pehle hai. `a - b` kyun nahi, `Integer.compare` kyun? 1 se 10^9 tak ki keematon me farak `int` me aa jaata hai, to yahan `a - b` chal jaata. Par negative numbers ke saath ye overflow ho sakta hai, aur tab sign galat hota hai. `Integer.compare` kabhi overflow nahi hota, to wahi safe aadat hai. Is samasya ke liye waise bhi `int[]` wala version behtar hai: ye har keemat ko object me boxing karna chhod deta hai, to kam memory leta hai aur tez chalta hai.

**Python aur JavaScript.** Python ka `prices.sort()` numbers ko numbers ki tarah compare karta hai, bas tokens ko pehle `int` me badalna zaroori hai. JavaScript alag hai. Bina function ke `prices.sort()` har value ko text me badal kar text sort karta hai. To `[9, 10, 100]` ban jaata hai `[10, 100, 9]`! Hume `(a, b) => a - b` dena hi padega. Negative result `a` ko pehle rakhta hai. Keematein zyada se zyada 10^9 hain, to subtraction exact hai.

> **Note:** "Text ki tarah sort" har language me ek hi bug hai. Python me ye tab hota hai jab tum `int()` bhool kar raw tokens sort karte ho. JavaScript me ye default se hota hai. Example 2 ise pakadne ke liye bana hai.

Kya ye fark padta hai ki C++ `sort` stable nahi, to barabar keematein jagah badal sakti hain? Yahan nahi. 1200 ki 2 keematein bas number 1200 ki 2 copies hain; koi nahi bata sakta ki input me kaunsi pehle aayi. Stability tabhi maayne rakhti hai jab items me key ke alawa bhi kuch ho, jaise keemat ke bagal me naam. Is chapter ki aage ki problems me bilkul yahi hai.

**Index.** Sort ke baad `prices[0]` sabse sasti hai, `prices[1]` 2nd sabse sasti, aur aise hi aage. k-th sabse sasti `prices[k - 1]` hai. Yahan doosra lalchaane wala galat mod hai: `prices[k]` likhna. Ye natural lagta hai, kyunki sawaal "k" kehta hai. Par ye (k + 1)-th sabse sasti print karta hai. k = n ke liye ye `prices[n]` padhta hai, jo hai hi nahi. Java wahan exception phenkta hai. C++ check nahi karta, to vector ke baad jo bhi memory ho wo padh kar kachra print karta hai.

Chalo plan ko Example 2 par check karte hain. Keematein `90 100 9 1000 10` sort hokar 9, 10, 90, 100, 1000 banti hain. Sawaal k = 2 index 1 padhta hai: 10. k = 4 index 3 padhta hai: 100. k = 5 index 4 padhta hai: 1000. Ye expected output se milta hai.

## Code likho

Plan saaf ho to code chhota hai. Pehle sanity checks:

- Kya sort sawaalon wale loop ke **bahar** hai?
- Kya sort **numbers** compare karta hai, text nahi? (Python: pehle `int(...)`. JavaScript: `(a, b) => a - b` do.)
- Kya comparator strict hai, `a < b`, kabhi `a <= b` nahi?
- Kya jawab `prices[k - 1]` hai, `prices[k]` nahi?
- Kya input tez padha ja raha hai, aur output ek string me banakar ek baar print ho raha hai? Output ki 5 · 10^4 lines ke saath, har baar flush karke line by line print karna dheema hai.

[[code-tabs]]

C++ aur Java code me same 3 hisse hain: padho, ek baar sort karo, jawab do. C++ me reader poora input 1 `fread` se leta hai aur buffer se numbers nikaalta hai, aur jawab 1 `string` me jaate hain jo 1 `fwrite` se likhi jaati hai. Java me ek `DataInputStream` bytes padhta hai aur har number digit by digit banata hai, aur ek `StringBuilder` 1 `print` ke liye output jamaa karta hai. C me reference `qsort` use karta hai ek compare function ke saath jo `(x > y) - (x < y)` lautata hai: −1, 0 ya 1, bina kisi aise subtraction ke jo overflow ho sake.

> **Note:** `int[]` par Java ka `Arrays.sort` quicksort use karta hai. Uske khilaaf jaan boojh kar banaye gaye kuch inputs par quicksort bahut dheema ho sakta hai. Hamare jaise normal tests par ye tez hai. Agar kabhi aise inputs ka darr ho, to `Integer[]` sort karo ya pehle array shuffle karo.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain. Hum 1 sort dekhte hain, aur phir har sawaal ko sorted list se apna jawab padhte hue.

[[visual:kth-dry-run]]

Sort 4500, 1200, 9800, 1200, 3000, 7600 ko 1200, 1200, 3000, 4500, 7600, 9800 bana deta hai. Sawaal 1 me k = 1 hai aur ye index 0 padhta hai: 1200. Sawaal 2 me k = 3 hai aur ye index 2 padhta hai: 3000. Sawaal 3 me k = 6 hai aur ye index 5 padhta hai: 9800, array ki aakhri jagah. Sawaal 4 me k = 2 hai aur ye index 1 padhta hai: phir se 1200. 4 sawaal, 1 sort.

**Time complexity:** 1 sort ke liye O(n log n), n = 5 · 10^4 par lagbhag 8 · 10^5 comparisons. Phir har sawaal O(1), saare milkar O(q). Padhna aur print karna O(n + q) hai. Kul milakar O(n log n + q).

**Space complexity:** keematon ke liye O(n) aur output ke liye O(q).

Dilchasp observations:

- **Data kabhi nahi badalta, to kaam ek baar hota hai.** Ye idea, "pehle compute karo, phir tez jawab do", prefix sums, sparse tables aur kai doosre topics me wapas aata hai.
- **Comparator sirf ek haan/na rule hai.** "Kya `a` `b` se pehle jaata hai?" Is samasya me rule `a < b` hai, jo default bhi hai, par chapter ki har agli problem sirf ye rule badalti hai.
- **Positions shabdon me 1-based hain aur code me 0-based.** Theek ek baar badlo, us jagah jahan array padhte ho.

Humne kaise test kiya:

- Brute force, jo sort karne ki jagah keematein ginta hai, ne har chhota test jaancha.
- 5 · 10^4 keematon aur 5 · 10^4 sawaalon wale bade tests har sawaal me sort karne wale program ko pakadte hain.
- Har sample aur kai tests k = n poochhte hain, jo `prices[k]` ko pakadta hai.
- 1 se 10 digits wali keematein text se sort ko pakadti hain.

Aam galtiyan:

- Sawaalon wale loop ke andar sort karna.
- `prices[k - 1]` ki jagah `prices[k]` padhna.
- Python me raw tokens ko text ki tarah sort karna, ya JavaScript me bina function ke `sort()` bulana.
- C++ comparator me `<=` use karna.
- Har jawab `endl` ya `System.out.println` se print karna, jo 5 · 10^4 baar flush karta hai.

Is chapter ki related problems: `median-of-scores` (1 sort ke baad beech ka element) aur `sort-indices-by-value` (values ki jagah positions sort karna, ek comparator ke saath jo values padhta hai).

Interview follow-ups:

- **Agar sawaal "k-th sabse mehngi" ho to?** `prices[n - k]` padho. Ya C++ me `greater<int>()` se sort karke `prices[k - 1]` padho; Java me `int[]` sort karke end se padho.
- **Agar sirf 1 sawaal ho to?** Sort O(n log n) leta hai. C++ me `nth_element` hai, jo k-th sabse chhote ko index k − 1 par average O(n) me rakh deta hai, baaki ko sort kiye bina. Bahut saare sawaalon ke liye ek baar sort karna phir bhi behtar hai.
- **Agar barabar keematein ek baar ginni hon, yaani "k-th alag keemat"?** Sort karo, phir C++ me `unique` aur `erase` se repeats hatao, ya sorted list par chalo aur jo keemat pichhli jaisi ho use chhod do. Phir chhoti list ka index k − 1 padho, aur agar k uski length se bada ho to "no answer" kaho.
- **Agar sawaalon ke beech Harpreet cycles beche aur nayi khareede to?** Ek sort ab sach nahi rehta. Ek ordered structure jo gin sake ki kisi value se kitni keematein kam hain, jaise compressed keematon par Fenwick tree, har badlaav aur har sawaal O(log n) me sambhalta hai. Ye course me aage aata hai.
- **Agar keematein 10^18 tak ho sakti hon to?** Tab wo `int` me nahi aati. C++ me `long long` aur Java me `long[]` use karo; `Arrays.sort` `long[]` par bhi waise hi chalta hai. JavaScript me 2^53 se bade numbers digits kho dete hain, to unhe `BigInt` ki tarah padho aur `(a, b) => (a < b ? -1 : a > b ? 1 : 0)` se sort karo, kyunki BigInt values par `a - b` saada number nahi hota.
- **Agar sawaal "kitni cycles x tak ki hain" ho to?** Ek baar sort karo, phir C++ me `upper_bound` (binary search) se x se badi pehli keemat dhoondho. Uska index hi ginti hai. Har sawaal O(log n) hai.

**Revision card:** ek baar sort karo (C++ `sort` strict rule `a < b` ke saath, Java `Arrays.sort` `int[]` par), phir har sawaal ka jawab `prices[k - 1]`, O(n log n + q); har sawaal me kabhi sort mat karo, kabhi `prices[k]` mat padho, numbers ko kabhi text ki tarah sort mat karo.

**Jab data kabhi nahi badalta, use ek baar sort karo aur har sawaal ko O(1) me jawab padhne do.**
