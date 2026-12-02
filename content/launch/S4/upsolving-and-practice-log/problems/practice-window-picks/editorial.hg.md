## Samasya

**Tumhari rating `r`, ek number `k`, aur `n` problems diye hain, har ek ki id, rating aur solved flag. Zyada se zyada `k` unsolved problems print karo jinki rating `r + 100` se `r + 200` tak hai, sabse aasaan pehle aur barabar rating par chhoti id pehle. Agar koi fit nahi hota, to `none` print karo.**

```
Input:
8 1200 3
107 1350 0
102 1300 1
103 1400 0
104 1250 0
105 1300 0
106 1450 0
101 1350 0
108 1320 1

Output:
105 1300
101 1350
107 1350
```

`r = 1200` ke saath band 1300 se 1400 hai. Isme unsolved problems 107, 103, 105 aur 101 hain. Problems 102 aur 108 band me hain par solved, 104 bahut aasaan hai aur 106 bahut mushkil. Rating, phir id ke order me candidates 105 (1300), 101 (1350), 107 (1350) aur 103 (1400) hain, aur hum pehle 3 print karte hain.

Ye chapter ka practice niyam hai, code me badla hua: contest ke baad tum upsolve karte ho; contests ke beech tum apne level se thoda upar ke problems practice karte ho, `r + 100` se `r + 200` tak rated. Usse neeche tum zyaadatar wahi dohraate ho jo aata hai. Usse bahut upar tum ek shaam atke rehte ho aur kam seekhte ho. Band wo jagah hai jahan tum par zor padta hai par tum phir bhi khatam kar sakte ho.

## Samasya samjho

Turant code par mat koodo. Task ek filter hai jiske baad ek order aur ek cut aata hai, aur 3 me se har hisse me 1 detail zaroori hai.

**Filter.** Ek problem candidate hai jab:

- **wo unsolved hai** (flag 0), aur
- **uski rating kam se kam `r + 100` aur zyada se zyada `r + 200` hai.** Dono sire andar hain. Theek `r + 100` ya theek `r + 200` rated problem ginta hai.

**Order.** Candidates **rating se, badhte order me** print hote hain, aur **barabar rating par id se, badhte order me.** Asli problem sheet par ratings aksar 100 ke multiples hoti hain, to ties kam nahi; wahi normal case hain.

**Cut.** Hum **zyada se zyada `k`** candidates print karte hain: us order ke pehle `k`. Agar kam hain, to sab print karte hain. Agar 0 hain, to word `none` print karte hain.

Hal ka dhaancha, hal jaanne se pehle:

```
read r, k and the n problems -> keep the unsolved ones inside [r + 100, r + 200] -> order them by (rating, id) -> print the first k, or "none"
```

> **Note:** "Zyada se zyada `k`" me 2 edge cases chhupe hain: `k` se kam candidates, aur ek bhi candidate nahi. Loop likhne se pehle khud se poochho ki dono me output kya hai. Yahan wo "sab print karo" aur "`none` print karo" hain.

### Input ke baare me sawaal

- Kitne problems? **1 se 5 · 10^4 tak.**
- `k` kitna bada? **1 se `n` tak.** Ye candidates ki ginti se bada ho sakta hai.
- Rating kya hai? **800 se 3500 tak.** Tumhari apni rating `r` 0 se 3500 tak hai, to band har problem ke upar ho sakta hai, jaise `r = 3500` ke saath.
- Kya ids alag hain? **Haan.** Isse order `(rating, id)` strict ho jaata hai: koi 2 candidates dono par tie nahi karte.
- Kya list sorted hai? **Nahi,** na rating se na id se.

### Output ke baare me sawaal

- Kitni lines? **1 se `k` ke beech:** picks, ya akeli line `none`.
- Ek line me kya hai? **Pehle id, phir rating.** 2 fields ka order galti se ulta karna aasaan hai, kyunki hum pehle rating se sort karenge.
- Kya kai output sahi ho sakte hain? **Nahi.** Order `(rating, id)` se tay hai aur ids alag hain.

Har jawab code badalta hai: dono siron par `<=`, ek doosri sort key, sort ke baad cut, aur `none` wali line.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se nikaalte hain.

