## Samasya

**Stalls `1..n` ek line me khade hain, joy `a[i]` ke saath (kuch negative). Rinku stalls `i1 < i2 < ... < im` visit karta hai (kam se kam ek), har gap `i(s+1) − i(s) ≤ k` ke saath, aur walk ka kharch pehle visit kiye stall se aakhri tak har stall ki doori par `c` hai. Sabse bada `a[i1] + ... + a[im] − c · (im − i1)` print karo. `10^5` stalls tak hain, aur jawab `10^10` tak ja sakta hai.**

```text
Input                       Output
7 2 1                       6
4 -2 -6 5 -1 3 -4
```

Stall 4 (joy 5) aur stall 6 (joy 3) visit karo, stall 5 ke paas se nikal kar. Joy 8 hai, walk 2 stalls ki doori tay karti hai, to total `8 − 2 = 6` hai. Achha stall 1 laayak nahi: zyada se zyada 2 ke gaps me stall 1 se stall 4 tak jaane ke liye Rinku ko stall 2 ya stall 3 par rukna padega, aur dono chot dete hain. Stall 7 bhi nahi: uski joy `-4` aur chalne ka ek aur step sirf total ghataate hain. Sabse achhi walk line ke beech me hai, jo aam baat hai: sabse achhi walk kahin bhi shuru aur khatam ho sakti hai, aur kahan, ye dhoondhna samasya ka hissa hai.

## Samasya samjho

Seedhe code par mat koodo. Ye "kuch positions chuno" wali samasya hai jisme do niyam aapas me bandhe hain, aur pehla kaam ye dekhna hai ki kaun se chunaav sach me maayne rakhte hain.

> **Note:** Interview me kisi bhi "subsequence chuno" samasya me poochho: "kya kam se kam ek chunna zaroori hai?", "kya kahin bhi shuru aur kahin bhi ruk sakte hain?" aur "kharch har step ka hai ya doori ka?". Yahan jawab haan, haan, aur doori ka hain; har ek recurrence badalta hai.

Statement ko uske **key parts** me todte hain:

- Rinku stalls **chunta** hai; jin stalls ke paas se guzarta hai sabko visit karna zaroori nahi.
- Chune gaye stalls **baayen se daayen** chalte hain, **zyada se zyada `k` ke gaps** ke saath: `k = 1` ka matlab koi chhodna nahi.
- Wo **kahin bhi shuru** aur **kahin bhi ruk** sakta hai.
- Use **kam se kam ek** stall visit karna hai.
- **Chalne ka kharch** pehle aur aakhri chune stall ki doori ka `c` guna hai. Beech me chhode gaye stalls ka chalna bhi lagta hai.
- Hum **sabse bada total** print karte hain, jo negative ho sakta hai.

Koi bhi logic likhne se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def best_walk(a, k, c):
    # a: joy of each stall, in order (index 0 is stall 1)
    # k: the largest allowed gap between two stalls visited one after the other
    # c: walking cost per stall of distance
    # return: the largest a[i1] + ... + a[im] - c * (im - i1) over all valid choices
    ...
```

### Input ke baare me sawaal

- Kitne stalls? **1 se `10^5` tak.**
- `k` kya hai? **1 se `n` tak.** `k = n` par gap ka niyam gayab ho jaata hai.
- `c` kya hai? **0 se `10^5` tak.** `c = 0` par chalna muft hai.
- Kya joys? **`-10^5` se `10^5`.**

### Tareeke ke baare me sawaal

- Kya stalls ka har chunaav try kar sakte hain? **Nahi.** `2^n − 1` non-empty chunaav hain.
- Kya stalls sort kar sakte hain? **Nahi.** Unka order gaps aur chalna dono tay karta hai.
- Kya "aakhri faisla" wala structure hai? **Haan.** Walk kisi stall par khatam hoti hai; usse pehle wo ek chhoti walk thi jo zyada se zyada `k` peeche ke stall par khatam hui. Ye dynamic programming jaisa lagta hai.

### Output ke baare me sawaal

- Kitna bada? `10^5` stalls, har ek ki joy `10^5` aur `c = 0` par total `10^10` hai, `2^31` se paar. Jawab ko **64 bits** chahiye, aur hamare tareeke ki helper values ko bhi (dekhenge ki wo lagbhag `2 · 10^10` tak jaati hain).
- Kya jawab negative ho sakta hai? **Haan**, jab har stall bura ho. Tab ye sabse achha akela stall hai.

### Kaam ke order ke baare me sawaal

- Kya stall-dar-stall, baayen se daayen tay kar sakte hain? **Haan.** Jab hum stall `i` par pahunchte hain, uske baayen sab tay ho chuka hai, aur `i` par khatam hone wali walks sirf usse pehle ke `k` stalls par khatam hone wali walks par nirbhar hain.
- Kya walk ka poora itihaas chahiye? **Nahi.** Sirf uska total aur wo kahan khatam hoti hai. Yahi DP ko chhota banata hai.

### Kahani ko numbers me badlo

Tareeka dhoondhne se pehle, pehle sample par (`k = 2`, `c = 1`, joys `4 -2 -6 5 -1 3 -4`) kuch walks ka total haath se, dheere se nikalna madad karta hai:

```text
walk          gaps ok?   joy                  walking        total
1             yes        4                    0              4
1 -> 2        yes        4 - 2 = 2            1              1
1 -> 3        yes        4 - 6 = -2           2              -4
1 -> 3 -> 4   yes        4 - 6 + 5 = 3        3              0
1 -> 4        no (gap 3)
4 -> 6        yes        5 + 3 = 8            2              6
4 -> 5 -> 6   yes        5 - 1 + 3 = 7        2              5
4 -> 6 -> 7   yes        5 + 3 - 4 = 4        3              1
6             yes        3                    0              3
```

Do baatein saamne aati hain. Bure stall (stall 5) ko chhodna joy ke hisaab se muft hai, par chalna phir bhi lagta hai: `4 -> 6` aur `4 -> 5 -> 6` dono chalne ke 2 dete hain. Aur ant me stall jodna ek sauda hai: stall 7 `-4` joy aur 1 chalna jodta hai, to yahan kabhi laayak nahi. Tareeke ko ye saude har stall ke liye karne hain, aur table pehle se ishaara deti hai kaise: har stall ke liye wahan khatam hone wali sabse achhi walk yaad rakho.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a = 5, k = 1, c = 0            ->  5
a = -100000, k = 1, c = 100000 ->  -100000    (one stall: no walking cost)
```

