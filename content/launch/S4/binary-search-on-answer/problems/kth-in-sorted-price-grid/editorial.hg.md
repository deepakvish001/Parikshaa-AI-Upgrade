## Samasya

**`n` rows di hain, har row ka base price `s[i]` aur per-night price `d[i]`, dono non-decreasing; card me `n · n` prices hain, `P[i][j] = s[i] + (j - 1) · d[i]`, jahan `j = 1..n`. Inme se `k`-th sabse chhota print karo, barabar prices ko alag alag gin kar.**

```
Input:
4 9
-5 1
-2 2
0 2
3 4

Output:
2
```

Is sample ka card ye hai:

```
row 1:  -5  -4  -3  -2
row 2:  -2   0   2   4
row 3:   0   2   4   6
row 4:   3   7  11  15
```

Har row right ki taraf badhti hai aur har column neeche ki taraf. Order me likhne par 16 prices hain `-5 -4 -3 -2 -2 0 0 2 2 3 4 4 6 7 11 15`. Jagah 9 par `2` hai, isliye jawab `2` hai.

## Samasya samjho

Turant code par mat koodo. Ye ⭐ stretch problem hai: code lagbhag 25 lines ka hai, par har line ki ek wajah hai, aur unme se 4 me ek classic galti chhupi hai. Chalo statement ko 1 tukda ek baar me padhte hain.

- **Card `n × n` prices ka grid hai.** Row `i` ek hotel class hai, column `j` ek stay hai jisme `j - 1` extra raatein hain.
- **Price ek formula hai, input ka number nahi.** Input har row ke liye sirf `s[i]` aur `d[i]` deta hai, `2n` numbers. Card me khud `n · n` cells hain, `9 · 10^8` tak. **Ye zaroori hai**: hum ye maan kar nahi chal sakte ki har cell ko dekh lenge.
- **Rows sorted hain.** Row `i` me price har column par `d[i] ≥ 0` badhta hai, isliye left se right kabhi kam nahi hota.
- **Columns sorted hain.** Column `j` me row `i + 1` ka price `s[i + 1] + (j - 1) · d[i + 1]` hai, aur dono hisse row `i` wale se kam nahi. Isliye price upar se neeche kabhi kam nahi hota.
- **Prices negative ho sakte hain.** `s[i]` `-10^9` tak neeche ja sakta hai. Isliye "sabse chhota price kam se kam 0 hai" yahan galat hai.
- **Prices bade ho sakte hain.** Neeche-right wala cell `10^9 + 29999 · 10^9`, lagbhag `3 · 10^13`, ho sakta hai. Ye 32-bit `int` me nahi aata.
- **Barabar prices alag gine jaate hain.** Agar price `2` 3 baar aata hai, to wo sorted list me 3 jagah leta hai.

> **Note:** "Sorted rows aur sorted columns" ka matlab "padhne ke order me sorted" **nahi** hai. Sample me row 2 `4` par khatam hoti hai, par row 3 `0` se shuru hoti hai: aage padhne par prices neeche jaate hain. Left se right, upar se neeche padhte hue `k`-th cell aksar `k`-th sabse chhota price **nahi** hota. Ye yaad rakho; neeche pehla galat mod yahi hai.

Program ki shakal:

```
read n, k and the n pairs (s[i], d[i])
find the price that sits at place k of the sorted card
print it
```

### Input ke baare me sawaal

- `n` kitna bada hai? **`3 · 10^4` tak.** To card me `9 · 10^8` tak cells hain.
- `k` kitna bada hai? **1 se `n · n` tak.** `k = 1` sabse sasta cell poochhta hai, `k = n · n` sabse mehenga.
- Kya price zero se neeche ho sakta hai? **Haan,** `-10^9` tak (jab `s[1] = -10^9`).
- Price kitna bada ho sakta hai? **Lagbhag `3 · 10^13`.** Akela `(n - 1) · d[n]` hi `29999 · 10^9` hai.
- Kya `d[i]` 0 ho sakta hai? **Haan.** Tab poori row ka ek hi price hai.
- Kya prices alag alag hain? **Nahi.** Barabar prices aam hain: flat rows, barabar rows, aur alag rows jo ek hi value par milti hain.

### Output ke baare me sawaal

- Kya print hota hai? **1 integer, ek price.** Row nahi, column nahi.
- Kya jawab hamesha card par hota hai? **Haan,** ye sorted card ki jagah `k` wali value hai, isliye kisi cell ka price hai.
- Kya jawab na ho, aisa ho sakta hai? **Nahi.** `1 ≤ k ≤ n · n`, isliye jagah `k` hamesha hai.

Ye jawab chhote hain, par har ek code badalta hai. "`9 · 10^8` cells" card ko likh dene ka raasta band karta hai. "Zero se neeche" tay karta hai ki search kahan se shuru ho. "`3 · 10^13`" type tay karta hai. "Barabar prices alag gine jaate hain" tay karta hai ki hum `>=` se compare karein ya `>` se.

