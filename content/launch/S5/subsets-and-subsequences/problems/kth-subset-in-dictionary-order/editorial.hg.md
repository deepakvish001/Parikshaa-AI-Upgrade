## Samasya

**`{1, ..., n}` ke saare non-empty subsets badhti lists ki tarah likhe aur dictionary order me sort kiye gaye hain. Har `n ≤ 60` aur `k ≤ 2^n - 1` ke liye `k`-vi list print karo, baaki likhe bina.**

```text
Input     Output
3         1 3
3 4       2
3 5       3
3 7
```

`n = 3` ke liye kram `[1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]` hai. Line 4 `[1, 3]` hai, line 5 `[2]` hai, line 7 `[3]` hai.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle samasya ko ek system se samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan pehla sawaal hai "alag lambai ki lists ke liye dictionary order theek kya hai?" Jawab, "list har us lambi list se pehle aati hai jo usse shuru hoti hai", tay karta hai ki `[1]` kahan khadi hai, aur aage ka har kadam isi par tika hai.

Chalo statement ko uske **key hisson** me todte hain:

- Lists `{1, ..., n}` ke **non-empty subsets** hain, har ek **badhte** kram me likha. Ye `2^n - 1` hain.
- Ye **dictionary order** me sorted hain: left se milao; pehla farak faisla karta hai; **prefix pehle aata hai**.
- Har sawaal par hum **ek list** print karte hain: line `k` wali, 1 se ginti.
- `n` **60** ho sakta hai, to `2^60 - 1 ≈ 1.15 · 10^18` tak lines hain. Book kabhi likhi nahi ja sakti.
- Har sawaal ka **apna `n`** hai.

Koi logic likhne se pehle, us function ki shakal likhte hain jise hum bharenge:

```cpp
void kthList(int lo, int n, long long k, vector<int>& out) {
    // append to out the k-th list among the lists made of lo..n
}
```

Abhi body nahi pata. Extra argument `lo` ek andaaza hai jo kaam aayega: jawab ka pehla number chunne ke baad, baaki jawab phir se "bade numbers se bani ek list" hai, chhoti range par wahi tarah ka sawaal.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab book me ek line hai, `[1]`.
- Kya `k` hamesha sahi hai? **Haan**: `1 ≤ k ≤ 2^n - 1`.
- Kitne sawaal? **1000 tak**, har ek ka apna `n` aur `k`.
- `k` kitna bada hai? **`2^60 - 1 = 1152921504606846975` tak.**

### Numbers ke baare me sawaal

- Kya `k` 32 bits me aata hai? **Nahi.** Ise 64 bits chahiye.
- Sabse bada block size kya nikalenge? **`2^(n-1) = 2^59`**, `n = 60` par 1 se shuru hone wali lists ke liye. 32-bit shift ise nahi bana sakta.
- Kya `2^60` khud aata hai? **Nahi.** Hume sabse badi power `2^59` chahiye, aur sabse bada `k` `2^60 - 1` hai; dono signed 64-bit integer me aa jaate hain.

### Output ke baare me sawaal

- Ek jawab kaisa dikhta hai? **1 se `n` tak badhte numbers**, spaces se alag.
- Kitna lamba ho sakta hai? **1 se `n` numbers.** Sabse lamba `[1, 2, ..., n]` line `n` par hai.
- Kya jawab hamesha hai? **Haan.** Range ka har `k` ek line hai.
- Kya do sawaalon ka `n` alag ho sakta hai? **Haan.** Har line apna sawaal hai, to function `n` ko argument me leta hai aur sawaalon ke beech code ke alawa kuch share nahi hota.

> **Note:** Lists par dictionary order asli dictionary ke shabdon ka kram hai, letters ki jagah numbers ke saath. "Pan" "pancake" se pehle aata hai, kyunki wo prefix hai. Isi tarah `[1]` `[1, 2]` se pehle aati hai, aur `[1, 2]` `[1, 2, 3]` se pehle.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo `n = 4` ki book likhte hain, har list par line number ke saath, aur nishaan lagate hain ki har pehla number kahan shuru hota hai.

