## Samasya

**Din `i` ke `a[i]` practice points hain. Theek `k` din chuno, kabhi do din saath-saath nahi, sabse bade jod ke saath. Wo jod print karo.**

```text
Input          Output
1              17
6 3
3 7 9 6 1 4
```

Sabse accha plan din 1, 3 aur 5 (0 se ginkar) par practice karta hai: `7 + 6 + 4 = 17`. Sabse accha akela din, 9 points wala din 2, sabse acche plan me **nahi** hai. Use lene se din 1 aur 3 block ho jaate, aur tab sabse accha jo kar sakte ho wo `3 + 9 + 4 = 16` hai.

## Samasya samjho

Turant code par mat koodo. Ye samasya ek simple "sabse acche din lo" sawaal lagti hai, aur isiliye khatarnaak hai. "Koi do din saath-saath nahi" ka niyam har chunaav se do padosiyon ko door dhakelta hai, aur jo din akele me sabse accha lagta hai wo jitna laata hai usse zyada keemat le sakta hai. Agar samajh lo ki seedha greedy **kyun** fail hota hai, to dikhega ki sahi greedy ko kya kar paana chahiye: apna mann badalna.

> **Note:** Interview me jab greedy chunaav apne padosiyon ko "block" karta hai, to greedy ko hamesha `3 4 3` jaise teen din ke pattern par test karo: beech wala sabse bada hai, par dono kinare milkar use harate hain. Agar greedy us pattern ko nahi sambhal sakta, to use undo chahiye, ya samasya ko DP chahiye.

Chalo statement ko uske **key hisson** me todte hain:

- Din ek **line** me hain, din 0 se din `n - 1` tak. Din 0 aur din `n - 1` padosi nahi hain.
- Hum **theek `k`** din chunte hain. "Zyada se zyada" nahi.
- Koi do chune din **saath-saath** nahi: agar din `i` chuna, to din `i - 1` aur `i + 1` nahi.
- Hum chune dinon ke points ka **sabse bada jod** print karte hain.
- `k ≤ (n + 1) / 2`, to valid plan hamesha hota hai (jaise din 0, 2, 4, ...).
- Jod `5·10^4 · 10^6 = 5·10^10` tak ja sakta hai: **64-bit**.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def best_points(a, k):
    # a[i]: the practice points of day i
    # k: how many days to pick, no two next to each other
    # return: the largest total of the picked days
    ...
```

Body abhi nahi pata. Par ye pata hai ki ye ek season leta hai aur ek number lautata hai.

### Input ke baare me sawaal

- Kya points positive hain? **Haan**, 1 se `10^6` tak. To zyada din kabhi nuksaan nahi karte... par phir bhi hume **theek** `k` chunne hain.
- Kya `k` `(n + 1) / 2`, sabse bada possible, ho sakta hai? **Haan.** Tab plan lagbhag majboor hai, aur line ke kinare bahut maayne rakhte hain.
- Kya `n` 1 ho sakta hai? **Haan**, aur tab `k = 1`.
- Kya dinon ke points barabar ho sakte hain? **Haan.**

### Plans ke baare me sawaal

- Kya do chune din jinke beech doori 2 hai (jaise din 3 aur 5) allowed hain? **Haan.** Sirf doori 1 mana hai.
- Kya pehla aur aakhri din padosi gine jaate hain? **Nahi.** Ye line hai, circle nahi.
- Kya hum din print karte hain? **Nahi.** Sirf jod.

### Size ke baare me sawaal

- Kitne din? Ek season me `10^5` tak, aur saare seasons milakar `10^5`.
- `k` kitna bada ho sakta hai? `5·10^4` tak. To jo bhi `n · k` kaam karta hai, lagbhag `5·10^9` steps, wo bahut slow hai.

### "Theek `k`" ke baare me sawaal

- Agar points 0 ya negative ho sakte, to kya "theek" maayne rakhta? **Haan**, bahut: kam dinon wala plan behtar ho sakta tha, par wo allowed nahi. Positive points ke saath, jaise yahan, "theek `k`" aur "zyada se zyada `k`" same jawab dete hain, kyunki jab koi khaali din ho to din jodne se jod kabhi kam nahi hota.
- Kya `k` se kam chune hon to jodne ke liye hamesha koi khaali din hota hai? **Har kram me nahi**, aur ye musibat ka ishaara hai. `1 5 1` aur `k = 2` ke saath plan `{5}` me koi khaali din nahi bachta, jabki plan `{1, 1}` maujood hai. Accha tareeka `{5}` se door hat paana chahiye.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
days:  1 3 4 3 1      k = 2
take 4 first:  4 + 1 = 5
best:          3 + 3 = 6
```