Ab hume task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch inputs haath se hal karte hain. Neeche ka har idea inhi par jaancha jaayega.

**Example 1:** Sample 1, upar wala `4 × 4` card, `k = 9` → `2`.

**Kyun ye example?** Isme negative prices hain, barabar prices hain (`-2`, `0`, `2` aur `4` do do baar aate hain), aur jawab theek wahan hai jahan barabar prices ki ek run khatam hoti hai: theek 9 prices zyada se zyada `2` hain. `>=` aur `>` ki koi bhi galti yahan dikh jaati hai.

**Example 2:** Sample 2, `n = 3`, `k = 4`, rows `(-9, 0)`, `(-9, 3)`, `(-1, 3)` → `-9`.

**Kyun ye example?** Card hai `-9 -9 -9 / -9 -6 -3 / -1 2 5`. Price `-9` jagah 1 se 4 tak bharta hai, isliye jawab negative hai aur wo price 4 baar aata hai. Jo search 0 se shuru hoti hai, wo ise kabhi print nahi kar sakti.

**Example 3:** Sample 3, `n = 3`, `k = 9`, saari rows `(1000000000, 1000000000)` → `3000000000`.

**Kyun ye example?** Jawab `2^31 - 1 = 2147483647` se zyada hai. Jo bhi program prices ko 32-bit `int` me rakhta hai, wo yahan negative number print karta hai.

**Example 4:** `n = 3`, `k = 6`, rows `(0, 1)`, `(1, 1)`, `(2, 1)` → `2`.

**Kyun ye example?** Card hai `0 1 2 / 1 2 3 / 2 3 4`, sorted `0 1 1 2 2 2 3 3 4`. Price `2` jagah 4, 5 aur 6 leta hai, isliye theek 6 prices zyada se zyada `2` hain. Jo program "`k` se zyada" prices ka intezaar karta hai, wo iske aage `3` par chala jaata hai.

**Example 5:** `n = 3`, `k = 5`, rows `(-4, 0)`, `(2, 0)`, `(2, 0)` → `2`.

**Kyun ye example?** Har row flat hai. Card me sirf 2 alag prices hain, `-4` (3 baar) aur `2` (6 baar), aur unke beech bada gap hai. Search `-1` jaise prices aazmayegi jo card par hain hi nahi, aur hume pakka hona chahiye ki wo phir bhi ek asli price par khatam ho.

Chalo Example 1 haath se karte hain, shuru se. Hume jagah 9 chahiye. Sort karne ki jagah, kuch prices `x` ke liye ek aasaan sawaal poochhte hain: **kitne cells ka price zyada se zyada `x` hai?** Ise `count(x)` kaho.

- `x = 5`: row 1 me 4 cells `≤ 5` hain, row 2 me 4, row 3 me 3 (`0 2 4`), row 4 me 1 (`3`). `count(5) = 12`.
- `x = 2`: row 1 me 4, row 2 me 3 (`-2 0 2`), row 3 me 2 (`0 2`), row 4 me 0. `count(2) = 9`.
- `x = 1`: row 1 me 4, row 2 me 2 (`-2 0`), row 3 me 1 (`0`), row 4 me 0. `count(1) = 7`.

`count(2) = 9 ≥ 9`, par `count(1) = 7 < 9`. To kam se kam 9 prices `≤ 2` hain, aur `≤ 1` wale 9 se kam hain. Jagah 9 par aisa price hona chahiye jo `≤ 2` ho aur `≤ 1` na ho: wo `2` hai. Humne kuch bhi sort kiye bina jawab dhoondh liya.

Observations:

- **`x` badhne par `count(x)` kabhi kam nahi hota.** Jo cell zyada se zyada `x` ka hai, wo zyada se zyada `x + 1` ka bhi hai.
- **Jawab pehla `x` hai jiske liye `count(x) ≥ k`.** Example 1 me `count(1) = 7` aur `count(2) = 9`, isliye 9 tak pahunchne wala pehla price `2` hai.
- **Hume sorted list kabhi nahi chahiye.** Hume sirf ginna hai, aur sorted grid me `≤ x` wale cells ginna aasaan hai.
- **Har row me `≤ x` wale cells ek prefix hain.** Row sorted hai, isliye wo row ke shuru ke kuch cells hain.
- **Neeche jaate hue wo prefix chhota hota hai (ya utna hi rehta hai).** Example 1 me `x = 2` ke liye prefix lengths `4, 3, 2, 0` hain. Ye columns ke sorted hone ka asar hai.

### Ek galat mod: card ko row by row padho

"Rows sorted hain aur columns sorted hain, to card sorted hai. Jagah `k` wo `k`-th cell hai jo main left se right, upar se neeche padhte hue dekhta hoon." Ise Example 1 par chalao: padhne ke order me cells `-5 -4 -3 -2 -2 0 2 4 0 ...` hain; 9th `0` hai. Program **`0` print karta hai. Par ye galat jawab hai!** Jawab `2` hai.

