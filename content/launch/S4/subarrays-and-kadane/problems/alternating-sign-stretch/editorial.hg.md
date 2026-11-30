## Samasya

**Ek row me `n` cards diye hain jin par numbers `a[1..n]` hain. Lagataar cards ka 1 block `l..r` chuno. Uska score `a[l] - a[l + 1] + a[l + 2] - ...` hai, jahan signs block ke pehle card par `+` se shuru hote hain aur phir baari-baari badalte hain. Ek block ka jo sabse bada score ho sakta hai, wo print karo.**

```
Input:
8
4 -3 2 6 -5 1 -2 3

Output:
17
```

Cards 4 se 8 ka block `6, -5, 1, -2, 3` hai. Uska score `6 - (-5) + 1 - (-2) + 3 = 6 + 5 + 1 + 2 + 3 = 17` hai. 2 karz wale cards, `-5` aur `-2`, block ki minus wali jagahon par baithe hain, to wo score se ghataane ki jagah usme jodte hain.

## Samasya samjho

Turant code par mat koodo. Ye lesson wale best-block problem jaisa dikhta hai, signs me ek twist ke saath. Wo twist hi poora problem hai, to chalo ise dhyaan se padhte hain.

- **Input** `n` integers ki 1 row hai. Card positive, 0 ya negative ho sakta hai.
- **Block** lagataar cards ki ek run `l..r` hai, kam se kam 1 card ke saath. Ye subarray hai: beech me card chhodna nahi.
- **Signs block ke hain, row ke nahi.** Block ke pehle card ko `+` milta hai, doosre ko `-`, teesre ko `+`, aur aise hi aage. Wahi card ek block me `+` aur doosre me `-` le sakta hai.
- **Jawab** saare blocks me sabse bada score hai.

Ye raha Sample 1, 3 alag blocks ke saath, ye dekhne ke liye ki signs kaise khiskte hain:

| card | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| a | 4 | -3 | 2 | 6 | -5 | 1 | -2 | 3 |
| block 1..3 | + | - | + | | | | | |
| block 2..4 | | + | - | + | | | | |
| block 4..8 | | | | + | - | + | - | + |

Block `1..3` ka score `4 - (-3) + 2 = 9` hai. Block `2..4` ka score `-3 - 2 + 6 = 1` hai. Card 3 dono me wahi card hai, par pehle block me wo `+2` hai aur doosre me `-2`. Block `4..8` 17 score karta hai, sabse achha.

**Minus madad kyun karta hai?** Karz wala card `+` ke neeche bura hai aur `-` ke neeche achha, kyunki `-(-5) = +5`. To sabse achha block apni odd jagahon (1st, 3rd, 5th, ...) par bade positive cards aur even jagahon par bade negative cards chahta hai. Block kahan shuru hota hai, ye tay karta hai ki kaunsa card kis tarah ki jagah par girega.

