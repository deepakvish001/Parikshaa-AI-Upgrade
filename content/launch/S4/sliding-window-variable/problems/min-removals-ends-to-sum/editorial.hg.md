## Samasya

**Wagons ki ek train ke loads `w[1..n]` diye hain, sab positive. Wagons sirf 2 siron se alag karo taaki alag kiye gaye loads ka jod theek `x` ho. Alag karne wale sabse kam wagons print karo, ya `-1` agar koi choice kaam na kare.**

```
Input:
7 6
2 1 5 1 1 3 2

Output:
3
```

Aakhri 3 wagons alag karo: `2 + 3 + 1 = 6`. Beech me bache 4 wagons, `2 1 5 1`, ko koi haath nahi lagata. 1 ya 2 siron ke wagons ki koi choice 6 nahi banati, to 3 sabse kam hai.

## Samasya samjho

Turant code par mat koodo. Moves aise khel jaise dikhte hain jisme har kadam par choice hai (aage ya peeche?), aur isse problem mushkil lagta hai. Chalo pehle dekhte hain ki moves asal me kya tay karte hain.

- **Train:** row me `n` wagons, har ek ka positive load `w[i]`.
- **Ek move:** abhi ka pehla wagon ya abhi ka aakhri wagon alag karo. Uska load `x` se ghatta hai.
- **Lakshya:** `x` ko **theek 0** hona hai. 0 se neeche jaana haar hai, jeet nahi.
- **Jawab:** sabse kam moves, ya `-1` jab ye ho hi na sake.

Ye raha asli tathya, aur ise dheere se kehna chahiye. **Moves ka kram maayne nahi rakhta.** Agar tum aage se 2 wagons aur peeche se 3 alag karte ho, to farak nahi padta ki tum aage, peeche, peeche, aage, peeche lo ya koi aur kram: wahi 5 wagons jaate hain. To ek plan bas 2 numbers hai, aage se `a` wagons aur peeche se `b`, jahan `a + b ≤ n`. Keemat `a + b` hai.

