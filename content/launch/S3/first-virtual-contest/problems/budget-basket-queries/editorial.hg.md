## Samasya

**`n` items hain jinke prices `p_1 .. p_n` hain, aur `q` alag-alag budgets `b_1 .. b_q`. Har budget ke liye alag-alag items (har item zyaada se zyaada ek baar) ki sabse badi ginti print karo jinka kul price us budget se zyaada na ho.**

```
Input:
5 5
40 15 70 25 15
10 54 100 500 31

Output:
0
2
4
5
2
```

Sort karne par prices 15, 15, 25, 40, 70 hain. 10 rupaye me kuch nahi khareeda ja sakta. 54 rupaye me 2 sabse saste 30 ke hain, aur 3 sabse saste 55 ke, jo 1 zyaada hai: jawab 2. 100 rupaye me 4 sabse saste 95 ke hain: jawab 4. 500 rupaye me saare 5 ka kul 165 hai: jawab 5. 31 rupaye me 2 sabse saste 30 ke hain: jawab 2.

## Samasya samjho

Kahaani: Harpreet ki Ludhiana ke ek mele me khilonon ki stall hai. Uske paas har khilone ka theek 1 piece hai. Mela khulne se pehle families use apne budgets bhejti hain, aur har budget ke liye wo jawab deti hai ki wo family zyaada se zyaada kitne khilone ghar le ja sakti hai. Jawab dete waqt kuch bikta nahi, to har sawaal saare `n` khilone dekhta hai.

Kahaani ke bina: positive prices ka ek array, aur bahut saare independent sawaal. Har sawaal us subset ka sabse bada size poochta hai jiska sum zyaada se zyaada `b` ho.

Chalo statement phrase dar phrase padhte hain, jaise contest me padhna chahiye.

- **"The largest number of different items".** Sirf ginti maayne rakhti hai. Kaunse items, aur kitne paise bache, isse fark nahi padta.
- **"Each item at most once".** Tum sabse sasta khilona 5 baar nahi khareed sakte. Sample me 500 ka budget 5 items khareedta hai, 15 rupaye wale khilone ki 33 copies nahi.
- **"At most that budget".** Budget ke barabar total allowed hai. Ye 1 shabd aage chal kar 2 library functions ke beech faisla karega, to ise underline karo.
- **"Separate budgets".** Sawaal stall ko nahi badalte. Har jawab prices ki poori list par nikalta hai.
- **`p_i ≤ 10^9`, `n ≤ 10^5`.** Ek akela price 32-bit `int` me aa jaata hai. Saare prices ka total 10^14 tak pahunch sakta hai, jo nahi aata.
- **`b ≤ 10^15`.** Budgets bhi `int` me nahi aate. Budget saare prices ke total se bada ho sakta hai: tab jawab `n` hai. Budget 0 bhi ho sakta hai: tab jawab 0 hai, kyunki har price kam se kam 1 hai.
- **`n, q ≤ 10^5`.** Jo plan har sawaal par `n` kaam kare, wo 10^10 steps tak pahunch sakta hai.

Hal ka dhaancha, ye jaanne se pehle ki use kaise bharna hai:

```
read the prices -> prepare something once -> for each budget: answer fast -> print q lines
```

Is editorial ka baaki hissa beech ke 2 boxes bharta hai. "Ek baar taiyaari" wala hissa ek greedy argument se aata hai, aur "jaldi jawab" wala hissa binary search se.

## Hal tak pahuncho

> **Note:** Set A, problem A6. Suggested time: 30 minutes. Agar wo time khatam hone par bhi atke ho, to aage badho aur set ke baad lauto; hints sirf upsolve karte waqt padho.

Ye set ki aakhri problem hai, to ye 2 tools jodti hai. Unhe dhoondhne ka achcha tareeka hai pehle 1 sawaal hal karna, jaise `q` 1 ho. Phir dekho ki 2 sawaalon me kya common hai.

**1 budget: kaunse items khareedein?**

Maan lo sirf 1 budget `b` hai. Zyaada se zyaada items ke liye family ko kaunse items khareedne chahiye?

