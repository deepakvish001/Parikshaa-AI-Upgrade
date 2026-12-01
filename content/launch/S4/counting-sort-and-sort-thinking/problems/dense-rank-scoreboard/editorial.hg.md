## Samasya

**`n` teams ke scores baithne ke order me diye hain. Har team ka dense rank usi order me print karo. Kisi score ka dense rank hai 1 + usse bade alag scores ki sankhya, to barabar scores ek rank share karte hain aur koi rank number chhoot ta nahi.**

```
Input:
5
70 85 70 100 85

Output:
3 2 3 1 2
```

Alag scores 100, 85 aur 70 hain. 100 sabse bada hai, to wo rank 1 hai. 85 ke upar 1 alag score hai, to wo rank 2 hai. 70 ke upar 2 alag scores hain, 100 aur 85, to wo rank 3 hai. Team 1 ka score 70, team 2 ka 85, aur aage aise hi, to line `3 2 3 1 2` hai.

## Samasya samjho

Turant code par mat koodo. Rojmarra me rank ke kai matlab hote hain, to chalo wo pakka karte hain jo hume chahiye.

Rank hai **1 + un alag scores ki sankhya jo bade hain**. Shabd **alag** par dhyaan do. Scores 90, 90 aur 80 ke saath:

- 90 wali 2 teams ke upar koi bada score nahi. Dono rank 1.
- 80 wali team ke upar 1 alag bada score hai, 90. Rank 2.

To board 1, 1, 2 padhta hai. Cricket points table ya school merit list aksar alag tareeke se karti hai: wahan 80 rank 3 hota, kyunki 2 **teams** usse aage hain. Ise competition rank kehte hain, aur ye tie ke baad numbers chhod deta hai. Hamara board kabhi nahi chhodta: ise **dense** rank kehte hain.

Ab wo details jo output tay karti hain:

- **Sabse bada score rank 1 hai.** Zyada behtar hai.
- **Barabar scores ek rank share karte hain.**
- **Usse neeche wale score ko theek agla number milta hai.** Rank numbers me koi gap nahi.
- **Output baithne ke order me hai:** pehle team 1 ka rank, phir team 2 ka, aur aage. Board ka order nahi.

Hal ka dhaancha, hal jaanne se pehle:

```
read scores -> find each score's place among the different scores, from the top -> print the ranks in seating order
```

### Input ke baare me sawaal

- Kitni teams? **1 se 2 · 10^5 tak.**
- Score kitna bada? **0 se 10^9 tak.** Har score ke liye 1 box wale count array ke liye bahut bada.
- Kya scores dohra sakte hain? **Haan,** aur dohraav hi dense ranks ko 1, 2, 3, ..., n se alag banaata hai.
- Kya input sorted hai? **Nahi.** Ye baithne ke order me hai.

### Output ke baare me sawaal

- Kitne numbers? **Theek `n`,** har team ka 1.
- Sabse bada sambhav rank kya hai? **Alag scores ki sankhya,** zyada se zyada `n`. Agar saare scores alag hon, to ranks 1 se `n` ka ek pherbadal hain.
- Kya jawab unique hai? **Haan.** Har team ka rank sirf scores par nirbhar hai.

> **Note:** Jab bhi jawab "har element ke liye, input order me" ho, aur natural tareeka sort karta ho, to shuru se plan karo ki har sorted value apni asli position tak kaise waapas pahunchegi. Wo plan hai wo index jo tum saath le kar chalte ho.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** scores `70 85 70 100 85` → `3 2 3 1 2`.

**Kyun ye example?** Isme 2 ties hain, 3 alag scores, aur sabse bada score line ke beech me baitha hai. Agar tumhare ranks board order me nikalte hain, to `1 2 2 3 3` milta hai, jo saaf taur par jawab nahi.

**Example 2:** scores `50 50 50 50` → `1 1 1 1`.

**Kyun ye example?** Sab barabar hain. Koi alag score bada nahi, to sab rank 1 hain. Jo program har team ko sorted board par uski row number de, wo `1 2 3 4` print karega.

**Example 3:** scores `0 1000000000 7 7 999999999 0` → `4 1 3 3 2 4`.

**Kyun ye example?** Range ke dono sire maujood hain, aur 2 ties hain. Sabse zaroori, ye dense rank ko competition rank se alag karta hai. 0 wali teams se 4 teams ke score bade hain, to competition rank 5 hai. Par sirf 3 **alag** scores bade hain (10^9, 999999999 aur 7), to dense rank 4 hai.

Chalo Example 1 haath se karte hain. Koi bhi pehle scores ko bade se chhote likhega:

```
100  85  85  70  70
```

