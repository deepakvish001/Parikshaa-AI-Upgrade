## Samasya

**Free tiles `.` aur stalls `#` ke grid me `S` se `E` tak ki sabse lambi walk dhoondho jo neeche, left, right ya upar chalti hai aur kabhi kisi tile ko do baar use nahi karti. Uski length tiles me print karo, `S` aur `E` ko gin kar, ya `-1` agar `E` tak nahi pahuncha ja sakta. Ise ek recursive function `walk(p, length)` se likho jo branch ko jaldi rok de jab wo saari tiles jin tak wo abhi bhi pahunch sakti hai, ab tak mili best walk ko na hara sakein.**

```text
Input    Output
3 4      9
.#..
E...
.S..
```

Kabir do baar right, do baar upar, left, neeche, aur do baar left karke `E` me jaata hai. Ye 9 tiles hain. Do khuli tiles chhoot jaati hain, aur koi walk unhe use nahi kar sakti.

## Samasya samjho

Seedhe code par mat koodo. Agar hum pehle samasya ko ek system se samajh lein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me sabse pehle poochho "length tiles me gini jaati hai ya moves me?" Yahan ye **tiles** me hai, `S` aur `E` dono gine jaate hain. Jis walk me `E` `S` ke theek bagal me hai uski length 2 hai, 1 nahi. Yahan ek ka fark har jawaab badal deta hai.

Statement ko uske **key parts** me todte hain:

- Grid zyada se zyada `8 × 8` hai, aur zyada se zyada **36** tiles khuli hain.
- Theek ek `S` aur ek `E` hai.
- Ek step bagal ki tile par jaata hai: **neeche, left, right ya upar**. Diagonal steps nahi.
- Walk kabhi ek tile ko **do baar** use nahi karti.
- Walk `E` par **khatam** hoti hai. Wo `E` se guzar kar wapas nahi aa sakti.
- Hume aisi **sabse lambi** walk chahiye, **tiles** me naapi hui, ya `-1` agar koi nahi.

Koi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```cpp
void walk(int p, int length) {
    // base case: p is E: best = max(best, length); return
    // bound: flood-fill the free tiles reachable from p (not past E)
    //        if E is not among them: return
    //        if length + (their number) <= best: return
    // for each of the four moves to a free tile q:
    //     mark q, walk(q, length + 1), unmark q
}
```

Abhi har line nahi pata. Par iska vaada pata hai: "**ab tak ki walk me `length` tiles hain aur wo `p` par khatam hoti hai, uski tiles mark hain; `E` tak aage jaane ka har tareeka try karo, aur `best` ko sabse lambi tak badhao.**" Pehli call `walk(S, 1)` hai, jisme sirf `S` mark hai: ab tak ki walk akeli tile `S` hai.

### Input ke baare me sawaal

- Kya `E` `S` se kata hua ho sakta hai? **Haan.** Tab jawaab `-1` hai.
- Kya `E` `S` ke theek bagal me ho sakta hai? **Haan.** Tab 2 hamesha mumkin hai, par lambi walk bhi ho sakti hai.
- Kya aisi khuli tiles ho sakti hain jinhe koi walk use na kar sake? **Haan.** `E` ke peeche ki tile, ya dead-end jeb, kabhi `E` tak pahunchne waali walk par nahi hoti.
- Kya grid hamesha square hai? **Nahi.** Koi bhi `rows × cols` `8 × 8` tak.
- Kitni tiles khuli hain? **Zyada se zyada 36**, `S` aur `E` milakar.

### Output ke baare me sawaal