Natural andaaza hai: sabse sasta item khareedo, phir agla sabse sasta, aur aise hi, jab tak paise chalein. Ye greedy choice hai, aur greedy choice par bharosa karne se pehle uski wajah chahiye.

**Claim.** Kisi bhi `k` ke liye, `k` alag items khareedne ka sabse sasta tareeka `k` sabse saste items khareedna hai. To budget `b` se `k` items tabhi khareede ja sakte hain jab `k` sabse chhote prices ka sum zyaada se zyaada `b` ho.

**Proof.** Prices sort karo: `s_1 ≤ s_2 ≤ ... ≤ s_n`. `k` items ka koi bhi set lo. Us set ke prices bhi sort karo: `t_1 ≤ t_2 ≤ ... ≤ t_k`. Set ka `j`-th sabse chhota price poori list ke `j`-th sabse chhote price se kam nahi hai, to har `j` ke liye `t_j ≥ s_j`. Kyun? Set me `j` items hain jinke prices zyaada se zyaada `t_j` hain. To poori list me kam se kam `j` prices hain jo zyaada se zyaada `t_j` hain, aur isliye uska `j`-th sabse chhota price `s_j` zyaada se zyaada `t_j` hai. `j = 1 .. k` par jodne se `t_1 + ... + t_k ≥ s_1 + ... + s_k` milta hai. To `k` items ka koi bhi set `k` sabse saste items se sasta nahi hai.

To budget `b` ka jawab wo sabse bada `k` hai jiske liye `s_1 + ... + s_k ≤ b`. `k = 0` par sum 0 hai, jo hamesha zyaada se zyaada `b` hai, to jawab kabhi undefined nahi hota.

**Example 1:** sample 1, budget 54 → 2.

**Kyun ye example?** Ye greedy ko kaam karte dikhata hai, aur dikhata hai ki budget kitna kareeb aa sakta hai. Sorted prices 15, 15, 25, 40, 70 hain. Running totals 15, 30, 55, 95, 165 hain. Total 30 54 me aata hai, aur 55 nahi: bas 1 rupaye se chookta hai. Claim ke hisaab se 3 items ka har set kam se kam 55 ka hai, to 2 sabse achcha mumkin hai.

**Lalchaane wala bhatkaav: knapsack.** "Aisa subset chuno jiska total zyaada se zyaada `b` ho" knapsack problem jaisa lagta hai, aur jisne abhi dynamic programming dekha ho wo paise se indexed table ki taraf haath badha sakta hai. Us table me 10^15 tak columns honge, jo namumkin hai, aur ye zaroori bhi nahi. Knapsack mushkil isliye hai kyunki har item ki apni value hoti hai, to sasta item hamesha achcha item nahi hota. Yahan har item ki value theek 1 hai, saare items ke liye ek jaisi. Jab saari values barabar hon, sabse sasta item hamesha kisi bhi doosre jitna achcha hai, aur upar ka proof is ehsaas ko fact bana deta hai. Kuch bhaari banane se pehle poocho ki problem ke is version me khaas kya hai. Yahan khaas baat hai "sirf ginti maayne rakhti hai".

**Agar 2 items ka price same ho to?** Wo phir bhi 2 alag items hain, aur family dono khareed sakti hai. Sorted list dono copies rakhti hai, aur proof ko ties se fark nahi padta: `t_j ≥ s_j` barabari ke saath bhi sahi hai. Sample 1 me 15 rupaye ke 2 khilone hain, aur 31 ka budget dono khareed leta hai.

**Kai budgets: kya share ho sakta hai?**

Ab `q` budgets. Har ek ke liye hume sabse bada `k` chahiye jiske liye `s_1 + ... + s_k ≤ b`. Sorted order har budget ke liye same hai. Running totals bhi. Sirf `b` badalta hai.

To hum ek baar sort karte hain aur running totals ek baar banaate hain:

```
pre[0] = 0
pre[k] = pre[k - 1] + s_k      for k = 1 .. n
```

