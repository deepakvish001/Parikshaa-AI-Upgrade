## Samasya

**Shelf par rakhe parcels ke weights `w[1..n]` diye hain. `k` sabse halke chuno (barabar weight par chhoti position halki ginti hai) aur unki positions badhte order me print karo.**

```
Input:
7 4
12 5 9 5 20 9 7

Output:
2 3 4 7
```

Sabse halke se upar ki taraf parcels ye hain: position 2 par weight 5, position 4 par weight 5, position 7 par weight 7, position 3 par weight 9, position 6 par weight 9, aur aage. Van inme se pehle 4 leti hai: positions 2, 4, 7 aur 3. Loader unhe shelf ke order me chahta hai: `2 3 4 7`.

## Samasya samjho

Turant code par mat koodo. Ye problem 1 jawab me 2 alag orders maangti hai, aur zyaadatar galtiyan inhe milaane se aati hain.

- **Chunaav weight order use karta hai.** Kaunse parcels van par jaayenge ye sirf is par tika hai ki wo kitne halke hain: `k` sabse halke.
- **Tie ka niyam position order use karta hai.** Jab 2 parcels ka weight same ho, to chhoti position wala halka gina jaata hai. To "sabse halka" ka asli matlab hai "(weight, position) se sabse chhota".
- **Printing phir se position order use karti hai.** Chuni gayi positions sabse chhoti se sabse badi tak print hoti hain, sabse halke se sabse bhaari tak nahi.
- **Jawab positions hai, weights nahi.** Hum print karte hain ki parcels kahan khade hain, `2 3 4 7`, kabhi weights `5 5 7 9` nahi.

Ye raha Sample 1 ek table me:

| position | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| weight | 12 | 5 | 9 | 5 | 20 | 9 | 7 |
| chuna? | nahi | haan | haan | haan | nahi | nahi | haan |

Dilchasp jagah weight 9 hai. 2 parcels 9 ke hain, positions 3 aur 6 par, aur pehle 3 ke baad van me sirf 1 aur parcel ki jagah hai. Tie ka niyam seat position 3 ko deta hai. Tie ke niyam ke bina jawab unique nahi hota.

**Statement tie ka niyam tay hi kyun karta hai?** Kyunki judge tumhara output 1 expected output se, character-dar-character, milaata hai. Agar 2 alag parcel sets dono "4 sabse halke" hote, to problem ko ek special checker chahiye hota jo dono maan le. "Chhoti position halki ginti hai" jaisa tie ka niyam jawab ko unique banata hai, aur kahani me bhi theek hai: shelf ki shuruaat ke paas wala parcel, jahan se loader chalna shuru karta hai, pehle jaata hai. Jab bhi "sabse achhe `k` chuno" wali problem padho, to sabse pehle uska tie ka niyam dhoondho, kyunki wahi batata hai ki tumhare sort ki doosri key kya honi chahiye.

