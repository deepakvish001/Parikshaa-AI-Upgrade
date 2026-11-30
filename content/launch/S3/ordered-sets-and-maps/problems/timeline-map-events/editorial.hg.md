## Samasya

**Har minute ke paani ke badlaavon ka bina sort kiya log padho, sabse ooncha level aur uska sabse pehla minute nikaalo, aur bahut saare `x` ke liye "minute `x` ke theek baad level kya tha?" ka jawab do.**

```
Input:
6 4
30 500
10 200
30 -300
20 400
10 100
40 -600
25
5
40
30

Output:
900 30
700
0
300
900
```

Lines ko time order me rakho. Minute 10 laata hai 200 + 100 = 300 litre. Minute 20 laata hai 400, to level 700 hai. Minute 30 500 laata hai aur 300 le jaata hai, net 200, to level 900 hai. Minute 40 600 le jaata hai, to level aakhir me 300 hai. Sabse ooncha level 900 hai, minute 30 ke theek baad. Minute 25 ki koi line nahi, to uske baad ka level minute 20 ke baad wala level hai, yaani 700. Minute 5 log shuru hone se pehle hai, to level 0 hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Log time order me nahi hai.** Minute 30 ki line minute 10 ki line se pehle aa sakti hai. Level time ke baare me hai, input me line ki position ke baare me nahi.
- **Kai lines ka minute same ho sakta hai.** Wo sab ek saath hoti hain. To har minute ke liye hume sirf uske badlaavon ka jod chahiye. Sample 1 me minute 30 par +500 aur -300 hain, aur tanki seedha 200 upar jaati hai.
- **Level 0 se shuru hota hai aur kabhi 0 se neeche nahi jaata.** Ye input ka ek waada hai. Hume ise check nahi karna.
- **Peak log ke kisi minute ke theek baad naapa jaata hai.** Hum ek minute ki saari lines lagne ke baad level dekhte hain. Minute ke "beech" ka level hota hi nahi.
- **Tie par sabse pehla minute.** Agar level 700 minute 5 ke baad aata hai aur phir minute 12 ke baad, to hum 5 print karte hain.
- **Sawaal `x` koi bhi minute ho sakta hai.** Wo log ka minute ho sakta hai, 2 log minutes ke beech ka minute, ya pehle minute se pehle ka minute. Jawab `t ≤ x` wale har badlaav ka jod hai.

Hal pata nahi, par dhaancha pata hai:

```
read the log -> group it by minute, in time order -> running total -> answer the questions
```

> **Note:** "Minute `x` ke theek baad level" in shabdon me ek search chhupi hai. Agar `x` log ka minute nahi hai, to hume **`x` par ya usse pehle ka aakhri minute** chahiye. Ye sorted keys par "floor" search hai, aur ordered map theek yahi O(log n) me deta hai.

### Input ke sawaal

- Kitni lines aur sawaal? **Dono 4 · 10^4 tak.**
- Minute kitna bada? **1 se 10^6 tak.** Ye `int` me aata hai.
- Ek badlaav kitna bada? **10^6 litre tak andar ya bahar.** 1 badlaav bhi `int` me aata hai.
- Level kitna bada ho sakta hai? Yahi jaal hai. +10^6 litre ki 4 · 10^4 lines 4 · 10^10 litre banati hain. 32-bit `int` 2147483647 par ruk jaata hai, jo lagbhag 2.1 · 10^9 hai. To level ko C++ me `long long` aur Java me `long` chahiye. Tests sach me lagbhag 2.7 · 10^10 tak jaate hain.

### Output ke sawaal

- Kitni lines? **1 + `q`.** Pehle 2 numbers wali peak line, phir har sawaal ka 1 number, sawaalon ke order me.
- Kya jawab 0 ho sakta hai? **Haan.** Pehle minute se pehle, ya un minutes ke baad jinke badlaav ek doosre ko kaat dete hain.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** upar ki 6 lines aur 4 sawaal → `900 30`, phir `700 0 300 900`.