> **Note:** Interview me sabse pehle poochho "kya har block ke pehle card ko plus milta hai, ya sign row me jagah se aata hai?". 2 matlab alag problems dete hain. Yahan pehla matlab hai: sign block ke andar ki jagah se aata hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and a[1..n] -> 1 pass that keeps a few numbers per card -> print 1 number
```

### Input ke sawaal

- Kitne cards? **1 se 2 · 10^5 tak.** Akela card bhi sahi input hai, aur tab ek hi block hai, wahi card.
- Number kitna bada? **-10^9 se 10^9 tak.** Ye 0 ho sakta hai aur negative bhi.
- Kya saare cards negative ho sakte hain? **Haan.** Isse har score negative nahi ho jaata: `-1 - (-2) = 1`.
- Kya saare cards barabar ho sakte hain? **Haan.** Tab even lambai ka har block 0 score karta hai, aur odd lambai ka har block card ki value.

### Output ke sawaal

- Kitne numbers? **1.**
- Kya jawab negative ho sakta hai? **Haan,** jab har block 0 se neeche score kare. Jaise akela card `-7`, ya badhte karz `-9 -5 -4`.
- Ye kitna bada ho sakta hai? Jab saare signs madad karein, har card 10^9 tak jodta hai, to 2 · 10^5 cards ka block `2 · 10^5 · 10^9 = 2 · 10^14` score kar sakta hai. `int` `2,147,483,647` par ruk jaata hai. `10^9, -10^9, 10^9` jaise bas 3 cards `3 · 10^9` dete hain aur use paar kar jaate hain. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch inputs haath se hal karte hain.

**Example 1:** Sample 1, `4 -3 2 6 -5 1 -2 3` → `17`.

**Kyun ye example?** Isme positive aur negative cards mile-jule hain, aur sabse achha block card 4 se shuru hota hai, row ke beech me, ek even card number par. Iske karz wale cards minus wali jagahon par girte hain. Jo hal blocks ko sirf cards 1, 3, 5, ... se shuru karta hai wo ise nahi dhoondh sakta.

**Example 2:** `-9 -5 -4` → `-1`.

**Kyun ye example?** Har block 0 se neeche score karta hai: akele cards `-9`, `-5`, `-4` hain; jode `-9 - (-5) = -4` aur `-5 - (-4) = -1` hain; saare 3 milkar `-9 + 5 - 4 = -8` dete hain. Sabse achha `-1` hai. Jo hal apna best 0 se shuru karta hai wo 0 print karta hai, jo koi block nahi deta.

**Example 3:** `5 20 4` → `20`.

**Kyun ye example?** Sabse achha block akela 1 card hai. 2 ya zyada cards ka koi bhi block jisme 20 ho, ya to us par minus daalta hai ya uske baad wala 4 ghata deta hai. Jo hal 1 card wale blocks bhool jaata hai wo 16 print karta hai.

**Example 4:** `-5 3` → `3`.

**Kyun ye example?** Ye chhota hai aur sign ka niyam sabse saaf dikhata hai. Block `-5, 3` `-5 - 3 = -8` score karta hai, kyunki pehle card ko `+` milta hai chahe wo karz ho. Uska palta roop, `-(-5) + 3 = 8`, sahi score nahi hai. Jawab akela card 3 hai.

Chalo card 1 se shuru karte hain aur Example 3, `5 20 4`, ke har block ko haath se likhte hain. 0-based indexes ke saath, jaise code me, cards hain `a[0] = 5`, `a[1] = 20`, `a[2] = 4`.

- Index 0 se shuru: `[5] = 5`, `[5, 20] = 5 - 20 = -15`, `[5, 20, 4] = -15 + 4 = -11`.
- Index 1 se shuru: `[20] = 20`, `[20, 4] = 20 - 4 = 16`.
- Index 2 se shuru: `[4] = 4`.

Sabse bada 20 hai. Dekho har row kaise badhti hai: ek start se hum right chalte hain aur agla card pichhle wale ke ulte sign ke saath jodte hain. Yahi brute force hai, aur ye abhi se kaam karta hai.

Observations:

- **Block `l..r` me card `r` ka sign `+` hai jab `r - l` even ho aur `-` jab odd ho.** To ye sirf start se doori par tika hai.
- **Row ke signs `b[i] = (-1)^i · a[i]` se fix karo.** Tab even index se shuru hone wala block theek `b[l] + ... + b[r]` score karta hai, aur odd index se shuru hone wala block theek `-(b[l] + ... + b[r])`. Sample 1 par `b = 4, 3, 2, -6, -5, -1, -2, -3` hai, aur block `3..7` (indexes) `-(-6 - 5 - 1 - 2 - 3) = 17` score karta hai.
- **Card ka sign uske padosi ke sign par tika hai.** Agar block me card `i - 1` par `+` hai, to card `i` par `-` hai, aur ulta bhi. `+` wala card naye block ka pehla card bhi ho sakta hai. `-` wala card kabhi nahi.
- **Kam se kam O(n) chahiye.** Har card jawab badal sakta hai, to har card padhna padega.

**Pehle ek galat raasta.** Lesson ka Kadane saamne hai, to haath likh deta hai "`a` par Kadane". Example 4, `-5 3`, par ye 3 deta hai, sahi jawab, par sirf kismat se. Sample 1 par, seedha Kadane sabse achha seedha jod dhoondhta hai, `4 + (-3) + 2 + 6 = 9`, aur use jawab keh deta hai. **Lekin ye galat jawab hai!** Jawab 17 hai. Seedha Kadane signs ko poori tarah nazarandaaz karta hai. **Seekh: koi jaana-pehchaana algorithm dobara use karne se pehle check karo ki wo jo cheez maximise karta hai, wahi cheez problem maang raha hai.**

**Ek doosra galat raasta, aur zyada lalchaane wala.** `b` wale observation ke saath lagta hai ki bas 2 Kadane chahiye: `b` par Kadane chalao (even indexes se shuru hone wale blocks ke liye) aur `-b` par (odd indexes se shuru hone wale blocks ke liye), aur bada print karo. Sample 1 par ye 17 print karta hai, sahi jawab. Example 2, `-9 -5 -4`, par hume `b = -9, 5, -4` milta hai. `b` par Kadane block `[5]` dhoondhta hai, jod 5 ke saath. `-b = 9, -5, 4` par ye `9 - 5 + 4 = 9` dhoondhta hai. Ye 9 print karta hai. **Lekin ye galat jawab hai!** Jawab -1 hai. Kya galat hua? `b` par Kadane ne index 1 wala block chuna, ek odd start, jahan `b`-jod 5 ka matlab asli score -5 hai. `-b` par Kadane ne index 0 wala block chuna, ek even start, jahan asli score `-9` hai. Har Kadane sirf aadhe starts ke liye sahi hai, aur seedha Kadane naya block kahin bhi shuru kar sakta hai. Us niyam ke bina ye sabse bada `|score|` print karta hai, sabse bada score nahi. **Seekh: transform tabhi surakshit hai jab uske niyam saath hon. Yahan niyam hai "`b` par block sirf even index se shuru ho sakta hai; `-b` par sirf odd index se".**

### Brute force

Seedha tareeka upar wala haath ka run hai: har start aazmao, right chalo, har kadam par sign palto.

```
best = -infinity
for l = 0 .. n - 1:
    s = 0, sign = +1
    for r = l .. n - 1:
        s += sign * a[r]
        sign = -sign
        best = max(best, s)
