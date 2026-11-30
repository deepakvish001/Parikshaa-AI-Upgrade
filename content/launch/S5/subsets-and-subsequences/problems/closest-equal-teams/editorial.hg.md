## Samasya

**`n ≤ 20` students (ek even number) ko theek `n / 2` ki do teams me baanto. Dono teams ke rating sums ka sabse chhota farak print karo, aur kitne splits us tak pahunchte hain. Ek split aur teams badla hua wahi split ek baar gine jaate hain.**

```text
Input           Output
6               3 2
12 6 5 1 7 2
```

Total 33 hai. Team A `{12, 5, 1}` = 18 samne `{6, 7, 2}` = 15, aur team A `{12, 1, 2}` = 15 samne `{6, 5, 7}` = 18: farak 3 wale do splits, aur isse behtar koi nahi.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle samasya ko ek system se samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal jawab ko poori tarah badal dete hain: "kya teams ka size same hona chahiye?" aur "kya teams badalne par split dobara gina jaata hai?" Dono me se kisi par bhi galat andaaza har test par alag number deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- `n` students hain, aur `n` **even** hai.
- Har team ko **theek `n / 2`** students milte hain. "Lagbhag aadhe" nahi: theek aadhe.
- Team ki strength uski ratings ka **sum** hai.
- Hume **sabse chhota** `|sumA - sumB|` chahiye, aur us tak pahunchne wale **splits ki ginti**.
- Teams ke **koi naam nahi**. `{12, 5, 1} | {6, 7, 2}` aur `{6, 7, 2} | {12, 5, 1}` **ek** split hain.
- Barabar ratings wale students **phir bhi alag students** hain.

Koi logic likhne se pehle, us function ki shakal likhte hain jise hum bharenge:

```cpp
pair<long long, long long> splitTeams(const vector<long long>& r) {
    // return {smallest difference, number of splits that reach it}
}
```

Abhi body nahi pata. Par itna pata hai ki ye do numbers lautata hai, aur hume kai splits dekhne padenge, kyunki ratings kuch bhi ho sakti hain.

### Input ke baare me sawaal

- Kya `n` 2 ho sakta hai? **Haan.** Tab theek ek split hai.
- Kya `n` hamesha even hai? **Haan.**
- Kya ratings repeat ho sakti hain? **Haan.** Barabar ratings aksar kai best splits banati hain.
- Kya ratings sorted hain? **Nahi.** Jawab ke liye kram ka koi matlab nahi.
- `n` kitna bada hai? **Zyada se zyada 20.**

### Numbers ke baare me sawaal

- Ek team ki strength kitni badi hai? **Zyada se zyada `10 · 10^6 = 10^7`.** Ye 32 bits me aaraam se aati hai; aadat ke liye hum phir bhi 64-bit sums lete hain.
- Kitne splits hain? `n = 20` ke liye **`C(20, 10) / 2 = 92378`**.
- Kya farak 0 ho sakta hai? **Haan**, par sirf tab jab total even ho.

### Output ke baare me sawaal

- Do numbers? **Haan**: pehle farak, phir ginti.
- Kya ginti hamesha kam se kam 1 hai? **Haan.** Koi na koi split hamesha best hai.
- Agar saari ratings barabar hon? **Har split** ka farak 0 hai, to ginti saare splits ki ginti hai.

> **Note:** "Tareeke gino" wale sawaalon me jaal is baat me chhupa hota hai ki "ek tareeka" kya hai. Do arrangements likho aur poochho: ye same hain ya alag? Yahan teams badalna same hai; barabar rating wale do students ko teams ke beech badalna alag hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Har student ko team A ya team B me jaana hai. Ye lesson ki **pick/not-pick** recursion hai, "A me jao" ya "B me jao" ki tarah padhi hui. Pehla plan: har assignment aazmao, barabar size wale rakho, aur farak nikaalo.

Chalo pehle teen examples dekhte hain.

```text
n = 2, r = [5, 9]   ->  4 1
```

**Kyun ye example?** Sabse chhota case. Sirf ek split hai, `{5} | {9}`. Agar koi hal yahan `4 2` print kare, to wo badla hua split dobara ginta hai.

```text
n = 4, r = [7, 7, 7, 7]   ->  0 3
```