**Kyun ye example?** Ek stall ki walk me chalna nahi hota. Kharch sirf pehle aur aakhri stall ke beech lagta hai, to akela stall use kabhi nahi chukata, `c` kitna bhi bada ho.

```text
a = -5 -2 -7 -3, k = 3, c = 0  ->  -2
```

**Kyun ye example?** Har stall bura hai, par kam se kam ek visit karna hai. Jawab sabse kam bura stall hai. Jo solution apna jawab 0 se shuru karta hai wo 0 print karta hai.

```text
a = 3 -1 3 -1 3, c = 0
k = 1:  must visit everything between: 3 - 1 + 3 - 1 + 3 = 7
k = 2:  skip the -1s: 3 + 3 + 3 = 9
```

**Kyun ye example?** Wahi stalls, aur gap ka niyam tay karta hai ki bure stalls chhode ja sakte hain ya nahi.

```text
a = 10 0 0 0 10, k = 4
c = 5:  both tens: 20 - 5 * 4 = 0, worse than one ten alone   -> 10
c = 2:  both tens: 20 - 2 * 4 = 12                            -> 12
```

**Kyun ye example?** Chalne ka kharch do achhe stalls ko saath me ek akele se bura bana sakta hai. Sabse achhi yojana `c` par nirbhar hai.

```text
a = 20 3 10, k = 2, c = 5
walk 1 -> 3:       20 + 10 - 5 * 2 = 20
walk 1 -> 2 -> 3:  20 + 3 + 10 - 5 * 2 = 23
walk 2 -> 3:       3 + 10 - 5 = 8
answer 23
```

**Kyun ye example?** Isme is samasya ka jaal chhupa hai. **Stall 2 par khatam** hone wali sabse achhi walk `1 -> 2` hai, total `20 + 3 − 5 = 18`. Stall 1 par khatam hone wali sabse achhi walk bas `20` hai. Stall 1 ka total **bada** hai, par stall 1 se stall 3 tak aage jaane me `5 · 2 = 10` lagta hai, jabki stall 2 se sirf 5. To stall 3 ke liye stall 2 se aane wali walk behtar hai: `18 − 5 = 13` banaam `20 − 10 = 10`. Sabse bada total hamesha aage badhne ke liye sabse achha nahi.

Jo dikha use likh lete hain:

- Chalne ka kharch `c · (im − i1)` walk ke steps par `c · (gap)` ke jod ke barabar hai. To hum **walk ka kharch step-dar-step** chuka sakte hain: stall `j` se stall `i` jaane me `c · (i − j)` lagta hai.
- Stall `i` par khatam hone wali walk ya to **sirf stall `i`** hai, ya `i − k .. i − 1` me kisi `j` par khatam hone wali walk, ek step badha kar `i` tak.
- Agar `j` par khatam hone wali sabse achhi walk step ke kharch se kam ki hai, to `i` par **naye sire se shuru** karna behtar hai.

Pehli baat ek walk par check karte hain, kyunki poora tareeka isi par tika hai. `c = 1` ke saath walk `1 -> 2 -> 4` lo. Kahani ka niyam `c · (4 − 1) = 3` leta hai. Step-dar-step chukana `c · (2 − 1) + c · (4 − 2) = 1 + 2 = 3` leta hai. Barabar, aur hamesha barabar, kyunki walk ke gaps milkar uske pehle se aakhri stall ki doori banate hain. Step-dar-step chukana hi hume walk ko ek-ek stall **banane** aur har pal uska total jaanne deta hai, ant tak chalna ghataane ka intezaar kiye bina.

