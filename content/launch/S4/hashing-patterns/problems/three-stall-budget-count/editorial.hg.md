## Samasya

**`n` prices `a[1..n]` aur ek budget `T` diya hai. 3 alag positions `i < j < k` ki wo choices gino jinke liye `a[i] + a[j] + a[k] = T`. Alag stalls par barabar prices alag choices hain.**

```
Input:
6 10
2 5 3 5 2 3

Output:
8
```

Sirf prices 2, 3 aur 5 milkar 10 banati hain (`2 + 3 + 5`). Inme se har price 2 stalls par hai: price 2 stall 1 aur 5 par, price 3 stall 3 aur 6 par, price 5 stall 2 aur 4 par. Ek choice har price ka 1 stall chunti hai, to `2 · 2 · 2 = 8` choices hain.

## Samasya samjho

Turant code par mat koodo. Shabd "choice" me 2 rules chhupe hain, aur dono ginti ke liye maayne rakhte hain.

**Rule 1: choice 3 stalls ka ek set hai.** Irfan ko apne jaane ke order se matlab nahi, to "stall 1, phir 3, phir 2" wahi choice hai jo "stall 2, phir 1, phir 3". Har set ek baar ginne ke liye hum stalls hamesha badhte order me bolte hain: `i < j < k`. Statement me order ka bas yahi kaaran hai.

**Rule 2: stalls gine jaate hain, prices nahi.** Agar 2 stalls dono 5 rupaye me bechte hain, to inme se 1 ya doosra chunna 2 alag choices deta hai. To jawab is par nirbhar hai ki har price kitne stalls par hai, sirf is par nahi ki kaunsi prices hain.

Aur 1 rule jo bhoolna aasaan hai:

- **Ek stall zyada se zyada ek baar use hota hai.** `T = 6` aur price 2 wale ek akele stall ke saath, `2 + 2 + 2` choice nahi hai. Price 2 wale 3 stalls ke saath ye theek 1 choice hai.

Ye raha Sample 1 positions ke saath:

| stall | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| price | 2 | 5 | 3 | 5 | 2 | 3 |

8 choices har wo `{x, y, z}` hain jisme `x ∈ {1, 5}` (price 2), `y ∈ {3, 6}` (price 3) aur `z ∈ {2, 4}` (price 5), badhte order me likhe hue. Jaise `{1, 2, 3}`, `{1, 3, 4}`, `{2, 5, 6}` aur `{4, 5, 6}`.

> **Note:** Ginti wali problem me "i < j < k" lagbhag hamesha "har set ek baar gino" kehne ka tareeka hai. Ye prices par koi shart nahi hai. Code se pehle poochho: "agar main 3 positions kisi bhi order me likhoon, to kya wahi cheez milti hai?" Agar haan, to order sirf hisaab-kitaab hai, aur tum jo bhi position sabse madadgaar ho use fix kar sakte ho.

Hal ka dhaancha, hal jaane se pehle:

```
read n, T and the prices -> fix 1 position -> count the matching pairs for the other 2 with a hash map -> add up -> print
```

### Input ke sawaal

- Kitne stalls? **1 se 4000 tak.** 3 se kam stalls ho to koi choice hi nahi.
- Price kitni badi? **1 se 10^9 tak.** Prices positive hain, aur repeat ho sakti hain.
- Budget kitna bada? **1 se `3 · 10^9` tak.** Ye akela hi 32-bit `int` ki had (`2,147,483,647`) se zyada hai, to `T` ko `long long` ya `long` me padho.
- Kya koi vaada hai ki koi choice hogi? **Nahi.** Jawab 0 ho sakta hai.

### Output ke sawaal

