## Samasya

**Har test ke liye ek ke baad ek kiye gaye `n` tasks ke finish times ka sabse chhota possible total print karo, aur tasks ka wo order jo ise deta hai, jisme barabar times input order me rahein.**

```
Input:
1
4
5 2 9 2

Output:
33
2 4 1 3
```

Farhan pehle 2-minute wale tasks karta hai (task 2, phir task 4, kyunki input me 2, 4 se pehle aata hai), phir 5-minute wala task 1, phir 9-minute wala task 3. Wo minutes 2, 4, 9 aur 18 par khatam hote hain, aur `2 + 4 + 9 + 18 = 33`. Koi aur order isse kam nahi deta.

## Samasya samjho

Farhan Lucknow me darzi hai, aur Diwali se pehle uske paas `n` orders hain. Order `i` me `p_i` minutes lagte hain. Wo minute 0 par shuru karta hai, ek baar me 1 order par kaam karta hai, beech me kabhi nahi rukta, aur orders ke beech aaram nahi karta. Har customer tab tak intezaar karta hai jab tak uska apna order khatam na ho. Farhan chahta hai ki in saare intezaar ke times, yaani finish times, ka sum jitna ho sake utna chhota ho.

Chalo har rule ko contest rule ki tarah padhte hain.

- **"finish time".** Agar orders kisi sequence me kiye jaayein, to pehla apne time par khatam hota hai, doosra pehle 2 times ke sum par, waghaira. Sequence ka `k`-th order sequence ke pehle `k` times ke sum par khatam hota hai.
- **"the smallest total".** Hum `n` finish times jodte hain. Kaam ka order hum chunte hain. Times fixed hain.
- **"equal times keep their input order".** Kai sequences same sabse chhota total de sakti hain, jaise jab 2 orders me same time lage. Statement 1 jawab fix karta hai: barabar times me chhota index pehle jaata hai. To output unique hai, aur judge use exactly compare karta hai.
- **`1 ≤ p_i ≤ 10^9`, `n` ka sum zyaada se zyaada `5·10^4`.** 1 finish time `5·10^4 · 10^9 = 5·10^13` tak pahunch sakta hai. Total lagbhag `1.25·10^18` tak pahunch sakta hai. Dono ko 64 bits chahiye. Akela time `int` me aata hai; finish time nahi.

Output ke sawaal:

- Har test ki kitni lines? 2: total, phir `n` indices.
- Kya indices 1 se gine jaate hain? Haan.
- Kya koi bhi optimal order accept hota hai? Nahi. Barabar times ko input order me rehna hai, to theek 1 sahi line hai.

> **Note:** Jab problem best order maange aur wo order print karwaaye, to sort likhne se pehle tie rule dhoondho. Wahi tay karta hai ki tumhare comparator ko doosri key chahiye ya nahi.

## Hal tak pahuncho

### The first question to ask

Ye ek **simple greedy** problem hai. Har greedy ka pehla sawaal hai: **"Kaunsa item pehle jaaye, aur kya main prove kar sakta hoon ki wo choice kabhi bura nahi?"**

Guess karne se pehle, chalo total ko kaam ki shakl me likhte hain. Maan lo order `q_1, q_2, ..., q_n` hai (ye times hain). Finish times `q_1`, `q_1 + q_2`, `q_1 + q_2 + q_3`, waghaira hain. Inhe jodo. `q_1` saare `n` finish times me aata hai. `q_2` unme se `n − 1` me aata hai. Aakhri, `q_n`, sirf ek baar aata hai. To:

`total = n · q_1 + (n − 1) · q_2 + ... + 1 · q_n`.

Pehle task ka time `n` baar gina jaata hai, kyunki har customer uska intezaar karta hai. Ye pehle se jawab ki taraf ishaara karta hai: jis task ka sab intezaar karte hain, wo chhota hona chahiye.

### Small cases by hand

**Example 1:** times `5 2 9 2`.

**Kyun ye example?** Isme tie hai (2 minutes ke 2 tasks), to ye tie rule dikhata hai, aur ye sorted nahi hai, to order sach me badalta hai.

Chalo kuch orders try karte hain.

- Input order `5 2 9 2`: finishes 5, 7, 16, 18. Total 46.
- Longest first `9 5 2 2`: finishes 9, 14, 16, 18. Total 57.
- Shortest first `2 2 5 9`: finishes 2, 4, 9, 18. Total 33.

Aakhri finish time hamesha 18 hai, saare times ka sum. Sirf pehle wale finish times badalte hain, aur wo tab sabse chhote hain jab chhote tasks pehle jaate hain.

**Example 2:** times `1000000000 1000000000 1000000000`.