> **Note:** Interview me code likhne se pehle 3 orders likh lo: "weight se chuno, tie position se todo, position se print karo". Ise bol dene se saaf ho jaata hai ki akela ek sort tumhe output nahi de sakta.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and w[1..n] -> find the k smallest (weight, position) pairs -> print their positions in increasing order
```

### Input ke sawaal

- Kitne parcels? **1 se 10^5 tak.**
- Van kitne leti hai? **1 se `n` tak.** To `k = n` ho sakta hai: tab har parcel jaata hai.
- Parcel kitna bhaari? **1 se 10^9 grams tak.** Ye 32-bit `int` me aata hai, par Java ki ek trick ke liye aage 64 bits chahiye.
- Positions 0-based hain ya 1-based? **1-based.** Pehla parcel position 1 par hai.
- Kya weights repeat ho sakte hain? **Haan,** aur barabar weights ke beech tie ka niyam faisla karta hai.

### Output ke sawaal

- Kitne numbers? **Theek `k`, 1 line me.**
- Kis order me? **Badhti position.**
- Kya jawab unique hai? **Haan,** tie ke niyam ki wajah se.
- Kya line khaali ho sakti hai? **Nahi,** kyunki `k ≥ 1`.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** Sample 1, `n = 7`, `k = 4`, weights `12 5 9 5 20 9 7` → `2 3 4 7`.

**Kyun ye example?** Isme ek tie hai jo maayne nahi rakhta (weight 5 ke 2 parcels dono liye jaate hain) aur ek jo rakhta hai (weight 9 ke 2 parcels me se sirf 1 fit hota hai). Chuni gayi positions weight order me `2 4 7 3` hain, jo sorted nahi, to ye printing order bhi test karta hai.

**Example 2:** `n = 3`, `k = 3`, weights `30 10 20` → `1 2 3`.

**Kyun ye example?** Van sab kuch le leti hai. Weight order `2 3 1` hota, par output shelf order me saari positions hai. Jo hal weight order me print karta hai wo turant fail hota hai.

**Example 3:** `n = 5`, `k = 2`, weights `4 4 4 4 4` → `1 2`.

**Kyun ye example?** Har weight same hai, to akela tie ka niyam faisla karta hai. Ye "chhoti position halki ginti hai" ka sabse shuddh test hai.

**Example 4:** `n = 6`, `k = 4`, weights `3 1 3 1 3 1` → `1 2 4 6`.

**Kyun ye example?** Weight 1 ke 3 parcels liye jaate hain, aur phir cut 3 barabar weights ke group ke andar padta hai. Weight 3 ke 3 parcels me se sirf 1 fit hota hai, aur wo position 1 hona chahiye, shelf par pehla.

Chalo index 0 se shuru karte hain aur Example 1 haath se karte hain. Har parcel ko ek pair (weight, position) ki tarah likhte hain:

```
(12, 1) (5, 2) (9, 3) (5, 4) (20, 5) (9, 6) (7, 7)
```

Ab pairs ko order me rakho, halke pehle, aur barabar weight par chhoti position pehle:

```
(5, 2) (5, 4) (7, 7) (9, 3) (9, 6) (12, 1) (20, 5)
```

Pehle `k = 4` pairs chune gaye parcels hain: positions `2, 4, 7, 3`. Badhte order me: `2 3 4 7`.

Observations:

- **Pairs theek usi order me compare hote hain jo hume chahiye.** Pairs compare karte waqt pehle hisse faisla karte hain, aur sirf tie par doosre hisse. Ye "pehle weight, phir position" hai, tie ka niyam, bina extra code ke.
- **Sort ke baad pehle `k` pairs hi jawab ka set hain.** Har chuna gaya parcel pair order me har doosre parcel se pehle aata hai.
- **Positions ko weights ke saath safar karna hoga.** Agar sirf weights sort karein, to `5 5 7 9 9 12 20` milta hai aur koi andaaza nahi ki kaun kahan khada tha.
- **Chuni gayi positions weight order me nikalti hain.** Ek doosra kadam unhe wapas shelf order me laana chahiye.

**Pehle ek galat raasta.** Ek jaldi wala idea: "`k`-th sabse halke parcel ka weight dhoondho, use `t` kaho, phir shelf par chalo aur har wo parcel print karo jiska weight zyada se zyada `t` hai". Example 1 par `t = 9`, aur chalna positions `2 3 4 6 7` print karta hai. **Lekin ye galat jawab hai!** Ye 4 ki van ke liye 5 parcels hain. Weight 9 ke dono parcels test `w ≤ 9` paas karte hain, par sirf 1 fit hota hai. **Seekh: value par threshold tie nahi tod sakta. Jab barabar values cut se bant jaayein, to tumhe doosri key, position, comparison ka hissa banani hogi.**

Threshold ko bachaya ja sakta hai: weight `< t` wale har parcel ko lo, aur phir weight `= t` wale sirf pehle kuch parcels shelf order me, jitne abhi chahiye. Ye chalta hai aur theek hal hai, par bachi seats ki ginti galat karna aasan hai. Chalo ise Example 1 par aazma kar hisaab dekhte hain. `t = 9`. 9 se halke parcels positions 2, 4 aur 7 par hain: ye 3 parcels hain, to weight 9 ke liye `k - 3 = 1` seat bachti hai. Shelf par chalte hue weight 9 ka pehla parcel position 3 par hai, to seat use milti hai, aur position 6 ko nahi. Jawab phir se `2 3 4 7` hai. Is tareeke ko 3 passes aur 2 counters chahiye, aur "bachi seats" me ek off-by-one chupchaap 1 parcel zyada ya kam load kar deta hai. Pairs sort karna wahi baat bina special case ke kehta hai.

### Brute force

Sabse seedha sahi idea definition ke peeche chalta hai. Parcel theek tab chuna jaata hai jab (weight, position) order me usse pehle `k` se kam parcels aate hain. To har parcel ke liye unhe gino:

```
for each position i from 1 to n:
    before = 0
    for each position j from 1 to n:
        if w[j] < w[i] or (w[j] == w[i] and j < i): before += 1
    if before < k: print i
