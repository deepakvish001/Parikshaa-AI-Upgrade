## Samasya

**Raat minutes `0` se `T − 1` tak hai. Shift `i` minutes `a[i]` se `b[i] − 1` tak dhakti hai, aur shifts overlap kar sakti hain. Ek extra guard lagaatar `D` minutes dhakta hai, ek poore minute `x` par shuru karke jahan `0 ≤ x ≤ T − D`. Sabse zyada dhake minutes print karo. `T` `10^9` tak, `4 · 10^4` shifts tak.**

```text
Input      Output
4 20 5     18
0 4
5 6
8 12
14 20
```

Book hui shifts `4 + 1 + 4 + 6 = 15` minutes dhakti hain. Gaps hain minute 4, minutes 6 se 7, aur minutes 12 se 13. Minute 3 par shuru hone wali 5 minute ki window (minutes 3 se 7) ya minute 4 par (minutes 4 se 8) minute 4 aur minutes 6 aur 7 pakadti hai: 3 naye minutes. Koi window isse zyada nahi pakadti, to answer `15 + 3 = 18` hai.

## Samasya samjho

Seedhe code par mat koodo. Ye ladder problem hai, to pehle pata lagate hain ki ye kis tarah ki problem hai. Input line par **intervals** ka set hai, jo overlap kar sakte hain, aur sawaal un intervals ke **union** ka hai plus ek aur interval jo hum rakh sakte hain. Overlaps ka matlab pehla step ek **sweep hai jo intervals merge** kare. Rakhne ka matlab hume **best window** dhoondhni hai, aur `T` `10^9` tak hone se hum har minute try nahi kar sakte; hume shuruaaton ka ek chhota set dhoondhna hai jisme best pakka ho.

> **Note:** Interview me har "sabse zyada dhakne ke liye ek interval jodo" wale sawaal par pehle poochho: "kya intervals half-open hain ya closed?", "kya naye interval ko range ke andar rehna hai?" aur "kya naye interval ki shuruaat poora number hai?". Yahan: half-open (`b` dhaka nahi), haan (`0 ≤ x ≤ T − D`), aur haan. Har jawab code me ek `+1` ya ek boundary badalta hai.

Statement ko uske **key parts** me todte hain:

- Shift `a b` minutes `a, ..., b − 1` dhakti hai: **half-open** interval `[a, b)`, lambai `b − a`.
- Shifts **overlap** ya **touch** kar sakti hain; ek minute ek baar dhaka ginta hai chahe wahan kai guards hon.
- Extra shift `[x, x + D)` hai jahan `0 ≤ x ≤ T − D`: ye hamesha raat ke andar fit hoti hai.
- Hum extra shift jodne ke baad saari shifts ke **union** ka size print karte hain.

Koi bhi logic se pehle, un functions ka shape likhte hain jinhe hum bharenge:

```python
def merge_shifts(shifts):
    # return the covered minutes as sorted, disjoint blocks [s, e)
    ...

def best_cover(shifts, T, D):
    # the largest number of minutes in [0, T) covered after adding one window [x, x + D)
    ...
```

Andar kya jaayega, abhi nahi pata. Par input, output aur size pata hai.

### Input ke baare me sawaal

- Kitni shifts? **1 se `4 · 10^4`.**
- Raat kitni lambi? **`T` 1 se `10^9` minutes.** Minutes ka array rakhne ke liye bahut lambi.
- Extra shift kitni lambi? **`D` 1 se `T` tak.**
- Kya shifts overlap, nest ya touch kar sakti hain? **Haan, teeno.**
- Kya shifts sorted hain? **Nahi.**

### Method ke baare me sawaal

