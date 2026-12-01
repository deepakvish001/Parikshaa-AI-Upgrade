## Samasya

**`n` guests me se har ek `[a, b)` ke dauraan hall me hai. Do guests milte hain agar unke stays ka koi pal common ho; chhoote hue end (ek minute `x` par jaata hai, doosra minute `x` par aata hai) nahi gine jaate. Mili hui jodiyon ki ginti print karo, phir wo guest jo sabse zyada doosron se mila (tie par sabse chhota number) aur wo ginti. `8 · 10^4` tak guests, times `10^4` tak.**

```text
Input          Output
5              5
0 30           1 3
10 20
20 50
50 60
25 55
```

Guest 1 (`[0, 30)`) guests 2, 3 aur 5 se milta hai. Guest 2 (`[10, 20)`) minute 20 par jaata hai, theek usi minute jab guest 3 aata hai, to wo dono bas chhoote hain. Guest 3 (`[20, 50)`) aur guest 4 (`[50, 60)`) bhi bas chhoote hain. Har guest ki ginti `3, 1, 2, 1, 3` hai, inka jod 10 hai, aur har jodi dono taraf se gini gayi, to 5 jodiyan hain. Guests 1 aur 5 dono 3 logon se mile, aur chhota number, 1, print hota hai.

## Samasya samjho

Seedhe code par mat koodo. Jodiyan ginna "do loops" jaisa lagta hai, aur asli kaam ye hai ki har jodi dekhe bina ginne ka tareeka dhoondha jaaye.

> **Note:** Interview me "overlap karne wale intervals ki jodiyan" wali kisi bhi samasya me pehle teen cheezen poochho: "kya chhoone wale intervals gine jaate hain?", "ordered jodiyan chahiye ya unordered?" aur "ginti kitni badi ho sakti hai?". Yahan jawab hain: nahi, unordered, aur `2^31` se zyada.

Statement ko uske **key parts** me todte hain:

- Stay **half-open** hai, `[a, b)`: guest minute `a` par wahan hai aur us pal jaa chuka hai jab minute `b` shuru hota hai.
- Do stays **milte** hain jab unka koi pal common ho: stays `[a, b)` aur `[c, d)` ke liye `a < d` aur `c < b`.
- **Chhoona milna nahi hai**: `[10, 20)` aur `[20, 50)` ka koi pal common nahi.
- Hum **unordered jodiyan** ginte hain: guests 1 aur 2 ek jodi hain, do nahi.
- Har guest ke liye ye bhi chahiye ki wo **kitne doosron** se mila, aur hum sabse badi ginti print karte hain, tie par **sabse chhote guest number** ke saath.
- Koi guest khud se "nahi milta".

Koi bhi logic likhne se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def meetings(stays):
    # stays: list of (a, b); guest i (from 0 in code) is in the hall during [a, b)
    # return: (pairs, best_guest, best)
    #   pairs: number of unordered pairs of guests whose stays share a moment
    #   best_guest: the guest number (from 1) who met the most others, smallest on a tie
    #   best: how many others that guest met
    ...
