## Samasya

**`n` orders ek machine par ek-ek karke, bina break ke, sile jaate hain. Order `i` `t[i]` ghante leta hai, aur uske customer ko poora hone tak har ghante `w[i]` rupees kam lagte hain. Silaai ka wo kram chuno jo total discount `Σ w[i] × C[i]` ko sabse kam kare, jahan `C[i]` wo ghanta hai jab order `i` poora hota hai, aur wo total print karo.**

```text
Input          Output
3              1233
1 10 100
1 100 2
```

Pehle 10 ghante wala order, phir 1 ghante wala, phir 100 ghante wala silne se wo hour 10, 11 aur 111 par poore hote hain. Total `100 · 10 + 1 · 11 + 2 · 111 = 1233` hai, aur koi aur kram sasta nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye chhupe topic wali ladder problem hai. "Ek machine par jobs ka kram chuno" aur `n` `100000` tak ka matlab hai ki hum kram aazma nahi sakte; hume sort karne ka ek **niyam** chahiye. Aise niyam ko dhoondhne aur us par bharosa karne ka surakshit tareeka S5 ka **exchange argument** hai: kisi bhi plan me do padosi dekho aur poochho ki unhe swap karna kab madad karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Ek machine, **ek baar me ek order**, bina break, aadhe me rukna nahi. To plan bas orders ka ek permutation hai.
- Order apne aur apne se pehle ke har order ke **times ke jod** par poora hota hai.
- Order `i` ki keemat `w[i] × C[i]` hai: uska weight guna uska finish ghanta.
- Hume sabse kam **total** keemat chahiye.
- `100000` tak orders, `1000` tak times aur weights. Total lagbhag `5 · 10^15` tak ja sakta hai.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
long long leastFine(const vector<long long>& t, const vector<long long>& w);  // smallest total discount
```

### Input ke baare me sawaal

- Kya saare weights barabar ho sakte hain? **Haan.** Tab problem "finish times ka jod" hai, aur sabse chhote orders pehle jaane chahiye.
- Kya saare times barabar ho sakte hain? **Haan.** Tab sabse bade weights pehle jaane chahiye.
- Kya do orders ka `t / w` same ho sakta hai? **Haan.** Hum dekhenge ki unka kram maayne nahi rakhta.

### Output ke baare me sawaal

- Ek number? **Haan**, total.
- Kya ye 32 bits me aata hai? **Nahi.** 1000 ghante aur weight 1000 ke `100000` orders ke saath aakhri hour `10^8` par poora hota hai aur akele `10^11` ka padta hai. Total lagbhag `5 · 10^15` hai.
- Kya plan print karna hai? **Nahi**, sirf total.

### Speed ke baare me sawaal

- Kya har kram aazma sakte hain? `100000!` kram. **Nahi.**
- Kya subsets par DP sambhav hai? Sirf lagbhag 16 tak `n` ke liye: `2^n` subsets.
- Kya har baar saare ruke orders scan karke agla sabse accha order chun kar plan bana sakte hain? Ye `n^2 / 2 = 5 · 10^9` compares hai. **Bahut dheema.**
- To hume ek sort chahiye: `O(n log n)`.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
t = 1 10 100, w = 1 100 2   ->  1233
```

**Kyun ye example?** Ye doosra sample hai, aur do aasaan niyamon ko maar deta hai. "Sabse chhota pehle" 1 ghante wala order pehle rakhta hai aur `1 + 1100 + 222 = 1323` deta hai. "Sabse bada weight pehle" weight-100 wala order pehle rakhta hai, jo uske liye sahi hai, par phir 100 ghante wala order doosra rakhta hai: `1000 + 220 + 111 = 1331`. Sabse accha plan 1233 hai, to dono me se koi niyam jawab nahi.

```text
t = 3 1 2 4 2, w = 1 4 2 4 1   ->  59
```

**Kyun ye example?** Ye pehla sample hai. Isme paanch orders hain, ek barabari (`t / w = 1` wale do orders), aur ek saaf sabse accha kram. Ise hum neeche dry run ke liye use karte hain.

```text
t = 2 4 6 8, w = 1 2 3 4   ->  every order gives 130
```

**Kyun ye example?** Har order ka `t / w = 2` hai. Har plan same total deta hai, 130. Ye dikhata hai ki barabariyaan maayne nahi rakhtin, aur ye accha test hai ki barabari wala comparator crash ya loop nahi karta.

### Kaunsa auzaar, aur kyun