print best
```

Ye saaf taur par sahi hai, kyunki ye har block ko theek waise score karta hai jaise statement kehta hai. Ye 64-bit `s` aur `best` use karta hai, aur `best` sabse chhoti value se shuru hota hai, 0 se nahi.

Ye kitna dheema hai? `n (n + 1) / 2` blocks hain, aur har ek 1 step leta hai. `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^10` steps hai. Tez machine bhi lagbhag 10^9 simple steps per second karti hai, to ise 1 second ki limit ke saamne 20 second ya zyada chahiye. Hamare tests me C++ version lagbhag 14 second leta hai. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Ek fixed end `r` ke liye brute force `r + 1` alag starts dekhta hai. Par agle card ke liye un starts ki sirf 2 baatein maayne rakhti hain: un blocks me sabse achha score jo card `r` par `+` daalte hain, aur un me sabse achha jo card `r` par `-` daalte hain. Har doosra start in 2 me se kisi ek se haarta hai aur baad me kabhi nahi jeet sakta, kyunki dono me wahi agle cards jodne se kram wahi rehta hai. To hum 2 numbers ke alawa saare starts bhool sakte hain.

### Optimal

Ye Kadane ka "naye sire se shuru karo ya badhaao" hai, 1 ki jagah 2 states ke saath.

- `plus` = us block ka sabse achha score jo **card `i` par khatam** hota hai aur card `i` par **`+`** daalta hai.
- `minus` = us block ka sabse achha score jo **card `i` par khatam** hota hai aur card `i` par **`-`** daalta hai.

Card `i` ko `+` kaise milta hai? Ya to wo naye block ka pehla card hai (score `a[i]`), ya usse pehle wale card par `-` tha (score `minus(i - 1) + a[i]`). Hum behtar wala lete hain:

```
plus(i) = a[i] + max(minus(i - 1), 0)
```

Ye theek Kadane hai: tabhi badhaao jab pichhla block kuch kaam ka ho, warna naye sire se shuru karo.

Card `i` ko `-` kaise milta hai? Sirf `+` wale card ke baad aakar. `-` wala card kabhi block shuru nahi kar sakta:

```
minus(i) = plus(i - 1) - a[i]
```

Yahan "naye sire se shuru" nahi hai, aur 0 ke saath koi `max` nahi. Wahi gayab option seedhe Kadane se poora farak hai.

**Pehla card.** Card 0 sirf apne block ka pehla card ho sakta hai, to `plus(0) = a[0]`. Card 0 par `-` ke saath khatam hone wala block hota hi nahi. Us namumkin state ko hum sabse chhote number ki tarah rakhte hain, C++ me `LLONG_MIN` aur Java me `Long.MIN_VALUE`. Tab card 1 par `max(minus, 0)` 0 hai, jiska matlab "naye sire se shuru", bilkul sahi, aur hum `LLONG_MIN` me kabhi kuch nahi jodte, to ye overflow nahi kar sakta.

Jawab saare cards par sabse bada `plus` ya `minus` hai. Ye `a[0]` se shuru hota hai, pehle card ka akela score, kabhi 0 se nahi.

Chalo ise Sample 1 par chalate hain, 0-based indexes ke saath:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| a[i] | 4 | -3 | 2 | 6 | -5 | 1 | -2 | 3 |
| plus | 4 | -3 | 9 | 6 | -2 | 12 | -2 | 17 |
| minus | none | 7 | -5 | 3 | 11 | -3 | 14 | -5 |
| best | 4 | 7 | 9 | 9 | 11 | 12 | 14 | 17 |

Kuch steps shabdon me:

- `i = 1`: `plus = -3 + max(none, 0) = -3` (card naye sire se shuru karta hai); `minus = 4 - (-3) = 7` (block `4, -3`).
- `i = 2`: `plus = 2 + max(7, 0) = 9` (block `4, -3, 2`); `minus = -3 - 2 = -5`.
- `i = 3`: `plus = 6 + max(-5, 0) = 6` (6 par naye sire se shuru karna badhaane se behtar hai); `minus = 9 - 6 = 3`.
- `i = 4`: `plus = -5 + 3 = -2`; `minus = 6 - (-5) = 11` (block `6, -5`).
- `i = 5`: `plus = 1 + 11 = 12`; `minus = -2 - 1 = -3`.
- `i = 6`: `plus = -2 + max(-3, 0) = -2`; `minus = 12 - (-2) = 14` (block `6, -5, 1, -2`).
- `i = 7`: `plus = 3 + 14 = 17`; `minus = -2 - 3 = -5`.

Sabse achha 17 hai, block `6, -5, 1, -2, 3` se, jaise haath ki jaanch me. `i = 3` dekho: 9 score wala purana block `4, -3, 2` phenk diya jaata hai kyunki 6 par `-` daalne se wo 3 ban jaata, jabki 6 par `+` ke saath naye sire se shuru karna 6 deta hai. Ye "naye sire se shuru" kaam karte hue hai. Baad me, `i = 4` par, `-5` par `-` ek tohfa hai: `6 - (-5) = 11`.

Example 2, `-9 -5 -4`: `plus` `-9`, `-5`, `-4` hai, aur `minus` none, `-9 - (-5) = -4`, `-5 - (-4) = -1`. Sabse achha `-1` hai. Koi 0 nahi aata, kyunki koi block khaali nahi.

Example 3, `5 20 4`: `plus` 5, 20, 4 hai aur `minus` none, `5 - 20 = -15`, `20 - 4 = 16`. Sabse achha 20 hai, card 1 par `plus` se, 1 card ka block.

> **Note:** "Namumkin" aur "0 ke barabar" ek cheez nahi. Card 0 par minus ke saath khatam hone wala block hota hi nahi; agar tum use 0 rakhoge, to `max(best, minus)` 0 ka aisa score bata sakta hai jo kisi block ka nahi, aur poore-negative input par 0 print hota hai. Namumkin states ke liye sabse chhoti value use karo, aur use sirf `max` se compare karo, usme kabhi kuch mat jodo.

**C++.**

```cpp
long long plus = a[0];
long long minus = LLONG_MIN;
long long best = a[0];
for (int i = 1; i < n; i++) {
    long long newPlus = a[i] + max(minus, 0LL);
    minus = plus - a[i];
    plus = newPlus;
    best = max({best, plus, minus});
}
```

Kram maayne rakhta hai. Naye `minus` ko **purana** `plus` chahiye, isliye hum pehle `newPlus` ek alag variable me nikaalte hain, phir `minus` update karte hain, phir `plus`. Pehle `plus = ...` likhne se `minus` nayi value use karega, ek chupa hua bug. `max({best, plus, minus})` ek initializer list leta hai, to ek saath 3 values compare karta hai.

**Java.**

```java
long plus = a[0];
long minus = Long.MIN_VALUE;
long best = a[0];
for (int i = 1; i < n; i++) {
    long newPlus = a[i] + Math.max(minus, 0L);
    minus = plus - a[i];
    plus = newPlus;
    best = Math.max(best, Math.max(plus, minus));
}
```

`Math.max` sirf 2 arguments leta hai, to hum 2 calls ek ke andar ek rakhte hain. `0L` comparison ko `long` me rakhta hai. Java me `int` overflow bina kisi error ke ghoom jaata hai, isliye har score shuru se `long` hona chahiye.

**Ye sahi kyun hai?** `i` par induction se. Maan lo `plus(i - 1)` aur `minus(i - 1)` sahi bests hain. Card `i` par `+` ke saath khatam hone wala koi bhi block ya to akela card hai, score `a[i]`, ya `i - 1` par `-` ke saath khatam hone wala block, plus `a[i]`. Doosri kism ka sabse achha `minus(i - 1) + a[i]` hai. To `plus(i)` aise saare blocks me sabse achha hai. "`-` card `+` card ke baad aata hai" ke saath wahi tark `minus(i)` deta hai. Har block kisi card par kisi sign ke saath khatam hota hai, to saare `plus` aur `minus` values me sabse bada hi sabse bada score hai.

**Complexity ke dabbe.** Brute force O(n^2) hai. Behtar kya ho sakta hai? Sorting cards ka kram tod deta hai, jo blocks ko define karta hai. Binary search ko kuch monotone chahiye, aur scores monotone nahi. O(n) ka matlab hai har card par O(1) kaam ke saath 1 pass, aur hamare 2 states theek wahi dete hain. Isse behtar nahi ho sakta, kyunki har card padhna padega.

**Dekhne ka ek aur tareeka, parity-restricted Kadane.** `b` wala idea galat nahi tha, bas uske niyam gayab the. `b` par Kadane chalao par naya start sirf even index par allow karo, aur `-b` par Kadane chalao par naya start sirf odd index par. Jis index par start allowed nahi, wahan running sum ko badhana hi padega. 2 bests me bada jawab hai. Ye wahi 2-state machine hai, alag kapdon me: even index par `b` wali run hamara `plus` hai, odd index par hamara `minus`, aur `-b` ke liye ulta.

**Aur ek teesra tareeka, prefix sums ke saath.** Maan lo `P[k] = b[0] + ... + b[k - 1]`. Tab block `l..r` `P[r + 1] - P[l]` score karta hai jab `l` even ho, aur `P[l] - P[r + 1]` jab `l` odd ho. Har end `r` ke liye even `l ≤ r` par sabse chhota `P[l]` aur odd `l ≤ r` par sabse bada `P[l]` rakho. Ye bhi O(n) hai, aur ek achhi jaanch ki 2-state version sahi hai.

## Code likho

Agar upar ki table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `plus` aur `best` `a[0]` se shuru hote hain, aur `minus` namumkin value se, 0 se nahi?
- Kya loop `i = 1` se shuru hota hai, taaki card 0 sirf shuruaati values se sambhle?
- Kya `plus` `max(minus, 0)` use karta hai (naya shuru karo ya badhaao), jabki `minus` bina `max` ke purana `plus` use karta hai?
- Kya naya `plus` `minus` update hone se pehle ek temporary me rakha jaata hai?
- Kya `best` har card par `plus` aur `minus` dono dekhta hai?
- Kya `a`, `plus`, `minus` aur `best` sab 64-bit hain?

**Input ke size ke baare me.** Sabse bade tests me 2 · 10^5 numbers hain, lagbhag 800 KB input. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`). Output 1 number hai. C version array rakhta bhi nahi: wo ek baar me 1 card padhta hai, kyunki har card sirf ek baar chahiye.

