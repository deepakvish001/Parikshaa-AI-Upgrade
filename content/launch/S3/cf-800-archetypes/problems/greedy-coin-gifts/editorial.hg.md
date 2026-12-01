## Samasya

**`t` test cases hain. Har ek me `n` gifts hain jinki prices `p_1, ..., p_n` hain aur ek budget `B` hai. Zyaada se zyaada gifts chuno, har ek zyaada se zyaada ek baar, taaki unka total price `B` se zyaada na ho. Gifts ki sabse badi ginti `k` aur fit hone wale `k` gifts ki positions print karo. `k` gifts ka koi bhi sahi choice accept hota hai.**

```
Input:
3
5 10
2 7 3 1 5
3 4
5 6 7
4 100
10 20 30 40

Output:
3 1 3 4
0
4 1 2 3 4
```

Pehle test me 3 sabse saste gifts 1, 2 aur 3 ke hain, total 6, aur agla sabse sasta (5) jodne se 11 ho jaata, jo 10 se zyaada hai. To 3 gifts sabse zyaada hain, jaise gifts 1, 3 aur 4. Doosre test me har gift 4 se mehenga hai: 0 gifts. Teesre test me saare 4 gifts milkar theek 100 ke hain, jo allowed hai.

## Samasya samjho

Kahaani: Jaipur me Diwali se pehle Meera ke paas `B` rupees jama hain aur `n` pasand ke gifts ki list hai, gift `i` ki keemat `p_i`. Wo zyaada se zyaada doston ko surprise dena chahti hai, har ek ko 1 gift, to gifts ki ginti maayne rakhti hai, kaun se nahi. Kahaani ke bina: items ki sabse badi ginti chuno jinka total `B` se zyaada na ho, aur batao kaun se items.

Ye ek **simple greedy** problem hai, is chapter ka chautha archetype. Greedy problem me hum jawab 1 kadam ek baar me banate hain, hamesha wo choice lete hue jo abhi sabse achchi dikhe, aur phir saabit karte hain ki isse kabhi nuksaan nahi hota.

Wo shabd jo problem tay karte hain:

- **"As many gifts as possible".** Hum ginti maximise karte hain. 1 rupee ka gift aur 900 rupees ka gift dono 1 gine jaate hain.
- **"Each at most once".** Koi gift do baar nahi khareeda ja sakta.
- **"Total at most `B`".** Theek `B` kharch karna theek hai.
- **"Any valid choice is accepted".** `k` gifts ke kai sets fit ho sakte hain. Ek checker tumhari ginti aur positions test karta hai; wo text compare nahi karta.
- **`p_i ≤ 10^9`, `B ≤ 10^14`, sum of `n` ≤ 5 · 10^4.** Kai prices ka total 5 · 10^13 tak pahunch sakta hai, 32-bit `int` se bahut aage.

> **Note:** "Positions print karo" ka matlab input ki positions hain, 1 se gini hui, sort ke baad ki positions nahi. Sort karna theek hai jab tak tum yaad rakho ki har gift kahan se aaya.

Hal ka dhaancha:

```
read t -> for each test: read n, B, prices -> sort by price, take the cheapest while they fit -> print k and the original positions
```

## Hal tak pahuncho

Greedy problem me **pehla sawaal jo poochna hai**: *pehle kya lena chahiye, aur kya use lena kabhi nuksaan kar sakta hai?* Yahan guess khud hi saamne aa jaata hai: bahut gifts kharidne hain, to saste gifts kharido. Par "saaf dikhta hai" proof nahi hai, to chhote cases par test karte hain aur phir saabit karte hain.

**Example 1:** prices `2 7 3 1 5`, `B = 10` → 3.

**Kyun ye example?** Sort karne par prices `1 2 3 5 7` hain. Running totals: 1, 3, 6, 11, 18. Pehle 3 fit hote hain (6 ≤ 10), pehle 4 nahi (11 > 10). To 3 gifts. Kya 4 gifts kabhi fit ho sakte hain? 4 sabse saste 11 ke hain, aur koi bhi doosre 4 gifts aur mehenge hain, to nahi.

