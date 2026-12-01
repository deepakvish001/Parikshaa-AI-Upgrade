## Samasya

**Ek knight puddles (`#`) waale chhote board ke ek sookhe square se shuru karta hai. Tours gino: knight chhalaangon ke wo silsile jo har sookhe square par theek ek baar utarte hain. Ise ek recursive function `countTours(r, c, left)` se likho.**

```text
Input        Output
1            1
3 4 0 2
....
#.#.
#...
```

Board par 9 sookhe squares hain. `(0, 2)` se un sabko visit karne ka theek ek tareeka hai: `(0, 2) → (2, 3) → (1, 1) → (0, 3) → (2, 2) → (0, 1) → (1, 3) → (2, 1) → (0, 0)`.

## Samasya samjho

Seedhe code par mat koodo. Agar hum pehle samasya ko ek system se samajh lein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me jaldi poochho: "kya tour ko start par wapas aana hai?" Yahan jawab **nahi** hai. Tour kahin bhi khatam ho sakta hai. Jo tour wapas aaye wo "closed" tour hai, aur wo alag ginti hai.

Statement ko uske **key parts** me todte hain:

- Board me zyada se zyada `6 × 6` squares hain. Kuch puddles hain.
- Knight ek L me **koodta** hai: ek taraf do squares, side me ek square. Chhalaang puddles ke upar se guzar sakti hai; sirf utarne waala square maayne rakhta hai.
- Tour **har sookhe square** par utarta hai, har ek par **theek ek baar**.
- Start square shuru se hi visited gina jaata hai.
- Hum tours **ginte** hain, aur ek input me zyada se zyada 3 boards hain.

Koi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```cpp
long long countTours(int r, int c, int left) {
    // base case: left == 0, every dry square is on the path: one tour
    // prune: some unvisited square can never be left again: no tour here
    // for each of the 8 jumps to an unvisited dry square:
    //     mark it, count the tours from there with left - 1, unmark it
}
```

Abhi har line nahi pata. Par iska vaada pata hai: "**knight `(r, c)` par hai, ab tak ka raasta mark hai, aur `left` sookhe squares unvisited hain; lautao ki tour kitne tareekon se poora hota hai.**" Pehli call `countTours(sr, sc, free - 1)` hai, jisme sirf start mark hai.

### Input ke baare me sawaal

- Kya board ek hi square ka ho sakta hai? **Haan.** Tab jawab 1 hai: bina chhalaang ka tour.
- Kya start square hamesha sookha hai? **Haan.**
- Kya koi sookha square aisa ho sakta hai jahan koi chhalaang pahunche hi nahi? **Haan.** Tab jawab 0 hai.
- Kya board ek hi row ka ho sakta hai? **Haan.** Chhalaang hamesha ek direction me 2 squares aur doosri me 1 chalti hai, to ek row me koi chhalaang nahi aati. Aise board par tour tabhi hai jab start hi akela sookha square ho.
- Ek input me kitne boards? **Zyada se zyada 3.**

### Output ke baare me sawaal

- Kya poore sookhe board par jawab 0 ho sakta hai? **Haan**: `4 × 4` par koi tour nahi hai, aur `5 × 5` par corner ke bagal waale squares se bhi nahi.
- Ye kitna bada ho sakta hai? Hamare tests **607** tak jaate hain; ye kisi bhi integer me aata hai, par hum aadat se 64-bit counters lete hain.
- Kya wahi squares alag order me visit karne waale do tours do baar gine jaate hain? **Haan.** Alag order matlab alag tour.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1 × 1 board, start (0, 0)          ->  1
```

**Kyun ye example?** Ye khud base case hai. Koi square nahi bacha, to chhalaangon ka khaali silsila bhi ek tour hai. Ginti 1 se shuru hoti hai, 0 se nahi.

```text
3 × 3 board, centre wet, start (0, 0)
the 8 outer squares form a ring:
(0,0) → (1,2) → (2,0) → (0,1) → (2,2) → (1,0) → (0,2) → (2,1) → back to (0,0)
                                                     ->  2
