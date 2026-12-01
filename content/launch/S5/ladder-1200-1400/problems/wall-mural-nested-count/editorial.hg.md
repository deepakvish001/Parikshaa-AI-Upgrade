## Samasya

**Wall par metre `0` se `10^6` tak nishaan hain. Mural `i` metres `l[i]` se `r[i]` tak dhakta hai, aur kisi do murals ka pair same nahi hai. Mural `j` mural `i` ke andar hai jab `l[i] ≤ l[j]` aur `r[j] ≤ r[i]`. Har mural ke liye print karo ki kitne doosre murals uske andar hain. `5 · 10^4` murals tak.**

```text
Input        Output
6            5
1 10         2
2 6          0
2 4          1
5 10         0
3 6          0
7 9
```

Mural `1 10` baaki paanchon ko apne andar rakhta hai. Mural `2 6` me `2 4` (same left end) aur `3 6` (same right end) hain. Mural `5 10` me `7 9` hai. Baaki teen murals ke andar kuch bhi nahi hai.

## Samasya samjho

Seedhe code par mat koodo. Ye ladder problem hai, to pehla kaam hai pata lagana ki **ye kis tarah ki problem hai**. Kahani wall ki hai, par sawaal pairs ka hai: "har mural ke liye, ek khaas tarah ke kitne murals". Jo sawaal har element ke liye pairs ki ginti maange, aur elements `5 · 10^4` hon, wo ek mazboot clue hai.

> **Note:** Interview me har "kitne andar hain" wale sawaal par pehle teen cheezein poochho: "kya shared ends gine jaate hain?", "kya do items bilkul same ho sakte hain?" aur "ek total chahiye ya har item ka ek number?". Yahan: haan, nahi, aur har mural ka ek number, input ke order me.

Statement ko uske **key parts** me todte hain:

- Ek mural do numbers ka pair hai, ek **left end** `l` aur ek **right end** `r`, jahan `l < r`.
- Mural `j` mural `i` ke **andar** hai jab **dono** shartein sach hon: `l[i] ≤ l[j]` aur `r[j] ≤ r[i]`.
- Signs `≤` hain, `<` nahi. Left end, right end, ya chhote tukde ke dono ends share karna theek hai.
- **Kisi do murals ka pair same nahi hai.** To dono taraf "ek doosre ke andar" kabhi nahi hota.
- Hum **har mural ka ek number** print karte hain, input ke order me.
- Koi mural khud ko nahi ginta.

Koi bhi logic se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def count_inside(l, r):
    # l[i], r[i]: mural i covers metres l[i] .. r[i], with l[i] < r[i]
    # no two murals have the same pair (l[i], r[i])
    # return: a list ans, ans[i] = how many j != i have l[i] <= l[j] and r[j] <= r[i]
    ...
