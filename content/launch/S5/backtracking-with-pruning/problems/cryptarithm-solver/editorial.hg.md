## Samasya

**`DAL+DAL=BALL` jaise letter sum me 2 se 5 addends hain, words me zyada se zyada 8 letters, aur zyada se zyada 10 alag letters. Letters ko alag digits do, do ya zyada letters wale word par leading 0 nahi, taaki sum sahi ho. Solutions gino aur sabse chhota print karo (digits letters ke alphabetical order me padhe gaye). Column-by-column search `solveColumn(col, k, colSum, carry)` likho aur function `solvePuzzle(puzzle)` jo use taiyaar karta hai.**

```text
Input           Output
1               1
DAL+DAL=BALL    750+750=1500
```

L + L ka ant L par hona chahiye, to L 0 hai. A + A ka ant 0 par hona chahiye, to A 5 hai aur 1 carry hota hai. D + D + 1 ka ant 5 par hona chahiye, to D 2 ya 7 hai, aur sirf 7 wo carry chhodta hai jo B ko chahiye. Ek solution: 750 + 750 = 1500.

## Samasya samjho

Seedhe code par mat koodo. Letter sum logon ke liye puzzle jaisa dikhta hai, par ye ek saaf search problem hai: 10 digits, zyada se zyada 10 letters, aur ek rule jo aakhir me sach hona chahiye. Poori kala ye hai ki **jaldi** pata chale ki koi branch nahi tikegi.

> **Note:** Yahan hume **saare** solutions ginne hain, aur sabse chhota bhi batana hai. To search pehle solution par nahi ruk sakti. Har wo branch jisme abhi bhi solution ho sakta hai aakhir tak chalni chahiye, aur tez hone ka ek hi tareeka hai: jaise hi branch koi rule tode, use maar do.

Statement ko uske **key parts** me todte hain:

- Har letter ko **ek digit** milta hai; **alag letters ko alag digits**.
- **Do ya zyada** letters wala word **0 se shuru nahi** ho sakta. Ek letter wala word 0 ho sakta hai.
- Addends ka jod result ke **bilkul** barabar hona chahiye.
- Hum solutions **ginte** hain aur **sabse chhota** print karte hain: letters ke digit strings ko **alphabetical order** me compare karo.
- Ek test me **3 puzzles** tak, har ek ka jawab ek ginti aur, agar ginti 0 nahi, ek hal ki hui line.

Koi logic likhne se pehle, un functions ka shape likh lete hain jo hum bharenge:

```cpp
void solveColumn(int col, int k, int colSum, int carry) {
    // base case: col == number of columns: a solution if carry == 0
    // k < letters in this column: give the k-th addend letter a digit (or use its digit), recurse with k + 1
    // all addend letters known: check the result letter against (colSum + carry) % 10, recurse with col + 1
}

long long solvePuzzle(const string& puzzle) {
    // split into words, check the lengths, find the letters and the leading letters
    // build the columns from the right, then call solveColumn(0, 0, 0, 0)
}
```

### Questions about the input

- Kitne addends? **2 se 5.**
- Ek word kitna lamba hai? **1 se 8 letters**, aur result bhi.
- Kitne alag letters? **Zyada se zyada 10**, to try karne ke liye hamesha kaafi digits hain.
- Kya ek letter kai baar aa sakta hai, ek column me bhi? **Haan.** `GHEE+GHEE=KHEER` me addends me E chaar baar hai.
- Kya koi letter sirf result me ho sakta hai? **Haan.** `DAL+DAL=BALL` me B aisa letter hai.
- Kya word me ek letter ho sakta hai? **Haan**, aur tab wo 0 ho sakta hai, jaise `A+A=A` me A.
- Kya puzzle me spaces hain? **Nahi.** Puzzle capital letters, `+` aur `=` ka ek word hai, to use ek number ki tarah padha ja sakta hai.

### Questions about the output

- Bina solution wale puzzle ke liye kya print karein? **Sirf `0`.**
- Kaun sa solution print karein? **Wo jiske digits, letters ke alphabetical order me, sabse chhoti string banate hain.** Saari strings ki lambai same hai, to "sabse chhoti string" aur "sabse chhota number" ek hi baat hai.
- Ginti kitni badi ho sakti hai? **Zyada se zyada `10!`**, jo `int` me fit hota hai; asal me zyada se zyada kuch hazaar.

`TEA+TEA=CUP` par "sabse chhota" rule dekhte hain. Iske 64 solutions hain. Alphabetical order me letters A, C, E, P, T, U hain.

