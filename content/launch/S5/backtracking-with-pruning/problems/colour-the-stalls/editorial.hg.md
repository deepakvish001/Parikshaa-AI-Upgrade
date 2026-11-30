## Samasya

**`n` stalls ki ek row ko `c` rangon ki canopies milti hain. Kuch stalls ka rang pehle se tay hai; baaki free hain. Do padosi ek rang share nahi kar sakte. Har colouring print karo, stall `0` se shuru karke rangon ko diye gaye kram me try karte hue, aur phir print karo ki kitni hain.**

```text
Input        Output
3 2          GRG
GR           1
?R?
```

Stall 1 `R` par tay hai. Stall 0 pehle `G` try karta hai, aur wo theek hai. Stall 2 ko bhi `R` se alag hona hai, to wo `G` hai. Jab stall 0 `R` try karta hai, to bagal wala tay `R` turant takrata hai, aur wo branch khatam. Sirf `GRG` bachta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me kuch bhi likhne se pehle do cheezein poochho. "Kya koi tay stall niyam tod sakta hai, aur tab main kya print karun?" aur "Jawab kis kram me chahiye?" Yahan input me tay stalls ki aapas me takkar allowed hai aur bas jawab `0` deti hai. Kram diye gaye rangon ka kram hai, alphabet nahi. Colourings ka sahi set alag kram me ho to galat jawab hai.

Chalo statement ko uske **key hisson** me todte hain:

- **Ek row me `n` stalls** hain, number `0` se `n − 1` tak. Stall `i` ke zyada se zyada do padosi hain: `i − 1` aur `i + 1`.
- **`c` rang** hain, har ek ek capital letter. Unka **kram doosri line ka kram hai**. `YRG` ka matlab pehle Y, phir R, phir G.
- Stall ya to **free** (`?`) hai ya **pre-coloured** (ek letter). Pre-coloured stall apna letter **rakhta** hai. Uspar kabhi rang nahi chadhta.
- Ek hi niyam: **padosi alag hon**. Door ke stalls ek rang share kar sakte hain, aur koi rang bina use ke bhi reh sakta hai.
- Hum **har** colouring print karte hain, `n` letters ki string ki tarah, us kram me jo stall `0` pehle rangne aur har stall par rang diye gaye kram me try karne se nikalta hai.
- Phir hum **ginti** print karte hain. Agar ek bhi colouring nahi, to output sirf `0` hai.
- `paintFrom` **recursive** hona chahiye, aur use **har rang rakhte hi usi pal check** karna hai, aakhir me nahi.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int paintFrom(int pos, const string& colours, const string& pattern, string& cur, string& lines) {
    // base case: pos == n: every stall is painted: write cur, return 1
    // choices: all colours if pattern[pos] is '?', else only pattern[pos]
    // for each choice x in order: skip x if it equals cur[pos - 1]
    //     push x, recurse on pos + 1, pop x
    // return the number of colourings found below this call
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ab tak range stalls, aur agla stall `pos`) aur bahar kya aata hai (judi hui lines, aur ek ginti).

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Ek stall ka koi padosi nahi, to har allowed rang chalta hai.
- Kya `c` 1 ho sakta hai? **Haan.** Tab do ya zyada stalls ki row ki koi colouring nahi.
- Kya do tay padosiyon ka rang same ho sakta hai? **Haan.** Tab jawab `0` hai.
- Kya pattern me aisa letter ho sakta hai jo rang nahi? **Nahi.** Usme har letter `c` rangon me se ek hai.
- Kya rang sorted hain? **Nahi.** Unka kram sawaal ka hissa hai.

> **Note:** Sabse bada output 10 free stalls aur 4 rang hai. Pehle stall ke 4 vikalp hain aur har agle ke 3, to `4 · 3^9 = 78732` colourings hain. Har line me 10 letters aur ek newline hai, to output lagbhag 866 KB hai. Isiliye `n` 10 par rukta hai: 11 stalls par output 2.5 MB paar kar jaata.

### Output ke baare me sawaal