**Kyun ye example?** Log shuffled hai, minute 10 aur minute 30 dono ki 2 lines hain, aur minute 30 me ek + aur ek - line mili hui hai. 4 sawaal cover karte hain 2 log minutes ke beech ka minute (25), log se pehle ka minute (5), aakhri minute (40) aur peak minute (30). Jo hal lines ko input order me padhta hai wo yahan `900 10` print karta hai, jaise hum dekhenge.

**Example 2:** `5 700`, `9 -700`, `9 700`, `12 -200`, `12 200`, sawaal 4, 9 aur 1000000 → `700 5`, phir `0 700 700`.

**Kyun ye example?** Level 700 minute 5 ke theek baad aata hai, phir 9 ke baad, aur phir 12 ke baad. Jawab sabse pehla hona chahiye, 5. Ye ek aisa minute bhi dikhata hai jiski lines ek doosre ko kaat deti hain: minute 9 usi pal 700 neeche aur 700 upar jaata hai, isliye level sach me kabhi 0 tak nahi girta.

**Example 3:** 1 line `1000000 1000000`, sawaal 999999 aur 1000000 → `1000000 1000000`, phir `0 1000000`.

**Kyun ye example?** Ye sabse bada minute aur sabse bada badlaav use karta hai. Sawaal 999999 akeli line se theek 1 minute pehle hai, isliye jawab abhi bhi 0 hai.

Humne haath se kya kiya? Pehle humne dimaag me **lines ko minute se sort kiya**. Phir humne **same minute ki lines ko** 1 number me **jod diya**. Phir hum **minutes par baayen se daayen chale** aur ek running total rakha. Sawaal ke liye humne `x` par ya usse pehle ka aakhri minute dhoondha aur wahan ka total padha.

Observations:

- Group karne ke baad har minute ka 1 net badlaav hai. Kisi minute ke baad ka level in net badlaavon ka time order me prefix sum hai.
- Peak sabse bada prefix sum hai. "Tie par sabse pehla" ka matlab hai ki hum best ko tabhi badlein jab naya total **sakht roop se** bada ho.
- Sawaal ko aakhri minute `≤ x` par prefix sum chahiye. Agar aisa koi minute nahi, to jawab 0 hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Ye definition ko shabd-ba-shabd follow karta hai.

```
for each different minute m of the log, in increasing order:
    level = sum of d over all lines with t <= m
    if level > best: best = level, best_minute = m
for each question x:
    print the sum of d over all lines with t <= x
```

Ye saaf sahi hai, kyunki har jawab theek wahi lines jodta hai jinki baat statement karta hai. Par har jod saari `n` lines par chalta hai. 4 · 10^4 minutes aur 4 · 10^4 sawaalon ke saath ye lagbhag `4 · 10^4 · (4 · 10^4 + 4 · 10^4) = 3.2 · 10^9` steps hain. Bahut zyada slow. Hum ise chhote tests ke checker ki tarah rakhte hain.

Ek tez dikhne wala shortcut hai jo bahut log pehle try karte hain. Lines ko jis order me aati hain usi me chalo, 1 running total rakho, aur sabse bada total aur us line ka minute yaad rakho. Example 1 par try karte hain. Har line ke baad totals 500, 700, 400, 800, 900, 300 hain. Sabse bada 900 hai, line `10 100` ke baad, to ye `900 10` print karta hai. **Lekin ye galat jawab deta hai!** Tanki me minute 10 par kabhi 900 litre nahi the. Minute 10 par usme 300 the. Input order ka running total bhavishya ke minutes ko bhoot ke minutes se mila deta hai, isliye wo tanki ke kisi asli pal ko nahi dikhata.

