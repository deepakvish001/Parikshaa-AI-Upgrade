## Samasya

**Ek robot almaariyon `#` wale grid ki tile `S` se shuru hota hai aur `m` commands `U`, `D`, `L`, `R` follow karta hai; almaari par ya grid ke bahar kadam takkar hai aur robot wahin rehta hai. Aakhri row, aakhri column aur takkaron ki ginti print karo.**

```
Input:
3 4
S..#
.#..
....
11
RRRDDLLUULU

Output:
1 1 3
```

Robot 2 baar daayein jaata hai, aur 3rd `R` use row 1, column 4 ki almaari par rakh deta: takkar 1. Phir `D D L L U U` use neeche, baayein aur upar le jaakar start par wapas laate hain. `L` use room se baayein bahar le jaata: takkar 2. `U` use upar se bahar le jaata: takkar 3. Ye row 1, column 1 par khatam hota hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Rows neeche jaati hain, columns daayein.** Row 1 sabse upar wali row hai, column 1 sabse baayein wala column. To `U` row ko chhota karta hai, `D` bada, `L` column ko chhota karta hai, `R` bada.
- **Takkar ki 2 wajah hain.** Agli tile almaari hai, ya agli tile room ke bahar hai. Dono ek jaisi ginti hain.
- **Takkar se chalna khatam nahi hota.** Robot rukta hai aur agli command padhta hai.
- **Start tile khaali hai.** `S` ek normal farsh ki tile hai; robot use chhod kar wapas aa sakta hai.
- **Jawab 1-based hai.** Program ke andar hum rows aur columns 0 se ginenge, aur print karte waqt 1 jodenge.

Hal pata nahi, par dhaancha pata hai:

```
read the grid, find S -> for each command: find the next tile, bump or move -> print
```

> **Note:** Ye problem hal karne me aasaan hai aur galat karne me bhi aasaan. Khatra idea me nahi, 1 line me hai: wo test jo tay karta hai ki agli tile takkar hai ya nahi. Wo line grid padhti hai, aur grid ke bahar ki read theek wahi hai jise pakadne ke liye is chapter ke tools bane hain.

### Input ke sawaal

- Grid kitna bada? **1000 rows aur 1000 columns tak.** Rows aur columns alag ho sakte hain: 2 rows aur 5 columns ka grid allowed hai, aur 1 column ki 1000 rows bhi.
- Kitni commands? **2 · 10^5 tak.** Har ek O(1) kaam hai, to poora chalna tez hai.
- Grid kaise diya hai? **`cols` characters ke `rows` words ki tarah.** To hum har row ko string ki tarah padh sakte hain.

### Output ke sawaal

- Kya print hota hai? **1 line, 3 numbers**: 1 se gini aakhri row aur column, aur takkarein.
- Takkarein kitni badi ho sakti hain? **Zyada se zyada `m`, yaani zyada se zyada 2 · 10^5.** `int` kaafi hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** upar ka 3 × 4 grid `RRRDDLLUULU` ke saath → `1 1 3`.

**Kyun ye example?** Isme dono tarah ki takkar hai: ek almaari (3rd `R`) aur 2 edges (aakhri `L` aur `U`, upar-baayein kone par). Aur robot apni start tile par wapas aata hai, to hum dekhte hain ki `S` khaali tile hai.

**Example 2:** 2 rows aur 5 columns ka grid, `.....` aur `S..#.`, `RRRUURRDD` ke saath → `2 5 3`.

**Kyun ye example?** Grid square nahi hai. Rows aur columns ki koi bhi gadbad aise grid par dikhti hai aur square grid par chhup jaati hai. Robot 3 alag cheezon se bhi takrata hai: almaari, upar wala edge aur neeche wala edge.

**Example 3:** 3 × 3 grid `#.#`, `.S.`, `#.#`, `UDDURLLRUU` ke saath → `1 2 1`.