```

**Kyun ye example?** Ye search ka aakaar saaf dikhata hai. Corner se knight ring ke chaaron taraf ek direction me ya doosri direction me ja sakta hai. Har direction ek tour hai, to jawab 2 hai. Ye ye bhi dikhata hai ki jaldi chuni gayi chhalaang baaki sab tay kar deti hai: pehli chhalaang ke baad har agli chhalaang majboori hai.

```text
5 × 5 dry board
start (0, 0)   ->  304
start (0, 1)   ->  0
```

**Kyun ye example?** Ye doosra sample hai. Squares ko chessboard ki tarah rango. Har knight chhalaang rang badalti hai. Rang A se shuru hone waala 25 squares ka tour rang A, B, A, B, ... use karta hai aur use rang A ke 13 squares chahiye. Corner ke rang ke 13 squares hain; `(0, 1)` ke rang ke sirf 12. To `(0, 1)` se koi tour mumkin hi nahi, aur search ko ye pata lagana padta hai.

Kuch observations:

- Tour ek **raasta** hai jo kabhi square repeat nahi karta. To hume **visited marks** chahiye, neeche jaate waqt set aur wapas aate waqt clear.
- Har step par choices zyada se zyada 8 chhalaangein hain.
- Gehraai sookhe squares ki ginti hai, zyada se zyada 36.
- Queens waali samasya ke ulat, yahan tree kaatne ke liye "har row me ek" jaisa koi seedha niyam nahi. Hume alag tarah ka check chahiye.

### Brute force

Seedha search lesson ka grid template hai, chaar neighbours ki jagah knight chhalaangon ke saath:

```python
def walk(r, c, left):
    if left == 0:
        return 1
    total = 0
    for dr, dc in MOVES:
        nr, nc = r + dr, c + dc
        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == '.':
            grid[nr][nc] = 'v'          # choose
            total += walk(nr, nc, left - 1)
            grid[nr][nc] = '.'          # unchoose
    return total