Yahi shortcut bina shuffle ke bhi fail hota hai. Example 2 me lines `9 -700` aur `9 700` 1 hi minute ki hain. Unhe ek-ek karke chalne par minute 9 ke beech me total 0 aata hai. Wo level kabhi tha hi nahi, kyunki dono badlaav ek saath hote hain. Yahan isse peak nahi badalta, par `+500` phir `-500` wala minute 500 ka nakli peak dikhayega.

To hume sach me 2 cheezein chahiye: lines **time order** me, aur ek minute ki lines level dekhne se pehle **jodi hui**.

> **Note:** Lines ka minute se plain sort bhi kaam karta hai: sort ke baad array par chalo aur minute tabhi band karo jab agli line ka minute alag ho. C reference theek yahi karta hai. Sorted map grouping aur sorting 1 step me karta hai, aur sawaalon ke liye floor search muft me deta hai.

### Optimal

Ordered map ke saath plan ye hai.

```
level = sorted map: minute -> sum of d at that minute
for each line (t, d): level[t] += d
cur = 0, best = -1
for each (t, v) in level, in key order:
    cur += v
    v = cur                      # now the value is the level just after t
    if cur > best: best = cur, best_minute = t
print best, best_minute
for each question x:
    find the last key <= x; print its value, or 0 if there is none
```

Ye sahi kyun hai? Pehle loop ke baad `level[t]` minute `t` ke saare `d` ka jod hai. Ye isliye sach hai kyunki map par `+=` gayab key ko value 0 ke saath banata hai aur phir jodta hai. Doosre loop me map keys badhte order me deta hai. To key `t` process karne ke baad `cur` `t` tak ke har minute ke net badlaavon ka jod hai. Yahi theek minute `t` ke theek baad ka level hai. Hum ise wapas usi map value me rakh dete hain. Peak check `>` use karta hai, isliye baad ka barabar level pehle wale ko kabhi nahi badalta. Isse sabse pehla minute milta hai. Sawaal `x` ke liye, `t ≤ x` wali har log line kisi key `≤ x` me hai. Aakhri key `≤ x` me un sabka total hai, jo jawab hai. Agar koi key `≤ x` nahi, to abhi tak koi line hui hi nahi, aur jawab 0 hai.

`best` ko -1 se kyun shuru karein? Level kabhi negative nahi hota, isliye pehla minute hamesha -1 ko haraata hai. Ye "abhi tak kuch nahi dekha" kehne ka seedha tareeka hai.

**C++: `map<int, long long>`.** `level[t] += d` lines ko group karta hai. `auto &[t, v]` wala range `for` keys par sorted order me chalta hai aur hume `v` ko wahin badalne deta hai. Sawaal ke liye hume aakhri key `≤ x` chahiye. C++ me seedhi "floor" call nahi hai, isliye hum ise `upper_bound` se banate hain:

```cpp
auto it = level.upper_bound(x);   // first key > x
if (it == level.begin()) answer = 0;
else answer = prev(it)->second;   // the key just before it is the last key <= x
```

Kaunsa bound chunte ho, dhyaan rakho. `upper_bound(x)` pehli key hai jo `x` se **badi** hai. `lower_bound(x)` pehli key hai jo **kam se kam** `x` hai. Agar `lower_bound(x)` lekar peeche jaoge, to wo case kho doge jahan `x` khud ek key hai: Example 1 me `x = 30` ke liye `lower_bound` 30 par point karta hai, peeche jaane par 20 milta hai, aur tum 900 ki jagah 700 print karte ho. `prev` se pehle hamesha `begin()` check karo, kyunki `begin()` se peeche jaana undefined behaviour hai.

**Java: `TreeMap<Integer, Long>`.** `level.merge(t, d, Long::sum)` lines ko group karta hai. `level.entrySet()` par loop entries ko key order me dekhta hai, aur `e.setValue(cur)` value ko wahin badalta hai; iterate karte waqt ye allowed hai. Sawaal ke liye `level.floorEntry(x)` sabse badi key `≤ x` wali entry deta hai, ya koi na ho to `null`. Yahi floor search hai, 1 call me.