Doosri baat batati hai ki walks **bante** kaise hain: do ya zyada stalls wali har walk ek chhoti walk plus ek aakhri step hai. Chhoti walk aakhri se theek pehle wale stall par khatam hoti hai, aur gap ka niyam kehta hai ki wo stall zyada se zyada `k` peeche hai. To agar hume baayen ke har stall `j` ke liye `j` par khatam hone wali sabse achhi walk pata hai, to har allowed `j` ek baar try karke `i` par khatam hone wali sabse achhi walk mil jaati hai. Walks chhoti walks se banti hain, aur `i` par khatam hone wali sabse achhi pehle khatam hone wali sabse achhi walks se banti hai: yahi wo **optimal substructure** hai jo dynamic programming ko chahiye.

Teesri baat naya shuru karna hai. `j` par khatam hone wali walk ka total negative ho sakta hai: shayad wo ek bure stall se zyada kuch na kar paayi. Use `i` tak badhana wo ghaata saath ghaseetna hai. `i` par nayi walk shuru karna use chhod deta hai. To har `i` ke liye hum "baayen se aane ka sabse achha tareeka" ko "kahin se nahi aana" se compare karte hain, aur "kahin se nahi" ki keemat 0 hai.

To `best[i]` ko stall `i` par **khatam** hone wali walk ka sabse bada total maano:

```text
best[i] = a[i] + max(0, max over j in [i - k, i - 1] of (best[j] - c * (i - j)))
answer  = max over i of best[i]
```

`0` "`i` par naye sire se shuru" wala chunaav hai. Jawab saare **end** stalls par best hai, kyunki walk kahin bhi ruk sakti hai.

### Brute force

Khud recurrence, window par ek loop ke saath:

```python
def best_walk(a, k, c):
    best = []
    for i in range(len(a)):
        carry = 0
        for j in range(max(0, i - k), i):
            carry = max(carry, best[j] - c * (i - j))
        best.append(a[i] + carry)
    return max(best)
```

Ye saare `2^n − 1` chunaav try karne se kahin behtar hai, par ye **`O(n · k)`** hai: `n = 10^5` aur `k = 5 · 10^4` par lagbhag `3.75 · 10^9` steps. Bahut dheema. Hamare anti tests me `k` das hazaaron me hai.

Kya tez ho sakta hai? Andar wala loop **pichhli `k` positions par kisi cheez ka maximum** maangta hai. Ye sliding window maximum hai, lesson ka tool, **agar** wo "cheez" har `j` ke liye fixed value hoti. Bilkul nahi hai: `best[j] − c · (i − j)` `i` par bhi nirbhar hai. Phir bhi dibbe dekhte hain:

- Candidates ki ek **heap**: candidate ki value `i` ke saath badalti hai, to us par keyed heap har step ke baad purani ho jaayegi. Par saari values har step me barabar `c` girti hain, to unka **order** wahi rehta hai... yahi ishaara chahiye.
- Aisi value par **monotonic deque** jo `i` par nirbhar na ho: `O(n)`. Aisi value dhoondhte hain.

**Galat mod.** `max(0, ...)` chhod do, aur jab bhi koi `j` pahunch me ho to `best[i] = a[i] + max over j of (best[j] − c · (i − j))` likho. Ye har walk ko majboor karta hai ki ho sake to baayen se aaye. Pehle sample me stall 4 par try karo (index 3, `k = 2`, `c = 1`): pahunch me stalls 2 aur 3 hain `best = 1` aur `-4` ke saath, jo `1 − 2 = -1` aur `-4 − 1 = -5` dete hain. Majboor version `-1` leta hai, to stall 4 par `best` `5 − 1 = 4` hai. Par naye sire se shuru karna 5 deta hai. Majboor version 6 ki jagah 5 par khatam hota hai. **Seekh: jab ateet sirf nuksaan kar sakta hai, to DP ko use nazarandaaz karne ki chhoot honi chahiye. "Yahin se shuru" ka option naye sire se shuru karne ki value ke saath ek `max` hai, yahan 0.**

**Doosra galat mod.** "Pichhle `k` stalls ka `best[j]` se ordered ek deque rakho, aur front use karo, chalne ka kharch ghata kar." `k = 2` aur `c = 5` ke saath `20 3 10` lo. Stall 3 par `best` se ordered deque stall 1 (`best = 20`) ko stall 2 (`best = 18`) ke aage rakhta hai. Front use karne par: `20 − 5 · 2 = 10`. Par stall 2 `18 − 5 = 13` deta hai. Jawab 23 ki jagah 20 aata hai. **Seekh: deque us value ka max deta hai jo window khisakne par fixed rahe. `best[j]` fixed hai, par hum `best[j]` ko maximise nahi karte; hum `best[j]` minus ek kharch maximise karte hain jo doori ke saath badhta hai.**