- Kitni lines? **Ginti plus ek**, ya theek ek line (`0`) jab kuch nahi chalta.
- Line par kya hai? **`n` letters, bina space.**
- Kya kram apni marzi ka hai? **Nahi.** Ye left-se-rango, diye-gaye-kram-me-try-karo wala kram hai.
- Kya ginti overflow ho sakti hai? **Nahi.** Wo zyada se zyada 78732 hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
n = 3, colours: G R, pattern: ???
GRG
RGR
2
```

**Kyun ye example?** Isme koi tay stall hai hi nahi, to ye akela niyam dikhata hai. Do rangon ke saath sahi row ko badal-badal kar chalna padta hai, aur aisa karne ke sirf do tareeke hain. Dhyan do ki `GRG` pehle aata hai kyunki rang wali line me `G` pehla hai.

```text
n = 3, colours: G R, pattern: ?R?
GRG
1
```

**Kyun ye example?** Ye pehla sample hai. Beech ka tay `R` pehle example ki do rows me se ek hata deta hai. Ye ye bhi dikhata hai ki niyam tay stall par bhi check hona chahiye: jab stall 0 `R` hai, to takkar usi pal milti hai jab hum stall 1 par pahunchte hain.

```text
n = 4, colours: Y R G, pattern: ?G??
YGYR
YGYG
YGRY
YGRG
RGYR
RGYG
RGRY
RGRG
8
```

**Kyun ye example?** Ye doosra sample hai. Rangon ka kram `Y R G` alphabetical nahi hai, aur output usi ko follow karta hai: har `Y` har `R` se pehle aata hai. Jawab ek guna hai, `2 · 1 · 2 · 2 = 8`, kyunki har stall ko sirf apne left wale ko dekhna hai.

Hand run aur dry run ke liye hum pehla sample lenge, aur recursion tree ke liye doosra.

Kuch observations:

- Jab hum left se rangte hain, to `pos` ke **left** wala stall pehle se ranga hai, aur **right** wala nahi. To stall `pos` par hum sirf ek padosi test kar sakte hain: stall `pos − 1`.
- Wo ek test kaafi hai. Padosiyon ki har jodi `(i − 1, i)` theek ek baar test hoti hai, jab stall `i` ranga jaata hai. To agar har rakhna apna test paas kare, to poori row sahi hai.
- Tay stall bas aisa stall hai jiska `c` ki jagah **ek vikalp** hai. Use bhi wahi test paas karna hai.
- Agar koi vikalp test me fail ho, to is tarah shuru hone wali **har** row fail hoti hai. To hum sirf ek row nahi, poori branch chhod sakte hain. "Har step par check" se hume yahi milta hai.
- Maanga gaya kram rows ka **dictionary order** hai, agar har letter ko rang wali line me uski jagah se padho.

### Brute force

Sabse seedha idea hai `n` rangon ki **har** string banana aur achhi wali rakhna. Python ka `itertools.product(colours, repeat=n)` saari `c^n` strings deta hai, aur rang wali line ke dictionary order me deta hai, jo theek maanga gaya kram hai. Har string par hum do cheezein test karte hain: wo pattern se milti hai (har tay stall par uska letter hai), aur koi do padosi barabar nahi.

Chalo pehle sample par haath se chalaate hain, rang `G R`, pattern `?R?`:

```text
GGG  stall 1 is not R          drop
GGR  stall 1 is not R          drop
GRG  matches, G R G alternate  keep
GRR  stalls 1 and 2 are equal  drop
RGG  stall 1 is not R          drop
RGR  stall 1 is not R          drop
RRG  stalls 0 and 1 are equal  drop
RRR  stalls 0 and 1 are equal  drop
count = 1
```

```python
for t in product(colours, repeat=len(pattern)):
    if all(p == "?" or p == x for p, x in zip(pattern, t)) and all(a != b for a, b in zip(t, t[1:])):
        out.append("".join(t))