**Kyun ye example?** Ye sabse chhota jaal hai. Beech wala din, 4, sabse accha akela din hai. Par use chunne se dono 3 block ho jaate hain, aur sirf 1 bachte hain. Dono 3 milkar, `6`, `4 + 1 = 5` ko harate hain. Jo greedy sabse accha din leta hai aur kabhi peeche nahi dekhta, wo galat hai.

```text
days:  4 3 4 9 2      k = 3
only plan:  days 0, 2, 4  ->  4 + 4 + 2 = 10
```

**Kyun ye example?** `n = 5` aur `k = 3` ke saath plan majboor hai: har doosra din, din 0 se shuru. Din 3 ka 9 bilkul use nahi ho sakta. Ye dikhata hai ki jab `k` bada ho, to line ke **kinare** tay karte hain kya mumkin hai, aur jo tareeka kinare bhoolta hai wo namumkin plans ka daawa bhi kar sakta hai.

```text
days:  5 5 5 5 5 5      k = 3     ->  15
```

**Kyun ye example?** Saare din barabar hain, to 3 dinon ka koi bhi valid plan 15 deta hai. Ties se code confuse nahi hona chahiye, aur jawab is par nirbhar nahi ki kaunse din chune gaye.

Haath se chalane ke liye hum pehla sample lenge: isme ek sabse accha akela din hai jise "undo" karna padta hai, ek step jahan undo hota hai, aur line ke kinare par ek din.

Kuch observations:

- Ek din chunna **do** padosiyon ko block karta hai (kinare par ek). To ek din ki "keemat" sirf uske apne points nahi: ye uske points minus wo hai jo block hue padosi de sakte the.
- Sabse accha `k` din ka plan hamesha sabse acche `(k - 1)` din ke plan ko **shaamil nahi** karta. `1 3 4 3 1` me sabse accha 1 din ka plan `{4}` hai, par sabse accha 2 din ka plan `{3, 3}` hai, jisme 4 nahi.
- Par sabse accha `k` din ka plan hamesha sabse acche `(k - 1)` din ke plan ke **paas** hota hai. `{4}` se `{3, 3}` jaana: 4 hatao, uske dono padosi jodo. Ek din bahar, do andar: kul ek din zyada.

Wo aakhri observation tez hal ki chaabi hai. Chalo use yaad rakhte hain.

Chalo "din ki keemat" par number lagate hain. Agar hum din `i` chunte hain, to `a[i]` milta hai, par `a[i - 1]` aur `a[i + 1]` use karne ka mauka jaata hai. `i` ko uske dono padosiyon par tarjeeh dene ka **net** asar `a[i] - a[i - 1] - a[i + 1]` hai. `1 3 4 3 1` me beech wale din ke liye ye `4 - 3 - 3 = -2` hai: use dono padosiyon par tarjeeh dena 2 **ganwata** hai, jab tak ek aur din ki jagah ho. Bilkul, hume pehle se nahi pata ki jagah hogi ya nahi, aur poori mushkil yahi hai: keemat `k` aur baaki saare chunaavon par nirbhar hai. Undo tickets keemat pehle se tay na karke ise suljhate hain. Wo option "`i` ki jagah padosi" ko table par rakhte hain, `a[i - 1] + a[i + 1] - a[i]` ki keemat par, aur heap ko har step par use har doosre option se compare karne dete hain.

### Brute force

Pehla sahi idea hai `k` dinon ka har aisa set try karna jisme koi do saath-saath na hon, aur sabse accha jod rakhna. `n` dinon ke saath aise sets bahut zyada hain (lagbhag `C(n - k + 1, k)`), to ye sirf chhote seasons par chalta hai.

Kahin behtar sahi idea hai **dynamic programming**. Dinon par baayen se daayen chalo aur ab tak chune dinon ki har ginti `j` ke liye do cases me sabse accha jod yaad rakho: aaj chuna, ya aaj nahi chuna.

```python
best = [[NEG, NEG] for _ in range(k + 1)]   # [not picked today, picked today]
best[0][0] = 0
for x in a:
    nxt = [[NEG, NEG] for _ in range(k + 1)]
    for j in range(k + 1):
        nxt[j][0] = max(best[j][0], best[j][1])
        if j > 0:
            nxt[j][1] = best[j - 1][0] + x     # today picked: yesterday must not be
    best = nxt
answer = max(best[k])
```

Ye sahi hai, aur hamara `brute.py` theek yahi table use karta hai. Par ye `n · k` kaam karta hai: `n = 10^5` aur `k = 5·10^4` ke saath ye `5·10^9` steps hain, C++ me bhi kai second. Yahi table wo "slow idea" bhi hai jise rokne ke liye hamare anti tests bane hain.