```

Andar kya jaayega, abhi nahi pata. Par input, output aur size pata hai.

### Input ke baare me sawaal

- Kitne murals? **1 se `5 · 10^4`.**
- Ends kitne bade? **0 se `10^6`.** Ye 32-bit int me aaram se aa jaate hain; reference code phir bhi inhe 64 bits me rakhta hai, jiski koi keemat nahi.
- Kya murals sorted hain? **Nahi.** Kisi bhi order me aate hain.
- Kya do murals ka left end same ho sakta hai? **Haan.** Sirf poora pair alag hona chahiye.
- Kya do murals ka right end same ho sakta hai? **Haan.**

### Method ke baare me sawaal

- Kya har pair check kar sakte hain? **Sahi hai, par slow.** `5 · 10^4` murals se lagbhag `1.25 · 10^9` pairs bante hain.
- Kya murals ka koi order hai jisse do me se ek shart apne aap poori ho jaaye? **Haan.** Agar left end se sort karein, to list me baad wala har mural left shart pehle se paas karta hai. Phir sirf right ends compare karne bachte hain.
- To sort ke baad kya bachta hai? **Ek array par seedha counting ka sawaal**: har position ke liye, baad ki kitni positions par value badi nahi hai. Ye inversions ginne ka kareebi rishtedaar hai.

### Output ke baare me sawaal

- Ek answer kitna bada ho sakta hai? **Zyada se zyada `n − 1`.** Int me aa jaata hai.
- Kya answer 0 ho sakta hai? **Haan.** Jis mural ke andar kuch nahi, jaise sabse chhota, wo `0` print karta hai.
- Kis order me print karein? **Input order me.** Agar sort karte hain, to yaad rakhna padega ki har mural kahan se aaya.

### Kaunsa tool aur kyun

Ek pair par do shartein, `l[i] ≤ l[j]` aur `r[j] ≤ r[i]`, ek **two-dimensional dominance count** ka shape hai. Standard chaal ye hai: ek dimension ko **sorting** se khatam karo, phir doosri dimension ko **divide and conquer** count se gino, wahi merge step jo inversions ginta hai. Clue tha "har element ke liye, un doosron ko gino jo do tarah se chhote hain", aur `n` `5 · 10^4` tak, jo `O(n^2)` pair check ko bahar kar deta hai. Heap ya stack yahan madad nahi karta: waqt ke saath kuch aata-jaata nahi, hum sirf pairs compare karte hain. To tool hai **sorting plus merge-sort counting**.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek kisi galat idea ko todne ke liye chuna gaya hai.

```text
murals 2 6, 2 4                      ->  1 0
```

**Kyun ye example?** Dono murals metre 2 se shuru hote hain. Mural `2 4` `2 6` ke andar hai, kyunki left end share karna allowed hai. Agar hum left end se sort karein aur tie par **chhota** mural pehle rakhein, to `2 6` doosre number par aata hai aur pair chhoot jaata hai: method sirf right ki taraf dekhta hai. `l` me tie par **lamba** mural pehle aana chahiye.

```text
murals 2 6, 3 6                      ->  1 0
```

**Kyun ye example?** Dono murals metre 6 par khatam hote hain. Mural `3 6` `2 6` ke andar hai. Agar hum sirf **strictly** chhote right ends gine, to pair chhoot jaata hai. Comparison `≤` hona chahiye.

```text
murals 0 5, 0 3, 3 5, 4 8            ->  2 0 0 0
```

**Kyun ye example?** Ye doosra sample hai, order badal kar. Mural `0 5` me `0 3` aur `3 5` hain, jo ek doosre ko sirf metre 3 par chhoote hain. Mural `4 8` `0 5` aur `3 5` ke saath overlap karta hai par kisi ko andar nahi rakhta, kyunki wo right me bahar nikalta hai. Overlap aur andar hona ek baat nahi hai.

```text
murals 0 20, 1 19, 2 18, ..., 9 11   ->  9 8 7 ... 0
```

**Kyun ye example?** Pyaaz ki parton jaise nested murals. Answers jitne bade ho sakte hain utne hain. Slow pair check yahan saare `n · (n − 1) / 2` comparisons karta hai, aur har ek safal hota hai.

Jo dikha wo likh lete hain:

- Agar murals left end se sorted hain, to list me **baad** wale mural ka left end chhota nahi hota. Sirf right end check karna bachta hai.
- List me **pehle** wale mural ka left end chhota hota hai, to wo current mural ke andar kabhi nahi ho sakta. Ek hi apvaad hai barabar left end, aur tie rule use sambhal leta hai.
- To sahi sort ke baad, sorted jagah `p` wale mural ka answer hai: **kitni jagahon `q > p` par `rs[q] ≤ rs[p]`**, jahan `rs` sorted order me right ends ki list hai.

Pakka kar lete hain ki tie rule sach me har case sambhalta hai. Same left end wale do murals lo. Kyunki pairs alag hain, unke right ends alag hain. Lamba pehle ho, to chhota uske right me chhote right end ke saath baithta hai: wo gina jaata hai, sahi. Lamba chhote ke left me baithta hai, to chhota use kabhi nahi dekhta: wo nahi gina jaata, sahi, kyunki lamba mural chhote ke andar nahi hota. Ab alag left ends wale do murals lo. Chhote left end wala pehle aata hai, aur baad wala uske andar tabhi hai jab uska right end bada na ho. Pehle wala baad wale ke andar kabhi nahi ho sakta, aur method ye poochhta hi nahi. Har pair sahi decide hota hai.

### Brute force

Pehla sahi idea definition ko follow karta hai: har mural ke liye har doosra mural dekho.

```python
def count_inside(l, r):
    n = len(l)
    ans = [0] * n
    for i in range(n):
        for j in range(n):
            if j != i and l[i] <= l[j] and r[j] <= r[i]:
                ans[i] += 1
    return ans