**Kyun ye example?** Saare times barabar hain aur jitne bade allowed hain utne. Koi bhi order optimal hai, aur tie rule `1 2 3` kehta hai. Finish times `10^9`, `2·10^9` aur `3·10^9` hain, aur total `6·10^9` hai. Doosra aur teesra finish time 2147483647 se upar hain. Jo program chalta hua finish time `int` me rakhta hai wo yahan toot jaata hai, jabki har input number `int` me aata hai.

**Example 3:** times `4 1 3 1 2`.

**Kyun ye example?** 5 tasks jinme bilkul aage tie hai. Sorted: 1 (task 2), 1 (task 4), 2 (task 5), 3 (task 3), 4 (task 1). Finishes 1, 2, 4, 7, 11. Total 25. Order `2 4 5 3 1`.

### The guess

Tasks ko time se sort karo, sabse chhota pehle; ties index se todo. Ise "shortest job first" kehte hain.

Chhoti tables sehmat hain. 3 examples par fit hone wala guess phir bhi guess hai, to ye raha proof.

### The proof: the exchange argument

Koi bhi order lo jo time se sorted nahi hai. Tab kahin 2 padosi galat order me hain: time `x` wala task time `y` wale task se theek pehle aata hai, aur `x > y`. `s` ko unse pehle wale task ka finish time maano (ya 0).

- Abhi: 2 me se pehla `s + x` par khatam hota hai, doosra `s + x + y` par. Unka sum `2s + 2x + y` hai.
- Swap ke baad: pehla `s + y` par khatam hota hai, doosra `s + y + x` par. Unka sum `2s + 2y + x` hai.

Baaki har task pehle wale minute par hi khatam hota hai: pair se pehle wale chhue nahi jaate, aur pair ke baad wale dono cases me `s + x + y` par shuru hote hain. To swap total ko itna badalta hai

`(2s + 2y + x) − (2s + 2x + y) = y − x < 0`.

Swap total ko strictly chhota karta hai. To jis order me `x > y` wala pair saath saath ho, wo kabhi best nahi. Best order me aisa koi pair nahi hota, yaani uske times non-decreasing order me hain.

Non-decreasing times wale saare orders ka total same hai: formula `n · q_1 + ... + 1 · q_n` se, list `q` numbers ki wahi sorted list hai; sirf barabar numbers ki adla-badli hoti hai, aur barabar numbers ki adla-badli kuch nahi badalti. To har sorted order optimal hai, aur sirf sorted orders optimal hain. Phir tie rule wo 1 sorted order chunta hai jisme barabar times apne input order me rehte hain.

> **Note:** Exchange argument greedy order ka standard proof hai: ek optimal jawab lo jo tumhare se alag hai, "galat" order wale 2 padosi dhoondho, unhe swap karo, aur dikhao ki total bura nahi hota. Yahan to ye strictly behtar hota hai, jo ye bhi prove karta hai ki har optimal order sorted hai.

### Brute force

Saare `n!` orders try karo, har ek ka total nikaalo, aur sabse chhota rakho; sabse chhoton me se indices ki lexicographically sabse chhoti list rakho.

```
best = none
for each permutation perm of 1..n:
    fin = 0; total = 0
    for i in perm: fin += p_i; total += fin
    if (total, perm) < best: best = (total, perm)
print best
```

"Lexicographically sabse chhota" tie rule se kyun milta hai? Saare optimal orders time se sorted hain. Unme, index lists ko left se compare karte hue, pehli position par sabse chhote time wala task hona chahiye, aur unme se sabse chhota index jeetta hai; phir agli position par yahi. Yahi bilkul "barabar times input order me rehte hain" hai.

`n = 8` ke liye ye 40320 orders hain, theek hai. `n = 5·10^4` ke liye orders ki ginti me 200000 se zyaada digits hain. Brute ko hum sirf test ke liye use karte hain.

### Optimal

```
order = indices 1..n sorted by (p_i, i)
fin = 0; total = 0          (both 64-bit)
for i in order:
    fin += p_i
    total += fin
print total
print order
```

Sorting me O(n log n) lagta hai, aur sum me O(n).

Example 1 par: order `2 4 1 3`. `fin` 2, 4, 9, 18 banta hai, aur `total` 2, 6, 15, 33. Hum 33 aur `2 4 1 3` print karte hain.

Total formula se bhi nikal sakta hai: position `k` (1 se) wala sorted time `n − k + 1` baar gina jaata hai. Example 1 par sorted times `2 2 5 9` hain weights `4 3 2 1` ke saath, to total `8 + 6 + 10 + 9 = 33` hai, wahi number. Dono tareeke sahi hain; chalta hua sum galat karna zyaada mushkil hai, kyunki koi weight nahi jise 1 se galat gina ja sake.

