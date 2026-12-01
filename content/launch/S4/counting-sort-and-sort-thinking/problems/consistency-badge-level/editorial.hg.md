## Samasya

**`n` innings ke runs diye hain. Sabse bada level `h` dhoondho jisme kam se kam `h` innings me kam se kam `h` runs bane hon.**

```
Input:
7
12 3 0 6 1 5 4

Output:
4
```

Kin innings me kam se kam 4 runs hain? 12, 6, 5 aur 4. Ye 4 innings hain, to level 4 milta hai. Level 5 ke liye kam se kam 5 runs wali 5 innings chahiye, par sirf 12, 6 aur 5 layak hain, jo 3 hain. To jawab 4 hai.

## Samasya samjho

Turant code par mat koodo. Definition me letter `h` do jagah hai, aur theek wahin log uljhte hain. Chalo dheere padhte hain.

Level `h` **ek saath do cheezein** maangta hai:

1. Ek **ginti**: kam se kam `h` innings.
2. Ek **size**: un innings me se har ek me kam se kam `h` runs.

Wahi number `h` dono ko control karta hai. 500 runs ki 1 innings wala batter sirf level 1 kamaata hai: size bahut bada hai, par ginti 1 hai. 2 runs ki 50 innings wala batter sirf level 2 kamaata hai: ginti bahut badi hai, par size 2 hai. Level **baar baar accha khelne** ka inaam hai, isiliye coach ise form badge kehte hain.

Ab wo details jo output tay karti hain:

- **"Kam se kam" ka matlab `≥` hai, dono taraf.** Theek `h` ka score level `h` ke liye ginta hai. Scores `4 4 4 4` ke saath level 4 milta hai.
- **Level 0 hamesha milta hai.** "Kam se kam 0 runs wali kam se kam 0 innings" har kisi ke liye sach hai. To jawab kabhi undefined nahi.
- **Jawab zyada se zyada `n` hai.** Level `n + 1` ko `n + 1` innings chahiye, aur sirf `n` hain.
- **Score 0 ho sakta hai** aur `10^9` jitna bada bhi.

Hal ka dhaancha, hal jaanne se pehle:

```
read n and the n scores -> find the largest h with count(scores >= h) >= h -> print h
```

> **Note:** Jab definition ek variable ko do kaam deti hai (yahan "kitne" aur "kitna bada" dono), to us variable ki 2 ya 3 values ke liye ek chhota example haath se likho. Ye pakka karne ka sabse tez tareeka hai ki tumne sahi padha.

### Input ke baare me sawaal

- Kitni innings? **1 se 10^5 tak.**
- Kya score 0 ho sakta hai? **Haan.**
- Score kitna bada ho sakta hai? **10^9 tak.** `n` se bahut bada, jo count array ke liye maayne rakhta hai.
- Kya scores sorted hain? **Nahi.**
- Kya scores dohra sakte hain? **Haan.**

### Output ke baare me sawaal

- Jawab ki range kya hai? **0 se `n` tak.**
- Kya hamesha jawab hai? **Haan,** kam se kam level 0.
- Kya kuch overflow hota hai? **Nahi.** Jawab aur har ginti zyada se zyada `10^5` hai, aur score `int` me aata hai. Is problem ka jaal ek index hai, jod nahi.