```

Andar kya hoga ye abhi nahi pata. Par input, output aur size pata hai.

### Input ke baare me sawaal

- Kitne guests? **1 se `8 · 10^4` tak.**
- Kaunse times? **0 se `10^4` tak ke poore minutes**, `a < b` ke saath.
- Kya do guests ka stay ek jaisa ho sakta hai? **Haan.** Tab wo zaroor milte hain.
- Kya stay ek minute ka ho sakta hai? **Haan.** `[7, 8)` theek ek minute ka stay hai, aur wo phir bhi har us stay se milta hai jisme minute 7 hai.
- Kya stays sorted hain? **Nahi.** Wo register ke order me aate hain, aur wahi order guest numbers tay karta hai.

### Tareeke ke baare me sawaal

- Kya har jodi check kar sakte hain? **Sahi hai, par dheema.** `8 · 10^4` guests se lagbhag `3.2 · 10^9` jodiyan banti hain.
- Kya sort kar sakte hain? **Haan, par dhyaan se.** Guest numbers input ke order se aate hain, to ye nahi khona chahiye ki kaunsa stay kis guest ka hai. Starts aur ends ki **copies** sort karna surakshit hai.
- Kya ye ginna aasaan hai ki kaun kisi guest se **nahi** mila? **Haan.** Yahi is samasya ka mukhya idea hai.
- Kya guests ke aane ka order jawab par asar daalta hai? **Nahi.** Milna sirf do stays ki baat hai. Isliye copies sort karne se koi ginti nahi badalti.

### Output ke baare me sawaal

- Jodiyon ki ginti kitni badi ho sakti hai? Agar saare `8 · 10^4` guests ek hi pal hall me hon, to ye `8 · 10^4 · (8 · 10^4 − 1) / 2` hai, lagbhag `3.2 · 10^9`. Ye `2^31 − 1 = 2147483647` se aage hai, to ise **64 bits** chahiye. Har guest ki ginti ka jod isse dugna hai, to use bhi 64 bits chahiye.
- Kya jodiyon ki ginti 0 ho sakti hai? **Haan**, ek guest ke liye, ya jab har stay doosron ko sirf chhoota hai.
- Ek guest ke liye kya print hota hai? Jodiyon ki ginti 0, phir `1 0`: guest 1 kisi se nahi mila.

### Kahani ko numbers me badlo

Pehle sample ko ek time line par banate hain, har nishaan par das minute:

```text
minute     0    10   20   30   40   50   60
guest 1    [---------)
guest 2         [----)
guest 3              [--------------)
guest 4                             [----)
guest 5                   [---------------)
```

Tasveer ko column-column padho. Minute 15 ke aas-paas guests 1 aur 2 hall me hain. Minute 27 ke aas-paas guests 1, 3 aur 5. Minute 52 ke aas-paas guests 4 aur 5. Jo bhi jodi kabhi ek column me khadi hoti hai, wo mili hui jodi hai: `{1,2}`, `{1,3}`, `{1,5}`, `{3,5}`, `{4,5}`. Ye 5 jodiyan hain. Minute 20 par guest 2 abhi gaya hai jab guest 3 andar aata hai; minute 50 par guest 3 abhi gaya hai jab guest 4 andar aata hai. Ye do jodiyan kabhi ek column share nahi karti.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek kisi galat idea ko todne ke liye chuna gaya hai.

```text
stays [5, 10) [10, 15) [15, 20) [0, 100)   ->  pairs 3, guest 4 met 3
```

**Kyun ye example?** Ye doosra sample hai. Pehle teen stays ek doosre ko sirf chhoote hain, to wo guest 4 ke alawa kisi se nahi milte. Jo solution chhoone ko milna maanta hai, wo yahan 5 jodiyan ginta hai.

```text
stays [0, 10) [0, 10) [0, 10)              ->  pairs 3, guest 1 met 2
```

**Kyun ye example?** Ek jaise stays sab ek doosre se milte hain. Ye teen guests ka tie bhi hai, aur sabse chhota number, 1, print hona chahiye. Jo solution tie par aakhri guest rakhta hai, wo `3 2` print karta hai.

```text
stays [7, 8)                               ->  pairs 0, guest 1 met 0
```

**Kyun ye example?** Ek guest, milne ke liye koi nahi. Sabse badi ginti 0 hai, aur guest 1 phir bhi print hota hai. Jo solution `best` ko 0 se shuru karta hai aur sirf `>` par update karta hai, wo best guest kabhi set nahi karta aur guest 0 print karta hai.

```text
80000 stays, all [0, 10000)                ->  pairs 3199960000
```

**Kyun ye example?** Jodiyon ki ginti `2^31` se aage hai. 32-bit arithmetic me ye ghoom kar negative number ya galat positive number ban jaati hai.

Jo dikha, use likh lete hain:

- Guest `j` guest `i` se theek do tareekon se **chookta** hai: `j` tab tak jaa chuka tha jab `i` aaya (`b_j ≤ a_i`), ya `j` tab aaya jab `i` jaa chuka tha (`a_j ≥ b_i`).
- Ye do tareeke **ek saath nahi ho sakte**. Agar `b_j ≤ a_i`, to `a_j < b_j ≤ a_i < b_i`, to `a_j < b_i`, aur doosra tareeka galat hai.
- Guest `i` khud ke khilaaf kisi tareeke me nahi gina jaata: `b_i ≤ a_i` aur `a_i ≥ b_i` dono galat hain, kyunki `a_i < b_i`.

To guest `i` jitne guests se mila, wo ginti hai:

```text
met[i] = (n - 1) - #(guests j with b_j <= a_i) - #(guests j with a_j >= b_i)
```

"List me kitni values zyada se zyada `x` hain" ginna list sorted hone par aasaan hai: ek binary search jagah dhoondh leta hai. Do sorted lists, ek saare starts ki aur ek saare ends ki, har guest ke liye dono ginti de deti hain.

Milna seedhe ginne se **chookna** ginna aasaan kyun hai? Milne ke liye ek saath do shartein chahiye: `a_j < b_i` **aur** `b_j > a_i`. Do alag numbers par do shartein paas karne wale guests ginna ek do-dimensional ginti hai. Chookne ke liye sirf **ek** number par **ek** shart chahiye: ya to `j` ka end chhota hai, ya `j` ka start bada. Inme se har ek ek-dimensional ginti hai, aur sorted list ek-dimensional ginti ek hi binary search se karti hai. Complement dekh kar "aur" ko "ya" me badalna ek chaal hai jo counting samasyaon me baar-baar aati hai.

Aur jodiyon ki ginti? Har mili hui jodi `{i, j}` ek baar `met[i]` me aur ek baar `met[j]` me gini jaati hai. To jodiyon ki ginti `(met[0] + met[1] + ... + met[n − 1]) / 2` hai.

Poori baat ek baar aur seedhe shabdon me kehte hain, kyunki ye yaad rakhne laayak chhoti hai. Guest `i` ke liye har doosra guest theek teen dibbon me se ek me girta hai: "mere aane se pehle gaya" (`b_j ≤ a_i`), "mere jaane ke baad aaya" (`a_j ≥ b_i`), ya "mujhse mila". Pehle do dibbe kabhi koi guest share nahi karte, jaisa humne dikhaya, aur teesra dibba baaki sab hai. To teesre dibbe ka size `n − 1` me se pehle do ke size ghataane par milta hai. Pehla dibba sirf ends dekh kar gina jaata hai, doosra sirf starts dekh kar. Aur kuch nahi chahiye.

### Brute force

Pehla sahi idea overlap test se har jodi check karta hai:

```python
def meetings(stays):
    n = len(stays)
    met = [0] * n
    pairs = 0
    for i in range(n):
        for j in range(i + 1, n):
            a, b = stays[i]
            c, d = stays[j]
            if a < d and c < b:          # they share a moment
                met[i] += 1
                met[j] += 1
                pairs += 1
    best = max(met)
    return pairs, met.index(best) + 1, best