**Kyun ye example?** Robot beech ke aas-paas ki 4 khaali tiles me se har ek me jaata hai aur wapas aata hai. Jo program robot ko sach me kabhi nahi chalata, uska yahan har jawab galat hai, par jo program rows aur columns mila deta hai, uska sahi, kyunki grid square hai.

Humne haath se kya kiya? Har command ke liye humne **wo tile dekhi jis par robot kadam rakhega**. Use dekhne se pehle humne poocha: **kya ye abhi bhi room me hai?** Agar nahi, takkar. Agar hai, to dekha ki usme almaari hai ya nahi. Sirf room ke andar ki khaali tile ka matlab move hai.

Observations:

- Ek command row ko -1, 0 ya +1 aur column ko -1, 0 ya +1 badalti hai.
- Agli tile `(nr, nc)` hai. Ye takkar hai agar `nr` `0..rows-1` me nahi, ya `nc` `0..cols-1` me nahi, ya tile `#` hai.
- In tests ka order maayne rakhta hai: tile tabhi padhi ja sakti hai jab pata ho ki wo hai.

### Brute force

Ye raha ek version jise galat karna bahut mushkil hai, kyunki isme edge test hai hi nahi. Room ke chaaron taraf almaariyon ke frame wala ek bada grid banao: upar 1 extra row, neeche 1, baayein 1 extra column aur daayein 1.

```
framed = a (rows + 2) x (cols + 2) grid of '#'
copy the room into framed[1..rows][1..cols]
start at the S, which is now at (r + 1, c + 1)
for each command:
    (nr, nc) = next tile
    if framed[nr][nc] == '#': bumps += 1
    else: move
print r, c, bumps     # the frame makes them 1-based already
```

Ye sahi kyun hai? Room se bahar ka kadam frame par girta hai, aur frame poora almaariyan hai, to ye takkar hai, bilkul niyam ki tarah. Aur robot kabhi frame ke paar nahi ja sakta, to `nr` `0..rows+1` me aur `nc` `0..cols+1` me rehta hai: har read framed grid ke andar hai. Ye seedhe tareeke jitna tez hai, O(rows · cols + m), par poora grid ek baar copy karta hai. Hum ise chhote tests ke checker ki tarah use karte hain.

> **Note:** Deewaron ka frame (jise border ya sentinel bhi kehte hain) sirf checker nahi, ek asli trick hai. Ye flood fill aur grid BFS me bhi kaam aata hai, jahan warna edge test kai jagah aata.

### Optimal

Seedha tareeka grid ko jaisa hai waisa rakhta hai aur edge test ko takkar ki condition me daalta hai:

```
for each command:
    nr = r + dr, nc = c + dc
    if nr < 0 or nr >= rows or nc < 0 or nc >= cols or g[nr][nc] == '#':
        bumps += 1
    else:
        r = nr, c = nc
print r + 1, c + 1, bumps
```

Ye safe kyun hai? C++, Java, Python aur JavaScript me `||` (`or`) baayein se daayein chalta hai aur pehle true test par ruk jaata hai. To jab `nr` -1 hai, test `nr < 0` pehle hi true hai, baaki chhoot jaata hai, aur `g[nr][nc]` kabhi nahi padha jaata. Read tabhi hoti hai jab saare 4 edge tests false hon, yaani jab tile grid ke andar ho. Edge tests jaan-boojhkar pehle aate hain.

Ab lalchaane wala galat mod. Bahut log almaari wala test pehle likhte hain, kyunki kahani almaariyon ki hai, aur edges bhool jaate hain: `if (g[nr][nc] == '#') bump; else move;`. Kuch chhote haath ke tests par, jahan robot kabhi room ki deewar ko nahi chhoota, ye chalta hai. **Lekin ye crash hota hai!** Sample 1 par 10th command row 0, column 0 par `L` hai. Program `g[0][-1]` padhta hai. C++ me `string` par `operator[]` index check nahi karta, to ye row se theek pehle wala byte padhta hai. Wo byte `#` nahi hai, to robot column -1 par "chala" jaata hai, map ke bahar. Agli command `U` `g[-1][-1]` padhti hai: ek poora string object jo hai hi nahi, jiske andar kachra address hai. Hamari machine par program wahan segmentation fault se mar jaata hai (runtime error) aur kuch print nahi karta. Doosri machine par ye galat tile print kar sakta hai. Ye kabhi `1 1 3` print nahi karta.