```

Ye hamara `brute.py` hai, aur ye sahi hai. Par keemat dekho. Ye saari `c^n` strings banata hai, tab bhi jab lagbhag sab buri hon. 10 stalls aur 4 rangon par ye `4^10 = 1048576` strings hain, jinme se 78732 rakhni hain. Ek tay stall bhi kuch nahi badalta: brute phir bhi har string banata hai, aur chaar me se teen ko banane ke baad hi phenkta hai. Isme recursion bhi nahi hai, aur is chapter ki agli samasyayein (queens, grids, sudoku) "sab banao, aakhir me check karo" ke liye bahut badi hain. To chalo wo search banate hain jo chalte-chalte check karta hai.

### Optimal

Chalo **leap of faith** use karte hain. Hum ek vaada karte hain:

> `paintFrom(pos)` sahi kram me har wo sahi colouring print karta hai jiske pehle `pos` stalls `cur` wale hain, aur lautata hai ki kitni print ki. Ye maan sakta hai ki `cur` me khud koi takkar nahi.

Is vaade ke saath function chhota hai:

- **Base case:** `pos == n`. Har stall ranga hai, aur raaste me har jodi test hui, to `cur` ek sahi colouring hai. Use likho aur `1` lautao.
- **Recursive case:** stall `pos` ke vikalp hain diye gaye kram me saare rang agar stall free hai, ya sirf uska apna letter agar wo tay hai. Har vikalp `x` ke liye: agar `pos > 0` aur `cur[pos − 1] == x`, to **use turant chhodo**. Warna `x` push karo, `paintFrom(pos + 1)` call karo, uski ginti `ways` me jodo, aur `x` pop karo. `ways` lautao.

```python
def paint_from(pos, colours, pattern, cur, lines):
    n = len(pattern)
    if pos == n:
        lines.append("".join(cur))
        return 1
    ways = 0
    choices = colours if pattern[pos] == "?" else pattern[pos]
    for x in choices:
        if pos > 0 and cur[pos - 1] == x:
            continue
        cur.append(x)
        ways += paint_from(pos + 1, colours, pattern, cur, lines)
        cur.pop()
    return ways
```

Ye lesson ka **choose, explore, unchoose** template hai: push choose hai, call explore hai, pop unchoose hai. Push se pehle wala `continue` **check** hai. Iski keemat ek tulna hai, aur har baar jab ye chalta hai, ek poora subtree hata deta hai.

Kram sahi kyun hai? Loop stall `pos` ke rang diye gaye kram me try karta hai. Vaade ke hisaab se, rang `x` wali call wo saari colourings print karti hai jo `cur` plus `x` se shuru hoti hain, aur wo sab loop ke agle rang par jaane se pehle nikal jaati hain. To rows stall `pos` ke rang ke hisaab se blocks me aati hain, aur blocks rangon ke kram me hain. Har stall par ye dohraata hai, jo theek rang wali line ke hisaab se dictionary order hai.

Har print hui row sahi kyun hai? Wo pattern se milti hai, kyunki tay stall sirf apna letter deta hai. Aur usme koi takkar nahi, kyunki har jodi `(i − 1, i)` ne apna test tab paas kiya jab stall `i` ranga gaya.

Koi sahi row kyun nahi chhootti? Koi bhi sahi row lo. Har stall par uska rang vikalpon me se ek hai, aur wo test paas karta hai, kyunki row me koi takkar nahi. To search theek usi raaste neeche jaata hai aur base case tak pahunchta hai. Jo hum chhodte hain wo kisi sahi row tak nahi le ja sakta, kyunki left ki takkar kabhi nahi jaati.

Chhoti calls par bharosa kyun kar sakte hain? Bache stalls ki ginti dekho, `n − pos`. Har call sirf ek stall kam wali calls karti hai, aur `n` steps ke baad hum base case par pahunchte hain, jo pakka sahi hai. Agar vaada `k − 1` bache stalls par sach hai, to loop use `k` bache stalls par sach bana deta hai. Yahi induction hai.

#### Doosre sample ka recursion tree

Har node `cur` dikhata hai. Edges rakha gaya rang dikhate hain. Rang `Y R G`, pattern `?G??`.

```text
                          []
          Y /             | R              \ G
          [Y]            [R]              [G]   stall 1 is G: clash, branch ends
           | G            | G
         [YG]           [RG]
       Y /   \ R       Y /   \ R
   [YGY]    [YGR]    [RGY]    [RGR]
   R / \ G  Y / \ G  R / \ G  Y / \ G
  YGYR YGYG YGRY YGRG RGYR RGYG RGRY RGRG