`pre[k]` `k` sabse saste items ki cost hai. `b` ka jawab sabse bada `k` hai jiske liye `pre[k] ≤ b`.

**Example 2:** sample 2, prices `7 3 9`, budgets `2 18 20` → `0 2 3`.

**Kyun ye example?** Ye itna chhota hai ki har number haath se check ho sake. Sorted: 3, 7, 9. Running totals: `pre = 0 3 10 19`. Budget 2: sirf `pre[0] = 0` zyaada se zyaada 2 hai, to 0 items. Budget 18: `pre[2] = 10 ≤ 18` aur `pre[3] = 19 > 18`, to 2 items. Budget 20: `pre[3] = 19 ≤ 20`, to saare 3. Dhyaan do ki input order 7, 3, 9 sorted nahi hai. Input order me khareedne se `7, 10, 19` milta aur yahan kismat se wahi jawab aate, par sample 1 fark dikhata hai.

**Example 3:** prices `5 5 5`, budget 10 → 2.

**Kyun ye example?** Yahan budget **theek** ek running total hai: `pre = 0 5 10 15`, aur `b = 10 = pre[2]`. "At most" me barabari shaamil hai, to family saare 10 rupaye 2 khilonon par kharch karti hai, aur jawab 2 hai. Yahi wo case hai jo sahi search ko lagbhag-sahi search se alag karta hai. Samples jaan-boojh kar ise nahi rakhte.

Kisi bhi code se pehle edge cases:

- `b = 0`: jawab 0.
- `b` sabse saste price se chhota: jawab 0.
- `b` saare prices ke total ke barabar ya zyaada: jawab `n`.
- `b` theek kisi `pre[k]` ke barabar: jawab `k`, `k - 1` nahi.
- Barabar prices: wo alag items hain, aur har ek ek baar khareeda ja sakta hai.
- `n = 1`: jawab 0 ya 1 hai.

### Brute force

Greedy ka seedha anuvaad: ek baar sort karo, phir har budget ke liye sorted prices par chalo aur jab tak fit hon jodte raho.

```
sort p
for each budget b:
    spent = 0, k = 0
    while k < n and spent + p[k] <= b:
        spent = spent + p[k]
        k = k + 1
    print k
```

Claim ki wajah se ye sahi hai. Ye prices sirf ek baar sort karta hai, jo achcha hai. Par har budget saare `n` prices par chal sakta hai. `n = q = 10^5` aur har item cover karne wale budgets ke saath ye 10^10 additions hain. Isi loop ka hamara C++ version aise test par 3.9 seconds chala, jabki limit 1 second hai.

Ek aur bhi dheema brute force, jise hum sirf chhote tests par checker ki tarah use karte hain, greedy par bilkul bharosa nahi karta: har budget ke liye wo items ka har subset try karta hai. Ye `2^n` subsets hain, `n ≤ 8` ke liye theek aur usse aage bekaar. Iska kaam claim ko test karna hai, fast hona nahi.

**Walk dheemi kyun hai?** Kyunki har budget wahi additions doharaata hai: `p[0]`, phir `p[0] + p[1]`, aur aise hi. Ye running totals theek `pre[1]`, `pre[2]`, aur aage hain. Hum pehle hi tay kar chuke ki inhe ek baar nikalenge. Bacha kaam hai bina chale sahi `k` dhoondhna.

### Optimal

`pre` ke baare me mukhya fact: **ye sirf badhta hai.** Har price kam se kam 1 hai, to `pre[k] = pre[k - 1] + s_k > pre[k - 1]`. Asal me ye strictly badhta hai: koi 2 entries barabar nahi.

To jo entries zyaada se zyaada `b` hain wo array ki shuruaat me ek block banaati hain, aur `b` se badi entries aakhir me ek block:

```
pre:     0    15    30  |  55    95   165        b = 54
         <= 54 ...... <=  |  > 54 ............ >
```

Jawab pehle block ki aakhri entry ka index hai. Sorted array me 2 blocks ki seema dhoondhna theek wahi hai jo binary search karta hai, O(`n`) ki jagah O(`log n`) steps me.