- Kitne numbers? **1,** choices ki ginti.
- Ye kitna bada ho sakta hai? Agar saari 4000 prices barabar hain aur `T` us price ka 3 guna hai, to 3 stalls ka har set kaam karta hai: `4000 · 3999 · 3998 / 6 = 10658668000`, lagbhag `1.07 · 10^10`. **Isko 64 bits chahiye.**
- Kya code ke andar jod overflow ho sakte hain? `a[j] + a[k]` zyada se zyada `2 · 10^9` hai, aur `T - a[j] - a[k]` lagbhag `-2 · 10^9` aur `3 · 10^9` ke beech hai. Dono `int` me nahi aate. Inhe bhi 64 bits me rakho.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se ginte hain.

**Example 1:** Sample 1, `T = 10`, prices `2 5 3 5 2 3` → `8`.

**Kyun ye example?** Har zaroori price do baar aati hai, to jawab counts ka product hai. Jo solution sirf ye yaad rakhta hai ki price hai ya nahi, wo 8 ki jagah 1 tareeka paata hai.

**Example 2:** `T = 300`, prices `100 100 100 100` → `4`.

**Kyun ye example?** Choice ke saare 3 stalls ki price same hai. Ginti hai "4 me se 3 stalls chunne ke tareeke", jo 4 hai. Jo solution 1 stall ko 2 roles nibhane deta hai wo zyada paata hai.

**Example 3:** `T = 3000000000`, prices `1000000000 1000000000 1000000000` → `1`.

**Kyun ye example?** Ye sabse bada budget hai. `T` ko `int` me padhna, ya 2 prices ko `int` me jodna, yahan toot jaata hai.

**Example 4:** `T = 6`, prices `2 1 4 2` → `0`.

**Kyun ye example?** `2 + 2 + 2 = 6`, par price 2 wale sirf 2 stalls hain, aur ek stall do baar use nahi ho sakta. `1 + 4 + ...` ko ek aur 1 chahiye. To koi choice kaam nahi karti.

Chalo pehle triple se shuru karke Example 1 dheeme tareeke se ginte hain, taaki dhaancha dikhe. Hume `a[i] + a[j] + a[k] = 10` chahiye. Prices 2, 3 aur 5 hain; inme se 3 ka ek hi multiset 10 banata hai, `{2, 3, 5}`. `5 + 5` ko pehle hi 0 chahiye, `3 + 3` ko 4, `2 + 2` ko 6. To har choice price 2 ka 1 stall, price 3 ka 1, price 5 ka 1 hai: `2 · 2 · 2 = 8`.

Ye tark isliye chala kyunki humne stalls ko price se group kiya. Ab chalo ise waise karte hain jaise program karega, ek baar me 1 position, aur dekhte hain kya dohraaya jaata hai.

**Beech wala stall fix karo.** Triple ki beech wali position `j` lo. Har right stall `k > j` ke liye, left stall `i < j` ki price theek `T - a[j] - a[k]` honi chahiye. To har pair `(j, k)` ka sawaal hai: **`j` ke left me kitne stalls ki ye price hai?** Ye prefix me ek value ki ginti hai: hash map wala sawaal.

Chalo ise Example 1 par 0-based positions (`a = 2 5 3 5 2 3`) aur `j` ke left wali prices ke map `before` ke saath chalaate hain:

- `j = 0`, price 2. `before` khaali hai. Kuch nahi mil sakta. Phir price 2 jodo: `before = {2: 1}`.
- `j = 1`, price 5. Right stalls `k = 2..5` ki prices 3, 5, 2, 3 hain, to left price `10 - 5 - 3 = 2`, `0`, `3`, `2` honi chahiye. `before` me price 2 ka 1 stall hai, do baar mila (`k = 2` aur `k = 5` ke liye): 2 choices. Price 5 jodo: `before = {2: 1, 5: 1}`.
- `j = 2`, price 3. Right prices 5, 2, 3 ko left prices `2`, `5`, `4` chahiye. Mila: 1 (price 2) + 1 (price 5) = 2. Kul 4. 3 jodo.
- `j = 3`, price 5. Right prices 2, 3 ko `3`, `2` chahiye. Mila 1 + 1 = 2. Kul 6. 5 jodo: ab `before` me 5 do baar hai.
- `j = 4`, price 2. Right price 3 ko `5` chahiye. `before` me price 5 ke 2 stalls hain: 2 choices. Kul 8. 2 jodo.
- `j = 5`, price 3. Koi right stall nahi. Kul 8 hi rehta hai.