**Ise brute force ke saath test karo.** Yahan ek stress loop classic bugs jaldi pakadta hai: `n` 1 se 8 aur values -5 se 5 ke random arrays, 2-state code O(n^2) brute force ke saamne, pehle farak par ruko. `n = 1` aur ek negative card ke saath ye "best 0 se shuru" aur "`b` aur `-b` par Kadane" dono ek saath pakadta hai. "Sirf even starts" ko ye kuch koshishon me pakadta hai, kyunki lagbhag aadhe sabse achhe blocks odd index se shuru hote hain. Ye `int` overflow nahi pakdega, kyunki chhoti values chhote scores deti hain; uske liye 10^9 wala test chahiye, aur hidden tests me ek hai.

[[code-tabs]]

C++, Java aur Python code line-by-line milte hain: `n` aur cards padho, card 0 se `plus`, `minus` aur `best` set karo, phir 2 updates aur `max` ke saath 1 loop. Python dono states ko 1 tuple assignment me update karta hai, `plus, minus = a[i] + max(minus, 0), plus - a[i]`, jahan kuch bhi assign hone se pehle right side poori purani values se nikal jaati hai; isiliye use temporary nahi chahiye. JavaScript numbers ko 64-bit floats me rakhta hai, jo lagbhag 9 · 10^15 tak ke poore numbers ke liye theek hain; hamare scores size me 2 · 10^14 se neeche rehte hain, to seedhe numbers surakshit hain, aur `-Infinity` namumkin state hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Index 1 se aage har card ke liye hum `plus`, `minus` aur ab tak ka sabse achha dekhte hain.