**Example 2:** prices `5 6 7`, `B = 4` → 0.

**Kyun ye example?** Sabse sasta gift bhi bahut mehenga hai. Jawab 0 allowed hai aur sirf `0` wali line ki tarah print hona chahiye.

**Example 3:** prices `9 1 1 1`, `B = 9` → 3.

**Kyun ye example?** List ka pehla gift theek poore budget ka hai. Agar hum list ko diye gaye order me chalein aur jo fit ho le lein, to gift 1 ko 9 me lete hain aur phir kuch fit nahi hota: 1 gift. Uski jagah 1 wale 3 gifts lene se 3 rupees me 3 gifts milte hain. List ka order ek jaal hai.

**Example 4:** prices `4 4 4 4 4 4`, `B = 15` → 3.

**Kyun ye example?** Saari prices barabar hain. Koi bhi 3 gifts chalte hain (12 ≤ 15), 4 gifts 16 ke hain. Ties hone par kai jawab sahi hote hain, isiliye problem koi bhi sahi choice accept karti hai.

Example 1 ki sorted chhoti table rule dikha deti hai:

| Liye gaye gifts | Prices | Total | `B = 10` me fit? |
|---|---|---|---|
| 1 | 1 | 1 | haan |
| 2 | 1, 2 | 3 | haan |
| 3 | 1, 2, 3 | 6 | haan |
| 4 | 1, 2, 3, 5 | 11 | nahi |

**Guess.** Prices sort karo. Jawab `k` wo sabse bada number hai jiske liye `k` sabse sasti prices ka jod `B` se zyaada na ho. Gifts wahi `k` sabse saste hain.

**Proof.** Hume 2 baatein chahiye.

1. **Greedy choice fit hoti hai.** Definition se hi, `k` sabse saste gifts zyaada se zyaada `B` ke hain.
2. **Isse bada kuch fit nahi hota.** Maan lo `m` gifts ka koi set `S` fit hota hai, yaani `sum(S) ≤ B`. `S` ki prices sort karo: `s_1 ≤ s_2 ≤ ... ≤ s_m`. Maan lo `c_1 ≤ c_2 ≤ ... ≤ c_m` saare gifts ki `m` sabse sasti prices hain. Har `j` ke liye `c_j ≤ s_j`: kam se kam `j` gifts (`S` ke andar) ki price zyaada se zyaada `s_j` hai, to poori list ki `j`-th sabse sasti price zyaada se zyaada `s_j` hai. Jodne par `c_1 + ... + c_m ≤ s_1 + ... + s_m ≤ B`. To `m` sabse saste gifts bhi fit hote hain, aur greedy kam se kam `m` tak pahunchta.

Baat 2 kehti hai: koi chaalaak choice jo kar sakti hai, sabse saste gifts bhi kar sakte hain. To koi set greedy `k` se bada nahi, aur baat 1 kehti hai ki greedy set khud sahi hai. Guess saabit hua.

Baat 2 ko Example 1 ke asli numbers se dekhte hain. Sahi set `S` = gifts 1, 3 aur 5 lo, prices 2, 3 aur 5, total 10. Sorted: `s = 2, 3, 5`. Poore test ki 3 sabse sasti prices `c = 1, 2, 3` hain. Jagah-jagah compare karo: 1 ≤ 2, 2 ≤ 3, 3 ≤ 5. To `c` ka jod 6 hai, jo 10 se zyaada nahi, jaisa proof ne waada kiya tha. Fit hone wale koi bhi 3 gifts batate hain ki 3 sabse saste bhi fit hote hain.

Ise "exchange" tareeke se bhi keh sakte hain, `two-smallest-cost` wala hi idea: koi bhi best set lo aur uske ek gift ko bahar ke ek saste gift se badlo. Ginti same rehti hai aur total nahi badhta. Ye tab tak dohrao jab tak set theek sabse saste gifts na ban jaaye.