Clue hai "ek jod sabse kam karne ke liye jobs ka kram chuno". Jab plan ek permutation ho aur job ki keemat sirf usse pehle aane wale jobs par nirbhar ho, to **exchange argument** auzaar hai: do aise plans compare karo jo sirf do **padosiyon** ko swap karne me alag hain, aur wo shart dhoondho jisme swap madad kare. Agar wo shart sirf dono jobs ke beech ki tulna ho, to wo ek sort tay karti hai, aur sorted plan sabse accha hai. Ye S5 ka "exchange argument se prove kiya gaya greedy" auzaar hai, jisme sorting auzaar kaam karta hai.

### Brute force

Chhote `n` ke liye hum apne checker me kisi niyam par bharosa nahi karna chahte. To brute force **subsets par DP** hai, jo apne aap me exact hai:

```text
dp[empty] = 0
for each set S of orders, smallest first:
    T = sum of t over S            (the hour when the last order of S finishes)
    dp[S] = min over i in S of dp[S without i] + w[i] * T
answer = dp[all orders]
```

Idea: set `S` me jo bhi order **aakhir** me sila jaata hai wo theek hour `T` par poora hota hai, unke times ka jod, chahe baakiyon ka kram kuch bhi ho. Ye `O(2^n · n)` hai, `n ≤ 16` ke liye theek, aur hamara `brute.py` ise use karta hai. `n = 100000` ke liye bekaar.

Doosra dheema idea har baar saare ruke orders scan karke agla sabse accha order chunna hai. Niyam pata ho to ye sahi jawab deta hai, par `O(n^2)` hai: lagbhag `5 · 10^9` compares, aur hamare C++ version ko lagbhag 25 second lagte hain.

### Optimal

**Step 1: do padosiyon ko swap karo.** Koi bhi plan lo, aur usme ek doosre ke bagal ke do orders `i` aur `j`: `i` theek `j` se pehle. Maan lo `S` wo ghanta hai jab unse pehle ke orders poore hote hain. Tab:

- `i` pehle: `i` `S + t[i]` par poora, `j` `S + t[i] + t[j]` par;
- `j` pehle: `j` `S + t[j]` par poora, `i` `S + t[i] + t[j]` par.

Baaki har order dono plans me usi ghante par poora hota hai: pehle wale swap nahi dekhte, aur baad wale dono tarah `S + t[i] + t[j]` par shuru hote hain. To sirf in do ki keemat badalti hai. Unke jod hain:

```text
i first:  w[i] (S + t[i]) + w[j] (S + t[i] + t[j])
j first:  w[j] (S + t[j]) + w[i] (S + t[i] + t[j])
difference (i first) - (j first) = w[j] t[i] - w[i] t[j]
```

To `i` pehle kam se kam utna hi accha hai theek tab jab `w[j] · t[i] ≤ w[i] · t[j]`, jo yahi hai:

```text
t[i] / w[i]  ≤  t[j] / w[j]
```

Shabdon me: **discount ke har rupaye par kam ghante wala order pehle jaata hai.** `t / w` ko aise socho: "apni urgency ke har rupaye par tum doosron ko kitni der rukwaate ho".

**Step 2: padosiyon se poore plan tak.** Ab ek optimal plan lo. Agar kahin koi padosi pair sorted kram ke bahar hai (pehle ka `t / w` doosre se strictly bada), to unhe swap karne se total strictly chhota hota hai, jo optimal plan ke liye namumkin hai. To har optimal plan me ratios ek order se agle tak kabhi neeche nahi jaate: plan `t / w` se sorted hai. Aur `t / w` se sorted saare plans ka total same hai, kyunki wo sirf **barabariyon** ka kram alag rakhte hain, aur do barabar padosiyon ko swap karne se total `w[j] t[i] - w[i] t[j] = 0` badalta hai. Isliye `t / w` se sorted **koi bhi** plan optimal hai.

**Step 3: bina bhaag diye compare karo.** Hum `t / w` ko kabhi number ki tarah nahi nikalte. Ye tay karne ke liye ki `i` `j` se pehle jaaye, `t[i] · w[j]` ko `t[j] · w[i]` se compare karo. Ye `10^6` tak ke integers hain, har language me exact. 1000 tak values ke liye doubles bhi chalte, par cross products ki aadat rakhni chahiye: `10^9` tak values ke saath do alag ratios same double me round ho sakte hain.