**Example 1:** `r = 1200`, `k = 3`, 8 problems → `105 1300`, `101 1350`, `107 1350`.

**Kyun ye example?** Isme har tarah ka problem hai: band ke andar solved, dono taraf band ke bahar unsolved, band ke dono siron par candidates (1300 aur 1400), aur 1350 par ek tie jahan badi id, 107, input me pehle aati hai. Isme `k` (3) se zyada candidates (4) bhi hain, to cut maayne rakhta hai.

**Example 2:** `r = 1500`, `k = 2`, 1650 aur 1600 rated problems (dono solved), 1599 aur 1701 (dono unsolved) → `none`.

**Kyun ye example?** Kuch fit nahi hota. 2 unsolved problems band ko har taraf theek 1 se chookte hain, to kisi bhi disha me 1 se khisaka band unme se ek chun leta.

**Example 3:** `r = 800`, `k = 5`, 5 problems → `7 900`, `9 950`, `4 1000`.

**Kyun ye example?** Sirf 3 problems fit hote hain, `k` se kam, to hum saare 3 print karte hain. 900 aur 1000 band ke 2 sire hain. Aur ids ratings ke order me nahi hain, to output dikhata hai ki rating tay karti hai.

Chalo Example 1 par index 0 se shuru karte hain aur problem dar problem tay karte hain:

- 107, 1350, unsolved: 1300 ≤ 1350 ≤ 1400. Candidate.
- 102, 1300, solved. Chhodo.
- 103, 1400, unsolved: 1400 ≤ 1400. Candidate.
- 104, 1250: 1300 se neeche. Chhodo.
- 105, 1300, unsolved: 1300 ≤ 1300. Candidate.
- 106, 1450: 1400 se upar. Chhodo.
- 101, 1350, unsolved. Candidate.
- 108, 1320, solved. Chhodo.

Input order me candidates: 107, 103, 105, 101. Ab sabse aasaan: 105 (1300). Agla: 101 aur 107 1350 par tie hain; 101 ki id chhoti hai, to 101, phir 107. Ye 3 ho gaye, aur hum rukte hain. Haath se ye brute force hai: sabse chhota dhoondho, phir agla sabse chhota, aur aage.

Observations:

- **Filter doosre problems par depend nahi karta.** Har problem apne aap andar ya bahar hai, to list par 1 pass kaafi hai.
- **Order `(rating, id)` par lexicographic hai.** Ratings compare karo; sirf barabar hon to ids compare karo.
- **Sorted order ke pehle `k` wo pehle `k` nahi jo tumhe milte hain.** Sabse aasaan candidate input ki aakhri line ho sakta hai.
- **`k` candidates ki ginti se zyada ho sakta hai.** Cut `min(k, count)` hai.

### Brute force

Seedha tareeka wahi karta hai jo humne haath se kiya: `k` baar, har problem scan karo aur sabse chhote `(rating, id)` wala abhi tak na chuna candidate lo.

```
taken = empty set
repeat k times:
    best = none
    for each problem (id, rating, solved):
        if solved == 0 and r + 100 <= rating <= r + 200 and id not in taken:
            if best is none or (rating, id) < best: best = (rating, id)
    if best is none: stop
    add best's id to taken, and print it
if nothing was printed: print "none"
```

Ye hamara `brute.py` hai. Ye saaf taur par sahi hai: har round bacha hua sabse chhota candidate leta hai, to rounds sorted order me nikalte hain, aur candidates khatam hone par ye ruk jaata hai.

Ye kitna slow hai? Har round `n` problems scan karta hai, aur `k` tak rounds hain: `n · k` steps. `n = k = 5 · 10^4` ke saath ye **lagbhag 2.5 · 10^9 steps** hain, limit se bahut upar. Jab `k` chhota ho to theek hai, isliye ye lalchaane wala pehla version hai. Par `k = n` allowed hai, aur tab ye quadratic hai.

### Optimal

Brute force ke rounds ek sort kar rahe hain, ek baar me 1 element. To chalo bas ek baar sort karte hain:

1. **Filter:** problems par 1 pass; har us unsolved problem ka `(rating, id)` rakho jiske liye `r + 100 ≤ rating ≤ r + 200`.
2. Rakhe gaye pairs ko **sort** karo. Pairs pehle field se compare hote hain aur, tie par, doosre se, to `(rating, id)` sort karna theek "rating, phir id" deta hai.
3. **Cut:** pehle `min(k, count)` pairs print karo, id pehle. Agar `count` 0 hai, to `none` print karo.

Pair me rating pehle kyun? Kyunki tab pair ka natural order problem ke order se match karta hai, aur C++ ya Python me custom comparator ki zaroorat nahi. Print karte waqt hum fields waapas ulat dete hain: id, phir rating.

Chalo Example 1 par chalaate hain. Filter `(1350, 107)`, `(1400, 103)`, `(1300, 105)` aur `(1350, 101)` rakhta hai. Sort se `(1300, 105)`, `(1350, 101)`, `(1350, 107)`, `(1400, 103)` milta hai. `min(3, 4) = 3`, to hum `105 1300`, `101 1350` aur `107 1350` print karte hain. 1350 par tie doosre field se tootta hai, 101 < 107. Sahi.

Example 2 par filter kuch nahi rakhta: 1650 aur 1600 solved hain, 1599 < 1600 aur 1701 > 1700. `count = 0`, to hum `none` print karte hain. Example 3 par filter 3 pairs rakhta hai, `min(5, 3) = 3`, aur saare 3 print hote hain.

**Ye sahi kyun hai?** Filter theek wahi problems rakhta hai jo statement allow karta hai. Sorting unhe statement ke order me rakhti hai, jo strict hai kyunki ids alag hain. Us order ke pehle `min(k, count)`, paribhaasha se, jawab hain.

Band check par bharosa karne se pehle use uski 4 zaroori values par test karo. `r = 1000` lo, to band 1100 se 1200 hai:

- 1099: neeche wale sire se 1 kam. **Bahar** hona chahiye.
- 1100: theek neeche wala sira. **Andar** hona chahiye.
- 1200: theek upar wala sira. **Andar** hona chahiye.
- 1201: upar wale sire se 1 zyada. **Bahar** hona chahiye.

Jo check saare 4 pass karta hai wo har jagah sahi hai, kyunki range check sirf apne 2 siron par galat ho sakta hai. Hamara edge test `1099 1100 1200 1201` theek yahi table hai, aur submit se pehle haath se chalaane me 10 seconds lagte hain.

Order paane ka ek doosra sahi tareeka bhi hai: sirf rating se **stable** sort kaam karta hai agar candidates pehle badhti id ke order me rakhe jaayein, kyunki stable sort barabar ratings ko unke purane order me rakhta hai. Isme 1 ki jagah 2 sorts lagte hain, to pair aasaan hai. Par isse samajh aata hai ki "sirf rating se sort" kabhi kabhi pass kyun ho jaata hai: jab input sanyog se ids badhte order me de, to tie ka niyam muft me mil jaata hai, aur bug tab tak chhupa rehta hai jab tak koi test ids ko shuffle na kare.

Ab lalchaane wale galat raaste. Har ek asli galti hai jo mistake log ki kisi category me fit hoti hai.

Pehla galat raasta band check `r + 100 < rating < r + 200` hai. Ye "beech me" ki tarah natural padhta hai, aur kai inputs par same jawab deta hai. **Lekin ye galat jawab deta hai!** Example 1 par ye 105 (1300) aur 103 (1400) ko chhod deta hai aur sirf `101 1350` aur `107 1350` print karta hai. Statement ne kaha tha ki dono sire ginte hain, aur jis sheet par ratings 100 ke multiples hain wahan zyaadatar problems siron par hi baithe hain. Ye ek **edge case** hai: code range ke beech me sahi hai aur uski seemaon par galat. Jab bhi range check likho, 2 seemaayein aur unke theek bahar ki 2 values test karo.

Doosra galat raasta hai **sort se pehle cut**: padhte waqt `k` candidates milte hi jama karna band karo, phir un `k` ko sort karo. Ye memory bachata hai aur efficient lagta hai. Example 1 par ye 107, 103 aur 105 jama karta hai (pehle 3 jo milte hain), unhe sort karta hai, aur `105 1300`, `107 1350`, `103 1400` print karta hai. Isne 101 kabhi dekha hi nahi. `k` sabse aasaan problems list me kahin bhi ho sakte hain, to chunne se pehle tumhe saare candidates dekhne honge. Log me ye ek **algorithm** galti hai: kadam galat order me hain.