Chhote sawaal, par har ek code ko shakal deta hai: jawab ki range batati hai ki count array kitna bada ho, aur score ki range batati hai ki raw score se index nahi kar sakte.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 7`, scores `12 3 0 6 1 5 4` → `4`.

**Kyun ye example?** Ye ek random mix hai: ek bada score, ek zero, jawab se neeche aur upar ki values. Level 4 chalta hai aur level 5 fail hota hai, aur dono checks haath se aasaan hain.

**Example 2:** `n = 4`, scores `0 0 0 0` → `0`.

**Kyun ye example?** Ye dikhata hai ki jawab 0 ho sakta hai. Jo loop sirf 1 se upar ke levels dekhta hai, aur kabhi default set nahi karta, uske paas yahan print karne ko kuch nahi.

**Example 3:** `n = 5`, scores `100 100 100 100 100` → `5`.

**Kyun ye example?** Har score `n` se bahut bada hai. Jawab khud `n` hai, sabse bada mumkin. Ye ek saath 2 bugs pakadta hai: jo loop `h = n` kabhi nahi aazmata, aur raw score 100 se index hone wala count array jab usme sirf `n + 1 = 6` boxes hain.

Chalo Example 1 ko har level ke liye haath se check karte hain, index 0 se:

- `h = 0`: hamesha milta hai.
- `h = 1`: scores ≥ 1 hain 12, 3, 6, 1, 5, 4. Ye 6 hain, aur 6 ≥ 1. Mila.
- `h = 2`: scores ≥ 2 hain 12, 3, 6, 5, 4. Ye 5 ≥ 2. Mila.
- `h = 3`: 12, 3, 6, 5, 4. Ye 5 ≥ 3. Mila.
- `h = 4`: 12, 6, 5, 4. Ye 4 ≥ 4. Mila.
- `h = 5`: 12, 6, 5. Ye 3 hain, aur 3 < 5. Nahi mila.
- `h = 6`: 12, 6. Ye 2 < 6. Nahi mila.
- `h = 7`: 12. Ye 1 < 7. Nahi mila.

Jawab 4 hai.

Observations:

- **Chalne wale levels ek prefix banate hain: 0, 1, ..., 4, phir kuch nahi.** Agar level `h` mila, to level `h - 1` bhi milta hai: wahi `h` innings me kam se kam `h > h - 1` runs hain, aur unme se `h ≥ h - 1` kaafi hain. To "mila" **monotone** hai. Ek baar level fail hua, to har uncha level bhi fail.
- **Jaise `h` badhta hai, scores ≥ `h` ki ginti ghatti hai,** jabki zaroorat `h` badhti hai. Jawab wahan hai jahan girti ginti badhti zaroorat se milti hai.
- **`n` se upar ka score bilkul `n` ke score jaisa bartaav karta hai.** Jo bhi level hum check karte hain wo zyada se zyada `n` hai, aur har ek ke liye "score ≥ `h`" 12 ke liye utna hi sach hai jitna 7 ke liye. Yahi O(n) count array ki chaabi hai.

### Brute force

0 se `n` tak har level aazmao, kam se kam `h` wale scores gino, aur sabse bada chalne wala level yaad rakho.

```
best = 0
for h = 0 to n:
    c = number of scores with s >= h
    if c >= h: best = h