```

Tree me 18 calls hain: 1 root, 3 ek-letter prefixes, 2 do-letter prefixes, 4 teen-letter prefixes, aur 8 leaves. `[G]` branch ek test ke baad mar jaati hai, kyunki stall 1 ka tay `G` usse takrata hai. `[YG]` ke andar rang `G` dikhaya bhi nahi gaya: wo stall 1 ke khilaaf test me fail hota hai aur kisi call se pehle hi chhoot jaata hai. Leaves ko **left se right** padho, to wo output ki aath lines hain.

#### Stack frames, step by step

Ye pehla sample hai jaisa call stack use dekhta hai. Har line ek ghatna hai; indentation gehraai hai. `cur` poore search ke liye **ek shared list** hai.

```text
f(pos=0, cur=[])          x = G: no stall on the left, push G
  f(pos=1, cur=[G])         stall 1 is fixed R: R != G, push R
    f(pos=2, cur=[G, R])      x = G: G != R, push G
      f(pos=3, cur=[G, R, G])   leaf: write "GRG", returns 1
    f(pos=2)                  ways = 1; pop G; x = R: R == R, skip; returns 1
  f(pos=1)                  ways = 1; pop R; returns 1
f(pos=0)                  ways = 1; pop G; x = R: push R
  f(pos=1, cur=[R])         stall 1 is fixed R: R == R, skip; returns 0
