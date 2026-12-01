## Samasya

**`n` stalls ki ek row di hai jahan stall `i` mithai number `a[i]` bechta hai. Stalls `l` se `r` tak ka wo sabse chhota block print karo jisme row me kahin bhi aane wala har mithai number ho. Tie par sabse chhote `l` wala block print karo.**

```
Input:
10
40 40 15 40 40 27 27 15 15 40

Output:
3 6
```

Row 3 kism ki mithai bechti hai: 40, 15 aur 27. 3 stalls ke kisi block me saari 3 kismein nahi. 4 stalls ke teen blocks me hain: stalls 3 se 6, 5 se 8 aur 7 se 10. Unme pehla jeetta hai, to hum `3 6` print karte hain.

## Samasya samjho

Chalo kahani dhyaan se padhte hain, kyunki isme 2 chhote shabd poora hal tay karte hain: "har" aur "kism".

- **Kism** ek mithai number hai. Number 40 wale 2 stalls same mithai bechte hain. To row `40 40 15` me 3 stalls hain par sirf 2 kismein.
- **Target** hume diya nahi gaya. Wo hai "row me aane wali har kism". To pehla kaam ye nikaalna hai ki row me kitne alag numbers hain. Use `k` kehte hain.
- **Block achha hai** jab usme `k` alag numbers hon. Block ke andar har number kitni baar aata hai ye matter nahi karta, bas kam se kam ek baar ho.
- **Jawab** sabse chhota achha block hai, aur sabse chhoton me wo jo pehle shuru hota hai.

Ye raha Sample 1 apne stall numbers ke saath, statement jaisa 1-based aur code jaisa 0-based:

| sweet | 40 | 40 | 15 | 40 | 40 | 27 | 27 | 15 | 15 | 40 |
|---|---|---|---|---|---|---|---|---|---|---|
| stall (1-based) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| index (0-based) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |

Stalls 3 se 6 ka block `15 40 40 27` hai: isme 15, 40 aur 27 hain, to ye achha hai. Isme 40 ki 2 copies hain, jo theek hai. 0-based code me wo block `a[2..5]` hai, aur print karte waqt dono ends me 1 jodna hoga.

**Kya jawab hamesha hai?** Haan. Poori row ek block hai, aur definition se usme row ki har kism hai. To kai "shortest window" problems ke ulat, yahan "koi jawab nahi" wala case nahi hai. Code me ise bhoolna aasan hai, aur ye un jaalon me se ek hai jo hume milenge.