- Jab `E` tak nahi pahuncha ja sakta, to kya print karte hain? **Sirf** `-1`.
- Kya walk khud print karte hain? **Nahi.** Sirf uski length.
- Kya jawaab har khuli tile ho sakta hai? **Haan**, jab ek walk un sab se guzre. Sabse bada mumkin jawaab 36 hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
2 2
S.      ->  3
.E
```

**Kyun ye example?** Chaar tiles khuli hain, par jawaab 3 hai. `S` se Kabir right ya neeche jaata hai, aur agla step hi `E` par pahunch jaata hai; chauthi tile use nahi ho sakti. Wajah chessboard ke rang hain: har step tile ka rang badalta hai, yahan `S` aur `E` ka rang same hai, to `S` se `E` tak ki walk me odd number of tiles hoti hain. Ye dikhata hai ki "har khuli tile" hamesha mumkin nahi.

```text
1 5
S.E..   ->  3
```

**Kyun ye example?** `E` ke peeche ki do tiles khuli hain, par walk `E` par khatam hoti hai, to wo unhe kabhi use nahi kar sakti. Hamare bound ko ye pata hona chahiye: jab wo abhi bhi pahunchne waali tiles ginta hai, to use wo tiles nahi ginni chahiye jin tak sirf `E` se hokar pahuncha ja sakta hai.

```text
3 4
SE..    ->  12
....
....
```

**Kyun ye example?** `E` `S` ke theek bagal me hai, to 2 tiles ki walk lagbhag turant mil jaati hai. Par sabse lambi walk poora ghoom kar saari 12 tiles use karti hai. Jo program pehli mili walk par ruk jaaye, ya chhoti walks ko pasand kare, wo galat hai.

Kuch observations:

- Ye lesson ka grid template hai: **mark, recurse, unmark**. Ek hi tile kai alag walks me use ho sakti hai, to mark undo karna zaroori hai.
- Hume saari walks nahi chahiye, sirf **sabse lambi**. To hum ek number rakhte hain, `best`, ab tak mili sabse lambi walk.
- Walks ki ginti **bahut badi** ho sakti hai. Khule `6 × 6` block me ek kone se 18 million se zyada walks hain. Yahin pruning kaam aati hai.

### Brute force

Sabse seedha idea: `S` se har simple walk try karo, aur jab bhi walk `E` tak pahunche, uski length ko `best` se milao.

```python
def go(r, c, length):
    global best
    if grid[r][c] == 'E':
        best = max(best, length)
        return
    for dr, dc in ((1, 0), (0, -1), (0, 1), (-1, 0)):
        nr, nc = r + dr, c + dc
        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != '#' and not visited[nr][nc]:
            visited[nr][nc] = True
            go(nr, nc, length + 1)
            visited[nr][nc] = False
```

Ye sahi hai: `S` se `E` tak ki har walk recursion tree me ek path hai, aur `best` un sabko dekhta hai.

Par ye kitni calls karta hai? Humne apne kuch test grids par ginti ki:

```text
grid                              answer   calls without pruning
first sample                      9        45
open 6 x 6, corner to corner      35       18470411
open 6 x 6, all 36 tiles          36       18454290
open 5 x 7, corner to corner      35       10252963
dead-end room next to S           2        17641634
E cut off from a 35-tile block    -1       14113349
```

18 million calls C++ me theek hain, lagbhag ek second ka dasvaan hissa. Python me nahi: ye brute force un grids par 8 se 11 seconds chalta hai, 3-second limit se kaafi upar. To tests me ye grids hain, aur bina pruning ka program Python me TLE paata hai. Hume un calls me se zyadatar ko chhodne ka tareeka chahiye.

Aakhri do rows dekho. "Room" grid me jawaab 2 hai: `E` `S` ke theek neeche hai, aur baaki grid 35 tiles ka block hai jo `E` ko sirf `S` se hokar chhoota hai. Block me har walk dead end hai, phir bhi brute force un saari 17 million par chalta hai. "Cut off" grid me `E` tak pahuncha hi nahi ja sakta, aur ye pata karne ke liye brute force phir bhi 14 million walks chalta hai. Insaan dono jawaab ek nazar me dekh leta. Hamari pruning ko bhi dekhna chahiye.

### Optimal

Pruning ke liye lesson ka niyam hai: **gehre jaane se pehle poochho ki kya ye branch abhi bhi kisi kaam ki cheez tak le ja sakti hai. Agar nahi, ruko.** Yahan "kaam ki" ke do matlab hain.

1. **Kya walk abhi bhi `E` tak pahunch sakti hai?** Agar current tile se `E` kat gaya, to is branch ki koi walk kabhi khatam nahi hogi. Ruko.
2. **Kya walk abhi bhi `best` ko hara sakti hai?** Current tile se abhi bhi pahunchne waali free tiles gino. Agar walk un sab ko use kar bhi le, to uski aakhri length zyada se zyada `length + cnt` hogi. Agar ye `best` se zyada nahi, to ye branch lambi walk nahi de sakti. Ruko.

Ek flood fill dono sawaalon ka jawaab deta hai. Current tile `p` se hum free tiles (jo khuli hain aur ab tak ki walk par nahi) me failte hain, unhe ginte hue, aur dekhte hue ki `E` ko chhoote hain ya nahi. Hum `E` ke **aage** nahi failte: walk `E` par khatam hoti hai, to uske peeche ki tiles kisi kaam ki nahi, theek upar ke doosre example ki tarah.

```python
def reach(p):
    stamp += 1
    seen[p] = stamp
    stack = [p]
    cnt = 0
    found = False
    while stack:
        x = stack.pop()
        for d in steps:
            y = x + d
            if free[y] and seen[y] != stamp:
                seen[y] = stamp
                cnt += 1
                if y == end:
                    found = True
                else:
                    stack.append(y)
    return cnt, found