**Kyun ye example?** Saari ratings barabar hain. Pehla student baaki 3 me se kisi ke bhi saath jod sakta hai, to 3 splits hain, har ek ka farak 0. "Team A 4 me se koi bhi 2 students ho sakti hai" ginne se `C(4, 2) = 6` milta hai, jo har split ko do baar ginta hai.

```text
n = 6, r = [12, 6, 5, 1, 7, 2]   ->  3 2
```

**Kyun ye example?** Total 33 hai, odd, to 0 namumkin hai. Do alag splits best farak 3 tak pahunchte hain. Ye haath se chalane laayak chhota hai (10 splits) aur best value par ek tie hai. Ye hamara main example hai.

Ek aur chhota case yaad rakhne laayak hai: `r = [5, 5, 1, 1]`. Pehla student (5) doosre 5 ke saath jod sakta hai, jisse `{5, 5} | {1, 1}` banta hai, farak 8; ya kisi bhi 1 ke saath, jisse `{5, 1} | {5, 1}` banta hai, farak 0. Farak 0 wale do splits sirf ratings likhne par ek jaise dikhte hain, par ek pehle student ko `r[2]` ke saath jodta hai aur doosra `r[3]` ke saath. To jawab `0 2` hai. Jo hal duplicate ratings hatata hai, ya teams ko **values** ke sets ki tarah rakhta hai, wo `0 1` print karta hai aur galat hai.

Kuch observations:

- **Observation 1:** split akeli team A se tay ho jaata hai: team B "baaki sab" hai. To hume team A ke liye sirf `n / 2` students chunne hain.
- **Observation 2:** agar team A ko azaadi se chunein, to har split **do baar** aata hai: ek baar pehli team A ki tarah, ek baar doosri team A ki tarah. Har split ek baar dekhne ke liye, **pehle student ko team A me fix karo**. Tab team B wo team hai jisme pehla student nahi, aur koi doosri copy nahi.
- **Observation 3:** `sumB = total - sumA`, to `|sumA - sumB| = |total - 2 · sumA|`. Ek team ka sum jaanna kaafi hai.
- **Observation 4:** jaise hi ek team me `n / 2` students ho jaayein, bache students ki choices **forced** hain: sab doosri team me jaate hain. Search wahin ruk sakta hai.

### Brute force

Sabse aasan sahi tareeka: theek `n / 2` bits set wala har bitmask ek team A hai. Sirf wo masks rakho jinme pehla student (bit 0) hai, `sumA` nikaalo, aur `|total - 2 · sumA|` ko ab tak ke best se milao.

```python
best, ways = None, 0
for mask in range(1 << n):
    if mask & 1 == 0 or bin(mask).count("1") != n // 2:
        continue
    sum_a = sum(r[i] for i in range(n) if mask >> i & 1)
    diff = abs(total - 2 * sum_a)
    if best is None or diff < best:
        best, ways = diff, 1
    elif diff == best:
        ways += 1
```

Ye `2^n` masks dekhta hai aur unme se `C(n - 1, n/2 - 1)` rakhta hai. `n = 20` ke liye ye lagbhag `10^6` masks hain, aur yahan kaafi tez hai. To kuch aur kyun karein? Kyunki brute force apna zyadatar kaam phenk deta hai: `2^20 = 1048576` masks me se sirf 92378 asli splits hain. Neeche wali recursion asli splits ko visit karti hai aur lagbhag kuch aur nahi, aur jo **pruning** ka idea wo sikhati hai wahi bade searches ko mumkin banata hai.

"Best rakho aur use gino" wala pattern bhi dekho. Jab chhota farak aaye, ginti **1 se dobara shuru** hoti hai. Jab wahi farak phir aaye, ginti **1 badhti** hai. Dono branches matter karti hain: restart bhoolne se purane, kharab farak ke splits gine jaate rehte hain.

### Optimal

Chalo students ko ek-ek karke rakhte hain. Ek frame jaanta hai:

- `i`: agla student jise rakhna hai;
- `size_a`, `sum_a`: team A me kitne students hain, aur unka total;
- `size_b`, `sum_b`: team B ke liye wahi.

Ek frame se, student `i` team A me jaata hai (ek call) ya team B me (doosri call). Poori recursion yahi hai, plus Observation 4 se rukne ke do niyam:

- agar `size_a == n / 2`, team A full hai. `i` se aage ka har student team B me jaata hai. Unka total `suffix[i] = r[i] + r[i+1] + ... + r[n-1]` hai, to team B `sum_b + suffix[i]` par khatam hoti hai. Farak record karo aur return karo.
- agar `size_b == n / 2`, team B full hai. Team A `sum_a + suffix[i]` par khatam hoti hai. Record karo aur return karo.

```python
def go(i, size_a, sum_a, size_b, sum_b):
    if size_a == half:
        record(abs(sum_a - (sum_b + suffix[i])))
        return
    if size_b == half:
        record(abs(sum_a + suffix[i] - sum_b))
        return
    go(i + 1, size_a + 1, sum_a + r[i], size_b, sum_b)  # student i joins A
    go(i + 1, size_a, sum_a, size_b + 1, sum_b + r[i])  # student i joins B
```

Pehli call `go(1, 1, r[0], 0, 0)` hai: pehla student, `r[0]`, pehle se team A me hai, aur hum `r[1]` se tay karna shuru karte hain. Ye code me Observation 2 hai.

Suffix sums prefix-sum stage ki ek chhoti table hain, right se bani:

```python
suffix = [0] * (n + 1)
for i in range(n - 1, -1, -1):
    suffix[i] = suffix[i + 1] + r[i]
```

Kya hum kabhi `i == n` tak pahunchte hain? Nahi. Team A aur team B ko milakar `n` students milte hain, har ek ko zyada se zyada `n / 2`. Aakhri student rakhne se pehle ek team pehle hi full ho chuki hogi, aur frame wahin ruk jaata hai. To pruning ke dono checks hi base cases bhi hain.

#### Tree, bana hua

Ye raha pehle sample ka tree. Har line ek aur student rakhne ke baad dono teams dikhati hai. Jaise hi kisi team me 3 students hon, leaf aa jaati hai.

```text
A={12} B={}
├── 6 joins A: A={12,6} B={}
│   ├── 5 joins A: A={12,6,5}  A is full, B gets 1,7,2: 23 vs 10, diff 13
│   └── 5 joins B: A={12,6} B={5}
│       ├── 1 joins A: A={12,6,1}  A is full: 19 vs 14, diff 5
│       └── 1 joins B: A={12,6} B={5,1}
│           ├── 7 joins A: A={12,6,7}  A is full: 25 vs 8, diff 17
│           └── 7 joins B: B={5,1,7}  B is full, A gets 2: 20 vs 13, diff 7
└── 6 joins B: A={12} B={6}
    ├── 5 joins A: A={12,5} B={6}
    │   ├── 1 joins A: A={12,5,1}  A is full: 18 vs 15, diff 3
    │   └── 1 joins B: A={12,5} B={6,1}
    │       ├── 7 joins A: A={12,5,7}  A is full: 24 vs 9, diff 15
    │       └── 7 joins B: B={6,1,7}  B is full, A gets 2: 19 vs 14, diff 5
    └── 5 joins B: A={12} B={6,5}
        ├── 1 joins A: A={12,1} B={6,5}
        │   ├── 7 joins A: A={12,1,7}  A is full: 20 vs 13, diff 7
        │   └── 7 joins B: B={6,5,7}  B is full, A gets 2: 15 vs 18, diff 3
        └── 1 joins B: B={6,5,1}  B is full, A gets 7,2: 21 vs 12, diff 9
```

Leaves, upar se neeche, ke farak 13, 5, 17, 7, 3, 15, 5, 7, 3, 9 hain. Ye 10 leaves hain: theek `C(5, 2) = 10`, pehle student ke baad ke 5 students me se team A ke baaki do students chunne ke tareeke.

#### Index 0 se haath se chalao

Chalo pehle kuch frames ko stack badhte hue dekhte hain, `half = 3` aur `suffix = [33, 21, 15, 10, 9, 2, 0]` ke saath. Yahan `r[i]` index `i` wala student hai:

```text
go(1, A: 1 the first student2, B: 0 students 0)       r[1] = 6 joins A
  go(2, A: 2 students 18, B: 0)               r[2] = 5 joins A
    go(3, A: 3 students 23, B: 0)             A is full: B = 0 + suffix[3] = 10, diff |23 - 10| = 13
                                              best = 13, ways = 1
  go(2, ...) continues: r[2] = 5 joins B
    go(3, A: 2 students 18, B: 1 student 5)   r[3] = 1 joins A
      go(4, A: 3 students 19, B: 5)           A is full: B = 5 + suffix[4] = 14, diff 5
                                              best = 5, ways = 1
      go(4, A: 2 students 18, B: 2 students 6) r[3] went to B; r[4] = 7 joins A
        go(5, A: 3 students 25, B: 6)         A is full: B = 6 + 2 = 8, diff 17      no change
        go(5, A: 2 students 18, B: 3 students 13)  B is full: A = 18 + 2 = 20, diff 7  no change
```

Chalta best pehle 13, phir 5 hota hai. Baad me leaf `A = {12, 5, 1}` 3 deti hai: chhota, to `best = 3`, `ways = 1`. Aur aage, `A = {12, 1, 2}` phir 3 deti hai: barabar, to `ways = 2`. Koi leaf 3 se kam nahi deti. Jawab `3 2` hai.

Ye raha ki `record` 10 leaves me se har ek par kya karta hai, us kram me jisme tree unhe pahunchta hai:

```text
leaf  team A        diff   what record does          best  ways
1     {12, 6, 5}     13    first split: start          13     1
2     {12, 6, 1}      5    smaller: restart            5      1
3     {12, 6, 7}     17    bigger: nothing             5      1
4     {12, 6, 2}      7    bigger: nothing             5      1
5     {12, 5, 1}      3    smaller: restart            3      1
6     {12, 5, 7}     15    bigger: nothing             3      1
7     {12, 5, 2}      5    bigger: nothing             3      1
8     {12, 1, 7}      7    bigger: nothing             3      1
9     {12, 1, 2}      3    equal: add one              3      2
10    {12, 7, 2}      9    bigger: nothing             3      2
```

Teen tarah ke update, aur har ek aata hai. Jis test me best value pehle mile aur phir kabhi nahi, wo "start" wala case jaanchta hai; bahut ties wala test, jaise saari ratings barabar, "add one" wala case hazaaron baar jaanchta hai.

Frame `go(5, A: 2 students 18, B: 3 students 13)` dekho. Team A full **nahi** hai, team B hai. Aakhri student, `r[5] = 2`, team A me jaane ko majboor hai. `size_b` wala check ise sambhalta hai; us check ke bina recursion "`r[5]` joins B" bhi aazmati, aur team B bahut badi ho jaati.

#### Doosre sample par haath se chalao

`r = [7, 7, 7, 7]`, `half = 2`, `suffix = [28, 21, 14, 7, 0]`. Pehla student 7 ke saath team A me hai.

```text
go(1, A: 1 student 7, B: 0)          r[1] joins A
  go(2, A: 2 students 14, B: 0)      A is full: B = 0 + suffix[2] = 14, diff 0   best = 0, ways = 1
go(1, ...) continues: r[1] joins B
  go(2, A: 1 student 7, B: 1 student 7)    r[2] joins A
    go(3, A: 2 students 14, B: 7)    A is full: B = 7 + suffix[3] = 14, diff 0   ways = 2
  go(2, ...) continues: r[2] joins B
    go(3, A: 1 student 7, B: 2 students 14)  B is full: A = 7 + suffix[3] = 14, diff 0   ways = 3
```

Teen leaves, teen splits: pehla student `r[1]` ke saath, `r[2]` ke saath, ya `r[3]` ke saath. Ratings sab barabar hain, par students nahi, to teeno splits alag hain. Aur koi chauthi, paanchvi ya chhathi leaf nahi, kyunki pehla student kabhi team A nahi chhodta.

#### Pruning kitna bachata hai?

Bina size niyam ke, pick/not-pick tree me `2^(n-1)` leaves hain (pehla student fixed hai): `n = 20` ke liye 524288, unme se zyadatar asamaan teams ke saath. Pruning ke dono checks ke saath, leaves theek asli splits hain, `C(n-1, n/2-1)`:

```text
n      plain tree leaves 2^(n-1)    pruned leaves C(n-1, n/2-1)
6      32                           10
10     512                          126
16     32768                        6435
20     524288                       92378
```