> **Note:** C++ me daayein edge par bhi ek surprise hai. Length `cols` ki `string` ke liye `g[r][cols]` allowed hai aur character `'\0'` deta hai, jo `#` nahi. To daayein edge ka chhoota test robot ko bina kisi crash ke grid se 1 tile bahar jaane deta hai, aur phir aage.

Doosra galat mod rows aur columns mila deta hai: `if (nr < 0 || nr >= cols || nc < 0 || nc >= rows || ...)`. Har test maujood hai, par `nr` ki tulna columns ki ginti se aur `nc` ki rows ki ginti se hoti hai. Square grid par ye ek hi baat hai, to samples 1 aur 3 paas ho jaate hain. Sample 2 me 2 rows aur 5 columns hain. Wahan robot column 2 ke paar nahi ja sakta, kyunki `nc >= rows` `nc = 2` par hi "grid ke bahar" keh deta hai. Aur jab ye row 2 se neeche jaata hai, `nr = 2` `cols = 5` se chhota hai, to test use jaane deta hai aur program `g[2]` padhta hai, 2 rows wale vector ke end ke paar. Ilaaj ek aadat hai: `nr` ke paas `rows` aur `nc` ke paas `cols` likho, aur hamesha aise grid par test karo jo square nahi.

Teesra galat mod 1 chhoota character hai: `if (g[nr][nc] = '#')`. Ye tulna nahi. Ye agli tile me `#` likh deta hai, aur poore expression ki value character `#` hai, jo 35 hai, jo true ginta hai. To har command takkar ban jaati hai, robot kabhi nahi chalta, aur sample 1 par program `1 1 11` print karta hai. Achhi khabar: compiler ise dekh leta hai. Neeche iske baare me aur.

**C++.** Reference grid ko `vector<string>` me padhta hai, `find` se `S` dhoondhta hai, aur `r` aur `c` ko 0-based ints ki tarah rakhta hai. Takkar ka test upar wala 5 hisson ka `||` hai, edges pehle.

**Java.** Grid ek `byte[][]` hai, `DataInputStream` par ek chhote reader se padha hua. Java har array index check karta hai, to chhoota edge test kachra nahi padhta: `g[0][-1]` turant `ArrayIndexOutOfBoundsException` phenkta hai, ek runtime error jo line dikhata hai. Ye badi madad hai, par tabhi jab koi test edge tak pahunche.

**Python.** Ye ek jaal hai jo sirf Python me hai. Python me negative index legal hai: `grid[-1]` **aakhri** row hai, aur `grid[r][-1]` row ki aakhri tile. To chhoota edge test crash nahi karta. Room ke upar se bahar ka kadam chupchaap "ghoom kar" neeche wali row ki ek tile check karta hai. Reference isi wajah se saare 4 edge tests rakhta hai. Neeche se bahar ka kadam, `grid[rows]`, `IndexError` deta hai.

**JavaScript.** `g[-1]` `undefined` hai, aur `undefined[nc]` `TypeError` phenkta hai. `g[r][cols]` bhi `undefined` hai, jo `"#"` nahi. To yahan bhi edge tests pehle aane chahiye.

**C.** Grid memory ka 1 block hai, har row ke `cols + 1` characters. Wahan chhoota edge test padosi row ya block ke aas-paas ke bytes padhta hai: aksar crash nahi, bas galat chalna.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya condition me 4 edge tests `g[nr][nc]` se pehle aate hain?
- Kya `nr` ki tulna `rows` se aur `nc` ki `cols` se hai?
- Kya almaari wale test me `==` hai, `=` nahi?
- Kya `U` row ko chhota aur `D` bada karta hai?
- Kya print karte waqt row aur column me 1 juda hai?