```

Ye saaf sahi hai, aur positions muft me badhte order me print bhi karta hai, kyunki bahar ka loop shelf par chalta hai.

Ye kitna dheema hai? Andar ka loop `n` parcels me se har ek ke liye `n` baar chalta hai, yaani `n²` steps. `n = 10^5` par ye `10^10` comparisons hain. Hamare tests me C++ version 1 second ki limit ke against 20 seconds se zyada chalta hai. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Har parcel khud ko har doosre parcel se compare karta hai. Par "pair order me mujhse pehle kitne parcels" bas pairs ki sorted list me parcel ki jagah hai. Ek sort saari jagahen ek saath nikaal deta hai.

### Optimal

Pairs ek baar sort karo, phir printing order theek karo.

**Step 1: pairs banao.** 1 se `n` tak har position `i` ke liye pair `(w[i], i)` banao.

**Step 2: pairs sort karo.** Halke pehle, aur barabar weight par chhoti position pehle. C++ aur Python me pairs ya tuples sort karna default se theek yahi karta hai.

**Step 3: chuni gayi positions mark karo.** Pehle `k` pairs ke liye `take[position] = true` set karo.

**Step 4: shelf par chalo.** `p` 1 se `n` tak, agar `take[p]` true hai, to `p` print karo. Ye chuni gayi positions badhte order me print karta hai, kyunki hum positions badhte order me dekhte hain.

Chalo code ki nazar se Example 1 phir chalate hain. Sort ke baad pehle 4 pairs positions 2, 4, 7, 3 dete hain:

| j | pair | mark |
|---|---|---|
| 0 | (5, 2) | take[2] |
| 1 | (5, 4) | take[4] |
| 2 | (7, 7) | take[7] |
| 3 | (9, 3) | take[3] |

Phir positions 1 se 7 par chalna `take` ko 2, 3, 4 aur 7 par true paata hai, aur `2 3 4 7` print karta hai.

Aur Example 4, `3 1 3 1 3 1` ke saath `k = 4`. Order me pairs `(1, 2) (1, 4) (1, 6) (3, 1) (3, 3) (3, 5)` hain. Pehle 4 positions 2, 4, 6 aur 1 mark karte hain. Chalna `1 2 4 6` print karta hai. Cut `(3, 1)` aur `(3, 3)` ke beech pada, aur pair order ne position 1 ko bina kisi extra niyam ke sahi taraf rakha.

**Pairs ki jagah stable sort ho to?** Sort **stable** hota hai jab barabar items apna original order rakhte hain. Agar tum positions `1, 2, ..., n` se shelf order me shuru karo aur unhe sirf weight se **stably** sort karo, to barabar weights shelf order me rehte hain, to chhoti position pehle aati hai: theek tie ka niyam. Python ka `sorted` stable hai, to `sorted(range(n), key=lambda i: w[i])` sahi jawab hai. C++ me `stable_sort` hai, aur Java ka objects ka sort bhi stable hai. Ye valid design hai, par ye sort ki ek property par tika hai jo language ya function badalte waqt bhoolna aasan hai. Position ko pair ke andar rakhne se tie ka niyam data me hi dikhta hai, aur tab koi bhi sort, stable ho ya nahi, wahi result deta hai. Interview me dono theek hain agar tum bata do ki kis property par bharosa kar rahe ho.

**Doosre sort ki jagah mark-and-walk kyun?** Dono chalte hain. `k` chuni gayi positions jama karke sort karna `O(k log k)` leta hai. Mark karke chalna `O(n)` leta hai aur koi comparison nahi chahiye, kyunki positions 1 se `n` tak chhote poore numbers hain: position se indexed boolean array ek chhota sa counting sort hai. Hum `n` pairs to sort kar hi rahe hain, isliye dono me total `O(n log n)` rehta hai. Hum chalna use karte hain kyunki ye simple hai aur loader ke shelf par chalne se mel khaata hai.

**C++.**

```cpp
vector<pair<long long, int>> pairs(n);
for (int i = 0; i < n; i++) {
    cin >> pairs[i].first;
    pairs[i].second = i + 1;
}
sort(pairs.begin(), pairs.end());
vector<char> take(n + 1, 0);
for (int j = 0; j < k; j++) take[pairs[j].second] = 1;
for (int p = 1; p <= n; p++)
    if (take[p]) { /* print p */ }