```

Hamara `brute.py` yahi karta hai. `met.index(best)` sabse badi ginti wala pehla guest dhoondhta hai, jo sabse chhota number hai, jaisa tie ka niyam chahta hai. `8 · 10^4` guests ke liye double loop lagbhag `3.2 · 10^9` baar chalta hai. C++ me bhi isme kai seconds lagte hain, limit se bahut zyada.

Kya barbaad ho raha hai? Guest `i` ke liye hum har doosre guest ko ek-ek karke dekhte hain aur poochhte hain "kya tum mere aane se pehle gaye, ya mere jaane ke baad aaye?". Par in do sawaalon ke jawab sirf is par tike hain ki **kitne** ends `≤ a_i` hain aur **kitne** starts `≥ b_i` hain, is par nahi ki wo kaunse guests hain. Sorted list "kitne" wale sawaal ka jawab ek binary search se deti hai.

Kya brute force ko stays start se sort karke aur andar wala loop jaldi rok kar bachaya ja sakta hai? `a` se sort karo; guest `i` ke liye is order me uske baad wale guests `a_i` ya uske baad shuru hote hain, aur jaise hi unme se koi `b_i` ya uske baad shuru hota hai, baaki sab bhi waise hi hain, to andar wala loop `break` kar sakta hai. Ye tab madad karta hai jab stays chhote aur bikhre hon. Par bheed me, jahan sab beech wale minute par hall me hain, koi kisi ke jaane ke baad shuru nahi hota, `break` kabhi nahi chalta, aur hum phir `3.2 · 10^9` checks par aa jaate hain. Jo speed-up sirf dostana inputs par kaam kare wo speed-up nahi; hamare tests me bheed hai.

### Optimal

Do sorted copies banao: `starts` (saare `a`) aur `ends` (saare `b`). Phir har guest ke liye do binary searches:

```text
starts = sorted(all a)
ends   = sorted(all b)
total = 0, best = -1, best_guest = 0
for i in 0 .. n - 1:
    gone  = number of values in ends   that are <= a_i     # bisect_right(ends, a_i)
    later = number of values in starts that are >= b_i     # n - bisect_left(starts, b_i)
    met   = n - 1 - gone - later
    total += met
    if met > best: best = met, best_guest = i + 1          # strict >: keep the smallest number