```

Ye sahi hai. Ye har tour ek baar ginta hai, kyunki har tour tree me ek raasta hai, aur kabhi non-tour nahi ginta, kyunki 1 sirf tab jodta hai jab `left` 0 ho jaaye.

Par dekho ye pehle sample par kya karta hai. `(2, 1)` par pehli chhalaang turant bekaar hai: corner `(0, 0)` sirf `(2, 1)` par kood sakta hai. Jab `(2, 1)` raaste par aa gaya, to knight `(2, 1)` se ek chhalaang me `(0, 0)` tak pahunch to sakta hai, par wahan phans jaayega, 7 squares baaki rehte hue. Seedha search ye nahi jaanta. Wo `(2, 1)` se tab tak koodta rehta hai jab tak har branch fail na ho jaaye. Is chhote board par iski keemat 10 ki jagah 17 calls hai. Bade boards par ye bahut bura hai:

```text
board                           tours     plain calls     calls with the check
first sample (9 squares)        1         17              10
5 × 5, start (0, 0)             304       1735079         116927
5 × 5, start (0, 1)             0         1829421         93349
5 × 6 with 2 puddles            20        14195439        253960
```

Seedha search itna kyun phatta hai? Ek corner square socho. Uske paas sirf 2 chhalaangein hain. Agar knight uske dono neighbours se jaldi guzar jaaye, beech me corner par kadam rakhe bina, to corner hamesha ke liye kat jaata hai. Par seedha search corner ko bilkul ant tak dobara nahi dekhta. Wo raaste ka baaki hissa banata rehta hai, square dar square, shayad 20 chhalaangein gehra, bache squares ka har order try karta hua, aur un sab raaston ka fail hona ek hi wajah se hai: corner bahut pehle kho chuka tha. Us pal ke neeche ka saara kaam bekaar hai, aur 30 squares ke board me aise bahut pal hain, kyunki har corner aur kai kinare ke squares ke paas sirf 2 ya 3 chhalaangein hain.

Aakhri line hamare anti tests ka ek board hai. Ek input me teen aise boards matlab 30 million se zyada calls. Python me ye time limit se bahut aage hai.

### Optimal

Hume aisa check chahiye jo branch ke khatam hone se bahut pehle saabit kar de ki wo bekaar hai. Lesson ka niyam: **branch se tab hi laut jao jab saabit kar sako ki usme koi jawab nahi.**

Ye raha hamara saboot. Ek square ko **dead** kaho jab wo sookha ho, unvisited ho, aur uske **ek chhalaang door koi unvisited sookha square na ho**. Aise square `x` ke baare me socho:

- Tour me hone ke liye knight ko kabhi na kabhi `x` par utarna hoga.
- Definition se, `x` se ek chhalaang door har square pehle se visited hai. Knight sirf usi square se kood sakta hai jis par wo khada hai, to wo `x` par sirf abhi ki jagah se seedha utar sakta hai.
- `x` par utarne ke baad, `x` se har chhalaang visited square par jaati hai. To knight `x` par phans jaata hai.
- Phansna sirf tab theek hai jab `x` **aakhri** square ho, yaani `left == 1`.

To: **agar `left > 1` aur koi square dead hai, to yahan se koi tour poora nahi ho sakta.** Turant 0 lautao. Ye check kabhi asli tour nahi phenkta. Ye sirf wo branches kaatta hai jo waise bhi fail hone waali thi.

Chalo ise pehle sample par dekhte hain. `(2, 1)` par pehli chhalaang ke baad corner `(0, 0)` ke paas ek hi mumkin chhalaang hai, `(2, 1)` par, jo ab visited hai. To `(0, 0)` dead hai, `left = 7 > 1`, aur call ek bhi chhalaang try kiye bina 0 lautati hai. Seedhe search ne iski jagah haar maanne se pehle `(2, 1)` ke neeche 7 aur calls ki.

Check likhne ka sabse seedha tareeka ek scan hai: har unvisited sookhe square ko dekho aur poochho ki kya uski koi chhalaang kisi unvisited sookhe square par utarti hai.

```python
def some_square_is_dead():
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == '.' and not visited[r][c]:
                if all(visited[nr][nc] for nr, nc in jumps[r][c]):
                    return True
    return False
```

Phir prune line `if left > 1 and some_square_is_dead(): return 0` hai. Is version par bharosa karna aasaan hai, aur ye achha pehla kadam hai: ise likho, chhote boards par brute force ke against test karo, aur tabhi ise tez banao. Iski kamzori har call ki keemat hai. Calls bahut girti hain, par har call ab board scan karti hai.

"Koi square dead hai" ko jaldi kaise test karein? Har call par har square aur uski 8 chhalaangein scan karna har call par lagbhag `36 · 8` steps hai. Ye chalega, par Python me slow hai. Iski jagah hum do numbers ko up to date rakhte hain:

- `deg[r][c]`: `(r, c)` se ek chhalaang door kitne **unvisited sookhe** squares hain.
- `dead`: kitne unvisited sookhe squares ka `deg` 0 hai.

Jab knight kisi square par utarta hai, to sirf us square ke neighbours badalte hain: har ek ka ek unvisited neighbour kam ho jaata hai. To `visit` zyada se zyada 8 squares par chalta hai:

```python
def visit(r, c):
    global dead
    visited[r][c] = True
    if deg[r][c] == 0:
        dead -= 1                  # it was a dead square; now it is on the path
    for nr, nc in jumps[r][c]:
        deg[nr][nc] -= 1
        if deg[nr][nc] == 0 and not visited[nr][nc]:
            dead += 1              # this neighbour just became dead
```

Aur `unvisit` bilkul wahi steps ulte, reverse order me karta hai:

```python
def unvisit(r, c):
    global dead
    for nr, nc in jumps[r][c]:
        if deg[nr][nc] == 0 and not visited[nr][nc]:
            dead -= 1
        deg[nr][nc] += 1
    if deg[r][c] == 0:
        dead += 1
    visited[r][c] = False