print best
```

Ye definition ko shabd-shabd follow karta hai, to saaf sahi hai. Kitna dheema hai? `n + 1` levels me se har ek ke liye ye saare `n` scores scan karta hai: lagbhag `n^2` kadam. `n = 10^5` ke liye ye `10^10` kadam hain, 1 second se bahut aage. Chhote tests par ye hamara checker hai, `brute.py`.

### Better

Scores ko bade se chhote sort karo. Sorted list ko `a` kaho, to `a[0] ≥ a[1] ≥ ... ≥ a[n - 1]`.

Ab "kam se kam `h` scores ≥ `h` hain" ka ek simple test hai: **`h`-va sabse bada score, `a[h - 1]`, kam se kam `h` hai.** Agar hai, to `a[0], ..., a[h - 1]` sab kam se kam `h` hain, jo `h` scores hain. Agar nahi, to zyada se zyada `h - 1` scores ≥ `h` hain, kyunki `a[h - 1]` se aage sab `h` se chhote hain.

Example 1 descending sort karke `12 6 5 4 3 1 0` hai:

- `h = 1`: `a[0] = 12 ≥ 1`. Haan.
- `h = 2`: `a[1] = 6 ≥ 2`. Haan.
- `h = 3`: `a[2] = 5 ≥ 3`. Haan.
- `h = 4`: `a[3] = 4 ≥ 4`. Haan.
- `h = 5`: `a[4] = 3 < 5`. Nahi, aur monotonicity se hum ruk sakte hain.

Jawab 4. Isme sort ke liye O(n log n) aur scan ke liye O(n) lagta hai. Ye pehle hi aaraam se pass hota hai. Par ye chapter counting sort ka hai, aur ek O(n) tareeka hai jo ek kaam ki trick bhi sikhaata hai.

### Optimal

Counting sort ko chhoti value range chahiye. Scores `10^9` tak jaate hain, to score se index hone wala count array namumkin hai. Par observation yaad karo: **`n` se upar ka score `n` ke score jaisa hai**. To hum har score ko `n` par **cap** karte hain:

```
cnt[0..n] = 0
for each score s: cnt[min(s, n)] += 1
```

Ab `cnt` me sirf `n + 1` boxes hain, aur box `v` batata hai kitne scores theek `v` hain (`v < n` ke liye) ya kam se kam `n` hain (`v = n` ke liye).

Phir `h` ko `n` se 1 tak neeche chalao aur ek chalta total `atleast` rakho = kitne scores ≥ `h` hain. Jab hum `h + 1` se `h` par aate hain, jo scores "≥ `h`" bante hain wo theek box `h` wale hain. To:

```
atleast = 0
for h = n down to 1:
    atleast += cnt[h]
    if atleast >= h: answer = h, stop