### Optimal

Kharch ko aise todte hain ki `j` par nirbhar hissa ab `i` par nirbhar na ho:

```text
best[j] - c * (i - j)  =  (best[j] + c * j)  -  c * i
```

`key[j] = best[j] + c · j` kaho. Fixed `i` ke liye `c · i` har `j` ke liye same hai, to **sabse badi `key[j]` wala `j` `i` ke liye sabse achha `j` hai**. Aur `key[j]` ek baar nikalti hai, jab `best[j]` pata ho, aur kabhi nahi badalti. To andar wala loop "window `i − k .. i − 1` par `key[j]` ka maximum" hai: fixed values ka sliding window maximum.

Shabdon me: har candidate `j` ant me same `c · i` chukayega, to ek candidate ko doosre se behtar banane wali cheez `key[j]` hai, us saajhe kharch se pehle wo kya laata hai. `i` ke paas wale candidate ko bada `c · j` milta hai, jo theek utna chalna hai jitna wo bachata hai.

`i` badhne par candidates ka order kyun nahi badalta? Do candidates `j1` aur `j2` ke liye `i` par unki values ka fark hai

```text
(best[j1] - c * (i - j1)) - (best[j2] - c * (i - j2))  =  key[j1] - key[j2]
```

jo `i` par nirbhar nahi. Har candidate har step me theek `c` khota hai, to sab saath girte hain, aur jo aage hai wo aage rehta hai. Yahi deque ko surakshit banata hai.

Deque window ke **indices** `j` rakhta hai, in niyamon ke saath:

- indices order me, sabse purana front par;
- unki **keys** front se back tak **girti** hain;
- **front** ki key window me sabse badi hai.

Har stall `i` ke liye chaar steps:

1. **Front: pahunch se bahar stalls hatao.** Jab tak front `< i − k` hai, use pop karo.
2. **Aane ka sabse achha tareeka padho.** Agar deque khaali nahi, `carry = max(0, key[front] − c · i)`; warna `carry = 0`.
3. **Nikalo.** `best[i] = a[i] + carry`, aur jawab ko `best[i]` se update karo.
4. **Back: `i` ko candidate ki tarah jodo.** `key[i] = best[i] + c · i` nikalo; back se har wo index pop karo jiski key `≤ key[i]` hai; `i` push karo.

Back par `≤` par pop kyun kar sakte hain? `key[j] ≤ key[i]` wala index `j` `i` se purana hai, to wo window se `i` se **pehle** nikalta hai, aur jab tak dono window me hain `i` kam se kam utna achha hai. To `j` dobara kabhi best nahi banega, lesson jaisa hi tark.

Front check `< i − k` kyun? Gap ka niyam kehta hai `i − j ≤ k`, to `j ≥ i − k` allowed hai aur `j < i − k` nahi.

Pehla sample chalate hain, `k = 2`, `c = 1`, `a = 4 -2 -6 5 -1 3 -4`. Indices 0 se. Deque front se back tak `index(key)` me likha hai.

```text
i  a[i]  deque at the start   front key - c*i   carry  best[i]  ans  key[i]  deque after
0  4     empty                -                 0      4        4    4       0(4)
1  -2    0(4)                 4 - 1 = 3         3      1        4    2       0(4) 1(2)
2  -6    0(4) 1(2)            4 - 2 = 2         2      -4       4    -2      0(4) 1(2) 2(-2)
3  5     drop 0 -> 1(2) 2(-2) 2 - 3 = -1        0      5        5    8       3(8)
4  -1    3(8)                 8 - 4 = 4         4      3        5    7       3(8) 4(7)
5  3     3(8) 4(7)            8 - 5 = 3         3      6        6    11      5(11)
6  -4    5(11)                11 - 6 = 5        5      1        6    7       5(11) 6(7)
```

Jawab 6 hai. Row 3 dekho: index 0 hatta hai kyunki `0 < 3 − 2`, aane ka sabse achha tareeka `-1` ka hai, to stall 4 `carry = 0` ke saath naye sire se shuru karta hai. Uski key 8 peeche ki har key se badi hai, to sab pop ho jaati hain: koi walk ab kabhi stall 2 ya 3 se aana pasand nahi karegi. Row 5: stall 6 stall 4 (`key 8`) se aata hai, stall 5 chhod kar; `8 − 5 = 3`, to `best = 3 + 3 = 6`. Ye walk `4 -> 6` hai: joy 8, chalna 2.

Doosra sample, `-5 -2 -7 -3` aur `k = 3`, `c = 0`: har `carry` `max(0, negative) = 0` hai, to `best[i] = a[i]`, aur jawab sabse bada akela stall `-2` hai. `max(0, ...)` hi bure ateet ko stall ko aur bura banane se rokta hai.