Kul 8, jaisa socha tha. Aur har choice theek ek baar mili: apne beech wale stall par.

Observations:

- **2 positions fix karne se teesri price tay ho jaati hai.** Ye lesson ka complement idea hai, `T - x` ki jagah `T - a[j] - a[k]` ke saath.
- **Map ko ginna hai, sirf yaad nahi rakhna.** `j = 4` par chahiye price 5 2 left stalls par hai, aur dono sahi choices hain.
- **Map me theek `j` ke left wale stalls hone chahiye.** `j` khud nahi, uske right ka kuch nahi. Tab `i < j < k` apne aap sach hai.
- **Har triple ka theek 1 beech wala hai.** To beech wale par ginne se har triple ek baar gina jaata hai, bina divide kiye aur bina double counting ke.

**Pehle ek galat mod.** "Mujhe bas jaanna hai ki left price hai ya nahi", koi kehta hai, aur counts ke map ki jagah left prices ka set rakhta hai. Example 1 par `j = 4` par set kehta hai "haan, 5 left me hai", aur code 1 jodta hai. **Par ye galat jawab deta hai!** Left me price 5 ke 2 stalls hain (positions 1 aur 3, stalls 2 aur 4), to 2 choices. Poore sample par set wala version 8 ki jagah 7 paata hai. **Seekh: jab problem positions ginti hai, to map me ye hona chahiye ki har value kitni positions par hai. Set "kya ye hai?" ka jawab deta hai, aur ye problem "kitne?" poochti hai.**

**Doosra galat mod.** Koi aur map ko loop ke shuru me update karta hai: pehle `a[j]` ko `before` me jodo, phir right stalls scan karo. Ye saaf-suthra lagta hai. Example 2 (`100 100 100 100`, `T = 300`) par, `j = 0` par jab hum `300 - 100 - 100 = 100` dhoondhte hain, map me pehle se stall 0 ki price hai, aur wo stall 0 ko hi dhoondh leta hai. Ye "choice" `{0, 0, k}` ginta hai, jo stall 0 ko do baar use karti hai. **Par ye galat jawab deta hai!** Code 4 ki jagah 10 print karta hai. **Seekh: "pichhle items ke saath gino" wale loop me, current item map me tabhi judta hai jab wo current item ki tarah use ho chuka ho. Dekho, phir jodo.**

**Teesra galat mod.** Ek chatur sa dikhne wala idea: stalls ke har pair ka jod ek map `pairSum` me daalo, phir har stall `k` ke liye `pairSum[T - a[k]]` jodo, aur ant me 3 se divide karo kyunki har triple apne 3 stalls me se har ek se milta hai. Example 2 par har pair ka jod 200 hai, to `pairSum = {200: 6}`, aur har stall `pairSum[200] = 6` paata hai: `4 · 6 = 24`, 3 se divide karke 8. **Par ye galat jawab deta hai!** Jawab 4 hai. Stall `k` ke liye gine pairs me wo pairs bhi hain jinme `k` khud hai, jaise `(k, x)`, jo stall `k` ko do baar use karte hain. Yahan har stall aise 3 bure pairs paata hai: `4 · 3 = 12` bure finds, aur `(24 - 12) / 3 = 4` sahi jawab hai. Ise theek karne ke liye har stall par sudhaar chahiye, aur map me `n² / 2` tak jod hote hain. **Seekh: jab tum poore array par pehle se hisaab lagate ho, to jis item par tum khade ho wo tumhare apne data me hai. Map ko step-by-step banana, taaki usme sirf 1 taraf ke items hon, ye problem muft me hata deta hai.**

### Brute force

