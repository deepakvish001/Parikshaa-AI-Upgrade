## Samasya

**`-` cells aur `+` deewaron ke ek grid me kuch slots hain: across ya down 2 ya zyada `-` cells ki lines. Hume har slot ke liye theek ek word milta hai. Har word ko ek slot me aise rakho ki cross karne waale slots apne share kiye letter par sahmat hon, aur bhara hua grid print karo. Tests vaada karte hain ki ise karne ka theek ek tareeka hai. Ise ek recursive function `fillSlot(i)` se likho.**

```text
Input                    Output
5 5                      ++M++
++-++                    KHEER
-----                    ++S+A
++-+-                    LASSI
-----                    ++++L
++++-
4
LASSI MESS KHEER RAIL
```

Do words me 5 letters hain aur do me 4. 5-letter words across jaate hain, 4-letter words down, aur crossings tay karti hain ki upar kaunsa across word jaayega.

## Samasya samjho

Seedhe code par mat koodo. Agar hum pehle samasya ko ek system se samajh lein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me aisi puzzle ka pehla sawaal hai "slot theek theek kya hai?" Yahan ye `-` cells ki aisi line hai jise aur lamba nahi kiya ja sakta, aur jisme **kam se kam 2** cells hain. Row me do deewaron ke beech akela `-` cell across slot nahi hai. Wo kisi down slot ka hissa hai. Ye definition sahi pakadna tay karta hai ki tumhe kitne slots milenge, aur wo ginti words ki ginti se match honi chahiye.

Statement ko uske **key parts** me todte hain:

- Grid me zyada se zyada `8 × 8` cells hain. `-` khaali hai, `+` deewar.
- **Slot** across ya down `-` cells ki maximal line hai, jiski length **2 ya zyada** ho.
- **Words** theek utne hain jitne slots, zyada se zyada 8, sab alag.
- Har word **ek** slot me jaata hai, left se right ya upar se neeche padha jaata hai.
- Jahan do slots **cross** karte hain, wahan share kiye cell me dono words ka **same letter** hona chahiye.
- Grid bharne ka **theek ek** tareeka hai. Hum wahi print karte hain.

Koi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```cpp
bool fillSlot(int i) {
    // base case: every slot is filled: return true
    // for each unused word whose length equals the length of slot i:
    //     if a letter clashes with a letter already in the grid: skip the word
    //     write the word into the empty cells of the slot, remember those cells
    //     mark the word used; if fillSlot(i + 1) succeeds: return true
    //     mark the word unused, clear exactly the cells we wrote
    // no word worked: return false
}
```

Abhi har line nahi pata. Par iska vaada pata hai: "**slots `0` se `i - 1` tak me unke words hain; baaki bharo, aur agar ho sake to `true` return karo.**" Pehli call khaali grid par `fillSlot(0)` hai.

### Input ke baare me sawaal

- Kya koi word kisi bhi slot me fit na ho, aisa ho sakta hai? **Nahi.** Tests ek solution ka vaada karte hain, to har word ke liye uski length ka slot hai.
- Kya do words same ho sakte hain? **Nahi.** Saare words alag hain.
- Kya koi `-` cell kisi slot me na ho, aisa ho sakta hai? **Nahi.** Har `-` cell kam se kam ek slot me hai, across ya down.
- Kya ek hi direction ke do slots ek doosre ko chhoo sakte hain? **Nahi.** Ek row me bagal-bagal do lines ek hi lambi line hoti.
- Kya hamesha kam se kam ek crossing hoti hai? **Nahi.** Kuch grids me slots bilkul cross nahi karte. Tab sirf lengths tay karti hain.
- Ye kitna bada hai? **Zyada se zyada** `8 × 8`, aur zyada se zyada `8` words.

### Output ke baare me sawaal

