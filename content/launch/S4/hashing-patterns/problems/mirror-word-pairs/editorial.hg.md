## Samasya

**Ek line me `n` lowercase words diye hain. Wo pairs `i < j` gino jahan word `j`, ulta padhne par, bilkul word `i` hai. Palindrome apni barabar copies ke saath pair banata hai; parchi kabhi khud se pair nahi banati.**

```
Input:
6
ram mar naan dil naan mar

Output:
3
```

Pairs hain parchi 1 aur 2 (`ram`, `mar`), parchi 1 aur 6 (`ram`, `mar`) aur parchi 3 aur 5 (`naan`, `naan`). Parchi 2 aur 6 dono par `mar` hai, par `mar` ulta padhne par `ram` hai, to wo pair nahi banati. `dil` ulta `lid` hai, jo kisi ne nahi likha.

## Samasya samjho

Turant code par mat koodo. Pehle pair ka rule tez karte hain, kyunki palindromes ise thoda tricky banate hain.

Parchiyan `i < j` tab pair banati hain jab `reverse(w_j) = w_i`. Dono taraf ulta karo, to ye wahi hai jo `w_j = reverse(w_i)`. To rule **symmetric** hai: farak nahi padta ki 2 words me se kaunsa pehle aaya. `ram` phir `mar` ek pair hai, aur `mar` phir `ram` bhi ek pair hai. Condition `i < j` sirf isliye hai ki parchiyon ka har pair **ek baar** gina jaaye, do baar nahi.

Pairs 2 tarah ke hote hain:

- **Ek word aur uska ulta, jab dono alag hon.** `ram` aur `mar`, `ab` aur `ba`. `ram` wali har parchi `mar` wali har parchi ke saath pair banati hai.
- **Ek palindrome ki 2 copies.** Palindrome dono taraf se same padhta hai, jaise `naan`, `aa` ya akela letter `x`. Uska ulta wahi hai, to same palindrome wali 2 parchiyan pair banati hain.

Aur 2 cases jo pair **nahi** hain:

- **Parchi khud ke saath.** `naan` ulta `naan` hai, par 1 parchi pair nahi hai. Rule ko 2 alag parchiyan `i < j` chahiye.
- **Aise word ki 2 copies jo palindrome nahi.** `ram` wali 2 parchiyan: `ram` ulta `mar` hai, `ram` nahi. Koi pair nahi.

Ye raha Sample 1, har word aur uske ulte ke saath:

| parchi | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| word | `ram` | `mar` | `naan` | `dil` | `naan` | `mar` |
| ulta | `mar` | `ram` | `naan` | `lid` | `naan` | `ram` |

Parchi `j` kisi pichhli parchi `i` ke saath theek tab pair banati hai jab parchi `i` ka word parchi `j` ke "ulta" wale khaane ke barabar ho.