**Seekh: sorted rows aur sorted columns wala grid sirf kuch had tak sorted hai.** Row 2 me `2 4` row 3 ke `0` se pehle aate hain. Padhne ke order par kabhi bharosa mat karo; sirf us par bharosa karo jo statement vaada karta hai.

### Doosra galat mod: search 0 se shuru karo

Chapter ke ab tak ke problems speeds, capacities aur sizes dhoondhte the, aur wo kabhi negative nahi hote. Learner aadat se `lo = 0` likh deta hai. Ise Example 2 par chalao: `count(0) = 7 ≥ 4`, isliye search 0 ki taraf simatti hai aur wahin ruk jaati hai, kyunki wo `lo` se neeche ka koi price kabhi nahi aazmati. Program **`0` print karta hai. Par ye galat jawab hai!** Jawab `-9` hai.

**Seekh: `lo` aisa price hona chahiye jo pakka jawab se zyada na ho.** Yahan surakshit choice sabse sasta cell hai, `P[1][1] = s[1]`, jo negative ho sakta hai.

### Teesra galat mod: prices `int` me rakho

`s[i]` aur `d[i]` dono `int` me aate hain, isliye learner unhe `int` me padhta hai aur `s[i] + (j - 1) * d[i]` likhta hai. Ise Example 3 par chalao: column 3 ka cell `1000000000 + 2 · 1000000000 = 3000000000` hai, jo 32-bit `int` me wrap hokar `-1294967296` ban jaata hai. Upar ka sira `hi` bhi wrap hota hai, aur Java version **`-1294967296` print karta hai. Par ye galat jawab hai!** Jawab `3000000000` hai.

**Seekh: inputs ka `int` me aana ye nahi batata ki tumhari nikaali values bhi aayengi.** Formula likhne se pehle uski had nikaalo: `(n - 1) · d[n] ≤ 29999 · 10^9 ≈ 3 · 10^13`. Iske liye C++ me `long long` aur Java me `long` chahiye, aur multiplication 64 bits me hona chahiye.

### Chautha galat mod: `k` se zyada ka intezaar karo

Ek aur chook hai test `count(x) > k`, yaani "`k` se zyada prices `≤ x` hain". Ise Example 4 par chalao: `count(2) = 6`, jo 6 se zyada nahi, isliye search `3` tak jaati hai, jahan `count(3) = 8 > 6`. Program **`3` print karta hai. Par ye galat jawab hai!** Jawab `2` hai.

**Seekh: "jagah `k` par `≤ x` wala price hai" ka matlab hai "kam se kam `k` prices `≤ x` hain".** Test `count(x) ≥ k` hai. `> k` se tumhe jagah `k + 1` milti hai, jo sirf kismat se same price hoti hai.

### Brute force

Sabse seedha sahi program har price likhta hai, unhe sort karta hai, aur jagah `k` leta hai:

```
prices = []
for i in 1..n:
    for j in 1..n:
        prices.append(s[i] + (j - 1) * d[i])
sort prices
print prices[k]            # 1-based place k
```

Ye definition se sahi hai: ye statement ki apni sorted list hai.

Ye kitna dheema hai? `n = 3 · 10^4` ke liye list me `9 · 10^8` prices hain. Har ek 8 bytes ka, to lagbhag **7.2 GB memory**, 256 MB ki limit ke saamne, sort shuru hone se pehle hi. Phir sort me lagbhag `9 · 10^8 · 30 ≈ 2.7 · 10^10` comparisons lagenge. Ye 2 wajah se bekaar hai: memory aur time.

Ek zyada samajhdaar dikhne wala dheema idea hai **rows ko min-heap se merge karna**: har row ka pehla cell heap me daalo, sabse chhota nikaalo, uski row ka agla cell daalo, aur ye `k` baar karo. Ye sirf O(n) memory leta hai. Par ye `k` pops karta hai, aur `k` `9 · 10^8` ho sakta hai; har pop par `log2(3 · 10^4) ≈ 15` steps ke saath ye lagbhag `1.35 · 10^10` steps hain. Hamara C++ version bade tests par 10 seconds se zyada chalta hai, 1 second ki limit ke saamne.

Teesra dheema idea haath wale run ka count use karta hai, par har price aazmata hai: `x = s[1], s[1] + 1, s[1] + 2, ...` jab tak `count(x) ≥ k` na ho. Ye sahi hai, par prices `3 · 10^13` tak values me faile hain. 1 nanosecond per try par bhi ye 8 ghante hain.

3 dheeme ideas ki 1 hi dikkat hai: wo jawabon par 1 ek karke chalte hain, ya to jagahon par (heap) ya prices par (scan). Hume chhalaang lagani hai.

### Optimal

**Decision question.** "Jagah `k` par kaunsa price hai?" ki jagah, 1 diye hue price `x` ke liye poochho:

> **Kya jagah `k` `x` rupees me kharidi ja sakti hai?** Yaani: kya kam se kam `k` cells ka price zyada se zyada `x` hai? Symbols me, kya `count(x) ≥ k`?