Teesra galat raasta hai **sirf rating se sort**, jaise comparator `a.first < b.first` ke saath. Ye "sabse aasaan pehle" jaisa lagta hai, jo niyam ka aadha hissa hai. Tie par 2 problems phir us order me nikalte hain jisme sort unhe chhod de; Example 1 par C++ ka sort 107 ko 101 se pehle rakhta hai, jaise input me. Statement ne chhoti id pehle maangi thi. Ye ek **misread** hai: order ke niyam ka aadha hissa padha gaya.

> **Note:** "Kisi order se pehle `k`" ke liye surakshit nuskha hamesha hai: sab filter karo, sab sort karo, aakhir me cut karo. Agar `n` bada aur `k` chhota hai, to tez auzaar hain (heap, ya `partial_sort`), par wo isi nuskhe ke optimisations hain, alag niyam nahi.

**C++: pairs `(rating, id)` aur default sort.**

```cpp
int lo = r + 100, hi = r + 200;
vector<pair<int, int>> picks;
for (int j = 0; j < n; j++) {
    int pid, rating, solved;
    cin >> pid >> rating >> solved;
    if (solved == 0 && lo <= rating && rating <= hi) picks.push_back({rating, pid});
}
sort(picks.begin(), picks.end());
int shown = min(k, (int)picks.size());
for (int j = 0; j < shown; j++) cout << picks[j].second << " " << picks[j].first << "\n";
if (shown == 0) cout << "none\n";
```

`pair` pehle `first`, phir `second` compare karta hai, to default `sort` pehle se rating ke ties id se todta hai.

**Java: `int[]` pairs aur 2-key comparator.**

```java
int lo = r + 100, hi = r + 200;
int[][] picks = new int[n][];
int cnt = 0;
for (int j = 0; j < n; j++) {
    int pid = in.nextInt(), rating = in.nextInt(), solved = in.nextInt();
    if (solved == 0 && lo <= rating && rating <= hi) picks[cnt++] = new int[] {rating, pid};
}
Arrays.sort(picks, 0, cnt, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
StringBuilder out = new StringBuilder();
int shown = Math.min(k, cnt);
for (int j = 0; j < shown; j++) out.append(picks[j][1]).append(' ').append(picks[j][0]).append('\n');
if (shown == 0) out.append("none\n");
System.out.print(out);
```

Java me built-in pair nahi hai, to ek chhota `int[] {rating, id}` uska kaam karta hai, aur comparator 2 keys saaf likhta hai. `Arrays.sort(picks, 0, cnt, ...)` array ka sirf bhara hua hissa sort karta hai. `Integer.compare`, `a[0] - b[0]` se surakshit hai, jo badi values par overflow ho sakta hai (yahan nahi, par ye acchi aadat hai).

## Code likho

Submit se pehle sanity checks:

- Kya band check `r + 100 <= rating && rating <= r + 200` hai, dono taraf `<=` ke saath?
- Kya tum solved problems chhodte ho?
- Kya tum koi bhi lene se pehle **saare** candidates sort karte ho?
- Kya sort key pehle rating, phir id hai?
- Kya tum `min(k, count)` lines print karte ho, rating se pehle id?
- Kya koi candidate na hone par tum `none` print karte ho, aur kuch nahi?

[[code-tabs]]

Saare 5 programs 1 pass me filter karte hain, candidates ko `(rating, id)` se sort karte hain, aur pehle `min(k, count)` print karte hain, ya `none`. C ek chhote struct par comparator ke saath `qsort` use karta hai; JavaScript arrays `[rating, id]` ko `(a[0] - b[0]) || (a[1] - b[1])` se sort karta hai, jo id tabhi use karta hai jab ratings barabar hon.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur filter, sort aur cut dekhte hain.

[[visual:practice-picks-dry-run]]