Chalo pehle sample ke liye poori table haath se bharte hain, ye dekhne ke liye ki ye kya rakhti hai. `off[j]` likho "ab tak ke dinon me `j` din chune, aur aaj nahi chuna, ka sabse accha jod" ke liye, aur `on[j]` aaj chune wale ke liye. Dash ka matlab "namumkin". Har din ke baad `j = 0..3` ki rows ye hain:

```text
day  points   off[0] off[1] off[2] off[3]   on[1] on[2] on[3]
0    3        0      -      -      -        3     -     -
1    7        0      3      -      -        7     -     -
2    9        0      7      -      -        9     12    -
3    6        0      9      12     -        6     13    -
4    1        0      9      13     -        1     10    13
5    4        0      9      13     13       4     13    17
```

Jawab aakhri row me `off[3]` aur `on[3]` me bada hai: 17. Niyam dekhne ke liye ek cell padho: din 5 ke baad `on[3]` hai din 4 ke baad ka `off[2]` (13: din 0..4 me do din, din 4 nahi chuna, sabse accha `7 + 6`) plus aaj ke 4. Dash dekho: din 2 ke baad `off[2]` namumkin hai, kyunki din 0 aur 1 me se do din padosi honge. Table ko kabhi nahi jaanna ki **kaunse** din chune, sirf kitne aur kya aaj unme se ek hai.

Yahan seekh size hai: har din ki ek row, har row me `k + 1` columns, kul `n · (k + 1)` cells.

Greedy itni badi table afford nahi kar sakta. Use har step me ek faisla lena hai aur phir bhi table jaise jawab par pahunchna hai. Yahi undo tickets hume dilaayenge.

Chalo seedhe **greedy** ko code me fail hote bhi dekhte hain, kyunki use fail hote dekhna samajhne ka sabse accha tareeka hai ki hume kya chahiye:

```python
order = sorted(range(n), key=lambda i: -a[i])
for i in order:
    if picked == k:
        break
    if blocked[i]:
        continue
    total += a[i]
    picked += 1
    block i - 1, i, i + 1
```

`1 3 4 3 1` par `k = 2` ke saath ye 4 leta hai, dono 3 block karta hai, aur ek 1 leta hai: 6 ki jagah 5. Aur bura, `k` apne sabse bade ke paas ho to ye `k` din dhoondh bhi nahi paata: `1 5 1` par `k = 2` ke saath ye 5 leta hai aur ek din ke saath atak jaata hai. **Seekh: jo greedy padosi block karta hai use chunaav wapas dene laayak hona chahiye, warna wo aise chunaav karega jo akele acche aur saath me bure lagte hain.**

### Optimal

Ye raha wo idea jo fail hote greedy ko sahi banata hai. Jab hum din `i` chunte hain, do kaam karte hain:

1. Jod me `a[i]` jodo, hamesha ki tarah.
2. Line me teen din `left, i, right` ko **ek jude hue din** se badlo jiski keemat `a[left] + a[right] - a[i]` hai.

Baad me jude din ko chunne ka kya matlab hai? Use chunna jod me `a[left] + a[right] - a[i]` jodta hai. Pehle jode `a[i]` ke saath, jod me ab `a[left] + a[right]` hai. To jude din ko chunne ka matlab: **din `i` undo karo, aur uske dono padosi chuno.** Us hisse me chune din 1 se 2 hote hain, theek ek zyada, jaise har step ko hona chahiye.

To juda din ek **undo ticket** hai: ek option jise heap aam dinon ke saath rakhta hai, theek utni keemat par jitna undo kamaata hai. Greedy har baar sabse accha option leta hai, aam ya undo. Use kabhi batana nahi padta ki undo accha idea hai; numbers kahein to heap khud dikha deta hai.

`1 3 4 3 1` ko `k = 2` ke saath phir dekho:

```text
line:            1   3   4   3   1
step 1: take 4 (the best), total 4
        join 3, 4, 3 into one day worth 3 + 3 - 4 = 2
line:            1   [2]   1
step 2: take the joined day 2 (the best), total 4 + 2 = 6
        meaning: drop the 4, take both 3s
```

Jawab 6 hai, sahi wala. Jis jaal ne simple greedy ko maara wo gaya, kyunki greedy apna mann badal saka.