Phir is list par shuru se ek rank counter ke saath chalo. Pehla score, 100, rank 1 hai. Agla, 85, naya score hai, to rank 2 par jaata hai. Agla 85 wahi score hai, to 2 hi rehta hai. Phir 70 naya hai: rank 3. Aakhri 70 3 rehta hai. To 100 → 1, 85 → 2, 70 → 3.

Ab line par waapas jao aur har team dekho: team 1 ka 70 → 3, team 2 ka 85 → 2, team 3 ka 70 → 3, team 4 ka 100 → 1, team 5 ka 85 → 2. Isse `3 2 3 1 2` milta hai.

Dekho aakhri kadam me humne kya kiya: hum line par waapas gaye aur har team ka score **dekha**. Sort ke baad akeli list `100 85 85 70 70` hume nahi batati ki 100 team 4 ka hai. Hume ise kisi tarah yaad rakhna pada.

Observations:

- **Sorted order me (bade se chhote), rank sirf tab badalta hai jab score badle,** aur tab theek 1 se. Yahi poora dense-rank niyam hai.
- **Sorting scores ko unki teams se door le jaati hai.** Har score ko apni team ki position saath le jaani hogi.
- **Barabar scores ko barabar ranks milte hain chahe wo kisi bhi team ke hon,** to sort me barabar scores ke beech ka order fark nahi daalta.
- **Jawab sirf alag scores ke set par nirbhar hai,** is par nahi ki kitni teams ek score share karti hain.

### Brute force

Paribhasha khud ek algorithm hai. Har team ke liye un alag scores ko gino jo bade hain:

```
D = the different scores (a set)
for each team i:
    c = 0
    for each d in D:
        if d > s[i]: c = c + 1
    print c + 1
```

Ye saaf sahi hai; ye paribhasha hi hai. Ye kitna dheema hai? Har ek `n` team ke liye ye saare `d` alag scores dekhta hai. Jab saare scores alag hon, `d = n`, to ye `n · n` checks hain. `n = 2 · 10^5` par ye **4 · 10^10 checks** hain, C++ me bhi lagbhag 40 second, 1 second ki limit ke muqaable. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

Barbaadi saaf hai: har team ke liye hum saare scores phir se dekhte hain, jabki jawab bas itna hai ki "alag scores me mera score upar se kitna door hai". Sorting har score ko ek baar me uski jagah rakh deti hai, sab teams ke liye ek saath.

### Optimal

Sort karo, par **jode** sort karo: (score, position). Position sort ke dauraan score ke saath jaati hai, to baad me bhi har score apni team jaanta hai.

1. `i = 0, 1, ..., n - 1` ke liye jode `(s[i], i)` banao.
2. Unhe score se sort karo, **sabse bada pehle**.
3. Sorted jodon par `rank = 0` aur `prev = -1` ke saath chalo (koi asli score -1 nahi, kyunki scores kam se kam 0 hain). Har joda `(score, i)` ke liye: agar `score ≠ prev`, to `rank += 1` aur `prev = score` karo. Phir `ans[i] = rank` set karo.
4. `ans[0], ans[1], ..., ans[n - 1]` print karo.

Chalo isse Example 3 ko index 0 se chalaate hain. Jode ye hain:

```
(0, 0) (1000000000, 1) (7, 2) (7, 3) (999999999, 4) (0, 5)
```

Score se sorted, sabse bada pehle:

```
(1000000000, 1) (999999999, 4) (7, 2) (7, 3) (0, 0) (0, 5)
```

- `(1000000000, 1)`: naya score, `rank = 1`, `ans[1] = 1`.
- `(999999999, 4)`: naya score, `rank = 2`, `ans[4] = 2`.
- `(7, 2)`: naya score, `rank = 3`, `ans[2] = 3`.
- `(7, 3)`: `prev` jaisa, `rank` 3 rehta hai, `ans[3] = 3`.
- `(0, 0)`: naya score, `rank = 4`, `ans[0] = 4`.
- `(0, 5)`: wahi, `ans[5] = 4`.

`ans` hai `4 1 3 3 2 4`. Sahi. Ye bhi check karo ki sabse bada rank, 4, alag scores ki sankhya, 4, ke barabar hai. Ye accha self-check hai: **aakhri rank alag scores ki ginti hai**.

**Ye sahi kyun hai?** Sorted list me scores baayen se daayen ghatte hain. Jab hum pehli baar score `x` wale jode par pahunchte hain, to `x` se bada har alag score usse pehle aa chuka hai, aur har ek ne `rank` ko theek ek baar badhaaya, jab wo pehli baar aaya. To us pal `rank` hai 1 + (`x` se bade alag scores ki sankhya), jo `x` ka dense rank hai. Usi `x` wale baad ke jode `rank` nahi badalte, to unhe wahi value milti hai. Aur `ans[i]` us value ko team ki apni position par rakhta hai, to `ans` ko index order me print karna baithne ka order deta hai.