```

Yahan grid **flat** store hai: row `r` aur column `c` ki tile number `p = (r + 1) * W + (c + 1)` hai, `W = cols + 2` ke saath. Hum grid ke chaaron taraf deewaron ki ek border lagate hain, to `p` ke chaar padosi seedhe `p + W`, `p - 1`, `p + 1` aur `p - W` hain, aur wo kabhi array ke bahar nahi hote. Khuli tile jo abhi walk par nahi, uske liye `free[p]` true hai. `stamp` number ke saath `seen` array har flood fill ko array saaf kiye bina naye sire se shuru karne deta hai: tile tabhi seen maani jaati hai jab usme current stamp ho.

Aur search:

```python
def walk(p, length):
    global best
    if p == end:
        best = max(best, length)
        return
    cnt, found = reach(p)
    if not found:
        return
    if length + cnt <= best:
        return
    for d in steps:
        q = p + d
        if free[q]:
            free[q] = False
            walk(q, length + 1)
            free[q] = True
```

Pehli call `walk(start, 1)` hai, `free[start]` ko false karke. Ant me hum `best` print karte hain, jo `-1` hi rehta hai agar `E` tak kabhi nahi pahunche.

Function ke chaar hisse ye hain:

- **Vaada.** `walk(p, length)` `best` ko us sabse lambi walk tak badhata hai jo current walk ko `E` tak le jaati hai, agar wo `best` se lambi ho.
- **Base case.** `p` `E` hai: walk poori hai, `length` ko `best` se milao.
- **Bound.** Agar `E` pahunch se bahar hai, ya `length + cnt` `best` ko nahi hara sakta, to koi move try kiye bina return karo.
- **Bharosa.** Har free padosi ke liye use mark karo, call par bharosa karo ki wo uske through aage jaane waali har walk sambhalegi, use unmark karo.

Bound safe kyun hai, yaani ye sahi jawaab ko kabhi kaat kyun nahi sakta? Maan lo koi walk jo current walk ko aage badhati hai `L` tiles ke saath `E` tak pahunchti hai. Uski nayi tiles wo free tiles hain jin tak `p` se `E` se guzre bina pahuncha ja sakta hai (sirf aakhri wali khud `E` hai), to wo zyada se zyada `cnt` hain, aur `L ≤ length + cnt`. Agar `length + cnt ≤ best`, to `L ≤ best`, to ye walk waise bhi `best` nahi badalti. Aur agar `p` se `E` tak nahi pahuncha ja sakta, to aisi koi walk hai hi nahi. To jo bhi walk hum chhodte hain wo jawaab ko behtar nahi kar sakti thi. Pruning kaam badalti hai, nateeja kabhi nahi.

Chalo pehle sample par haath se chalaate hain:

```text
     c0 c1 c2 c3