```text
341+341=682   ->  A=1 C=6 E=4 P=2 T=3 U=8  ->  164238
342+342=684   ->  A=2 C=6 E=4 P=4 ...       (not a solution: E and P would both be 4)
351+351=702   ->  A=1 C=7 E=5 P=2 T=3 U=0  ->  175230
```

Pehli line `164238` deti hai, doosri line solution hi nahi, aur teesri `175230` deti hai, jo badi hai. Hamara program saare 64 check karta hai aur sabse chhoti string `164238` rakhta hai, aur un digits ke saath puzzle print karta hai: `341+341=682`.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
DAL+DAL=BALL   ->  1 solution:  750+750=1500
```

**Kyun ye example?** Ye pehla sample hai. Har column apne right wale column se tay hota hai: L khud se, phir A kyunki column ka ant L par hona chahiye, phir D kyunki column ka ant A par hona chahiye, phir B kyunki sirf carry bacha hai. Ye dikhata hai ki **carry columns ko jodta hai**, aur right se chalne wali search sabse mazboot rules se pehle milti hai.

```text
TEA+TEA=CUP   ->  64 solutions, smallest 341+341=682
RAS+RAS=RASA  ->  0
```

**Kyun ye example?** Ye dono doosra sample hain. Pehle ke kai solutions hain, to program ko sach me ginna padta hai, aur sabse chhota chunne ke liye digit strings compare karni padti hain. Doosre ka koi nahi, result ki lambai ki wajah se: 3-digit number ka dugna zyada se zyada 4 digits ka hota hai, aur tab pehla digit carry 1 hai, to R 1 hai, RAS 200 se kam hai, aur uska dugna 400 se kam. Search ye tab pakadti hai jab aakhri column fail hota hai, par hamara sasta length check nahi pakad sakta: yahan lambaiyan theek hain.

```text
JGPJZP+ZVNGY+VYYVP+NGMGJNJ+NJMGPNZS=YNMDGJDP   ->  1 solution
```

**Kyun ye example?** Ye hamare anti tests se hai. Isme saare 10 letters hain, to jo search digits baantne ka har tareeka try karti hai use `10! = 3628800` tareeke dekhne padte hain. Is ek puzzle par Python me lagbhag 10 seconds lage. Column search ko lagbhag `3.8 · 10^5` calls chahiye, second ka dasva hissa.

### Brute force

Sabse simple sahi idea: letters ko alag digits dene ka har tareeka try karo. Har ek ke liye, agar kisi leading letter ko 0 mila to chhodo, har word ko number banao, aur sum check karo.

```python
for digits in permutations(range(10), len(letters)):
    val = dict(zip(letters, digits))
    if any(val[ch] == 0 for ch in lead):
        continue
    if sum(number(w) for w in words) == number(result):
        count += 1
        # keep the smallest digit string