[[code-tabs]]

C++ code rows ko strings ki tarah padhta hai, `S` dhoondhta hai, aur har command ko ek badlaav `dr`, `dc` me badalta hai. Phir 5 tests wala 1 `if` takkar aur move ke beech faisla karta hai. Java code `byte` arrays par yahi karta hai. Python version letters se moves tak ki ek chhoti dictionary use karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur har command dekhte hain.

[[visual:robot-dry-run]]

Pehli 2 `R` commands robot ko row 1, column 3 par le jaati hain. 3rd `R` row 1, column 4 dekhta hai, jo `#` hai: takkar 1. Phir `D`, `D`, `L`, `L`, `U`, `U` sab moves hain, baayein taraf ki khaali tiles ke saath, wapas row 1, column 1 tak. 10th command `L` `nc = -1` deti hai: test `nc < 0` true hai, to robot rukta hai, aur grid nahi padha jaata. Ye takkar 2 hai. 11th command `U` `nr = -1` deti hai: takkar 3, phir bina read ke. Program `1 1 3` print karta hai.

### Tools ise kaise pakadte hain

3 galat programs me se har ek ko alag tool pakadta hai. Samples ko `in1.txt`, `in2.txt` aur `in3.txt` me save karo.

Pehle, warnings typo pakadti hain. `=` wale program par `g++ -Wall -Wextra main.cpp` print karta hai:

```
main.cpp:34:23: warning: suggest parentheses around assignment used as truth value [-Wparentheses]
   34 |         if (g[nr][nc] = '#') {
```

"Assignment used as truth value" compiler ka kehne ka tareeka hai "kya tumhara matlab `==` tha?". Agar sach me wahan assignment chahiye hota, to tum extra parentheses likhte, aur warning chali jaati. Is warning ko kabhi ignore mat karo.

Doosra, sanitizer chhoota edge test pakadta hai. `-g -fsanitize=address,undefined` ke saath compile karo aur sample 1 chalao:

```
g++ -std=c++17 -g -Wall -Wextra -fsanitize=address,undefined main.cpp -o main
./main < in1.txt
```

Ye rukta hai (chhaant kar):

```
ERROR: AddressSanitizer: SEGV on unknown address
The signal is caused by a READ memory access.
    #0 in main main.cpp:31
```

Line 31 `if (g[nr][nc] == '#') {` hai. ASan wo line batata hai jahan galat read hui, jo pehle hi aadha jawab hai. Aur bhi seedha library ka apna check hai. `-D_GLIBCXX_ASSERTIONS` ke saath compile karo (ya `-D_GLIBCXX_DEBUG` ke saath, jo ise bhi chalu karta hai), aur grid ke bahar ka pehla hi kadam, `g[0][-1]`, program rok deta hai:

```
basic_string.h:1258: ... operator[](size_type) ...: Assertion '__pos <= size()' failed.
```

Index -1 ek bahut bada unsigned number ban gaya, aur string jaanti hai ki uska size 4 hai. `<=` par dhyaan do: index `size()` khud allowed hai, isiliye daayein edge 1 tile se phisal sakta hai.

Teesra, ulte bounds square samples par har tool ke neeche paas ho jaate hain, kyunki wahan kuch galat nahi hota. Sample 2 ko `-D_GLIBCXX_DEBUG` ke saath chalao, aur row 2 se neeche ka kadam pakda jaata hai:

```
Error: attempt to subscript container with out-of-bounds index 2, but
container only holds 2 elements.
```

2 elements wala container 2 rows ka vector hai. To tool tabhi madad karta hai jab test bug dikha sake: aisa grid jo square nahi.