r0   .  #  .  .
r1   E  .  .  .
r2   .  S  .  .
```

`S` `(2, 1)` hai aur `E` `(1, 0)`. Gyarah tiles khuli hain. Moves is order me try hote hain: neeche, left, right, upar. Ye raha poora tree; har line ek call hai, uske flood-fill count ke saath:

```text
S (2,1) len 1: reach 9, E found, 1 + 9 = 10 > -1
├── L (2,0) len 2: reach 1, 2 + 1 = 3 > -1
│   └── U (1,0) = E, len 3: best = 3
├── R (2,2) len 2: reach 7, 2 + 7 = 9 > 3
│   ├── R (2,3) len 3: reach 6, 9 > 3
│   │   └── U (1,3) len 4: reach 5, 9 > 3
│   │       ├── L (1,2) len 5: reach 4, 9 > 3
│   │       │   ├── L (1,1) len 6: reach 1, 7 > 3
│   │       │   │   └── L (1,0) = E, len 7: best = 7
│   │       │   └── U (0,2) len 6: E cut off, stop
│   │       └── U (0,3) len 5: reach 4, 9 > 7
│   │           └── L (0,2) len 6: reach 3, 9 > 7
│   │               └── D (1,2) len 7: reach 2, 9 > 7
│   │                   └── L (1,1) len 8: reach 1, 9 > 7
│   │                       └── L (1,0) = E, len 9: best = 9
│   └── U (1,2) len 3: reach 6, 3 + 6 = 9, not > 9: cut
└── U (1,1) len 2: reach 7, 2 + 7 = 9, not > 9: cut
```

Ab frames, step by step:

1. `walk(S, 1)`. `(2, 1)` se fill 9 tiles tak pahunchta hai, unme `E` bhi. Ye `(0, 0)` ko nahi ginta, kyunki us tile tak sirf `E` se hokar pahuncha ja sakta hai. `1 + 9 = 10` `-1` ko harata hai, to hum aage badhte hain. Neeche grid ke bahar hai.
2. Left: `walk((2, 0), 2)`. Iska fill sirf `E` tak pahunchta hai: 1 tile. `2 + 1 = 3` `-1` ko harata hai. Neeche aur left grid ke bahar, right `S` hai, upar `E` hai: `walk(E, 3)` `best = 3` set karta hai.
3. Wapas `S` par, right: `walk((2, 2), 2)`. Fill 7 tiles tak pahunchta hai. `(2, 0)` unme nahi: `S` use ho chuka, to uske paas sirf `E` se hokar pahuncha ja sakta hai. `2 + 7 = 9 > 3`.
4. Phir right `(2, 3)` par, phir upar `(1, 3)` par, phir left `(1, 2)` aur left `(1, 1)` par. Har fill kehta hai ki walk abhi bhi 9 tiles tak, phir 7 tak pahunch sakti hai, sab 3 se zyada. `(1, 1)` se left `E` hai: `best = 7`.
5. Wapas `(1, 2)` par, upar `(0, 2)` par. Wahan se fill sirf `(0, 3)` paata hai, aur `(0, 3)` kahin nahi le jaata: `E` kat gaya. Turant ruko. Is check ke bina search `(0, 3)` tak chalta aur tab jaakar dead end paata.
6. Wapas `(1, 3)` par, upar `(0, 3)` par, phir left `(0, 2)` par, neeche `(1, 2)` par, left `(1, 1)` par, left `E` par: `best = 9`.
7. Wapas `(2, 2)` par, length 3 ke saath upar `(1, 2)` par. Fill 6 tiles tak pahunchta hai, aur `3 + 6 = 9` 9 se **zyada nahi**. Cut: yahan se koi walk 9 ko nahi hara sakti.
8. Wapas `S` par, length 2 ke saath upar `(1, 1)` par. Fill 7 tiles tak pahunchta hai, aur `2 + 7 = 9` 9 se zyada nahi. Cut.
9. 9 print karo.

Ye 17 calls hain. Is grid par brute force 45 karta hai. Itne chhote grid par bachat chhoti hai. Bade grid par yahi sab kuch hai.

Dekho dono checks ne kis order me kaam kiya. Step 5 me walk abhi bhi `best` se zyada tiles tak pahunch sakti thi, par `E` jaa chuka tha: pehle check ne use roka. Steps 7 aur 8 me `E` abhi bhi pahunch me tha, par kaafi tiles nahi bachi thi: doosre check ne unhe roka. Har check wo branches pakadta hai jo doosra chhod deta hai.

Ye rahi pruning ke saath calls ki ginti, bina pruning waali ke bagal me:

```text
grid                              answer   no pruning   with pruning
first sample                      9        45           17
second sample                     11       119          54
open 6 x 6, corner to corner      35       18470411     271403
open 6 x 6, S inside              35       13149585     300828
open 6 x 6, all 36 tiles          36       18454290     91
open 5 x 7, corner to corner      35       10252963     62
dead-end room next to S           2        17641634     4
E cut off from a 35-tile block    -1       14113349     1
8 x 8 blob of 36 tiles            35       1960492      10693
```

Dekho pruning kin alag tareekon se jeetti hai:

- **Saari 36 tiles, aur khula 5 × 7.** Jaise hi har kaam ki tile se guzarne waali walk milti hai, `best` sabse pehli call ke count ke barabar ho jaata hai. Uske baad har branch turant kat jaati hai: 91 aur 62 calls.
- **Room.** Pehli mili walk `S` phir `E` hai, length 2. Block me har step `E` ko kaat deta hai, to pehla check har ek ko turant rokta hai: 17 million ki jagah 4 calls.
- **Cut-off grid.** Sabse pehla flood fill `E` nahi paata: 1 call.
- **Kone se khula 6 × 6.** Ye mushkil case hai. Jawaab 35 hai, 36 nahi, chessboard ke rangon ki wajah se: dono kono ka rang same hai, to unke beech ki walk me odd number of tiles hoti hain. Bound rangon ke baare me nahi jaanta, to wo tab tak 36 ki ummeed rakhta hai jab tak koi tile chhodi na jaaye. Phir bhi wo calls ko 18 million se 300 hazaar se kam tak kaat deta hai.

Ab har call ek flood fill leti hai, zyada se zyada 36 tiles ka. To worst case me pruned search lagbhag 300 hazaar guna 36, yaani lagbhag 10 million chhote steps karta hai. Ye Python me lagbhag ek second me aur C++ me kuch milliseconds me chalta hai.

Kya flood fill apni keemat ke laayak hai? Ek fill zyada se zyada 36 steps leta hai, jabki saadi call lagbhag 4. To pruning tabhi faayda deti hai jab wo har rakhi gayi call ke badle lagbhag 9 se zyada calls hataaye. Khule grids par ye har rakhi call ke badle lagbhag 60 hataati hai, aur room par millions. Patli corridor par, jahan waise bhi ek hi walk hai, fills sirf extra kharcha hain, par aise grid ko bas kuch darjan calls chahiye, to fark nahi padta. Pruning me yahi aam sauda hai: har node par zyada kaam, badle me kahin kam nodes.

Humne dono checks ek-ek karke bhi try kiye:

```text
grid                              only "E reachable"   only "length + cnt"   both
open 6 x 6, corner to corner      6701315              272543                271403
dead-end room next to S           4                    17641634              4
8 x 8 blob of 36 tiles            881268               10693                 10693
```

Khule grids par bhaari kaam count bound karta hai. Room ko `E` check bachata hai: wahan `best` sirf 2 hai, block me 35 tiles hain, aur count bound kabhi nahi chalta. Saath me wo dono tarah ke grids sambhalte hain.

> **Note:** Bound kabhi **bahut chhota** nahi hona chahiye, warna wo asli jawaab kaat deta hai. "Yahan se pahunchne waali free tiles ki ginti" hamesha un tiles se kam se kam utni hai jitni walk abhi jod sakti hai, to ye safe hai. Ye **bahut bada** ho sakta hai, jaise khule `6 × 6` par jahan rang har tile use karne se rokte hain, aur tab ye bas kam prune karta hai. Pehle safe, phir tight.

Stack kitna gehra jaata hai? Walk ki har tile ke liye ek frame: zyada se zyada 36 frames. Har language ke liye ye bahut chhota hai.

Ab kuch galat mod jo dekhne laayak hain.

**Galat mod 1: tiles ki jagah moves ginna.** Pehli call `walk(start, 0)` likhi jaati hai, to `length` kiye gaye moves ginta hai. Pehle sample par ye 8 print karta hai, jawaab se ek kam. Bound phir bhi kaam karta hai, kyunki `length + cnt <= best` ke dono taraf ek se khisakte hain, to ye har us test par chupchaap fail hota hai jahan `E` tak pahuncha ja sakta hai. **Sabak: ek sentence me bolo ki `length` ka matlab kya hai, aur use sabse chhote case par check karo: `E` ke bagal me `S` ka jawaab 2 hai.**

**Galat mod 2: mark karna par unmark nahi.**

```cpp
freeCell[q] = 0;
walk(q, length + 1);
// missing: freeCell[q] = 1;
```

Pehle sample par sabse pehli walk left jaati hai aur phir upar `E` me. Dono tiles mark rehti hain, unme `E` bhi. Baad ka har fill `E` ko kata hua paata hai, aur program 3 print karta hai. **Sabak: jo mark undo nahi hota, wo aisi deewar hai jo kabhi thi hi nahi. Mark aur unmark hamesha jodi me aate hain.**

**Galat mod 3: diagonal steps.** Koi aadat se aath directions use karta hai. Grid `S# / #E` par wo kone se seedha `S` se `E` chala jaata hai aur 2 print karta hai, par jawaab `-1` hai: Kabir do stalls ke beech se nahi nikal sakta. Pehle sample par ye 10 print karta hai. **Sabak: statement me moves ki list padho.**