Jude din phir se jud sakte hain. Upar step 2 ke baad juda din `[2]` khud apne padosiyon, dono 1, ke saath `1 + 1 - 2 = 0` keemat ke din me judega. Use chunne ka matlab: dono 3 hatao, 4 aur dono 1 lo, jo 3 din hain jod `1 + 4 + 1 = 6` ke saath. Aam taur par juda din line ke us hisse ke liye khada hai jahan chune aur na chune din baari-baari aate hain, aur use chunna poore hisse ko **palat** deta hai: har chuna din na-chuna aur har na-chuna din chuna ban jaata hai, pehle se ek zyada chune din ke saath.

**Kinaron ka kya?** Agar din `i` line ka pehla din hai, to uska koi baayan padosi nahi. "`i` undo karo aur dono padosi lo" tab namumkin hai: sirf ek padosi hai, aur `i` ki jagah use lena din nahi jodta. To juda din **offer nahi** hona chahiye. Hum uski keemat "maujood nahi" (ek bahut bada negative number, `NONE`) mark karte hain aur use line se hata dete hain. Daayen kinare par bhi yahi hota hai.

Ab data structures:

- Khel me bache dinon ki ek **doubly linked list**: `left[i]` aur `right[i]` padosiyon ki taraf ishaara karte hain. Teen dinon ko ek me jodna do splices hai: beech wala din rehta hai aur uske naye padosi purane padosiyon ke padosi hain.
- `(value, day)` ka ek **max-heap**. Jab kisi din ki value badalti hai ya din hat jaata hai, to purani heap entry delete nahi hoti; balki jab wo top par pahunchti hai, hum `alive[i]` aur kya uski value abhi bhi `val[i]` hai jaanchte hain, aur na ho to phenk dete hain. Ise **lazy deletion** kehte hain.

Ye raha loop:

```python
for _ in range(k):
    while not alive[heap[0][1]] or -heap[0][0] != val[heap[0][1]]:
        heapq.heappop(heap)
    top, i = heapq.heappop(heap)
    total += val[i]
    l, r = left[i], right[i]
    lv = val[l] if l >= 0 else NONE
    rv = val[r] if r < n else NONE
    newval = lv + rv - val[i] if lv > NONE and rv > NONE else NONE
    val[i] = newval
    # remove l and r from the list, so i's new neighbours are their neighbours
    # if newval exists, push (newval, i); otherwise drop i from the list too
```

Chalo pehle sample par haath se chalate hain, `3 7 9 6 1 4` `k = 3` ke saath. List har bache din ko `day:value` ki tarah dikhati hai, aur star juda din mark karta hai.

```text
start:   0:3  1:7  2:9  3:6  4:1  5:4                      total 0

step 1:  best is day 2 (9)                                  total 9
         join days 1, 2, 3 -> day 2 worth 7 + 6 - 9 = 4
         list: 0:3  2:4*  4:1  5:4

step 2:  best is 4 (day 2, the joined day; day 5 ties)      total 13
         that means: drop the 9, take 7 and 6
         join days 0, 2, 4 -> day 2 worth 3 + 1 - 4 = 0
         list: 2:0*  5:4

step 3:  best is day 5 (4)                                  total 17
         day 5 is at the right edge: no joined day
         list: (empty)
```

Jod 17 hai, aur uske peeche din 1, 3 aur 5 hain: `7 + 6 + 4`. Step 2 sabse zaroori hai. Heap ne 4 keemat ke do options diye: aam din 5, aur juda din 2, jiska matlab "9 hatao, 7 aur 6 lo". Dono 4 jodte hain. Hamara tie niyam pehle din 2 leta hai, par koi bhi kram 17 par khatam hota hai, kyunki doosra option agle step me bhi wahan hai.

Sirf values nahi, linked list ko bhi dekhna madad karta hai. Har step ke baad line me bache din aur unke links ye hain (`-1` aur `6` ka matlab "koi padosi nahi"):

```text
after step 1:  0 <-> 2 <-> 4 <-> 5        left[2] = 0, right[2] = 4
after step 2:  2 <-> 5                    left[2] = -1, right[2] = 5
after step 3:  (empty)
```

Step 1 me din 1 aur 3 line chhodte hain, aur din 2 ab seedha din 0 aur 4 ki taraf ishaara karta hai. Step 2 me din 0 aur 4 chhodte hain, to din 2 baayen "kuch nahi" aur daayen din 5 ki taraf ishaara karta hai. Step 3 me din 5 liya jaata hai; uska baayan padosi, din 2, chhodta hai, aur din 5 khud kinare par hai, to wo bhi chhodta hai. Dekho ki har step line se do din hatata hai (kinare par kam) aur beech wale ko nayi value ke saath rakhta hai. Isiliye line jaldi chhoti hoti hai aur kaam kam rehta hai.