> **Note:** Java me value type `Long` hona chahiye, aur running total `long`. `int cur` aur `TreeMap<Integer, Integer>` ke saath jod 2147483647 ke paar jaakar bina kisi error ke negative number ban jaata hai. Hamare tests level ko lagbhag 2.7 · 10^10 tak le jaate hain, isliye ye galti fail hoti hai. C++ me yahi galti `int cur` hai; wahan signed overflow undefined behaviour hai, aur practice me wo bhi wrap hota hai.

**Python: dict aur sorted list.** Python me ordered map nahi hai. Reference lines ko dict me jodta hai, uski keys ko ek baar sort karke `times` banata hai, aur `level` ko running totals ki list banata hai. `bisect_right(times, x)` `≤ x` wale minutes ki ginti hai, isliye `i > 0` hone par `level[i - 1]` jawab hai. Python integers kabhi overflow nahi hote, isliye yahan level ke size ki chinta nahi.

**JavaScript: Map aur sorted array.** Wahi plan. Keys ko `(a, b) => a - b` se sort karo, kyunki default `sort()` numbers ko strings ki tarah compare karta hai aur 100 ko 20 se pehle rakhta hai. Level zyada se zyada 4 · 10^10 hai, jo 2^53 se bahut neeche hai, isliye plain `number` exact rehta hai aur hume `BigInt` nahi chahiye.

**C: lines ka array sort karo.** C me map nahi hai. C reference lines ko `qsort` se minute ke hisaab se sort karta hai, phir unpar chalta hai aur minute tabhi band karta hai jab agli line ka minute alag ho. Har sawaal ka jawab binary search deti hai.

Aur us tez dikhne wale idea ka kya, jisme har sawaal ka jawab map par shuru se chal kar diya jaata hai jab tak key `x` ke paar na jaaye? Wo sahi hai, par wo naye kapdon me wahi brute force hai. 4 · 10^4 alag minutes aur aakhri minute ke baad ke 4 · 10^4 sawaalon ke saath wo tree me 1.6 · 10^9 steps leta hai. Us program ki hamari timing limit se bahut aage thi. Running totals store karne ka matlab hi ye hai ki har sawaal 1 search ban jaaye.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya running total 64-bit integer (`long long`, `long`) hai?
- Kya level check karne se pehle 1 minute ki lines jodi gayin?
- Kya minutes badhte order me chale gaye, input order me nahi?
- Kya peak strict `>` use karta hai, taaki tie par sabse pehla minute rahe?
- Kya pehle minute se pehle ka sawaal 0 print karta hai, bina crash aur bina `null` ke?
- Kya log minute ke barabar sawaal us minute ke badlaav bhi ginta hai?

[[code-tabs]]

C++ aur Java code ke wahi 3 hisse hain. Pehle ek loop `n` lines ko sorted map me padhta hai, har minute ke badlaav jodte hue. Phir key order me map par 1 loop har badlaav ko level me badalta hai aur peak track karta hai. Aakhir me har sawaal 1 search karta hai: C++ me `upper_bound` aur ek step peeche, Java me `floorEntry`. C++ me saara output 1 `string` me jaata hai jo ek baar print hota hai. Java me `StreamTokenizer` numbers ko tez padhta hai, negative wale bhi, aur `StringBuilder` output jama karta hai. Python version yahi dict, `sorted` aur `bisect_right` se karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur minutes, levels aur output dekhte hain.

[[visual:tank-dry-run]]

Log padhne ke baad map {10: 300, 20: 400, 30: 200, 40: -600} hai. Minute 10 level ko 300 banata hai, naya peak. Minute 20 ise 700 banata hai, naya peak. Minute 30 ise 900 banata hai, naya peak. Minute 40 ise 300 tak neeche laata hai, jo peak nahi hai. To pehli line `900 30` hai. Sawaal 25 apne par ya pehle ka aakhri minute 20 paata hai, aur 700 print karta hai. Sawaal 5 ko kuch nahi milta, aur 0 print karta hai. Sawaal 40 khud minute 40 paata hai, aur 300 print karta hai. Sawaal 30 minute 30 paata hai, aur 900 print karta hai.