Har triple try karo:

```
ways = 0
for i = 0 .. n-1:
    for j = i+1 .. n-1:
        for k = j+1 .. n-1:
            if a[i] + a[j] + a[k] == T: ways += 1
print ways
```

Ye saaf taur par sahi hai: ye 3 alag stalls ka har set theek ek baar, badhte order me, check karta hai.

Ye kitna dheema hai? Triples ki ginti `n(n - 1)(n - 2) / 6` hai. `n = 4000` ke liye ye lagbhag `1.07 · 10^10` hai. 1 nanosecond me 1 simple step par bhi ye 10 seconds se zyada ka kaam hai; hamara C++ version sabse bade tests par lagbhag 6 seconds chalta hai, jabki limit 1 second hai. Ye chhote tests ke liye achha checker hai, bas.

Barbaadi kahan hai? Sabse andar ka loop saare `k` sirf wo positions dhoondhne ke liye scan karta hai jinki price ek tay number `T - a[i] - a[j]` ke barabar hai. Kisi value ki copies ginne ke liye scan karna theek wahi hai jise hash map 1 look-up se badal deta hai.

### Optimal

Beech wali position `j` fix karo, right wali position `k` scan karo, aur left wali position map me dhoondho.

1. Ek hash map `before` rakho: price → us price wale stalls `i < j` ki ginti. Ye khaali shuru hota hai.
2. `j = 0, 1, ..., n - 1` ke liye:
   - har `k = j + 1 .. n - 1` ke liye jawab me `before[T - a[j] - a[k]]` jodo (missing ho to 0);
   - phir `before[a[j]]` me 1 jodo.
3. Jawab print karo.

Ye `n(n - 1) / 2` look-ups hain: `n = 4000` ke liye lagbhag `8 · 10^6`. Har ek average me O(1) hai.

Chalo Example 1 ka kaam table ki tarah dekhte hain (0-based):

| `j` | `a[j]` | `k > j` ke liye chahiye left prices | mila | kul | baad me `before` |
|---|---|---|---|---|---|
| 0 | 2 | 3, 5, 3, 6, 5 | 0 | 0 | `{2: 1}` |
| 1 | 5 | 2, 0, 3, 2 | 2 | 2 | `{2: 1, 5: 1}` |
| 2 | 3 | 2, 5, 4 | 2 | 4 | `{2: 1, 3: 1, 5: 1}` |
| 3 | 5 | 3, 2 | 2 | 6 | `{2: 1, 3: 1, 5: 2}` |
| 4 | 2 | 5 | 2 | 8 | `{2: 2, 3: 1, 5: 2}` |
| 5 | 3 | (koi nahi) | 0 | 8 | `{2: 2, 3: 2, 5: 2}` |

Jawab 8 hai. Row `j = 1` dekho: chahiye price 0 hai hi nahi (prices kam se kam 1 hain), aur look-up bas 0 lautaata hai. Negative chahiye prices bhi aise hi sambhalti hain.

Chalo Example 2 bhi check karte hain, `100 100 100 100` ke saath `T = 300`, jahan har chahiye price `300 - 100 - 100 = 100` hai:

- `j = 0`: 3 right stalls ko 100 chahiye, `before` khaali hai: 0. 100 jodo: `{100: 1}`.
- `j = 1`: 2 right stalls ko 100 chahiye, `before` me 1 hai: `1 + 1 = 2`. Jodo: `{100: 2}`.
- `j = 2`: 1 right stall ko 100 chahiye, `before` me 2 hain: 2. Kul 4. Jodo: `{100: 3}`.
- `j = 3`: koi right stall nahi.

Kul 4, 4 me se 3 stalls chunne ke tareekon ki ginti. Kyunki `a[j]` apne scan ke baad hi map me judta hai, koi stall kabhi apna hi left partner nahi gina jaata.