Ab lalchaane wale galat mod.

Pehla jaana-pehchaana sports-table rank hai: `ans = position on the board + 1`, aur barabar scores apne theek upar wali team ka rank copy karte hain. Example 1 par board `100 85 85 70 70` hai, to ye 100 → 1, 85 → 2, 70 → 4 deta hai. Output `4 2 4 1 2` hai. **Par isse galat jawab milta hai!** Board 70 → 3 chahta hai, kyunki uske upar sirf 2 **alag** scores hain. Seekh: statement me rank ki paribhasha padho; "1 + bade alag scores ki sankhya" ka matlab hai rank counter sirf score badalne par, 1 se, chalta hai.

Doosra galat mod disha hai. Kai languages default me chhote se bade sort karti hain. Agar tum us order par shuru se chalo, to **sabse chhota** score rank 1 paata hai. Example 1 par `1 2 1 3 2` milta hai. Ya to "bada pehle" se sort karo, ya badhte array par aakhir se chalo. Hamara Java hal doosra karta hai.

Teesra galat mod akele scores sort karna hai. Tumhe sahi ranks milte hain, par board order me: Example 1 par `1 2 2 3 3`. Teams kho gayi. Isi wajah se jode chahiye.

> **Note:** "Sort karo, phir har asli position ka jawab do" ek pattern hai jo baar-baar milega: k sabse chhoti positions, aane ka order, do lists milaana. Auzaar hamesha wahi hai: `(value, index)` jode sort karo, phir index se jawab waapas likho.

Ek doosra sahi tareeka bhi hai, jaanne laayak kyunki isme jode bilkul nahi chahiye. Scores copy karo, copy ko bade se chhote sort karo aur dohraav hata do. Ab alag scores ek list `u` me khade hain, aur score `x` ka dense rank bas `u` me uski 1-based jagah hai. Har team ke liye `s[i]` ko `u` me binary search se dhoondho, ya `u` se bane hash map se jo har score ko uski jagah se jodta hai. Example 1 par `u = 100 85 70`, to 70 jagah 3 par hai aur 85 jagah 2 par. Ye bhi O(n log n) hai. Ye walk se thoda zyada code hai, par dense rank ka matlab bahut saaf dikhata hai: **alag scores ki list me score ki jagah**. Dono tareeke har test par same jawab dete hain.

**C++: (score, position) ke saath `vector<pair<int, int>>`, aise comparison se sorted jo bade scores pehle rakhe.**

```cpp
vector<pair<int, int>> p(n);
for (int i = 0; i < n; i++) p[i] = {s[i], i};
sort(p.begin(), p.end(), [](const pair<int, int>& x, const pair<int, int>& y) {
    return x.first > y.first;
});
vector<int> ans(n);
int rank = 0, prev = -1;
for (auto& [score, i] : p) {
    if (score != prev) {
        rank++;
        prev = score;
    }
    ans[i] = rank;
}
```

Kyunki barabar scores ko barabar ranks milte hain, isse fark nahi padta ki `sort` barabar scores ko kisi bhi order me rakh de.

**Java: (score, position) ko 1 `long` me pack karo aur `long[]` sort karo.**

```java
long[] key = new long[n];
for (int i = 0; i < n; i++) key[i] = (long) s[i] * n + i;
Arrays.sort(key);
int[] ans = new int[n];
int rank = 0, prev = -1;
for (int t = n - 1; t >= 0; t--) {
    int score = (int) (key[t] / n), i = (int) (key[t] % n);
    if (score != prev) {
        rank++;
        prev = score;
    }
    ans[i] = rank;
}
```

Packing kyun? `score * n + i` bade score ke liye bada hota hai, position chahe jo ho, kyunki `i < n`. To keys sort karna score se sort karna hai. Aur `key / n` score waapas deta hai, `key % n` position deta hai. Guna `10^9 · 2 · 10^5 = 2 · 10^14` tak pahunch sakta hai, to ye `long` hona chahiye: `(long)` cast guna se **pehle** chahiye, warna guna `int` me overflow ho jaata hai. Aam vikalp, positions ka `Integer[]` comparator se sort karna, bhi sahi hai, par har element ek object hai, aur 2 · 10^5 boxed objects sort karna `long[]` sort karne se kai guna dheema hai.

## Code likho

Code se pehle sanity checks:

- Kya tum jode (score, position) sort karte ho, akele scores nahi?
- Kya sabse bada score pehle sambhaala jaata hai, ya to comparison se ya aakhir se chal kar?
- Kya `rank` sirf score badalne par badhta hai, aur theek 1 se?
- Kya `prev` aisi value se shuru hota hai jo koi score nahi ho sakta?
- Kya jawab `ans[position]` par likha jaata hai aur index order me print hota hai?
- Java me, kya packed key guna se pehle `long` me banti hai?

[[code-tabs]]

Saare 5 programs position jod kar sort karte hain, sorted order par ek baar chalte hain aur har rank ko uski team ki position par rakhte hain. C `qsort` ke saath ek `struct` use karta hai, JavaScript aur Python positions ke array ko score se sort karte hain, C++ jode sort karta hai, aur Java packed `long` keys sort karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki ranks teams ki positions par kaise bharte hain.

[[visual:dense-rank-dry-run]]

Positions ka sorted order hai team 4, phir teams 2 aur 5, phir teams 1 aur 3. Rank sirf 3 baar badalta hai, har alag score par ek baar, aur har team ka rank `ans` me uski apni jagah par girta hai.

**Time complexity:** sort ke liye O(n log n), saath me walk aur printing ke liye O(n). `n = 2 · 10^5` par ye lagbhag 3.6 · 10^6 comparisons hain, brute force ke 4 · 10^10 checks ke muqaable.

**Space complexity:** jodon aur answer array ke liye O(n).

Dilchasp observations:

- **Rank counter ek "nayi value" counter hai.** Ye ginta hai ki upar se tumne kitne alag scores dekhe.
- **Position value ke saath safar karti hai.** C++ me pair, Java me packed `long`, Python me index array.
- **Barabar scores ke beech ka order yahan kabhi fark nahi daalta,** to stable sort ki zaroorat nahi.
- **Aakhri rank alag scores ki sankhya ke barabar hai.** Muft ka self-check.
- **Java me jode sort karne ka tez tareeka hai do numbers ko ek `long` me pack karna,** bas guna se pehle cast karo.

Humne ise kaise test kiya:

- Paribhasha khud, bade alag scores gin kar, ne har chhota test check kiya.
- Bahut ties wale inputs sports-table rank ko pakadte hain, jo numbers chhod deta hai.
- Badhte aur ghatte inputs sabse chhote score se diye gaye ranks ko pakadte hain.
- Har test me scores board order se bahar hain, to sorted order me print karna turant fail hota hai.
- 0 aur 10^9 ke scores, aur 10^9 ke paas 7 · 10^4 alag scores, sire aur Java packing check karte hain.
- 2 · 10^5 teams ke inputs sort ki speed aur output size check karte hain.

Aam galtiyan:

- Tie ke baad rank numbers chhodna.
- Sabse chhote score ko rank 1 dena.
- Akele scores sort karke teams kho dena.
- Java me `score * n` ko `int` me overflow karna.
- 2 · 10^5 values ke liye `Integer[]` ko comparator se sort karke time ganwaana.

Is chapter ki related problems: `exam-marks-counting-sort` (sorting jab values khud chhoti hon), `gaps-in-ticket-series` (sort ke baad padosiyon par chalo), aur `k-lightest-parcels-positions` (wahi (value, index) sort, positions batane ke liye).

Interview follow-ups:

- **Agar competition rank chahiye (1, 1, 3)?** Walk me, jab score badle, to 1 jodne ki jagah `rank` ko sorted list ki 1-based position par set karo.
- **Agar bahut queries hon "score x ka rank kya hai?"** Alag scores ki sorted list rakho aur pehle aise score ke liye binary search karo jo `x` se bada na ho; usse pehle ke scores ki sankhya, plus 1, rank hai.
- **Agar kam behtar ho, jaise race ka time?** Sabse chhota pehle sort karo; baaki wahi hai.
- **Agar scores ek-ek karke aayein aur har ek ke baad board update karna ho?** Tumhe aisa structure chahiye jo kisi score ke upar alag values jaldi gine, jaise balanced tree ya compressed scores par Fenwick tree. Wo course me aage aata hai.
- **Agar scores chhote hon, jaise 0 se 100?** Count array use karo: mark karo kaunse scores aate hain, phir boxes par 100 se neeche chalo aur har maujood score ko uska rank do. Ye bina sort ke O(n + range) hai.

**Revision card:** `(score, index)` jode sort karo, sabse bada pehle; `rank` 0 se shuru; jab score badle, `rank += 1`; `ans[index] = rank`; `ans` ko input order me print karo; O(n log n); Java: `(long) s[i] * n + i`.

**Jab tum "har element ke liye" jawab dene ke liye sort karte ho, to index ko sort ke paar le jao: sorted order jawab deta hai, aur index batata hai ki use kahan likhna hai.**