```

Reverse order kyun? Kyunki `unvisit` ko **har** number bilkul waisa wapas rakhna hai jaisa `visit` se pehle tha. `visit` pehle mark set karta hai, phir `(r, c)` ke liye `dead` theek karta hai, phir neighbours ko ghataata hai. `unvisit` pehle neighbours ko badhaata hai, jab `(r, c)` abhi bhi visited gina jaata hai, phir `(r, c)` ke liye `dead` theek karta hai, phir mark clear karta hai. Mirror order me har step theek wahi state dekhta hai jo `visit` me uske jode ne dekhi thi, to wo use bilkul undo kar sakta hai. Dono functions ko saath-saath, ek doosre ke mirror ki tarah, likhna sabse surakshit aadat hai.

`visit` me `dead -= 1` par dhyaan do. Jab knight aise square par utarta hai jo dead tha (tour ka aakhri square aksar hota hai), to wo square ab "unvisited" nahi, to use ginti se nikalna padta hai.

Ab poora search, plan ke chaar hisson ke saath:

- **Vaada.** `count_tours(r, c, left)` `(r, c)` se `left` unvisited squares ke saath tour poora karne ke tareekon ki ginti lautata hai.
- **Base case.** `left == 0`: har sookha square raaste par hai. 1 lautao.
- **Prune.** `left > 1 and dead > 0`: koi square kabhi chhoda nahi ja sakta. 0 lautao.
- **Bharosa.** Har unvisited sookhe square ki chhalaang ke liye: use visit karo, bharosa karo ki `count_tours(nr, nc, left - 1)` wahan se tours ginega, result jodo, use unvisit karo.

```python
def count_tours(r, c, left):
    if left == 0:
        return 1
    if left > 1 and dead > 0:
        return 0
    total = 0
    for nr, nc in jumps[r][c]:
        if not visited[nr][nc]:
            visit(nr, nc)
            sub = count_tours(nr, nc, left - 1)
            total += sub
            unvisit(nr, nc)
    return total
```

Pehli call se pehle hum har sookhe square ke liye `deg[r][c] = len(jumps[r][c])` set karte hain, shuru me `deg` 0 waale squares ko `dead` me ginte hain, aur phir start square ke liye `visit(sr, sc)` bulate hain. Jis sookhe square tak koi chhalaang pahunch hi nahi sakti, wo shuru se dead hai, to agar board par ek se zyada doosre squares bache hain, to pehli hi call 0 lautati hai.

Dead square ke saath `left == 1` kyun allowed hai? Ek square bacha ho, to wahi square aakhri **hai**, aur agar wo knight se ek chhalaang door hai, to wahan utarna tour poora karta hai. Pehle sample me aakhri square `(0, 0)` theek tab dead hota hai jab knight `left = 1` ke saath `(2, 1)` par pahunchta hai; check use jaane deta hai, aur `(0, 0)` par chhalaang tour deti hai.

Chalo pehle sample par haath se chalate hain. Sookhe squares aur unki chhalaangein:

```text
(0,0): (2,1)            (0,1): (1,3) (2,2)       (0,2): (2,1) (2,3)
(0,3): (1,1) (2,2)      (1,1): (0,3) (2,3)       (1,3): (0,1) (2,1)
(2,1): (0,0) (0,2) (1,3)                         (2,2): (0,1) (0,3)
(2,3): (0,2) (1,1)
```

Ye raha poora tree. Har line ek call hai; `left` unvisited squares ki ginti hai:

```text
count(0,2) left 8
├── jump (2,1): count(2,1) left 7     (0,0) is dead: prune, return 0
└── jump (2,3): count(2,3) left 7
    └── (1,1) left 6
        └── (0,3) left 5
            └── (2,2) left 4
                └── (0,1) left 3
                    └── (1,3) left 2
                        └── (2,1) left 1     (0,0) is dead, but left == 1: go on
                            └── (0,0) left 0     base case: 1