Edge cases, code se pehle likhe hue:

- `n = 1`: total `p_1` hai, aur order `1`.
- Saare times barabar: har order optimal hai, aur tie rule `1 2 ... n` deta hai.
- Times pehle se sorted, ya ulte sorted: sort ko dono sambhaalne hain.
- Alag alag digits wale times: number sort, text sort nahi.
- `10^9` ke paas times aur `5·10^4` ke paas `n`: 64-bit finish times aur total.

### Other greedy choices that feel natural

"Longest first, taaki mushkil kaam nipat jaaye" kyun nahi? Example 1 par usne 33 ki jagah 57 diya. Jab sabse lamba task pehle jaata hai, to har customer uska intezaar karta hai, to wo `n` baar gina jaata hai. "Input order rakho, wo fair hai" kyun nahi? Usne 46 diya. Fairness wo nahi jo statement maangta hai. Greedy tabhi sahi hai jab uski choice exchange argument me tik jaaye, aur ye 2 nahi tikte: dono me ek lamba task chhote task ke theek pehle khada hai, aur unhe swap karne se total ghatta hai.

### A wrong turn that fits the samples: sorting text

Python me `sys.stdin.buffer.read().split()` ke raw tokens ko numbers banaaye bina sort karna lubhaata hai. Wo byte strings hain, aur byte strings letter by letter compare hoti hain: `b"10"` `b"9"` se pehle aata hai, kyunki character `1` `9` se pehle aata hai.

Har sample me, test ke saare times ke digits ki ginti same hai: `5 2 9 2`, `4 1 3 1 2`, aur teen baar `1000000000`. Same digit ginti wale numbers ke liye text order aur number order milte hain. To ye program har sample pass karta hai.

**Lekin ye galat jawab deta hai!** Times `10 9` lo. Text order 10 ko pehle rakhta hai: finishes 10 aur 19, total 29. Sahi order 9 ko pehle rakhta hai: finishes 9 aur 19, total 28. Hamara `wrong-text-sort.py` yahi galti karta hai aur un hidden tests par fail hota hai jahan ek test me 1-digit aur 2-digit times mile hon.

Fix 1 call hai: sort se pehle `int(...)`. Sabak chapter ka sabak hai: samples pass karna kuch prove nahi karta, kyunki samples me wo case tha hi nahi jo maayne rakhta hai.

### A second trap: the running finish time

Java me times ko `int[]` me padhna natural hai, kyunki har ek zyaada se zyaada `10^9` hai. Agar chalta hua finish time bhi `int` hai, to 2147483647 paar karte hi wo ghoom jaata hai. Sample 2 me doosra finish time `2·10^9` hai, abhi theek, par teesra `3·10^9` hai, jo ghoom kar negative number ban jaata hai. Hamara `wrong-int-finish.java` `total` ko `long` me par `fin` ko `int` me rakhta hai, aur `6000000000` ki jagah `1705032704` print karta hai.

- **C++:** `long long fin = 0, total = 0;`. Times `int` reh sakte hain ya `long long` ho sakte hain.
- **Java:** `long fin = 0, total = 0;`. Jab tum `int` time ko `long` me jodte ho, to jod `long` me hota hai.
- **JavaScript:** `fin` `5·10^13` se neeche rehta hai, `2^53` se kam, to plain number exact hai; `total` lagbhag `1.25·10^18` tak pahunchta hai, to use `BigInt` hona chahiye.

### A third trap: the tie rule and unstable sorting

C++ me `sort(order.begin(), order.end(), [&](int x, int y){ return p[x] < p[y]; })` sirf time se sort karta hai. `std::sort` stable nahi hai: barabar times wale tasks kisi bhi order me nikal sakte hain. Total phir bhi sahi hai, kyunki barabar times aazaadi se swap ho sakte hain, par print hua order tie rule tod sakta hai.

Kroor hissa: 16 items tak library ka `sort` sanyog se insertion sort use karta hai, jo barabar items ko order me rakhta hai. To chhote samples ke saath output sahi lagta hai. Hamara `wrong-unstable-ties.cpp` saare samples pass karta hai aur bahut saare barabar times wale bade tests par fail hota hai.

2 fixes, dono theek:

- `(p[x], x)` compare karo: agar times alag hain, times compare karo; warna indices. Hamare references yahi karte hain.
- Sirf-time comparator ke saath `stable_sort` use karo. Java me comparator ke saath `Integer[]` par `Arrays.sort` stable hai (ye merge sort hai), aur Python me `sorted` bhi stable hai; hamara code phir bhi 2-part key use karta hai taaki rule code me dikhe.