- Kya har shuruaat `x` try kar sakte hain? **Sahi hai, par slow**: `10^9` tak shuruaatein.
- Window jodne se kya faayda hota hai? **`D` minus window ke andar ke pehle se dhake minutes.** To hume wo window chahiye jisme **sabse kam pehle se dhake minutes** hon.
- Window ke andar dhake minutes jaldi kaise ginein? **Shifts ko disjoint blocks me merge karo, unki lambai ke prefix sums rakho, aur binary search use karo**: tab "`p` se pehle dhake minutes" `O(log n)` leta hai, aur window aisi do values ka fark hai.
- Kaunsi shuruaatein best ho sakti hain? **Sirf kuch**: `x = 0`, `x = T − D`, kisi block ka ant, aur kisi block ki shuruaat minus `D`. Hum dekhenge kyun.

### Output ke baare me sawaal

- Answer kitna bada ho sakta hai? **Zyada se zyada `T`**, `10^9` tak. Ye 32-bit int me aa jaata hai, par prefix sums aur `x + D` ko 64 bits me rakhna aasaan hai.
- Kya extra guard kuch na jode? **Haan**, agar har window sirf dhake minutes par gire; tab answer book hui coverage hai.

### Kaunsa tool aur kyun

Clue words the "overlap karne wale intervals", "kitna dhaka hai" aur "ek aur interval jodo". Overlap karne wale intervals ke liye **sort aur merge sweep** chahiye: start se sort karo, har interval ko pichhle block se jodo agar wo milte hain. "Ek interval jodo" wala hissa **merged blocks par sliding window** hai, aur ise fast banane wali trick ye hai ki window ka dhaka hissa kuch khaas shuruaaton ke beech **seedhi line** me badalta hai, to best shuruaat unme se ek hai. Tool hai **intervals: merge sweep plus prefix sums, candidate positions ke saath**. Heap ya stack ki zaroorat nahi, kyunki merge hone ke baad blocks kabhi nahi badalte.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek kisi galat idea ko todne ke liye chuna gaya hai.

```text
T = 10, D = 3, shift 0 6                 ->  9
```

**Kyun ye example?** Ye doosra sample hai. Gap minutes 6 se 9 hai, chaar minute lamba. 3 ki window uske andar fit hoti hai, jaise `x = 6` ya `x = 7` par: 3 naye minutes, `6 + 3 = 9`. Window ko raat ke andar rehna hai, to `x` zyada se zyada `T − D = 7` ho sakta hai.

```text
T = 12, D = 5, shifts 0 3, 5 6, 8 12     ->  12
```

**Kyun ye example?** Gaps minutes 3 se 4 aur minutes 6 se 7 hain, 2 ke do gaps jinke beech ek dhaka minute hai. Koi akela gap window jitna lamba nahi, par window `[3, 8)` **dono** gaps pakadti hai: 4 naye minutes, `8 + 4 = 12`, poori raat. Jo solution sirf sabse bada akela gap bharne ki koshish karta hai use `8 + 2 = 10` milta hai.

```text
T = 10, D = 4, shifts 0 4, 4 6           ->  10
```

**Kyun ye example?** Do shifts minute 4 par **touch** karti hain: milkar wo ek block `[0, 6)` hain, theek 6 minutes dhakti hain, na koi minute share hota hai na koi judta hai. Jo solution shift ko `b` bhi dhakne wala maanta hai (closed intervals) wo 7 book hue minutes ginta hai. Window `[6, 10)` baaki bharti hai: 10.

```text
T = 20, D = 4, shifts 0 10, 5 15         ->  19
```

**Kyun ye example?** Shifts minutes 5 se 9 par **overlap** karti hain. Union `[0, 15)` hai, 15 minutes, `10 + 10 = 20` nahi. Jo solution bina merge kiye lambaiyan jodta hai wo `T` se zyada print karta hai. Window `[15, 19)` 4 jodti hai: 19.

Jo dikha wo likh lete hain:

- Pehle merge karo. Merge ke baad dhake minutes disjoint blocks `[s_1, e_1), [s_2, e_2), ...` hain, sorted, beech me gaps ke saath. Book hui coverage `C = Σ (e_k − s_k)` hai.
- Window `[x, x + D)` jodne se `D − inside(x)` ka faayda hota hai, jahan `inside(x)` window ke andar dhake minutes hain. To answer `C + D − min over x of inside(x)` hai.
- Maan lo `F(p)` `[0, p)` me dhake minutes hain. Tab `inside(x) = F(x + D) − F(x)`.
- Jab `x` ek minute right jaata hai, window minute `x` khoti hai aur minute `x + D` paati hai. To `inside` `(1 if minute x + D is covered) − (1 if minute x is covered)` se badalta hai: `−1`, `0` ya `+1` se.

### Brute force

Pehla sahi idea har minute mark karta hai aur har shuruaat try karta hai:

```python
def best_cover(shifts, T, D):
    cov = [False] * T
    for a, b in shifts:
        for t in range(a, b):
            cov[t] = True
    best = 0
    for x in range(0, T - D + 1):
        best = max(best, sum(1 for t in range(T) if cov[t] or x <= t < x + D))
    return best
```

Ye saaf taur par sahi hai, par ise `T` minutes ka array aur `O(T^2)` time chahiye. `T = 10^9` par ye array store bhi nahi kar sakta. Ye sirf bahut chhote tests ke kaam ka hai.

Ek doosra, kaafi behtar par ab bhi slow idea: sirf kuch candidate shuruaatein try karo (jo hum neeche dhoondhenge), par har ek ke liye window ko shifts ki list me jodo aur **sab dobara merge karo**. Ye har candidate par `O(n)` aur lagbhag `2n` candidates hain: `O(n^2)`, `n = 4 · 10^4` par lagbhag `3 · 10^9` steps. Ye hamara **wrong turn** hai: humne sahi candidates dhoondhe par har baar poora union dobara nikaala. Seekh: jab bahut se sawaal blocks ke ek hi fixed set ke baare me hon, ek baar prefix sums nikaalo, aur har sawaal ka jawab binary search se do.

### Merge, step by step

Shifts kisi bhi order me aati hain, to pehla kaam unhe start se sort karna hai. Shifts `8 12`, `0 3`, `2 4`, `5 6`, `14 20`, `15 18` lo. Start se sorted: `0 3`, `2 4`, `5 6`, `8 12`, `14 20`, `15 18`.

```text
shift     current block     action
0 3       [0, 3)            start the first block
2 4       [0, 4)            2 <= 3: overlap, extend the end to 4
5 6       [5, 6)            5 > 4: a gap, start a new block
8 12      [8, 12)           8 > 6: a gap, start a new block
14 20     [14, 20)          14 > 12: a gap, start a new block
15 18     [14, 20)          15 <= 20: inside, the end stays 20
```

Aakhri row dikhati hai ki code bada end kyun leta hai: shift `15 18` `[14, 20)` ke andar hai, aur end ko 18 set karna block ko chhota kar deta.

### Binary search se F(p) dhoondhna

`F(p)` ko wo aakhri block chahiye jo `p` par ya usse pehle shuru hota hai. Block ki shuruaatein sorted hain, to binary search batata hai ki kitne blocks `p` par ya usse pehle shuru hote hain; use `j` kaho. Agar `j = 0`, to `p` se pehle kuch dhaka nahi. Warna pehle `j − 1` blocks poore `p` se pehle hain (wo block `j` ke shuru hone se pehle khatam hote hain), to wo `pre[j − 1]` dete hain, aur block `j` apna `p` se pehle ka hissa deta hai, `min(e_j, p) − s_j`. Pehle sample aur `p = 9` ke liye: 9 par ya pehle shuru hone wale blocks `[0, 4)`, `[5, 6)` aur `[8, 12)` hain, to `j = 3`; `F(9) = pre[2] + min(12, 9) − 8 = 5 + 1 = 6`.

### Best shuruaat kahan ho sakti hai

