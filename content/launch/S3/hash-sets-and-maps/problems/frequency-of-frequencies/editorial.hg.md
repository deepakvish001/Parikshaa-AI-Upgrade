## Samasya

**`n` book ids diye hain; har count `c` jo aata hai, use un alag ids ki ginti ke saath print karo jo theek `c` baar issue hui, `c` ke hisaab se sorted.**

```
Input:
9
7 3 7 5 3 7 8 5 1

Output:
1 2
2 2
3 1
```

Har id gino: 7 3 baar aati hai, 3 aur 5 dono 2 baar, aur 8 aur 1 ek-ek baar. To 2 alag ids ka count 1 hai, 2 alag ids ka count 2 hai, aur 1 id ka count 3 hai. Yahi 3 lines hain, sabse chhote count se sabse bade tak.

## Samasya samjho

Turant code par mat koodo. Statement me ginti ke 2 levels hain, aur unhe mila dena aasaan hai. Chalo dheere padhte hain.

Statement ko tod kar dekho:

- **Level 1: har id kitni baar issue hui?** Ye id ka count hai. Example me 7 ka count 3 hai.
- **Level 2: har count ke liye, kitni alag ids ka wo count hai?** Example me count 2 2 alag ids ka hai, 3 aur 5. Count 2 ka jawab 2 hai, 4 nahi. Hum ids ginte hain, books nahi.
- **Sirf wahi counts print hote hain jo aate hain.** Example me kisi id ka count 4 ya zyada nahi, to unki koi line nahi.
- **Lines `c` ke hisaab se sorted hain, chhote se bade.** Us order me nahi jisme ids aayin, aur us order me bhi nahi jo koi container sanyog se rakhe.

Hal pata nahi, par dhaancha pata hai:

```
read the ids -> count each id -> count the counts -> print the counts in order
```

> **Note:** Jab problem kahe "kitni values theek c baar aati hain", to wo tumse 2 baar ginne ko keh rahi hai. Pehle map value → count banao. Phir us map par ghoomo aur doosra map count → kitni values banao. Dono maps ko dimaag me aur code me alag rakho.

### Input ke sawaal

- Kitni books? **1 se 10^5 tak.**
- Id kitni badi? **1 se 10^6 tak.** Kai ids sirf ek baar aa sakti hain, aur kuch hazaaron baar.

### Output ke sawaal

- Kitni lines? **Har alag count ki 1.** Ye kabhi zyada nahi. Agar alag counts `c1 < c2 < … < cL` hain, to `c1 ≥ 1`, `c2 ≥ 2`, aur aise hi aage, aur har ek kam se kam 1 id ka hai. To books kam se kam 1 + 2 + … + L = L(L + 1) / 2 banti hain. Zyada se zyada 10^5 books ke saath L zyada se zyada 446 hai.
- Line par kya hai? **2 numbers, `c` aur `m`**: `m` alag ids theek `c` baar issue hui.
- Ek muft check: saari lines par `c · m` jodne se theek `n` aata hai, kyunki har book theek 1 id ki hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain.

**Example 1:** ids `7 3 7 5 3 7 8 5 1` → `1 2`, `2 2`, `3 1`.

**Kyun ye example?** 2 alag ids count 2 share karti hain, aur 2 alag ids count 1. To count ka jawab har baar 1 nahi hai, ye saaf hai. Ye books ginne ka jaal bhi dikhata hai: count 2 me 4 books hain, par ids sirf 2.

**Example 2:** 19 ids: 4 16 baar aati hai, 9 2 baar aur 3 ek baar → `1 1`, `2 1`, `16 1`.

**Kyun ye example?** Counts 1, 2 aur 16 hain. Count 16 maayne rakhta hai: 16 buckets wala Java `HashMap` key 16 ko bucket 0 me rakhta hai, keys 1 aur 2 se pehle. Jo program map ko uske apne order me print kare, wo 16 pehle print karta hai. Ise neeche dhyan se dekhenge.

**Example 3:** ids `1000000 1 1000000 1 500` → `1 1`, `2 2`.

**Kyun ye example?** Isme sabse badi id, 10^6, aur sabse chhoti, 1, hai. 2 ids 2 baar aati hain aur 1 id ek baar. Check: 1 · 1 + 2 · 2 = 5 = n.

Example 1 me humne haath se kya kiya? Pehle list par ghoom kar har id ka tally likha: 7 → 3, 3 → 2, 5 → 2, 8 → 1, 1 → 1. Phir hum **us tally** par ghoome, books par nahi, aur ids ko unke count se group kiya: count 3 → {7}, count 2 → {3, 5}, count 1 → {8, 1}. Groups ke size hi jawab hain.

Observations:

- Level 1 ek frequency map hai: id → count.
- Level 2 **pehle map ki values ka** frequency map hai: count → kitni ids. Hum pehle map ki ids par ghoomte hain, har ek par ek baar, to har id theek 1 jodti hai.
- Output ka order count se hai. To end me counts sorted order me dekhne honge. Ya to doosra container apni keys sorted rakhe, ya hum unhe sort karein.

Pehle map par ghoomna books nahi, ids kyun ginta hai? Pehle map me har alag id ki theek 1 entry hai. Har entry apne count ki line me 1 jodti hai. To count `c` ki line ko har us alag id ke liye 1 milta hai jiska count `c` hai, jo theek `m` hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par poora bharosa ho, bina kisi map ke. Har position ke liye uski id poori list me haath se gino. Phir 1 se `n` tak har `c` ke liye, jin ids ka count `c` hai unhe bina repeats wali list me jamaa karo, aur list khaali na ho to `c` aur list ka size print karo.

```
for i = 1 to n:
    times[i] = number of j with id[j] == id[i]
for c = 1 to n:
    ids = empty list
    for i = 1 to n:
        if times[i] == c and id[i] not in ids:
            add id[i] to ids
    if ids is not empty:
        print c, size of ids
```

Ye saaf sahi hai. Par akela 1st loop `n · n` steps karta hai: `n = 10^5` ke liye 10^10. 2nd hissa bhi dheema hai. Ise chhote tests ke liye rakhte hain, tez hal jaanchne ke liye.

Ab level 2 ke liye ek lalchane wala shortcut. Counts to pehle se hain. Kyun na books ki list dobara ghoomein, aur har book ke liye uski id ke count ki line me 1 jodein? Example 1 par try karte hain. Book 7 ka count 3 hai, to line 3 ko 1 milta hai. Wo 3 baar aati hai, to line 3 ko kul 3 milte hain. Books 3, 3, 5, 5 ka count 2 hai, to line 2 ko 4 milte hain. Books 8 aur 1 line 1 ko value 2 dete hain. Output hai `1 2`, `2 4`, `3 3`. **Lekin ye galat jawab deta hai!** Sahi lines `2 2` aur `3 1` hain. Count `c` wali id ki `c` books hain, to books par ghoomne se har id `c` jodti hai, aur line `m` ki jagah `c · m` dikhati hai. Muft check ise turant pakadta hai: 1 · 2 + 2 · 4 + 3 · 3 = 19, 9 nahi. Level 2 ko **alag ids** par ghoomna chahiye, pehle map ki entries par.

### Optimal

2 maps banao, phir doosre ko uski keys ke order me print karo.

```
cnt = empty hash map            # id -> count
for each id x:
    cnt[x] += 1
fof = empty map                 # count -> how many ids
for each (x, c) in cnt:         # once per different id
    fof[c] += 1
for each c in fof, in increasing order:
    print c, fof[c]
```

Level 1 `n` hash map updates hai, har ek average O(1). Level 2 har alag id par ek baar jaata hai, to zyada se zyada `n` updates. Phir hum zyada se zyada 446 counts sort karte hain, jiski keemat lagbhag kuch nahi. Kul milakar lagbhag 2 · 10^5 map steps.

**Output ka order.** Pass ya fail yahi hissa tay karta hai, to har language me exact rehte hain.

- **C++:** pehla map `unordered_map<int, int>` hai. Level 2 bharne ke liye hum is par ghoomte hain, aur wahan order maayne nahi rakhta: 1 jodne se kisi bhi order me same totals aate hain. Doosra map `std::map<int, int>` hai, ek balanced search tree jo apni keys sorted rakhta hai. Range `for` se ispar ghoomne se counts chhote se bade milte hain. Har insert O(log L) hai, aur L zyada se zyada 446 hai.
- **Java:** pehla map `HashMap<Integer, Integer>` hai, `cnt.merge(x, 1, Integer::sum)` se bhara. Doosra map `TreeMap<Integer, Integer>` hai, jo keys sorted rakhta hai, `fof.merge(c, 1, Integer::sum)` se bhara. `fof.entrySet()` par ghoomne se sorted counts milte hain.
- **Python:** `dict` us order ko yaad rakhta hai jisme keys **insert** hui. Wo sorted order nahi hai. To hum `for c in sorted(fof)` print karte hain.
- **JavaScript:** `Map` bhi insertion order rakhta hai. Hum uski keys lete hain aur `(a, b) => a - b` se sort karte hain. Default `sort()` text ki tarah compare karta hai aur 10 ko 9 se pehle rakh deta.