> **Note:** Galat tie order total me kabhi nahi dikhta, sirf print hue order me. Agar output me order hai, to use bahut saari barabar values aur 16 se zyaada items ke saath test karo.

## Code likho

Type karne se pehle checks:

- Kya times numbers ki tarah compare hote hain?
- Kya comparator ties ko index se todta hai (ya sort stable hai)?
- Kya `fin` aur `total` 64-bit hain?
- Kya indices 1 se print hote hain, har test ki 2 lines ke saath?

[[code-tabs]]

C++ code `iota` se `order` ko `0..n−1` se bharta hai, use `(p[x], x)` compare karne wale lambda se sort karta hai, aur finish times `long long` me jodta hai. Java code `Integer[]` ko usi rule se sort karta hai aur `fin` aur `total` ko `long` me rakhta hai. Python code `range(n)` ko key `(p[i], i)` se sort karta hai. Sab poora output 1 buffer me banaate hain.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain: times `5 2 9 2`.

[[visual:tailor-order-dry-run]]

Sort order `2 4 1 3` deta hai (0-based indices me `1 3 0 2`). Task 2 minute 2 par khatam hota hai, task 4 minute 4 par, task 1 minute 9 par, task 3 minute 18 par. Total 2, 6, 15, 33 badhta hai.

Humne ise kaise test kiya:

- Brute `n ≤ 8` ke liye har order try karta hai, bahut saare ties wale tests par (times 1 se 9) aur mile-jule digits wale tests par (times 1 se 2000). Hamare references un sab par usse milte hain.
- Sirf 3 alag times wale 50000 tasks ke tests unstable sort ko pakadte hain.
- `10^9` ke paas times wale tests finish times ko 3 tasks ke baad `2^31` ke paar, aur total ko `10^18` ke paas le jaate hain.

Brute ke khilaaf stress loop:

```
for i in $(seq 1 100); do
  echo "$i 30 7 digits" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Har input me 1 se 2000 tak ke times wale 7 tasks ke 30 tests hain, to text order aur number order aksar alag hote hain, aur ties bhi aate hain. Saare 100 inputs mile; text sort ke saath loop pehle hi seed par ruk jaata hai.

**Time complexity:** sort ke liye har test O(n log n), to poore input par O(N log N), jahan N `n` ka sum hai.

**Space complexity:** times aur order ke liye O(n).

Dilchasp observations:

- **Pehle task ki keemat `n` baar chukaayi jaati hai.** Total ko `n · q_1 + (n − 1) · q_2 + ... + q_n` likhna kisi bhi proof se pehle greedy samjha deta hai: chhote numbers wahan rakho jahan weights bade hain.
- **Aakhri finish time kabhi nahi badalta.** Wo hamesha saare times ka sum hai. Sirf pehle wale chhote kiye ja sakte hain.
- **Ties total nahi badalte, sirf print hua order.** Isiliye tie rule ko apna alag test chahiye.

Aam galtiyan:

- Input tokens ko text ki tarah sort karna.
- Finish time ko `int` me rakhna.
- Sirf-time comparator ke saath unstable sort.
- 0-based indices print karna, ya indices ki jagah times.

Is chapter ki related problems: `greedy-coin-gifts` (chhote exchange proof wala ek aur greedy) aur `sort-and-pair-heights` (pehle sorting, phir ek seedha pass).

Interview follow-ups:

- **Agar har customer ka weight ho (wo kitna zaroori hai), aur hum finish times ka weighted sum minimise karein to?** Exchange argument phir bhi chalta hai, par swap ki condition `p_x · w_y > p_y · w_x` ban jaati hai. To `p / w` se sort karo, 64 bits me cross-multiplication se compare karke, division se nahi.
- **Agar 2 darzi hon to?** Tab shortest first, har task ko jo pehle free ho use dena, finish times ke saade sum ke liye ab bhi optimal hai; proof ko thoda zyaada dhyaan chahiye.
- **Agar hume average waiting time chahiye to?** Wo total ko `n` se bhaag dena hai, to wahi order use minimise karta hai.

**Revision card:** total = `n · q_1 + (n − 1) · q_2 + ... + q_n`, to time se sort karo, ties index se; chalte finish times 64 bits me jodo. Proof: padosi `x > y` ka swap total ko `y − x < 0` badalta hai. Jaal: text sort, `int` finish time, unstable sort.

**Shortest first tab tak guess hai jab tak 2 padosiyon ka swap ye na dikha de ki har doosra order strictly behtar banaaya ja sakta hai.**