**Ye monotone hai.** Agar `x` chalta hai, to `x + 1` bhi chalta hai: har cell jo zyada se zyada `x` ka hai, wo zyada se zyada `x + 1` ka bhi hai, isliye `count(x + 1) ≥ count(x) ≥ k`. To jab `x` saare prices par chalta hai, jawab aise dikhte hain `no, no, ..., no, yes, yes, ..., yes`. 1 hi switch point hai, aur binary search use range ke `log2` steps me dhoondhti hai.

**Pehla "yes" theek jagah `k` hai.** Sorted card ki jagah `k` wale price ko `v` kaho. 2 chhote facts:

- `count(v) ≥ k`: jagah 1 se `k` tak sab prices `≤ v` hain, kyunki list sorted hai. To `v` ek "yes" hai.
- Har `x < v` ke liye `count(x) < k`: jagah `k` se `n · n` tak sab prices `≥ v > x` hain, isliye zyada se zyada `k - 1` cells `≤ x` hain. To har chhota price "no" hai.

To pehla "yes" `v` hai, yaani jawab, tab bhi jab `v` kai baar aata hai aur tab bhi jab search aise prices aazmati hai jo card par nahi hain. Example 5 me `count(-4) = 3`, `count(-1) = 3` aur `count(1) = 3`, sab 5 se kam, jabki `count(2) = 9 ≥ 5`. `-4` se `1` tak har price "no" hai, prices `-3` se `1` card par hain hi nahi, aur pehla "yes" `2` hai, ek asli price, bilkul jaisa proof kehta hai.

**`lo` aur `hi` chunna.** Search `lo..hi` par chalti hai, dono sire band, aur hume pakka hona chahiye ki jawab andar hai.

- `lo = P[1][1] = s[1]`, **sabse sasta cell**. Har price kam se kam `s[1]` hai, kyunki rows aur columns upar-left kone se badhte hain. To jawab `≥ lo` hai. Ye negative ho sakta hai, aur ye theek hai.
- `hi = P[n][n] = s[n] + (n - 1) · d[n]`, **sabse mehenga cell**. Har cell `≤ hi` hai, isliye `count(hi) = n · n ≥ k`: `hi` ek "yes" hai, aur jawab `≤ hi` hai.

Kyunki `hi` pakka "yes" hai, hum `ans = hi` se shuru kar sakte hain; search use neeche layegi. Dono sire asli prices hain, isliye range bina zyada kaam ke jitni tight ho sakti hai utni hai. Sabse bure case me `hi - lo` lagbhag `3 · 10^13 + 10^9` hai, aur uska `log2` lagbhag 45 hai: **zyada se zyada lagbhag 45 checks**.

**`lo` aur `hi` ke doosre choices kya karte.** Ye dekhna madad karta hai ki tight range sahi aadat kyun hai.

- `lo = 0` galat hai, jaisa doosre galat mod ne dikhaya: jawab usse neeche ho sakta hai.
- `lo = -10^9` surakshit hai: koi price `-10^9` se neeche nahi. Jab `s[1]` bada ho, ye bas kuch checks badha deta hai.
- `hi = 10^9` galat hai: sabse mehenga cell lagbhag `3 · 10^13` ho sakta hai. Jab jawab `10^9` se upar ho, koi `mid` kabhi "yes" nahi hota, aur program apna shuruaati `ans` print karta hai, jo bhi wo tha.
- `hi = 2 · 10^18` jawab ke liye surakshit hai, par ab tumhe har jagah overflow ke baare me sochna padega: `mid` bahut bada hai, aur `(j - 1) * d[i] > mid` abhi bhi theek hai, par `9.2 · 10^18` ke paas laaparwah `lo + hi` ya `mid + 1` theek nahi. Ye 45 ki jagah lagbhag 61 checks bhi leta hai.

To lesson ka niyam lagu hota hai: **`lo` aisi value ho jo pakka jawab se zyada na ho, `hi` aisi value jo pakka "yes" ho, aur dono asli values ke jitna paas ho sakein jitna sasta nikaalna ho.** Yahan kone ke cells exact hain aur muft hain.

**Jagah par binary search kyun nahi?** Jagahein `1..n · n` definition se sorted hain, isliye unpar binary search karne ka mann karta hai. Par jagah `p` jaanchne ke liye hume jagah `p` ka price chahiye, jo theek wahi sawaal hai jiska jawab hum nahi de sakte. Price par search isliye chalti hai kyunki ulta sawaal, "kitni jagahon par `≤ x` wala price hai?", wo hai jiska jawab hum jaldi de sakte hain. Jab 1 disha mushkil ho aur doosri aasaan, to aasaan sawaal ki disha me search karo.

Search chapter ka "first true" template hai:

```
lo = s[1], hi = s[n] + (n - 1) * d[n], ans = hi
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if count(mid) >= k:
        ans = mid, hi = mid - 1      # mid works; look for a smaller one
    else:
        lo = mid + 1                 # mid is too cheap
print ans
```