> **Note:** Proof ke bina greedy ek guess hai jo sanyog se samples paas kar leta hai. Yahan proof chhota hai: "`m` sabse saste kisi bhi `m` gifts se mehenge nahi". Code se pehle ye sentence likh lo, aur tumhe pata hai greedy safe hai.

### Brute force

Gifts ka har subset try karo, sabse bada rakho jiska total `B` se zyaada na ho.

```
for size k = n down to 1:
    for every set of k gifts:
        if the total of the set <= B: print k and the set, stop
print 0
```

Ye sahi hai kyunki sab kuch try karta hai. Ise `2^n` subsets tak chahiye: `n = 30` par pehle hi lagbhag 10^9. Hum ise sirf `n ≤ 8` wale tests ke liye rakhte hain.

### Optimal

```
order = positions sorted by (price, position)
total = 0, k = 0
for i in order:
    if total + p[i] > B: stop
    total = total + p[i], k = k + 1
print k and the first k positions of order (counted from 1)
```

Sort O(`n log n`) leta hai, walk O(`n`). Print se pehle hum chuni hui positions bhi sort karte hain, sirf output padhne me aasaan banane ke liye; checker koi bhi order accept karta hai.

Pehle na fit hone wale gift par hum ruk kyun sakte hain? `order` me uske baad ka har gift kam se kam utna hi mehenga hai, to wo bhi fit nahi ho sakta. Aage chalna sirf gifts skip karta.

Price me ties ka kya, jaise 4 ke 2 gifts jab sirf 1 aur fit ho? Tab koi bhi 1 liya ja sakta hai; dono same ginti aur same total dete hain. Hamara order ties ko position se sirf isliye todta hai taaki output hamesha same rahe. Doosre orders, jaise "sabse mehenga pehle", turant fail hote hain: Example 1 par 7 wala gift pehle liya jaata hai, phir sirf 3 wala fit hota hai (total 10), aur hum 3 ki jagah 2 gifts par khatam hote hain.

Example 3, `9 1 1 1` aur `B = 9`, par: order positions 2, 3, 4, 1 hai (prices 1, 1, 1, 9). Totals 1, 2, 3, phir 3 + 9 = 12 > 9: ruko. `k = 3`, gifts 2, 3 aur 4.

**Galat mod 1: list ko diye gaye order me chalna.** "Gifts jaise aate hain waise chalo aur har wo 1 khareedo jo abhi bhi fit ho." Ye greedy lagta hai, aur dono samples paas karta hai. **Lekin ye galat jawab deta hai!** Example 3 par ye gift 1 ko 9 me khareedta hai aur phir kuch aur afford nahi kar paata: 3 ki jagah 1 gift. Input order ka koi matlab nahi; list me jaldi aaya mehenga gift kai saste gifts ka budget kha jaata hai. Ye wo pattern hai jo samples par fit hota hai: hamare samples me list ka order sanyog se same ginti deta hai.

**Galat mod 2: prices sort karke positions kho dena.** Agar tum prices ka array khud sort karo, to tumhe sabse saste gifts ki prices pata hain, par ye nahi ki wo kahan the. Jo program positions ki jagah `1 2 ... k` print karta hai wo galat gifts print karta hai. Sample 1 par ye `3 1 2 3` print karta hai: gifts 1, 2 aur 3 ki keemat 2 + 7 + 3 = 12 hai, 10 se zyaada, aur checker use reject karta hai. Uski jagah positions ko price se sort karo (ya price aur position ke pairs sort karo).

**Galat mod 3: `int` total.** Prices `int` me aati hain, par kai prices ka total nahi. C++ ya Java me 10^9 ke paas ki 3 prices ka `int` total lagbhag 3 · 10^9 hai, 2147483647 se zyaada. Ye ghoom kar negative ho jaata hai, aur check `total + p <= B` paas hota rehta hai, to program budget se kahin zyaada gifts le leta hai. `total` aur `B` ke liye C++ me `long long` aur Java me `long` use karo.