`inside(x)` har minute `−1`, `0` ya `+1` se badalta hai, to ye seedhe tukdon se bani ek tooti line hai. Seedha tukda apne do ends me se kisi ek par sabse chhota hota hai. To `[0, T − D]` par `inside` ki sabse chhoti value `x = 0` par, `x = T − D` par, ya aise point par hai jahan slope **badalta** hai. Slope `cover(x + D) − cover(x)` hai, aur ye sirf tab badal sakta hai jab `x` block boundary paar kare ya `x + D` kare:

- `x` block ka **ant** paar karta hai (`x = e_k`): `cover(x)` 1 se 0 hota hai, to slope **upar** jaata hai;
- `x + D` block ki **shuruaat** tak pahunchta hai (`x = s_k − D`): `cover(x + D)` 0 se 1 hota hai, to slope **upar** jaata hai;
- `x` block ki shuruaat tak pahunchta hai, ya `x + D` block ka ant paar karta hai: slope **neeche** jaata hai.

Minimum sirf wahan ho sakta hai jahan slope **upar** jaaye (girne se sapaat ya chadhne par), ya do ends par. To candidates `0`, `T − D`, har `e_k`, aur har `s_k − D` hain, sirf tab rakhe jaate hain jab wo `[0, T − D]` me hon. Ye zyada se zyada `2n + 2` shuruaatein hain, `10^9` tak ki jagah. Poori speed-up isi ek observation se aati hai ki tooti line ka sabse neecha point kahan ho sakta hai.

### Optimal

```text
blocks = merge(shifts)                  # sort by start, glue overlapping or touching shifts
pre[k] = total length of the first k blocks
F(p) = covered minutes in [0, p):       # binary search: the last block with start <= p
       j = number of blocks with s <= p
       F(p) = pre[j - 1] + min(e_j, p) - s_j     (0 if j == 0)
cand = {0, T - D} + {e_k <= T - D} + {s_k - D >= 0}
least = min over x in cand of F(x + D) - F(x)
answer = pre[last] + D - least
```

Merge karna: shifts ko start se sort karo. Unpar chalo; agar shift current block ke ant par ya usse pehle shuru hoti hai, to block ka ant bade ant tak badhao; warna naya block shuru karo. Touch karti shifts (`a == previous end`) bhi jud jaati hain, jo nuksaan nahi karta: wo alag minutes dhakti hain, aur jodna bas ek block banata hai.

Pehla sample haath se chalaate hain, index 0 se. `T = 20`, `D = 5`. Blocks `[0, 4)`, `[5, 6)`, `[8, 12)`, `[14, 20)` hain, aur `pre = 0, 4, 5, 9, 15`: book hui coverage 15. Candidates `0` aur `T − D = 15` hain, block ke ant `4, 6, 12` (ant 20 15 se aage hai), aur block shuruaat minus 5: `0, 3, 9` (shuruaat 0 `−5` deti hai, jo hata di jaati hai). Shuruaat `x` ki window minutes `x` se `x + 4` hai.

| x | minutes | F(x + 5) | F(x) | inside | new minutes |
|---|---|---|---|---|---|
| 0 | 0 to 4 | 4 | 0 | 4 | 1 |
| 3 | 3 to 7 | 5 | 3 | 2 | 3 |
| 4 | 4 to 8 | 6 | 4 | 2 | 3 |
| 6 | 6 to 10 | 8 | 5 | 3 | 2 |
| 9 | 9 to 13 | 9 | 6 | 3 | 2 |
| 12 | 12 to 16 | 12 | 9 | 3 | 2 |
| 15 | 15 to 19 | 15 | 10 | 5 | 0 |

Window ka sabse kam dhaka hissa 2 hai, `x = 3` aur `x = 4` par, to answer `15 + 5 − 2 = 18` hai. Ek row minute dar minute check karte hain, kyunki haath ki ginti me hi galtiyan chhupti hain. `x = 3` ke liye window me minutes 3, 4, 5, 6 aur 7 hain. Minute 3 block `[0, 4)` me hai, minute 5 `[5, 6)` me, aur minutes 4, 6 aur 7 khaali hain: 2 dhake, 3 naye. Code kabhi aise minutes nahi ginta; wo `F` use karta hai, aur `F(8) − F(3) = 5 − 3 = 2` do binary searches se wahi number deta hai.