```text
 1  [1]            <- block of 1 starts (8 lists)
 2  [1, 2]
 3  [1, 2, 3]
 4  [1, 2, 3, 4]
 5  [1, 2, 4]
 6  [1, 3]
 7  [1, 3, 4]
 8  [1, 4]
 9  [2]            <- block of 2 starts (4 lists)
10  [2, 3]
11  [2, 3, 4]
12  [2, 4]
13  [3]            <- block of 3 starts (2 lists)
14  [3, 4]
15  [4]            <- block of 4 (1 list)
```

Ab teen examples.

```text
n = 3, k = 4   ->  1 3
```

**Kyun ye example?** Jawab pehle block ke andar hai, par uski pehli list nahi. Hume tay karna hai "ye 1 se shuru hota hai", phir block ke andar dobara dekhna hai. Isme idea ke do levels chahiye.

```text
n = 3, k = 5   ->  2
```

**Kyun ye example?** Ye doosre block ki pehli list hai. Hume 1 ka poora block (4 lists) skip karna hai aur phir dekhna hai ki akeli `[2]` apne block ki pehli list hai. Prefix ke baare me galat idea yahan toot jaata hai.

```text
n = 15, k = 16384   ->  1 15
```

**Kyun ye example?** Ye 1 ke block ki **aakhri** list hai. Ye do blocks ki seema jaanchta hai: line 16384 abhi bhi 1 se shuru hoti hai, line 16385 `[2]` hai. Block size ki off-by-one galtiyan theek yahin dikhti hain.

Kuch observations:

- **Observation 1:** ek hi pehle number wali lists **saath** baithti hain, ek block me. 1 se shuru hone wali har list 2 se shuru hone wali har list se pehle aati hai, kyunki pehla number faisla karta hai.
- **Observation 2:** `j` ke block me `[j]` hai aur phir `j` ke baad `j+1..n` se bani har non-empty list. Aisi lambi lists `2^(n-j) - 1` hain (`n - j` numbers ke non-empty subsets), to block me **`2^(n-j)`** lists hain. `n = 4` ke liye: 8, 4, 2, 1. Jod `2^n - 1` hai, poori book.
- **Observation 3:** `j` ke block me pehli list akeli `[j]` hai (prefix pehle aata hai). Uske baad lists `j, x, ...` usi kram me hain jisme `j+1..n` se bani lists `x, ...`. Lines 10 se 12 dekho: `[2, 3], [2, 3, 4], [2, 4]` bas `[3], [3, 4], [4]` hain aage 2 ke saath.
- **Observation 4:** to block ke andar baaki book phir se ek book hai: numbers `j+1..n` ki book. Samasya chhoti range par dohraati hai, aur theek yahin leap of faith madad karta hai.

Chalo yaad karte hain ki drawing ne kya diya: (1) book blocks ki ek qataar hai, har pehle number ka ek; (2) `j` ke block me `2^(n-j)` lists hain; (3) block ke andar `[j]` pehle aati hai aur baaki `j+1..n` ki book hai aage `j` ke saath. In teen baaton se hume book khud kabhi dekhni nahi padti.

### Brute force

Bitmask se har non-empty subset ki list banao, lists sort karo, aur line `k` padho:

```python
lists = []
for mask in range(1, 1 << n):
    lists.append([i + 1 for i in range(n) if mask >> i & 1])
lists.sort()          # Python compares lists in dictionary order
answer = lists[k - 1]
```

Python ki list comparison theek dictionary order hai, prefix pehle, to `sort` saara kaam kar deta hai. `n = 15` ke liye 32767 lists hain, jaldi. `n = 60` ke liye `1.15 · 10^18` lists hain; har list ke liye ek byte rakhne me bhi lagbhag ek arab gigabytes lagenge. **Seekh: jab jo cheez dhoondh rahe ho wo itni badi sorted list ho ki ban na sake, to uske blocks gino, aur jo blocks nahi chahiye unhe skip karo.**