```

Kyunki `permutations` digit lists badhte kram me deta hai, pehla mila solution sabse chhota hai; par ginne ke liye phir bhi sab se guzarna padta hai. `n` letters ke saath `10 · 9 · ... · (10 − n + 1)` lists hain: 4 letters ke liye 5040, 6 ke liye 151200, aur 10 ke liye 3628800. Hamara `brute.py` yahi hai, aur hum ise chhote puzzles par tez program check karne ke liye chalate hain. 10-letter puzzle par ise lagbhag 10 seconds lagte hain; ek test me aise 3 puzzles par ise TLE milta hai, jo `wrong-all-permutations.py` karta hai.

Isme galat cheez letters ki ginti nahi. Galti hai **kab check karta hai**. Ye ek bhi column dekhne se pehle saare 10 letters ko digits de deta hai. Agar aakhri column pehle hi fail hai (maan lo L + L ka ant L par nahi), to baaki letters bharne ke saare `9!` tareeke barbaad hain.

### Optimal

**Pehli koshish: backtracking, par check sirf aakhir me.** Natural pehla kadam brute force ko backtracking ki tarah likhna hai: pehle letter ko digit do, phir doosre ko, aur aise hi, aur jab saare letters ke paas digits hon tab sum check karo. Ye "choose, explore, unchoose" template hai, aur ye sahi hai. Par ye `permutations` jaisi hi lists banata hai aur unhe usi pal check karta hai, aakhir me. Ye utna hi dheema hai. Ye galat mod hai, aur iska sabak is chapter ka mukhya sabak hai: **backtracking search utni hi tez hai jitna uska sabse pehla check**. Hume letters ka aisa kram chahiye jisme kuch hi letters ke baad koi rule check ho sake.

**Sahi kram: right se column by column.** Dekho kaagaz par kaise jodte ho. Tum aakhri column se shuru karte ho, uske digits jodte ho, total ka aakhri digit line ke neeche likhte ho, aur baaki agle column me carry karte ho. Har column ko sirf apne digits aur apne right se aaya carry chahiye. To agar hum letters ko **right se columns ke kram me** digits dein, to aakhri column ke kuch letters ke baad hi hum result ka aakhri digit check kar sakte hain. Galat choice kuch hi kadmon me mar jaati hai, saare 10 ke baad nahi.

Search ki state ye hai:

- `col`: wo column jis par kaam ho raha hai, right se gina hua (0 aakhri column hai).
- `k`: is column ke kitne addend letters handle ho chuke.
- `colSum`: un letters ke digits ka sum.
- `carry`: right wale column ne is column me kya carry kiya.

`solveColumn(col, k, colSum, carry)` ek chhota kadam leta hai:

1. Agar `col` result ke columns ki ginti ke barabar hai, to har column check ho chuka. Ye solution tabhi hai jab `carry == 0`: bacha hua carry result me ek aur digit maangta. Ise gino, aur agar iski digit string ab tak ki sabse chhoti hai to rakh lo.
2. Agar column me abhi addend letters bache hain (`k` unki ginti se chhota hai), to `k`-va lo. Agar uske paas pehle se digit hai (pichhle column se, ya is column ki pichhli row se), to wo digit jodo aur `k + 1` ke saath aage badho. Agar nahi, to har wo digit try karo jo **used nahi** hai aur is letter ke liye **leading 0 nahi** hai: use choose karo, `k + 1` ke saath explore karo, unchoose karo.
3. Agar column ke har addend letter ke paas digit hai, to column ka result letter `d = (colSum + carry) % 10` hona chahiye. Agar uske paas pehle se digit hai, to wo `d` hona chahiye, warna branch mar jaati hai. Agar nahi, to use `d` milta hai, par sirf tab jab `d` free ho aur leading 0 na ho. Phir naye carry `(colSum + carry) / 10` ke saath `col + 1` par jao.

Teen chhoti tables choices ki poori state rakhti hain. `val[ch]` letter `ch` ka digit hai, ya −1 jab tak uske paas koi nahi. `used[d]` batata hai ki digit `d` pehle se kisi letter ka hai ya nahi. `lead[ch]` batata hai ki `ch` do ya zyada letters wale word ko shuru karta hai ya nahi. Digit choose karna `val[ch]` aur `used[d]` set karta hai; unchoose dono ko clear karta hai. Step 3 ka result letter bilkul isi tarah choose aur unchoose hota hai; fark bas itna hai ki uska digit loop se nahi, hisaab se aata hai.

Step 3 wahi check hai jo search ko tez banata hai. Ye har column par ek baar chalta hai, jaise hi column poora ho, aur har wo branch maar deta hai jiske column ka total galat digit par khatam hota hai.

**Columns banana.** Search se pehle `solvePuzzle` words ko columns ki list me badalta hai. Column `c` me har itne lambe addend ka right se `c`-va letter hai, upar se neeche, aur result ka right se `c`-va letter. `GHEE+GHEE=KHEER` ke liye:

```text
column 0:  E E   result R
column 1:  E E   result E
column 2:  H H   result E
column 3:  G G   result H
column 4:  -     result K
```

Column 4 me koi addend letter nahi: isme sirf carry hai, jo K banna chahiye. Chhote addends bade columns se bas gayab ho jaate hain. Ye list ek baar banane ka matlab hai ki search ko words dobara dekhne nahi padte; wo bas `cols[col]` par chalti hai.

**Search se pehle ke checks.** Result me kam se kam utne letters hone chahiye jitne sabse lambe addend me: jod kabhi apne sabse bade hisse se chhota nahi hota. Aur zyada se zyada ek letter zyada ho sakta hai: `10^L` se kam ke 5 addends milkar `5 · 10^L` se kam hote hain, jisme `L + 1` digits hain. Agar lambaiyan koi rule todti hain, to jawab bina search ke 0 hai. Hamare boundary tests me dono cases hain.

**Search har solution theek ek baar kyun ginti hai?** Puzzle ka har letter kisi column me hai, ya addend letter ki tarah ya result letter ki tarah. Search letter ko uska digit **pehli** baar milne par deti hai, ek tay kram me (right se columns, upar se addend rows, phir result letter), aur us branch ke andar use kabhi nahi badalti. To ek poori branch digits ka ek poora assignment hai, aur do alag branches kisi letter me alag hain. Branch aakhir tak tabhi pahunchti hai jab har column apne carry ke saath sahi tha aur aakhri carry 0 hai, jo theek wahi hai jaise school ka jod sum ko sahi saabit karta hai. To jo leaves hum ginte hain wo theek solutions hain, har ek ek baar.

**Hum pehle solution par kyun nahi ruk sakte.** Is chapter ki doosri searches me pehla mila jawab hi print hota tha, kyunki search choices usi kram me try karti thi jisme jawab compare hota tha. Yahan search digits **column ke kram** me deti hai, par jawab letters ke **alphabetical order** me compare hota hai. Dono kram alag hain, to pehla mila solution zaroori nahi ki sabse chhota ho. `TEA+TEA=CUP` par search pehle `431+431=862` se milti hai (digit string `183246`, letters A C E P T U), phir `341+341=682` (`164238`), phir `351+351=702` (`175230`). Doosra saare 64 me sabse chhota hai. Kyunki waise bhi ginna hai, hum har solution ko ab tak ke best se compare kar lete hain, aur iska kharch har solution par ek string comparison hai.

**Cut: forced digit.** Kabhi column me sirf ek addend letter bina digit ke bachta hai, aur uske result letter ke paas pehle se digit hai. Tab digit koi choice hi nahi. Agar `x` anjaana digit hai, to column kehta hai `(colSum + x + rest + carry) % 10 == result digit`, jahan `rest` uske baad ke jaane hue letters ka sum hai. 0 se 9 tak sirf ek digit ise sach karta hai:

```text
x = (resultDigit - colSum - carry - rest) mod 10
```

To hum sirf wahi `x` try karte hain (agar wo free aur allowed hai), saare das ki jagah. Ek column karke dekhte hain. Maan lo column me addend letters P, Q aur R hain, aur result letter Q. Pichhle columns ne pehle hi P = 3 aur Q = 7 de diye, column me aane wala carry 1 hai, aur R naya hai. Column kehta hai `3 + 7 + R + 1` ka ant 7 par hona chahiye. To `R = (7 − 3 − 7 − 1) mod 10 = (−4) mod 10 = 6`. Check: `3 + 7 + 6 + 1 = 17`, jiska ant 7 par hai, aur carry 1 left jaata hai. Sirf R = 6 try hota hai; agar 6 pehle se used hai, to branch turant mar jaati hai, aur baaki nau digits ko koi chhoota bhi nahi. Ye lesson ke sudoku wala "sabse kam choices pehle" rule hai: ek possible digit wala cell turant bhar diya jaata hai. Ise dhyan se use karna hai: agar wahi letter column me aage dobara aata hai, to wo do baar ginta hai, aur formula galat hai; tab hum force nahi karte.

Ye kitna bachata hai? Kai puzzles par kuch nahi, kyunki column tak pahunchne par uska result letter aksar naya hota hai. Par jab result letters dohraata hai, tab ye kaatta hai. Generated puzzle `HZJ+ODDM+AOJ=AIZAA` par, search iske bina 25574 calls aur iske saath 6939 calls karti hai.

**Doosri languages me `%` ki ek baat.** Value `resultDigit − colSum − carry − rest` aksar negative hoti hai. Python ka `%` `% 10` ke liye hamesha 0 se 9 tak ka number lautata hai. C, C++, Java aur JavaScript me `-7 % 10` `-7` hai. To wo versions `((x % 10) + 10) % 10` likhte hain. Ye bhoolne par forced digit negative ho jaata hai, aur tab `used[d]` array ke bahar padhta hai.

**Pehle sample ka hand run.** `DAL+DAL=BALL`. Right se columns ye hain:

```text
column 0:  L + L   result L
column 1:  A + A   result L
column 2:  D + D   result A
column 3:  (none)  result B
leading letters (no 0): D, B
```

Ye rahi search. Har line ek choice ya ek check hai; `next` ka matlab hai column sahi hai aur search left jaati hai.

```text
col 0: L tries 0      -> 0 + 0 = 0, result L = 0 ok               next (carry 0)
  col 1: A tries 1..9 (0 is used)
         A = 1: 1 + 1 = 2, result L must be 2, but L = 0          dead
         ...
         A = 5: 5 + 5 = 10, result L must be 0, and L = 0 ok      next (carry 1)
    col 2: D tries 1..9 (not 0: leading; not 5: used)
           D = 1: 1 + 1 + 1 = 3, result A must be 3, but A = 5    dead
           D = 2: 2 + 2 + 1 = 5, result A = 5 ok                  next (carry 0)
      col 3: no addends, 0 + 0 = 0, B would be 0: used, and B leads  dead
           D = 7: 7 + 7 + 1 = 15, result A = 5 ok                 next (carry 1)
      col 3: 0 + 1 = 1, B = 1 is free                             next (carry 0)
        col 4: all columns done, carry 0                          solution: A=5 B=1 D=7 L=0