Row `x = 3` dekho: ye candidate sirf isliye hai kyunki agla block 8 par shuru hota hai, aur `8 − 5 = 3`. Wo shuruaat wo pal hai jab window ka right end khaali minutes paana band karta hai. Yahan `x = 3` `x = 4`, ek block ke ant, se tie karta hai. Ye sanyog nahi: `s − D` shuruaat ke left me dhaka hissa tab tak sapaat rehta hai jab tak kisi block ke ant ya minute 0 tak na pahunche, to ye extra candidates hamesha kisi doosre se tie karte hain. Inki koi keemat nahi aur ye niyam ko kehna aasaan banate hain. Sach me bhoolne laayak candidate `x = T − D` hai: jab aakhri gap `D` se chhota ho, to best window wo hai jo raat ke ant par khatam ho, aur koi block ant ya `x = 0` use nahi dhoondhta.

### Window ka dhaka hissa, tasveer me

Pehle sample me 0 se 15 tak har shuruaat ke liye `inside(x)` ye hai. Stars candidates dikhate hain.

```text
x        0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15
inside   4  4  3  2  2  3  3  4  4  3  3  3  3  4  5  5
cand     *        *  *     *        *        *        *
```

Values har step par zyada se zyada 1 se badalti hain, jaisa wada tha. Sabse neechi value, 2, `x = 3` aur `x = 4` par hai, aur dono candidates hain. Do padosi candidates ke beech line chadh kar phir gir sakti hai (6 se 9 tak wo 4 tak chadhti hai aur 3 par wapas aati hai), par har jagah jahan wo girna band karke chadhna shuru karti hai wo candidate hai, to candidates se neechi koi value beech me chhup nahi sakti. Tasveer numbers ki ek line me poora proof hai, aur code se pehle khud ko yakeen dilane ke liye chhoti raat par ise banana achha tareeka hai.

### Teesra wrong turn: sabse bada gap bharo

Ek lalchaane wala shortcut hai sabse lamba gap dhoondhna aur window wahan rakhna. Pehle sample me gaps ki lambai 1, 2 aur 2 hai; window ko 2 ke gap me rakhna sirf 2 minute deta hai, jabki window `[3, 8)` do gaps ko paar karke 3 deti hai. Example `T = 12`, `D = 5`, shifts `0 3`, `5 6`, `8 12` bada fark dikhata hai: sabse bada gap 10 deta hai, sahi window 12. Seekh: window gap se lambi hai, to wo ek saath kai gaps samet sakti hai, aur sirf poora function `inside(x)` ye dekhta hai.

## Code likho

Code me plan:

1. `n`, `T`, `D` aur shifts padho.
2. Shifts ko start se sort karke blocks me merge karo. Prefix sums `pre` banao.
3. Candidate shuruaatein banao, `[0, T − D]` se bahar wali hata kar.
4. Har candidate ke liye do binary searches se `F(x + D) − F(x)` nikaalo; sabse chhota rakho.
5. `pre[last] + D − least` print karo.

Har language me kuch details zaroori hain:

- **Half-open shifts**: shift `a b` ki lambai `b − a` hai. Minute-dar-minute ki tasveer theek hai, par kabhi 1 mat jodo.
- **Block boundary par `F(p)`**: binary search start `≤ p` wale blocks ginta hai; aise aakhri block ka sirf `p` se pehle ka hissa ginta hai, `min(e, p) − s`, jo `p == s` hone par 0 hai.
- **64-bit values**: `x + D` aur prefix sums yahan 32 bits me aate hain (`T ≤ 10^9`), par references 64-bit types use karte hain taaki `s − D` aur `x + D` kisi language me overflow na hon.
- **Range se bahar ke candidates** hatane chahiye: `s − D` negative ho sakta hai, aur `e` `T − D` se aage ho sakta hai.
- Candidates me **duplicates** nuksaan nahi karte; Python set use karta hai, baaki kuch shuruaatein bas do baar check karte hain.