Ab doosre galat mod ka jaal, `20 3 10`, `k = 2`, `c = 5`:

```text
i  a[i]  deque at the start   front key - c*i   carry  best[i]  ans  key[i]  deque after
0  20    empty                -                 0      20       20   20      0(20)
1  3     0(20)                20 - 5 = 15       15     18       20   23      1(23)
2  10    1(23)                23 - 10 = 13      13     23       23   33      2(33)
```

Row 1 par stall 2 ki key `18 + 5 = 23` hai, stall 1 ki key 20 se badi, to stall 1 pop hota hai. `best` se order karne par stall 1 (20) stall 2 (18) ke aage rehta aur galat jawab deta.

**DP sahi kyun hai?** Stall `i` par khatam hone wali koi bhi valid walk lo. Agar wo sirf stall `i` hai, to uska total `a[i] ≤ best[i]` hai. Warna uska pichhla stall `i − k .. i − 1` me koi `j` hai, aur `j` tak ka hissa `j` par khatam hone wali valid walk hai, zyada se zyada `best[j]` total ke saath. `j` se `i` ka step chukana aur `a[i]` jodna zyada se zyada `a[i] + best[j] − c · (i − j) ≤ best[i]` deta hai. To `best[i]` `i` par khatam hone wali har walk jitna kam se kam achha hai. Aur `best[i]` ek asli walk se milta hai: ek-stall walk ya chune gaye `j` tak ki sabse achhi walk, badha kar. To `best[i]` theek `i` par khatam hone wali sabse achhi walk hai, aur jawab, saare `i` par max, poori sabse achhi walk hai.

**Front hamesha aane ke liye sabse achha stall kyun hai?** Har deque problem ki tarah, ye likhte hain ki stall `i` ke step 4 ke baad, stall `i + 1` ki taraf dekhte hue, deque kya vaada nibhaata hai:

1. Deque ka har index `i + 1` ke baayen ka stall hai; jo `k` se zyada peeche hain wo kuch padhne se pehle step 1 hata deta hai.
2. Keys front se back tak strictly girti hain.
3. Window ka har stall jo deque me **nahi** hai, use back par ek naye stall ne pop kiya jiski key kam se kam utni badi hai, aur wo naya stall abhi window me hai (wo naya hai, to baad me nikalta hai).

Hissa 3 hi maayne rakhta hai: pop hue stall ka deque me hamesha ek "replacement" hai jo har aane wale stall ke liye kam se kam utna achha hai, kyunki `i` badhne par candidates ka order kabhi nahi badalta. To window ki sabse badi key deque me hai, aur hisse 2 se wo front par hai. Tab step 2 theek `max over j of (best[j] − c · (i − j))` padhta hai.

**Keys milne ke baad heap bhi chalti hai.** Kyunki `key[j]` kabhi nahi badalti, `(key[j], j)` ki ek max-heap bhi sahi hai: top padhne se pehle, jab tak uska index `< i − k` hai, use pop karo. Jo stalls pahunch se bahar hain par top par nahi, wo upar aane tak heap me rehte hain, jo nuksaan nahi karta. Iski keemat `O(n log n)` hai, `10^5` stalls ke liye theek, aur jab dabaav me deque ka back-pop niyam yaad na aaye to achha backup. Dhyaan do ki heap aur deque dono kisne sambhav banaye: key ne. Bantwaare `best[j] − c · (i − j) = key[j] − c · i` ke bina heap me rakhi values har step purani ho jaati. Unka order bachta, par hamare paas rakhne ko koi sachcha number na hota; key theek wahi number hai. To is samasya ka asli idea bantwaara hai; deque bas us bantwaare ki di cheez ke liye sabse tez dabba hai.

**Ise dekhne ka ek aur tareeka: max-queue.** Lesson ne ek **max-queue** banayi thi: ek queue jo back par push, front se pop, aur apna maximum bata sakti hai, sab amortized `O(1)` me. Hamari window theek aisi keys ki queue hai: har step `key[i]` push karta hai aur, window bharne ke baad, sabse purani key pop karta hai. Max-queue ke saath DP padhta hai "carry = max(0, queue.max() − c · i)". Upar wala deque us max-queue ko banane ka aam tareeka hai, haari hui keys ko push ke waqt pop karke. Ise "apna max jaanne wali queue" sochne se saaf hota hai ki yahan DP me kuch khaas nahi: jab bhi recurrence ko pichhli `k` fixed values ka max chahiye, max-queue use deti hai.

**Jawab saare ends par max kyun hai.** `best[n − 1]`, aakhri stall par khatam hone wali sabse achhi walk, print karna lalchaata hai, jaise Rinku ko door wale sire tak chalna hi ho. Nahi chalna. Pehle sample me aakhri stall ka `best` 1 hai, jabki jawab 6 stall 6 par khatam hota hai. Aur jab aakhri stall bura ho, to wahan khatam hone wali walk uski keemat chukati hai. Har `best[i]` ek sambhav jawab hai, to hum chalte-chalte running maximum rakhte hain.