f(pos=0)                  ways = 1; pop R; returns 1
```

Main function `GRG` aur phir `1` print karta hai. Har push ka pop usi frame me hai, to jab top call lautti hai, `cur` phir khaali hai. Poore search ne 5 calls ki.

> **Note:** Java aur C me hum `cur` ko `n` letters ka fixed array rakhte hain. Stall `pos` rangna `cur[pos] = x` likhta hai, aur usi stall par agla try use bas overwrite kar deta hai, to pop karne ko kuch nahi. Hum sirf `cur[pos − 1]` padhte hain, jisme hamesha maujooda raaste ka rang hota hai. Reference phir bhi call ke baad `?` wapas likhta hai, taaki unchoose step dikhe.

#### Ek galat mod jo dekhne layak hai

Pehli galti hai **tay stall par bharosa karna**. Soch ye hoti hai: "maalik ne ye rang pehle hi chun liya, to ise check karne ki zaroorat nahi". Code left padosi ko sirf tab check karta hai jab `pattern[pos]` `?` ho. Rang `G R` aur pattern `?G` trace karo. Stall 0 `G` try karta hai aur push karta hai. Stall 1 tay `G` hai, check chhoot jaata hai, aur `GG` print hota hai. Phir `RG`. Output me ek row hai jisme do hare padosi hain. Pehle sample par ye `GRG` ke saath `RRG` bhi print karta hai. **Seekh: tay stall ke vikalp kam hain, niyam kam nahi. Har rakhna wahi test paas karta hai.**

Doosri galti ulti hai: **pattern bhool jaana**. Loop hamesha saare `c` rangon par chalta hai, to tay stall par rang chadh jaata hai. Padosi wala test ab bhi sahi hai, to har print hui row saaf row hai, par ye free stalls ki row ka jawab hai. Pehle sample par ye `GRG` aur `RGR` print karta hai, aur `RGR` me stall 1 hara hai jahan maalik ne laal ke paise diye the. **Seekh: kisi step ke vikalp input se aate hain, sirf niyam se nahi.**

Teesri galti **kaunsa padosi** test karna hai, uske baare me hai. Koi `cur[pos + 1] == x` likhta hai, ye soch kar ki "agla stall alag hona chahiye". Par stall `pos + 1` abhi ranga nahi. Java version me array pattern ki copy se shuru hota hai, to `cur[pos + 1]` me pehle `?` hota hai aur baad me jo bhi rang kisi **pehle ki branch** ne wahan chhoda. Rang `R G` aur pattern `??` trace karo. Stall 0 ko `R` milta hai, stall 1 ka koi right padosi nahi aur wo `R` aur phir `G` leta hai: rows `RR` aur `RG`. Wapas stall 0 par, rang `G` ab `cur[1]` ke purane `G` se tula jaata hai aur chhoot jaata hai. Output `RR`, `RG`, `2` hai: ginti bhi sahi hai, par ek row buri hai aur `GR` gaayab hai. **Seekh: jab left se bharte ho, to sirf left pata hai. Jo rakha gaya hai usse test karo, jo abhi aana hai usse kabhi nahi.**

Aakhri wala galat jawab nahi, par yahi wo jaal hai jiske baare me ye chapter hai: **sirf aakhir me check karna**. Har stall ko har allowed rang se rango aur leaf par poori row test karo. Jawab wahi hain. Keemat wahi nahi:

| row | colourings | calls, har step par check | calls, aakhir me check |
|---|---|---|---|
| `?R?`, rang `G R` | 1 | 5 | 9 |
| `???`, rang `R G B` | 12 | 22 | 40 |
| `?R??R?`, rang `R G` | 0 | 6 | 41 |
| 10 free, rang `R G B` | 1536 | 3070 | 88573 |
| 10 free, rang `R G B Y` | 78732 | 118097 | 1398101 |

4 rangon ke saath late check `4^10` me se har row banata hai, das guna se zyada kaam. 3 rangon ke saath ye lagbhag tees guna hai. **Seekh: niyam ko usi pal test karo jab uske liye zaroori tukde jagah par hon. Leaf par test sirf ek row reject kar sakta hai; gehraai `k` par test uske neeche ki har row reject karta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya base case `pos == n` hai, aur kya wo row likh kar `1` lautata hai? Haan.
- Kya free stall rang wali line ke kram me **saare** rang try karta hai? Haan.
- Kya tay stall **sirf** apna letter try karta hai? Haan.
- Kya test `cur[pos − 1]` se hai, **left** wale stall se, aur kya wo `pos > 0` se guarded hai? Haan.
- Kya test tay stalls ke liye bhi chalta hai? Haan, dono ke liye wahi loop hai.
- Kya har push ka pop call ke theek baad hai? Haan.
- Kya ginti sirf base case se judti hai? Haan.
- Kya output ek string ya list me banakar ek baar print hota hai? Haan: kuch languages me 78732 alag prints dheeme hain.
- C me, kya buffer kaafi bada hai? 11 bytes ki 78732 lines `78732 × 11` bytes me aa jaati hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain, rang `G R` aur pattern `?R?`. Frames dikhate hain ki har rang stall par jaata hai, leaf `GRG` likhta hai, rang phir hat-te hain, aur stall 0 par `R` wali branch apne pehle hi test par khatam hoti hai.

[[visual:stalls-dry-run]]

### Time complexity kya hai?

Calls gino. Tree ki har call ek **bina-takkar prefix** hai: uske stalls pattern follow karte hain aur unme koi barabar padosi nahi, kyunki takkar wala prefix kabhi enter hi nahi hota. `c` rangon ke saath lambai `k` ki zyada se zyada `c · (c − 1)^(k − 1)` bina-takkar rows hain. Har call zyada se zyada `c` steps ka loop chalati hai, aur har leaf `n` letters ki ek row copy karti hai. 10 free stalls aur 4 rangon par ye 118097 calls aur 10 letters ki 78732 rows hain, har language me ek second se kaafi kam. Aam taur par Time complexity `O(c · P + K · n)` hai, jahan `P` bina-takkar prefixes ki ginti hai aur `K` colourings ki. Kyunki akela output hi `K · n` letters hai, aur jab har stall free ho to `P` zyada se zyada `K` ka lagbhag 1.5 guna hai, isse bahut tez kuch nahi ho sakta.

### Space complexity kya hai?

Stack me zyada se zyada `n + 1 = 11` frames hain aur `cur` me zyada se zyada `n` letters, to search `O(n)` use karta hai. Jama hua output `O(K · n)` hai, jo hume waise bhi banana hai.

### Dilchasp observations

- Jab har stall free ho to ginti ka formula hai, `c · (c − 1)^(n − 1)`: stall 0 ke liye `c` vikalp, phir har agle ke liye `c − 1`. Tay stalls formula tod dete hain, isiliye hum search karte hain.
- 2 rangon aur bina tay stall ke hamesha theek 2 colourings hain, do badalti hui rows.
- 1 rang ke saath ek stall par jawab `1` hai aur zyada par `0`.
- Ek tay stall kisi doosre tay stall ko chhue bina bhi jawab `0` bana sakta hai. Rang `R G` ke saath `?R??R?` me dono `R` ke beech ke free stalls `G R` par majboor hain, aur phir doosra `R` takrata hai.
- Pehli print hui row hamesha har stall par sabse pehla allowed rang use karti hai, to wo "greedy" row hai. Agar sirf ek colouring chahiye hoti, to tum pehli leaf par ruk sakte the.

### Aam galtiyan

- Tay stalls par test chhodna: tay stall ke bagal wala free stall uska rang copy kar sakta hai.
- Tay stalls par rang chadhana: output saari-free row ki list hai.
- `cur[pos + 1]` test karna: wo stall abhi ranga nahi.
- Guard `pos > 0` bhool jaana: stall 0 par koi left padosi nahi, aur `cur[pos − 1]` Python me khaali list par error hai aur C++ aur Java me bounds ke bahar.
- Rangon ko sort karna: kram rang wali line ko follow karna chahiye.
- Niyam sirf leaf par check karna: sahi hai, par `c^n` rows banata hai.
- Jab koi colouring na ho to khaali line ya `0` ke saath extra line print karna: output sirf `0` hai.

### Hamare tests kaunse edge cases check karte hain

Ek rang ke saath ek stall; ek rang ke saath do stalls (jawab `0`); ek akela tay stall; do tay padosi jo takraate hain; tay stall ke theek pehle free stall; majboor chain `?R??R?` jo `0` par khatam hoti hai; ulte ya mile-jule kram me diye rang; dono sire ek hi rang par tay; har stall tay; 2 rangon ke saath 10 stalls; aur sabse lamba output, 4 rangon ke saath 10 free stalls, 78733 lines.

### Interview follow-ups

- "Stalls ek **gol ghere** me khade hain, to aakhri stall pehle ke bagal me hai." Aakhri stall par ek aur test jodo: use `cur[0]` se bhi alag hona chahiye. Ye stall `n − 1` par karo, leaf par nahi, taaki branch ab bhi jaldi mare.
- "Stalls ek **grid** banate hain." Row dar row, left se right rango. Jab ek cell rangte ho, uske left aur upar wale padosi pehle se pata hain, to dono test karo.
- "Har rang kam se kam ek baar use hona chahiye." Har rang ki ginti rakho. Agar bache stalls abhi tak na use hue rangon se kam hain, to turant lauto: ye ek **bound** hai, lesson ka doosra pruning tool.
- "Sirf ginti print karo, `n` 50 tak." Tab list karna namumkin hai, aur ginti 78732 se kahin badi hai. Ek baad ka chapter ise har row list kiye bina ginta hai.
- "Sirf pehli colouring print karo." Base case se `true` lautao aur jaise hi koi call `true` kahe loop rok do, jaise lesson ka word search karta hai.

**Seekh: backtracking ki poori tezi ek line se aati hai, wo `continue` jo naye rang ko uske left wale stall se test karta hai; test ko utna jaldi rakho jitna niyam allow kare, aur tree me sirf wahi prefixes bachte hain jo ab bhi jawab ban sakte hain.**