> **Note:** Mithai numbers 10^9 tak jaate hain. Ye naam hain, size nahi. Hum inhe kabhi jodte nahi ya inke size ko kisi matlab se compare nahi karte; hum sirf poochhte hain "kya ye wahi mithai hai jo wo hai?". To 1000000000 jaisa number bas ek lamba naam hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and a -> count the different sweets k -> slide a window -> print l and r (1-based)
```

### Input ke sawaal

- Kitne stalls? **1 se 10^5 tak.**
- Mithai number kitna bada? **1 se 10^9 tak.** Array me index ki tarah use karne ke liye bahut bada.
- Kya saare stalls same mithai bech sakte hain? **Haan.** Tab `k = 1` aur jawab `1 1` hai.
- Kya saare stalls alag mithai bech sakte hain? **Haan.** Tab `k = n` aur jawab poori row, `1 n`, hai.

### Output ke sawaal

- Kya print karte hain? **2 numbers, `l` aur `r`, 1-based.** Na length, na mithaiyan.
- Kya jawab poori row ho sakta hai? **Haan,** aur wo case chhootna nahi chahiye.
- Tie par kya? **Sabse chhote `l` wala block.**
- Kya 2 sahi outputs ho sakte hain? **Nahi:** sabse chhoti length 1 number hai, aur us length ka sabse left block 1 block hai.

Ab hume task theek pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhoti rows haath se karte hain.

**Example 1:** `40 40 15 40 40 27 27 15 15 40` → `3 6`.

**Kyun ye example?** Isme bahut alag ginti wali 3 kismein hain: 40 5 baar aata hai, 27 sirf do baar. Pehla achha block jo milta hai lamba hai (stalls 1 se 6), aur aage ke 40 hataane par wo do baar chhota hota hai. Isme 3 sabse chhote blocks bhi hain jo tie karte hain, to ye sabse left wala rule test karta hai.

**Example 2:** `100 200 300 400` → `1 4`.

**Kyun ye example?** Har stall alag mithai hai, to akela achha block poori row hai. Jo program sochta hai "asli jawab hamesha row se chhota hota hai" wo yahan fail hota hai.

**Example 3:** `7 7 1000000000 1000000000 7 7` → `2 3`.

**Kyun ye example?** Isme range ke sabse upar ka mithai number hai, 10^9. Jo program mithaiyan mithai number se index hone wale array me ginta hai use 10^9 cells ka array chahiye, jo memory me nahi aata, ya wo chhote array ke bahar likhta hai. Aur 2 sabse chhote blocks `7 1000000000` aur `1000000000 7` tie karte hain, pehla jeetta hai.

**Example 4:** `9 9 9 9 9 8` → `5 6`.

**Kyun ye example?** Mithai 8 sirf aakhri stall par bikti hai, to har achha block stall 6 par khatam hota hai. Sabse chhota stall 5 se shuru hota hai. Ye shakal, zaroori kism sirf bilkul ant me, hi dheeme hal ko dheema banati hai.

Ab Example 1 haath se hal karte hain, pehle stall se shuru karke, waise jaise kaagaz par karte: left ungli baari-baari har stall par rakho aur right ungli tab tak sarkao jab tak block me saari 3 kismein na ho jaayein.

- Stall 1 se: `40 40 15 40 40 27` pehla achha block hai. Stalls 1 se 6, length 6.
- Stall 2 se: `40 15 40 40 27`, stalls 2 se 6, length 5.
- Stall 3 se: `15 40 40 27`, stalls 3 se 6, length 4.
- Stall 4 se: 15 kho gaya, to right ungli stall 8 tak jaati hai: `40 40 27 27 15`, length 5.
- Stall 5 se: `40 27 27 15`, stalls 5 se 8, length 4, ek tie.
- Stall 6 se: 40 chale gaye; right ungli stall 10 tak jaati hai: `27 27 15 15 40`, length 5.
- Stall 7 se: `27 15 15 40`, stalls 7 se 10, length 4, ek tie.
- Stall 8 se aage: 27 hamesha ke liye gaya, to kuch achha nahi.

Best length 4 hai, aur length 4 ka pehla block stall 3 se shuru hota hai: `3 6`.

Dekho right ungli kaise chali: 6, 6, 6, 8, 8, 10, 10. **Wo kabhi peeche nahi gayi.** Ye wahi baat hai jo humne har shortest-window problem me dekhi:

- Agar block achha hai, to use contain karne wala har lamba block bhi achha hai, kyunki stalls jodne se koi mithai nahi hat-ti.
- To agar start `l` ka pehla achha end `r` hai, to start `l + 1` ka pehla achha end kam se kam `r` hai.

Observations:

- **Pehle poori row par `k` nikaalo.** Target "3 kismein" jaisa fixed number nahi; ye input par tika hai. Set ke saath ek pass ise deta hai.
- **Block me achha hona monotone hai.** Badhna use achha rakhta hai, ghatna bura rakhta hai.
- **Dono ends sirf right jaate hain.** To ek akeli sliding window har candidate dekh leti hai.
- **Window ko har pal usme alag mithaiyon ki ginti chahiye.** Ye ginti tab badhti hai jab kisi mithai ki ginti 0 se 1 hoti hai, aur tab ghatti hai jab 1 se 0 hoti hai.

**Pehle ek galat mod.** Hum me se kai window ko mithai se ginti wale map ke saath likhte hain, aur map ka size "window me kitni kismein hain" ki tarah use karte hain. Jab stall jaata hai, hum `cnt[a[l]]--` likhte hain aur aage badh jaate hain. Example 1 par window stalls 1 se 6 tak pahunchti hai, aur phir stall 3 (ab tak ka akela 15) jaata hai jab `l` uske aage jaata hai. Uski ginti 0 ho jaati hai, par uski key abhi bhi map me hai. Map me abhi bhi 3 keys hain, to loop sochta hai window me abhi bhi saari 3 kismein hain, chhota karta rehta hai, aur aur chhote blocks record karta hai jinme 15 hai hi nahi. Ye 1 stall ka block print karta hai. **Par ye galat jawab deta hai!** 0 ginti wali key aisi mithai hai jo window ke paas nahi. **Seekh: agar map ka size kismon ki ginti ki tarah use karte ho, to key ki ginti 0 hote hi use erase karo. Ya kam se kam 1 ginti wali kismon ka apna counter rakho, aur map se uska size kabhi mat poochho.**

**Ek doosra galat mod.** Koi likhta hai "best length `n` se shuru hoti hai, kyunki koi block row se lamba nahi", abhi koi block store nahi karta, aur sirf strictly chhote block par update karta hai. Example 2 par akela achha block poori row hai, length 4. 4 strictly 4 se kam nahi, to kuch store nahi hota, aur program apni "koi block nahi" values print karta hai, jaise `0 3`. **Par ye galat jawab deta hai!** Poori row ek asli candidate hai. **Seekh: best length `n + 1` se shuru karo, aisi value jo kisi asli block ki nahi ho sakti, taaki sabse lamba asli block bhi use replace kare.**

### Brute force

Seedha tareeka hamari ungliyon ke peeche chalta hai. Har start `l` ke liye ek khaali set banao, aur `r` ko right chalao, `a[r]` set me daalte hue. Jaise hi set me `k` mithaiyan hon, block `l..r` `l` se shuru hone wala sabse chhota achha block hai. Use best se milao aur chalna band karo.

```
k = number of different values in a
best = none
for l = 0 .. n - 1:
    seen = empty set
    for r = l .. n - 1:
        add a[r] to seen
        if size of seen == k:
            if r - l + 1 < best length: best = (l, r)
            break