- Kya print karte hain? Grid, har `-` cell me ek letter ke saath aur har `+` waisa hi.
- Kya do sahi grids ho sakte hain? **Nahi.** Tests vaada karte hain ki bharne ka theek ek tareeka hai.
- Kya words ka order, ya har word ka slot print karte hain? **Nahi.** Sirf grid.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
3 5
+-+++          +P+++
-----    ->    MANGO
+-+++          +N+++
2
MANGO PAN
```

**Kyun ye example?** Ye sabse chhota asli crossword hai: ek across slot aur ek down slot, beech me cross karte hue. Lengths akele hi tay kar deti hain (5 aur 3), aur share kiye cell me dono words me `A` hona chahiye. Yahi check hum har letter ke liye karenge.

```text
5 5                      ++M++
++-++                    KHEER
-----                    ++S+A
++-+-                    LASSI
-----                    ++++L
++++-
4
LASSI MESS KHEER RAIL
```

**Kyun ye example?** Ye pehla sample hai, aur yahan lengths tay **nahi** karti. `LASSI` aur `KHEER` dono, dono across slots me fit hote hain. Sirf crossings unhe alag karti hain: upar ki row ke beech se jaane waale down slot ko aisa word chahiye jiska doosra letter upar waale word ka beech ka letter ho. `KHEER` `E` deta hai, aur `MESS` ka doosra letter `E` hai. `LASSI` `S` deta hai, aur kisi 4-letter word ka doosra letter `S` nahi.

```text
6 6
+++---         +++CBA
+++-+-         +++C+A
+++---   ->    +++CBC
++++-+         ++++C+
+++---         +++ACB
++++++         ++++++
6
BCC AAC CBC CCC ACB CBA
```

**Kyun ye example?** Har word me 3 letters hain, to length se har word har slot me fit hota hai. Sirf letters tay kar sakte hain. Search words rakhega, do-teen slots baad clash paayega, aur kai baar words wapas nikaalega. Yahi wo jagah hai jahan laaparwah undo grid tod deta hai, jaise hum dekhenge.

Kuch observations:

- Asli choice hai "**kaunsa word kaunse slot me jaata hai**". Zyada se zyada 8 slots aur 8 words hain, to choices zyada se zyada 8 gehraai ka ek tree banati hain.
- Choice ko **turant** check kiya ja sakta hai: word likhte hi, har crossing letter jo pehle se hai, match hona chahiye. Grid poora hone ka intezaar karne ki zaroorat nahi.
- Do cross karne waale slots ek cell **share** karte hain. Jab hum word wapas nikaalte hain, to share kiya cell ab bhi doosre word ka ho sakta hai. To "undo" dhyaan se karna hoga.

### Brute force

Sabse seedha idea: words ka har order try karo, pehla word pehle slot ko do, doosra word doosre slot ko, aur aise hi aage, aur phir poora grid check karo.

```python
for order in permutations(words):
    cell = {}
    ok = True
    for cells, word in zip(slots, order):
        if len(cells) != len(word):
            ok = False
            break
        for pos, ch in zip(cells, word):
            if cell.setdefault(pos, ch) != ch:
                ok = False
                break
        if not ok:
            break
    if ok:
        print_grid(cell)
        break