**Step 4: jodo.** Sorted orders par ek ghadi ke saath chalo: ghadi me `t[i]` jodo, phir total me `w[i] · clock` jodo. Ghadi `10^8` tak aur har product `10^11` tak pahunchta hai, to dono ko 64 bits chahiye, aur total ko bhi.

```text
sort orders by t / w, comparing t[i] * w[j] < t[j] * w[i]
clock = 0; total = 0
for i in sorted order:
    clock += t[i]
    total += w[i] * clock
```

### Pehle sample ka haath se run

`t = 3 1 2 4 2`, `w = 1 4 2 4 1`. Ratios `t / w` `3, 0.25, 1, 1, 2` hain.

```text
sorted: order 1 (0.25), order 2 (1), order 3 (1), order 4 (2), order 0 (3)
order 1: clock = 1   total = 0 + 4 * 1 = 4
order 2: clock = 3   total = 4 + 2 * 3 = 10
order 3: clock = 7   total = 10 + 4 * 7 = 38
order 4: clock = 9   total = 38 + 1 * 9 = 47
order 0: clock = 12  total = 47 + 1 * 12 = 59
```

Agar orders 2 aur 3 swap hote (unka ratio same hai), to ghadi `1, 5, 7, 9, 12` chalti aur total `4 + 20 + 14 + 9 + 12 = 59`: same, jaisa Step 2 ne vaada kiya.

### Doosre sample ke saare chhah plans

Sirf teen orders ke saath hum har plan seedhe list kar sakte hain. Orders 0, 1, 2 hain, `t = 1 10 100` aur `w = 1 100 2` ke saath:

```text
plan      finish hours     total
0 1 2     1, 11, 111       1 + 1100 + 222 = 1323
0 2 1     1, 101, 111      1 + 202 + 11100 = 11303
1 0 2     10, 11, 111      1000 + 11 + 222 = 1233   <- best
1 2 0     10, 110, 111     1000 + 220 + 111 = 1331
2 0 1     100, 101, 111    200 + 101 + 11100 = 11401
2 1 0     100, 110, 111    200 + 11000 + 111 = 11311
```

Ratios `t / w = 1, 0.1, 50` hain, to sorted plan `1 0 2` hai, sabse accha. Table ye bhi dikhati hai ki acche aur bure plans me kitna bada farak ho sakta hai: sabse bura plan lagbhag das guna mehnga hai. Weight-100 wale order ko 100 ghante wale order ke peeche rakhna tabaahi hai.

### Wrong turns

**Wrong turn 1: sabse chhota pehle.** Jab har weight same ho to ye sahi niyam hai, aur ye mashhoor niyam hai, to lubhaavna hai. Alag weights ke saath ye fail hota hai: doosre sample me ye 1233 ki jagah 1323 deta hai. Seekh ladder lesson ke worked example 1 wali hai: greedy niyam par bharosa karne se pehle use chhote cases par brute force ke against test karo.

**Wrong turn 2: sabse bada weight pehle.** Jab har time same ho to ye sahi niyam hai. Alag times ke saath, thode bade weight wala bahut lamba order pehle jaata hai aur sabko rukwaata hai: doosre sample me 1331.

**Wrong turn 3: andaaze se "dono ka mel".** Kuch learners "`t - w` se sort" ya "`t` se, barabari me `w` se" aazmate hain. Exchange argument theek batata hai ki sahi mel kya hai: ratio. Andaaze se bana niyam aasaan cases par aksar ratio se mel khaata hai aur kuch par fail hota hai. Subset DP inhe jaldi pakadta hai.

Udaharan ke liye, "`t - w` se sort" `t = 1 4` aur `w = 3 9` wale do orders par fail hota hai. Farak `-2` aur `-5` hain, to ye doosra order pehle rakhta hai aur `9 · 4 + 3 · 5 = 51` deta hai. Ratios `1/3` aur `4/9` hain, to pehla order pehle jaana chahiye: `3 · 1 + 9 · 5 = 48`.

**Wrong turn 4: `int` total.** Total `5 · 10^15` tak pahunchta hai. Java me `int` total chupchaap ghoom jaata hai. Product `w[i] · clock` ko bhi 64 bits chahiye, kyunki akeli ghadi `10^8` tak pahunchti hai.