pairs = total / 2
```

"Chhoona milna nahi hai" wala niyam inhi do binary searches me rehta hai, to inke baare me bilkul theek rehte hain.

- `bisect_right(ends, a_i)` ends **`≤ a_i`** ki ginti hai. Jo guest theek `a_i` par gaya wo gone gina jaata hai, kyunki wo us pal gaya jab guest `i` aaya. Yahi chhoone ka niyam hai. `bisect_left` sirf ends `< a_i` ginta, aur chhoone wala guest galti se mila hua gina jaata.
- `n − bisect_left(starts, b_i)` starts **`≥ b_i`** ki ginti hai. Jo guest theek `b_i` par aata hai wo later gina jaata hai. Phir se chhoone ka niyam. `bisect_right` sirf starts `> b_i` ginta.

Ise pehle sample par haath se chalate hain, index 0 se:

```text
starts (sorted)  0 10 20 25 50
ends   (sorted)  20 30 50 55 60
```

```text
guest  stay       gone   later   met    total   best (guest)
1      [0, 30)    0      1       3      3       3 (1)
2      [10, 20)   0      3       1      4       3 (1)
3      [20, 50)   1      1       2      6       3 (1)
4      [50, 60)   3      0       1      7       3 (1)
5      [25, 55)   1      0       3      10      3 (1)
```

Guest 4 ko dheere se dekhte hain, kyunki wo ek chhoota hua end dikhata hai. Uska stay `[50, 60)` hai, to hum ends `≤ 50` ginte hain: wo 20, 30 aur 50 hain. 50 guest 3 hai, jo us pal gaya jab guest 4 aaya. To `gone = 3`. Starts `≥ 60`: koi nahi, `later = 0`. To `met = 4 − 3 − 0 = 1`: sirf guest 5.

Total 10 hai, to `10 / 2 = 5` jodiyan hain. Guest 5 bhi 3 se mila, par `3 > 3` galat hai, to best guest 1 hi rehta hai. Output `5`, phir `1 3`, jaisa umeed thi.

Ab doosra sample, `[5, 10)`, `[10, 15)`, `[15, 20)`, `[0, 100)`:

```text
starts (sorted)  0 5 10 15
ends   (sorted)  10 15 20 100

guest  stay        gone (ends <= a)   later (starts >= b)   met
1      [5, 10)     0                  2  (10, 15)           1
2      [10, 15)    1  (10)            1  (15)               1
3      [15, 20)    2  (10, 15)        0                     1
4      [0, 100)    0                  0                     3
```

Total 6 hai, to 3 jodiyan, aur guest 4 3 se mila. Har chhoota hua end "gone" ya "later" me gina gaya, kabhi mila hua nahi.

Doosri raay ke liye pehle sample ki jodiyon ki ginti sweep se bhi check karte hain. Events time se sorted, ek hi minute par jaane wale aane walon se pehle:

```text
time  event          inside before   pairs added   inside after
0     guest 1 in     0               0             1
10    guest 2 in     1               1             2
20    guest 2 out    -               -             1
20    guest 3 in     1               1             2
25    guest 5 in     2               2             3
30    guest 1 out    -               -             2
50    guest 3 out    -               -             1
50    guest 4 in     1               1             2
55    guest 5 out    -               -             1
60    guest 4 out    -               -             0
                                     total 5