`n = 20` ke liye pruned tree me lagbhag 5.7 guna kam leaves hain, aur har leaf `O(1)` kaam karti hai, kyunki suffix sum bache students par loop ki jagah le leta hai. Fayda `n` ke saath badhta hai: saare assignments me asli splits ka hissa lagbhag `1 / sqrt(n)` ki tarah ghatta hai.

> **Note:** Ye **pruning** ki pehli kism hai: branch ko isliye kaatna kyunki uska baaki hissa **forced** ya **namumkin** hai, isliye nahi ki wo kharab dikhti hai. Ye hamesha surakshit hai, kyunki koi sahi jawab nahi khota. Doosri kism, branch ko isliye kaatna kyunki wo ab tak ke best ko **hara nahi sakti**, har baar proof maangti hai; is samasya me ye mushkil hai, kyunki hume ties bhi ginni hain.

#### Sums saath rakho, lists nahi

Lesson ki backtracking chune hue items ek list `cur` me rakhti hai, call se pehle push aur baad me pop ke saath. Yahan bhi kar sakte the: team A ko list me rakho, "joins A" se pehle `r[i]` push karo aur baad me pop. Par dekho jawab ko kya chahiye: sirf do sizes aur do sums. Unhe arguments me bhejne ka matlab hai ki **kuch bhi undo nahi karna**: har frame ki apni copies hain, aur parent par wapas aane se parent ki values apne aap wapas aa jaati hain. Isiliye is recursion me koi `pop` nahi.

```python
# with a list: every change must be undone
team_a.append(r[i])
go(i + 1, ...)
team_a.pop()

# with arguments: the parent's values are untouched
go(i + 1, size_a + 1, sum_a + r[i], size_b, sum_b)
```

List wala version sirf tab chahiye jab jawab khud team ho, jaise follow-up "ek best split print karo" me. Tab naya best aate hi list ki copy bana lo.

#### Kya aur prune kar sakte hain?

Full-team niyam un branches ko kaatta hai jinka baaki hissa forced hai. Ek mazboot idea **bound** hai: agar branch ka sabse achha mumkin ant bhi abhi ke best farak tak nahi pahunch sakta, to use chhod do. Jaise, agar team A me pehle se `total / 2 + best / 2` se zyada hai, to har ant `best` se bada farak deta hai, to branch chhodi ja sakti hai.

Ye tab chalta hai jab hume sirf minimum chahiye. Par hum ties bhi ginte hain, to niyam ko branch sirf tab chhodni chahiye jab har ant **sakhti se** kharab ho; barabar wala chhodne se ginti se ek split kho jaata. Isme students ke kram ka bhi dhyan chahiye: ratings ko bade se chhote sort karne se bound jaldi kaam karta hai. `n ≤ 20` ke liye seedha full-team niyam pehle hi tez hai, to references sirf wahi rakhte hain. **Seekh: pruning niyam tabhi jodo jab prove kar sako ki wo kabhi jawab nahi hatata, aur tabhi jab zaroorat ho.**

#### Pehle student ko fix karna sahi kyun hai

Har split ki do teams hain, aur unme se theek ek me pehla student hai. Us team ko "A" kaho. Isse har split ko theek ek naam milta hai, to har split ek baar gina jaata hai. Doosri disha me, pehle student wali aur `n / 2` students wali team A ki har choice ek asli split hai. To hamare tree ki leaves aur splits ek-se-ek milte hain.

#### Dekhne laayak galat raaste

**Galat raasta 1: size count nahi.** Seedha pick/not-pick tree, jisme leaf sirf `i == n` par hai, 1 aur 5 students, ya 2 aur 4 ki teams bhi aazmata hai. Pehle sample par ye `{12, 5} | {6, 1, 7, 2}` dhoondhta hai, 17 samne 16, farak 1, jo allowed nahi: teams me 2 aur 4 students hain. Ye `3 2` ki jagah `1 1` print karta hai. **Seekh: statement ka har niyam ya to base case me ek check banna chahiye ya arguments me saath chalti value.**