**Kitne steps?** Har index ek baar push aur zyada se zyada ek baar pop hota hai, front par (bahut door) ya back par (haara). Baaki har stall par `O(1)` hai. To poora DP **`O(n)`** hai.

Pseudocode:

```text
deque = empty, ans = none
for i = 0 .. n - 1:
    while deque not empty and front < i - k: pop front
    carry = 0
    if deque not empty: carry = max(0, best[front] + c * front - c * i)
    best[i] = a[i] + carry
    ans = max(ans, best[i])            (ans starts as "none", not 0)
    key = best[i] + c * i
    while deque not empty and best[back] + c * back <= key: pop back
    push i
return ans
```

## Code likho

Likhne se pehle kuch sanity checks:

- Kya `best` 64-bit hai, aur kya key `best[j] + c · j` 64 bits me nikalti hai? Haan. `c` `10^5` tak aur `j` `10^5` tak hone se akela `c · j` `10^10` tak pahunchta hai, to guna bhi 64 bits me hona chahiye: Java aur C++ me reference `c` ko `long` rakhta hai, to `c * dq[head]` 64-bit guna hai.
- Kya front check `< i − k` use karta hai? Haan.
- Kya front check front padhne se pehle hai, aur kya deque khaali ho sakta hai? Haan; stall 1 ke liye wo khaali hai, aur `carry` 0 hai.
- Kya `carry` kam se kam 0 hai? Haan, `max(0, ...)` har stall ko naye sire se shuru karne ka haq deta hai.
- Kya `ans` "abhi kuch nahi" se shuru hota hai, 0 se nahi? Haan; C++, Java aur C me ye sabse chhoti 64-bit value se, aur JavaScript me `-Infinity` se shuru hota hai.
- Kya jawab saare `best[i]` ka max hai, `best[n − 1]` nahi? Haan; walk kahin bhi ruk sakti hai.
- Kya `i` `best[i]` nikalne ke **baad** push hota hai? Haan; `i` apna hi pichhla stall nahi ho sakta.

References **`head` aur `tail` wala `int[]` deque** rakhte hain, aur keys ko store karne ki jagah `best[]` se chalte-chalte nikalte hain, jo code ko formula ke paas rakhta hai. JavaScript me `best` array ek `Float64Array` hai: keys `2^53` se neeche rehti hain, to exact hain.

Kuch language notes. C me `c` `%lld` se ek `long long` me padha jaata hai, to `c * dq[head]` 64-bit guna hai bhale hi `dq[head]` `int` ho; agar `c` `int` hota, to guna 32 bits me hota aur chauda hone se pehle ghoom jaata. Java me bhi yahi niyam: `c` ek `long` parameter hai, aur `c * dq[head]` `long` ban jaata hai. Python me integers kabhi overflow nahi hote, to reference formula ko lagbhag shabdashah padhta hai; wahan sirf speed ka dhyaan hai, aur `collections.deque` har push aur pop `O(1)` rakhta hai. C++ reference `max(0LL, ...)` use karta hai: `long long` doosre argument ke saath `max(0, ...)` likhna compile nahi hota, kyunki `std::max` dono arguments same type ke chahta hai, jo ek chhota compile-time ishaara hai ki values 64-bit hain.

[[code-tabs]]

> **Note:** Chaar steps ka order maayne rakhta hai. Agar front padhne se pehle `i` push kar diya, to stall `i` apna hi pichhla stall ban sakta hai. Agar front padhne ke baad purane stalls hataye, to `k` se zyada peeche ka stall use ho sakta hai. Jab bhi ye pattern mile, steps ko "hatao, padho, nikalo, push karo" ke order me likho.

## Jaancho aur seekho

Pehla sample dekhte hain: har stall ke liye aane ka sabse achha tareeka (ya naya shuru), `best[i]`, aur ab tak ki sabse achhi walk.

[[visual:mela-walk-dry-run]]

### Time complexity kya hai?

Har stall `O(1)` kaam aur apne hisse ke push aur pop karta hai, aur har index ek baar push aur zyada se zyada ek baar pop hota hai. To Time complexity **`O(n)`** hai, saade DP ke `O(n · k)` aur har chunaav try karne ke `O(2^n)` ke muqable.

```text
method                     n = 10^5, k = 5 * 10^4
every choice of stalls     2^100000 choices
plain DP                   about 3.75 * 10^9 steps
DP + monotonic deque       about 4 * 10^5 steps
```

### Space complexity kya hai?