**Time complexity:** O((n + q) log n). `n` lines me se har ek 1 map insert ya update hai, O(log n). Key order me walk O(n) hai. `q` sawaalon me se har ek 1 search hai, O(log n). C aur Python versions ek baar O(n log n) me sort karte hain aur phir har sawaal par binary search karte hain, jo wahi bound hai.

**Space complexity:** map ke liye O(n), har line ki zyada se zyada 1 key.

Dilchasp baatein:

- **Pehle sort, phir jodo.** Running total ka matlab tabhi hai jab events time order me hon.
- **Key se group karo.** `+=` wala sorted map sorting aur grouping ek saath karta hai.
- **Badlaav nahi, prefix store karo.** Tab sawaal floor search hai, walk nahi.
- **C++ me floor search `prev(upper_bound(x))` hai**, `begin()` check ke saath. Java me ye `floorEntry` ya `floorKey` hai, `null` check ke saath.

Humne kaise test kiya:

- Brute force, jo har minute aur har sawaal ke liye saari lines jodta hai, ne har chhota test jaancha.
- Har minute me kai lines wale shuffled logs input-order walk ko pakadte hain.
- Sirf kuch minutes wale logs, har ek me badi + aur - lines, us walk ko pakadte hain jo minute ko merge nahi karta.
- Jin logs me level 2147483647 ke paar jaata hai wo `int` total ko pakadte hain.
- Sirf -3 se 3 tak ke badlaav wale logs peak ko kai baar repeat karwate hain aur sabse-pehle-minute wala niyam jaanchte hain.
- 4 · 10^4 alag minutes aur aakhri minute ke baad ke sawaalon wale logs har-sawaal-par-walk wale hal ko pakadte hain.

Aam galtiyan:

- Lines ko input order me chalna.
- Same minute ki 2 lines ke beech level check karna.
- Total ko `int` me rakhna.
- Peak ke liye `>=` use karna, jo sabse pehle ki jagah sabse baad wala tie print karta hai.
- `lower_bound(x)` lekar peeche jaana, jo key `x` ko hi chhod deta hai.
- `begin()` par `prev` call karna, ya `floorEntry` ka `null` use karna.

Is chapter ke related problems: `count-in-range-map` (sorted map me keys ki range ke sawaal) aur `merge-bookings-online` (intervals ka sorted map jo time ke saath badalta hai).

Interview follow-ups:

- **Agar sawaalon ke beech nayi log lines aati rahein to?** Tab har nayi line ke baad stored running totals purane ho jaate hain. Minutes par Fenwick tree, ya segment tree, ek badlaav jodta hai aur prefix sum ka jawab O(log n) me deta hai.
- **Agar sabse neecha level aur uska sabse baad wala minute bhi chahiye to?** Usi walk me ek doosri value track karo, `<=` ke saath taaki sabse baad wala minute jeete.
- **Agar sawaal minutes `a` aur `b` ke beech ka sabse ooncha level poochhe to?** Ye stored levels par range maximum hai. Sparse table O(n log n) kaam ke baad ise O(1) me deta hai.
- **Agar minutes 10^18 tak hote to?** Map version me kuch nahi badalta, kyunki wo kabhi minute se indexed array nahi banata. Sirf key type `long long` ya `Long` ho jaata hai.

**Revision card:** bina sort kiye events (time, change) ko sorted map time → change me jodo, use key order me ek baar chalo taaki values running totals ban jaayein, aur peak ko strict `>` se rakho. `x` ke baad ka total C++ me `prev(upper_bound(x))` ya Java me `floorEntry(x)` hai, aur koi na ho to 0. 64-bit total use karo.

**Running total sirf time order me sach hota hai: sorted map ko events order me rakhne do, phir jodo.**