C++ ki library me ye pehle se hai. `upper_bound(pre.begin(), pre.end(), b)` wo pehli position deta hai jiski value `b` se **badi** hai. Usse pehle sab zyaada se zyaada `b` hai. To:

```
k = (upper_bound(pre.begin(), pre.end(), b) - pre.begin()) - 1
```

`- 1` "block ke aage ki pehli position" ko "block ki aakhri position" me badal deta hai. Kyunki `pre[0] = 0 ≤ b`, pehla block kabhi khaali nahi hota, aur `k` kabhi negative nahi hota.

Sample 1 par, `pre = 0 15 30 55 95 165`:

```
b     first pre > b     upper_bound index    k
10    15                1                    0
54    55                3                    2
100   165               5                    4
500   (none)            6                    5
31    55                3                    2
```

Budget 500 ke liye 500 se badi koi entry nahi, to `upper_bound` end deta hai, index 6, aur `k = 5 = n`. Koi special case nahi chahiye.

**Galat mod 1: `upper_bound` ki jagah `lower_bound`.** Ye 2 functions ek jaise sunaai dete hain aur aksar gadbad ho jaate hain. `lower_bound` wo pehli position deta hai jiski value **kam se kam** `b` hai, yaani `≥ b`. Jab `b` `pre` ki values me se ek nahi hai, pehli `≥ b` value aur pehli `> b` value ek hi entry hain, to dono functions same index dete hain. Isiliye ye adla-badli dono samples pass kar leti hai: sample ka koi budget running total nahi hai. **Lekin ye galat jawab deta hai!** Example 3 lo: `pre = 0 5 10 15` aur `b = 10`. `lower_bound` `pre[2] = 10` par rukta hai, kyunki `10 ≥ 10`. Phir `k = 2 - 1 = 1`. Family 2 khilone khareed sakti thi, aur program 1 kehta hai. `upper_bound` `pre[2] = 10` ko paar karta hai, kyunki `10 > 10` galat hai, `pre[3] = 15` par rukta hai, aur `k = 3 - 1 = 2` deta hai.

Yaad rakhne ka niyam: "zyaada se zyaada `b`" ka matlab hai seema `≤ b` aur `> b` ke beech hai, to tumhe pehla `> b` chahiye: `upper_bound`. Agar statement kehta "`b` se strictly kam", to seema `< b` aur `≥ b` ke beech hoti, aur `lower_bound` sahi hota.

Hamare hidden tests aise budgets se bhare hain jo theek running total ke barabar hain. 300 chhote random tests par, jahan lagbhag 3 me se 1 budget aisa total hai, `lower_bound` version 200 par sahi jawab se alag tha.

**Galat mod 2: sort karna bhool jaana.** `pre` ko seedha input se banana aasaan hai, khaas kar agar tumne "baad me" sort karne ka socha tha. Tab running totals input order follow karte hain, phir bhi badhte hain, aur binary search phir bhi kuch na kuch deta hai. Bas wo ek alag sawaal ka jawab hai: **diye gaye order me** kitne items khareede ja sakte hain. Sample 1 par input order 40, 15, 70, 25, 15 running totals 40, 55, 125, 150, 165 deta hai, to budget 54 ko 2 ki jagah 1 milta hai. Yahan sample ise pakad leta hai.

**Galat mod 3: `int` prefix array.** Java me prices ko `int[]` me padhna aur `int[] pre` banana natural lagta hai. Prices aate hain, sums nahi. 10^9 ke paas ke prices ke saath `pre[3]` lagbhag 3 · 10^9 hai, 2147483647 ke paar, aur ghoom kar negative number ban jaata hai. Ab `pre` sorted nahi raha, aur unsorted array par binary search bakwaas deta hai. Chhote tests ye kabhi nahi dikhate, kyunki unke sums chhote hain. Fix: Java me `long[] pre` aur C++ me `vector<long long>`, aur budget bhi `long` / `long long` me padho, kyunki budget 10^15 tak ho sakta hai.