Ab doosra sample. Season 1 `1 3 4 3 1` `k = 2` ke saath hai, jo humne upar chalaya: 4, phir 2 keemat ka juda din, jod 6. Season 2 majboor case `4 3 4 9 2` `k = 3` ke saath hai; ise hum neeche Testing hisse me chalate hain, jod 10. Season 3 ek akela din hai jiski keemat 7 hai `k = 1` ke saath: heap me ek option hai, code use leta hai, aur kinare ka niyam din hata deta hai. Jod 7.

### Lazy deletion, dheere se

Zyaadatar heaps beech se item delete nahi kar sakte, ya sirf dheere kar sakte hain. Par hamare joins har step do din hatate hain, aur un dinon ki entries abhi bhi heap me hain. **Lazy deletion** iska standard raasta hai: purani entries ko wahin chhodo, aur unhe tabhi phenko jab wo top par aayein.

Ise surakshit banane ke liye har entry me khud ko jaanchne laayak jaankari hoti hai. Hamari entries `(value, day)` hain. Entry tab tak achhi hai jab din alive ho aur value din ki abhi ki value ho. Jude din me nigla gaya din pehla test fail karta hai. Jis din ki value badli (join ke beech wale din ko nayi value milti hai) uski purani entry doosra test fail karti hai. To har step ki shuruaat ka loop tab tak entries pop karta hai jab tak top wali dono test paas na kare.

Ye kitna extra kaam hai? Har entry ek baar push hoti hai, to zyada se zyada ek baar pop ho sakti hai. Shuru me `n` entries hain aur har step zyada se zyada ek nayi entry, to kul zyada se zyada `n + k` pops, purani ho ya nahi. Kul keemat `O((n + k) log n)` rehti hai.

### Ye idea kahan se aata hai

Tum undo tickets pehle dekh chuke ho, lesson ki rice trading me: oonchi keemat par bechna ek ticket chhodta tha jisse baad ki aur oonchi bikri pehle wali ki jagah le sakti thi. Yahan ticket ek juda din hai, aur use use karna ek practice din ko uske do padosiyon se badalta hai. Saajha aakaar ye hai: **har chunaav ek option peeche chhodta hai, theek utni keemat par jitna us chunaav ko badalna kamaayega, naye options wale usi heap me**. Tab greedy ko kabhi khud peeche nahi dekhna padta; peeche dekhna bas compare karne ka ek aur option hai.

### Undo greedy sahi kyun hai

Undo tickets wale greedy par bharose ki wajah chahiye. Ye raha proof ka idea, teen steps me.

**Step 1: `k - 1` aur `k` dinon ke sabse acche plans compare karo.** `A` ko `k - 1` dinon ka sabse accha plan aur `B` ko `k` dinon ka sabse accha plan lo. Wo din mark karo jahan dono alag hain: `A` me chuna par `B` me nahi, ya ulta. Ye din line ke alag-alag **hisse** banate hain. Ek hisse ke andar marks "sirf `A` me" aur "sirf `B` me" ke beech baari-baari aate hain, kyunki koi plan do padosi nahi chunta. To har hisse me ya to `A` aur `B` ke din barabar hain, ya ek `B` din zyada, ya ek `A` din zyada.

**Step 2: sirf ek hissa maayne rakhta hai.** Barabar ginti wala hissa `A` ya `B` ke andar bina size badle palta ja sakta hai. Agar use palatna kisi plan ko behtar karta, to wo plan sabse accha nahi tha. To aisa hissa dono plans me barabar keemat ka hai, aur hum use `B` me palat kar `A` jaisa bana sakte hain. Ek zyada `B` din wale hisse aur ek zyada `A` din wale hisse jodiyon me aate hain, plus theek ek extra "ek zyada `B`" hissa, kyunki `B` me kul ek din zyada hai. Ek jodi `B` me saath palti ja sakti hai bina size badle, aur usi tark se wo bhi dono me barabar keemat ki honi chahiye. Iske baad `B` barabar hai `A` ke saath **ek** hissa palta hua, jo hissa ek din kamaata hai.

**Step 3: heap theek wahi palat offer karta hai.** Heap ka har option line ka ek hissa hai jo abhi ke chunaavon ke aas-paas baari-baari chalta hai: aam din lambai 1 ka hissa hai, aur juda din lamba baari-baari wala hissa. Uski value theek wo badlaav hai jo use palatne par jod me hoga. To heap ka sabse accha option sabse accha "ek din zyada" palat hai, jo step 2 ke hisaab se sabse acche `(k - 1)`-plan ko sabse acche `k`-plan me badalta hai.

`k` par induction se, `k` steps ke baad jod `k` dinon ka sabse accha jod hai.