### Touch karti shifts jodna safe kyun hai

Do shifts `[0, 4)` aur `[4, 6)` minutes 0 se 3 aur 4 se 5 dhakti hain: koi minute share nahi, aur milkar wo theek `[0, 6)` hain. Unhe jodna same dhake minutes aur ek kam block deta hai. Na jodna bhi total ke liye sahi hai, par tab candidate `x = 4` (pehle block ka ant) aise gap ki shuruaat lagta jo hai hi nahi. `F` use bhi sahi aankta, to answer nahi badalta; jodna bas candidate list ko chhota aur tasveer ko saaf banata hai.

[[code-tabs]]

## Jaancho aur seekho

[[visual:guard-dry-run]]

Code par bharosa karne se pehle kuch chhote cases ke expected answers check karte hain. Ye **sanity checks** hain: jaldi wale cases jinka answer bina kisi method ke pata hai.

- `D = T`: extra guard poori raat dhakta hai. Answer `T` hai.
- Ek shift jo poori raat dhake: `T`, `D` jo bhi ho.
- Gaps me koi overlap nahi aur ek akela gap `D` se lamba: answer `C + D` hai.
- Saare gaps milakar `D` se chhote aur paas-paas: answer `T` ho sakta hai.

### Doosra hand run: doosra sample

`T = 10`, `D = 3`, ek shift `0 6`. Ek block `[0, 6)`, book hui coverage 6. Candidates: `0`, `T − D = 7`, block ka ant `6` (ye `≤ 7` hai); block shuruaat minus 3 `−3` hai, hata diya.

| x | minutes | F(x + 3) | F(x) | inside |
|---|---|---|---|---|
| 0 | 0 to 2 | 3 | 0 | 3 |
| 6 | 6 to 8 | 6 | 6 | 0 |
| 7 | 7 to 9 | 6 | 6 | 0 |

Sabse kam 0 hai: poori tarah gap me rakhi window. Answer `6 + 3 − 0 = 9` hai.

### Code ko khud test karna

1. Dono samples chalao.
2. Minute-array brute force likho aur use apne code se `T` 30 tak, paanch shifts, aur 1 se `T` tak har `D` wali kuch sau random raaton par compare karo.
3. Touch karti shifts, nested shifts aur bahut overlap karti shifts daalo, aur aisi raatein jahan bade gaps bilkul shuruaat ya bilkul ant me hon.
4. `4 · 10^4` shifts aur `T = 10^9` ka ek bada test banao: ye speed check karta hai aur ye bhi ki minutes ka koi array use nahi hua.

### Kitna fast kaafi hai?

| Method | Work for `n = 4 · 10^4`, `T = 10^9` | Time |
|---|---|---|
| minutes mark karo, har shuruaat try karo | `T` memory, `T^2` time | kabhi nahi |
| sahi candidates, har baar dobara merge | lagbhag `3 · 10^9` | seconds |
| ek baar merge, prefix sums, binary search | lagbhag `8 · 10^4 · 2 · 16` | kuch ms |

### Contest me clue padhna

Kahani guards, parking light, lifeguard ki nigraani ya phone ke battery saver ki ho sakti hai. Jo sanket same rehte hain: **overlap wale intervals**, **kul dhaki lambai** ka sawaal, aur rakhne ke liye **ek extra interval**. Jab ye dikhein: pehle merge karo, phir extra interval ki keemat ko uski shuruaat ke function ki tarah socho, dhoondho ki wo function kahan mud sakta hai, aur sirf wahin check karo. Yahi soch "sabse zyada points dhakne ke liye `D` lambai ki window rakho" aur "`D` ghante ke liye dukaan kholne ka best samay" ka bhi jawab deti hai.

### Time aur space