**Galat mod 4: har budget par walk.** Upar brute force ki tarah dikhaya. Ye har test par sahi hai, to ye sabse buri tarah ka galat hai: verdict time limit exceeded sirf bade tests par aata hai, jab tum pehle hi befikr ho chuke ho.

> **Note:** "Same data par bahut saare sawaal" ek signal hai: ek baar kuch taiyaar karo, phir har sawaal ka jawab O(1) ya O(`log n`) me do. Yahan taiyaari sort plus prefix sums hai, aur jawab 1 binary search.

**Binary search haath se (Java, C, JavaScript).**

Java me `Arrays.binarySearch` hai, par wo alag sawaal ka jawab deta hai: "ye exact value kahan hai?" Agar `b` array me hai to index deta hai, aur nahi hai to `-(insertion point) - 1`, jahan insertion point `b` se badi pehli value ka index hai. Kyunki hamara `pre` strictly badhta hai, ise jawab me badla ja sakta hai:

```
int idx = Arrays.binarySearch(pre, b);
int k = idx >= 0 ? idx : -idx - 2;
```

Agar `b` `idx` par mila, to `pre[idx] = b ≤ b` aur agli entry badi hai, to `k = idx`. Agar nahi, insertion point `-idx - 1` hai, aur `k` usse 1 kam: `-idx - 2`. Ye sirf isliye chalta hai kyunki `pre` me koi value doharaai nahi gayi. Agar array me repeats hon, to `Arrays.binarySearch` barabar positions me se koi bhi de sakta hai, aakhri wali nahi. Kisi doosri problem me galat jawab paane ka ye aasaan raasta hai.

Har problem me bharose layak version hai search khud likhna. Hume `0..n` me sabse bada `k` chahiye jiske liye `pre[k] ≤ b`, aur hum jaante hain ki `k = 0` chalta hai:

```
lo = 0, hi = n
while lo < hi:
    mid = (lo + hi + 1) / 2
    if pre[mid] <= b: lo = mid
    else:             hi = mid - 1
answer = lo
```

Loop 1 vaada nibhaata hai: jawab hamesha `lo..hi` me hai. Agar `pre[mid] ≤ b`, to `mid` chalta hai, to jawab kam se kam `mid` hai. Agar nahi, to `mid` aur uske baad sab fail hote hain, to jawab zyaada se zyaada `mid - 1` hai. `mid` me `+ 1` zaroori hai. Iske bina, jab `hi = lo + 1`, `mid` `lo` ke barabar hota, branch `lo = mid` kuch nahi badalti, aur loop kabhi khatm nahi hota. Iske saath `mid` hamesha `lo` se upar hai, to har step range chhoti karta hai.

Hamare Java aur C references theek yahi loop use karte hain. Python me `bisect_right` hai, jo doosre naam se `upper_bound` hi hai: wo pehla index deta hai jiski value `b` se badi hai.

> **Note:** "`≤ b` value wala sabse bada index" ke liye C++ me `upper_bound - 1`, Python me `bisect_right - 1`, aur Java me `mid` ko upar round karne wala haath se likha search likho. Ise array me maujood value, 2 entries ke beech ki value, sabse neeche ki value aur sabse upar ki value par test karo.

**C++.** Prices `vector<long long>` me padho, sort karo, `vector<long long> pre(n + 1)` banao. Har budget `long long` me padho. `upper_bound` use karo. Jawab 1 string me jodo aur ek baar print karo. `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` ke saath 2 · 10^5 numbers jaldi padhe jaate hain.

**Java.** `StringTokenizer` ke saath `BufferedReader`, 2 · 10^5 tokens ke liye kabhi `Scanner` nahi. Prices aur prefix sums ke liye `long[]` use karo, aur `long[]` par `Arrays.sort`. Primitive array par `Arrays.sort` ek quicksort hai. Open hacking wale contests me log khaas inputs banaate hain jo ise dheema kar dete hain, isliye kuch players sort se pehle array shuffle karte hain. Hamare tests aise nahi bane, to yahan seedha sort theek hai. Output `StringBuilder` me jodo.