`best` aur deque ke liye `O(n)`. Deque me kabhi `k + 1` se zyada indices nahi hote. Hum `best` array hata bhi sakte the: deque ko sirf apne andar ke indices ka `best[j]` chahiye, to deque me har index ke saath key rakhna kaafi hota, aur jawab ek running maximum hai. Isse extra memory `O(k)` tak aa jaati hai. References poora array rakhte hain kyunki isse dry run samajhna aasaan hai, aur `10^5` numbers waise bhi bahut chhote hain.

Upar ka dry run padhne ka ek achha tareeka: har frame se pehle `carry` dhak do aur deque se andaaza lagao. Stall 4 par front stall 2 hai key 2 ke saath, aur `2 − 3 = -1`, to andaaza "naya shuru" hai. Stall 6 par front stall 4 hai key 8 ke saath, aur `8 − 5 = 3`. Agar tumhare andaaze frames se milte hain, to key wali trick samajh aa gayi.

Yahi DP `k = 1` ke saath `3 -1 3 -1 3` aur `c = 1` par, ye dekhne ke liye ki ye ek jaani-pehchaani recurrence me kaise simatta hai:

```text
i  a[i]  best[i - 1] - c      carry  best[i]
0  3     -                    0      3
1  -1    3 - 1 = 2            2      1
2  3     1 - 1 = 0            0      3
3  -1    3 - 1 = 2            2      1
4  3     1 - 1 = 0            0      3
answer 3
```

`k = 1` par window me sirf pichhla stall hai, to deque me zyada se zyada ek index hai, aur recurrence hai "pichhle stall se walk badhao agar toll ke baad bhi kuch keemat bachi ho, warna phir se shuru karo". Yahan toll har badhaav ka fayda kha jaata hai, to sabse achhi walk joy 3 wala ek akela stall hai. `c = 0` ke saath wahi table `3, 2, 5, 4, 7` aur jawab 7 deti hai, poori line.

### Dilchasp baatein

- `c = 0` par key bas `best[j]` hai, aur samasya lesson ke stone jumps wala saada "pichhle `k` me best" DP ban jaati hai, khule shuru aur ant ke saath. `c` hi key ko zaroori banata hai.
- Key wali trick isliye chalti hai kyunki kharch **doori me linear** hai. Agar chalne ka kharch `c · (i − j)^2` hota, to candidates ka order `i` ke saath badalta, aur deque kaafi na hota (uske liye doosre tools chahiye, baad ke stage se).
- `k = 1` par walk lagataar stalls ka ek block hai, aur `best[i] = a[i] + max(0, best[i − 1] − c)`: ek running "yahan khatam hone wala sabse achha block", har step par toll ke saath classic maximum-subarray recurrence.
- `k = n` par gap ka niyam gayab hai, aur deque front se kabhi kuch nahi hatata; phir bhi wo sirf sabse achhi keys wale stalls rakh kar time bachata hai.
- Jawab kam se kam `max(a)` hai, kyunki har akela stall ek walk hai. Kisi bhi output par ek jaldi ka check.
- Key `best[j] + c · j` ko aise padh sakte hain: `j` par khatam hone wali sabse achhi walk ka total, plus gate se `j` tak har stall ke liye `c` ka credit. Baad ka stall `i` har candidate se gate se gina same `c · i` leta hai, to credits tulna ko nyaayasangat banate hain: `i` ke paas wale candidate ke paas zyada credit hai, jo theek utna chalna hai jitna wo bachata hai.
- `max(0, ...)` ki wajah se hamesha `best[i] ≥ a[i]`. Agar debugging me `best` print karo aur `a[i]` se neeche ki value dikhe, to naya-shuru wala option gayab hai.

### Aam galtiyan

- `max(0, ...)` chhod dena: walks bure ateet se aane ko majboor hoti hain.
- Deque ko `best[j] + c · j` ki jagah `best[j]` se order karna: jab bhi `c > 0` ho aur purane stall ka total bada ho, galat.
- Jawab 0 se shuru karna: sirf bure stalls wale mele ko sabse achha (negative) akela stall print karna chahiye.
- `best[n − 1]` lautana: walk ko aakhri stall par khatam hona zaroori nahi.
- 32-bit integers use karna: total `10^10` tak pahunchta hai aur akeli key `c · j` `10^10` tak.
- Front ko `< i − k` ki jagah `≤ i − k` se hatana: theek `k` peeche ka stall allowed hai.
- `best[i]` nikalne se pehle stall `i` ko deque me push karna: uski key abhi pata nahi, aur kuch codes me wo apna hi pichhla stall ban jaata hai.
- `c * j` ko dono 32-bit `c` aur `j` ke saath nikalna: guna 64-bit variable tak pahunchne se pehle ghoom jaata hai.
- Har stall ke liye poori window scan karna: sahi, par `O(n · k)`.

Random testing se pehle, kisi bhi output par teen checks zyadatar galtiyan pakadte hain:

- Jawab **kam se kam `max(a)`** hai: har akela stall ek walk hai. Usse neeche ka matlab naya shuru ya "kam se kam ek stall" ka niyam toota hai.
- `c = 0` aur `k = n` par jawab saari positive joys ka jod hai agar koi ho, warna `max(a)`: muft chalne aur bina gap niyam ke Rinku theek achhe stalls visit karta hai.
- `k = 1` par jawab har step par toll `c` ke saath lagataar stalls ka sabse achha block hai; upar jaisa haath se run ise check karta hai.

**Tests galat solutions par kaise nishaana lagate hain.** **allneg** mode me sirf bure stalls hain, "0 se jawab" bug ke liye. **rare** mode me zyadatar bure stalls aur kabhi-kabhi bade achhe hain, to naya shuru maayne rakhta hai, majboor-chain bug ke liye. **decay** mode chalne ke kharch ke saath chhote stalls ke beech kuch bahut bade stalls rakhta hai: bada total wala purana stall aksar chhote total wale paas ke stall se aane ke liye buri jagah hai, "`best` se ordered" bug ke liye. **max** aur **allpos** modes `c = 0` aur `k = n` ke saath totals ko `10^10` tak le jaate hain, 32-bit overflow ke liye. `10^5` stalls ke saath bada `k` saade DP ka time khatam karta hai.

Kitna pakka ho sakte hain? Ek **stress test**: hazaaron random mele jinme 12 tak stalls, joys `-10` se `10` tak, har `k` 1 se `n` tak aur `c` 0 se 4 tak, deque DP ko ek aise brute force se milao jo saare `2^n − 1` stall-chunaav seedhe try kare (saada DP nahi, taaki galat recurrence bhi pakdi jaaye). Upar ka har galat solution pehle kuch sau melon me fail hota hai.

### Hamare tests kaunse edge cases check karte hain

Ek stall, achha aur bura; sabse bade chalne ke kharch ke saath ek bura stall; do achhe padosi; ek walk jo theek utna kharch karti hai jitna deti hai; `k = n` aur `c = 0` ke saath `10^5` stalls (total lagbhag `5 · 10^9` se `10^10`); sabse bade `c` ke saath `k = 1`; same stalls par `k = 1` banaam `k = 2`; ek walk jo jitna deti hai usse zyada kharch karti hai aur ek jo laayak hai; lagataar do bure stalls jo chhode nahi ja sakte; sirf bure stalls; sab zero; bade total wala ek purana stall jo aane ke liye galat hai; theek `k` door achhe stalls; bada `k` jahan saade DP ka time khatam ho jaata hai.

### Interview follow-ups

- "Sabse achhi walk ke stalls print karo." Har `i` ke liye wo `j` rakho jahan se wo aaya (ya "naya shuru"), aur sabse achhe end se peeche chalo.
- "Walk ko gate (stall 1) se shuru aur exit (stall `n`) par khatam hona hai." Tab naya shuru nahi: `best[0] = a[0]`, `best[i] = a[i] + max over the window` (`max(0, ...)` nahi), aur jawab `best[n − 1]` hai. Ye chalne ke kharch ke saath lesson ka stone jumps hai.
- "Chalna har stall ki doori par nahi, **har visit ke beech ke step** par `c` hai." Tab `j` se `i` jaane ka kharch `c` hai, doori se aazaad, aur key bas `best[j]` hai.
- "Rinku zyada se zyada `m` stalls visit kar sakta hai." Ek dimension jodo: `t` stalls wali walks ke liye `best[i][t]`; har layer ek deque pass hai, kul `O(n · m)`.
- "Kam se kam gap `g` aur zyada se zyada gap `k` dono." Window `i − k .. i − g` ban jaati hai: `i` par pahunchne par index `i − g` push karo (`i − 1` ki jagah), ek deri wala push. Baaki sab wahi.
- "Kuch stalls band hain aur visit nahi ho sakte, par unke paas se guzar sakte hain." DP me unhe minus infinity joy do (kabhi end nahi chune jaate), par unhe index ginti me rakho taaki gaps aur chalna sahi rahe. Code me band stall ke liye bas push aur jawab update chhod do.
- "Kai dost har ek walk chahte hain, aur koi stall do baar visit nahi ho sakta." Ye bahut mushkil samasya hai (flows ya ek chatur DP chahiye); interview me achha jawab ye batana hai ki ek-walk DP seedhe kyun nahi phailta.
- "Kharch doori ke square ki tarah badhta hai." Key trick fail hoti hai; poochho ki kharch ka koi khaas shape hai kya (tab agla tool convex-hull optimisation hai, baad ka topic).

**Reflection naye idea ko purane se jodta hai: lesson ke stone jumps ne deque se pichhli k values me best liya tha, aur doori ke saath badhne wala chalne ka kharch use todta lagta hai, jab tak kharch ko ek aise hisse me na baanta jaaye jo purane stall ka hai aur ek aise me jo har candidate barabar chukata hai; tab deque fixed keys best[j] + c · j par phir kaam karta hai.**