**Galat mod 4: ise knapsack samajhna.** "Budget me items chuno" knapsack problem jaisa lagta hai, jise dynamic programming chahiye. Par yahan har gift ki value same hai, 1. Jab saari values barabar hon, to sabse saste pehle wala greedy optimal hai, jaisa upar saabit hua. Agar gifts ki values alag hoti (jaise har dost kitna khush hoga), to price wala greedy kaafi nahi hota.

> **Note:** Bhaari tool uthaane se pehle check karo ki kya maximise ho raha hai. "Budget me sabse zyaada items" price se greedy hai. "Budget me sabse zyaada value" alag values ke saath alag problem hai.

**C++.** Positions ka vector ek lambda se sort karo jo pehle prices compare kare, phir positions: `sort(order.begin(), order.end(), [&](int x, int y){ return p[x] != p[y] ? p[x] < p[y] : x < y; })`. `p`, `B` aur `total` ko `long long` me rakho. Output 1 `string` me banao; 5 · 10^4 positions wala test lagbhag 300 KB likhta hai.

**Java.** Comparator ke saath `Integer[]` sort karna chalta hai par har position ko box karta hai. Hamara reference har gift ko 1 `long` me pack karta hai, `price * 100000 + position`, aur `long[]` sort karta hai: price order tay karti hai aur position ties todti hai, aur dono waapas padhe ja sakte hain. `total` aur `B` ko `long` rakho. 1 `StringBuilder` use karo.

**Python.** `sorted(range(n), key=lambda i: (p[i], i))` price order me positions deta hai. Python integers overflow nahi hote.

**JavaScript.** Positions ka array comparator `(x, y) => p[x] - p[y] || x - y` se sort karo. Total zyaada se zyaada 5 · 10^13 aur `B` zyaada se zyaada 10^14 hai, dono 2^53 se neeche, to saade numbers exact hain.

## Code likho

Type karne se pehle check karo:

- Kya gifts price se sort hote hain aur unki original positions yaad rehti hain?
- Kya loop pehle na fit hone wale gift par rukta hai?
- Kya total 64-bit type me rakha hai?
- Kya 0 gifts wala test sirf `0` print hota hai?
- Kya positions 1 se gini hain?

[[code-tabs]]

Saare 5 versions positions ko price se sort karte hain (ties position se), unpar tab tak chalte hain jab tak running total `B` ke andar rahe, phir `k` aur uske baad chuni hui positions badhte order me print karte hain. Har test 1 line hai, aur output ek baar print hota hai.

## Jaancho aur seekho

Chalo Python version ko sample 1 par chalte dekhte hain.

[[visual:gifts-dry-run]]

Pehle test me price ka order positions 4, 1, 3, 5, 2 hai (prices 1, 2, 3, 5, 7). Total 1, 3, 6 tak badhta hai; 5 wala gift 11 > 10 banata, to loop `k = 3` par rukta hai. Chuni hui positions 4, 1, 3 sorted print hoti hain: `3 1 3 4`. Doosre test me sabse sasta gift, 5, pehle hi 4 se aage hai, to loop turant rukta hai aur `0` print karta hai. Teesre test me saare 4 gifts fit hote hain, total 100, aur jawab `4 1 2 3 4` hai.

Edge cases haath se:

- `B = 0`: har price kam se kam 1 hai, to `0`.
- `B` saari prices ke jod se kam nahi: saare `n` gifts.
- `n = 1`: fit ho to 1 gift, warna `0`.
- Saari prices barabar: `k = B / p` neeche round, zyaada se zyaada `n`.
- Total theek `B`: allowed, check `>` hai, `≥` nahi.