**Ye sahi kyun hai?** Koi bhi sahi choice `i < j < k` lo. Jab loop is `j` par hai aur andar ka loop is `k` par, map `before` me theek stalls `0..j-1` ki prices hain, aur stall `i` unme se ek hai jiski price `a[i] = T - a[j] - a[k]` hai. To ye choice us waqt jodi gayi `before[T - a[j] - a[k]]` choices me se 1 hai. Ulta, wahan gina har stall koi `i < j` hai jiski price sahi hai, to wo ek sahi choice `i < j < k` deta hai. Har sahi choice ka 1 beech wala `j` aur 1 right stall `k` hai, to wo theek ek baar gini jaati hai.

**Beech wala kyun fix karein, pehla ya aakhri kyun nahi?** Koi bhi position fix ho sakti hai, par beech wala triple ko "left me kuch" aur "right me kuch" me baant deta hai, aur left hissa har step par 1 stall badhta hai, jo rakhne me sabse aasaan map hai. Agar tum pehla stall `i` fix karo, to tumhe range `j..n-1` me prices ki counts chahiye jo `j` ke chalne ke saath badalti hai, aur uske liye ek doosra map chahiye jise chalte-chalte chhota karna padta hai. Ye chalta hai, par galti karna aasaan hai. Beech wala fix karne ke liye 1 map chahiye jo sirf badhta hai.

**C++.**

```cpp
unordered_map<long long, int> before;
before.reserve(2 * n);
long long ways = 0;
for (int j = 0; j < n; j++) {
    long long found = 0;
    for (int k = j + 1; k < n; k++) {
        auto it = before.find(T - a[j] - a[k]);
        if (it != before.end()) found += it->second;
    }
    ways += found;
    before[a[j]]++;
}
```

`a`, `T` aur key `T - a[j] - a[k]` sab `long long` hain. Look-up ke liye hum `find` use karte hain, `before[...]` nahi, kyunki `before[x]` har chahiye price ko count 0 ke saath nayi key ki tarah daal deta, jo map ko laakhon bekaar entries tak badha sakta hai aur sab kuch dheema kar deta hai. `reserve(2 * n)` map ka size ek baar tay kar deta hai, kyunki usme kabhi `n` se zyada keys nahi hoti.

**Java.**

```java
HashMap<Long, Integer> before = new HashMap<>();
long ways = 0;
for (int j = 0; j < n; j++) {
    long found = 0;
    for (int k = j + 1; k < n; k++) {
        Integer c = before.get(T - a[j] - a[k]);
        if (c != null) found += c;
    }
    ways += found;
    before.merge(a[j], 1, Integer::sum);
}
```

`a` ek `long[]` hai aur `T` ek `long`, to `T - a[j] - a[k]` ek `long` hai, jo look-up ke liye `Long` me box hota hai. Missing key ke liye `get` `null` lautaata hai, to jodne se pehle hum check karte hain. Boxing me samay lagta hai, par `8 · 10^6` look-ups phir bhi second ke ek hisse me chal jaate hain, Java limit se kaafi neeche.

**Ek aur O(n²) tareeka: sort aur 2 pointers.** Prices sort karo, pehla index `i` fix karo, aur baaki par 2 pointers andar ki taraf chalao taaki jod `T - a[i]` wale pairs milein. Ye bhi O(n²) me chalta hai, bina hash map ke. Par repeated prices ke saath tumhe barabar values ke poore blocks ek saath ginne padte hain (aur jab dono pointers same block me hon to `c · (c - 1) / 2` use karna padta hai), jahan bahut log phisalte hain. Map wala version repeats ko bina khaas cases ke sambhal leta hai, isiliye hum yahan wahi use karte hain.

## Code likho

Code se pehle sanity checks:

- Kya `T`, prices, chahiye price aur jawab sab 64-bit hain?
- Kya map **counts** rakhta hai, sirf maujoodgi nahi?
- Kya `a[j]` map me `k` wale scan ke **baad** judta hai, kabhi pehle nahi?
- Kya andar ka loop `k = j + 1` se shuru hota hai, taaki `k` kabhi `j` na ho?
- Kya missing key ko 0 maana jaata hai, use map me daale bina?
- `n < 3` par kya loops bas kuch nahi paate aur 0 print karte hain?