**Galat mod 4: koi bound nahi.** Upar waala brute force. Ye sahi hai, aur har chhota test pass karta hai. 35 ya 36 tiles ke khule blocks par ye Python me kai seconds chalta hai. **Sabak: jab tree me millions leaves hon, to har node par poochho ki kya ye branch abhi bhi maayne rakhti hai.**

**Galat mod 5: bound me `E` ke peeche ki tiles ginna.** Agar flood fill `E` ke aage chala jaaye, to wo aisi tiles ginta hai jo walk kabhi use nahi kar sakti. Bound phir bhi safe hai, kyunki ye bas bada hai, par ye kam prune karta hai. Pehle sample par `S` se fill `(0, 0)` ko bhi ginta. **Sabak: bound jitna tight, utna zyada prune; jo pata hai ki use nahi ho sakta use chhod do.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya pehli call `walk(S, 1)` hai, `S` mark karke? Haan.
- Kya `E` par base case `best` update karke **return** karta hai, aage badhe bina? Haan.
- Kya flood fill walk ki tiles chhodta hai, aur `E` par rukta hai, uske aage faile bina? Haan.
- Kya cut `length + cnt <= best` hai, `<=` ke saath, `<` nahi? Haan: barabar `best` ko behtar nahi kar sakta.
- Kya har mark call ke baad undo hota hai? Haan.
- Kya moves sirf neeche, left, right aur upar hain? Haan.
- Kya jawaab `-1` hai jab `E` tak kabhi nahi pahunche? Haan: `best` `-1` se shuru hota hai.