```

Prune ke pal par numbers dekhna madad karta hai. Pehli chhalaang se pehle start `(0, 2)` visited hai, to uske do neighbours ka ek-ek free neighbour kam ho chuka hai:

```text
square     jumps                 deg before    deg after visit(2,1)
(0,0)      (2,1)                 1             0   -> dead
(1,3)      (0,1) (2,1)           2             1
(0,2)      (2,1) (2,3)           start, visited
(2,1)      (0,0) (0,2) (1,3)     2             2   (it is now on the path)
```

`visit(2, 1)` `(2, 1)` ki teen chhalaangon par chalta hai. `(0, 0)` ke liye ginti 1 se 0 hoti hai, aur `(0, 0)` unvisited hai, to `dead` 1 ho jaata hai. `(1, 3)` ke liye ginti 2 se 1 hoti hai: abhi zinda. `(0, 2)` pehle se visited hai, to uski ginti badalti hai par `dead` ke liye farak nahi padta. Phir `count(2, 1, 7)` `dead = 1` aur `left = 7` dekhti hai aur ruk jaati hai. Jab call lautti hai, `unvisit(2, 1)` teeno gintiyan phir badhaata hai, `(0, 0)` dead ginti se nikal jaata hai, aur `dead` wapas 0 hai, bilkul chhalaang se pehle jaisa.

Frames, step by step:

1. `count(0, 2, 8)`: abhi koi dead square nahi. `(2, 1)` try karo.
2. `visit(2, 1)` `deg[0][0]` ko 1 se 0 karta hai, to `dead = 1`. `count(2, 1, 7)`: `left > 1` aur `dead > 0`: 0 lautao. Frame 1 me wapas, `unvisit(2, 1)` `deg[0][0]` ko wapas 1 aur `dead` ko wapas 0 karta hai.
3. `(2, 3)` try karo. Yahan se har square ke paas theek ek unvisited chhalaang hai, to raasta majboori hai: `(1, 1)`, `(0, 3)`, `(2, 2)`, `(0, 1)`, `(1, 3)`.
4. `count(1, 3, 2)` `(2, 1)` par koodta hai. Ab `(0, 0)` phir dead hai, par `left = 1`, to check nahi chalta.
5. `count(2, 1, 1)` `(0, 0)` par koodta hai. `visit(0, 0)` use `dead` se hata deta hai. `count(0, 0, 0)` base case hai: 1 lautao.
6. Wapas aate waqt har frame wo 1 apne `total` me jodta hai, aur pehli call 1 lautati hai.

Search ne **10 calls** ki. Unme se har ek akele tour par thi, siwaay us ek call ke jisne prune kiya.

> **Note:** Check sasta hai kyunki wo **incremental** hai: har chhalaang zyada se zyada 8 numbers badalti hai, aur har wapsi unhe wapas badalti hai. Jo check har call par poora board dobara scan kare, wo wahi jawab aur wahi tree deta hai, bas dheere. Speed do cheezon se aati hai: kam calls (pruning) aur har call me kam kaam (incremental updates).

Stack kitna gehra jaata hai? Raaste ke har square ka ek frame: zyada se zyada 36 squares, to zyada se zyada 37 frames. Har language ke liye ye bahut chhota hai.

Ab kuch galat raaste jo dekhne laayak hain.

**Galat raasta 1: undo nahi.** Code call se pehle square mark karta hai aur baad me unmark karna bhool jaata hai:

```python
visited[nr][nc] = True
total += count_tours(nr, nc, left - 1)
# missing: visited[nr][nc] = False
```

Pehli branch chalti hai. Par jab wo lautti hai, uske squares marked rehte hain, aur agli branch ko chhedon waala board dikhta hai. 8 ki ring par ye ek taraf ka tour dhoondhta hai, aur phir doosri taraf peeche chhoote marks se band hai: ye 2 nahi, 1 print karta hai. Pehle sample par `(2, 1)` waali fail branch apne marks chhod deti hai, aur asli tour kabhi nahi milta: ye 0 print karta hai. **Seekh: har mark ko uska unmark chahiye. Dono ko saath likho, beech me kuch bhi likhne se pehle.**

**Galat raasta 2: sirf 7 moves.** Chhalaangon ki list haath se type hui aur ek chhoot gayi, yahan `(2, 1)`. Kai boards ab bhi jawab dete hain, bas chhote. Doosre sample par corner 304 ki jagah sirf 2 deta hai. **Seekh: jab moves ki list type karo, to use ek picture se milao: 8 chhalaangein, har sign aur 1 aur 2 ke dono order ke saath.**

**Galat raasta 3: phanse hue raaston ko ginna.** Koi sochta hai "tour tab khatam hota hai jab knight hil na sake" aur har dead end par 1 jodta hai:

```java
if (!moved) return 1;
```

Par knight sookhe squares unvisited rehte hue bhi phans sakta hai. Pehle sample par `(2, 1)` waali branch kai jagah phansti hai, aur har ek gin li jaati hai. **Seekh: base case ko samasya ke shabdon me bolo: "har sookha square visited hai", jo `left == 0` hai, "koi move mumkin nahi" nahi.**

**Galat raasta 4: dead-square check nahi.** Ye brute force hai. Ye sahi hai, par hamare 5 × 6 anti boards par har board par 9 se 15 million calls karta hai, aur 3 boards hain. Python me ye kai seconds chalta hai. **Seekh: jab search ko sab kuch visit karna ho, to poochho "kaun sa square pehle se hi bekaar hai?" Jis square me ghusa ja sake par nikla na ja sake, wo sabse seedha jawab hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya puddles shuru se visited mark hain, taaki koi chhalaang un par na utre? Haan.
- Kya `jumps[r][c]` sirf un chhalaangon se bana hai jo board ke andar sookhe square par utarti hain? Haan.
- Kya `deg[r][c]` `len(jumps[r][c])` se shuru hota hai, aur `dead` bina chhalaang waale sookhe squares ki ginti se? Haan.
- Kya start square `visit` se visit hota hai, taaki uske neighbours ka `deg` gire? Haan.
- Kya pehli call `count_tours(sr, sc, free - 1)` hai? Haan: start pehle se raaste par hai.
- Kya check `left > 1 and dead > 0` hai, `left > 1` ke saath? Haan.
- Kya `unvisit` `visit` ka bilkul mirror hai? Haan.
- Kya har board ke liye saare arrays reset hote hain? Haan: har board naye sire se shuru hota hai.

Kuch language notes. C++ me neighbour lists `vector<pair<int, int>>` hain aur loop `for (auto [nr, nc] : jumps[r][c])` hai. Java me ye chhote `int[]` pairs hain. C me ye teen fixed arrays hain: har square ke liye row, column aur chhalaangon ki ginti. Python me `dead` global hai, to `visit` aur `unvisit` `global dead` declare karte hain. JavaScript wahi globals top level par rakhta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: wo branch jo turant prune hoti hai, phir wapas aate waqt har frame jo mila hua ek tour jodta hai.

[[visual:knight-tour-dry-run]]

### Time complexity kya hai?

Time complexity `O(8 · calls)` hai: har call zyada se zyada 8 chhalaangon par loop karti hai, aur har `visit` ya `unvisit` zyada se zyada 8 squares chhoota hai. Calls ki ginti board par nirbhar hai; koi saaf formula nahi. Hamare tests check ke saath har board par zyada se zyada `3 · 10^5` calls ki guarantee dete hain, to har input par lagbhag `10^6` calls tak. Check ke bina wahi boards har ek par `1.4 · 10^7` tak calls maangte hain.

### Space complexity kya hai?

`O(rows · cols)`: `visited`, `deg` aur `jumps` arrays me har square ki ek entry hai (har ek me zyada se zyada 8 chhalaangein), aur stack me zyada se zyada 37 frames.

### Dilchasp observations

- Rang waala argument kuch jawabon ko bina search ke 0 saabit karta hai. Jis board par ek rang ke 13 squares aur doosre ke 12 hon, wahan sirf bade rang se tour shuru ho sakta hai. Search bhi wahi 0 dhoondhta hai, par dheere: `5 × 5` par `(0, 1)` se 93349 calls.
- Dead-square check exact hai: ye kabhi asli tour nahi hatata. Ye lesson ke matlab me ek **feasibility** check hai, andaaza nahi.
- Ek zyada taakatwar check bhi hai: jis square ka sirf **ek** unvisited neighbour ho, wo ya to tour ka **aakhri** square hoga, ya abhi knight ke square se uspar utra jaayega. Knight se door aise do squares dono aakhri nahi ho sakte, to branch dead hai. Ye zyada kaatta hai, thode mushkil saboot ki keemat par.
- Hamari pruning ka sabse bada farak un boards par hai jinme kinaaron ke paas bahut squares hain, jahan squares ke paas sirf 2 ya 3 chhalaangein hain aur wo jaldi dead hote hain.
- Puddles search ki madad karte hain: kam squares matlab kam gehra tree.
- 8 chhalaangon ko kis order me try karte hain, isse na ginti badalti hai na calls ki sankhya, kyunki ginti check paas karne waali har branch ko visit karti hai. Order sirf tab maayne rakhta hai jab hum pehle tour par ruk jaate hain, jaise neeche Warnsdorff ka niyam karta hai.

### Aam galtiyan

- Call ke baad unmark karna bhool jaana.
- 7 entries waali move list, ya galat type hua sign.
- Poore raaston ki jagah phanse hue raaste ginna.
- Check ko `left > 1` ke bina `dead > 0` likhna. Ek square bacha ho to us square ka koi unvisited neighbour nahi hota, to wo hamesha dead hai, aur check har tour ki aakhri chhalaang phenk deta hai: har jawab 0 ho jaata hai, siwaay ek sookhe square waale board ke.
- Jab knight dead square par utre to `dead -= 1` bhool jaana.
- Boards ke beech arrays reset karna bhool jaana.

### Hamare tests kin edge cases ko check karte hain

Ek `1 × 1` board; bina chhalaang ke do squares; ek majboori waali chhalaang; 8 ki ring corner se aur kinare se; `3 × 3` ka centre, jiske paas koi chhalaang nahi; `4 × 4`, jisme koi tour nahi; corner se `3 × 4`, `4 × 3` aur `4 × 5`; centre geela `5 × 5`; ek `6 × 6` board jahan sirf start sookha hai; ek `1 × 6` row; ek input me teen boards; `5 × 5` par rang waala case; aur 2 puddles waale `5 × 6` anti boards, ghumaaye aur mirror kiye hue.

### Interview follow-ups

- "8 × 8 board par sirf **ek** tour dhoondho." Wahan sab ginna bekaar hai, par ek dhoondhna **Warnsdorff ke niyam** se aasaan hai: hamesha us square par koodo jisse aage sabse kam chhalaangein hon. Ye ek ordering heuristic hai, lesson ke "fewest choices first" jaisa, aur bade boards par ye aksar lagbhag bina backtracking ke tour dhoondh leta hai. Ginti me ye madad nahi karta, kyunki ginti ko waise bhi har branch visit karni hai.
- "Sirf **closed** tours gino, jo start se ek chhalaang door khatam hon." Wahi search rakho, aur base case par 1 sirf tab jodo jab aakhri square start se ek chhalaang door ho.
- "Tours print karo." Raasta ek list me rakho, visit par push, unvisit par pop, aur base case par print karo.
- "**Har** start square se tours gino." Har sookhe square ke liye ek baar wahi search chalao aur jawab jodo. Rang ke farak waale board par chhote rang ke starts ko turant chhod do: rang waala argument pehle hi kehta hai unka jawab 0 hai, aur `5 × 5` par isse 25 me se 12 searches bachte hain.

**Reflection ek naye idea ko purane se jodta hai: visited marks aur unka undo word search jaise hi hain, aur naya hissa har call par poochha gaya ek sawaal hai, "kya koi square pehle se bekaar hai?", jiska jawab O(1) me milta hai, aisi gintiyan rakh kar jo har chhalaang par ek se badalti hain.**