```

Ye sahi hai: koi na koi order har word ko uske slot me rakhta hai, aur check sirf wahi order maanta hai jisme har crossing sahmat ho.

Ye kitna dheema hai? 8 words ke saath `8! = 40320` orders hain. Har check zyada se zyada 8 letters ke zyada se zyada 8 words dekhta hai, yaani zyada se zyada 64 letters. Worst case me ye lagbhag 2.6 million letter checks hain. **In limits ke liye ye kaafi tez hai**, Python me bhi: hamara brute force har us test ko pass karta hai jis par wo chalta hai. To is problem me koi test brute force ko TLE nahi dila sakta, aur hum ulta dikhava nahi karte. Jo tests dheeme aur galat ideas ko nishana banate hain, wo galat solutions par nishana saadhte hain.

To backtracking version kyun seekhein? Do wajah.

Pehli, brute force kaam aise barbaad karta hai jo tezi se badhta hai. Maan lo kisi order ke pehle do slots pehle hi clash karte hain. Brute force fir bhi baaki 6 words ke har order ke liye wahi shuruaat dobara banata hai: `6! = 720` baar. 12 words ke saath `12! = 479001600` orders hote, bahut zyada. Backtracking buri shuruaat ko **ek baar** check karta hai aur saare 720 continuations ek saath chhod deta hai.

Doosri, ye theek is chapter ka template hai: choose, explore, unchoose, har step par ek check ke saath. Crossword ek nayi detail jodta hai, jo samasya ka dil hai: **theek kya undo karna hai**.

### Optimal

Hum slots ek ek karke, ek fixed order me bharte hain. Slot `i` ke liye:

1. **Choose:** sahi length ka ek unused word lo. Har letter check karo: cell `-` ho, ya usme pehle se wahi letter ho. Koi bhi letter clash kare to word chhod do.
2. Word likho. Sirf un cells me likho jo `-` hain, aur **un cells ko yaad rakho** ek list `wrote` me. Word ko used mark karo.
3. **Explore:** `fillSlot(i + 1)` call karo. Agar wo `true` return kare, grid bhar gaya: turant `true` return karo.
4. **Unchoose:** word ko unused mark karo, aur **sirf** `wrote` ke cells khaali karo. Phir agla word try karo.

Agar koi word kaam na kare, to `false` return karo, aur caller apna word wapas nikaalega.

Function ke chaar hisse ye hain:

- **Vaada.** `fillSlot(i)` slots `i` aur uske baad waale bharta hai, ye maan kar ki `i` se pehle ke slots bhare hain, aur agar bhar sake to `true` return karta hai.
- **Base case.** `i` slots ki ginti ke barabar hai: sab bhar gaya, `true` return karo.
- **Bharosa.** Har fit hone waale word ke liye use likho, `fillSlot(i + 1)` par bharosa karo ki wo batayega baaki bhar sakta hai ya nahi, aur pehle `true` par ruk jao.
- **Undo.** Agar baaki nahi bhar sakta, to word ko theek waise hi nikaalo jaise wo aaya tha.

Sirf `wrote` ke cells kyun? Pehla sample dekho. Maan lo `KHEER` pehle se upar waale across slot me hai, aur ab hum `MESS` ko uske beech se jaane waale down slot me rakhte hain. Us down slot ke cells `(0, 2)`, `(1, 2)`, `(2, 2)` aur `(3, 2)` hain. Cell `(1, 2)` me `KHEER` ka `E` pehle se hai. `MESS` baaki teen cells me `M`, `S`, `S` likhta hai, aur uski `wrote` list me 3 cells hain, 4 nahi. Agar baad me `MESS` nikaala jaaye, to hum wahi 3 cells khaali karte hain. `E` rehta hai, kyunki wo `KHEER` ka hai, jo abhi bhi apne slot me hai.

Slots dhoondhna ek chhota loop hai. Har direction ke liye, ek `-` cell line shuru karta hai jab us direction me uske pehle waala cell grid ke bahar ho ya `-` na ho. Wahan se hum tab tak chalte hain jab tak cells `-` hain, aur ginte hain. 2 ya zyada length ki line slot hai:

```python
for dr, dc in ((0, 1), (1, 0)):
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != '-':
                continue
            pr, pc = r - dr, c - dc
            if 0 <= pr < rows and 0 <= pc < cols and grid[pr][pc] == '-':
                continue
            length = 0
            while r + dr * length < rows and c + dc * length < cols and grid[r + dr * length][c + dc * length] == '-':
                length += 1
            if length >= 2:
                found.append((r, c, dr, dc, length))
```

Aur search khud:

```python
def fill_slot(i):
    if i == len(slots):
        return True
    r, c, dr, dc, length = slots[i]
    for w in range(len(words)):
        word = words[w]
        if used[w] or len(word) != length:
            continue
        if not fits(word, r, c, dr, dc):
            continue
        wrote = []
        for j in range(length):
            rr, cc = r + dr * j, c + dc * j
            if grid[rr][cc] == '-':
                grid[rr][cc] = word[j]
                wrote.append((rr, cc))
        used[w] = True
        if fill_slot(i + 1):
            return True
        used[w] = False
        for rr, cc in wrote:
            grid[rr][cc] = '-'
    return False