**Samay ke baare me.** Double loop `n = 4000` ke liye `n(n - 1) / 2 ≈ 8 · 10^6` look-ups karta hai. C++ me isme 0.1 second se kaafi kam lagta hai. Input chhota hai (zyada se zyada 4000 numbers), to padhne ki speed yahan maayne nahi rakhti; look-ups rakhte hain. Isiliye `find` bhi maayne rakhta hai: har chahiye price par `before[x]` laakhon keys daal deta.

**Python ke baare me.** Python me `dict.get` ke saath plain double loop 8 · 10^6 interpreted steps karta hai, jisme kuch seconds lagte hain. Reference har `j` ke liye chahiye prices ki list comprehension se banata hai aur unhe `sum(map(before.get, need, repeat(0)))` se ginta hai: `map` har key ke liye `get(key, 0)` interpreter ke C code ke andar call karta hai, to wahi kaam kai guna tez chalta hai. Ye wahi algorithm hai, bas andar ka loop built-in functions me dhakel diya gaya hai.

**Brute force se test karo.** Is problem ke liye stress test sasta aur bahut kaamyaab hai: ek chhota script `n` 12 tak aur prices 1 se 5 tak ke random inputs banata hai (chhoti prices bahut barabar values aur bahut triples deti hain), har input par tez solution aur triple loop chalata hai, aur pehle fark par ruk jaata hai. Kuch darjan inputs me ye counts ki jagah set, aur `a[j]` ko jaldi jodna, dono pakad leta hai, kyunki dono bugs ko dikhne ke liye sirf 1 repeated price chahiye. Ye `int` jawab nahi pakdega, kyunki chhote inputs ke chhote jawab hote hain; uske liye 4000 barabar prices wala haath se bana test chahiye, isiliye hidden tests me ek aisa hai.

[[code-tabs]]

C++ aur Java code line-dar-line milte hain: `n`, `T` aur prices padho, phir har beech wale stall ke liye right stalls scan karo, chahiye prices ki counts jodo, aur ant me beech wali price map me jodo. C me hash map nahi hai, to C version ek chhota sa khud likhta hai: 8192 slots ka array linear probing ke saath, jo zyada se zyada 4000 keys ke liye kaafi hai. JavaScript me har price, `T` aur har chahiye price `2^53` se neeche hai, to `Map` me aam `Number` keys bilkul sahi hain, aur jawab (zyada se zyada lagbhag `1.07 · 10^10`) bhi sahi rehta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Har beech wale stall ke liye hum chahiye left prices ki list dekhte hain, map unme se kitni paata hai, aur phir beech wale stall ko left side me judte dekhte hain.

[[visual:three-stalls-dry-run]]

Har beech wale stall par mili choices 0, 2, 2, 2, 2 aur 0 hain, kul 8. Map ant me har price ko do baar gina hua rakhta hai.

**Time complexity:** double loop `n(n - 1) / 2` look-ups karta hai, har ek average me O(1), to kul O(n²): `n = 4000` ke liye lagbhag `8 · 10^6` steps, jabki brute force ke liye lagbhag `1.07 · 10^10`.

**Space complexity:** map ke liye O(n), jisme zyada se zyada `n` alag prices hoti hain.

Dilchasp observations:

- **3 positions, 1 fix, 1 scan, 1 look-up.** Pairs se triples par jaane se 1 loop judta hai, 2 nahi: hash map hamesha 1 loop bachata hai.
- **Beech wali position fix karna natural hai.** "Left me sab kuch" ka map sirf badhta hai, aur `i < j < k` loop ke order me hi bana hai.
- **Positions ginne ke liye counts chahiye.** "Kya koi triple hai?" ke liye set kaafi hai, "kitne triples?" ke liye kabhi nahi.
- **Jawab n se kahin bada ho sakta hai.** 4000 stalls lagbhag `10^10` choices tak dete hain; jawab ka type worst case se chuno, `n` se nahi.
- **Chahiye price namumkin ho sakti hai.** Wo 0 ya negative ho sakti hai; look-up bas kuch nahi paata.