[[visual:plus-minus-dry-run]]

`best` 7, 9, 9, 11, 12, 14, 17 chadhta hai, aur program 17 print karta hai. Bade uchhaal 2 karz wale cards par `minus` se aate hain: `-5` par 11 aur `-2` par 14.

**Time complexity:** O(n). Har card constant number of jod aur comparisons leta hai. `n = 2 · 10^5` ke liye ye lagbhag `10^6` simple steps hai, brute force ke lagbhag `2 · 10^10` ke saamne.

**Space complexity:** Input ke alawa O(1). Sirf `plus`, `minus` aur `best` rakhe jaate hain; C version array bhi nahi rakhta.

Dilchasp observations:

- **Jab 1 state kaafi na ho, ek state jodo.** Seedha Kadane poochhta hai "yahan khatam hone wala sabse achha block". Yahan agle card ka sign isse zyada par tika hai, to hum poochhte hain "yahan `+` ke saath khatam hone wala sabse achha block" aur "`-` ke saath". Kai Kadane variants (1 deletion ke saath, 1 flip ke saath, product ke saath) yahi chaal hain.
- **Kuch states naye sire se shuru nahi kar sakte.** `plus` ke paas "naye sire se shuru" ka option hai, `minus` ke paas nahi. Kaunse states block shuru kar sakte hain, ye likh lena aadha design hai.
- **Namumkin 0 nahi hai.** Card 0 par gayab `minus` sabse chhoti value hona chahiye. Use 0 rakhna ek block gadh deta hai.
- **Transform ko apne niyam chahiye.** `b = (-1)^i · a[i]` problem ko aam jod me badal deta hai, par tabhi jab har Kadane maane ki block kahan shuru ho sakta hai. Niyam ke bina `max |score|` milta hai.
- **Signs block me, row me nahi.** Wahi card ek block me madad karta hai aur doosre me nuksaan. Isiliye koi ek "achha" array nahi jis par seedha Kadane chalaya jaaye.