**Galat raasta 2: har split do baar ginna.** `go(0, 0, 0, 0, 0)` se shuru karne par pehla student kisi bhi team me ja sakta hai. Tab har split do baar milta hai, aur ginti double ho jaati hai: doosra sample `0 3` ki jagah `0 6` print karta hai. Farak phir bhi sahi hai, to ye galti pehle number ki jaldi jaanch me bach jaati hai. **Seekh: jab dono taraf adla-badli ho sakti hai, to symmetry todne ke liye ek element ko ek taraf fix karo.**

**Galat raasta 3: pruned leaf bache students bhool jaati hai.** Jab team A full ho, `sum_a` ko `sum_b` se waise hi milane ka mann karta hai. Par `i` se aage ke students abhi team B me nahi hain; unhe jodna hai. Pehle sample par sabse pehli leaf 23 ko 0 se milati hai aur 13 ki jagah 23 record karti hai. **Seekh: jab jaldi ruko, to likho ki ruka hua hissa kya karta, aur use khud jodo. Yahan suffix sum use ek number me keh deta hai.**

**Galat raasta 4: ginti restart nahi karna.** Agar ginti sirf `diff <= best` par badhayi jaaye, to pehle ke, kharab farak wale splits usme reh jaate hain. Haath wale run me farak 3 wali leaf ke baad `ways` 3 hota, 13 aur 5 wali leaves bhi gin kar. **Seekh: "best aur uski ginti" ka joda do alag tarah update hota hai, aur dono likhne hain.**

#### Ye sahi kyun hai: ek chhota proof

Leap of faith se maano ki `go(i, ...)` abhi ke adhoore split ke **har** sahi ant ka farak theek ek baar record karta hai. Jis frame me ek team full hai, wahan theek ek sahi ant hai (bache sab doosri team me), aur hum use record karte hain. Kisi aur frame me dono teams me jagah hai, to student `i` kisi bhi taraf ja sakta hai; do calls un ant ko cover karti hain jahan student `i` A me hai aur jahan student `i` B me, jo saare ant hain aur overlap nahi karte. Pehle student ko team A me rakh kar shuru karne se root har split theek ek baar cover karta hai. `record` minimum aur wo kitni baar dikha ye rakhta hai, to output sahi hai.

#### Kitni gehri aur kitni tez?

Har call ek student rakhti hai, to gehrai root ke neeche zyada se zyada `n = 20` frames hai. `n = 20` ke liye leaves ki ginti `C(n-1, n/2-1) = 92378` hai; andar ke nodes kuch guna zyada. Ye sab kisi bhi language me ek second se kaafi kam hai, Python me bhi.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya pehli call pehle student ko team A me rakhti hai: `go(1, 1, r[0], 0, 0)`? Haan.
- Kya dono "team full" checks `go` ke upar, kisi recursive call se pehle hain? Haan.
- Jab team full ho, kya `suffix[i]` **doosri** team me juda? Haan.
- Kya `suffix` ka size `n + 1` hai, `suffix[n] = 0` ke saath, taaki har `i` ke liye `suffix[i]` surakshit ho? Haan.
- Kya `record` chhote farak par ginti 1 se restart karta hai aur barabar par 1 jodta hai? Haan.
- `n = 2` ke liye kya ye chalta hai? Haan: `r[0]` ke A me jaane ke baad team A turant full hai, aur `r[1]` B me jaata hai.

Python, C++ aur Java references record karne se pehle `diff` ko ek variable me rakhte hain, taaki dry run har split ka farak dikha sake.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Jis frame me koi team full hoti hai wo ek split hai. Dono teams ke sizes aur sums, aur har split ka farak dekho.

[[visual:teams-dry-run]]

### Time complexity kya hai?

Tree me `C(n-1, n/2-1)` leaves hain, suffix sums ki wajah se har ek `O(1)` me, aur andar ke nodes kuch guna zyada. To Time complexity `O(C(n, n/2))` hai: `n = 20` ke liye 92378 leaves. Bitmasks wala brute force `O(2^n · n)` hai.

### Space complexity kya hai?

Recursion zyada se zyada `n + 1` frames gehri hai: `O(n)`. Suffix sums `O(n)` leti hain. Aur kuch store nahi hota: hum sirf best farak aur uski ginti rakhte hain, splits nahi.

### Dilchasp observations