Time complexity **`O(n log n)`** hai: sort aur merge, phir lagbhag `2n + 2` candidates, har ek do binary searches ke saath. Blocks aur prefix sums ke liye extra space **`O(n)`** hai. Kuch bhi `T` par depend nahi karta.

Dobara-merge wala solution `O(n^2)` hai, aur minute array `O(T)` space aur time me usse bura hai.

### Observations

- **Naapne se pehle merge karo.** "Kitna dhaka hai" ka har sawaal disjoint sorted blocks par aasaan aur kachche overlap wale intervals par takleef wala hai.
- **Faayda barabar lambai minus overlap.** Extra interval `D − inside(x)` se madad karta hai, to hum uska overlap kam karte hain.
- **Tukdon me seedhe functions kuch points par mudte hain.** Sliding window ka dhaka hissa har step `−1`, `0` ya `+1` se badalta hai, aur uska minimum range ke end par ya jahan slope chadhe wahan hai.
- **Prefix sums plus binary search "`p` se pehle dhaka" `O(log n)` me batate hain.** Aise do kisi bhi window ka jawab dete hain.
- **Range ki boundaries check karo.** Candidates `0` aur `T − D` bhoolna aasaan hai, aur window ko kabhi raat se bahar nahi jaana chahiye.

### Aam galtiyan

- **Bina merge kiye lambaiyan jodna**: overlap wale minutes do baar gine jaate hain, aur answer `T` se zyada ho sakta hai.
- **Closed intervals**: shift `a b` `b − a` minutes dhakti hai, `b − a + 1` nahi.
- **Candidates chhootna**: `x = T − D` bhoolna raat ke bilkul ant wali window ko chhod deta hai, jaise `T = 10`, `D = 4` aur ek shift `0 8`.
- **Window ko raat se bahar jaane dena**: `x` `[0, T − D]` me hona chahiye.
- **`T` minutes ka array**: `T` `10^9` ho sakta hai.
- **Har candidate ke liye dobara merge karna**: sahi, par `O(n^2)`.

### Test kiye gaye edge cases

- `D = T`; sab dhakne wali ek shift; ek chhoti si shift.
- Touch karti shifts, nested shifts, aur bahut overlap karti shifts.
- Sirf raat ki shuruaat aur ant me gaps.
- Chhote gaps wali bahut si chhoti shifts, jahan best window kai gaps paar karti hai.
- `T = 10^9` ke saath `4 · 10^4` shifts.

### Interview follow-ups

- **"Ek ki jagah do extra guards."** Do windows ek sweep se rakhi ja sakti hain jo har position ke left ki best akeli window rakhe; prefix sums ke saath har candidate pair `O(n)` precomputation ke baad `O(1)` hai.
- **"Extra guard sirf ghante par shuru ho sakta hai."** Tab candidates allowed shuruaaton par round hote hain, aur har candidate uske aas-paas ki do allowed shuruaatein ban jaata hai.
- **"Har minute ka ek weight hai (kuch ghante zyada khatarnaak hain)."** Tab `F` blocks aur gaps par weighted prefix sum ban jaata hai, aur wahi candidates tab tak chalte hain jab tak weights boundaries ke beech constant hon.
- **"Guard ko baanta ja sakta hai: kul `D` minutes, zyada se zyada `g` tukdon me."** Tab har tukda kisi gap ke andar baithna chahiye, to best plan `g` sabse bade gaps use karta hai, aur faayda `min(D, sum of the g largest gap lengths)` hai; gaps ka ek sort iska jawab deta hai.
- **"Best shuruaat print karo, sabse chhoti pehle."** Candidates ko badhte order me check karo aur sabse kam `inside` wala pehla rakho; dhyan do ki shuruaaton ki poori range tie kar sakti hai.

**Reflection: sabse bade union ke liye ek aur interval rakhna ho to purane intervals ek baar merge karo, koi bhi window prefix sums aur binary search se naapo, aur sirf wahi shuruaatein try karo jahan window ka dhaka hissa mud sakta hai.**