Yahan lesson se ek achha rishta hai. Jo recursion **har node par print karti hai**, sirf leaves par nahi, wo book theek isi kram me likhti hai:

```python
def write_book(lo, n, cur):
    for j in range(lo, n + 1):
        cur.append(j)
        print(cur)               # [j] alone comes first ...
        write_book(j + 1, n, cur)  # ... then every list that continues after j
        cur.pop()
```

Har call `write_book(j + 1, ...)` apni pehli list ke baad ek poora block likhti hai. To book is tree me **calls ke shuru hone ka kram** hai, aur ek block ek **subtree** hai. Line `k` dhoondhna ek aise tree me call number `k` dhoondhna hai jo chalne ke liye bahut bada hai, pichhle chapter ki call-numbering samasya jaisa sawaal, jahan hum subtree sizes se tree me neeche gaye the.

### Optimal

Chalo observations ko **leap of faith** wali recursion me badalte hain. **Vaada:** `kthList(lo, n, k, out)` `out` me `lo..n` se bani non-empty lists me `k`-vi list jodta hai, 1 se `2^(n - lo + 1) - 1` tak ke kisi bhi sahi `k` ke liye.

1. **Block dhoondho.** `j = lo` se shuru karo. `j` ke block me `2^(n-j)` lists hain. Jab tak `k` block se bada hai, use skip karo: `k -= 2^(n-j)`, phir `j += 1`.
2. **`j` lo.** Ab `k` `j` ke block ke andar hai, to jawab ka agla number `j` hai. Use jodo.
3. **Base case.** Agar `k == 1`, to jawab block ki pehli list hai, akeli `[j]`: ruko.
4. **Chhoti book par bharosa.** Warna `[j]` skip karo aur `j+1..n` ki lists me list `k - 1` maango: `kthList(j + 1, n, k - 1, out)` call karo.

```python
def kth_list(lo, n, k, out):
    j = lo
    block = 1 << (n - j)
    while k > block:
        k -= block
        j += 1
        block = 1 << (n - j)
    out.append(j)
    if k == 1:
        return
    kth_list(j + 1, n, k - 1, out)
```

#### Pick/not-pick nazar se block sizes

Observation 2 ko lesson ki pick/not-pick choices se bhi dekh sakte hain. Jis list ka **pehla** number `j` hai, wo aisa subset hai jisme `j` se neeche ka har number **skip** hai, `j` **pick** hai, aur `j` se upar ka har number **free** hai. `n - j` free numbers hain, to aise `2^(n-j)` subsets, unme se ek akeli `[j]` (saare free numbers skip). Range `lo..n` me `lo` se neeche ke numbers hain hi nahi, to wahi ginti chalti hai: `j` ke block me `2^(n-j)` lists hain chahe `lo` kuch bhi ho. Isiliye function ko block size ke liye kabhi `lo` nahi chahiye.

Kya step 4 ki call ek **sahi** sawaal hai? Block ke andar `2 ≤ k ≤ 2^(n-j)`, to `1 ≤ k - 1 ≤ 2^(n-j) - 1`, jo theek `j+1..n` se bani lists ki ginti hai. Haan. Aur kya step 1 ka loop hamesha kisi `j ≤ n` par rukta hai? `lo..n` ke blocks jud kar `2^(n-lo+1) - 1` hote hain, lists ki ginti, to sahi `k` hamesha unme se kisi me aata hai; zyada se zyada `n` ka block (size 1) aakhri list pakad leta hai.

#### Index 0 se haath se chalao

Chalo pehla sample chalate hain. `n = 3`.

**Line 4.** `kthList(1, 3, 4)`:

```text
kthList(lo=1, k=4)   j=1: block 2^2 = 4, k = 4 is not > 4, so take 1. k != 1: ask for list 3 of 2..3
kthList(lo=2, k=3)   j=2: block 2^1 = 2, k = 3 > 2: skip, k = 1
                     j=3: block 2^0 = 1, k = 1 is not > 1, so take 3. k == 1: stop
answer: 1 3
```