Humne ise kaise test kiya:

- Brute force ne, har triple try karke, har chhota test check kiya.
- Repeated prices (Sample 1, `1 1 3 1 3`, sirf 2 tarah ki prices) counts ki jagah set pakadti hain.
- Barabar prices ke saath `T` us price ka 3 guna, scan se pehle beech wala stall jodna pakadta hai.
- 4000 barabar prices (`10658668000` choices) `int` jawab pakadti hain.
- `10^9` ke paas prices aur `3 · 10^9` ke paas `T` `int` jod aur `int` budget pakadte hain.
- Har jod se neeche, aur har jod se upar budgets check karte hain ki 0 print ho.
- Kai shapes me 4000 stalls O(n³) brute force pakadte hain, jise lagbhag 6 seconds chahiye.

Aam galtiyan:

- Right stalls scan karne se pehle `a[j]` ko map me jodna.
- Counts ke map ki jagah prices ka set use karna.
- Jawab, `T` ya `T - a[j] - a[k]` ko 32-bit `int` me rakhna.
- C++ me `map[x]` se dhoondhna, jo har chahiye price daal deta hai aur map bhar deta hai.
- Pehla index fix karna aur `j` chalne par "right side" map se stalls hatana bhoolna.

Is chapter ki related problems: `tiffin-pair-earliest` (2-number wala version: map me complement `T - x`), `sum-divisible-pairs-count` (aise pairs jinke remainders ek-doosre ko poora karte hain) aur `xor-partner-pairs` (aise pairs jinka partner `a[i] XOR x` hai).

Interview follow-ups:

- **Agar hume 4 stalls chahiye?** Teesri position `k` ko left se right chalao, `i < j < k` ke liye jod `a[i] + a[j]` ke map ke saath. Har `l > k` ke liye `pairs[T - a[k] - a[l]]` jodo; phir `i < k` wala har jod `a[i] + a[k]` map me daalo. Ye O(n²) look-ups aur inserts hain, par map me `n² / 2` tak jod ho sakte hain, to pehle memory ke baare me poochho.
- **Agar 3 prices alag values honi chahiye, sirf alag stalls nahi?** Alag prices par unki counts ke saath kaam karo aur guna karo: `x < y < z` ke liye `cnt[x] · cnt[y] · cnt[z]`.
- **Agar hume zyada se zyada `T` jod wale triples chahiye?** Ab map madad nahi karta, kyunki bahut si prices fit hoti hain. Sort karo aur 2 pointers use karo: har `i` ke liye O(n) me zyada se zyada `T - a[i]` jod wale pairs gino.
- **Agar `n` 10^5 hota?** O(n²) 5 · 10^9 hai, bahut dheema. Agar prices chhoti hain (maan lo zyada se zyada 10^5), to prices ko array me gino aur pair sums ko convolution (FFT) se jodo, repeated stalls ka dhyaan rakhte hue.
- **Agar sirf jaanna hai ki koi choice hai ya nahi?** Wahi loop chalta hai, aur tum pehli milne par ruk sakte ho. Tab sach me set kaafi hai.

**Revision card:** beech wala `j` fix karo; `before` = `j` ke left wali prices ki counts; har `k > j` ke liye `before[T - a[j] - a[k]]` jodo; phir `before[a[j]] += 1`; O(n²); har jagah 64-bit; scan se pehle kabhi mat jodo, kabhi set nahi, kabhi `int` nahi.

**Jab triple ko target chhoona ho, beech wali position fix karo, right wali position chalne do, aur left side ke hash map ko 1 step me "kitne?" ka jawab dene do.**