> **Note:** Contest me tumhe ye proof dobara banana nahi padta. Tumhe pattern chahiye: "`k + 1` ka sabse accha plan `k` ke sabse acche plan se ek simple badlaav se alag hai, aur heap har simple badlaav ko uski keemat ke saath rakhta hai." Jab kisi samasya ke baare me ye vaakya bol sako, to tickets wala regret greedy shayad chalega.

### "Maujood nahi" ke liye value chunna

Code `NONE`, ek bahut bada negative number, use karta hai us padosi ke liye jo maujood nahi aur us ticket ke liye jo offer nahi hona chahiye. Ise chunte waqt do baatein maayne rakhti hain. Pehli, ye har asli value se bahut neeche ho: asli values, jude wale bhi, yahan lagbhag `-5·10^10` aur `5·10^10` ke beech rehti hain, to `-10^18` (ya `LLONG_MIN / 4`) surakshit hai. Doosri, iske saath kabhi hisaab mat karo: do `NONE` jodna, ya `NONE` minus koi value, C++ ya Java me overflow kar sakta hai. Code jodne se **pehle** `lv > NONE and rv > NONE` jaanchta hai. JavaScript me `-1e18` bhi theek hai, kyunki jaanch pehle aati hai aur koi jod use shaamil nahi karta.

### Teen aur galat mod

**Gayab padosi ko 0 points maanna.** Kinare par `lv = val[l] if l >= 0 else 0` likhne ka lalach hota hai. Tab kinare ka din `0 + right - val[i]` keemat ka juda din chhodta hai, jo aksar negative hai, to bekhatar lagta hai. Par jab `k` sabse bada ho, greedy negative options lene ko **majboor** hota hai, aur ye nakli option jeet sakta hai. Use lene ka matlab "`i` hatao, sirf daayan padosi lo": dinon ki ginti wahi, par code ek zyada ginta hai. `4 3 4 9 2` par `k = 3` ke saath sahi jawab 10 hai (din 0, 2, 4, akela plan), par kinaron par 0 wala code 12 print karta hai, ek jod jahan koi valid plan nahi pahunchta. **Seekh: ticket tabhi offer karo jab wo badlaav mumkin ho jiske liye wo khada hai.**

**Lazy deletion bhool jaana.** Jab din 1 aur 3 jude din 2 me nigle jaate hain, to unki purani entries abhi bhi heap me hain. Agar code `alive` jaanche bina top pop karta hai, to wo baad me din 3 ko "chun" sakta hai, ek din jo line me ab hai hi nahi. Pehle sample par ye 17 ki jagah 22 deta hai. **Seekh: lazy deletion ke saath har pop ko jaanchna chahiye ki entry abhi bhi abhi ki sthiti batati hai.**

**`n · k` kaam wala DP.** Ye sahi hai, aur chhote tests par greedy ko jaanchne ka sabse accha tareeka hai. `10^5` dinon par `k = 5·10^4` ke saath ye `5·10^9` steps leta hai. Ye is samasya ka slow idea hai, aur bade tests aise bane hain ki iska samay khatam ho jaaye.

Humne greedy ko saare valid plans par exhaustive search ke khilaaf hazaaron random seasons par jaancha (10 din tak, `k` ki saari values, points 3, 10 ya 1000 tak taaki ties aam hon), aur DP ke khilaaf bhi. Sab milte hain. Upar ka har galat mod kuch sau seasons me alag ho jaata hai, aur kinare wali galti sirf tab dikhti hai jab `k` sabse bada ho, isiliye hamare tests wo value aksar use karte hain.

Apne regret greedy ko kaise test karo? Teen aadatein madad karti hain. Pehli, slow par pakka sahi tareeka (yahan DP) likho aur bahut saare chhote random inputs par milao. Doosri, random values **chhoti** rakho, jaise 1 se 3, taaki ties aksar hon: heap code ties par hi tootta hai. Teesri, parameters ko unki seema tak dhakelo: yahan `k` barabar `(n + 1) / 2`, jahan majboor chaalein aur kinare ke niyam dikhte hain. Jo greedy in teeno tarah ke tests paas kare wo bahut sambhavtah sahi hai, aur agar fail ho, to fail hone wala case itna chhota hai ki haath se chalaya ja sake.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya heap `(value, day)` ka **max-heap** hai? Haan. Python me hum `heapq` me `(-value, day)` push karte hain.
- Top use karne se pehle kya hum mare dinon ki entries aur purani value wali entries chhodte hain? Haan.
- Jab padosi gayab ho, kya juda value `NONE` hai, 0 nahi? Haan, aur tab din list se hat jaata hai.
- Jodne ke baad kya bahar ke padosi beech wale din ki taraf ishaara karte hain? Haan, `right[left[i]]` aur `left[right[i]]` dono theek hote hain.
- Kya jod 64-bit hai? Haan, `long long` / `long`.
- Kya `NONE` har asli value se bahut neeche hai, par itna nahi ki `lv + rv` overflow kare? Hum values tabhi jodte hain jab jaanch lein ki wo `NONE` nahi, to overflow nahi.