Book se milao: `2..3` me lists `[2], [2, 3], [3]` hain, aur list 3 `[3]` hai. Aage 1 ke saath: `[1, 3]`, line 4. Sahi.

**Line 5.** `kthList(1, 3, 5)`:

```text
kthList(lo=1, k=5)   j=1: block 4, k = 5 > 4: skip, k = 1
                     j=2: block 2, k = 1: take 2. k == 1: stop
answer: 2
```

**Line 7.** `kthList(1, 3, 7)`:

```text
kthList(lo=1, k=7)   j=1: block 4, skip, k = 3
                     j=2: block 2, skip, k = 1
                     j=3: block 1, take 3. k == 1: stop
answer: 3
```

Teeno book se milte hain. Dhyan do ki line 7 kabhi ek frame se gehri nahi gayi: skip karna loop karta hai, aur sirf "take" ek level neeche jaata hai. Frame tabhi gehra jaata hai jab jawab me ek aur number ho.

#### n = 4 par haath se chalao

`n = 4` ki book ki line 11 `[2, 3, 4]` honi chahiye:

```text
kthList(lo=1, k=11)  j=1: block 8, skip, k = 3
                     j=2: block 4, take 2. k = 3 != 1: ask for list 2 of 3..4
kthList(lo=3, k=2)   j=3: block 2, take 3. k = 2 != 1: ask for list 1 of 4..4
kthList(lo=4, k=1)   j=4: block 1, take 4. k == 1: stop
answer: 2 3 4
```

Aur line 8, 1 ke block ki aakhri list:

```text
kthList(lo=1, k=8)   j=1: block 8, k = 8 is not > 8: take 1. ask for list 7 of 2..4
kthList(lo=2, k=7)   j=2: block 4, skip, k = 3
                     j=3: block 2, skip, k = 1
                     j=4: block 1, take 4. stop
answer: 1 4
```

Kisi bhi block ki aakhri list "take, phir sab skip, phir `n` take" karti hai. Isiliye 1 se shuru hone wali aakhri list `[1, n]` hai, jaise doosre sample me: `n = 15` ke liye `[1, 15]`.

#### Doosre sample par haath se chalao

`n = 15`. Line 32767 bilkul aakhri line hai:

```text
kthList(lo=1, k=32767)   j=1: block 16384, skip, k = 16383
                         j=2: block 8192, skip, k = 8191
                         ...
                         j=14: block 2, skip, k = 1
                         j=15: block 1, take 15. stop
answer: 15
```

Har block skip hota hai, aur sizes `16384 + 8192 + ... + 2 = 32766` ek ko chhod kar saari lines kha jaate hain. Line 16384 1 leti hai (16384 1 ke block se bada nahi), phir `2..15` ki list 16383 maangti hai. Wo `2..15` ki aakhri list hai, to wo 15 tak ka har block skip karti hai aur 15 leti hai: jawab `[1, 15]` hai.

#### Ek bada sawaal

`n = 60` aur `k = 600000000000000000` ke liye pehle kadam ye hain:

```text
j=1:  block 576460752303423488, k is bigger: skip, k = 23539247696576512
j=2:  block 288230376151711744, take 2, go on with k = 23539247696576511 in 3..60
j=3:  block 144115188075855872, take 3, k = 23539247696576510 in 4..60
...
```

Jawab `2 3 4 5 7 9 10 14 16 17 18 19 20 23 25 26 28 29 30 33 34 35 37 38 42 56 57 59` hai: 28 numbers, 59 loop steps me mile. Book me itni lines hoti jitne second brahmand ke shuru hone se ab tak nahi beete.

#### Wahi descent ek loop ki tarah

Har frame apni recursive call lautne ke baad kuch nahi karta: wo sirf ek number jodta hai aur baaki kaam neeche de deta hai. Aisi recursion hamesha ek loop ki tarah likhi ja sakti hai jo apne arguments update kare:

```python
def kth_list_loop(n, k):
    out, j = [], 1
    while True:
        while k > (1 << (n - j)):
            k -= 1 << (n - j)
            j += 1
        out.append(j)
        if k == 1:
            return out
        j, k = j + 1, k - 1
```

Dono versions same kadam lete hain. Hum recursive wala reference rakhte hain kyunki wo leap of faith saaf kehta hai ("baaki ek chhoti book ki list `k - 1` hai"), aur zyada se zyada 61 frames ke saath wo har language me surakshit hai.

#### Ulta sawaal: ye list kis line par hai?

Ulti disha me jaana samajh ki achhi jaanch hai, aur hamara test generator yahi use karta hai. List `x1 < x2 < ... < xm` ke liye `line = 0` aur `start = 1` se shuru karo. List ke har `x` ke liye `start, ..., x - 1` ke blocks ke sizes jodo (wo skip hote hain), phir `x` par khatam hone wali list ke liye 1 jodo, aur `start = x + 1` karo.

`n = 4` ke saath `[2, 3, 4]` ke liye: 2 se pehle hum 1 ka block (8 lines) skip karte hain, aur 2 par khatam list 1 jodti hai: ab tak line 9, jo `[2]` hai. Phir 3 theek 2 ke baad aata hai, to koi block skip nahi, aur 1 aur se line 10 milti hai, `[2, 3]`. Phir 4, phir theek baad, line 11 deta hai. Jawab 11 hai, wahi line jisse hamara descent shuru hua tha. Descent aur rank ek hi ginti ki do dishayein hain.

#### Dekhne laayak galat raaste

**Galat raasta 1: 32 bits me `1 << (n - j)`.** C++ aur Java me `1 << x` ek `int` hai. `x = 31` par ye pehle hi negative hai, aur Java me `x ≥ 32` ke liye shift `x % 32` use karta hai, to `1 << 32` 1 hai. `n = 40` ke liye 1 ka block `2^39` ki jagah `1 << 7 = 128` lists gina jaata. `n ≤ 31` wala har test paas hota hai, to ye achhe se chhupta hai. **Seekh: 64-bit wala ek shift karo: C++ me `1LL << x`, Java me `1L << x`, JavaScript me `1n << BigInt(x)`.**

**Galat raasta 2: `[j]` apne block ke aakhir me.** Jo sochta hai "lambi lists pehle aati hain", ya "print, phir recurse" ka kram ulat deta hai, wo `[j]` ko block me aakhir me rakhta hai. Tab `n = 3` ke liye line 1 `[1]` ki jagah `[1, 2, 3]` hoti. **Seekh: dictionary order me prefix pehle aata hai. Sabse chhoti book par kram jaancho jo likh sako, `n = 2`: `[1], [1, 2], [2]`.**

**Galat raasta 3: ek block pehle rukne wala loop.** Block loop ko `for j in range(lo, n)` likhne se `n` ka block bhool jaata hai, jo akeli list "`n` jodo aur ruko" hai. Tab `n` par khatam hone wala har jawab apna aakhri number kho deta hai: `n = 3` ke liye line 7 `3` ki jagah kuch print nahi karti. **Seekh: jab range ko blocks me todo, to jaancho ki blocks jud kar poori range banate hain, yahan `2^(n-1) + ... + 2 + 1 = 2^n - 1`.**

**Galat raasta 4: `k ≤ block` ki jagah `k < block`.** Strict comparison se block ki aakhri list agle block me dhakel di jaati hai. `n = 3` ke liye line 4 (1 ke block ki aakhri list) 2 ke block me dhoondhi jaati. **Seekh: block ka aakhri element aur agle ka pehla jaancho, wo do jagah jahan `<` aur `≤` alag hote hain.**

**Galat raasta 5: `k - 1` ki jagah `k` bhejna.** `j` lene ke baad akeli list `[j]` ek position le chuki hai. `k - 1` ki jagah `k` ke saath recursion ek list aage pahunchti hai, aur block ki aakhri list par aisi position maangti hai jo hai hi nahi. **Seekh: jo call block ki pehli position skip karti hai, use likhne se pehle likho ki wo position kya rakhti hai.**