`mid = lo + (hi - lo) / 2` beech lene ka surakshit tarika hai. Yahan `lo + hi` waise bhi 64 bits me aa jaata, par aadat ka koi kharcha nahi. Yahan iski 1 aur achhi wajah hai: `hi - lo` kabhi negative nahi hota, isliye division har language me neeche round hota hai, tab bhi jab `lo` aur `hi` dono negative hon.

**Check: staircase se `≤ x` wale cells ginna.** Row `i` ke liye `c[i]` us row ke un cells ki ginti hai jinka price zyada se zyada `x` hai. Row sorted hai, isliye wo cells row ke pehle `c[i]` cells hain. Aur `count(x) = c[1] + c[2] + ... + c[n]`.

Mukhya fact: **`c[i + 1] ≤ c[i]`**. Proof: koi bhi column `j > c[i]` lo. Tab `P[i][j] > x`, aur column sorted hai, isliye `P[i + 1][j] ≥ P[i][j] > x`. To `c[i]` ke baad ka har column row `i + 1` me bhi mehenga hai, aur row `i + 1` me zyada se zyada `c[i]` saste cells hain.

To hum 1 pointer `j` rakh sakte hain, use `n` se shuru karte hain, aur rows par neeche chalte hain:

```
j = n, total = 0
for i in 1..n:
    while j > 0 and P[i][j] > x:
        j = j - 1                    # this column is too costly from now on
    total = total + j                # row i has j cells <= x
```

`j` sirf left jaata hai, kul zyada se zyada `n` baar, aur row loop `n` baar chalta hai. To **1 check O(n) hai**, lagbhag `2n = 6 · 10^4` steps, aur har `P[i][j]` hum `s[i]` aur `d[i]` se wahin nikaalte hain: card kabhi store nahi hota.

Ye walk "saste" aur "mehenge" cells ki seema ko trace karta hai, jo neeche aur left jaati seedhi (staircase) jaisi dikhti hai. Example 1 aur `x = 2` ke liye saste cells `*` se mark hain:

```
row 1:  -5*  -4*  -3*  -2*     j = 4
row 2:  -2*   0*   2*   4      j = 3
row 3:   0*   2*   4    6      j = 2
row 4:   3    7   11   15      j = 0
```

**Example 4 par staircase.** Card hai `0 1 2 / 1 2 3 / 2 3 4` aur hum `x = 2` jaanchte hain. `j = 3` se shuru karo. Row 1: `P[1][3] = 2 ≤ 2`, isliye `j` 3 hi rehta hai, `total = 3`. Row 2: `P[2][3] = 3 > 2`, isliye `j = 2`; `P[2][2] = 2 ≤ 2`, rukna, `total = 5`. Row 3: `P[3][2] = 3 > 2`, isliye `j = 1`; `P[3][1] = 2 ≤ 2`, `total = 6`. To `count(2) = 6 ≥ 6`: ek "yes". Phir `x = 1`: row 1 `j = 2` par jaati hai (`P[1][3] = 2 > 1`, `P[1][2] = 1 ≤ 1`), `total = 2`; row 2 `j = 1` par jaati hai (`P[2][2] = 2 > 1`, `P[2][1] = 1`), `total = 3`; row 3 `j = 0` par jaati hai (`P[3][1] = 2 > 1`), aur loop ruk jaata hai. `count(1) = 3 < 6`: ek "no". To jawab `2` hai. Dhyaan do ki yahan pointer har row me zyada se zyada ek baar left gaya, aur ek baar bhi right nahi.

**Pointer ko kabhi right kyun nahi jaana padta.** Is method ki poori speed yahi hai, isliye ise ek baar aur seedhe shabdon me kehte hain. Jab pointer row `i` me column `j` chhodta hai, to isliye ki `P[i][j] > x`. Neeche ki har row me column `j` ka price kam se kam utna hi bada hai, isliye wo column neeche ki har row ke liye bhi mehenga hai. Ek baar reject hua column reject hi rehta hai. To poore check me left moves ki kul ginti zyada se zyada `n` hai, columns ki ginti, chahe kitni bhi rows hon.

**2 chhote sudhaar.** Pehla, jab `j` 0 par pahunchta hai, to neeche ki har row me bhi 0 saste cells hain (`c[i + 1] ≤ c[i]` se), isliye hum loop rok sakte hain. Doosra, **count par cap lagao**: decision sirf "kam se kam `k`?" poochhta hai, isliye jis pal `total ≥ k` ho, hum return kar sakte hain. Isse time bachta hai, aur `total` bada nahi hota; `n · n ≤ 9 · 10^8` ke saath wo waise bhi 64 bits me aa jaata, par badi gintiyon wale problems me cap hi sum ko surakshit rakhta hai.

**Overflow, ek baar aur.** `P[i][j] = s[i] + (j - 1) · d[i]`. Product `29999 · 10^9 ≈ 3 · 10^13` tak hai, isliye multiplication se pehle `j` ya `d[i]` 64-bit hona chahiye. C++ me `s`, `d` aur `j` ko `long long` rakho. Java me `long`. Python me kuch nahi karna. JavaScript me saade numbers `2^53 ≈ 9 · 10^15` tak exact hain, `3 · 10^13` se bahut upar.