Ye raha doosra lalchane wala galat mod. Koi level 2 ke liye bhi `HashMap` use karta hai, aur `entrySet()` par loop se print karta hai. Chhote tests par ye aksar sorted dikhta hai, to safe lagta hai. Sorted kyun dikhta hai? Java `HashMap` buckets ka ek array rakhta hai, shuru me 16, aur 3/4 bharne par use double karta hai. Key bucket `hash & (buckets − 1)` me jaati hai, aur `Integer` ka hash khud number hai. Iteration buckets ko 0 se upar ghoomta hai. To jab saare counts buckets ki ginti se chhote hon, to har count badhte order me apne bucket me jaata hai, aur output sanyog se sorted aata hai. Example 2 me counts 16, 2 aur 1 hain, 16 buckets ke saath. 16 & 15 = 0, to 16 bucket 0 me baithta hai aur **pehle** print hota hai: `16 1`, `1 1`, `2 1`. Galat order, galat jawab. Bade tests par hazaaron wale counts poori table me idhar udhar ke buckets me jaate hain.

> **Note:** Hash map ka iteration order uske waade ka hissa nahi hai. Java me wo buckets ke peeche chalta hai; C++ `unordered_map` me library, bucket count aur insertion history par tika hai; map badhne par badal sakta hai. Hash map ginne aur dhoondhne ke liye use karo. Jab output order me chahiye, to keys sort karo, ya ordered map (`std::map`, `TreeMap`) use karo.

**Ek teesra tareeka, bina kisi sort ke.** Count hamesha 1 aur `n` ke beech hota hai. To level 2 plain array `fof[1..n]` ho sakta hai. Use pehle jaisa bharo, phir `c` ko 1 se `n` tak ghumao aur wo lines print karo jahan `fof[c] > 0`. Ye O(n) hai, aur order muft me sorted hai. C reference yahi array use karta hai. Level 1 ke liye C me hash map nahi hai, to wo ids sort karta hai; tab barabar ids bagal bagal baithti hain, aur har run ki lambai 1 id ka count hai.

> **Note:** C++ me `for (const auto& [id, c] : cnt)` se `cnt` par ghoomna sirf padhta hai. Par level 2 ke andar `fof[c]++` `operator[]` use karta hai, jo missing key bana deta hai. Yahan hume theek yahi chahiye, kyunki naya count 0 se shuru hokar 1 banta hai. Niyam hamesha wala hai: jis write ka iraada ho uske liye `[]`, read ke liye `find` ya `count`.

Plan ko Example 3 par jaanchte hain. Level 1: 1000000 → 2, 1 → 2, 500 → 1. Level 2 in 3 entries par ghoomta hai: count 2 ko 1 milta hai, phir 2, aur count 1 ko 1. Sorted: `1 1`, `2 2`. Muft check: 1 + 4 = 5. Sahi.

Aur Example 2 par, jisne `HashMap` ka order toda tha. Level 1: 4 → 16, 9 → 2, 3 → 1. Level 2 in 3 entries par us order me ghoomta hai jo pehla map de, aur har ek apne count me 1 jodti hai: count 16 ko 1, count 2 ko 1, count 1 ko 1. Totals us order par tike nahi hain. Ab printing. `TreeMap` ya `std::map` keys ko 1, 2, 16 rakhta hai, chahe wo kisi bhi order me insert hui hon, to output `1 1`, `2 1`, `16 1` hai. Muft check: 1 + 2 + 16 = 19 = n. Sahi program aur galat program ke beech sirf wo container badla jo print order tay karta hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya level 2 **pehle map** par ghoomta hai, books ki list par nahi?
- Kya output `c` ke badhte order me hai, ordered map, sort, ya array `fof[1..n]` se?
- JavaScript me kya sort numbers compare karta hai, `(a, b) => a - b`?
- Kya har line pehle `c` phir `m` hai, 1 space se alag?
- Kya output 1 string me bana kar ek baar print hota hai?

[[code-tabs]]

C++ aur Java code ke 3 hisse hain: ids gino, counts gino, order me print karo. C++ me reader poora input 1 `fread` se leta hai aur buffer se numbers nikaalta hai. `cnt.reserve(2 * n + 16)` `n` tak alag ids ke liye kaafi buckets banata hai, taaki map baar baar rehash na kare. Level 2 ka `std::map` chhota hai, zyada se zyada 446 keys. Java me `DataInputStream` numbers byte by byte padhta hai, `HashMap` ko `reserve` wali wajah se initial capacity milti hai, aur `TreeMap` sorted order deta hai. `StringBuilder` 1 `print` ke liye output jamaa karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur 2 levels dekhte hain. Hum har us baar rukte hain jab koi id apne count ki line me 1 jode, aur har us baar jab koi line print ho.

[[visual:fof-dry-run]]