[[code-tabs]]

C me priority queue nahi, to C version `(value, day)` jodiyon ka chhota max-heap likhta hai. JavaScript version ek chhoti heap class likhta hai; saare jod `2^53` se neeche rehte hain, to simple `Number` values exact hain. Java ek `PriorityQueue<long[]>` use karta hai jiska comparator badi value pehle rakhta hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har take heap ka sabse accha option jod me jodta hai, aur har merge do padosiyon se naye undo ticket ki value nikaalta hai.

[[visual:nets-dry-run]]

Frames padhte waqt do cheezein dekho. Take frame par jaancho ki jodi gayi value us pal line me sabse badi hai, jude din bhi shaamil. Merge frame par nayi value haath se jaancho: wo baayen padosi ki value plus daayen padosi ki value minus abhi li gayi value hai, ya kinare par "maujood nahi". Aakhri take frame ke baad ka jod jawab hai.

### Time complexity kya hai?

`k` steps hain. Har step kuch purani entries aur ek zinda entry pop karta hai, aur zyada se zyada ek nayi entry push karta hai. Har entry ek baar push aur zyada se zyada ek baar pop hoti hai, aur kul zyada se zyada `n + k` entries hain. To Time complexity `O((n + k) log n)` hai, jo har season ke liye `O(n log n)` aur file par `O(N log N)` hai, jahan `N ≤ 10^5`.

### Space complexity kya hai?

Arrays `val`, `left`, `right`, `alive` aur heap: `O(n)`.

### Dilchasp observations

- Greedy raaste me **har** `j = 1, 2, ..., k` ka sabse accha jod nikaalta hai: step `j` ke baad `total` `j` dinon ka jawab hai. To ek run `k` ki saari values ka jawab deta hai.
- Steps ki kamaai kabhi nahi badhti: step 1 sabse zyada jodta hai, step 2 step 1 se zyada nahi, aur aage bhi. Pehle sample me kamaai 9, 4, 4 hai. Yahi "ghatti kamaai" ka aakaar yahan regret greedy ko mumkin banata hai.
- Tum ye kamaai DP se jaanch sakte ho: pehle sample me 1, 2 aur 3 dinon ke sabse acche jod 9, 13 aur 17 hain. Farak 9, 4 aur 4 hain, kabhi badhte nahi. Agar kabhi aisi samasya mile jahan ye farak **badh** sakte hain, to ek-ek step wala greedy wahan kaam nahi kar sakta.
- Juda din phir se jud sakta hai, aur uski value 0 ya negative ho sakti hai. `k` sabse bada ho to aakhri steps aksar aise options lete hain: wo majboori hain, chunaav nahi.
- Jawab kabhi is par nirbhar nahi ki do barabar options me se pehle kaunsa liya: doosra heap me rehta hai.
- Har step line se do din hatata hai: liye gaye din ke do padosi, ya kinare par ek padosi aur din khud (sirf bina kisi padosi wala din ek hi hatata hai). To line har step lagbhag do din chhoti hoti hai, aur `k = (n + 1) / 2` ke saath theek aakhir me khatam hoti hai. Ye dekhne ka ek aur tareeka hai ki us case me plan majboor hai: kisi aur chunaav ki koi gunjaaish nahi bachti.
- Tareeke ko values ka integer ya positive hona nahi chahiye. Ye unhe sirf jodta, ghatata aur heap me compare karta hai.
- Proof sabse acche `(k - 1)`-plan aur sabse acche `k`-plan ko compare karke unke beech ek baari-baari wala hissa dhoondhta hai. Yahi "baari-baari wala hissa" idea aage matching samasyaon me **augmenting path** naam se aata hai.

### Doosra haath ka run: majboor case

Kinare ka niyam sabse zyada tab maayne rakhta hai jab `k` jitna bada ho sake. `4 3 4 9 2` lo `k = 3` ke saath.

```text
start:   0:4  1:3  2:4  3:9  4:2                 total 0
step 1:  take day 3 (9), total 9
         join 2, 3, 4 -> 4 + 2 - 9 = -3
         list: 0:4  1:3  3:-3*
step 2:  take day 0 (4), total 13
         day 0 is at the left edge: no joined day; day 1 is removed
         list: 3:-3*
step 3:  take day 3 (-3), total 10
         meaning: drop the 9, take days 2 and 4
```