Humne ise kaise test kiya:

- O(n^2) brute force ne har sample, minimal, edge, random small aur output edge test check kiya.
- Akele negative cards, `-3 -2 -1` jaise badhte karz, aur bade badhte-karz tests best ko 0 se shuru karna pakadte hain.
- `-5 3` aur karz wale cards ke saath zyadatar inputs "`b` aur `-b` par Kadane" pakadte hain, jo sabse bada `|score|` print karta hai.
- `1 100 1 100`, `-V, +V, -V, ...` tests aur zyadatar random tests sirf even starts aazmana pakadte hain.
- `5 20 4`, badhte aur ghatte cards ke beech 10^9 ka akela card, aur `n = 1` 1 card wale blocks bhoolna pakadte hain.
- `10^9 -10^9 10^9`, aur `+10^9, -10^9, ...` ke 7 · 10^4 cards, scores ko 2^31 - 1 se bahut aage le jaate hain, jo `int` pakadta hai.
- Random aur alternating data ke 2 · 10^5 cards O(n^2) chaal pakadte hain.

Aam galtiyan:

- `a` par seedha Kadane chalana, signs nazarandaaz karke.
- `b` aur `-b` par Kadane chalana, kahin bhi naye starts allow karke.
- Sirf even index se shuru hone wale blocks aazmana.
- `best` ko 0 se shuru karna, ya namumkin `minus` ko 0 rakhna.
- 1 card wale blocks bhool jaana.
- Purane `plus` se `minus` nikaalne se pehle `plus` update kar dena.
- Scores ko 32-bit `int` me rakhna.