**Wrong turn 5: selection loop.** Niyam pata ho to "ruke orders me sabse chhota ratio baar-baar chuno" sahi hai par `O(n^2)` hai. Sort yahi `O(n log n)` me karta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya comparator `t[i] * w[j] < t[j] * w[i]` hai, chhota hone par `i` pehle? Haan.
- Kya comparator strict "less than" hai, taaki barabar ratios barabar compare hon? Haan. Barabar items ke liye true lautane wala comparator `std::sort` tod deta hai.
- Kya cost jodne se **pehle** ghadi badhti hai? Haan: order apne silaai ke ghanton ka bhi bhugtan karta hai.
- Kya ghadi, product aur total 64-bit hain? Haan.

Languages par kuch baatein:

- **C++**: lambda ke saath index array sort karo. Products zyada se zyada `10^6` hain, par operands phir bhi `long long` hain.
- **Java**: indexes ka `Integer[]`, `Arrays.sort` aur cross products par `Long.compare`.
- **Python**: `functools.cmp_to_key` cross-product tulna ko sort key bana deta hai. Is tarah `100000` items sort karna ek second se kaafi kam leta hai.
- **C**: `qsort` aise comparator ke saath jo arrays global pointers se padhe.
- **JavaScript**: comparator `t[i] * w[j] - t[j] * w[i]` lautata hai, ek exact chhota number. Total limits ke paas sirf siddhant me `2^53` paar karta hai (wo lagbhag `5 · 10^15` se neeche rehta hai), par reference surakshit rehne ke liye use `BigInt` me rakhta hai.

[[code-tabs]]

Code ek sort aur ek loop hai. Saari soch comparator me hai, aur comparator seedha do line ke exchange argument se aata hai.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: sorted kram me orders, ghadi ka chalna, aur har customer ka discount judna.

[[visual:tailor-orders-dry-run]]

### Time complexity kya hai?

Sort `O(n log n)` comparisons hai, har ek `O(1)`. Loop `O(n)` hai. **Time complexity** `O(n log n)` hai: `n = 100000` par lagbhag `1.7 · 10^6` comparisons, selection loop ke `5 · 10^9` aur saare kram aazmane ke `100000!` ke against.

### Space complexity kya hai?

Index array ke liye `O(n)`.

### Exchange argument kaafi kyun hai

Ek fikr: humne sirf **padosi** swaps dekhe. Kya koi plan sirf bade badlav se haar sakta hai, kabhi ek swap se nahi? Nahi. Step 2 dikhata hai ki jo bhi plan sorted nahi, usme ek kram se bahar padosi pair hai, aur use swap karna strictly madad karta hai. Ise dohraana theek bubble sort hai: har swap total kam karta hai, aur ye sorted plan par khatam hota hai. To sorted total **kisi bhi** plan ke total se zyada nahi. Exchange proofs ka yahi aam shape hai, aur yaad rakhne layak hai: "local swaps sorted plan tak le jaate hain, aur har swap keemat ghatata hai ya waisi rakhta hai".

### Code ko ek baar phir padho

Comparator ki disha dekho. `i` tab pehle aana chahiye jab `t[i] · w[j] < t[j] · w[i]`. Ise ulta likhna aasaan hai, aur tab plan sabse bade ratio se sabse chhote tak sorted hota hai: **sabse bura** kram. Pehla sample ise turant pakadta hai: wo 59 se bahut bada number print karega.

Ghadi wali line cost wali line se pehle aati hai. Agar tum pehle cost jodo aur baad me time, to har order sirf apne se pehle ke orders ka bhugtan karta hai, apni silaai ka nahi, aur total theek `Σ w[i] · t[i]` kam aata hai.

### Subset DP, do orders par haath se

Brute force ek chhote haath ke run ka haqdaar hai, kyunki jo checker tum na samjho wo checker nahi. `t = 100 1` aur `w = 2 1` lo.

```text
dp[{}]      = 0
dp[{0}]     = dp[{}] + w[0] * 100 = 200          (order 0 alone ends at hour 100)
dp[{1}]     = dp[{}] + w[1] * 1   = 1
dp[{0, 1}]  = min( dp[{1}] + w[0] * 101,          (order 0 last, ends at 101)
                   dp[{0}] + w[1] * 101 )         (order 1 last, ends at 101)
            = min(1 + 202, 200 + 101) = 203
```

Set `{0, 1}` hamesha hour 101 par khatam hota hai, chahe aakhri koi bhi ho. DP sirf poochhta hai "aakhri kaun hai?", aur set ka baaki hissa pehle hal ho chuka hai. Jawab 203 ratio niyam se milta hai: `100 / 2 = 50` ke against `1 / 1 = 1`, to order 1 pehle jaata hai.

### Dheema idea sach me dheema kyun hai