Aakhri jod 10 hai, akela valid plan: din 0, 2 aur 4. Step 3 ne **negative** option liya kyunki wahi akela bacha tha. Jo code step 2 par nakli kinare ka ticket (keemat `0 + 3 - 4 = -1`) offer karta, wo step 3 par use le leta, aur `13 - 1 = 12` print karta.

### Aam galtiyan

- Sabse accha din lekar padosi block karna, bina undo: `1 3 4 3 1`, `k = 2` 6 ki jagah 5 deta hai.
- Gayab padosi ko 0 maanna: `4 3 4 9 2`, `k = 3` 12 deta hai, ek jod jahan koi plan nahi pahunchta.
- Lazy deletion nahi: aisa din chunna jo pehle hi jude din me nigla ja chuka.
- Join ke baad bahar ke padosiyon ko dobara link karna bhool jaana, to baad ke joins galat padosi use karte hain.
- Jod ya values 32-bit `int` me rakhna: jod `5·10^10` tak ja sakta hai.
- Bade tests par `O(n · k)` DP: sahi par bahut slow.
- Galti se min-heap use karna (C++ me `priority_queue` pehle se max-heap hai; Java me `PriorityQueue` min-heap hai aur use comparator chahiye).

### Tests har galti ko kaise pakadte hain

`x, y, x` groups se bane seasons, `x < y < 2x` ke saath, beech wale din ko sabse accha dikhate hain aur dono kinare saath me jeette hain, jo bina undo wale greedy ko pakadta hai. Sabse bade `k` aur kinaron se ek step andar badi values wale seasons majboor negative options laate hain, jo kinare-0 galti pakadta hai. `n = 10^5` aur `k = 5·10^4` wale bade seasons `n · k` DP ko rokte hain. `k = 5·10^4` ke saath `10^6` ke paas values jod ko `2^31` se aage le jaati hain. Aur bina lazy deletion ka koi bhi code pehle sample par hi galat ho jaata hai.

### Edge cases jo hamare tests jaanchte hain

Inme se har ek isliye chuna gaya kyunki ye kam se kam ek mumkin galti todta hai: akela din un loops ko todta hai jo do padosi ki ummeed karte hain, aur sabse bada `k` us code ko todta hai jo kinaron par tickets offer karta hai.


`n = 1`; `n = 2` ke saath `k = 1`; `k = 1` (bas sabse accha din); odd aur even `n` par `k = (n + 1) / 2`; saare din barabar; sabse accha din din 0 par aur din `n - 1` par; zigzag seasons jahan har doosra din bada hai; aur `10^6` ke paas values wale `10^5` dinon ke seasons.

### Interview follow-ups

- "Din ek circle banate hain: din 0 aur din `n - 1` padosi hain." Wahi greedy chalta hai, aur aur bhi simple hai: koi kinara nahi, to har din ke hamesha do padosi hain aur har ticket offer hota hai. Bas `k ≤ n / 2` hona chahiye.
- "**Zyada se zyada** `k` din chuno." Jab heap ka sabse accha option positive na rahe, jaldi ruk jao.
- "Do chune dinon ke beech kam se kam `d` din ka farak ho, `d ≥ 3` ke liye." Jude din ki trick seedhe kaam nahi karti; DP ya ek penalty par binary search (kabhi "Aliens trick" kehte hain) aam tool hai.
- "Chune din print karo." Har jude din ke liye wo hissa rakho jiske liye wo khada hai, aur ticket use hone par hissa palto; ya chhote inputs par DP se plan dobara banao.
- "Points negative ho sakte hain." Greedy phir bhi theek `k` dinon ka sabse accha plan dhoondhta hai; jab majboori ho to negative options leta hai.
- "1 se `(n + 1) / 2` tak har `k` ka jawab do." Greedy ek baar sabse bade `k` ke saath chalao aur har step ke baad chalta jod print karo: saare jawab saath me `O(n log n)`, jabki DP ko `O(n^2)` chahiye.
- "Har chune din ke baad aaram ka din ho, par lagaatar do aaram ke din bhi theek hain." Ye hamari samasya hai. "Har practice ke baad kam se kam do aaram ke din" upar wala doori-3 version hai, aur jude din ki trick wahan nahi chalti.

**Reflection: jab greedy chunaav apne padosi block kare, to use wapas aane ka raasta do: "is chunaav ko undo karke padosi lo" ko naye option ki tarah keemat do, usi heap me rakho, aur heap ko tay karne do; har step ek chuna item zyada, aur har baar sabse accha badlaav, proof ko bas itna hi chahiye.**