4 problems filter pass karte hain, input order me 107, 103, 105, 101. Sort unhe 105, 101, 107, 103 rakhta hai, aur 3 par cut pehle 3 print karta hai. Dhyan do ki 101, aakhri padha gaya candidate, doosre number par aata hai.

**Time complexity:** O(n log n). Filter `n` steps ka 1 pass hai; zyada se zyada `n` candidates sort karna O(n log n) hai; print O(k) hai. `n = 5 · 10^4` ke liye ye 10^6 steps se kam hai, `k = n` wale brute force ke 2.5 · 10^9 ke muqaable.

**Space complexity:** candidates ke liye O(n).

Dilchasp observations:

- **Filter, sort, cut, isi order me.** Kadmon ka order badalne se jawab badal jaata hai.
- **Main key ko pair me pehle rakho,** aur language ka apna comparison tie todta hai.
- **Inclusive bands ko dono taraf `<=` chahiye.** 100 ke multiples wali ratings theek seemaon par baithti hain.
- **"Zyada se zyada `k`" ka matlab `min(k, count)` hai,** aur 0 ke liye alag line.

Humne ise kaise test kiya:

- Brute force, `k` baar sabse chhota bacha candidate chunte hue, ne har chhota test check kiya.
- Theek `r + 99`, `r + 100`, `r + 200` aur `r + 201` wali ratings ke tests strict ya khiska hua band pakadte hain.
- Jin tests me sabse aasaan candidates list me aakhir me aate hain, wo sort se pehle cut pakadte hain.
- Ek hi rating par bahut problems wale tests, ids random ya ghatte order me, sirf rating wala sort pakadte hain.
- Jin tests me band ka har problem solved hai, ya koi rating band me nahi, wo `none` line check karte hain.
- Sabse bade tests me `5 · 10^4` problems hain, `k` 1 se `n` tak.

Aam galtiyan, category ke hisaab se file ki gayi:

- **Edge case:** strict band `<` jo 2 seemaayein chhod deta hai. (Hamara `wrong-strict-band.py`.)
- **Algorithm:** input order ke pehle `k` candidates le kar sirf unhe sort karna. (Hamara `wrong-cut-then-sort.java`.)
- **Misread:** sirf rating se sort karna aur id ka niyam nazarandaaz karna. (Hamara `wrong-rating-only.cpp`.)
- **Edge case:** `none` ki jagah kuch nahi, ya khaali line print karna.
- Id se pehle rating print karna, kyunki pair use pehle store karta hai.

Is chapter ke related problems: `review-days-schedule` (in practice problems ki mistakes kab waapas aati hain), `mistake-category-counts` (practice kis tarah ki mistakes dikhaati hai), aur `upsolve-list-order` (khatam hue contest ke kaun se problems upsolve karne hain).

Interview follow-ups:

- **Agar `n` 10^7 ho aur `k` 10?** Sab sort mat karo. Ab tak ke best candidates ka size `k` ka max-heap rakho, ya `partial_sort` / `nth_element` use karo: O(n log k).
- **Agar ratings sirf 100 ke multiples hon?** Tab band me zyada se zyada 2 rating values hain, aur tum rating se bucket kar sakte ho. Sorting phir bhi aasaan aur kaafi tez hai.
- **Agar kai members poochhein, har ek apne `r` ke saath?** Saare unsolved problems ko ek baar `(rating, id)` se sort karo; har member ka band phir ek lagaatar block hai, 2 binary searches se milta hai.
- **Agar solved problems bhi dikhane hon, par unsolved ke baad?** Flag ko pehli sort key bana do: `(solved, rating, id)`.
- **Agar 2 problems ki id same ho sakti?** Tab `(rating, id)` strict nahi hota, aur statement ko koi aur tie niyam chahiye hota, jaise input order, jo stable sort rakhta hai.

**Revision card:** `solved == 0` aur `r + 100 ≤ rating ≤ r + 200` filter karo; `(rating, id)` jama karo; sab sort karo; pehle `min(k, count)` ko "id rating" ki tarah print karo; 0 candidates → `none`. O(n log n).

**"Kisi niyam se best `k`" ke liye sab filter karo, sab sort karo, aur aakhir me cut karo; aur range ki har seema apna alag test deserve karti hai.**