```

`pair` par `std::sort` pair ka apna `<` use karta hai, jo `first` aur phir `second` compare karta hai. Yahi tie ka niyam hai. Kyunki saari positions alag hain, koi 2 pairs kabhi barabar nahi hote, to farak nahi padta ki `std::sort` stable nahi hai: order poori tarah tay hai.

**Java.**

```java
final long M = 200001;
long[] code = new long[n];
for (int i = 0; i < n; i++) code[i] = in.nextLong() * M + (i + 1);
Arrays.sort(code);
boolean[] take = new boolean[n + 1];
for (int j = 0; j < k; j++) take[(int) (code[j] % M)] = true;
for (int p = 1; p <= n; p++)
    if (take[p]) { /* print p */ }
```

Java me 2 numbers ka koi built-in pair nahi jo fast sort ho. To hum har parcel ko 1 `long` me pack karte hain: `weight * M + position`, jahan `M` kisi bhi position se bada hai. Bhaari parcel ko bada code milta hai, kyunki weight wala hissa kam se kam `M` badhta hai jabki position wala hissa `M` se neeche rehta hai. Barabar weight par badi position ko bada code milta hai. To codes sort karna pairs sort karne jaisa hi hai. Position `code % M` se wapas aati hai. Sabse bada code lagbhag `10^9 · 2 · 10^5 = 2 · 10^14` hai, `long` ki limit lagbhag `9.2 · 10^18` se bahut neeche, par `int` ki limit se bahut upar, to `in.nextLong() * M` ek `long` multiplication hona chahiye.

> **Note:** Java me `long[]` par `Arrays.sort` primitives ko bina boxing ke sort karta hai aur fast hai. Positions ke `Integer[]` ko `(p, q) -> w[p] - w[q]` jaise comparator se sort karna bhi chalta hai, kyunki Java me objects ka sort stable hai, par har element ek boxed object hai aur sort kai guna dheema hai. `10^5` parcels par dono pass hote hain; bade inputs par `long` encoding surakshit aadat hai.

**Doosra galat raasta.** C++ me ek natural shortcut hai positions ki list ko sirf weight wale comparator se sort karna: `sort(idx.begin(), idx.end(), [&](int p, int q) { return w[p] < w[q]; })`. Ye compile hota hai, aur Sample 1 par sahi jawab bhi de sakta hai. **Lekin ye galat jawab hai** ties wale bahut se inputs par! `std::sort` stable nahi hai: barabar weight wali positions me wo position 6 ko position 3 se pehle rakh sakta hai. Jab cut aise group ke andar pade, to van ko galat parcel milta hai. Hamare tests me ek case hai jisme `k - 1` parcels weight 1 ke aur baaki sab weight 2 ke hain, aur wahan shortcut pehle ki jagah weight 2 ka koi random parcel load karta hai. **Seekh: agar tumhara comparator ties tay nahi karta, to tumhare sort ki stability unhe tay karti hai. Tie-break comparison me rakho (`w[p] < w[q] || (w[p] == w[q] && p < q)`), ya `stable_sort` use karo, aur use kabhi kismat par mat chhodo.**

**Ye sahi kyun hai?** Sort ke baad pair number `j` (0 se ginte hue) se pehle (weight, position) order me theek `j` pairs hote hain. To pehle `k` pairs theek wahi parcels hain jinse pehle `k` se kam parcels hain, jo "chuna gaya" ki wahi definition hai jo brute force use karta hai. Phir chalna har chuni gayi position ek baar, badhte order me, print karta hai.

**Complexity ke dabbe.** Brute force `O(n²)` hai. Pairs sort karna `O(n log n)` hai, aur marking aur chalna `O(n)` jodte hain. Kya ye `O(n)` ho sakta hai? Poora sort kiye bina `k` sabse chhote items dhoondhna selection algorithm (C++ me `nth_element`) se mumkin hai, jo average me `O(n)` hai; ise follow-ups me dekhte hain. Counting sort nahi chalega, kyunki weights `10^9` tak jaate hain. `n = 10^5` ke liye `n log n` lagbhag `1.7 · 10^6` steps hai, jo fast hai.

## Code likho

Agar upar ki pair table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya har pair **1-based** position `i + 1` le chalta hai, `i` nahi?
- Kya sort pehle weight aur doosre position compare karta hai?
- Kya theek `k` pairs mark hote hain, `j` 0 se `k - 1` tak?
- Kya `take` ka size `n + 1` hai, taaki `take[n]` valid ho?
- Kya output badhte position order me hai, weight order me nahi?
- Java me, kya code `weight * M + position` `long` me nikalta hai, `M` ko `n` se bada rakhte hue?

**Input aur output size ke baare me.** Sabse bade tests me input me `10^5` weights aur output me `10^5` tak positions hain, har taraf lagbhag 600 KB. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur output line 1 `string` me banata hai. Java chhoti `In` class se padhta hai (ek `BufferedReader` aur ek `StringTokenizer`) aur line `StringBuilder` me banata hai. `10^5` numbers ek-ek `cout` se print karna chalta hai, par bekaar me time barbaad karta hai.

**Brute force ke against test karo.** Brute force chhota hai aur definition ke peeche chalta hai, to wo achha judge hai. 1 se 3 tak ke weights wale 10 tak parcels ki random lists me bahut ties hote hain, aur dono outputs compare karne wala loop gaayab tie-break ya galat printing order kuch hi koshishon me pakad leta hai.

[[code-tabs]]

C++ aur Java code ek hi steps follow karte hain: weights padho, pairs ya codes banao, sort karo, pehle `k` mark karo, shelf par chalo. Python tuples `(w[i], i + 1)` sort karta hai, jo C++ pairs ki tarah compare hote hain, aur uska sort stable bhi hai. C version `qsort` ke saath Java wala hi `weight * M + position` code use karta hai. JavaScript positions ke array ko ek comparator se sort karta hai jo pehle weight aur doosre position check karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum pehle 4 sorted pairs ko apni positions mark karte dekhte hain, aur phir shelf par chalna jo unhe order me print karta hai.

[[visual:lightest-parcels-dry-run]]

Pairs `(5, 2)`, `(5, 4)`, `(7, 7)` aur `(9, 3)` positions 2, 4, 7 aur 3 mark karte hain. Chalna positions 1 se 7 dekhta hai aur marked wali print karta hai: `2 3 4 7`.

**Time complexity:** sort ke liye `O(n log n)`, plus mark karne ke liye `O(k)` aur chalne ke liye `O(n)`, to kul `O(n log n)`. `n = 10^5` ke liye ye lagbhag `1.7 · 10^6` comparisons hain, brute force ke `10^10` ke against.

**Space complexity:** pairs (ya codes) aur `take` array ke liye `O(n)`.

Dilchasp observations:

- **Value ke saath index le chalo.** Jaise hi jawab ko positions chahiye, `(value, index)` pairs sort karo, kabhi akeli values nahi.
- **Pair order hi tie ka niyam hai.** Pairs pehle hisse se, phir doosre se compare hote hain. Agar statement ties position se todta hai, to pair ye tumhare liye kar deta hai.
- **Poore tie-break wale sort ko stability nahi chahiye.** Saare pairs alag hain kyunki saari positions alag hain, to har sort wahi order deta hai.
- **2 orders, 2 kadam.** Weight order me chuno, position order me print karo. Doosra kadam ek chhota counting sort ho sakta hai, kyunki positions 1 se `n` hain.
- **Ties ke saath value par threshold kaafi nahi.** "`k`-th weight tak har parcel" `k` se zyada parcels ho sakte hain.

**Galat hal kya print karte hain.** Har galti ko Sample 1 par fail hote dekhna madad karta hai. Jo hal doosra kadam bhool jaata hai wo `2 4 7 3` print karta hai: sahi parcels weight order me, to loader ko position 7 se wapas position 3 tak chalna padta. Threshold wala hal `2 3 4 6 7` print karta hai: 5 parcels, kyunki weight 9 ke dono parcels `w ≤ 9` paas karte hain. Unstable shortcut yahan sanyog se `2 3 4 7` print karta hai, kyunki 7 items par `std::sort` insertion sort par aa jaata hai, jo barabar items ko order me rakhta hai; wo sirf bade ties wale bade inputs par fail hota hai, isliye hamare tests me ek aisa hai. Aur brute force sahi jawab print karta hai, par `10^5` parcels par use 20 seconds se zyada chahiye. Chhote inputs par random stress test pehli 2 galtiyan jaldi pakadta hai; aakhri 2 ke liye jaan-boojh kar banaye bade tests chahiye.

Humne kaise test kiya:

- Brute force ne, har parcel se pehle ke parcels gin kar, har chhota test check kiya.
- `k = n` check karta hai ki har position shelf order me print ho.
- 1 hi weight ke saare parcels akele tie ke niyam ko check karte hain.
- Weight 1 ke `k - 1` parcels aur baaki weight 2 ke cut ko ek bahut bade tie ke andar rakhte hain, jo sirf weight par unstable sort ko pakadta hai.
- Shelf ke peeche ghatte weight me sabse halke parcels weight order me print karna pakadte hain.
- `10^9` tak ke weights check karte hain ki Java code `weight * M + position` `long` me rahe.
- `10^5` parcels `O(n²)` ginti ko pakadte hain.

Aam galtiyan:

- Chuni gayi positions weight order me print karna.
- 0-based positions print karna.
- `k`-th weight tak ka har parcel le lena.
- Sirf weight se sort karna aur ties unstable sort par chhod dena.
- Java me `weight * M` ko `int` me nikalna, jo wrap ho jaata hai.
- Sirf weights sort karke phir har weight ki position dhoondhna, jo weights repeat hone par ek hi position do baar chun leta hai.

Is chapter ke related problems: `dense-rank-scoreboard` (`(score, index)` pairs sort karke har original position par jawab wapas likhna), `sort-by-menu-order` (aisi key se sort jo khud value nahi) aur `crowd-order-numbers` (2 keys se sort, pehle count aur doosri value).

Interview follow-ups:

- **Kya saare `n` pairs sort karne se bach sakte ho?** Haan: C++ me `nth_element` `k` sabse chhote pairs ko average `O(n)` me aage rakh deta hai, kisi bhi order me. Phir unhe mark karo aur chalo. Size `k` ke max-heap se `O(n log k)` milta hai, jo `k` chhota ho tab achha hai.
- **Agar parcels ek-ek karke aayein aur van kabhi bhi nikal sake?** Ab tak dekhe `k` sabse halke parcels ka max-heap rakho, (weight, position) se. Har naya parcel agar halka hai to heap ke sabse bhaari ki jagah le leta hai.
- **Agar tie ka niyam "badi position pehle" hota?** Pair `(w[i], -i)` use karo, ya Java me code `weight * M + (M - 1 - position)`. Baaki sab wahi.
- **Agar van ki ginti ki jagah weight limit ho?** Parcels (weight, position) order me lo jab tak total limit me rahe. Sabse halke pehle lene se sabse zyada parcels milte hain, greedy ka pehla swaad.
- **Agar weights bhi print karne hon?** Chalte waqt har marked `p` ke saath `w[p]` print karo; original array abhi bhi wahin hai.

**Revision card:** `(weight, position)` pairs sort karo (Java: `weight * M + position` `long` ki tarah); pehle `k` ki positions mark karo; `p = 1..n` chalo aur marked print karo; `O(n log n)`; kabhi weight order me print mat karo, kabhi `k`-th weight tak har parcel mat lo, kabhi ties unstable sort par mat chhodo.

**Jab jawab positions ke baare me ho, to har value ko sort ke beech apni position saath le jaane do: pair ties tay karta hai, aur jab positions chahiye tab wo wahin hoti hain.**