**Galat raasta 6: block banana.** Brute force aur descent ke beech ka ek raasta hai block sizes se pehla number dhoondhna, aur phir us block ki saari lists bana kar ek chunna. `n = 60` ke liye akele 1 ke block me `2^59` lists hain, to ye brute force jitna hi bekaar hai. **Seekh: ginti ko poora neeche tak jaana hai; skip ka ek level kaafi nahi.**

#### Ye sahi kyun hai: ek chhota proof

Hum vaade ko range `lo..n` ke size par induction se prove karte hain.

- **Sabse chhoti range:** `lo = n`. Ek list hai, `[n]`, aur `k = 1`. Loop nahi chalta (`n` ke block ka size 1 hai), hum `n` lete hain aur rukte hain. Sahi.
- **Badi range:** Observations 1 aur 2 se, dictionary order me `lo..n` ki lists hain: `lo` ka block (`2^(n-lo)` lists), phir `lo + 1` ka block, aur aise hi, `n` ke block tak. Loop theek un blocks ko skip karta hai jo position `k` se pehle khatam hote hain aur jawab ke pehle number `j` ke block me rukta hai, `k` ab us block ki shuruaat se gina hua. Observation 3 se, block ki position 1 `[j]` hai, aur position `k ≥ 2` `j` ke baad `j+1..n` ki list `k - 1` hai. Wo list maanyata se sahi milti hai, kyunki `j+1..n` chhoti range hai aur `k - 1` wahan sahi hai.

#### Kitni gehri aur kitni tez?

Har frame ek number jodta hai aur agla frame bade `lo` se shuru hota hai. To gehrai jawab ki lambai hai, zyada se zyada 60 frames. Ek sawaal ke saare frames me `j` sirf aage badhta hai, 1 se zyada se zyada `n` tak, to loops kul milakar zyada se zyada `n` steps karte hain: har sawaal `O(n)`. 1000 sawaalon ke liye ye zyada se zyada `6 · 10^4` steps hain, kuch bhi nahi.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya block size `2^(n-j)` **64-bit** shift se nikla? Haan.
- Kya skip test `k > block` (strict) hai, taaki block size ke barabar `k` block me rahe? Haan.
- Kya `j` `k == 1` check se **pehle** juda, taaki akeli `[j]` print ho? Haan.
- Kya recursion `j + 1` se `k - 1` ke saath shuru hoti hai? Haan.
- Kya pehli call `kthList(1, n, k, out)` hai, har sawaal ke liye naye, khaali `out` ke saath? Haan.
- Kya `k` 64-bit number ki tarah padha gaya (`long long`, `long`, Python `int`, JavaScript `BigInt`)? Haan.

Python, C++ aur Java references skip, take aur stop par nishaan lagate hain, taaki neeche ka dry run har ek dikha sake.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Har frame loop se blocks skip karta hai, ek number leta hai, aur ya to rukta hai ya chhoti book se poochhta hai.

[[visual:kth-list-dry-run]]

### Time complexity kya hai?

`j` har loop iteration me ek kadam aage jaata hai aur kabhi peeche nahi aata, aur har frame aakhri `j` ke baad shuru hota hai. To ek sawaal zyada se zyada `n` loop steps plus printing leta hai: Time complexity har sawaal `O(n)` hai, kul `O(t · n)`.

### Space complexity kya hai?

Jawab aur stack dono me zyada se zyada `n` entries hain: `O(n)`. Har frame apni recursive call ke baad kuch nahi karta, to recursion ek loop ki tarah bhi likhi ja sakti hai jo `lo` aur `k` update kare, jawab ke alawa `O(1)` extra space ke saath.

### Dilchasp observations