print best l + 1, best r + 1
```

Ye sahi hai: har start try hota hai, aur har start se pehla achha end wahan se sabse chhota block deta hai. Strict `<` tie par sabse pehla start rakhta hai.

Ye kitna dheema hai? 10^5 stalls ki row lo jahan 1 mithai sirf aakhri stall par bikti hai, jaise Example 4 ko lamba kar diya. Har start se walk set poora hone se pehle ant tak jaata hai. Ye `n + (n - 1) + ... + 1` hai, lagbhag `n^2 / 2 = 5 · 10^9` set insertions. Hash set insertion das-das nanoseconds leta hai, to ye 1 second ki limit ke saamne minuton chalta hai. Hamare hidden tests ki theek yahi shakal hai, aur is brute force ka C++ version 10 seconds ke baad bhi chal raha hota hai.

Barbaadi kahan hai? Har start apna set phenk deta hai aur agle start ke liye lagbhag wahi set dobara banata hai. Start ko 1 stall badhaane se block se sirf 1 stall hat-ta hai, to hume sirf us 1 stall ko undo karna chahiye.

### Optimal

1 window `a[l..r]` aur uske liye 1 count map rakho.

1. **`k` gino.** Saari `n` mithaiyan ek set me daalo; `k` uska size hai.
2. **`r` badhao.** `a[r]` jodo: `cnt[a[r]]++`.
3. **Achhi rehne tak chhota karo.** Jab tak window me saari `k` kismein hain: wo candidate hai, to agar `r - l + 1` best se strictly chhota hai to record karo. Phir `a[l]` hatao: `cnt[a[l]]--`, aur agar ginti ab 0 hai, key erase karo. Phir `l++`.
4. **Print karo** `best_l + 1` aur `best_l + best_len`. Best length `n + 1` se shuru hoti hai.

"Saari `k` kismein hain" matlab `size of cnt == k`, jo sahi hai kyunki hum 0 par erase karte hain. C++ aur Java me hum ek chhoti trick use karte hain jo map se bachati hai: pehle har alag mithai ko 0 se `k - 1` tak ek chhota id do, values ki copy sort karke aur binary search se har value ki position dhoondh kar. Tab `cnt` `k` cells ka saada array hai, aur hum un ids ka counter `have` rakhte hain jinki ginti kam se kam 1 hai. `have` map ke size ka kaam karta hai: ye tab badhta hai jab ginti 0 se 1 hoti hai, aur tab ghatta hai jab 1 se 0 hoti hai.

Chalo Example 1 index 0 se chalate hain. `k = 3`.

- `r = 0` se `r = 4` tak 40, 40, 15, 40, 40 judte hain. Window me 2 kismein hain (40 aur 15). Achhi nahi.
- `r = 5` 27 jodta hai. Ab 3 kismein: window `a[0..5]` achhi hai.
  - `l = 0` par length 6 record. `a[0] = 40` hatao: uski ginti 4 se 3 hoti hai. Abhi bhi 3 kismein. `l = 1`.
  - `l = 1` par length 5 record. 40 hatao: ginti 2. Abhi bhi achhi. `l = 2`.
  - `l = 2` par length 4 record. `a[2] = 15` hatao: uski ginti 0 hoti hai, erase. 2 kismein. `l = 3`.
- `r = 6` 27 jodta hai. Abhi bhi 2 kismein.
- `r = 7` 15 jodta hai. 3 kismein: window `a[3..7]` achhi hai, length 5. 4 se neeche nahi.
  - 40 hatao: ginti 1. Abhi bhi achhi. `l = 4`.
  - `l = 4` par length 4 tie hai, record nahi. `a[4] = 40` hatao: ginti 0, erase. 2 kismein. `l = 5`.
- `r = 8` 15 jodta hai. 2 kismein.
- `r = 9` 40 jodta hai. 3 kismein: window `a[5..9]` achhi hai, length 5.
  - 27 hatao: ginti 1. `l = 6`. Length 4 tie. `a[6] = 27` hatao: ginti 0, erase. `l = 7`.

Best `l = 2`, length 4 hai. Hum `2 + 1 = 3` aur `2 + 4 = 6` print karte hain: `3 6`. Ye haath wale run se milta hai.

**Ye sahi kyun hai?** Maano asli jawab stalls `a..b` (0-based) hai. Window ka left end `a` ke aage sirf tab ja sakta hai jab kisi `r < b` ke liye window `a..r` achhi ho, aur wo jawab se chhota achha block hota, jo ho hi nahi sakta. To jab `r` `b` tak pahunchta hai, `l ≤ a` wali window `l..b` me jawab hai aur wo achhi hai. Phir `while` use har baar 1 stall chhota karta hai aur har step record karta hai, aur wo `l` ke `a` tak pahunchne se pehle buri nahi ho sakti, kyunki raaste ki har window me `a..b` hai. To `a..b` record hota hai. Ties: fixed length ke liye jo blocks baad me khatam hote hain wo baad me shuru bhi hote hain, aur `r` sirf badhta hai, to best length ka pehla record hua block sabse left wala hai, aur strict `<` use kabhi replace nahi karta.

**Ye tez kyun hai?** `r` `n` steps leta hai. `l` bhi poore run me kul zyada se zyada `n` steps leta hai, kyunki wo sirf badhta hai. Hash map ke saath har step average me O(1) hai, ya compressed ids ke saath O(1). Hash set se `k` ginna average me O(n) hai; sorting se O(n log n). Har stall window me ek baar aata hai aur zyada se zyada ek baar jaata hai, jo lesson ka amortised argument hai.

> **Note:** `while` window ko kabhi bekaar khaali nahi karta. Jab `l` `r` ke aage jaata hai, window me koi mithai nahi, par `k ≥ 1`, to "window me `k` kismein hain" false hai aur loop pehle hi ruk chuka hai. Koi `l <= r` check nahi chahiye.

**C++.**

```cpp
vector<int> vals(a.begin(), a.end());
sort(vals.begin(), vals.end());
vals.erase(unique(vals.begin(), vals.end()), vals.end());
int k = vals.size();
vector<int> id(n);
for (int i = 0; i < n; i++) id[i] = lower_bound(vals.begin(), vals.end(), a[i]) - vals.begin();
vector<int> cnt(k, 0);
int have = 0, bestLen = n + 1, bestL = 0, l = 0;
for (int r = 0; r < n; r++) {
    if (cnt[id[r]]++ == 0) have++;
    while (have == k) {
        if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
        if (--cnt[id[l]] == 0) have--;
        l++;
    }
}
cout << bestL + 1 << ' ' << bestL + bestLen << '\n';
```

`sort`, `unique` aur `lower_bound` har mithai number ko 0 se `k - 1` tak ke id me badalte hain. Window phir saade `vector<int>` par chalti hai, jo `unordered_map` se tez hai aur iske koi bure cases nahi. `cnt[id[r]]++ == 0` jodne se pehle purani ginti padhta hai: ye theek tab true hai jab nayi kism andar aati hai.

**Java.**

```java
int[] vals = a.clone();
Arrays.sort(vals);
int k = 0;
for (int i = 0; i < n; i++) if (i == 0 || vals[i] != vals[i - 1]) vals[k++] = vals[i];
int[] id = new int[n];
for (int i = 0; i < n; i++) id[i] = Arrays.binarySearch(vals, 0, k, a[i]);
int[] cnt = new int[k];
int have = 0, bestLen = n + 1, bestL = 0, l = 0;
for (int r = 0; r < n; r++) {
    if (cnt[id[r]]++ == 0) have++;
    while (have == k) {
        if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
        if (--cnt[id[l]] == 0) have--;
        l++;
    }
}
System.out.println((bestL + 1) + " " + (bestL + bestLen));
```

Java me `unique` nahi hai, to sorted copy par loop har value ek baar rakhta hai aur pehle `k` cells ko kismon ki list chhod deta hai. `Arrays.binarySearch(vals, 0, k, a[i])` sirf un `k` cells me dhoondhta hai. `merge(x, -1, Integer::sum)` aur 0 par `remove` wala `HashMap<Integer, Integer>` bhi chalta hai aur likhna aasan hai, par har ginti ko box karna use kai guna dheema banata hai.

**Complexity boxes.** Brute force O(n^2) hai. Kya length par binary search madad karega? Haan: agar length `L` ka achha block hai, to har lambi length ka achha block hai, aur ek length fixed-size window se O(n) me check hoti hai. Ye O(n log n) deta hai, par zyada code hai, aur variable window ye 1 pass me karti hai. Hum O(n) se behtar nahi kar sakte, kyunki har stall padhna padta hai.

## Code likho

Agar window loop saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `k` poori row me **alag** mithaiyon ki ginti hai, `n` nahi?
- Kya "window me `k` kismein hain" ya to **0 par erase ke saath** map ka size use karta hai, ya alag `have` counter?
- Kya best length `n + 1` se shuru hoti hai, taaki poori row record ho sake?
- Kya comparison strict hai, `<`, taaki tie par sabse pehla block jeete?
- Kya record `while` ke andar hai, `l` wala stall hatane se pehle?
- Kya dono printed numbers 1-based hain: `best_l + 1` aur `best_l + best_len`?
- Kya koi array kachche mithai number se index nahi hota?

**Input ke size ke baare me.** 10 digits tak ke 10^5 numbers ki row lagbhag 1.1 MB hoti, test ki 900 KB limit se upar. Isliye sabse lambe tests 10^5 tak ke mithai numbers use karte hain, aur 10^9 ke paas wale numbers ke tests me 7 · 10^4 stalls tak hain. Ye phir bhi lagbhag 700 KB hai, to C++ `cin.tie(nullptr)` ke saath `ios::sync_with_stdio(false)` use karta hai, aur Java `BufferedReader` wali chhoti `In` class se padhta hai.

**Mithai number se index hone wala array kyun nahi?** Lalach hota hai: `int cnt[100001]` aur `cnt[a[i]]++`. 10^9 tak ke numbers ke saath `cnt[a[i]]` array ke ant se bahut aage point karta hai. C++ me ye undefined behaviour hai: program crash ho sakta hai, ya chupchaap doosri memory overwrite karke bakwaas print kar sakta hai. 10^9 `int`s ke array ko 4 GB chahiye. Ids me compress karna, ya hash map, iska ilaaj hai.

**Ise brute force se jaancho.** 12 stalls tak ki rows aur sirf 2 se 4 values wale mithai numbers ke saath chhota stress loop "erase nahi" bug aur "best `n` se shuru" bug lagbhag turant pakad leta hai, kyunki aisi rows me aksar poori row jawab hoti hai aur window chhoti hone par aksar ek kism kho jaati hai. Bade mithai numbers bhi milao, taaki "number as index" bug dikhe.

[[code-tabs]]

C++, Java aur C versions mithai numbers ko ids me compress karte hain aur `have` counter rakhte hain. Python aur JavaScript versions ek dictionary ya `Map` use karte hain jo ginti 0 hone par mithai delete karta hai, aur map ke size ko `k` se milate hain. Dono tareeke window me kismein theek ginte hain, aur neeche ka dry run Python version use karta hai, taaki tum keys ko aate aur jaate dekh sako.

## Jaancho aur seekho

Chalo code Sample 1 par chalate hain. Dekho kaise har baar saari 3 kismein hone par window aage koodti hai, aur kaise `cnt` se key theek tab gaayab hoti hai jab window ek kism khoti hai.

[[visual:mela-sweets-dry-run]]

Best block 6 stalls se 5 aur phir `a[2..5]` par 4 tak chhota hota hai. Baad ki har 4 stalls wali window sirf tie karti hai, to `3 6` print hota hai.

**Time complexity:** ids compress karne ke liye sorting ke saath O(n log n), aur hash map ke saath average me O(n). Window khud O(n) hai: `r` `n` baar badhta hai aur `l` zyada se zyada `n` baar. `n = 10^5` ke liye ye kuch million saade steps hain, brute force ke lagbhag 5 · 10^9 set insertions ke saamne.

**Space complexity:** ids ke liye O(n) (ya map, jisme zyada se zyada `k ≤ n` keys hain).

Dilchasp observations:

- **Target nikaala jaata hai, diya nahi jaata.** "Row ki har kism" matlab window shuru hone se pehle `k` dhoondhne ke liye 1 pass.
- **Map ka size tabhi kismon ka counter hai jab zero erase hon.** 0 par key aisi mithai hai jo window ke paas nahi.
- **Compression bade naamon ko chhote indexes me badalta hai.** Sorting aur binary search har mithai ko 0 se `k - 1` tak id dete hain, aur phir saada array kaafi hai.
- **Jawab hamesha hai.** Poori row achhi hai, to "none" case nahi, aur code ko poori row output karne laayak hona chahiye.
- **Shortest windows shrink ke andar record karti hain.** Har "shortest valid window" problem ki tarah, `while` ka har step naya, chhota candidate hai.

Humne kaise test kiya:

- Brute force ne har chhota test jaancha, aisi rows ke saath jo sirf 2 se 10 mithai numbers use karti hain taaki kismein baar-baar khoyein aur milein.
- Saari alag mithaiyon wali rows, aur dono ends par unique mithai wali rows, poori row ko jawab banati hain aur "best `n` se shuru" bug pakadti hain.
- Sample 1 hi "kabhi erase nahi" bug pakad leta hai: map 0 ginti wala 15 rakhta hai aur window 1 stall tak chhoti ho jaati hai.
- Samples aur kai tests me 10^9 tak ke mithai numbers number ko array index banane wali galti pakadte hain.
- 10^5 stalls ki rows jahan 1 mithai sirf aakhri stall par aati hai start-dar-start walk ko 10 seconds se zyada chalaati hain.
- Jin rows me wahi mithaiyan shuffled rounds me repeat hoti hain unme kai tie wale sabse chhote blocks hain aur wo sabse left wala rule check karti hain.

Aam galtiyan:

- 0 ginti wali keys erase kiye bina map ka size use karna.
- Best length `n` se shuru karna aur poori row chhoot jaana.
- 0-based positions print karna, ya end ko `best_l + best_len + 1` print karna.
- Array ko mithai number se hi index karna.
- Window achhi hote hi sirf ek baar record karna, use chhota karne se pehle.
- `<=` use karna, jo tie wale blocks me aakhri rakhta hai.

Is chapter ke related problems: `min-window-all-letters` (wahi shortest-window loop, par zaroori letters ki ginti hai aur wo ek word se aate hain), `longest-k-distinct-letters` (zyada se zyada `k` kismon wali longest window, iski ulti tasveer) aur `exact-k-distinct-subarrays` (theek `k` kismon wali windows `atMost(k) - atMost(k - 1)` se ginna).

Interview follow-ups:

- **Agar daadi ko kismon me se sirf `m` chahiye, koi bhi `m`?** Tab target "kam se kam `m` kismein" hai: wahi window, `have == k` ki jagah `have >= m`.
- **Agar unhe saari nahi, kismon ki ek fixed list chahiye?** Sirf list wali kismein gino: `have` tab badhta hai jab list wali kism ki ginti 0 se 1 hoti hai. Baaki mithaiyan ignore hoti hain.
- **Agar stalls mele ke maidan ke chaaron taraf ek circle me hon?** Wahi window do baar likhi row par chalao, aur `n` se lambe blocks chhod do.
- **Agar bahut si sub-rows `[L, R]` ke jawab dene hon?** Tab har sub-row ka apna `k` hai, aur har sawaal ke liye nayi window O(R - L) leti hai. Aage badhne se pehle poochho kitne sawaal hain.
- **Agar saari kismon wale blocks ki ginti chahiye?** Har `r` ke liye shrink ke baad `l` un starts ki ginti hai jinka block `l'..r` achha hai. `l` ko 64-bit total me jodo; ye lagbhag `n^2 / 2 = 5 · 10^9` tak pahunch sakta hai.

**Revision card:** `k` = alag values ki ginti; ginti wali window; `have` (ya 0 par erase ke saath map size) window ki kismein ginta hai; jab tak `have == k`, strict `<` se record (best `n + 1` se shuru), `a[l]` hatao, `l++`; 1-based print; badi values compress karo.

**Jab window ka target "jo kuch bhi aata hai" ho, to use pehle nikaalo, aur pakka karo ki window ki kismon ka counter kisi kism ki ginti 0 hote hi gire.**