Chalo poori cheez Example 1 par chalaate hain. `lo = -5`, `hi = 3 + 3 · 4 = 15`, `ans = 15`, `k = 9`.

1. `mid = -5 + (15 - (-5)) / 2 = 5`. Staircase: row 1 4 jodti hai, row 2 4 jodti hai (`total = 8`), row 3: `P[3][4] = 6 > 5`, isliye `j = 3`, `P[3][3] = 4 ≤ 5`, 3 jodo: `total = 11 ≥ 9`, 11 return. Yes: `ans = 5`, `hi = 4`.
2. `mid = -5 + 9 / 2 = -1`. Row 1: `-2 ≤ -1`, 4 jodo. Row 2: `4, 2, 0` sab `> -1`, isliye `j = 1`; `-2 ≤ -1`, 1 jodo: `total = 5`. Row 3: `P[3][1] = 0 > -1`, isliye `j = 0`: ruko. `5 < 9`. No: `lo = 0`.
3. `mid = 0 + 4 / 2 = 2`. Row 1 4 jodti hai, row 2 3 (`total = 7`), row 3 2: `total = 9 ≥ 9`. Yes: `ans = 2`, `hi = 1`.
4. `mid = 0 + 1 / 2 = 0`. Row 1 4 jodti hai, row 2 2 (`-2 0`), row 3 1 (`0`), row 4: `3 > 0`, `j = 0`. `total = 7 < 9`. No: `lo = 1`.
5. `mid = 1`. Wahi 7 cells. No: `lo = 2`.

Ab `lo = 2 > hi = 1`, aur loop `ans = 2` ke saath khatam hota hai. 21 prices ki range ke liye 5 checks; `log2 21 ≈ 4.4`, to 5 sahi hai.

Aur Example 2, jahan jawab negative hai: `lo = -9`, `hi = -1 + 2 · 3 = 5`, `k = 4`. `mid = -2`: row 1 3 jodti hai, row 2 3 jodti hai (`-9 -6 -3`), total 6 ≥ 4, yes, `hi = -3`. `mid = -6`: 3 + 2 = 5, yes, `hi = -7`. `mid = -8`: row 1 3 jodti hai, row 2 1 (`-9`), total 4 ≥ 4, yes, `hi = -9`. `mid = -9`: wahi 4 cells, yes, `ans = -9`, `hi = -10`. Loop khatam: `-9`. Jawab range ke bilkul neeche tha, aur `lo = s[1] = -9` ne pakka kiya ki wo andar ho.

**Ye raha program ka core C++ me.** `s`, `d`, `n` aur `k` globals hain taaki check unhe padh sake.

```cpp
long long countAtMost(long long x) {
    long long j = n;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        while (j > 0 && s[i] + (j - 1) * d[i] > x) j--;
        if (j == 0) break;
        total += j;
        if (total >= k) return total;
    }
    return total;
}

// in main, after reading:
long long lo = s[0];
long long hi = s[n - 1] + (long long)(n - 1) * d[n - 1];
long long ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (countAtMost(mid) >= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
cout << ans << '\n';
```

**Aur Java me.**

```java
static long countAtMost(long x) {
    long j = n;
    long total = 0;
    for (int i = 0; i < n; i++) {
        while (j > 0 && s[i] + (j - 1) * d[i] > x) j--;
        if (j == 0) break;
        total += j;
        if (total >= k) return total;
    }
    return total;
}

// in main, after reading:
long lo = s[0];
long hi = s[n - 1] + (long) (n - 1) * d[n - 1];
long ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (countAtMost(mid) >= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
System.out.println(ans);
```

Code 0-based hai: program ki row `i` statement ki row `i + 1` hai, aur column `j` (1-based, `1..n`) ka price `s[i] + (j - 1) * d[i]` hai. `j` jaan boojh kar `long long` / `long` hai: tab `(j - 1) * d[i]` 64-bit product hai. `hi` ke liye `(long long)(n - 1)` yahi karta hai, jahan `n` ek `int` hai.

> **Note:** Yahan har row ek arithmetic sequence hai, isliye `c[i]` ka formula bhi hai: 0 agar `x < s[i]`, `n` agar `d[i] = 0`, warna `min(n, (x - s[i]) / d[i] + 1)`. Ye chalta hai, par isme 2 jaal hain: `d[i] = 0` se divide karna, aur negative number ko divide karna (C++ aur Java zero ki taraf round karte hain, Python neeche). Staircase me dono me se koi jaal nahi, aur ye sorted rows aur columns wale kisi bhi grid par chalta hai, chahe wo cell by cell diya gaya ho. Ek aur baat: yahi search half-open likhi ja sakti hai, `while (lo < hi)` aur "yes" par `hi = mid`; ye chapter har jagah closed form rakhta hai taaki yaad rakhne ko 1 hi template ho.