Kuch language notes. C++ me `freeCell`, `seen` aur flood-fill stack flat size ke vectors hain; `reach` `found` return karta hai aur count ek reference me likhta hai. Java me stack ek hi baar bana `int` array hai, aur count ek static field me wapas aata hai, kyunki method sirf ek value return karta hai. C me sab kuch `10 × 10` cells ka fixed array hai, jo border ke saath `8 × 8` grid ke liye kaafi hai. JavaScript me typed arrays fills ko tez rakhte hain. Har language me recursion zyada se zyada 36 calls gehri hai, to koi khaas stack setup nahi chahiye.

[[code-tabs]]

Dekho search kitna chhota hai. Asli kaam aisa bound dhoondhne me tha jo safe, sasta, aur kaafi mazboot ho.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har baar jab walk `E` tak pahunchti hai, aur har wo branch jise dono checks rokte hain.

[[visual:longest-walk-dry-run]]

### Time complexity kya hai?

Time complexity `O(calls · T)` hai, jahan `T ≤ 36` khuli tiles ki ginti hai: har call zyada se zyada `T` tiles par ek flood fill karti hai aur 4 moves try karti hai. Calls ki ginti ka koi seedha formula nahi. Bina pruning ke ye `S` se simple walks ki ginti hai, hamare grids par lagbhag `1.8 · 10^7` tak. Pruning ke saath hamare har test par ye zyada se zyada lagbhag `3 · 10^5` hai.