> **Note:** Jab problem moves ko ek baar me 1 karke batata hai, to poochho: "Kya moves ka kram nateeja badalta hai?" Yahan nahi badalta, aur ye ek khel ko 2 numbers ki choice bana deta hai. Interview me ye jaldi zor se kehna dikhata hai ki tumne sirf kahani nahi, dhaancha samjha hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, x and w[1..n] -> find the best pair (a, b) without trying them all -> print a + b or -1
```

### Input ke sawaal

- Kitne wagons? **1 se 2 · 10^5 tak.**
- Ek wagon kitna bhaari? **1 se 10^9 ton tak.** Kabhi 0 nahi, kabhi negative nahi. Ye bahut maayne rakhega.
- `x` kitna bada? **1 se 10^15 tak.** Ye poori train se bada bhi ho sakta hai.
- Kya train load ke hisaab se sorted hai? **Nahi.** Loads kisi bhi kram me aate hain.

### Output ke sawaal

- Kya print hota hai? **1 integer: moves ki ginti, ya `-1`.**
- Kya jawab 0 ho sakta hai? **Nahi.** `x ≥ 1`, to kam se kam 1 wagon jaana hi hai.
- Kya jawab `n` ho sakta hai? **Haan,** jab `x` theek poori train ho.
- Sums kitne bade? Poori train `2 · 10^5 · 10^9 = 2 · 10^14` ton tak rakhti hai, aur `x` `10^15` tak jaata hai. **Dono ko 64 bits chahiye:** C++ me `long long`, Java me `long`. Akela load `int` me aa jaata hai, aur yahi sums ke liye bhi `int` lene ka laalach deta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch trains haath se hal karte hain.

**Example 1:** `w = 2 1 5 1 1 3 2`, `x = 6` → `3`.

**Kyun ye example?** Iska jawab hai, isme sirf 1 sire ke wagons chahiye, aur seedha greedy idea ispar fail hota hai. Ye itna chhota hai ki har plan haath se aazmaaya ja sake.

**Example 2:** `w = 4 4 4`, `x = 12` → `3`.

**Kyun ye example?** `x` poori train hai. Har wagon jaata hai, aur beech me kuch nahi bachta. Bahut se hal "kuch rakho" sambhalte hain aur "kuch mat rakho" bhool jaate hain.

**Example 3:** `w = 5 6 7 8`, `x = 9` → `-1`.

**Kyun ye example?** Koi jawab nahi hai. Siron ke sums 9 ke upar se kood jaate hain, uspar nahi utarte, to output `-1` hona chahiye, sabse kareebi plan nahi.

**Example 4:** `w = 9 1 1 1 1 9`, `x = 10` → `2`.

**Kyun ye example?** Dono sire bhaari aur barabar hain. 1 bhaari wagon lene se 1 ton bachta hai, aur usi taraf ka agla sire wala wagon, 1 ton, use poora kar deta hai. Plan 1 sire se 2 wagons leta hai.

Chalo aage ke 0 wagons se shuru karte hain aur Example 1 ke har plan ko aazmaate hain. Pehle har sire se totals likhna madad karta hai.

| liye gaye wagons | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| aage se | 0 | 2 | 3 | 8 | 9 | 10 | 13 | 15 |
| peeche se | 0 | 2 | 5 | 6 | 7 | 12 | 13 | 15 |

Ab har plan `(a, b)` hai "`a` ke liye aage ka total" plus "`b` ke liye peeche ka total":

- `a = 0`: peeche se 6 chahiye. Peeche ke totals 0, 2, 5, 6, ... hain aur 6 `b = 3` par aata hai. Plan `(0, 3)`, keemat 3.
- `a = 1`: aage se 2 milta hai, to peeche se 4 chahiye. Peeche ke totals 2 se seedhe 5 par koodte hain: 4 nahi.
- `a = 2`: aage se 3 milta hai, peeche se 3 chahiye: 2, phir 5. 3 nahi.
- `a = 3`: aage se pehle hi 8 milta hai, 6 se zyada. Aur aage ke wagons sirf aur jodte hain. Ruko.

Akela plan `(0, 3)` hai, to jawab 3 hai.

**Pehle ek galat raasta.** "Har baar bhaari sire wala wagon lo, taaki kam moves me khatam ho." Example 1 par: dono sire 2 ke hain, aage wala lo, `x = 4`. Ab sire 1 aur 2 hain: peeche wala 2 lo, `x = 2`. Ab sire 1 aur 3 hain: 3 lo, aur `x = -1`. **Lekin ye galat jawab hai!** Greedy `-1` print karta hai, aur jawab 3 hai. Bhaari wagons tumhe `x` ke paas jaldi le jaate hain, par "theek `x`" ko sahi mel chahiye, aur ek bhaari wagon lakshya ke upar se kood sakta hai. **Seekh: jab lakshya ek exact total ho, to sabse bada tukda pakadne wala greedy surakshit nahi. Tumhe saare plans dekhne ka tareeka chahiye.**

**Plans par doosri nazar.** Har plan kuch wagons aage se aur kuch peeche se alag karta hai. Train par kya bachta hai? Beech me wagons ka ek akela block: wagons `a + 1` se `n - b`. Aur wo block kya rakhta hai? Jo kuch utaara nahi gaya: `total - x` ton. To:

- **Plan tabhi kaam karta hai jab uska chhoda hua beech ka block `total - x` rakhe.**
- **Keemat `n` minus us block ki lambai hai.**
- **To sabse kam moves sabse lambe beech ke block se aate hain jiska sum `total - x` ho.**

Yahi ulat-pher problem hal karta hai. 2 siron se kya hataana hai ye chunne ki jagah, chuno **kya rakhna hai**: 1 lagaataar block, jo theek wahi hai jis par sliding window chalta hai.

Chalo Example 1 par check karte hain. `total = 15`, to rakha block `15 - 6 = 9` rakhna chahiye. Kaunse blocks 9 rakhte hain? `2 1 5 1` (wagons 1 se 4) 9 rakhta hai. Kya koi lamba hai? Wagons 1 se 5 10 rakhte hain, wagons 2 se 6 11, wagons 3 se 7 12... koi lamba 9 nahi rakhta. To hum 4 wagons rakhte hain aur `7 - 4 = 3` alag karte hain. Milta hai.

Example 2 par `total - x = 0`. Rakha block 0 ton rakhta hai. Kyunki har wagon kam se kam 1 ka hai, sum 0 wala akela block **khaali block** hai, lambai 0. To hum `3 - 0 = 3` wagons alag karte hain. Khaali block yahan ek asli, allowed choice hai, aur hal ko use chhodna nahi chahiye.

Example 3 par `total - x = 26 - 9 = 17`. Blocks: `5 6` = 11, `6 7` = 13, `7 8` = 15, `5 6 7` = 18, `6 7 8` = 21, `5`, `6`, `7`, `8`... koi 17 nahi. To `-1`.

Aur agar `x` poori train se bada ho, to `total - x` negative hai. Kisi block ka sum negative nahi hota, to jawab turant `-1` hai.

Observations:

- **Moves ka kram maayne nahi rakhta; plan ek jodi `(a, b)` hai.**
- **Jo bachta hai wo sum `total - x` wala 1 beech ka block hai.** 2 siron se hataana 1 window rakhne jaisa hai.
- **Sabse kam moves = sabse lamba rakha block.** Keemat `n - length` hai.
- **Loads positive hain.** Lamba block hamesha apne andar ke block se bhaari hota hai. Isi se window exact sums dhoondh paata hai.
- **Target ki 2 khaas values:** 0 se neeche matlab `-1`; theek 0 matlab khaali block aur jawab `n`.

### Brute force

Aage ke wagons ki har ginti `a` aazmao. Har ek ke liye peeche ke wagons ek baar me 1 jodo jab tak load `x` tak na pahunche.

```cpp
int best = -1;
long long front = 0;
for (int a = 0; a <= n; a++) {
    if (a > 0) front += w[a - 1];
    if (front > x) break;                 // more front wagons only add more
    long long s = front;
    for (int b = 0; a + b <= n; b++) {
        if (b > 0) s += w[n - b];
        if (s >= x) {
            if (s == x && (best < 0 || a + b < best)) best = a + b;
            break;
        }
    }
}
```

```java
int best = -1;
long front = 0;
for (int a = 0; a <= n; a++) {
    if (a > 0) front += w[a - 1];
    if (front > x) break;                 // more front wagons only add more
    long s = front;
    for (int b = 0; a + b <= n; b++) {
        if (b > 0) s += w[n - b];
        if (s >= x) {
            if (s == x && (best < 0 || a + b < best)) best = a + b;
            break;
        }
    }
}
```

Ye sahi hai: har `a` ke liye zyada se zyada 1 `b` hai jo `x` ko theek chhu sakta hai (peeche ke totals sakhti se badhte hain), aur andar ka loop use dhoondh leta hai ya saabit kar deta hai ki koi nahi. Ye jaldi rukne ke liye positive hone ka fayda bhi uthata hai.

Ye kitna dheema hai? Jab `x` chhota ho, dono loops jaldi rukte hain. Par jab `x` poori train ke kareeb ho, lagbhag har `a` allowed hai, aur har ek ke liye andar ka loop lagbhag doosre sire tak chalta hai. Ye lagbhag `n^2 / 2` steps hai: `n = 2 · 10^5` ke liye `2 · 10^10`. C++ me hamare sabse bade tests is tarah 12 se 15 second lete hain, 1 second ki limit ke saamne.

Barbaadi kahan hai? `a` aur `a + 1` ke liye andar ke loops lagbhag same peeche ke wagons par chalte hain. Jab `a` 1 badhta hai, aage ka total badhta hai, to jo `b` chahiye wo sirf chhota ho sakta hai. 2 ginti ulti dishaon me chalti hain, kabhi wapas nahi. Yahi wo "pointers kabhi wapas nahi jaate" hai jo window use karta hai, aur beech ke block wali nazar ise seedha window bana deti hai.

### Optimal

Maan lo `target = total - x`.

1. Agar `target < 0`, to `-1` print karo. Koi block kuch nahi se halka nahi hota.
2. Window `w[left..right]` ko sum `cur` ke saath sarkao:
   - `right` ko ek baar me 1 wagon badhao aur `w[right]` ko `cur` me jodo.
   - **Jab tak** `cur > target`, `w[left]` ko `cur` se hatao aur `left` ko right khiskaao.
   - Agar ab `cur == target`, to block `w[left..right]` ek valid rakha block hai. Sabse lambi lambai, `right - left + 1`, yaad rakho.
3. Agar koi block mila, to `n - keep` print karo. Warna `-1` print karo.

Window `cur > target` hone par kyun sikud sakta hai aur kabhi peeche kyun nahi dekhta? Kyunki har load positive hai. Agar `w[left..right]` pehle hi `target` se bhaari hai, to `left` se shuru hokar `right` ya uske baad khatam hone wala har block aur bhi bhaari hai. To ab koi valid block `left` se shuru nahi hota, aur `left` hamesha ke liye aage badh sakta hai. Ye lesson ke "shortest/longest window" template ka exact-sum roop hai, aur ye sirf isliye chalta hai kyunki sums **monotone** hain: wagon jodna hamesha wazan jodta hai.

Chalo Example 1 chalate hain: `w = 2 1 5 1 1 3 2`, `total = 15`, `x = 6`, to `target = 9`. Positions 0-based hain; wagon = position + 1.

| right | w[right] | jodne ke baad cur | sikudna | window | cur | match? | keep |
|---|---|---|---|---|---|---|---|
| 0 | 2 | 2 | nahi | 0..0 | 2 | nahi | -1 |
| 1 | 1 | 3 | nahi | 0..1 | 3 | nahi | -1 |
| 2 | 5 | 8 | nahi | 0..2 | 8 | nahi | -1 |
| 3 | 1 | 9 | nahi | 0..3 | 9 | haan | 4 |
| 4 | 1 | 10 | 2 hatao | 1..4 | 8 | nahi | 4 |
| 5 | 3 | 11 | 1 hatao, 5 hatao | 3..5 | 5 | nahi | 4 |
| 6 | 2 | 7 | nahi | 3..6 | 7 | nahi | 4 |

Sabse lambe rakhe block me 4 wagons hain, to jawab `7 - 4 = 3` hai.

Ab Example 2: `w = 4 4 4`, `x = 12`, `target = 0`. `right = 0` par `cur = 4 > 0`, to `while` wagon 1 hatata hai: `cur = 0`, `left = 1`. Window ab khaali hai (`left = right + 1`), aur `cur == target`, to `keep = max(-1, 0 - 1 + 1) = 0`. Har `right` par yahi hota hai. Jawab `3 - 0 = 3` hai. Khaali block saadharan loop se hi nikla, bina kisi khaas `if` ke.

> **Note:** Khaali window baareek hissa hai. Jab `left = right + 1` ho to uski lambai `right - left + 1 = 0` hai, aur uska sum 0 hai. Agar tumhara code match maanne se pehle `left <= right` jaisi shart jodta hai, to wo plan "har wagon alag karo" phenk deta hai aur Example 2 par `-1` print karta hai. Hamara ek wrong solution theek yahi karta hai.

Aur Example 3: `w = 5 6 7 8`, `x = 9`, `target = 17`. Window ke sums 5, 11, 18 → sikud kar 13, 21 → sikud kar 15 hain. Koi 17 ke barabar nahi, `keep` `-1` hi rehta hai, aur hum `-1` print karte hain.

Example 4 same keemat ke 2 plans dikhata hai. `w = 9 1 1 1 1 9`, `x = 10`, `total = 22`, to `target = 12`. Window ke sums 9, 10, 11, phir `right = 3` par 12: block `9 1 1 1` match karta hai aur `keep = 4`. `right = 4` par sum 13 hai, aage ka 9 nikalta hai, aur block `1 1 1 1` 4 rakhta hai. `right = 5` par sum phir 13 hai, 1 aur wagon nikalta hai, aur block `1 1 1 9` theek 12 rakhta hai: lambai 4 ka ek aur block. Dono blocks ka matlab 2 moves: peeche se `1` aur `9` alag karo, ya aage se `9` aur `1`. Jawab dono tarah `6 - 4 = 2` hai, aur window ko farak nahi padta ki wo kaunsa rakhta hai.

**`keep` `-1` se kyun shuru hota hai, 0 se kyun nahi?** Kyunki 0 ek asli lambai hai: khaali block. Agar `keep` 0 se shuru hota, to bina valid block wali train `n - 0 = n` print karti, jaise sab kuch alag karna kaam kar gaya ho. `-1` ka matlab "abhi tak koi valid block nahi mila", aur ye "khaali block kaam karta hai" se alag hai.

**Ye sahi kyun hai?** Har `right` ke liye, `while` ke baad, `left` wo sabse chhoti shuruaat hai jiska block `w[left..right]` zyada se zyada `target` ka hai. `right` par khatam hone wala aur pehle shuru hone wala koi bhi block `target` se bhaari hai, to wo match nahi kar sakta. Baad me shuru hone wala koi bhi block chhota hai. To agar `right` par khatam hone wale kisi block ka sum theek `target` hai, to aisa sabse lamba block `w[left..right]` hai, aur window theek wahi check karta hai. Har mumkin rakha block kisi `right` par khatam hota hai, to sabse lamba mil jaata hai.

**Ek aur tareeka: prefix sums aur hash map.** `a` wagons ka aage ka total aur `b` wagons ka peeche ka total jod kar `x` hona chahiye. Har peeche ka total ek hash map me rakho, total se ginti `b` tak; phir har `a` ke liye `x - front[a]` dhoondho. Ye bhi O(n) hai, aur lookup ke liye positive loads ki zaroorat bhi nahi. Par isme `2 · 10^5` tak entries ka map aur `a + b ≤ n` ka dhyan chahiye. Positive loads ke saath window yahi kaam 3 variables me karta hai. Dono jaanna achha hai: agar loads 0 ya negative ho sakte, to window toot jaata aur map hi raasta hota.

**Complexity ke dabbe.** Brute force O(n^2) hai. Sorting wagons ka kram nasht kar degi, aur kram hi poora problem hai. Peeche ke totals par binary search chalegi, kyunki wo sakhti se badhte hain: har `a` ke liye `x - front[a]` binary search karo, O(n log n). Ye achha beech ka kadam hai. Window O(n) tak pahunchta hai, kyunki `left` aur `right` dono kul milakar zyada se zyada `n` baar chalte hain. Hum O(n) se behtar nahi kar sakte, kyunki har load padhna hi padega.

## Code likho

Agar beech ke block wali nazar aur table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `total`, `target`, `cur` aur `x` sab 64-bit hain?
- Kya `target < 0` loop se pehle `-1` ke saath sambhala gaya?
- Kya shrink ek `while (cur > target)` hai, aur kya wo khaali window (`cur = 0`) par apne aap rukta hai?
- Kya khaali window hone par bhi match maana jaata hai?
- Kya `keep` `-1` se shuru hota hai, aur jawab `n - keep` sirf tab hai jab `keep ≥ 0`?

**C++.**

```cpp
long long target = total - x;
if (target < 0) { cout << -1 << '\n'; return 0; }
int keep = -1, left = 0;
long long cur = 0;
for (int right = 0; right < n; right++) {
    cur += w[right];
    while (cur > target) {
        cur -= w[left];
        left++;
    }
    if (cur == target) keep = max(keep, right - left + 1);
}
cout << (keep >= 0 ? n - keep : -1) << '\n';
```

**Java.**

```java
long target = total - x;
if (target < 0) { System.out.println(-1); return; }
int keep = -1, left = 0;
long cur = 0;
for (int right = 0; right < n; right++) {
    cur += w[right];
    while (cur > target) {
        cur -= w[left];
        left++;
    }
    if (cur == target) keep = Math.max(keep, right - left + 1);
}
System.out.println(keep >= 0 ? n - keep : -1);
```

`while` kabhi `right` ke paar nahi ja sakta: jab window khaali ho to uska sum 0 hai, aur 0 kabhi kam se kam 0 wale target se zyada nahi. To extra `left <= right` check ki zaroorat nahi, aur use chhodna hi khaali block ko zinda rakhta hai.

**Types ke baare me.** `w[i]` `int` me aata hai, par sums nahi. Java me `2,147,483,647` paar karne wala `int` bina kisi error ke negative number me ghoom jaata hai. `10^9` ton ke 8 · 10^4 wagons wali train ka total `8 · 10^13` hai; `int` me rakhne par ye bekaar value ban jaata hai, aur uske saath target bhi. `x` ko bhi `nextLong()` se padho: `10^15` `int` me bilkul nahi aata, aur `Integer.parseInt` exception phenkega.

**Ek stress test.** Saari jodiyon `(a, b)` wala brute force Python me kuch lines me likho aur use window ke khilaaf 1 se 10 wagons ki random trains par chalao, loads 1 se 4 tak, aur `x` 1 se total plus 2 tak chuna hua. Chhote loads se bahut se sums dohraate hain, to ties aur exact hits aam hain, aur total se thoda upar `x` `-1` ko test karta hai. Kuch hi second me aisa loop greedy, phenka gaya khaali block, aur 0 se shuru hone wala `keep` pakad leta hai. Ye `int` overflow nahi pakad sakta, kyunki chhoti trains ke totals chhote hain; uske liye jaan-boojh kar bada test chahiye, isiliye hidden tests me `8 · 10^4` bhaari wagons ki trains hain.

**Input size ke baare me.** Sabse bade tests me 2 · 10^5 numbers hain, to C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java `BufferedReader` wali `In` class.

[[code-tabs]]

C version `long long` aur `scanf("%lld")` ke saath wahi loop hai. JavaScript version saade numbers use karta hai: har sum zyada se zyada `2 · 10^14` hai aur `x` zyada se zyada `10^15`, dono `2^53` se neeche, to JavaScript number unhe theek-theek rakhta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum rakhe block ko wagons 1 se 4 tak badhte dekhenge, jo theek 9 ton rakhte hain, aur phir baad ke windows ko 9 ke upar jaate aur sikudte dekhenge.

[[visual:coal-wagons-dry-run]]

Wagons 1 se 4 ka block theek `15 - 6 = 9` ton rakhta hai, to 4 wagons ruk sakte hain. Baad ka koi window 9 nahi rakhta, to `7 - 4 = 3` print hota hai.

**Time complexity:** O(n). Total jodne ke liye 1 pass, phir `right` `n` baar chalta hai aur `left` zyada se zyada `n` baar. `n = 2 · 10^5` ke liye ye `10^6` steps se kam hai, har split aazmaane ke lagbhag `2 · 10^10` ke saamne.

**Space complexity:** loads rakhne ke liye O(n) (window ko `w[left]` dobara padhna hota hai). Window khud 3 variables hai.

Dilchasp observations:

- **Dono siron se hataana = beech ka 1 block rakhna.** Ye ulti nazar 2 choices ko 1 window me badal deti hai. Ye har us "siron se lo" problem me chalti hai jahan lene ka kram maayne nahi rakhta.
- **Sabse kam hataaya = sabse lamba rakha.** Ek cheez ko kam karna uske ulte ko zyada karna hai.
- **Positive values exact sums aasaan banati hain.** Positive loads ke saath bahut bhaari window sirf `left` khiskaane se theek hota hai. Zeros ya negatives ke saath ye sach nahi rehta, aur tumhe hash map ke saath prefix sums chahiye.
- **Khaali window ek asli window hai.** Uska sum 0 aur lambai 0 hai. Yahan iska matlab hai "poori train alag karo".
- **`-1` aur 0 do alag "kuch nahi" values hain.** `keep = -1` ka matlab "koi block nahi mila"; `keep = 0` ka matlab "khaali block kaam karta hai". Inhe milaane se dono taraf galat jawab aate hain.

Humne kaise test kiya:

- Saari jodiyon `(a, b)` wale brute force ne har chhota test check kiya.
- Jin trains me `x` poori train hai (3, 4, 2000 aur 8 · 10^4 wagons) wo khaali rakha block check karti hain aur non-empty maangna pakadti hain.
- Poori train se 1 zyada `x` `target < 0` check karta hai.
- Jin trains me bhaari sire wale wagons `x` ke paar chale jaate hain wo greedy pakadti hain.
- `10^9` ton tak ke 8 · 10^4 wagons totals ko lagbhag `8 · 10^13` tak le jaate hain aur `int` sums pakadte hain.
- Poori train ke kareeb, ya usse 1 zyada, `x` wale 2 · 10^5 chhote wagons split-dar-split walk ko lagbhag `2 · 10^10` steps lene par majboor karte hain.

Aam galtiyan:

- Laalach me bhaari sire wala wagon lena.
- Khaali rakha block thukraana, to `total = x` `n` ki jagah `-1` print karta hai.
- `keep` ko 0 se shuru karna, to "koi block nahi mila" `n` print karta hai.
- Total ya window sum ko 32-bit `int` me rakhna.
- `target < 0` bhoolna. Negative target ke saath `while` window khaali karta hai, `0 > target` ko phir bhi sach paata hai, aur `left` ko `right` ke paar khiskaata rehta hai, array ke bahar padhte hue.
- Har jodi `(a, b)` aazmaana, jo O(n^2) hai.

Is chapter ke related problems: `shortest-stretch-reach-target` (kam se kam target sum wala sabse chhota window, positive-sum template ka doosra aadha), `longest-subarray-sum-equals-nonneg` (exact sum wala sabse lamba block, wahi window jisme ye problem badalta hai) aur `budget-longest-stretch` (zyada se zyada budget sum wala sabse lamba block).

Interview follow-ups:

- **Agar kisi wagon ka load 0 ho sake to?** Window phir bhi chalta hai: `cur > target` par sikudna sahi rehta hai, kyunki 0 jodna sum kabhi kam nahi karta. Zero loads bas zyada blocks ko barabar karte hain.
- **Agar loads negative ho sakein to?** Window toot jaata hai: ek bhaari block badh kar halka ho sakta hai. Prefix sums ke saath hash map use karo, prefix sum se uski pehli position tak, aur `pre[right + 1] - target` dhoondho.
- **Agar ye print karna ho ki kaunse wagons alag karne hain?** Sabse achhe block ke `left` aur `right` yaad rakho. Aage se wagons 1 se `left` tak aur peeche se `right + 2` se `n` tak alag karo (1-based).
- **Agar 2 siron par har move ki keemat alag ho to?** Tab moves ki ginti akeli keemat nahi, aur beech ke block wali nazar phir bhi har plan ki list deti hai: har block ko uski aage aur peeche ki keemat se score karo, jo keemat ke prefix sums O(1) me dete hain.
- **Agar kam se kam `x` utaarna ho, theek nahi?** Tab tumhe sum zyada se zyada `total - x` wala sabse lamba rakha block chahiye, classic "sum ≤ budget wala sabse lamba window".

**Revision card:** target = total − x; target < 0 → −1; sum theek target wala sabse lamba window (positive loads: right badhao, jab tak sum > target sikodo); khaali window allowed (target = 0 → n); jawab n − keep, koi window na ho to −1; 64-bit; O(n).

**Jab row ke dono siron se kuch liya jaaye, to problem palat do aur dekho kya bachta hai: wo hamesha beech ka 1 window hota hai.**