> **Note:** Jab koi problem symmetric rule ke saath pairs "i < j" ginti hai, to `i < j` hisaab rakhne ka tareeka hai, asli order nahi. Ye batata hai ki har unordered pair ek baar gino. Tumhara algorithm left se right chal sakta hai aur har item ko sirf apne pehle wale items se jod sakta hai; isse har pair theek ek baar dekha jaata hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and the words -> for each word left to right: count earlier copies of its reverse, then record it -> print the total
```

### Input ke sawaal

- Kitni parchiyan? **1 se 2 · 10^5 tak.**
- Word kitna lamba? **1 se 20 lowercase letters.** Saare words milakar zyada se zyada `6 · 10^5` letters rakhte hain.
- Kya words repeat ho sakte hain? **Haan,** kitni bhi baar. Repeats hi poora khel hain.
- Kya 1-letter words allowed hain? **Haan,** aur har 1-letter word palindrome hai.

### Output ke sawaal

- Kitne numbers? **1,** mirror pairs ki ginti.
- Kya ye 0 ho sakta hai? **Haan,** jab kisi word ka ulta kisi aur parchi par na ho. `n = 1` ke saath ye hamesha 0 hai.
- Ye kitna bada ho sakta hai? Agar saari `2 · 10^5` parchiyon par `a` hai, to har 2 parchiyan pair banati hain: `2 · 10^5 · (2 · 10^5 - 1) / 2 = 19999900000`, lagbhag `2 · 10^10`. **Ye `int` ki had se zyada hai** (`2,147,483,647` tak). C++ me `long long` aur Java me `long` use karo.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se ginte hain.

**Example 1:** Sample 1 → `3`.

**Kyun ye example?** Isme 6 parchiyon me har case hai: ek word aur uska ulta (`ram`, `mar`), ek palindrome ki 2 copies (`naan`), bina saathi ka word (`dil`), aur non-palindrome ki 2 copies (`mar`, `mar`) jo pair **nahi** banani chahiye.

**Example 2:** `aa aa aa aa` → `6`.

**Kyun ye example?** Sirf palindromes. 4 me se koi bhi 2 parchiyan pair banati hain, to jawab `4 · 3 / 2 = 6` hai. Jo solution parchi ko khud se pair banane deta hai wo 10 paata hai; jo palindromes ko nazarandaaz karta hai wo 0.

**Example 3:** `ab ba ab ba ba` → `6`.

**Kyun ye example?** Ye dikhata hai ki pair ke andar order maayne nahi rakhta. `ab` wali parchiyan (2) `ba` wali har parchi (3) ke saath pair banati hain, chahe `ab` pehle aaye ya nahi: `2 · 3 = 6`.

**Example 4:** `ab ab ab` → `0`.

**Kyun ye example?** Barabar words apne aap pair nahi hote. `ab` ulta `ba` hai, aur kisi ne `ba` nahi likha.

Chalo parchi 1 se shuru karke Example 1 haath se ginte hain. Har parchi `j` ke liye hum uske **pehle** ki parchiyan dekhte hain aur wo gin lete hain jin par `reverse(w_j)` hai:

- Parchi 1, `ram`: hume pehle ka `mar` chahiye. Pehle koi parchi nahi. Pairs: 0.
- Parchi 2, `mar`: hume pehle ka `ram` chahiye. Parchi 1 par hai. Pairs: 1.
- Parchi 3, `naan`: hume pehle ka `naan` chahiye. Abhi koi nahi. Pairs: 1.
- Parchi 4, `dil`: hume pehle ka `lid` chahiye. Koi nahi. Pairs: 1.
- Parchi 5, `naan`: hume pehle ka `naan` chahiye. Parchi 3 par hai. Pairs: 2.
- Parchi 6, `mar`: hume pehle ka `ram` chahiye. Parchi 1 par hai. Pairs: 3.

Kul 3. Har pair theek ek baar gina gaya: apni baad wali parchi par.

Observations:

- **Har parchi ka saathi word tay hai.** Parchi `j` sirf un parchiyon se pair bana sakti hai jin par bilkul `reverse(w_j)` hai. Ye lesson ka complement idea hai: pair sum me `x` ka saathi `T - x` hai; yahan `w` ka saathi `reverse(w)` hai.
- **Hume sirf ye chahiye ki kitni pichhli parchiyon par wo word hai.** Kahan hain, ya kaun si hain, ye nahi. Har word ki ek count kaafi hai.
- **Baad wali parchi par ginne se har pair ek baar gina jaata hai.** Pair `(i, j)` tab gina jaata hai jab hum `j` par khade hokar `i` ko peeche dekhte hain, aur phir kabhi nahi.
- **Record karne se pehle dekho.** Agar dekhte waqt parchi `j` pehle se counts me hoti, to palindrome khud ko dhoondh leta.

**Pehle ek galat mod.** Bahut log loop aise likhte hain: "word record karo, phir uska ulta dhoondho", kyunki pehle map update karna natural lagta hai. Example 2 (`aa aa aa aa`) par pehli parchi `aa` record karti hai (count 1) aur phir `aa` dhoondhti hai aur 1 paati hai. **Par ye galat jawab deta hai!** Wo 1 khud parchi hai. 4 parchiyon par ye `0 + 1 + 2 + 3 = 6` ki jagah `1 + 2 + 3 + 4 = 10` ginta hai. Extra 4 wo 4 parchiyan hain jo har ek khud se pair bana rahi hain. **Seekh: "pichhle items ke saath pairs gino" wale loop me, current item abhi map me nahi hona chahiye. Pehle dhoondho, phir jodo.**

**Doosra galat mod.** Koi aur pehle saare words ginta hai aur phir guna karta hai: har alag word `w` ke liye `count[w] · count[reverse(w)]` jodo, aur total ko 2 se divide karo kyunki har pair `{w, reverse(w)}` dono taraf se gina gaya. Example 3 par ye `2 · 3 + 3 · 2 = 12` hai, aadha karke 6. Sahi! Example 2 par ye `4 · 4 = 16` hai, aadha karke 8. **Par ye galat jawab deta hai!** Jawab 6 hai. Palindrome ke liye `count[w] · count[w]` har parchi ko khud ke saath ginta hai aur har pair ko do baar, aur aadha karna sirf doosri problem theek karta hai. `f` copies wale palindrome ki sahi ginti `f · (f - 1) / 2` hai. **Seekh: jab koi formula "w aur uska saathi" ko 2 alag cheezein maanta hai, to wo case check karo jahan saathi khud `w` hai.**

### Brute force

Seedha tareeka hai har pair try karna:

```
pairs = 0
for i = 1 .. n:
    r = reverse(w_i)
    for j = i + 1 .. n:
        if w_j == r: pairs += 1