### Space complexity kya hai?

`O(rows · cols)`: flat grid, `seen` stamps aur flood-fill stack. Recursion zyada se zyada 36 frames rakhta hai.

### Dilchasp observations

- Bound **exact** ho sakta hai: jab best walk har pahunchne waali tile use karti hai, to search use paate hi lagbhag khatam ho jaata hai, jaise saari 36 tiles waale grid par.
- Sabse mushkil grids wo khule grids hain jahan rang har tile se guzarne waali walk ko rokte hain. Rangon ki ginti wahan bound ko aur tight banaati, thode mushkil argument ki keemat par.
- Moves ka order jawaab nahi badalta, par ye badalta hai ki lambi walk kab milti hai, aur isliye bound kitni jaldi kaatna shuru karta hai.
- Sabse lamba simple path ek mashhoor mushkil problem hai: bade graphs ke liye koi tez tareeka nahi pata. Chhote graphs ke liye bounds ke saath backtracking imaandaar tool hai, aur isiliye yahan grid me zyada se zyada 36 khuli tiles hain.
- Dead-end room `E` check ka sabse achha dost hai: ek flood fill se poora region hat jaata hai.
- Doosre sample par 15 khuli tiles me se 4 kabhi use nahi hoti: ek dead-end kona, aur teen tiles jo `E` tak neeche ka raasta rok deti.

### Aam galtiyan

- Tiles ki jagah moves ginna.
- Call ke baad tile ko unmark karna bhool jaana.
- Diagonal steps allow karna.
- Search me `E` ke aage jaana, ya bound me `E` ke peeche ki tiles ginna.
- Cut me `<=` ki jagah `<` use karna, jo phir bhi chalta hai par kam prune karta hai.
- Jab `E` tak nahi pahuncha ja sakta, `-1` ki jagah 0 print karna.

### Edge cases jo hamare tests check karte hain

`S` ke bagal me `E`, across aur down; unke beech ek stall; `2 × 2` jahan rang ek tile chhudwa dete hain; `E` ke peeche ki tiles; kone se kone tak aur `E` do step door waale khule `3 × 3` grids; `S` ke bagal me `E` aur saari 12 tiles se guzarne waali walk; `S` ko kaatne waale stalls; `S` ko sirf kone se chhoota `E`; 8 tiles ki lambi row aur lamba column; `8 × 8` grid me 36 tiles ki ghumaavdaar corridor; khule `6 × 6` aur `5 × 7` blocks; dead-end room; kata hua block; aur 36 tiles ke random blobs.

### Interview follow-ups

- "**Walk** khud print karo." Current walk ko list me rakho, aur jab bhi `best` behtar ho use copy karo.
- "Uski jagah **sabse chhoti** walk dhoondho." Ye breadth-first search hai, backtracking ki zaroorat nahi, aur ye bahut bade grids par chalta hai.
- "Kuch tiles ki **value** hai; kul value maximum karo." Wahi search, bound `valueSoFar + reachableValue` ke saath: ab tak ki value plus pahunchne waali tiles ki kul value.
- "Khule grids par bound ko tight banao." Har chessboard rang ki pahunchne waali tiles gino; walk rang badalti rehti hai, to wo ek rang ki tiles doosre se zyada se zyada ek zyada use kar sakti hai.
- "Grid `20 × 20` hai." Itne bade khule grid par backtracking khatam nahi hoga. Tumhe bilkul alag tareeka chahiye, ya aisi achhi walk maan leni hogi jo sabse lambi saabit nahi.

**Reflection naye idea ko purane se jodta hai: search mark aur unmark ke saath maze template hai, aur naya idea flood fill se nikala gaya bound hai: agar `E` gaya, ya har pahunchne waali tile bhi best walk ko nahi hara sakti, to branch chhod di jaati hai, jo 18 million calls ko kuch sau hazaar me badal deta hai, aur dead-end room ko ek hi check me.**