Aakhir me, debugger ek condition ke saath grid ke bahar ke pehle kadam par theek ruk sakta hai. `gdb ./main` me `break 31 if nr < 0 || nc < 0 || nr >= rows || nc >= cols` type karo, phir `run < in1.txt`. Ye 10th command par rukta hai. `print nr` `0` dikhata hai, `print nc` `-1` dikhata hai, aur `print ch` `76 'L'` dikhata hai. Tum theek wo command dekhte ho jo room chhodti hai, kuch padhe jaane se pehle.

> **Note:** Is poore module ke liye local flags ka achha set: zyaadatar runs ke liye `-Wall -Wextra -g -fsanitize=address,undefined`, aur jab tum `vector` ya `string` me bahut index karo tab `-D_GLIBCXX_DEBUG`. Ye tumhari machine ke liye hain; judge plain `-O2` se compile karta hai.

**Time complexity:** O(rows · cols + m). Grid padhna har tile ko ek baar chhoota hai, aur har command O(1) hai.

**Space complexity:** Grid ke liye O(rows · cols).

Dilchasp observations:

- **Tile padhne se pehle check karo ki wo hai.** `||` ke saath edge tests pehle aur read aakhir me rakho.
- **Rows ke saath rows, columns ke saath columns.** Square tests swap nahi pakad sakte, to 1 test aisa banao jo square nahi.
- **Har language alag tarah fail hoti hai.** C++ kachra padhta hai ya crash karta hai, Java phenkta hai, Python doosri taraf ghoom jaata hai, JavaScript ko `undefined` milta hai.
- **Compiler `==` ki jagah `=` pakadta hai.** Par tabhi jab tum warnings chalu karo aur unhe padho.

Humne kaise test kiya:

- Brute force, room ke chaaron taraf almaariyon ke frame ke saath, ne har chhota test check kiya.
- Commands ek hi letter ki lambi runs me aati hain, to jo robot band nahi hai wo edges par dhakka deta rehta hai, jo chhoota edge test pakadta hai.
- 1 row, 1 column, 2 × 1000 aur 1000 × 3 ke grids ulte bounds pakadte hain.
- Saare 4 taraf almaariyon se band robot 2 · 10^5 commands me se 2 · 10^5 takkarein deta hai.

Aam galtiyan:

- Edge test nahi, ya edge test read ke baad.
- `nr` ki tulna `cols` se, ya `nc` ki `rows` se.
- `==` ki jagah `=`.
- `U` aur `D` ulte.
- 0-based row aur column print karna.

Is chapter ki related problems: `shelf-position-lookup` (array ke 2 sire, `l = 1` aur `r = n`) aur `checked-schedule-gaps` (input ka ek vaada jise program check kar sakta hai).

Interview follow-ups:

- **Agar takkar par robot rukne ki jagah daayein mude to?** Upar, daayein, neeche, baayein ke liye 0 se 3 tak direction index rakho, aur takkar par use `(d + 1) % 4` kar do. Takkar ka test wahi hai.
- **Agar bahut se robots hon jo ek doosre ko rokte hain to?** Bhari tiles ka ek set ya grid rakho, aur takkar ke test me "wahan doosra robot hai" jodo, phir se edge tests ke baad.
- **Agar room ghoomta ho, yaani daayein se nikalna baayein se ghusna ho to?** Tab `nc = (c + dc + cols) % cols` aur `nr = (r + dr + rows) % rows`, aur edge tests chale jaate hain. Python ka negative index ye behaviour galti se deta hai.

**Revision card:** grid par chalne ke liye takkar ka test `nr < 0 || nr >= rows || nc < 0 || nc >= cols || g[nr][nc] == '#'` hai, isi order me. Rows ki tulna rows se aur columns ki columns se karo, aur aise grid par test karo jo square nahi. `-Wall` `==` ki jagah `=` pakadta hai; `-fsanitize=address` aur `-D_GLIBCXX_ASSERTIONS` grid ke bahar ki read pakadte hain.

**"Kya ye grid ke andar hai?" "kya ye deewar hai?" se pehle poocho, aur baaki compiler aur sanitizer ko check karne do.**