print pairs
```

Ye saaf taur par sahi hai: ye har pair `i < j` par rule ek baar check karta hai. Palindromes bina kisi khaas dhyaan ke sambhal jaate hain, aur koi parchi khud se nahi milaayi jaati kyunki `j` `i + 1` se shuru hota hai.

Ye kitna dheema hai? `n(n - 1) / 2` pairs hain, `n = 2 · 10^5` ke liye lagbhag `2 · 10^10`, aur har comparison 20 letters tak dekh sakta hai. 1 second ke liye ye bahut zyada dheema hai. Ye chhote tests ke liye achha checker hai.

Barbaadi kahan hai? Har `i` ke liye andar ka loop baad ki saari parchiyan sirf ye ginne ke liye scan karta hai ki kitni par `r` hai. Hash map "kitni parchiyon par `r` hai?" ka jawab average me O(1) me de sakta hai.

### Optimal

Parchiyon par left se right chalo, ek hash map `seen` ke saath jo word se us word wali **pichhli** parchiyon ki ginti tak jaata hai.

Word `w` wali parchi `j` ke liye:

1. `r = reverse(w)` nikaalo.
2. Jawab me `seen[r]` jodo (0 agar `r` map me nahi hai).
3. `seen[w]` me 1 jodo.

Chalo Sample 1 chalaate hain:

| parchi | `w` | `r` | pehle `seen[r]` | pairs | baad me `seen` |
|---|---|---|---|---|---|
| 1 | `ram` | `mar` | 0 | 0 | `ram:1` |
| 2 | `mar` | `ram` | 1 | 1 | `ram:1, mar:1` |
| 3 | `naan` | `naan` | 0 | 1 | `+ naan:1` |
| 4 | `dil` | `lid` | 0 | 1 | `+ dil:1` |
| 5 | `naan` | `naan` | 1 | 2 | `naan:2` |
| 6 | `mar` | `ram` | 1 | 3 | `mar:2` |

Jawab 3 hai, haath wale run jaisa. Parchi 5 dekho: jab hum `naan` dhoondhte hain, map me sirf parchi 3 ki copy hai, kyunki parchi 5 dhoondhne ke baad judti hai. Theek isiliye palindrome apni pichhli copy se pair banata hai, khud se nahi.

**Ye sahi kyun hai?** Koi bhi mirror pair `i < j` lo. Jab loop parchi `j` par hai, parchi `i` pehle hi `seen` me jud chuki hai aur parchi `j` nahi, aur `w_i = reverse(w_j) = r`. To parchi `i` un `seen[r]` parchiyon me se ek hai jo step 2 me judti hain. Har pair sirf apne bade index par gina jaata hai, to theek ek baar. Aur `seen[r]` me gini har parchi sach me ek pichhli parchi hai jis par `reverse(w_j)` hai, to kuch extra nahi gina jaata.

**C++.**

```cpp
unordered_map<string, int> seen;
seen.reserve(2 * n);
long long pairs = 0;
for (int j = 0; j < n; j++) {
    string w;
    cin >> w;
    string r(w.rbegin(), w.rend());
    auto it = seen.find(r);
    if (it != seen.end()) pairs += it->second;
    seen[w]++;
}
```

`string r(w.rbegin(), w.rend())` reverse iterators se ulta word banata hai. Dhoondhne ke liye hum `seen[r]` ki jagah `find` use karte hain, kyunki `seen[r]` missing hone par `r` ko count 0 ke saath daal deta: jawab ke liye nuksaan nahi, par map un words se bhar jaata jo kisi ne nahi likhe. `pairs` `long long` hai.

**Java.**

```java
HashMap<String, Integer> seen = new HashMap<>();
long pairs = 0;
for (int j = 0; j < n; j++) {
    String w = in.next();
    String r = new StringBuilder(w).reverse().toString();
    pairs += seen.getOrDefault(r, 0);
    seen.merge(w, 1, Integer::sum);
}
```

`new StringBuilder(w).reverse().toString()` `String` ulta karne ka standard tareeka hai. `getOrDefault(r, 0)` abhi tak na dekhe word ke liye 0 deta hai, aur `merge(w, 1, Integer::sum)` 1 jodta hai. Har word ki count `Integer` me aa jaati hai, kyunki 1 word zyada se zyada `2 · 10^5` parchiyon par hai; sirf total `pairs` ko `long` chahiye.

**Ek aur sahi tareeka.** Pehle har word gino, phir kism ke hisaab se jodo: `f` copies wale har palindrome `w` ke liye `f · (f - 1) / 2` jodo, aur har non-palindrome `w` ke liye jiska `w < reverse(w)` ho, `count[w] · count[reverse(w)]` jodo. Condition `w < reverse(w)` pakka karti hai ki saathi words ka har pair ek baar use ho. Hamara C reference ye form use karta hai, kyunki C me built-in hash map nahi: wo words sort karta hai aur binary search se counts dhoondhta hai. Isme zyada code aur zyada cases hain, isiliye yaad rakhne wala one-pass loop hai.

## Code likho

Code se pehle sanity checks:

- Kya dhoondhna current word jodne se **pehle** hota hai?
- Kya `reverse(w)` dhoondha jaata hai, `w` nahi?
- Kya total 64-bit type hai?
- Kya missing word bina crash ke 0 ginta hai?
- Kya words poore tokens ki tarah padhe jaate hain, taaki 20-letter word kate nahi?

**Input size ke baare me.** Input letters aur spaces ka lagbhag 800 KB ho sakta hai. C++ me `ios::sync_with_stdio(false)` aur Java me `In` reader use karo (`in.next()` 1 word padhta hai). C++ me `seen.reserve(2 * n)` map ko ek baar taiyaar karta hai; iske bina map badhte waqt kai baar khud ko dobara banata hai.

**Ulta karne ki keemat ke baare me.** Har parchi zyada se zyada 20 letters ki 1 ulti copy banati hai, to saare reversals milakar zyada se zyada `6 · 10^5` letters chhoote hain. Word hash karna bhi uske har letter ko chhoota hai. To kaam input ki kul lambai ke anupaat me hai, jo jitna achha ho sakta hai utna hai.

[[code-tabs]]

C++ aur Java code line-dar-line milte hain: `n` padho, phir har word ke liye ulta banao, ulte ki count jodo, aur word gino. Python `w[::-1]` se ulta karta hai aur `get(r, 0)` ke saath plain `dict` use karta hai. JavaScript me jawab lagbhag `2 · 10^10` tak ja sakta hai, jo `2^53` se bahut neeche hai, to aam `Number` ise theek gin leta hai. C version upar bataya "pehle gino, phir kism ke hisaab se jodo" wala form use karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum map ko badhte aur pairs ko parchi 2, 5 aur 6 par badhte dekhte hain.

[[visual:mirror-pairs-dry-run]]

Pairs badhte hain 0, 1, 1, 1, 2, 3. Har badhat tab hoti hai jab koi parchi pichhli parchiyon me apna ulta word paati hai.

**Time complexity:** har parchi par 1 reversal aur zyada se zyada `L = 20` lambai ke word par 2 hash map operations, to kul `O(n · L)`, input size ke anupaat me. Limits par ye lagbhag `6 · 10^5` letter steps hain, jabki brute force me lagbhag `2 · 10^10` pair checks.

**Space complexity:** map me rakhe words ke liye `O(n · L)`.

Dilchasp observations:

- **Word ka saathi uska ulta hai.** Ye lesson ka complement lookup hai ek naye "complement" ke saath: `T - x` ki jagah `reverse(w)`.
- **Pehle dhoondho, phir jodo.** In 2 lines ka order tay karta hai ki palindrome khud se pair banata hai ya nahi.
- **Symmetric rule plus "i < j" ka matlab "har pair ek baar gino".** Left se right chalna aur pichhle items se jodna ye muft me karta hai.
- **Jawab n² ki tarah badhta hai.** Chhote input ka bhi bahut bada jawab ho sakta hai: 2^31 - 1 paar karne ke liye 1-letter words kaafi hain.

Humne ise kaise test kiya:

- Brute force ne, har pair try karke, har chhota test check kiya.
- Palindromes ki copies (`aa`, `naan`, `x`) dhoondhne se pehle jodna, palindromes chhodna, aur `count · count / 2` pakadti hain.
- Non-palindrome ki copies (`ab ab ab`) check karti hain ki sirf barabar words pair nahi banate.
- Aadhe `ab`, aadhe `ba` (10^10 pairs) aur `a` ki 2 · 10^5 copies (19999900000 pairs) `int` total pakadte hain.
- 20-letter words aur 2 · 10^5 chhote words limits ke dono siron ko check karte hain.

Aam galtiyan:

- Ulta dhoondhne se pehle current word ko map me jodna.
- `reverse(w)` ki jagah `w` dhoondhna, jo mirror words ki jagah barabar words ginta hai.
- Palindromes ko khaas case maan kar chhod dena.
- Dono orders ginna aur aadha karna bhoolna, ya palindrome formula galat rakh kar aadha karna.
- Total ko 32-bit `int` me rakhna.

Is chapter ki related problems: `matching-jersey-pairs` (barabar values ke pairs gino, wahi "gino, phir jodo" loop), `matching-domino-pairs` (aise pairs jo palatne ke baad barabar hon, signature ke saath) aur `tiffin-pair-earliest` (complement `T - x` map me dhoondha gaya).

Interview follow-ups:

- **Agar word khud se pair bana sakta (`i ≤ j` gino)?** Har palindrome parchi ke liye 1 jodo, ya 2 lines ki jagah badal do.
- **Agar hume wo pairs chahiye jahan word `j` word `i` ka anagram ho?** Tab `w` ka saathi 1 word nahi balki ek class hai: sorted letters ko key banao aur `seen[key]` gino.
- **Agar words bahut lambe hote, maan lo har ek 10^5 letters?** Ulta karna aur hash karna ab bhi kul lambai me linear hai, par har word rakhna memory leta hai. Word ka aur uske ulte ka rolling hash key ko ek single number bana deta hai.
- **Agar sawaalon ke beech parchiyan judti aur hatti?** Wahi map rakho, aur jab `w` wali parchi hate, to pehle `seen[w]` 1 kam karo aur phir jawab se `seen[reverse(w)]` ghatao, jodne ka bilkul ulta.
- **Agar pairs ginne ki jagah list karne hote?** Har word ke positions ki list rakho. Tab output khud `2 · 10^10` lines ho sakta hai, to pehle poochho ki kitne pairs expected hain.

**Revision card:** left se right chalo; `pairs += seen[reverse(w)]`, phir `seen[w] += 1`; `O(n · L)`; 64-bit total; dhoondhne se pehle kabhi mat jodo, palindromes kabhi mat chhodo, palindrome ke liye kabhi `f · f / 2` mat lo.

**Symmetric rule ke tahat pairs ginne ke liye, har item par khade ho, map se poochho ki kitne pichhle items uske saathi hain, aur sirf tab item khud jodo.**