**Ye kitna kaam hai?** Zyada se zyada lagbhag 45 checks, har ek lagbhag `6 · 10^4` steps ka: lagbhag `2.7 · 10^6` steps. Heap ke `1.35 · 10^10` aur sort ke 7 GB ke saamne.

## Code likho

Agar decision question aur staircase saaf hain, to code chhota hai. Pehle sanity checks:

- Kya C++ aur Java me `s`, `d`, pointer `j`, `lo`, `hi`, `mid` aur `ans` sab 64-bit hain?
- Kya `lo = s[1]` (sabse sasta cell) hai, 0 nahi?
- Kya `hi = s[n] + (n - 1) · d[n]` (sabse mehenga cell) hai, 64 bits me nikaala hua?
- Kya test `count(mid) >= k` hai, "yes" par `ans = mid; hi = mid - 1` aur "no" par `lo = mid + 1`?
- Kya staircase har check me ek baar `j = n` se shuru hota hai, har row me nahi?
- Kya pointer sirf left jaata hai, `while (j > 0 && P[i][j] > x)` ke saath?
- Kya sample 1 `2`, sample 2 `-9`, aur sample 3 `3000000000` print karta hai?

**Padhne ke baare me.** Input sirf `2n + 2` numbers hai, zyada se zyada lagbhag `6 · 10^4`, isliye input ki speed zyada maayne nahi rakhti. Phir bhi hamesha ki tarah C++ me `ios::sync_with_stdio(false)`, Java me `In` class aur Python me `sys.stdin.buffer.read().split()` use karo.

**Cap ke baare me.** `if (total >= k) return total;` aisa number return karta hai jo asli ginti se chhota ho sakta hai. Ye theek hai: bulane wala use sirf `k` se compare karta hai. Agar debugging me kabhi `count(x)` print karo, to yaad rakho ki wo capped hai.

**Har version kya karta hai.** Saare 5 versions wahi search aur wahi staircase chalaate hain. Python `s[i] + (j - 1) * d[i]` apne bade integers se nikaalta hai, aur C version har jagah `long long` use karta hai. JavaScript version saade numbers use karta hai, jo yahan exact hain kyunki har price `2^53` se neeche hai.

**Fail hota test kya batata hai.** Agar sample 2 `0` ke saath fail ho, to `lo` dekho. Agar sample 3 negative number ke saath fail ho, to types dekho, khaas kar product `(j - 1) * d[i]`. Agar Example 4 `3` print kare, to test ka `>=` dekho. Agar bada test time out ho, to jaancho ki `j` har check me ek baar, row loop se pehle, `n` par set hota hai, uske andar nahi.

**Ise brute force ke against test karo.** Ek stress loop jisme `n` 1 se 8, chhote `s` `-10..10` me aur chhote `d` `0..3` me (taaki barabar prices har jagah hon), aur har `k` 1 se `n · n` tak, search ko "likho, sort karo, jagah `k` lo" se compare karta hai. Chhota `d` bahut ties banata hai, isliye ye `>=` ki jagah `>` ko turant pakad leta hai. Kuch `d = 0` wali rows aur kuch aise cards jodo jinme saare `s` negative hon.

[[code-tabs]]

Saare 5 versions sabse saste se sabse mehenge cell tak price par binary search karte hain, aur `≤ mid` wale cells staircase se ginte hain, `k` par capped.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain aur har check dekhte hain.

[[visual:tour-card-kth-dry-run]]

Search `5` (kaafi, 11 ya zyada cells), `-1` (5 cells, kam), `2` (9 cells, kaafi), `0` aur `1` (7 cells har ek, kam) aazmati hai. Pehla kaafi price `2` hai. Har check staircase par ek baar chalta hai; unme se koi bhi saare 16 cells nahi dekhta.

**Time complexity:** O(n · log R), jahan `R = P[n][n] - P[1][1] + 1` range ke prices ki ginti hai. Har check O(n) hai (staircase zyada se zyada `n` baar left aur `n` baar neeche jaata hai), aur search `floor(log2 R) + 1` checks karti hai: `R ≈ 3 · 10^13` ke liye zyada se zyada lagbhag 45. Numbers me: lagbhag `45 · 6 · 10^4 ≈ 2.7 · 10^6` steps. Ye chapter ka niyam hai, log(range) × check.

**Space complexity:** `s` aur `d` ke liye O(n). Card khud kabhi store nahi hota.

Dilchasp observations:

- **Value par search, jagah par nahi.** Hum jagahon par binary search nahi kar sakte, kyunki sorted list hamare paas nahi. Par prices par kar sakte hain, kyunki har price ke liye hum gin sakte hain.
- **"k-th sabse chhota" chhupa hua "first true" hai.** k-th sabse chhoti value sabse chhota `x` hai jiske liye `count(x) ≥ k`. Yahi idea har us list par chalta hai jise tum store kiye bina gin sakte ho: times table, 2 lists ke saare pair sums, saare pair differences.
- **Sorted rows aur columns staircase dete hain.** Saste cells ek aisi shakal banate hain jo neeche jaate hue sirf simatti hai, isliye 1 pointer use O(n) me chal leta hai.
- **`lo` aur `hi` problem se aate hain, aadat se nahi.** Yahan sabse sasta aur sabse mehenga cell muft me nikalte hain, aur wo negative prices ko bina kisi special case ke sambhaal lete hain.
- **Jawab hamesha asli price hai**, halaanki search aise prices aazmati hai jo card par nahi. Proof 2 lines ka hai: jawab ek "yes" hai, aur uske neeche sab "no".
- **Inputs `int` me aate hain; prices nahi.** Type chunne se pehle har formula ki had nikaalo.