**Python.** `sorted`, ek list `pre`, aur `bisect_right`. Python integers overflow nahi hote, to galat mod 3 yahan hai hi nahi, par galat mod 4 aur bhi zyaada chubhta hai: 10^10 steps ka Python loop ghanton leta.

## Code likho

Type karne se pehle check karo:

- Kya running totals banane se pehle prices sort hue?
- Kya `pre` `pre[0] = 0` se shuru hota hai aur usme `n + 1` entries hain?
- Kya C++ aur Java me `pre` aur budgets 64-bit hain?
- Kya search "`b` se badi pehli value", phir minus 1 hai, "kam se kam `b` wali pehli value" nahi?
- Kya total se bada budget `n` deta hai, aur 0 ka budget 0?
- Kya output 1 string me banta hai aur ek baar print hota hai?

[[code-tabs]]

Saare 5 versions wahi 3 kaam karte hain. Wo prices sort karte hain. Wo aage 0 ke saath `pre` banaate hain, 64-bit numbers me. Phir har budget ke liye `pre[k] ≤ b` wala aakhri index dhoondhte hain: C++ `upper_bound` se, Python `bisect_right` se, aur Java, C aur JavaScript `mid` ko upar round karne wale haath ke loop se. JavaScript me sums 10^14 se neeche aur budgets 10^15 se neeche rehte hain, dono 2^53 se kaafi neeche, to normal numbers exact hain; prices ek `Float64Array` me jaate hain, jiska `sort` numbers compare karta hai, strings nahi.

## Jaancho aur seekho

Chalo Python version ko sample 2 par dekhte hain: prices `7 3 9` aur budgets `2 18 20`.

[[visual:basket-dry-run]]

Sort ke baad prices 3, 7, 9 hain. Pehla loop `pre[1] = 3`, `pre[2] = 10` aur `pre[3] = 19` banata hai. Phir budgets. 2 ke liye, 2 se badi pehli entry `pre[1] = 3` hai, index 1 par, to `k = 0`. 18 ke liye, 18 se badi pehli entry `pre[3] = 19` hai, index 3 par, to `k = 2`. 20 ke liye koi entry 20 se badi nahi, to `bisect_right` 4 deta hai, `pre` ki length, aur `k = 3`.

Edge cases haath se:

- Prices `5 5 5`, budget 10: `pre = 0 5 10 15`, 10 se badi pehli entry index 3 par hai, `k = 2`. `lower_bound` version 1 print karta hai.
- Prices `5 5 5`, budget 15: `k = 3`, saare items, kuch nahi bachta.
- Koi bhi prices, budget 0: 0 se badi pehli entry `pre[1]` hai, to `k = 0`.
- 10^9 price ka 1 item, budget 10^9: jawab 1, phir se exact match.
- 10^9 price ke 3 items, budget 3 · 10^9: jawab 3. `int` prefix array me `pre[3]` ghoom kar negative ho chuka hai.

Phir subset brute force ke against stress test, jo greedy claim bilkul use nahi karta. Agar claim galat hota, to ye test use pakad leta:

```
for i in $(seq 1 300); do
  echo "$i 0 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Saare 300 match hue. Chhota generator lagbhag 3 me se 1 budget ko theek running total ke barabar banata hai, aur kai doosron ko running total se 1 neeche ya 1 upar. Yahi wo budgets hain jo 2 blocks ki seema par baithte hain, jahan off-by-one galtiyaan rehti hain.

> **Note:** Jab solution sorted array par search use kare, random stress test wo 1 case chhod sakta hai jo maayne rakhta hai: aisi value jo theek array me hai. Apne generator se aisi values jaan-boojh kar banwao.

**Time complexity:** sort ke liye O(`n log n`), prefix sums ke liye O(`n`), aur har budget ke liye O(`log n`): kul O(`n log n + q log n`).

**Space complexity:** sorted prices aur prefix array ke liye O(`n`).

Dilchasp baatein:

- **Greedy ko apna proof chahiye.** "Sabse sasta pehle" yahan sahi hai kyunki sirf ginti maayne rakhti hai aur `k` sabse chhoton ka sum kisi bhi `k` ka sabse chhota sum hai. Agar family ke liye items ki alag values hoti, to yahi greedy fail hota.
- **Positive numbers ke sorted array ke prefix sums strictly badhte hain.** Yahi unhe searchable banata hai. Yahi idea kai roopon me "kitne items fit hote hain" ka jawab deta hai.
- **`upper_bound` aur `lower_bound` sirf exact matches par alag hote hain.** To bug badi values wale random data par adrishya hai, aur haath se bane tests par saaf dikhta hai.

Humne kaise test kiya:

- Subset brute force ne 300 chhote inputs check kiye, jo greedy claim ko bhi check karta hai.
- Hidden tests me aise budgets hain jo theek running total ke barabar hain, 1 neeche aur 1 upar: ye `lower_bound` pakadte hain.
- Lambe prefixes ke saath 10^9 ke paas ke prices `int` prefix array pakadte hain.
- 10^5 budgets jo har ek saare 10^5 items cover karte hain, har budget wali walk pakadte hain.
- Unsorted input orders chhoota hua sort pakadte hain.

Aam galtiyaan:

- `upper_bound` (pehla `> b`) ki jagah `lower_bound` (pehla `≥ b`) use karna.
- Sort se pehle running totals banana, ya kabhi sort na karna.
- Prices ya running totals `int` me rakhna.
- Budget `int` me padhna: budgets 10^15 tak jaate hain.
- Har budget ke liye sorted list par chalna.
- Java me `Arrays.binarySearch` use karna aur negative result decode karna bhool jaana.

**Live contest me penalty dilane wali sabse sambhav galti: `upper_bound` ki jagah `lower_bound`.** Ye dono samples aur haath se try kiya lagbhag har random test pass karta hai, kyunki random budgets shaayad hi kabhi theek running total par padte hain. Hidden tests un par padte hain, aur verdict aise test par wrong answer aata hai jiske baare me tumne socha bhi nahi. Submit se pehle 1 aisa budget try karo jo running total ke barabar ho.

Is set ki related problems: `range-rainfall-queries` (problem A5, bahut saare sawaalon ke saath prefix sums) aur `pair-total-count` (problem A4).

Interview follow-ups:

- **Agar families bache hue paise bhi jaanna chahein to?** Wahi `k` ke liye ye `b - pre[k]` hai: har sawaal par 1 subtraction aur.
- **Agar har family ko pehle 1 chuna hua item `x` khareedna ho to?** `p_x` chukao, phir baaki items me se jitne `b - p_x` allow kare utne khareedo. `pos` ko sorted list me `x` ki 1-based jagah maano. `k` sabse saste doosre items ki cost `k < pos` par `pre[k]` hai, aur `k ≥ pos` par `pre[k + 1] - p_x`. Dono hisse `k` ke saath badhte hain, to 1 binary search ab bhi sabse bada `k` dhoondhta hai, aur jawab `k + 1` hai.
- **Agar sawaalon ke beech prices badlein to?** Har baar dobara sort karna har badlaav par O(`n log n`) hai. Price values par balanced tree ya Fenwick tree counts aur sums dono rakhta hai, aur un par O(`log` of the value range) me search deta hai.
- **Agar har item zyaada se zyaada do baar khareeda ja sake to?** Har price list me do baar daalo aur wahi tareeka `2n` prices par chalao. Greedy proof nahi badalta, aur sabse bada running total 2 · 10^14 ho jaata hai, ab bhi 64 bits ke kaafi andar.

**Revision card:** sort karo, 64 bits me `pre[0] = 0` ke saath `pre` banao, aur har budget ka jawab `upper_bound(pre, b) - 1` do, sabse bada `k` jiske liye `pre[k] ≤ b`. Greedy proof: kisi bhi `k` items ka `j`-th sabse chhota poori list ke `j`-th sabse chhote se kam nahi. O(`(n + q) log n`). Jaal: `lower_bound`, sort nahi, `int` sums, har budget par walk.

**Ek baar sort karo, ek baar jodo, aur har budget ke liye pehla bahut bada running total dhoondho: upper bound, phir 1 kadam peeche.**
