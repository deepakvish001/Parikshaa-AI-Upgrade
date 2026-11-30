## Samasya

**Letters ka ek board aur words ki ek list di hai. Har word ke liye batao ki kya use side-padosi cells (upar, neeche, left, right) ki aisi trail ki tarah trace kiya ja sakta hai jo kabhi ek cell do baar use na kare.**

```text
Input        Output
2 2 2        YES
ab           NO
dc
abcd
abd
```

`abcd` `a` se right `b` par jaata hai, neeche `c` par, aur left `d` par. `abd` ke liye, `a` aur `b` ke baad `b` ka akela free side padosi `c` hai, aur kisi aur cell me `a` nahi, to jawab `NO` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me jo do sawaal code badalte hain wo moves aur dobara use ke baare me hain. "Kaunse padosi ginte hain: 4 ya 8?" aur "Kya ek word me ek cell do baar use ho sakti hai?" Yahan 4 side padosi hain aur dobara use nahi. Ek teesra kaam ka sawaal: "Kya ek word dhoondhne se agle ke liye board badalta hai?" Yahan nahi badalta, aur hamare code ko ye pakka karna hai.

Chalo statement ko uske **key hisson** me todte hain:

- Board me **`r` rows aur `c` columns** hain, har ek zyada se zyada 6, har cell me ek chhota letter.
- Trail **kahin se bhi shuru** ho sakti hai jahan pehla letter ho.
- Har step ek **side padosi** par jaata hai: upar, neeche, left ya right. **Kone ke steps nahi.**
- Trail **ek cell do baar use nahi kar sakti**, chahe word me letter dohraaye.
- Hum har word ke liye sirf **YES ya NO** dete hain. Trail print nahi karte.
- Har word **asli board** par check hota hai. Words ek doosre se alag hain.
- `traceFrom` **recursive** hona chahiye, aur trail ki cells ko **`#` likh kar** mark karna aur baad me mark **undo** karna chahiye.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool traceFrom(vector<string>& grid, const string& word, int k, int i, int j) {
    // fail at once: (i, j) off the board, or grid[i][j] != word[k] ('#' never matches)
    // base case: k is the last index: the whole word is traced
    // choose: keep = grid[i][j]; grid[i][j] = '#'
    // explore: try the 4 side neighbours with k + 1, stop at the first success
    // unchoose: grid[i][j] = keep; return what we found
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (agla chahiye letter, `k`, aur wo cell jis par hum khade hain) aur bahar kya aata hai (true ya false, aur board bilkul waisa hi jaisa tha).

### Input ke baare me sawaal

- Kya board ek hi cell ka ho sakta hai? **Haan.** Tab sirf ek-letter words mil sakte hain.
- Kya word board ki cells se lamba ho sakta hai? **Haan.** Tab wo kabhi trace nahi ho sakta.
- Kya word ek letter ka ho sakta hai? **Haan.** Wo letter kahin bhi ho to word mil jaata hai.
- Kya same word do baar aa sakta hai? **Haan.** Har ek ki apni line hai.
- Kya capital letters ya spaces hain? **Nahi.** Sirf chhote letters.

### Output ke baare me sawaal

- Kitni lines? **`q`**, har word ki ek, input ke kram me.
- Line par kya hai? **`YES` ya `NO`.**
- Kya trail print karni hai? **Nahi.**

> **Note:** Cell me `#` likhna lesson ki ek trick hai. Tab visit hui cell khud hi **letter test** me fail ho jaati hai, kyunki kisi word me `#` nahi. To ek tulna ek saath do niyam check karti hai: "kya ye sahi letter hai?" aur "kya ye cell abhi free hai?". Par ye board badalta hai, to function lautne se pehle letter wapas likhna **zaroori** hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
board:  ab      word: abcd    YES   a -> b (right) -> c (down) -> d (left)
        dc      word: abd     NO    b's free side neighbours: only c
```

**Kyun ye example?** Ye pehla sample hai. Ye sabse chhota board hai jahan trail ko **mudna** padta hai, aur sabse chhota board jahan search do letter gehra jaakar fail hota hai. Hand run aur dry run ke liye hum isi ko lenge.

```text
board:  chai    poha   YES   p, o, h in the middle row, then up to a
        pohe    soda   NO    s, o, d, and then d has no free a next to it
        dosa    hoho   NO    the second o is either the same cell or a corner step away
                idli   NO    there is no l at all
```

**Kyun ye example?** Ye doosra sample hai, aur har word ki wajah alag hai. `poha` ko mudna padta hai. `soda` ke saare letters hain par koi trail nahi. `hoho` do galat ideas ka jaal hai: agar kone ke steps allow karo, ya ek cell do baar allow karo, to ye `YES` ban jaata hai. Aur `idli` ka jawab bina kisi search ke diya ja sakta hai.

```text
board:  aaab    word: aab    YES
```

**Kyun ye example?** Sabse left wali pehli start cell `a` chalti hai `a`, `a`, aur phir wahan ek aur `a` paati hai jahan use `b` chahiye. Wo start fail hota hai. Sahi trail doosri cell se shuru hoti hai. Agar pehla try apne `#` marks peeche chhod de, to doosra start toota hua board paata hai aur jawab galti se `NO` ban jaata hai. Isiliye undo ek word ke andar bhi maayne rakhta hai.

Kuch observations:

- Trail **har step me ek letter** karke banti hai, aur agle step ke vikalp zyada se zyada **4** cells hain. Pehle step ke baad unme se ek wo cell hai jahan se hum aaye, jo marked hai, to asal me zyada se zyada **3** hain.
- Zyadatar branches **turant** mar jaati hain: board ke bahar ka padosi, galat letter, ya `#`. Har ek ek tulna hai.
- Hum **pehle** poore milan par ruk sakte hain. Sawaal haan ya na hai, "kitne" nahi.
- Kuch words ko kisi search se **pehle** hi reject kiya ja sakta hai. Agar word ko koi letter board se zyada baar chahiye, to koi trail ho hi nahi sakti, kyunki trail har cell ek baar use karti hai.

### Brute force

Sabse seedha idea hai board ki **har trail** list karna: har cell se shuru karo, un side padosiyon par chalo jo abhi trail par nahi, aur tab ruko jab trail sabse lambe word jitni lambi ho jaaye. Har trail jo string banati hai use ek set me daalo. Phir har word ek set lookup hai.

Chalo pehle sample par haath se chalaate hain. Cell `a` se trails ye hain:

```text
a
ab      ad
abc     adc
abcd    adcb
```

`b`, `d` aur `c` se har ek se saat aur strings bante hain, jaise `bcd` aur `cdab`. Set me `abcd` hai, to pehla word `YES` hai. Koi trail `abd` nahi banati, to doosra word `NO` hai.

```python
def walk(i, j, s, used):
    s += grid[i][j]
    seen.add(s)
    if len(s) == longest:
        return
    used.add((i, j))
    for di, dj in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        a, b = i + di, j + dj
        if 0 <= a < r and 0 <= b < c and (a, b) not in used:
            walk(a, b, s, used)
    used.discard((i, j))
```

Ye hamara `brute.py` hai, aur ye sahi hai. Dhyan do ki ye pehle se backtrack karta hai: `used.discard` unchoose hai. Par ye board ki **har** trail par chalta hai, words chahe jo hon, aur har string memory me rakhta hai. 10 letters ke words ke saath 6 × 6 board par ye laakhon trails hain. Usse bura, ye kisi word ke liye jaldi ruk nahi sakta, aur aisi trail ko chhod nahi sakta jiske pehle letters hi milne me fail ho chuke hon. To chalo har word ke liye seedha search karte hain, aur pehle galat letter par branch kaat dete hain.

### Optimal

Chalo **leap of faith** use karte hain. Hum ek vaada karte hain:

> `traceFrom(k, i, j)` theek tab true lautata hai jab `word[k..]` cell `(i, j)` se shuru karke trace ho sake, bina kisi aisi cell ke jisme `#` ho. Jab ye lautata hai, board bilkul waisa hai jaisa call ke waqt tha.

Is vaade ke saath function chhota hai:

- **Jaldi fail:** agar `(i, j)` board ke bahar hai, ya `grid[i][j]` `word[k]` nahi, to false lautao. `#` cell bhi yahin fail hoti hai.
- **Base case:** `k` word ka aakhri index hai. Aakhri letter mil gaya, to true lautao.
- **Choose:** letter ko `keep` me save karo, aur cell me `#` likho.
- **Explore:** 4 side padosiyon me se har ek ke liye `traceFrom(k + 1, ...)` call karo. Pehle true par ruko.
- **Unchoose:** `keep` ko wapas cell me likho. Jo mila wo lautao.

```python
def trace_from(grid, word, k, i, j):
    if i < 0 or i >= len(grid) or j < 0 or j >= len(grid[0]) or grid[i][j] != word[k]:
        return False
    if k == len(word) - 1:
        return True
    keep = grid[i][j]
    grid[i][j] = "#"
    ok = False
    for di, dj in STEPS:
        if trace_from(grid, word, k + 1, i + di, j + dj):
            ok = True
            break
    grid[i][j] = keep
    return ok
```

Aur iske chaaron taraf ka function:

```python
def has_trail(grid, word, have):
    for ch in set(word):
        if word.count(ch) > have.get(ch, 0):
            return False
    for i in range(len(grid)):
        for j in range(len(grid[0])):
            if trace_from(grid, word, 0, i, j):
                return True
    return False
```

`have` board ke letters shuru me ek baar ginta hai. Pehla loop **letter-count check** hai: ek sasta test jo kuch words ko bina kisi search ke reject kar deta hai.

True jawab sahi kyun hai? Jin calls ne true lautaya wo cells ki ek chain banati hain, har letter ki ek, har ek pichhli ka side padosi, har ek me sahi letter. Koi cell nahi dohrati, kyunki chain ki har cell me `#` tha jab tak gehri calls chal rahi thi, aur `#` letter test me fail hota hai.

Koi trail kyun nahi chhootti? Word ki koi bhi asli trail lo. Uski start cell `has_trail` try karta hai. Har step par uski agli cell un 4 padosiyon me se ek hai jinhe hum try karte hain, usme sahi letter hai, aur wo ab tak ki trail par nahi, to wo `#` nahi. To search use ant tak follow kar sakta hai. Search pehle koi doosri trail dhoondh sakta hai, jo theek hai: jawab sirf YES ya NO hai.

Chhoti calls par bharosa kyun kar sakte hain? Bache letters dekho, `len(word) − k`. Har call sirf ek letter kam wali calls karti hai, aur aakhri letter base case hai. Vaada ye bhi kehta hai ki board bina badle wapas aata hai, aur unchoose line theek yahi deti hai: gehri calls ne jo kiya wo undo kar diya, aur hum apna `#` undo karte hain.

Letter-count check surakshit kyun hai? Trail har cell zyada se zyada ek baar use karti hai, to word ki trail me har letter utni baar hota hai jitna word me. Agar board me kisi letter ki copies kam hain, to koi trail nahi ho sakti. Check kabhi aise word ko NO nahi kehta jiski trail ho.

#### `abd` ka recursion tree

Har node ek call `f(k, i, j)` hai. Rows aur columns 0 se shuru hote hain. Jo calls pehli line par fail hoti hain wo tree ki leaves hain.

```text
f(0, 0,0) 'a' ok, mark
  f(1, -1,0)   off the board
  f(1, 1,0)    'd' is not 'b'
  f(1, 0,-1)   off the board
  f(1, 0,1) 'b' ok, mark
    f(2, -1,1)   off the board
    f(2, 1,1)    'c' is not 'd'
    f(2, 0,0)    '#' is not 'd'   (the a is on the trail)
    f(2, 0,2)    off the board
    undo b, return false
  undo a, return false
f(0, 0,1)    'b' is not 'a'
f(0, 1,0)    'd' is not 'a'
f(0, 1,1)    'c' is not 'a'
```

12 calls, aur unme se sirf 2 kisi cell ko mark karti hain. Das calls ek hi test ke baad mar jaati hain. Ye tests ke kram se pruning hai: pehle bounds, phir letter.

#### Stack frames, step by step

Ye pehle sample ka word `abcd` hai jaisa call stack use dekhta hai. Board **ek shared grid** hai; har ghatna ke baad hum board likhte hain.

```text
f(k=0, 0,0)            'a' matches; mark            board  #b / dc
  f(k=1, -1,0)           off the board, false
  f(k=1, 1,0)            'd' is not 'b', false
  f(k=1, 0,-1)           off the board, false
  f(k=1, 0,1)            'b' matches; mark          board  ## / dc
    f(k=2, -1,1)           off the board, false
    f(k=2, 1,1)            'c' matches; mark        board  ## / d#
      f(k=3, 0,1)            '#' is not 'd', false
      f(k=3, 2,1)            off the board, false
      f(k=3, 1,0)            'd' matches, last letter: true
    f(k=2, 1,1)            ok = true; undo c         board  ## / dc
  f(k=1, 0,1)            ok = true; undo b           board  #b / dc
f(k=0, 0,0)            ok = true; undo a             board  ab / dc
```

Jawab `YES` hai, aur board theek waisa khatam hota hai jaisa shuru hua tha, to agla word, `abd`, asli board dekhta hai. Kul 10 calls.

> **Note:** Loop pehli safalta par rukta hai, par undo line phir bhi chalti hai, kyunki `break` sirf loop chhodta hai, function nahi. Agar tum loop ke andar `return true` likh do, to `#` board par reh jaata hai. C++ aur Java me loop ki condition `!ok` wahi kaam karti hai jo `break`.

#### Ek galat mod jo dekhne layak hai

Pehli galti hai **undo bhool jaana**. `#` likha jaata hai, search aage chalta hai, aur letter kabhi wapas nahi aata. Doosra sample lo. `chai` milta hai, aur top row ke `c`, `h` aur `a` ki cells `#` reh jaati hain. Phir `poha` ko top row ka `a` chahiye, jo ab `#` hai, aur jawab `NO` hai. Ek word ke andar bhi ye tootta hai: board `aaab` par pehla start do cells mark karke fail hota hai, aur doosra start unhe use nahi kar sakta. **Seekh: calls se pehle jo bhi mark lagao, unke baad hatao. Jo board tum wapas do wo wahi hona chahiye jo tumhe diya gaya tha.**

Doosri galti **moves** ki hai. Kuch log yaaddasht se 8 directions likh dete hain, jaise chess me raja ke liye. Tab canteen board par `hoho` mil jaata hai: ek chhote kone me `h`, `o`, `h`, aur phir aakhri `h` se neeche doosre `o` tak ek kone ka step. Pehle sample par `abd` bhi mil jaata hai: `b` se `d` kone ka step hai. **Seekh: padho ki statement kaunse padosi allow karta hai, aur theek wahi likho.**

Teesri galti hai **mark hi na karna**. Tab trail us cell par wapas chal sakti hai jo wo pehle use kar chuki hai. Board `aa / bb` par word `aba` chalta hai `a`, `b`, aur wapas usi `a` par, aur jawab `YES` hai. Canteen board par `hoho` sirf do cells par `h`, `o`, `h`, `o` chalta hai. **Seekh: mark hi walk ko trail banata hai. Iske bina search walks ginta hai.**

Aakhri wala galat nahi, sirf dheema hai: **letter-count check nahi**. 36 `a` wale 6 × 6 board par word `aaaaaaaaab` ke ant ke liye koi `b` nahi. Check ke bina search haar maanne se pehle har start se nau `a` ki har trail par chalta hai:

| board | word | check ke saath calls | iske bina calls |
|---|---|---|---|
| `ab / dc` | `abd` | 12 | 12 |
| canteen board | `idli` | 0 | 16 |
| 36 cells of `a` | `aaaaaaaaab` | 0 | 299156 |
| 36 cells of `a` | `aaaaaaaaaa` | 18 | 18 |

Aise 50 words ke liye ye lagbhag 15 million calls hain. C++ me ye ab bhi tez hai, par Python me isne hamare yahan 3 ki limit ke saamne lagbhag 2.6 seconds liye. Check har word par kuch gintiyon ki keemat leta hai aur poora search hata deta hai. **Seekh: exponential search se pehle koi sasta tathya dhoondho jo jawab pehle hi tay kar de.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya bounds test letter test se pehle hai, taaki hum kabhi board ke bahar na padhein? Haan.
- Kya `#` letter test me fail hota hai, kyunki words me sirf chhote letters hain? Haan.
- Kya base case "`k` aakhri index hai" hai, letter milne ke baad check hota hai? Haan.
- Kya theek 4 directions hain: upar, neeche, left, right? Haan.
- Kya `#` likhne se pehle letter save hota hai, aur mark ke baad har return se pehle wapas likha jaata hai? Haan.
- Kya search pehli safalta par rukta hai? Haan, `break` ya `!ok` se.
- Kya `have` asli board se ek baar gina jaata hai, aur kya letter-count check starts se pehle hota hai? Haan.
- Kya har cell start ki tarah try hoti hai, sirf pehla match nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain, board `ab / dc`. Frames dikhate hain ki har mili cell par `#` lagta hai, `c` ke bagal me `d` milta hai, wapas aate hue marks hat-te hain, aur phir `abd` ka search tab rukta hai jab `b` ke bagal me koi free `d` nahi.

[[visual:trail-dry-run]]

### Time complexity kya hai?

Lambai `L` ke ek word ki calls gino. Start cell se pehle step ke zyada se zyada 4 vikalp hain, aur har baad wale step ke zyada se zyada 3, kyunki jis cell se aaye wo marked hai. To ek start zyada se zyada lagbhag `4 · 3^(L − 2)` trails banata hai, har ek ke aas-paas kuch fail hoti calls ke saath, aur `R · C` starts hain. 36 cells par `L = 10` ke liye ye bound har word ke liye lagbhag 2.8 million calls hai. Asli ginti kahin kam hai, kyunki board ke kinare aur marked cells kai steps kaat dete hain: saare-`a` board par 299156, jo sabse bura case hai, aur mile-jule letters ke board par sirf kuch das calls, jahan zyadatar branches pehle galat letter par mar jaati hain. To Time complexity sabse bure case me har word ke liye `O(R · C · 3^L)` hai, aur letter-count check sirf `O(L + 26)` jodta hai.

### Space complexity kya hai?

Recursion zyada se zyada `L ≤ 10` calls gehri hai, aur marks khud board me rehte hain, to extra space `O(L)` hai. Letter counts 26 numbers hain.

### Dilchasp observations

- `#` trick ko visited array nahi chahiye, par ye input badalti hai. Agar board kisi aur code ke saath shared hota, to `R × C` booleans ka alag `visited` array zyada surakshit hota. Logic wahi hai.
- 4 directions ka kram koi jawab nahi badalta. Ye sirf ye badalta hai ki pehle kaunsi trail milti hai, aur kitni calls lagti hain.
- Word aur uske ulte ka jawab hamesha same hai: ulti padhi trail bhi trail hai.
- Word ke **kam milne wale sire** se shuru karna bahut bacha sakta hai. 35 `a` aur kone me ek `b` par, `aaaaaaaaab` 5612 calls leta hai par `baaaaaaaaa` 50, kyunki wo akele `b` se shuru hota hai.

### Aam galtiyan

- Undo nahi: baad ke starts aur baad ke words board me chhed dekhte hain.
- Loop ke andar undo line se pehle `return true`: wahi chhed, sirf jab word mil jaaye.
- 4 ki jagah 8 directions: galti se kone ke steps allow ho jaate hain.
- Mark nahi: trail ek cell do baar use kar sakti hai.
- Bounds se pehle letter test karna: `grid[-1]` padhna (Python me wo aakhri row hai, ek chupa bug) ya C++ aur Java me array ke bahar.
- Base case `k == len(word) − 1` ko letter test se pehle test karna: aakhri cell kuch bhi letter rakhe, accept ho jaati hai.
- Sirf pehli cell try karna jisme pehla letter hai: sahi trail kisi aur se shuru ho sakti hai.

### Hamare tests kaunse edge cases check karte hain

1 × 1 board; missing letter wala word; board se lamba word; 6 ki ek row aur 6 ka ek column; aisa word jise ek cell do baar chahiye (`aa / bb` par `aba`); do letters jo sirf kone par chhoote hain; board `aaab`, jahan pehla start undo hona chahiye; 3 × 3 board ki saari 9 cells se hoti ek snake; ek-letter words, dohraaye hue bhi; `a` ki lambi trail jo ek akele `b` par shuru ya khatam hoti hai; `a` ki 36 cells aur aise words jo missing letter par khatam hote hain; aur 50 words jo sab `YES` hain.

### Interview follow-ups

- "Sirf YES nahi, trail print karo." Cells ki ek list rakho: choose step me push, unchoose step me pop, aur base case par uski copy.
- "Word ki saari trails gino." Pehli safalta par mat ruko; 4 calls ke nateeje jodo, aur base case 1 lautata hai.
- "Ek board par 10000 words dhoondho." Har word ka ek search bahut dheema hai. Words ko ek trie me daalo aur board par ek baar chalo, trie ke saath: jaise hi ab tak ke letters se koi word shuru nahi hota, branch mar jaati hai.
- "8 directions allow karo." Directions ki list badlo. Aur kuch nahi badalta.
- "Common letter ke lambe words ke liye ise tez karo." Letter counts check karo, aur word ke us sire se shuru karo jiska letter board par kam hai.

**Seekh: grid search wahi choose, explore, unchoose template hai, board khud state hai; `#` "pehle se use hui" ko letter test me muft me fail karata hai, aur letter wapas likhna wo step hai jo har baad ke search ko imaandaar rakhta hai.**