```

Har aane wala andar maujood har kisi se milta hai, aur us pal andar koi nahi chhootta, kyunki baad me aane wala apne aane par gina jaata hai. Minute 20 par guest 2 guest 3 ke andar aane se pehle jaata hai, to wo jodi nahi gini jaati. Sweep bhi maanta hai: 5 jodiyan.

Ek **galat mod** dekhne laayak hai: koi lesson ke sweep se milna gin sakta hai. Har aane par `+1` aur har jaane par `−1` rakho, events sort karo, aur jab koi guest aaye, hall me pehle se maujood guests ki ginti jodiyon me jodo. Ye sahi jodiyon ki ginti deta hai, **agar** ek hi minute ke jaane wale aane walon se pehle process hon (lesson ka end-before-start niyam). Aane wale pehle hon to har chhoone wali jodi gin li jaati hai. Aur akela sweep har guest ki ginti nahi deta: aane wala guest jaanta hai ki andar kitne the, par ye nahi ki uske rehte kitne aur aayenge. Complement formula dono numbers ek saath deta hai. Seekh: sweep se pehle poochho ki sawaal poore hall ke baare me hai ya har guest ke baare me.

## Code likho

Agar examples aur pseudocode taiyaar hain, to code chhota hai. Likhne se pehle kuch sanity checks:

- Kya `starts` aur `ends` **copies** hain, sorted, jabki asli jodiyan apna input order rakhti hain? Haan. Guest numbers input ke order se aate hain.
- Kya pehla guest number `i + 1` ke roop me print hota hai? Haan. Code 0 se ginta hai, register 1 se.
- Kya "gone" ends **`≤ a_i`** ki ginti hai (upper bound), aur "later" starts **`≥ b_i`** ki ginti (`n −` lower bound)? Haan. Dono me chhoone wala case shaamil hai.
- Kya hum **`n − 1`** me se ghataate hain, `n` me se nahi? Haan. Guest `i` kabhi "gone" ya "later" me nahi hota, to `n − 1` sirf khud ko chhodta hai.
- Kya total **64-bit** number hai? Haan: C++ aur C me `long long`, Java me `long`. JavaScript me `Number` `2^53` tak bilkul sahi hai, `6.4 · 10^9` se bahut zyada.
- Kya best **strict `>`** par update hota hai, `best = −1` se shuru hokar? Haan. Strict tie par pehla (sabse chhota) guest rakhta hai, aur `−1` pakka karta hai ki guest 1 chuna jaaye jab sab 0 logon se mile hon.

C++ me hum `upper_bound` aur `lower_bound` use karte hain. Java ka `Arrays.binarySearch` kai barabar values me se koi bhi ek lautata hai, to wo duplicates nahi gin sakta; hum do chhote loops likhte hain, `countAtMost` aur `countBelow`, aur unhe usi tarah use karte hain. C `qsort` aur wahi do loops use karta hai. JavaScript me `Int32Array.from(...).sort()` numbers ko value se sort karta hai (saadhe array ka `sort()` unhe strings ki tarah sort karta).

[[code-tabs]]

> **Note:** C++ reference teen values `tuple` se lautata hai aur unhe `auto [pairs, who, cnt]` se padhta hai, jo C++17 feature hai. Java me hum 3 lambai ka `long[]` lautate hain, aur C me jodiyon ki ginti lautate hain aur baaki do pointers se likhte hain. Jo bhi tumhari language me saaf lage wo chuno; logic wahi hai.

`main` hissa har jagah ek jaisa hai: `n` padho, phir `n` jodiyan `a b` register ke order me do arrays me, function ek baar call karo, aur do lines print karo. `8 · 10^4` lines ke liye padhna sabse dheema hissa hai, to Python aur JavaScript me hum poora input ek saath padhte hain, Java me chhota `In` reader use karte hain, aur C++ me stream sync band karte hain.

## Jaancho aur seekho

Pehla sample dekhte hain: har guest ki ginti, aur wo pal jab best guest set hota hai.

[[visual:shaadi-meet-dry-run]]

### Time complexity kya hai?

Do sorts `O(n log n)` lete hain. Phir har guest do binary searches karta hai, har ek `O(log n)`. Kul Time complexity **`O(n log n)`** hai.

```text
method                         n = 8 * 10^4
check every pair               about 3.2 * 10^9 pair tests
sort + two binary searches     about 4 * 10^6 steps
```

### Space complexity kya hai?

Do sorted copies ke liye `O(n)`. Baaki sab kuch counters hain.

### Jawab haath se kaise jaanchein

Chhote register ke liye do jaldi wale checks zyada tar galtiyan pakad lete hain. Pehla, har guest ki ginti ka jod **even** hona chahiye, kyunki har jodi do baar gini jaati hai; odd jod ka matlab hai koi milna sirf ek taraf se gina gaya, jo tab hota hai jab do binary searches alag chhoone ke niyam use karti hain. Doosra, jise tumne best print kiya us guest ko lo aur doosron ko ek-ek karke test `a < d and c < b` se list karo: list me theek print hui ginti honi chahiye, aur chhote number wale kisi guest ki list utni lambi nahi honi chahiye. Jodiyon ki ginti ke liye time line banao jaise upar banayi aur column-column padho; jo jodi ek column share karti hai wo mili, aur jo sirf ek kinaara share karti hai wo nahi mili.

### Dilchasp baatein

- Yahan times sirf `10^4` tak jaate hain, to do binary searches ki jagah prefix counts aa sakte hain: `endsUpTo[t]` = ends `≤ t` ki ginti, `startsFrom[t]` = starts `≥ t` ki ginti, ek baar `O(n + 10^4)` me bane. Tab har guest `O(1)` leta hai. Binary search wala version `10^9` tak ke times par bhi kaam karta hai, isliye hum wahi sikhaate hain.
- Akeli jodiyon ki ginti end-before-start ties wale sweep se bhi aa sakti hai: har aane par andar maujood guests jodo. Dono tareeke maanne chahiye, jo achha self-check hai.
- `met[i] = 0` ka matlab ye nahi ki guest `i` hamesha hall me akela tha; iska matlab hai har doosra stay uske stay ko chhoota hai ya chook jaata hai.
- Sabse zyada milne wala guest hamesha sabse lambe stay wala nahi hota. Sabse vyast pal par chhota stay shaant samay ke lambe stay ko hara sakta hai.
- Agar saare times ek hi maatra se khiskaaye jaayein, ya ek hi guna se khinche jaayein, to jawab nahi badalta. Sirf numbers ka order maayne rakhta hai, ye bhi ki kaunse barabar hain.
- Dohraaye gaye stays bada jawab banane ka sabse tez tareeka hain: ek jaise stay wale `k` guests akele `k · (k − 1) / 2` jodiyan banate hain. Bheed wala test alag stays use karta hai jo sab beech wala minute cover karte hain, jo bina kisi duplicate ke lagbhag wahi ginti deta hai.
- Agar stays closed hote, `[a, b]`, to sirf do ginti badalti: "gone" ends `< a_i` hote aur "later" starts `> b_i`. Bound functions adla-badli karte hain; formula wahi rehta hai.
- Sabse bada mumkin `met[i]` `n − 1` hai, jo us guest ko milta hai jiska stay har doosre stay ke pal cover karta hai, jaise doosre sample ka guest 4. Agar jawab kabhi `n − 1` se zyada print kare, to ghataana galat hai.
- Starts aur ends ko alag sort karna guest ke apne start aur end ka rishta tod deta hai, aur ye theek hai: formula ko kabhi nahi jaanna ki kaunsa end kiska hai, sirf ye ki kitne ends chhote hain.

### Aam galtiyan

- "gone" ke liye `bisect_left` ya "later" ke liye `bisect_right` use karna. Tab chhoone wala guest mila hua gina jaata hai.
- Total ko 32-bit `int` me rakhna. Ek bheed me `8 · 10^4` guests ke saath ye ghoom jaata hai.
- Best guest ko `>=` par update karna. Tab tie par aakhri guest print hota hai, sabse chhota number nahi.
- `best` ko 0 se strict `>` ke saath shuru karna. Jab koi kisi se nahi mila, best guest kabhi set nahi hota.
- Stays ko hi sort karna aur phir sorted order ka index print karna, register number nahi.
- 2 se bhaag dena bhoolna: har guest ki ginti har jodi do baar dekhti hai.
- Total ek baar bhaag dene ki jagah jodne se pehle har `met[i]` ko 2 se bhaag dena. Odd ginti ke aadhe kho jaate hain, aur jawab chhota aata hai.
- Har jodi check karna: sahi, par `O(n^2)`.

Kitna pakka ho sakte hain? Ek **stress test**: hazaaron random registers jinme 10 tak guests aur 12 tak times (taaki kai stays chhooein ya dohraayein), formula ko jodi-dar-jodi check se milaao. Chhoone wala bug aur tie wala bug pehle kuch darjan registers me dikh jaate hain.

### Hamare tests kaunse edge cases check karte hain

Ek guest; do guests jo chhoote hain; ek jaise stay wale do guests; stays ki chain jo sirf chhooti hai; ek doosre ke andar baithe stays; best guest ke liye teen-taraf tie; ek guest jo sabse milta hai; `8 · 10^4` guests jo sab beech wale minute par hall me hain, jahan jodiyon ki ginti `2^31` paar karti hai aur har jodi check karna time se bahar jaata hai; sabse bade times, `0` aur `10^4`.

### Interview follow-ups

- "Har guest ke liye print karo ki wo kitne logon se mila." Loop pehle hi `met[i]` nikaalta hai; sirf best rakhne ki jagah use print karo.
- "Hall ki ek capacity hai; kya kabhi capacity se zyada log the?" Ye phir peak wala sawaal hai, sweep se jawab milta hai, aur jodiyon ki ginti madad nahi karti: kai jodiyan chhoti bheed wale lambe din se bhi aa sakti hain.
- "Wo jodiyan gino jo kam se kam `k` minute saath rahi." Complement chaal toot jaati hai: overlap ki lambai dono stays par tiki hai. Start se sort karo aur aisi structure ke saath sweep karo jo un active stays ko gine jo naye aane wale ke kam se kam `k` baad khatam hote hain, jaise end times par Fenwick tree.
- "Wo teen-teen ke group gino jo sab ek hi pal hall me the." Har aane par, andar `m` guests ke saath, naya guest `m · (m − 1) / 2` triples poore karta hai. Sweep aasaani se badhta hai; complement formula nahi.
- "Guests live aate hain aur har aane ke baad jawab dena hai." Aa chuke guests ke ends ek sorted structure me rakho; har naye aane wale ko un ends ki ginti chahiye jo uske aane ke baad hain.
- "Kis pal sabse zyada guests the?" Ye lesson ka peak sweep hai: aane par `+1`, jaane par `−1`, tie par pehle ends, aur running sum ka maximum rakho.
- "Har guest har milne wale ko ek tohfa deta hai; kitne tohfe haath badalte hain?" Ye `2 · pairs` hai, bhaag se pehle `met[i]` ka jod. Achhi yaad dilaati hai ki 2 se bhaag kyun hai.
- "Do halls hain, aur guest sirf ek me ho sakta hai; ek hi hall me mili jodiyan gino." Register ko hall ke hisaab se baanto aur har hisse par wahi tareeka chalao. Alag halls ki jodiyan kabhi nahi milti, to do ginti seedhe jud jaati hain.
- "Do guests tabhi milte hain jab wo saath the aur unme se kam se kam ek family ka hai." Saare guests ki jodiyan gino, phir non-family guests ki jodiyan ghataao, jo non-family stays par usi formula se nikalti hain.

**Reflection naye idea ko purane se jodta hai: overlap tests aam taur par ek baar me do intervals ke baare me hote hain, par sabke liye ek saath overlaps ginna doosri taraf se aasaan hai; jin guests se koi nahi mila wo "mere aane se pehle gaye" aur "mere jaane ke baad aaye" me bant jaate hain, aur do sorted lists dono ko ek-ek binary search se gin leti hain.**