Is chapter ke related problems: `two-disjoint-best-stretches` (2 aise blocks chunne ke liye dono siron se Kadane jo overlap na karein), `best-stretch-one-deletion` (2 states wala ek aur Kadane: abhi koi din nahi hataya, ya 1 din hataya) aur `worst-loss-stretch` (sabse chhote jod ke liye Kadane, negated array par Kadane chalane jaisa, jo parity view ka `-b` wala aadha hissa karta hai).

Interview follow-ups:

- **Agar signs row se aayein, odd card numbers par `+` aur even par `-`?** Tab har card ka sign fixed hai, to `b` banao aur us par seedha Kadane chalao. 2-state machine ki zaroorat nahi.
- **Agar score me kam se kam `k` cards hone chahiye?** Ise lesson ke "kam se kam `k` lamba" idea se jodo: `b` ke prefix sums, aur kam se kam `k` peeche ke indexes me sabse achha start, even aur odd starts ke liye alag rakha hua.
- **Agar hume block bhi chahiye?** `plus` aur `minus` ke saath us block ka start index bhi rakho jisse har ek aaya. Jab `plus` naye sire se shuru ho, uska start `i` hai; warna wo `minus(i - 1)` ka start leta hai, aur `minus(i)` hamesha `plus(i - 1)` ka start leta hai.
- **Agar signs 3 ka pattern follow karein, jaise `+, +, -`?** 3 states use karo, pattern ki har jagah ke liye ek. Sirf pehli jagah wala state block shuru kar sakta hai.
- **Agar khiladi 2 blocks chun sake?** Is machine ko left se aur right se chalao, jaise `two-disjoint-best-stretches` me, aur har split ki dono sides ke bests jodo.

**Revision card:** `plus = a[i] + max(minus, 0)`, `minus = old plus - a[i]`; card 0: `plus = a[0]`, `minus` namumkin (`LLONG_MIN`); jawab = har `plus` aur `minus` ka max, `a[0]` se shuru; O(n) time, O(1) space, 64-bit; kabhi 0 se shuru mat karo, kabhi `-` card ko block shuru mat karne do.

**Jab agla kadam "ab tak ke sabse achhe" se zyada par tika ho, har halaat ke liye ek best rakho: states wala Kadane bhi Kadane hi hai.**