```

Ye saaf taur par sahi hai: definition hi loop ke roop me likhi hai. Par ye `n^2` checks karta hai. `n = 5 · 10^4` par ye `2.5 · 10^9` checks hain. Har pair ek baar dekhne wala smart version bhi, `1.25 · 10^9` checks, C++ me kai seconds leta hai. Ye hamara **wrong turn** hai: pair check pehla natural idea hai, aur bade tests par fail hota hai. Seekh: jab `n` `5 · 10^4` ho aur sawaal pairs ka ho, to ek saath bahut saare pairs ginne ka tareeka dhoondho.

### Optimal

`(l ascending, r descending)` se sort ke baad hamare paas right ends ka ek array `rs` hai. Har jagah `p` ke liye hume baad ki un jagahon ki ginti chahiye jinki value `≤ rs[p]` hai. Har element ke liye "baad me aur bada nahi" ginna wahi hai jo **merge sort** achhe se karta hai.

Merge sort array ko left half aur right half me todta hai, har half ko recursion se sort karta hai, aur unhe merge karta hai. Merge karte waqt left half ka har element right half se **pehle se sorted** halat me milta hai. Jab hum left element `x` ko merged output me daalte hain, to usse pehle nikle right elements theek wahi right-half elements hain jo `≤ x` hain. Right half ka har element original array me left half ke har element se baad me hai. To hum wo ginti `x` ke count me jod dete hain.

Har pair theek ek baar kyun gina jaata hai? Do jagahein `p < q` lo. Recursion me neeche chalo: kisi call me pehli baar `p` left half me aur `q` right half me girta hai. Wahi akela merge hai jo is pair ko dekhta hai, aur agar `rs[q] ≤ rs[p]` hai to use ginta hai. Usse upar wale calls dono ko ek hi half me dekhte hain; neeche wale calls sirf ek ko dekhte hain.

Merge rule ko right element **pehle** lena chahiye jab wo left element ke **barabar** ho. Tab right half ke barabar right ends left element se pehle nikalte hain, aur gine jaate hain. Ye doosre example wala `≤` hai.

Sort karte waqt elements idhar-udhar jaate hain, isliye hum values nahi, **positions** sort karte hain: `pos` sorted jagahon ki list hai, aur `cnt[p]` jagah `p` ka count rakhta hai, `p` jahan bhi jaaye. Aakhir me `order[p]` batata hai ki sorted jagah `p` par kaunsa input mural hai.

```text
merge(lo, hi):
    if hi - lo <= 1: return
    mid = (lo + hi) / 2
    merge(lo, mid); merge(mid, hi)        # both halves are now sorted by right end
    i = lo, j = mid
    while left half not empty:
        if right half not empty and rs[pos[j]] <= rs[pos[i]]:
            output pos[j]; j += 1          # a right end that is not bigger goes out first
        else:
            cnt[pos[i]] += j - mid         # all right elements already out are <= this one
            output pos[i]; i += 1
    output the rest of the right half