col 0: L tries 1..9   -> L + L ends in L only for L = 0           all dead
```

Ye ek solution hai, letter kram me `5170`, `750+750=1500` ki tarah print hua. Search kul 60 calls karti hai. Brute force `10 · 9 · 8 · 7 = 5040` digit lists dekhta.

**Doosra run: `GHEE+GHEE=KHEER`.** Ye dikhata hai ki carry ek column tay karta hai. Column 0 me E + E se R banna chahiye. E = 0 R ko bhi 0 bana deta, to E kam se kam 1 hai, aur R `2E mod 10` hai. Column 1 me E + E + carry ka ant khud E par hona chahiye, matlab `E + carry` ka ant 0 par. Agar E 5 se kam hai, to column 0 ne kuch carry nahi kiya, aur E ko 0 hona padta: mari. Agar E 5 ya zyada hai, to carry 1 hai, aur E ko 9 hona chahiye. To do columns ke baad sirf E = 9, R = 8 bachta hai, carry 1 ke saath. Column 2 me H + H + 1 ka ant 9 par hona chahiye, to H 4 ya 9 hai, aur 9 le liya gaya: H = 4, aur `4 + 4 + 1 = 9` kuch carry nahi karta. Column 3 me G + G ka ant 4 par hona chahiye, to G 2 ya 7 hai. G = 2 par carry nahi, aur column 4 K = 0 bana deta, leading zero: mari. G = 7 par carry 1 hai aur K = 1. Akela solution `7499+7499=14998` hai, 81 calls me mila.

**Recursion tree.** Wahi run, columns ke hisaab se bana. Sirf wo branches dikhayi hain jo column check pass karti hain.

```text
column 0:  L=0
column 1:    A=5  (carry 1)
column 2:      D=2  (carry 0)          D=7  (carry 1)
column 3:        B=0? used: dead         B=1  (carry 0)
end:                                       solution
```

Har doosri choice us column ke check par mar jaati hai jahan wo bani thi. Isi liye tree itna patla hai: har column sirf wo digits rakhta hai jo us column ko sahi banate hain.

**Right se kyun, left se kyun nahi?** Left se, pehla column jod ka sabse bada digit hai, aur usme aane wala carry hum nahi jaante, kyunki carry uske right ke saare columns par tika hai. Hume carry bhi guess karna padta, aur check kamzor hota. Right se, column 0 me aane wala carry theek 0 hai, aur uske baad ka har carry tab pata hota hai jab hume chahiye. Search ki disha jaankari ki disha ke peeche chalti hai. Ek chhota example: `AB+CD=EF` me left se shuru karna matlab tens column ke liye A, C aur E chunna jab B + D ka carry abhi anjaana hai, to E A + C ya A + C + 1 ho sakta hai, aur check "tens column sahi hai" units column hone tak nahi chal sakta. Right se, B aur D pehle aate hain, F nikalta hai, carry pata hota hai, aur phir tens column turant check hota hai.

**Mushkil puzzle kaisa dikhta hai?** Humne aise puzzles ke liye random search chalayi jo hamare program ko dheema banate hain, ek baar me ek letter badalte hue aur jab call count badha tab badlaav rakhte hue. Sabse bure puzzles me 10 letters, lambe addends, aur aise results hain jinke letters lagbhag har column me naye hain, to har column ko apna check chalne se pehle kai digits try karne padte hain. Sabse dheema jo mila use lagbhag `1.4 · 10^6` calls chahiye, Python me lagbhag aadha second, aur ek test me unme se teen bhi pass ho jaate hain. Isi liye `t` zyada se zyada 3 hai.

**Recursion kitni gehri jaati hai?** Har column ke har addend letter ki ek call, plus result letter ki ek, har column par: zyada se zyada `8 · (5 + 1) = 48`, plus aakhri call: 49. Har language ise apne normal stack se sambhaal leti hai.

## Code likho

`solvePuzzle` puzzle ko words me todta hai, lambaiyan check karta hai, letters ko alphabetical order me list karta hai, leading letters mark karta hai, aur right se columns banata hai. `solveColumn` upar wali search hai. Main function ginti print karta hai aur, jab wo 0 nahi, sabse chhote digits ke saath puzzle dobara likhta hai.

[[code-tabs]]

Har language ki kuch baatein.

- C, C++ aur Java me letters 0 se 25 tak ke numbers (`ch - 'A'`) ki tarah rakhe hain, to `val`, `lead` aur `seen` 26 ke simple arrays hain. Python aur JavaScript khud letters ko keys ki tarah use karte hain.
- `used` me 10 jagahen hain, har digit ki ek. Yahi "alag letters, alag digits" ko sasta banata hai: har try par ek array lookup.
- Sabse chhoti digit string ek string ki tarah rakhi jaati hai aur `<` se compare hoti hai (C: `strcmp`). Har string me har letter ka ek digit hai, to ye numbers compare karne jaisa hi hai.
- Java me `split("\\+")` ko backslashes chahiye kyunki pattern me `+` ka matlab kuch aur hai. C me hum haath se todte hain: letters current word me jaate hain, aur `+`, `=` ya string ka ant use band karta hai.
- `val`, `lead` aur `used` har puzzle ki shuruaat me reset hote hain. Ek test me 3 tak puzzles ke saath, pichhle puzzle se bacha digit chupchaap agle me ek digit rok deta.

Main function `t` padhta hai, phir `t` puzzles, har ek ek word. Har puzzle ke liye wo ginti print karta hai. Jab ginti 0 nahi, wo puzzle text par chalta hai: `+` aur `=` copy hote hain, aur har letter ko alphabetical letter list me uski jagah wale digit se badla jaata hai, jo best digit string se aata hai. `DAL+DAL=BALL` ke liye letter list `ABDL` hai aur best string `5170`, to D 7 banta hai, A 5 aur L 0, aur line `750+750=1500` hai. Line string se banana, `val` se nahi, maayne rakhta hai: search khatam hone par `val` me wahi hota hai jo aakhri branch chhod gayi, jo aakhri unchoose ke baad kuch bhi nahi. Ginti ke saath bhi yahi: wo recursion ke bahar apne variable me rakhi jaati hai.

> **Note:** Forced digit code ki akeli jagah hai jahan digit saare try karne ki jagah hisaab se nikalta hai, to dhyan se test karne ki jagah yahi hai. Jis puzzle par ye baar-baar chalta hai wo `HZJ+ODDM+AOJ=AIZAA` hai; jis par kabhi nahi chalta wo `DAL+DAL=BALL` hai, kyunki wahan har anjaana letter apne column me do baar aata hai. Hamare tests me dono tarah ke hain, aur brute force saare chhoton par reference se sehmat hai.

## Jaancho aur seekho

Chalo pehle sample par search dekhte hain. Frames har us column par rukte hain jo apna check pass karta hai, aur solution par.

[[visual:letter-sum-dry-run]]

**Sanity checks.** Kuch jawab tum haath se nikal sakte ho:

- `A+A=A` ka theek ek solution hai, `0+0=0`: akela letter 0 ho sakta hai, aur 0 hi akela digit hai jisme `a + a = a`.
- `X+X=Y` ke 4 hain: 1 se 4 tak ka X Y = 2X deta hai, aur X = 0 Y = X bana deta.
- `A+B+C+D+E=F` ka koi nahi: paanch alag digits ka jod kam se kam `0 + 1 + 2 + 3 + 4 = 10` hai, jo ek digit me fit nahi hota.
- `A+B=AB` ka koi nahi: `10a + b = a + b` A ko 0 hone par majboor karta hai, par A do-letter word shuru karta hai.

Agar program in par sehmat hai, to leading-zero rule, aakhri carry aur used digits shayad sahi hain.

Ek aur puzzle jo tum dimaag me hal kar sakte ho: `NO+ON=OK`. Dono addends milkar `11 · (N + O)` hain. Result do digits ka ho, iske liye `N + O` zyada se zyada 9 hai, aur tab `11 · (N + O)` ke do barabar digits hote hain, jaise 44 ya 77. To O aur K ek hi digit hote: namumkin. Jawab 0 hai, aur hamare edge test me ye `GO+GO=OUT` ke bagal me hai, jiske 4 solutions hain.

### What is the time complexity?

Worst case me search ab bhi bahut assignments try kar sakti hai: backtracking ka koi chhota bound prove nahi hota. Hum ye keh sakte hain ki har call `O(1)` kaam karti hai, siwaay forced-digit test ke, jo column ka baaki hissa dekhta hai (zyada se zyada 5 letters), aur solution step ke, jo zyada se zyada 10 characters ki digit string banata hai. To time lagbhag calls ki ginti hai, jo humne naapi: sabse bure mile puzzle par lagbhag `1.4 · 10^6`, brute force ke `3628800` poore assignments ke saamne, jinme har ek ke saath poora sum check hota hai. Asli fayda is ratio se bada hai: brute force apni har list par asli kaam karta hai, jabki hamari zyaadatar calls ek comparison ke baad ruk jaati hain. Column search ke liye mushkil hissa ek column me uske check se pehle naye addend letters ki ginti hai: har ek choices ko 10 tak guna karta hai, aur check unme se aakhri ke baad hi kaat sakta hai. Paanch naye letters wala column ek check se pehle `10 · 9 · 8 · 7 · 6 = 30240` tries tak matlab hai. Jo puzzles apne letters faila dete hain, taaki har column sirf ek ya do naye laaye, wo tez hain. Time complexity ko isi tarah socho: calls ki ginti, aur har column me naye letters.

### What is the space complexity?

Input ke alawa `O(1)`: 26 letters ke liye `val` aur `lead`, 10 digits ke liye `used`, columns (zyada se zyada `8 · 5` letters), aur zyada se zyada 49 calls ka stack.

### Interesting observations

- **Variables ka kram hi algorithm hai.** Brute force aur hamari search same letters ke liye same digits me se chunte hain. Fark sirf us kram ka hai jisme letters ko digits milte hain, aur wahi kram tay karta hai ki check kab chal sakta hai. Aisa kram chunna jisme har kuch choices ke baad ek rule poora ho, backtracking ka sabse kaam ka idea hai.
- **Carry wo state hai jo columns ko jodti hai.** Iske bina har column ek alag chhota puzzle hota. Iske saath columns ek zanjeer bante hain, aur search ek chhota number uthaye zanjeer par chalti hai.
- **Result letters saste hain.** Result letter kabhi das digits ke saath try nahi hota: uska digit column se nikalta hai. Jin puzzles me kai letters pehle result me aate hain wo aasaan hain; jin me addends har column me kai naye letters laate hain wo mushkil.
- **Ginna aur sabse chhota chunna ek pass me ho sakta hai.** Hum solutions store nahi karte; hum ek ginti aur ek best string rakhte hain. Ek leaf dono update karti hai.
- **Wahi dhaancha kai puzzles solve karta hai.** Sudoku cells bharta hai aur rows, columns aur boxes check karta hai; ye search letters bharti hai aur columns check karti hai. Dono me tezi aise kram se aati hai jisme bahut kam choices ke baad rule check ho sake, aur forced values pehle bharne se.
- **Dheema program bhi achha checker hai.** Brute force 10 letters ke liye bahut dheema hai, par chhote puzzles par itna simple hai ki us par bharosa kiya ja sake. Sainkdon chhote inputs par tez search ko usse milane se hi humne forced digit aur "sabse chhota" rule par bharosa paaya, jo baariki se galat hone ke liye sabse aasaan hisse hain.
- **Ginti mushkil ka score hai.** Pinky didi ke stall ke liye, theek ek solution wala puzzle imaandaar puzzle hai: dhoondhne ko ek jawab hai, aur player pakka jaan sakta hai jab use mil gaya. 64 solutions wala puzzle, jaise `TEA+TEA=CUP`, bahut aasaan hai; 0 wala ek chaal hai. Ginti hi hamare solver ko achhe puzzles banane ka auzaar banati hai.

### How we checked the prunes

Har chhote test par (7 letters tak) brute force ne, jo columns ya carries ke baare me kuch nahi jaanta, reference jaisi hi ginti aur wahi sabse chhota solution diya. Humne reference ko forced digit band karke bhi saare tests par chalaya: jawab wahi rahe, sirf calls ki ginti badli. Ye rahe calls ke kuch counts:

```text
puzzle                                          letters   brute lists   calls (column search)
DAL+DAL=BALL                                          4          5040                      60
RAS+RAS=RASA                                          3           720                      48
GHEE+GHEE=KHEER                                       5         30240                      81
TEA+TEA=CUP                                           6        151200                     892
JGPJZP+ZVNGY+VYYVP+NGMGJNJ+NJMGPNZS=YNMDGJDP         10       3628800                  377060
DGECFGJ+DAIHJHE+DIA+HGEJGIF+DIB=DDEABGFC             10       3628800                 1401009
```

### How we chose the tests

Har wrong solution ke liye tests nishana lagate hain. Leading-zero bug do-letter words wale lagbhag har puzzle ki ginti badal deta hai: `AB+CD=EF` ke liye wo 476 ki jagah 692 ginta hai, aur uska sabse chhota solution `02+39=41` ban jaata hai. Final-carry bug ko aise sums chahiye jo result se bahar nikal jaayen: usi puzzle ke liye wo 1008 ginta hai, aur `A+B=C` ke liye 32 ki jagah 72, kyunki `5 + 7 = 2` 1 ke bache carry ke saath maan liya jaata hai. Generator ka `trunc` mode aise puzzles jaan-boojhkar banata hai, asli sum ka pehla digit kaat kar. Same-digit bug `AB+CD=EF` ke liye 3240 ginta hai, aur `A+B=C` ke liye 32 ki jagah 55. Dheema brute force anti tests se milta hai: har ek me teen puzzles hain jo saare 10 digits use karte hain, asli sums se bane taaki har ek ka kam se kam ek solution ho.

### Common mistakes

- **Leading zeros allow karna.** `AB+CD=EF` ke liye ye `08 + 15 = 23` jaise sums bhi ginta hai, aur ginti bahut badi ho jaati hai. (`wrong-leading-zero.py`)
- **Aakhri carry bhoolna.** Agar search aakhri column ke baad `carry == 0` check kiye bina khatam hoti hai, to `AB+CD=EF` ke liye `64 + 53 = 117` gina jaata hai, maano result `17` ho. (`wrong-final-carry.cpp`)
- **Ek digit do letters ko.** `used` check ke bina `A+B=C` `1 + 1 = 2` bhi ginta hai. (`wrong-same-digit.java`)
- **Saare `10!` kram try karna.** Sahi, par Python me ek 10-letter puzzle par lagbhag 10 seconds. (`wrong-all-permutations.py`, TLE)
- **Negative `%`** C, C++, Java ya JavaScript me forced digit nikalte waqt.
- **Aise letter ka digit force karna jo column ke baaki hisse me do baar aata hai**: formula maanta hai ki wo ek baar ginta hai.
- **Puzzles ke beech** `val`, `used` aur `lead` **reset na karna**.
- **Result letter ko bina leading-zero test ke digit dena.** Rule result word par bhi lagta hai: `AA+BB=CDC` ko C = 0 nahi maanna chahiye.
- **Solutions ko column kram me compare karna.** Pehla mila solution letter kram me sabse chhota nahi; har solution compare hona chahiye.

### Edge cases our tests check

- Teen akele letters, `A+A=A` (sab zero), aur `A+B=AB` (leading zero ki wajah se koi solution nahi).
- 8 letters ke 5 addends aur 10 letters; aise results jo kisi bhi sum ke liye bahut chhote ya bahut lambe hain.
- Columns jahan ek letter apne hi result letter ke barabar hai (`AB+CB=DB`), aur columns jinme dono taraf same letters hain (`AB+BA=CC`).
- Addends se ek digit lambe results, jahan pehla result letter carry hona chahiye.
- 5640 solutions wala ek puzzle, aur kai solutions wale puzzles ke bagal me 0 solutions wale tests.
- Brute force ke liye random chhote puzzles, asli sums se bane puzzles, aur aise puzzles jinke sums result se bahar nikalte hain (aakhri carry ke liye).
- Anti tests: har test me teen 10-letter puzzles, asli sums se bane taaki 10 me se har digit use ho.
- Hamari random search ke mile teen sabse dheeme puzzles, ek test me saath, ye check karne ke liye ki reference tab bhi tez rahe.

### Interview follow-ups

- **"Ghatana aur guna bhi allow karo."** Ghatana isi tarah chalta hai, carry ki jagah borrow ke saath. Ek word se guna mushkil hai: har column kai digits par tika hai, to column tabhi check karo jab uske saare letters ke paas digits hon, aur letters ka kram aisa rakhne ki koshish karo ki ye jaldi ho.
- **"Theek ek solution wala puzzle dhoondho."** Random sums banao, unhe letters me likho, aur ye counter chalao; jinki ginti 1 hai wo puzzles rakho. Puzzle books aise hi banati hain, aur hamare sample ke liye `GHEE+GHEE=KHEER` aise hi chuna gaya.
- **"Used digits ke liye bitmask use karo."** Array ki jagah 10-bit number: test ke liye `used >> d & 1`, choose ke liye `used | 1 << d`. Isse state itni chhoti ho jaati hai ki argument ki tarah bheji ja sake, to undo karne ko kuch nahi.
- **"Saare solutions kram me print karo."** Search rakho, par digit strings jama karo aur aakhir me sort karo, ya har letter ke liye try hone wale digits ka kram aisa rakho ki solutions sorted niklein.
- **"Base 16 me kaam karo, 16 letters tak."** Har jagah 10 ko base se badlo: digit loop, `%`, `/` aur `used` ka size. Column method ko base se farak nahi padta; brute force, `16!` kramon ke saath, bekaar hai.
- **"Kuch letters pehle se diye hain."** Search se pehle unke digits `val` me daalo aur `used` me mark karo. Har diya hua letter ek muft check ban jaata hai, aur search tez ho jaati hai.

**Reflection: wahi choices behtar kram me das seconds ko second ke dasve hisse me badal sakti hain. Values us kram me do jisme rules check ho sakein, wo chhoti state saath le chalo jo ek check ko agle se jodti hai, aur aisa variable kabhi mat bharo jiski value pehle se forced hai.**