Selection loop `n` rounds karta hai, aur round `k` `n - k` ruke orders har ek par ek guna ke saath scan karta hai: `n = 100000` par `n^2 / 2 = 5 · 10^9` guna aur compares. Hamare C++ version ko lagbhag 25 second lagte hain. Sort ko `n log2 n`, lagbhag `1.7 · 10^6`, comparisons chahiye: hazaaron guna kam.

### Keemat ki ek tasveer

Total dekhne ka ek accha tareeka hai. x-axis par time banao, 0 se aakhri finish ghante tak. Har pal ke upar, un saare orders ke weights rakho jo **abhi poore nahi hue**. Hour 0 par oonchai `Σ w` hai, aur har baar jab order poora hota hai, oonchai uske weight jitni girti hai. Is seedhi ke neeche ka area theek total discount hai, kyunki har order oonchai `w[i]` aur lambai `C[i]` ki ek patti jodta hai.

Ab har order chaudai `t[i]` (uske silaai time) ka ek block hai jisme oonchai same rehti hai, aur uske ant me oonchai `w[i]` girti hai. Area chhota karne ke liye hum chahte hain ki oonchai shuru me jitna jaldi ho sake gire. Order `t[i]` ghanton ki keemat par `w[i]` ki giravat "khareedta" hai, to sabse accha sauda har ghante sabse badi giravat hai, `w / t`, jo sabse chhote `t / w` ke barabar hai. Exchange argument is tasveer ko theek prove karta hai.

### Dilchasp observations

- Saare weights barabar hon to niyam "sabse chhota pehle" ban jaata hai, aur saare times barabar hon to "sabse bada weight pehle". Ratio niyam dono mashhoor niyamon ko khaas cases ki tarah rakhta hai.
- Niyam shuru ke ghante `S` par nirbhar nahi: farak `w[j] t[i] - w[i] t[j]` me koi `S` nahi. Isiliye ek sort chalta hai. Agar keemat `S` par nirbhar hoti (jaise deadlines), to do jobs ka kram is par nirbhar ho sakta tha ki wo kab shuru hote hain, aur saada sort kaafi nahi hota.
- Jawab bina loop ke likha ja sakta hai: `Σ over pairs (i before j) of w[j] · t[i] + Σ w[i] · t[i]`. Har order apne time ka aur apne se pehle ke saare orders ke times ka bhugtan karta hai.
- Saare weights dugne karne se jawab dugna hota hai aur sabse accha plan nahi badalta. Plan sirf ratios par nirbhar hai.
- Naya order jodna total ko kabhi chhota nahi karta, aur naye order ki sabse acchi jagah bas wahi hai jahan uska ratio sorted list me baithe. To agar kaam shuru hone se pehle orders aate rahein, Master ji har ek ko dobara sort karne ki jagah sorted list me daal sakte hain.

### Har language me comparators aur barabariyaan

Niyam me kai barabariyaan hain, to comparator ko barabariyaan theek se sambhaalni chahiye.

- **C++** `std::sort` ko **strict weak order** chahiye: `comp(a, a)` false hona chahiye, aur agar na `comp(a, b)` sach ho na `comp(b, a)`, to dono "barabar" hain. Hamara lambda `<` use karta hai, to barabar ratios barabar hain, aur ye sahi hai. `<=` likhna ye niyam todta hai, aur `std::sort` tab array ke bahar padh sakta hai ya bahut der loop kar sakta hai.
- **Java** objects par `Arrays.sort` stable merge sort hai. `Long.compare` barabari par 0 lautata hai, jo theek hai.
- **Python** `sorted` stable hai; -1, 0 ya 1 lautane wale function ke saath `cmp_to_key` theek hai.
- **JavaScript** numeric comparator ke saath `sort` modern engines me stable hai, aur barabari par 0 lautana theek hai.

Kyunki har barabari same total deti hai, stability yahan jawab nahi badalti; ye sirf ye badalti hai ki kai optimal plans me se kaunsa chuna jaata hai.

### Kisi bhi jawab ke tez checks

- Jawab kam se kam `Σ w[i] · t[i]` hai, kyunki har order kam se kam apni silaai ka bhugtan karta hai.
- Jawab kisi bhi khaas plan ke total se zyada nahi, jaise input kram.
- Agar saare ratios barabar hain, to har plan same total deta hai; use input kram ke liye nikalo aur compare karo.
- `n ≤ 16` ke liye subset DP se compare karo. Wo niyam use nahi karta, to wo use sach me test karta hai.