```

Recursion ka har level `O(n)` kaam karta hai, aur lagbhag `log2(n) ≈ 16` levels hain. Shuru wala sort bhi `O(n log n)` hai.

Pehla sample haath se chalaate hain, index 0 se. `(l, −r)` se sorted murals ye hain:

```text
place p   0      1     2     3     4      5
mural     1 10   2 6   2 4   3 6   5 10   7 9
rs        10     6     4     6     10     9
```

Ab merges, neeche se upar:

1. Jagah 1 aur 2: left `6`, right `4`. `4 ≤ 6`, to `4` pehle nikalta hai. Phir `6` `j − mid = 1` ke saath nikalta hai: `cnt[1] = 1` (mural `2 4`).
2. Jagah 0 aur [1, 2]: left `10`, right sorted `4 6`. Dono pehle nikalte hain, phir `10` 2 ke saath: `cnt[0] = 2`.
3. Jagah 4 aur 5: left `10`, right `9`. `9` nikalta hai, phir `10` 1 ke saath: `cnt[4] = 1` (mural `7 9`).
4. Jagah 3 aur [4, 5]: left `6`, right sorted `9 10`. `9 > 6`, to `6` 0 ke saath nikalta hai: `cnt[3] = 0`.
5. Sabse upar ka merge: left sorted `4 6 10` (jagah 2, 1, 0), right sorted `6 9 10` (jagah 3, 5, 4).
   - `4`: right head `6 > 4` hai, to `4` 0 ke saath nikalta hai.
   - `6` (jagah 1): right head `6 ≤ 6` pehle nikalta hai; phir `9 > 6`, to jagah 1 1 ke saath nikalti hai: `cnt[1] = 2`.
   - `10` (jagah 0): `9` aur `10` pehle nikalte hain; right half khaali; jagah 0 3 ke saath nikalti hai: `cnt[0] = 5`.

Jagah ke hisaab se counts `5 2 0 0 1 0` hain. Input order me wapas rakho (`1 10`, `2 6`, `2 4`, `5 10`, `3 6`, `7 9`): `5 2 0 1 0 0`. Yahi expected output hai.

### Doosra wrong turn: length se sort

Ek aur idea jo log try karte hain wo hai murals ko length se sort karna, chhote se lambe, kyunki mural sirf chhote murals ko andar rakh sakta hai. Ye sach hai, par ye kaam ka sirf **hissa** hatata hai. Length se sort ke baad bhi har mural ko har chhote mural ke dono ends check karne padte hain, to worst case me cost ab bhi `O(n^2)` hai. Length do shartom me se ek nahi hai; wo dono ka mishran hai. Seekh: **khud ek shart** se sort karo, taaki wo shart apne aap poori ho kar gayab ho jaaye.

### "Baad me aur bada nahi" ginna inversion count kyun hai

Pehle sample ka `rs` phir dekho: `10 6 4 6 10 9`. Jagahon `p < q` ka pair jisme `rs[q] ≤ rs[p]` ho, wo pair hai jahan baad wali value upar nahi jaati. Agar shart `rs[q] < rs[p]` hoti, to ye classic **inversion** hota: ek pair jo badhti list ke liye galat order me hai. Hamare pairs inversions plus barabar values ke pairs hain. Merge sort inversions isliye ginta hai kyunki merge ke waqt wo left half aur right half dono ko sorted dekhta hai, aur ek pointer walk har left element ko har right element se ek saath compare kar leta hai. Yahan hume sirf total nahi, **har** element ka count chahiye, isliye hum ek global counter ki jagah left element ke `cnt` me jodte hain.

### Pehle sample ke recursion calls

Calls ko us order me likhte hain jisme wo shuru hote hain, saath me har ek ki sort hone wali jagahon ki range `[lo, hi)`. Indent depth dikhata hai.

```text
merge(0, 6)
  merge(0, 3)
    merge(0, 1)          one place: returns at once
    merge(1, 3)
      merge(1, 2)        one place
      merge(2, 3)        one place
      merging [6] and [4]          -> cnt[1] += 1
    merging [10] and [4 6]         -> cnt[0] += 2
  merge(3, 6)
    merge(3, 4)          one place
    merge(4, 6)
      merge(4, 5)        one place
      merge(5, 6)        one place
      merging [10] and [9]         -> cnt[4] += 1
    merging [6] and [9 10]         -> cnt[3] += 0
  merging [4 6 10] and [6 9 10]    -> cnt[2] += 0, cnt[1] += 1, cnt[0] += 3