answer = 0 if the loop never stopped
```

Kyunki hum upar se chalte hain, **pehla** chalne wala `h` hi **sabse bada** hai. Aur monotonicity se hum wahin ruk sakte hain.

Chalo Example 1 ko `n = 7` ke saath chalaate hain. Scores `12 3 0 6 1 5 4` boxes me jaate hain; 12 cap hokar 7 banta hai:

```
box:   0  1  2  3  4  5  6  7
cnt:   1  1  0  1  1  1  1  1
```

- `h = 7`: `atleast = 0 + 1 = 1`. Kya `1 ≥ 7`? Nahi.
- `h = 6`: `atleast = 1 + 1 = 2`. Kya `2 ≥ 6`? Nahi.
- `h = 5`: `atleast = 2 + 1 = 3`. Kya `3 ≥ 5`? Nahi.
- `h = 4`: `atleast = 3 + 1 = 4`. Kya `4 ≥ 4`? Haan. Jawab 4.

Example 3: `n = 5`, saare scores 100, sab cap hokar box 5 me: `cnt[5] = 5`. `h = 5` par `atleast = 5 ≥ 5`. Jawab 5, bilkul pehle kadam me mila.

Example 2: saare scores 0, to `cnt[0] = 4` aur boxes 1 se 4 khaali. Loop `h = 4, 3, 2, 1` har baar `atleast = 0` ke saath chalta hai aur kabhi nahi rukta. Box 0 kabhi nahi juda, jo sahi hai: 0 ka score 1 ya usse upar ke level ki kabhi madad nahi karta. Jawab 0 rehta hai.

Ye walk wahi chalta total hai jo tumne lesson ke stable counting sort me dekha, bas upar se liya gaya. Wahan prefix counts har value ko batate the ki sorted output me uska block kahan shuru hota hai. Yahan suffix count `cnt[h] + ... + cnt[n]` batata hai ki kitne scores `h` par ya usse upar hain, jo descending order me `h` ki position hai. To hum sorted list kabhi banate hi nahi: jo ek baat chahiye wo seedhe counts se padh lete hain.

Kya hum upar ki taraf chal sakte the, `h = 1` se? Haan, par tab `atleast` `n - cnt[0]` se shuru hota aur ghatta, aur hame level milne tak chalte rehna padta aur aakhri safalta yaad rakhni padti. Neeche chalna simple hai, kyunki pehli safalta hi jawab hai aur loop turant ruk sakta hai.

**Ye sahi kyun hai?** Jis pal hum `h` test karte hain, `atleast` `cnt[h] + cnt[h + 1] + ... + cnt[n]` ka jod hai, jo theek scores ≥ `h` ki ginti hai (cap ke saath, ≥ `n` wala score box `n` me baithta hai aur har `h ≤ n` ke liye gina jaata hai, jo sahi hai). To test `atleast ≥ h` hi "level `h` mila" ki definition hai. Upar se pehla `h` jo paas ho wahi sabse bada kamaaya level hai.

Ab lalchaane wale galat mod.

Pehla hai **cap bhoolna**. Tumne counting sort "sabse badi value jitna bada array banao" ke saath seekha, to tum `cnt = new int[n + 1]` likhte ho aur phir `cnt[s]++`. Example 1 par score 12 8 boxes wale array ke box 12 me jaata hai. **Par ye crash deta hai!** Java me ye `ArrayIndexOutOfBoundsException` hai, C++ me ye chupchaap aisi memory me likhta hai jo tumhari nahi. Fix ek `min(s, n)` hai, aur seekh badi hai: count array ko sirf **jawab ke liye maayne rakhne wali range** chahiye, input ki range nahi.

Doosra hai **kam se kam ki jagah strict**. `if (a[h - 1] > h)` likhna natural lagta hai ("h se zyada"). `4 4 4 4` par ye level 4 ko reject karta hai, kyunki `4 > 4` false hai, aur 3 print karta hai. Statement ke "kam se kam" ko har baar `≥` padho.

Teesra hai **`h = n` bhoolna**. Sorted version me kuch log `h` ko 1 se `n - 1` tak chalate hain, is dar se ki `h = n` ke saath `a[h - 1]` range ke bahar hai. Aisa nahi: `a[n - 1]` aakhri element hai. Use chhodne se Example 3 toot jaata hai, jo 5 ki jagah 4 print karta hai. Jawab ki range ke dono sire hamesha aazmao, 0 aur `n`.

> **Note:** "`n` par cap" ek aam trick hai. Jab bhi jawab kabhi kisi seema `B` se aage nahi ja sakta, `B` se upar ki har input value ko `B` maana ja sakta hai. Ye badi value range ko chhoti bana deta hai, aur chhoti range me hi counting sort chamakta hai.

**C++: cap ke saath gino, phir neeche chalo.**

```cpp
vector<int> cnt(n + 1, 0);
for (int i = 0; i < n; i++) {
    long long x;
    cin >> x;
    cnt[min<long long>(x, n)]++;
}
int atleast = 0, ans = 0;
for (int h = n; h >= 1; h--) {
    atleast += cnt[h];
    if (atleast >= h) { ans = h; break; }
}
cout << ans << "\n";
```

`min<long long>(x, n)` dono arguments ko ek hi type ka banata hai; `long long x` aur `int n` ke saath saada `min(x, n)` compile nahi hota.

**Java: wahi `int[]` ke saath.**

```java
int[] cnt = new int[n + 1];
for (int i = 0; i < n; i++) {
    int x = in.nextInt();
    cnt[Math.min(x, n)]++;
}
int atleast = 0, ans = 0;
for (int h = n; h >= 1; h--) {
    atleast += cnt[h];
    if (atleast >= h) { ans = h; break; }
}
System.out.println(ans);
```

`10^9` tak ka score `int` me aata hai, to yahan `in.nextInt()` safe hai.

## Code likho

Agar counting wala idea saaf hai, to code chhota hai. Pehle sanity checks:

- Kya count array me `n + 1` boxes hain, 0 se `n`?
- Kya har score index banne se pehle `min(s, n)` se cap hota hai?
- Kya loop `h = n` se shuru hokar 1 tak neeche jaata hai?
- Kya test `atleast >= h` hai, `>` nahi?
- Jab 1 se `n` tak koi level nahi chalta, kya jawab default 0 hai?

[[code-tabs]]

Saare 5 programs 1 pass me cap wala count array banate hain aur phir chalte count ke saath `n` se neeche chalte hain. Sort ki zaroorat nahi, to kaam O(n) hai. Java `In` reader se padhta hai; 10^5 numbers ke liye `Scanner` dheema hoga.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain chalta count level se kaise milta hai.

[[visual:badge-count-dry-run]]

Boxes `1 1 0 1 1 1 1 1` hain, 12 cap hokar box 7 me. Neeche chalte hue count 1, 2, 3, 4 badhta hai, jabki level 7, 6, 5, 4 girta hai. Dono 4 par milte hain.

**Time complexity:** O(n). 1 pass count array bharta hai, aur neeche ki walk zyada se zyada `n` boxes dekhti hai. `n = 10^5` ke liye ye lagbhag `2 · 10^5` kadam hain, brute force ke `10^10` aur sort ke lagbhag `1.7 · 10^6` comparisons ke muqable.

**Space complexity:** count array ke liye O(n), aur hame scores store karne ki bhi zaroorat nahi.

Dilchasp observations:

- **Jawab monotone hai.** Jawab se neeche ka har level milta hai, upar ka koi nahi. Isiliye upar se chalna aur pehli safalta par rukna sahi hai.
- **Jawab `n` se bandha hai, to values ko `n` par cap kar sakte hain.** Badi value range `n + 1` boxes me simat gayi.
- **Descending sorted me test ek comparison hai:** `a[h - 1] ≥ h`.
- **Chalta count count array ka suffix sum hai:** `cnt[h] + ... + cnt[n]`.

Humne kaise test kiya:

- Brute force, jo definition se har level check karta hai, ne har chhota test check kiya.
- `n` se bahut upar ke scores wale tests, aur jin tests me har score kam se kam `n` hai, wo cap bhoolna aur `h = n` chhodne wala loop pakadte hain.
- Jin tests me bahut scores theek jawab ke barabar hain, wo `≥` ki jagah `>` pakadte hain.
- Saare zeros wale tests check karte hain ki jawab 0 print hota hai.
- `n = 10^5` wale tests speed check karte hain, aur `10^9` ke paas ke scores bade values padhna check karte hain.

Aam galtiyan:

- Count array ko raw score se index karna.
- Jahan statement "kam se kam" kehta hai wahan `>` use karna.
- `h` ko sirf `n - 1` tak chalana.
- Walk `h = 0` se shuru karke upar jaana, par phir aakhri ki jagah **pehli** safalta (0) print karna.
- Bhool jaana ki jawab 0 ho sakta hai.

Is chapter ke related problems: `exam-marks-counting-sort` (chhoti range par seedha counting sort), `dense-rank-scoreboard` (sorted order se ranks), aur `sort-by-menu-order` (aisi key se sort jo value nahi hai).

Interview follow-ups:

- **Agar scores pehle se sorted hon?** Tab level `h` par binary search se O(log n) me mil sakta hai, kyunki "level `h` mila" monotone hai.
- **Agar nayi innings aati rahein?** Score judne par level kabhi nahi girta, aur zyada se zyada 1 badhta hai. Maujooda level se upar ke scores ki ginti rakho aur jab wo level se aage jaaye to level badhao.
- **Agar season ke har prefix ka level chahiye?** Wahi idea online use karo, ya cap kiye scores par Fenwick tree.
- **Seedha sort kyun nahi?** Sorting theek hai aur samjhaana aasaan hai. Count array dikhata hai ki jawab ki seema sorting ke O(n log n) ko hara sakti hai.

**Revision card:** `cnt[min(s, n)]++`; `h = n` se 1 tak: `atleast += cnt[h]`, `atleast ≥ h` hone par ruko; warna 0. Ya descending sort karke sabse bada `h` dhoondho jisme `a[h - 1] ≥ h`. O(n).

**Jab jawab kabhi kisi seema se aage nahi ja sakta, to values ko us seema par cap karo: badi range chhota count array ban jaati hai, aur baaki counting sort kar deta hai.**