Phir brute force ke against stress test. Kyunki kai jawab sahi ho sakte hain, hum `cmp` se nahi, checker se compare karte hain:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 ref.py < t.in > r.out
  python3 brute.py < t.in > b.out
  python3 checker.py t.in r.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Brute force hamesha hamari ginti se match hua. Checker isliye chahiye kyunki brute force aur hamara program aksar same ginti ke alag gifts chunte hain: Example 4 me brute force gifts 1, 2 aur 3 print kar sakta hai jabki doosra program 4, 5 aur 6. Dono sahi hain. Checker wahi test karta hai jo maayne rakhta hai: ginti sabse badi mumkin hai, positions alag hain aur 1 se `n` ke andar hain, aur chuni prices ka jod `B` se zyaada nahi. Hamare 12 chhote random tests me se "sorted positions" version 10 par reject hua aur "given order" version 5 par. `int` total sirf badi prices wale tests par fail hota hai, isiliye hamare generator me 10^9 ke paas ki prices wala mode hai.

**Time complexity:** sort ke liye har test O(`n log n`), kul O(sum of `n` · log `n`).

**Space complexity:** prices aur order ke liye O(`n`).

Dilchasp baatein:

- **`m` sabse saste items `m` items kharidne ka sabse sasta tareeka hain.** Wahi 1 sentence poora proof hai, aur use zor se bolna faayde ka hai.
- **Jaldi rukna proof ka hissa hai.** Jab ek gift fit nahi hota, sorted order me baad ka har gift kam se kam utna mehenga hai.
- **Yaad rakho cheezein kahan se aayin.** Values sort karne se positions kho jaati hain; uski jagah positions ko value se sort karo.
- **Items ki ginti, value nahi.** Har item ki barabar value hi greedy ko yahan chalne deti hai.

Humne kaise test kiya:

- Brute force ne chhote tests par har subset check kiya.
- Mehenge gift se shuru hone wali lists "given order me chalna" pakadti hain.
- 10^9 ke paas ki prices aur 10^9 ke kuch guna budgets `int` total pakadte hain.
- Ties, 0 ke budgets aur sab cover karne wale budgets edges check karte hain.
- 10^4 chhote tests tests ke beech reset check karte hain.

Aam galtiyan:

- Input order me gifts lena.
- Sorted list ki positions print karna.
- `int` total.
- Jab koi gift fit na ho to `0` ki jagah kuch nahi, ya khaali line, print karna.
- Check me `>` ki jagah `≥` use karna aur theek `B` ka total mana kar dena.

Is chapter ke related problems: `two-smallest-cost` (swap proof ke saath min/max, wahi exchange idea) aur `fewest-moves-to-target` (ek aur simple greedy jahan proof tay karta hai ki seedha move safe hai ya nahi).

Interview follow-ups:

- **Agar har dost ko alag price ka gift milna chahiye?** Pehle duplicate prices hatao (har price ka 1 gift rakho), phir wahi greedy chalao: proof bache gifts par bhi chalta hai.
- **Agar same list ke liye `q` budgets hon?** Ek baar sort karo aur prefix sums banao. Har budget ke liye binary search se sabse bada `k` dhoondho jiska prefix sum `B` se zyaada na ho. Har sawaal O(`log n`).
- **Agar Meera ko `B` ke jitna paas ho sake utna kharch karna ho?** Ye subset-sum sawaal hai, greedy nahi; bade `n` ke liye bilkul alag tareeka chahiye.
- **Agar gifts ki khushi wali value ho aur hum kul khushi maximise karein?** Ye 0/1 knapsack problem hai: price se greedy, ya har rupee ki khushi se greedy, fail ho sakta hai, aur dynamic programming standard tool hai.

**Revision card:** positions ko price se sort karo, sabse saste lete raho jab tak running total `B` ke andar rahe, pehle na fit hone wale par ruko. Proof: `m` sabse saste gifts kisi bhi `m` gifts se mehenge nahi, to greedy se bada koi set fit nahi hota. O(`n log n`). Jaal: input order (samples par fit), sorted positions print karna, `int` total, ise knapsack samajhna.

**Greedy choice ka naam lo, 1 sentence me saabit karo ki wo kabhi nahi haarti, aur yaad rakho ki har item kahan se aaya.**