```

Yahan `fits` slot par chalta hai aur pehle hi aise cell par `false` return karta hai jo na `-` ho na word ka letter.

**Pehle kaunsa slot?** Slots ka order jawaab nahi badalta, kyunki jawaab ek hi hai. Par ye kaam bahut badalta hai. Lesson ka niyam hai "**sabse kam choices pehle**". Jis slot ke crossing letters pehle se likhe hain, usme kam words fit hote hain, to usse pehle ki galat choice turant pakdi jaati hai. Jo slot abhi kuch cross nahi karta, wo apni length ka har word maan leta hai.

Hum ek simple fixed order use karte hain, search se pehle ek baar nikaala hua:

1. **Sabse lambe** slot se shuru karo. Lambe words kam hote hain, aur lamba slot kai doosron ko cross karta hai.
2. Phir, baar baar, wo slot lo jo **pehle liye gaye slots ko sabse zyada cross karta hai**. Tie ho to lamba slot, phir jo pehle mila.

Pehle liye gaye slot ke saath har crossing ka matlab hai ki jab hum is slot par pahunchenge to ek letter pehle se fix hoga. To agla slot hamesha sabse zyada constrained hota hai jo hum pehle se jaan sakte hain.

Chalo pehle sample par haath se chalaate hain. Chaar slots, jis order me loop unhe dhoondhta hai:

```text
A1: across from (1, 0), 5 cells
A2: across from (3, 0), 5 cells
D1: down from (0, 2), 4 cells
D2: down from (1, 4), 4 cells
```

Order: `A1` pehle (sabse lamba, pehle mila). Phir `D1` aur `D2` dono `A1` ko cross karte hain, jabki `A2` abhi tak liye gaye kisi slot ko cross nahi karta. `D1` pehle mila tha, to wo slot 1 hai. Ab `A2` `D1` ko cross karta hai, aur `D2` `A1` ko: dono ki ek-ek crossing, aur `A2` lamba hai, to wo slot 2 hai. `D2` slot 3 hai. To order `A1`, `D1`, `A2`, `D2` hai.

Ye raha search tree. Har line ek slot ke liye ek word ki choice hai:

```text
fillSlot(0)  slot A1
├── LASSI
│   └── fillSlot(1)  slot D1: cell (1, 2) holds S
│       ├── MESS   clash: second letter E, grid has S
│       └── RAIL   clash: second letter A, grid has S
│       return false: take LASSI out
└── KHEER
    └── fillSlot(1)  slot D1: cell (1, 2) holds E
        └── MESS   fits, writes 3 cells
            └── fillSlot(2)  slot A2: cell (3, 2) holds S
                └── LASSI   fits, writes 4 cells
                    └── fillSlot(3)  slot D2: (1, 4) holds R, (3, 4) holds I
                        └── RAIL   fits, writes 2 cells
                            └── fillSlot(4): all filled, true