- Pruning ke dono checks base cases bhi hain. Achha rukne ka niyam aksar seedhe base case `i == n` ko pahunch ke bahar kar deta hai.
- Ek student ko ek taraf fix karna kaam aadha karta hai aur saath hi ginti theek karta hai. Symmetry todna speed trick bhi hai aur sahi-pan ki trick bhi.
- Suffix sum ne "baaki jodo" ko loop se ek lookup bana diya. Pichhle stages ki chhoti tables recursion ke andar bhi kaam aati rehti hain.
- `2^n` assignments me se sirf `C(n, n/2)` me teams barabar hain, lagbhag `2^n · sqrt(2 / (π n))`. `n = 20` ke liye ye lagbhag chhah me ek hai, aur har split ek baar ginne se ye phir aadha hota hai.
- Humne kabhi team store nahi ki. Arguments me sizes aur sums kaafi the, kyunki jawab sirf unpar depend karta hai.
- Ginti badi ho sakti hai chahe best farak saaf ho: saari ratings barabar hon to `n = 20` ke 92378 me se har split best split hai, aur har ek tak pahunch kar use ginna hai.

### Aam galtiyan

- Asamaan size ki teams allow karna.
- Pehle student ko kisi bhi team me jaane dena, jo ginti double karta hai.
- Team full hone par bache students jodna bhoolna.
- Ginti ko sirf `+1` se badhana, behtar farak aane par kabhi restart na karna.
- Best update karte waqt `<=` se milana aur har baar ginti restart karna, jo pehle ki ties kho deta hai.
- Barabar rating wale students ko ek ginna, jo splits kam ginta hai.
- `suffix` ko `n + 1` ki jagah `n` entries ka banana, jisse `i = n` par `suffix[i]` C++ ya Java me end ke aage padhta hai (yahan `i = n` kabhi nahi aata, par aadat khatarnak hai).

### Hamare tests kaunse edge cases jaanchte hain

`n = 2` (ek split); saari ratings barabar (`n = 20` ke liye 92378 ties, aur `n = 18` ke liye 24310); odd total; two ki powers, jahan har team sum alag hai; ek bahut strong student; barabar jode ("twins"), jo farak 0 ko kai tareekon se mumkin banate hain; sirf 3 values se ratings; `10^6` ke paas ratings; aur `n = 4` se `n = 20` tak random cases.

### Interview follow-ups

- "Ginti nahi, ek best split print karo." Abhi ki team A ko push aur pop (backtracking) wali list me rakho, aur naya best aate hi uski copy bana lo.
- "`k` aur `n - k` size ki teams." `half` ko do limits me badlo, team A ke liye `k` aur team B ke liye `n - k`. Jab `k ≠ n - k`, teams adla-badli laayak nahi rehti, to pehle student ko fix mat karo.
- "Agar `n` 40 tak ho?" `C(40, 20)` lagbhag `1.4 · 10^11` hai, bahut zyada. Meet in the middle lagao: har half aur har size `c` ke liye `c` students chunne ke sums likho; phir left size `c` ko right size `n/2 - c` se milao, sort karo, aur binary search se sabse kareebi sums dhoondho. Truck loads baantne wali samasya ka yahi idea hai.
- "`n / 3` ki teen teams." Teen sizes aur teen sums ke saath wahi recursion; pehle student ko team A me fix karo, aur A me na hone wale pehle student ko team B me, taaki 6 kram hat jaayein.
- "Ratings negative ho sakti hain." Search me kuch nahi badalta: usne kabhi sign use nahi kiya.
- "Har student ka ek role bhi hai, aur har team ko theek ek captain chahiye." Har team ke liye ek aur argument rakho, ab tak ke captains ki ginti, aur prune karo jab kisi team ko doosra captain milne wala ho ya ab ek bhi na mil sake. Har naya niyam ek argument aur ek check banta hai.

**Reflection naye idea ko purane se jodta hai: lesson ka pick/not-pick tree "A me jao ya B me jao" ban jaata hai, size ki limit pruning niyam ban jaati hai, aur prefix-sum stage ka suffix sum pruned branch ko ek kadam me poora kar deta hai. Pehle student ko fix karna wahi trick hai jo unordered jode `i < j` ginne me hai: har cheez ko ek naam do, aur use ek baar gino.**