Humne ise kaise test kiya:

- Brute force (likho, sort karo, jagah `k` lo) ne har chhota aur medium test jaancha.
- Chhote `d` aur kam alag `s` values wale cards har jagah ties banate hain aur `count(x) > k` pakadte hain.
- Saare `s` negative wale cards, aur `s[1] = -10^9` ke saath `k = 1`, 0 se shuru hone wali search pakadte hain.
- `10^9` tak `d` aur `3 · 10^4` tak `n` wale cards, aur wo edge test jiska jawab theek `2^31 = 2147483648` hai, 32-bit prices pakadte hain.
- `k = 1` aur `k = n · n` range ke dono sire jaanchte hain; flat rows (`d = 0`) aisi rows jaanchti hain jo poori 1 price ki hain.
- `k` `n · n / 2` ke paas aur `k = n · n` wale bade cards heap merge se `9 · 10^8` tak pops karwaate hain aur use time out karte hain.

Aam galtiyan:

- Card ko row by row padh kar `k`-th cell lena.
- Jab prices negative ho sakte hain tab search `lo = 0` se shuru karna.
- `s[i] + (j - 1) * d[i]` ko 32 bits me nikaalna, ya `(n - 1) * d[n - 1]` ko 2 `int`s se nikaal kar baad me `long long` me rakhna.
- `count(x) >= k` ki jagah `count(x) > k` test karna.
- Har row par staircase pointer `j = n` reset karna, jo ek check ko O(n^2) bana deta hai.
- Agar staircase ki jagah formula use karo, to `d[i] = 0` sambhaale bina `d[i]` se divide karna.
- Saare `n · n` prices likhna, ya unhe heap se `k` baar merge karna.

Is chapter ke related problems: `kth-in-times-table` (grid `i · j` par wahi "ginti se k-th" idea), `kth-cheapest-combo-meal` (saare sums `a[i] + b[j]` ka grid, 2 pointers se gina) aur `kth-closest-height-gap` (k-th sabse chhota pair difference). Pichhle chapter se, `count-sorted-grid-at-most` theek staircase count hai, kai budgets ke liye.

Interview follow-ups:

- **Agar grid cell by cell diya ho, `n ≤ 300`?** Wahi search aur staircase chalte hain, `P[i][j]` array se padh kar. Wahan saare `n^2` values sort karna bhi chalta hai (O(n^2 log n)); binary search O(1) extra memory leti hai.
- **Agar rows ki lambai alag ho, `m[i]`?** Staircase tab bhi chalta hai agar columns jahan hain wahan sorted rahein; jab row ki apni lambai chhoti ho to `j` wahin se shuru karo.
- **Agar kai customers ke liye `k` diya ho?** Har `k` ke liye 1 search: O(q · n · log R). Bahut saare `k` ke liye queries sort karke ek baar chalo, ya zyada precompute karo.
- **Agar hume k-th sabse bada chahiye?** Wo usi list ki jagah `n · n - k + 1` hai.
- **Agar rows sorted hon par columns nahi?** Tab staircase toot jaata hai. Har row ko uski apni binary search (ya formula) se gino: har check O(n log n), phir bhi tez.
- **Agar prices real numbers hon, jaise `12.75` rupees?** 100 se guna karo aur paise me kaam karo, taaki har price phir integer ho. Agar ye mumkin na ho, to tay ginti ke steps (maan lo 100) tak binary search karo aur jab `hi - lo` bahut chhota ho to ruko; tab jawab sirf lagbhag hai, isliye jab integer version ho to wahi hamesha behtar hai.
- **Kya value range se poori tarah bacha ja sakta hai?** Haan, mushkil ideas se jo ek pivot cell chun kar uske aas paas ginte hain, par value search chhoti, exact aur saabit karne me aasaan hai, isliye interview me yahi jawab hai.

**Revision card:** decision "kya kam se kam `k` cells `≤ x` hain?", `x` me monotone; `[P[1][1], P[n][n]]` par first true, sabse sasta aur sabse mehenga cell (negative theek hai); 1 pointer wala staircase count jo sirf left jaata hai, `k` par capped; 64-bit prices; O(n · log R).

**Jab tum values ki list nahi bana sakte, to unhe gino: agar "kitne `≤ x` hain?" sasta hai aur `x` ke saath badhta hai, to k-th sabse chhota pehla `x` hai jiski ginti `k` tak pahunchti hai, aur `x` par binary search use log(range) checks me dhoondh leti hai.**