```

Ab frames, step by step:

1. `fillSlot(0)`, slot `A1`. Words is order me hain: `LASSI`, `MESS`, `KHEER`, `RAIL`. `LASSI` me 5 letters hain aur slot khaali hai: fit hota hai. Saare 5 cells likho. Ab `(1, 2)` me `S` hai.
2. `fillSlot(1)`, slot `D1`, 4 cells. `MESS`: uska doosra letter `E` `(1, 2)` ke `S` se milta hai. Clash, chhodo. `KHEER` me 5 letters hain, chhodo. `RAIL`: doosra letter `A` `S` ke saamne. Clash, chhodo. `LASSI` used hai. `false` return karo.
3. Wapas frame 1 me: `LASSI` ko unused mark karo aur uske likhe 5 cells khaali karo. `MESS` try karo: 4 letters, chhodo. `KHEER` try karo: fit hota hai. Likho. Ab `(1, 2)` me `E` hai.
4. Phir se `fillSlot(1)`. `MESS`: `(0, 2)` me `M`, `E` `(1, 2)` se match, `(2, 2)` me `S`, `(3, 2)` me `S`. Fit hota hai, aur 3 cells likhta hai.
5. `fillSlot(2)`, slot `A2`. `LASSI` phir se unused hai. Uska beech ka letter `S` hai, aur `(3, 2)` me `S` hai. Fit hota hai aur baaki 4 cells likhta hai.
6. `fillSlot(3)`, slot `D2`. Iske cells me `R`, `-`, `I`, `-` hain. `RAIL` `R` aur `I` se match karta hai, aur `A` aur `L` likhta hai.
7. `fillSlot(4)`: `i` slots ki ginti ke barabar hai. `true` return karo, aur upar ka har frame turant `true` return karta hai.

Kul 6 calls, aur ek galat choice, jo ek level neeche pakdi gayi.

Step 3 par dhyaan do. Agar `LASSI` unused mark na hota, to step 5 me wo dobara use nahi ho sakta tha, aur search fail ho jaata. **Word ko unmark karna utna hi zaroori hai jitna uske cells khaali karna.**

Doosra sample shaant hai. Order 6-cell across slot se shuru hota hai, phir use cross karne waale do 6-cell down slots. Search pehle `SAMOSA` ko across try karta hai. Pehla down slot phir `LADDOO` leta hai, jiska doosra letter `A` hai. Par doosre down slot ko bhi aisa word chahiye jiska doosra letter `A` ho, aur bacha hua akela word, `HOSTEL`, me `O` hai. `HOSTEL` ko pehle down slot me rakhna bhi isi tarah clash karta hai. To `SAMOSA` nikalta hai, `LADDOO` across jaata hai, aur phir `SAMOSA`, `HOSTEL`, `DESK` aur `DAL` sab pehli koshish me fit ho jaate hain. Ye 8 calls hain, aur do galat choices, dono turant pakdi gayi.

Saari calls ke beech ek grid share karna safe kyun hai? Ek invariant ki wajah se: **jab `fillSlot(i)` `false` return karta hai, to grid aur `used` marks theek waise hote hain jaise uske shuru hone par the.** Ye tab sach hai jab koi word fit nahi hota, kyunki kuch badla nahi. Ye tab bhi sach hai jab words try hue, agar gehri calls ke liye sach hai: har word kuch cells likhta hai, gehri call grid ko waisa hi chhodti hai jaisa use mila, aur phir hum theek wahi cells khaali karte hain aur theek wahi word unmark karte hain. To leap of faith se, ye har call ke liye sach hai. Jab call `true` return karti hai, to hum jaan-boojh kar kuch undo nahi karte: bhara hua grid hi jawaab hai.

Ab kaam ginte hain, aur dekhte hain slot order kya deta hai. Humne apne kuch tests par teen orders ke liye `fillSlot` ki calls gini: hamara order, seedha reading order (pehle across slots, phir down slots, har ek upar se), aur akela "sabse lamba pehle":

```text
puzzle                          our order   reading order   longest only
first sample                    6           7               7
second sample                   8           8               8
8 x 8 grid, 8 words             9           49              27
all words 3 letters, 8 x 8      87          1418            1418
all words 4 letters, 8 x 8      47          2277            2277
all words 5 letters, 8 x 8      115         3988            3988
made-up words of A and B        12          18              14
```

Jab saare words ki length same hai, "sabse lamba pehle" bilkul madad nahi karta: har slot barabar lamba hai, to ye reading order par aa jaata hai. Tab saare across slots pehle aate hain. Wo ek doosre ko cross nahi karte, to pehle chaar-paanch slots ke liye check karne ko kuch nahi, aur down slots ke clash dhoondhne se pehle search un words ki lagbhag har arrangement try kar leta hai. Hamara order across, phir uske beech se down, phir dobara across jaata hai, to clash buri choice ke ek level baad hi dikh jaata hai.

Ye har ginti time limit ke saamne bahut chhoti hai. Par sabak wahi hai jo sudoku example ne sikhaya: **wahi search behtar order ke saath 30 guna kam kaam kar sakta hai**, aur badi puzzles par yahi tez aur na-mumkin ke beech ka fark hai.

> **Note:** List `wrote` hi undo ki poori trick hai. Slot ke saare cells "uske apne" nahi hote: crossing cells doosre words ne likhe the. Yaad rakho ki **is** word ne kya likha, aur sirf wahi khaali karo. Poora slot khaali karna simple lagta hai aur galat hai.

Ab kuch galat mod jo dekhne laayak hain.

**Galat mod 1: sirf length check karna.** Koi jab bhi length fit ho, word slot me likh deta hai, jo bhi wahan ho use overwrite karke. Pehle sample par search kabhi fail nahi hota, to kabhi wapas nahi jaata: `LASSI` upar jaata hai, `MESS` `(1, 2)` ke `S` ko `E` se overwrite karta hai, `KHEER` neeche jaata hai, aur `RAIL` do aur letters overwrite karta hai. Ye ye grid print karta hai:

```text
++M++
LAESR
++S+A
KHEEI
++++L
```

Upar ki row `LAESR` padhti hai, jo list ka word bhi nahi. **Sabak: check hi pruning hai. Iske bina search lengths ki pehli arrangement maan leta hai aur kabhi backtrack nahi karta.**

**Galat mod 2: undo par poora slot khaali karna.**

```cpp
used[w] = false;
for (int j = 0; j < s.len; j++) grid[s.r + s.dr * j][s.c + s.dc * j] = '-';
```

Ye crossing cells bhi khaali kar deta hai. Wo letters un words ke hain jo abhi bhi apne slots me hain, par ab grid me wahan `-` hai. Crossing slot me try hone waala agla word khaali cell dekhta hai aur khushi se alag letter likh deta hai. Upar ke teesre example par, jahan saare words 3 letters ke hain, ye version aisa grid print karta hai jiski upar ki row `CBA` ki jagah `AAC` hai, aur crossings sahmat nahi. Ye sirf crossing par asli backtrack ke baad dikhta hai, isliye tests me aise grids hain jahan har word ki length same hai aur search kai baar backtrack karta hai. **Sabak: theek utna undo karo jitna kiya, na zyada na kam.**

**Galat mod 3: akele cells ko slot maanna.** Koi lines sahi dhoondhta hai par length 1 ki lines bhi rakh leta hai. Pehle sample me cell `(0, 2)` across ek cell ki line hai, to wo "across slot" ban jaata hai. Ab words se kahin zyada slots hain. Kisi word me 1 letter nahi, to wo slots kabhi nahi bhar sakte, search har jagah fail hota hai, aur program khaali grid print karta hai. **Sabak: definition padho. Slot me kam se kam 2 cells hain.**

**Galat mod 4: pehla fit hone waala word lena aur kabhi wapas na jaana.** Ek greedy version har slot me pehla fit hone waala word rakhta hai aur aage badh jaata hai. Pehle sample par wo `LASSI` upar rakhta hai, phir down slot ke liye koi word nahi paata, aur uske paas jaane ko koi jagah nahi. **Sabak: abhi fit hone waala word ka matlab baad me fit hone waala grid nahi. Isiliye hume backtrack chahiye.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya slot finder line sirf wahan shuru karta hai jahan pehle waala cell grid ke bahar ho ya `-` na ho? Haan.
- Kya ye sirf 2 ya zyada length ki lines rakhta hai? Haan.
- Kya check har letter ko un cells se milata hai jo `-` nahi? Haan.
- Kya hum sirf `-` cells me likhte hain, aur theek unhe yaad rakhte hain? Haan.
- Fail hui gehri call ke baad, kya hum word unmark karte hain **aur** yaad rakhe cells khaali karte hain? Haan, dono.
- Jab gehri call `true` return kare, kya hum bina undo kiye turant `true` return karte hain? Haan.
- Kya base case `i` slots ki ginti ke barabar hai? Haan.

Kuch language notes. C++ me ek `Slot` struct `r`, `c`, `dr`, `dc` aur `len` rakhta hai, aur `wrote` pairs ka chhota vector hai. Java me slot ek `int[5]` hai aur `wrote` cell numbers `r * cols + c` ka `int` array hai, ek counter ke saath. C me slots `int[5]` ke fixed array me rehte hain, aur order chune gaye slot ko baaki slots ke aage le jaakar banta hai. Python aur JavaScript tuples ya arrays aur `wrote` ke liye list use karte hain. Har language me recursion zyada se zyada 9 calls gehri hai, to stack kabhi problem nahi.

[[code-tabs]]

Dekho search kitna chhota hai. Asli kaam ye tay karne me tha ki kya undo karna hai aur agla kaunsa slot bharna hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har likha gaya word, har clash karne waala word, aur wo ek word jo wapas nikaala jaata hai.

[[visual:crossword-dry-run]]

### Time complexity kya hai?

Time complexity `O(calls · k · L)` hai, jahan `k` words ki ginti hai aur `L` slot ki length: har call zyada se zyada `k` words try karti hai aur har ek ke liye zyada se zyada `L` letters check karti hai. Worst case me calls ki ginti badi ho sakti hai, words rakhne ke tareekon tak, jo zyada se zyada `k!` hai. Checks aur order ke saath, hamare tests ko zyada se zyada 115 calls chahiye. Slots dhoondhna aur order karna ek baar `O(rows · cols)` aur `O(k^3 · L^2)` leta hai, jo `k ≤ 8` ke liye bahut chhota hai.

### Space complexity kya hai?

`O(rows · cols + k)`: grid, `used` marks aur slots. Stack me zyada se zyada 9 frames hote hain, har ek ke saath zyada se zyada 8 cells ki `wrote` list.

### Dilchasp observations

- Jawaab slot order par nirbhar nahi, par kaam karta hai: hamare same-length tests par 30 guna tak kam calls.
- Jab saare words ki lengths alag hon, to koi search hi nahi: har slot ke liye uski length ka theek ek word hai.
- Same length ke do slots jo kuch bhi cross nahi karte, unka jawaab kabhi unique nahi ho sakta, kyunki do words adla-badli kar sakte hain. To hamare tests me same length ke do slots kabhi dono akele nahi hote.
- Bina kisi deewar ka grid, jaise `2 × 3`, bhi chalta hai: har row aur har column ek slot hai.
- Base case kuch print nahi karta. Caller `fillSlot(0)` return hone ke baad grid print karta hai, kyunki bhara hua grid apni jagah rehta hai.

### Aam galtiyan

- Cells me pehle se rakhe letters check kiye bina word likhna.
- Undo par slot ka har cell khaali karna, sirf is word ke likhe cells ki jagah.
- Fail hone ke baad word ko unused mark karna bhool jaana, taaki wo kabhi dobara try na ho.
- Akele `-` cell ko slot maanna.
- Gehri call se `true` aane ke baad bhi undo karna, jo bhara hua grid khaali kar deta hai.
- Ek line ke beech me nayi line shuru karna, jisse wahi slot do baar milta hai.

### Edge cases jo hamare tests check karte hain

Ek slot waala grid, across aur down; sabse badi length 8 ke words; do words jo apne pehle letters, aakhri letters, ya beech me cross karte hain; do slots jo cross nahi karte; ek across word se latakte teen words; 8 words waala `8 × 8` grid; bina deewar ka `2 × 3` grid; aise grids jahan har word ki length same hai, jo crossings par kai backtracks karwaate hain; aur sirf 2 ya 3 letters se bane words, jahan kai words lagbhag fit hote hain.

### Interview follow-ups

- "Kuch puzzles ko bharne ka **koi** tareeka nahi. `NO` print karo." Jab `fillSlot(0)` `false` return kare, grid ki jagah `NO` print karo.
- "Grid bharne ke tareeke **gino**." Pehle `true` par mat ruko: base case par 1 jodo, aur hamesha undo karo. Hamara generator aur validator theek yahi karte hain taaki jawaab unique ho.
- "Agla slot search ke **dauraan** chuno, abhi fit hone waale sabse kam words ke hisaab se." Ye hamare order ka dynamic roop hai. Har call par ek scan lagta hai, aur badi puzzles par aksar jitna lagta hai usse zyada bachata hai.
- "Word list ek poori dictionary hai, har slot ke liye theek ek word nahi." Tab har slot koi bhi word le sakta hai, aur word dobara use ho sakta hai. Template wahi hai; `used` ka niyam aur candidate lists ka size badalta hai, to length aur letter ke hisaab se index zaroori ho jaata hai.

**Reflection naye idea ko purane se jodta hai: crossword choose–explore–unchoose template hai har step par check ke saath, aur ek naya idea ye hai ki cross karne waale slots cells share karte hain, to undo ko sirf is word ke likhe cells khaali karne chahiye, aur achha slot order har crossing check ko us choice ke theek baad rakhta hai jise wo test karta hai.**