```

Sabse gehra call 4 levels neeche hai. Har call bharosa karta hai ki uske dono halves sorted wapas aayenge: ye har divide and conquer ka **leap of faith** hai. Saat baar ek left element merge se nikalta hai, aur har baar uska count pehle nikal chuke right elements ki ginti se badhta hai. Wahi saat pal neeche wale dry run ke frames hain.

## Code likho

Code me plan:

1. Murals padho. `order` banao: indices `l` ascending se sorted, aur barabar `l` par `r` descending se.
2. `rs[p] = r[order[p]]` banao, aur `pos = 0, 1, ..., n − 1`.
3. `pos` par merge sort chalao, `rs[pos[...]]` compare karte hue, aur jab jagah `p` left half se nikle to `cnt[p]` me jodo.
4. `ans[order[p]] = cnt[p]` likho aur `ans` ko input order me print karo.

Har language me kuch details zaroori hain:

- Sort me **tie order**: barabar `l` par `r` descending. C++ aur Java me ye comparator hai; Python me key `(l[i], -r[i])` ye kar deti hai.
- **Merge comparison** `rs[pos[j]] <= rs[pos[i]]` hai: barabar par right pehle.
- Recursion sirf lagbhag 16 levels gehri hai, to har language me default stack kaafi hai.
- C me `qsort` ka comparator global arrays `L` aur `R` padhta hai; wo `-1`, `0` ya `1` lautata hai aur kabhi subtract nahi karta, isliye overflow nahi ho sakta.

### Merge loop, line by line

Code ka dil ek `while` loop hai. Ise dheere padhte hain, kyunki har line ki ek wajah hai.

- `while i < mid`: hum tab rukte hain jab **left** half khatam ho jaaye. Uske baad bache right elements kisi count ke liye kabhi nahi chahiye, isliye loop ke baad wo bas copy ho jaate hain.
- `if j < hi and rs[pos[j]] <= rs[pos[i]]`: right head pehle nikalta hai jab wo **bada nahi** hai. Check `j < hi` pehle aata hai, to hum right half ke bahar kabhi nahi padhte.
- `cnt[p] += j - mid`: `j − mid` batata hai ki ab tak kitne right elements nikal chuke. Wo sab current left element se `≤` hain, kyunki har ek kisi aise left element se pehle nikla jo is element se `≤` hai, ya isi se pehle.
- Jo right elements abhi ruke hain wo sab current left element se `>` hain, kyunki loop ne left element tabhi chuna jab right head bada tha.
- `pos[lo:hi] = tmp[lo:hi]`: merged order wapas copy hota hai, taaki caller ko sorted range dikhe.

Ye do baatein milkar, "jo nikla sab `≤`" aur "jo ruka sab `>`", loop ka **invariant** hain. Ye pehle step se pehle aur har step ke baad sach rehti hain, isliye har left element ke liye joda gaya count bilkul sahi hai.

Memory par ek aur baat. Helper array `tmp` recursion se pehle **ek baar** banta hai, aur har call sirf apni range `[lo, hi)` me likhta hai. Har call me nayi list banana bhi chalega, par usse lagbhag `n log n` chhoti lists banti hain, jo Python aur Java me slow hai.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mural-dry-run]]

Code par bharosa karne se pehle kuch chhote cases ke expected answers check karte hain. Ye **sanity checks** hain: jaldi wale cases jinka answer bina kisi method ke pata hai.

- Ek mural: answer `0`.
- Do murals jo sirf chhoote hain, `0 3` aur `3 5`: koi doosre ke andar nahi, `0 0`.
- `0 5` saath me `0 3` aur `3 5`: `2 0 0`.
- 10 murals ka pyaaz: nesting order me `9 8 7 6 5 4 3 2 1 0`.
- Same left end aur alag right ends wale bahut murals: jis mural ka right end neeche se `k`-ve number par hai wo `k − 1` doosron ko rakhta hai. Galat tie order yahan saare zero print karta hai.

### Doosra hand run: doosra sample

Doosra sample `4 8`, `0 5`, `0 3`, `3 5` hai. `(l, −r)` se sorted:

```text
place p   0     1     2     3
mural     0 5   0 3   3 5   4 8
rs        5     3     5     8
```

- Jagah 0 aur 1: right `3 ≤ 5` pehle nikalta hai, phir jagah 0 1 ke saath nikalti hai.
- Jagah 2 aur 3: right `8 > 5`, to jagah 2 0 ke saath nikalti hai.
- Sabse upar ka merge: left sorted `3 5` (jagah 1, 0), right sorted `5 8` (jagah 2, 3). Jagah 1 (`3`): `5 > 3`, 0 ke saath bahar. Jagah 0 (`5`): right head `5 ≤ 5` pehle nikalta hai, phir `8 > 5`, to jagah 0 1 aur ke saath nikalti hai: total 2.

Jagah ke hisaab se counts: `2 0 0 0`. Input order me (`4 8`, `0 5`, `0 3`, `3 5`): `0 2 0 0`. Mural `0 5` me `0 3` (same left end, sort tie sambhalta hai) aur `3 5` (same right end, merge tie sambhalta hai) hain. Ek hi sample dono ties ek saath test karta hai.

### Kitna fast kaafi hai?

| Method | Steps for `n = 5 · 10^4` | Time in C++ |
|---|---|---|
| har ordered pair | `2.5 · 10^9` | lagbhag 6 s |
| har pair ek baar | `1.25 · 10^9` | lagbhag 3 s |
| sort + merge count | lagbhag `1.6 · 10^6` | kuch ms |

Beech wali row brute force ka wo version hai jise log "pehle se optimised" samajhte hain. Square ko aadha karne par bhi wo square hi rehta hai. Koi bhi code likhne se pehle achhi aadat: apne idea ka worst case guna karke nikaalo aur use lagbhag `10^8` simple steps per second se compare karo.

### Time aur space

Time complexity **`O(n log n)`** hai: ek sort, aur lagbhag 16 levels ke `O(n)` merging wala merge sort. `n = 5 · 10^4` par ye ek million merge steps se kam hai, Python me bhi ek second se bahut neeche. Extra space `order`, `rs`, `pos`, `tmp` aur `cnt` ke liye **`O(n)`** hai. Recursion stack `O(log n)` hai.

Brute force ka time `O(n^2)` hai: worst case me `2.5 · 10^9` checks.

### Observations

- **Sorting ek shart ko khatam karta hai.** Sahi sort ke baad do shartom wali ginti ek shart wali ginti ban jaati hai. Is poori family ki ye sabse kaam ki trick hai.
- **Ties sahi-galat tay karte hain.** Sort tie (`r` descending) aur merge tie (barabar par right pehle) dono statement ke `≤` signs se tay hote hain. Statement me ek sign badlo aur dono ties palat jaate hain.
- **Values nahi, positions sort karo.** Count ek mural ka hai, aur merge me mural chalta hai. Position saath le jaane se count uske peechhe chalta hai.
- **Ek pair, ek merge.** Har pair theek ek merge call decide karta hai, wo pehla jo use todta hai. Isi liye counts bina double counting ke judte hain.

### Aam galtiyan

- **Sirf `l` se sort karna**, ya tie par chhota mural pehle. Tab same left end wale pairs chhoot jaate hain. Bahut saare barabar left ends wala test ise pakadta hai.
- **Merge me strict `<`.** Same right end wale pairs chhoot jaate hain. Bahut saare barabar right ends wala test ise pakadta hai.
- **Right element nikalte waqt right half ginna**, left element nikalte waqt ki jagah. Ye "mujhse bade right elements" ginta hai, ulta sawaal.
- **Sorted order me print karna.** Answers ko `order` ke zariye input order me wapas jaana hai.
- **Pair check.** Sahi, par `n = 5 · 10^4` par lagbhag `1.25 · 10^9` steps. Hamare anti test me `5 · 10^4` murals hain.

### Test kiye gaye edge cases

- `n = 1`, aur do murals jo sirf chhoote hain.
- Saare murals same left end ke saath; saare same right end ke saath; dono ka mix.
- `5 · 10^4` murals ka pyaaz, jahan answers `n − 1` se `0` tak jaate hain.
- `10^6` metres par faile bahut chhote murals, jahan lagbhag har answer `0` hai.
- `10^6` tak ends wale random murals, aur 20 tak ends wale (bahut ties).

### Interview follow-ups

- **"Ab har mural ke liye gino ki kitne murals use andar rakhte hain."** Wahi sort ulte tie ke saath, aur "pehle aur chhota nahi" gino. Ya array ulta karke wahi merge dobara use karo.
- **"Agar do murals barabar ho sakein to?"** Tab har barabar copy doosri ke andar hai. Barabar pairs ko group karo, har ek me `copies − 1` jodo, aur method se sirf alag wale gino.
- **"Kya bina recursion ke kar sakte ho?"** Haan: compressed right ends par Fenwick tree, sorted list ko right se scan karte hue. Merge sort aur Fenwick tree ek hi dominance count ke do jawab hain.
- **"Sirf nested pairs ka total?"** Tab counts ko 64-bit variable me jodo: total lagbhag `1.25 · 10^9` tak ja sakta hai, 32-bit limit ke paas, aur `n` ke saath tezi se badhta hai.
- **"Murals ek-ek karke aate hain aur har ek ke baad jawab dena hai."** Tab order `l` se nahi, waqt se tay hai, aur offline sort muft nahi rehta. Compressed coordinates par balanced tree ya Fenwick tree har naye mural ka jawab `O(log n)` me deta hai; ye kehne ka achha mauka hai ki merge sort tab sabse achha kaam karta hai jab saara data pehle se pata ho.
- **"Agar wall ek circle ho to?"** Tab mural metre 0 ke paar lipat sakta hai, aur "andar" ki nayi definition chahiye. Achha jawab circle ko ek point par kaatta hai, lipatne wale murals ko alag sambhalta hai, aur samjhaata hai ki kaunse cases badalte hain.

**Reflection: jab pair wale sawaal me do shartein hon, ek se sort karo, phir doosri ko merge sort ke merge step se gino, aur dono steps par ties sahi rakho.**