### Hamare anti tests kaise bane hain

- **Random values, `n = 100000`**: selection loop ke against, jise `5 · 10^9` compares chahiye.
- **Jaal wala mel**: aadhe orders lambe aur bade weights ke, aadhe chhote aur bahut chhote weights ke. Sabse-chhota-pehle aur sabse-bada-weight-pehle dono baar-baar galat chunte hain.
- **1000 ke paas values**: sabse bade totals, lagbhag `5 · 10^15`, `int` totals ke against.
- Same ratio ki **kai barabariyaan**: barabar items par gadbad karne wale comparators ke against.

### Apna code kaise test karo

Subset DP likho (ye chhota hai) aur `n` 1 se 12 aur values 1 se 9 wale hazaaron random tests par compare karo. Chhoti values barabariyon ko aam banati hain aur galat niyamon ko bhi aksar fail karti hain. Phir speed ke liye ek bada test aur overflow ke liye saari values 1000 wala ek test chalao.

### Aam galtiyan

Inme se zyaadatar niyam andaaze se chunne se aati hain.

- Sabse chhota pehle, ya sabse bada weight pehle.
- `t - w` jaisa niyam jiska koi proof nahi.
- Galat disha me sort karna.
- Ghadi badhne se pehle cost jodna.
- Ghadi, product ya total ke liye `int`.
- C++ me aisa comparator jo barabar ratios par "true" kahe.
- Selection loop: sahi, par `O(n^2)`.
- `t[i] / w[i]` ko integer division se compare karna, jo `1 / 3` aur `2 / 5` ko same 0 bana deta hai.

### Hamare tests ke edge cases

Ek order, do orders jahan chhota jeetta hai, do barabar orders, sabse badi aur sabse chhoti values, saare ratios barabar, barabar weights (sabse chhota pehle sahi hai), barabar times (sabse bada weight pehle sahi hai), bahut bade weight wala lamba order jo pehle jaana chahiye, 1 ke bahut paas ratios, do tarah ki barabariyaan, random kai barabariyaan, jaal wale mel, aur `5 · 10^15` ke paas totals.

### Asli duniya me ye kahan dikhta hai

Har wo queue jahan intezaar ki keemat ho aise kaam karti hai: aspataal jo alag urgency aur alag ilaaj time wale mareezon ka ilaaj kare, CPU jo alag priority wale jobs chalaaye, printer ki dukaan jahan kuch customers speed ke paise dete hain. Ratio niyam (scheduling ki kitaabon me ise weighted shortest processing time rule kehte hain) sabse accha kram hai jab bhi jobs ek-ek karke chalein, roke na ja sakein, aur sab shuru me taiyaar hon.

Master ji ki dukaan ke paas, shaadi ke season se pehle dhobi, Diwali se pehle cake orders wali bakery, ya alag-alag keemat ke phones wali mobile repair shop socho. Har ek ek baar me ek kaam karta hai, aur har customer ke sabr ki alag keemat hai. "Urgency ke har rupaye par kaam ke ghante" se sort karna wo plan hai jo rupaye me naapi gayi kul shikaayat ko sabse kam rakhta hai.

### Interview follow-ups

- "Orders alag ghanton par aate hain." Ab do jobs ka kram is par nirbhar hai ki wo kab available hain, aur problem bahut mushkil ho jaati hai (aam taur par NP-hard). "Aa chuke orders me sabse accha ratio" jaise heuristics aam hain, par hamesha optimal nahi.
- "Master ji order rok kar baad me laut sakte hain." Saare orders hour 0 par taiyaar hon to yahan rokna kabhi madad nahi karta: exchange argument phir wahi plan deta hai.
- "Do machines." Aam taur par ye bhi bahut mushkil; ratio kram ek accha heuristic hai ki kaunsa order us machine ko do jo pehle khaali ho.
- "Plan print karo." Sorted indexes print karo. Barabariyon me unke beech koi bhi kram theek hai.
- "Jod ki jagah sabse bada discount sabse kam karo." Alag problem: jawab par binary search, ya alag exchange niyam.

**Reflection: sort karne ka niyam dhoondhne ke liye kisi bhi plan me do padosi swap karo aur likho ki keemat kaise badalti hai. Yahan badlav `w[j] · t[i] - w[i] · t[j]` hai, to `t / w` se sort karna (cross products se compare karke) optimal hai, aur dono mashhoor saade niyam iske khaas cases hain.**