Level 1 ke baad pehla map hai 7 → 3, 3 → 2, 5 → 2, 8 → 1, 1 → 1. Level 2 is par har id ke liye ek baar ghoomta hai. Id 7 count 3 me 1 jodti hai. Ids 3 aur 5 dono count 2 me 1 jodti hain, jo 2 ho jaata hai. Ids 8 aur 1 dono count 1 me 1 jodti hain, jo 2 ho jaata hai. Phir hum counts order me print karte hain: `1 2`, `2 2`, `3 1`. Muft check: 1 · 2 + 2 · 2 + 3 · 1 = 9 = n.

**Time complexity:** hash map updates ke 2 levels ke liye average O(n), plus zyada se zyada L ≤ 446 counts ko order me rakhne ke liye O(L log L). Array `fof[1..n]` ke saath kul O(n). C version ids sort karta hai, isliye O(n log n).

**Space complexity:** worst case me, jab har id alag ho, pehle map ke liye O(n), aur doosre ke liye O(L).

Dilchasp observations:

- **Dohri ginti ek pattern hai.** Level 1 books ko id se group karta hai. Level 2 ids ko count se group karta hai. Doosra level pehle map par ghoomta hai, kabhi raw list par nahi.
- **Hash maps ginte hain; ordered maps aur sorts order dete hain.** Har ek ko uske apne kaam ke liye use karo.
- **Chhote facts muft checks dete hain.** Yahan `c · m` ka sum `n` hai, aur `m` ka sum alag ids ki ginti.

Humne kaise test kiya:

- Brute force, jo haath se ginta hai aur bina repeats ki lists rakhta hai, ne har chhota test jaancha.
- Har test jisme koi id 2 ya zyada baar aaye, level 2 me books par ghoomne wale program ko pakadta hai.
- 16 aur usse bade counts ke saath chhote counts wale tests, jaise Example 2 aur kuch bhaari ids wale bade tests, `HashMap` ko uske apne order me print karne wale program ko pakadte hain. Humne ise chalaya: ye un tests par fail hota hai, jabki un tests par sanyog se pass ho jaata hai jinke saare counts chhote hain.
- Jin tests me har id same ho, har id alag ho, ya id `t` `t` baar aaye, wo edges cover karte hain. Aakhri wala 446 lines deta hai.

Aam galtiyan:

- Level 2 me har alag id par 1 ki jagah har book par 1 jodna.
- Hash map ko uske apne iteration order me print karna.
- JavaScript me counts ko text ki tarah sort karna.
- Counts ki jagah ids print karna, ya 2 numbers galat order me.
- Jo counts aate hi nahi, unki `m = 0` wali lines print karna.

Is chapter ke related problems: `vote-tally-winner` (frequency map aur sabse bada count) aur `first-unique-letter` (pehle gino, phir counts padho).

Interview follow-ups:

- **Agar hume har count wali ids bhi chahiye?** Level 2 ko count se ids ki list tak ka map banao. Agar ids order me chahiye, to print se pehle har list sort karo.
- **Agar hume jaanna ho ki kitni ids kam se kam `c` baar issue hui, `c` ki kai values ke liye?** Array `fof[1..n]` banao aur phir suffix sum: `atLeast[c] = fof[c] + atLeast[c + 1]`. Tab har sawaal O(1) hai.
- **Agar books 1-1 karke aayein aur level 2 ko hamesha up to date rakhna ho?** Jab id `x` count `c` se `c + 1` par jaaye, to `fof[c] −= 1` karo (0 par erase karo) aur `fof[c + 1] += 1`. Har book average O(1) hai, aur level 2 hamesha sahi hai.
- **Agar hume sabse common count chahiye, sabse bade `m` wala `c`?** Level 2 par ek baar ghoomo aur sabse achha pair rakho. Agar 2 counts barabar hon, to statement ko batana hoga kaun jeetega, jaise chhota `c`.
- **Agar ids numbers nahi, words hon?** Key type ke alawa kuch nahi badalta: C++ me `unordered_map<string, int>`, Java me `HashMap<String, Integer>`. Level 2 ki keys phir bhi integers hain.

**Revision card:** frequency of frequencies = ginti ke 2 levels: `cnt` id → count (hash map), phir `cnt` par har id ke liye ek baar ghoomo aur `fof[count] += 1` karo; `fof` ko count ke hisaab se sorted print karo (C++ `map`, Java `TreeMap`, sort, ya 1..n index wala array); average O(n). Level 2 me books par kabhi mat ghoomo, hash map ko uske apne order me kabhi print mat karo, numbers ko text ki tarah kabhi sort mat karo.

**Ginne ke liye hash map use karo, aur print ke liye kuch ordered: hash map kabhi order ka waada nahi karta.**