- Book "har node par print" wale recursion tree ka **preorder** hai, aur block ek subtree hai. Line `k` us tree me subtree sizes se neeche jaakar milti hai, pichhle chapter ki call-numbering samasya jaisa descent.
- Block sizes two ki powers hain kyunki block "ek fixed choice, phir baaki ka har subset" hai.
- Sabse lamba jawab, `[1, 2, ..., n]`, line `n` par hai; sabse chhote jawab `[j]` blocks ki shuruaat me hain, lines `2^n - 2^(n-j+1) + 1` par.
- Skip karne wala loop aur recursion saath kaam karte hain: loop blocks ke paar **bagal me** chalta hai, recursion ek ke andar **neeche** jaati hai.
- Python ki built-in list comparison dictionary order hai, jo brute force ko ek line ka aur ek perfect checker banati hai.
- Saari lines me se aadhi 1 se shuru hoti hain, chauthai 2 se, aur aise hi. To random `k` ke liye pehla number chhota hai, aur jawab lambe hain: average me lagbhag `n / 2` numbers.

### Aam galtiyan

- 32-bit shift ki tarah `1 << (n - j)`.
- `[j]` ko uski lambi lists ke baad rakhna.
- Aisa block loop jo `n - 1` par ruk jaaye.
- `k ≤ block` ki jagah `k < block` (ya skip ke liye `k > block` ki jagah `k >= block`).
- `k - 1` ki jagah `k` ke saath recursion, ye bhool kar ki `[j]` ne ek position li.
- Do sawaalon ke liye wahi `out` bina saaf kiye dobara use karna.
- JavaScript me `k` ko `Number` ki tarah padhna: `2^53` se aage ki values round ho jaati hain.

### Hamare tests kaunse edge cases jaanchte hain

`n = 1`; `n = 2`, 3 aur 4 ki poori books kram me; pehli aur aakhri line; 1 ke block ki aakhri list aur uske theek baad `[2]`; book ke andar gehre block edges; sabse lamba jawab; `n = 31` se `n = 33`, jahan 32-bit shifts toot-te hain; `k = 2^60 - 1`, `2^59` aur `2^59 + 1` ke saath `n = 60`; aur har lambai ke jawabon wale 1000 random sawaal.

### Interview follow-ups

- "Ek list di hai, uska line number dhoondho." Ulta chalo: list ke har number `x` ke liye usse pehle skip hue blocks ke sizes aur us par khatam hone wali list ke liye 1 jodo. Ye wahi rank function hai jo hamara test generator use karta hai.
- "Sirf theek `m` numbers ki lists." Tab `j` ke block me `C(n - j, m - 1)` lists hain, to two ki powers ki jagah binomial coefficients aate hain.
- "Di hui list ke baad agli list `O(1)` amortised me print karo." Agar aakhri number `n` se chhota hai, to `last + 1` jodo; warna `n` hatao, aur naye aakhri number ko 1 badhao.
- "Agar `n` 100 tak ho sake?" `2^99` 64 bits me nahi aata, par `k` phir bhi aata hai agar wo `10^18` tak seemit ho. Har block size ko `2 · 10^18` par rok do: bada block hamesha `k` ko rakhta hai, to comparisons sahi rehte hain.
- "Aisi lists jo numbers repeat kar sakein (multisets) ya padosiyon ko chhodein." Pehle naye niyam ke liye block sizes gino; descent wahi rehta hai.
- "Ek hi `n` ke kai sawaalon ka jawab aur tez do." Har sawaal pehle se `O(n)` hai, aur block sizes bas shifts hain, to pehle se nikaalne ko kuch nahi. Agar block sizes mehnge hote (jaise binomials), to unki ek table ek baar banakar har sawaal me use karte.

**Reflection naye idea ko purane se jodta hai: lesson ki "har node par print" wali recursion subsets ko dictionary order me likhti hai, aur pichhle chapter ne sikhaya ki tree ki call `k` subtree sizes se kaise dhoondhein. Yahan subtrees `2^(n-j)` lists ke blocks hain, aur leap of faith `j+1..n` ki chhoti book par bharosa karta hai.**
