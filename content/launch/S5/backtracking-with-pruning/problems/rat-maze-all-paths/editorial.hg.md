## Samasya

**Khule cells (`1`) aur deewaron (`0`) ke ek `n × n` maze me, upar-left cell se neeche-right cell tak ka har wo raasta list karo jo neeche, left, right ya upar chalta hai aur kabhi kisi cell ko do baar use nahi karta. Raaston ko `D`, `L`, `R`, `U` ki strings ki tarah dictionary order me print karo, phir unki ginti. Ise ek recursive function `findPaths(r, c, path, out)` se likho.**

```text
Input    Output
3        DRDR
110      RDDR
110      2
011
```

Golu neeche, right, neeche, right ja sakta hai, ya right, neeche, neeche, right. `DRDR` pehle aata hai kyunki `D < R`.

## Samasya samjho

Seedhe code par mat koodo. Agar hum pehle samasya ko ek system se samajh lein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me sabse pehle poochho "raaste kis order me print karne hain?" Yahan order strings ka dictionary order hai, `D < L < R < U` ke saath. Ye order sanyog se chaaron letters ka alphabetical order hai, aur hum isi ka faayda uthayenge.

Statement ko uske **key parts** me todte hain:

- Maze `n × n` hai, `n` 2 se 7 tak.
- Golu `(0, 0)` se shuru karta hai aur khaana `(n - 1, n - 1)` par hai.
- Ek move bagal ke **khule** cell me jaata hai: `D`, `L`, `R` ya `U`.
- Ek raaste me har cell **zyada se zyada ek baar** use hota hai.
- Raasta khaane par **ruk** jaata hai.
- Hum **har** raasta print karte hain, **dictionary order** me, aur phir **ginti**.

Koi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```cpp
void findPaths(int r, int c, string& path, vector<string>& out) {
    // base case: (r, c) is the food: save path
    // for each move in the order D, L, R, U:
    //     if the next cell is inside, open and not visited:
    //         mark it, add the letter, recurse, remove the letter, unmark it
}
```

Abhi har line nahi pata. Par iska vaada pata hai: "**Golu `(r, c)` par hai, `path` ke cells mark hain; khaane tak aage jaane ka har tareeka `out` me jodo, dictionary order me.**" Pehli call `findPaths(0, 0, "", out)` hai, jisme sirf start mark hai, aur wo bhi sirf tab jab start khula ho.

### Input ke baare me sawaal

- Kya start deewar ho sakta hai? **Haan.** Tab koi raasta nahi aur hum sirf `0` print karte hain.
- Kya khaana deewar ho sakta hai? **Haan.** Wahi jawab.
- Kya dono corners khule hone par bhi koi raasta na ho, aisa ho sakta hai? **Haan**, jab deewaron ki ek line maze ko do hisson me kaat de. Tab bhi hum sirf `0` print karte hain.
- Kya maze hamesha square hai? **Haan**, `n × n`.
- Ye kitna bada hai? **Zyada se zyada `7 × 7`**, aur tests vaada karte hain ki zyada se zyada 20000 raaste hain.

### Output ke baare me sawaal

- Jab koi raasta nahi, to kya print karte hain? **Sirf** line `0`.
- Kya do raaste ek hi string ho sakte hain? **Nahi.** Moves ki string raaste ko poori tarah tay karti hai.
- Kya ek raasta doosre ki shuruaat ho sakta hai? **Nahi.** Raasta khaane par ruk jaata hai, aur ek raaste me khaane se guzar kar aage nahi nikla ja sakta.
- Raasta kitna lamba hai? Zyada se zyada **48** moves: 49 cells, har ek ek baar.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
2
11      ->  DR
11          RD
            2
```

**Kyun ye example?** Ye sabse chhota khula maze hai. Corner tak pahunchne ke theek do tareeke hain. Ye order bhi dikhata hai: `RD` se pehle `DR`, kyunki `D < R`.

```text
3
111     ->  RDDR
011         RDRD
111         RRDD
            RRDLDR
            4
```

**Kyun ye example?** Ye doosra sample hai. Raasta `RRDLDR` **left** chalta hai. Raaston ko sirf right aur neeche nahi jaana hota. Ye ek mushkil jagah par dictionary order bhi dikhata hai: `RRDD` aur `RRDLDR` dono `RRD` share karte hain, aur phir `D < L`, to yahan chhota waala pehle aata hai. Dictionary order "chhota pehle" nahi hai.

```text
3
011     ->  0
111
111
```

**Kyun ye example?** Start khud deewar hai. Baaki maze poora khula hai, aur ek laaparwaah program phir bhi usme ghoomega. Sahi jawab sirf `0` hai.

Kuch observations:

- Har raasta **choices ka silsila** hai: har cell par zyada se zyada 4 moves me se ek chuno. Ye ek recursion tree hai.
- Ek cell **ek raaste ke andar** repeat nahi ho sakta, par alag raaste cells share kar sakte hain. To wapas aate waqt visited mark **undo** karna padta hai.
- Output khud bada ho sakta hai: 20000 lines tak. Kuch bhi karein, kam se kam unhe print to karna hi hai.

### Brute force

Sabse seedha idea: saare raaste kisi bhi order me dhoondho, phir sort karo. Ek seedha version har step par nayi copies banata hai:

```python
def walk(r, c, seen, path):
    if (r, c) == (n - 1, n - 1):
        found.append(path)
        return
    for dr, dc, letter in ((0, 1, 'R'), (1, 0, 'D'), (0, -1, 'L'), (-1, 0, 'U')):
        nr, nc = r + dr, c + dc
        if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == '1' and (nr, nc) not in seen:
            walk(nr, nc, seen | {(nr, nc)}, path + letter)

found.sort()
```

Ye sahi hai. Copies `seen | {(nr, nc)}` aur `path + letter` ka matlab hai ki kuch undo nahi karna: har call ka apna set aur apni string hai. Aur aakhri `sort()` raaston ko dictionary order me rakh deta hai, chahe wo kisi bhi order me mile hon.

Keemat copies me hai. Har call 49 cells tak ka set aur 48 letters tak ki string copy karti hai. Yahan ye theek hai, par ye wo template chhupa deta hai jo hum seekhna chahte hain, aur ise ant me sort chahiye. Chalo saaf version banate hain.

### Optimal

Hum lesson ka grid template use karte hain: **choose, explore, unchoose**, ek shared `visited` grid aur ek shared `path` list ke saath.

1. **Choose:** agla cell visited mark karo aur uska letter `path` par push karo.
2. **Explore:** naye cell se `findPaths` bulao.
3. **Unchoose:** letter pop karo aur cell unmark karo.

Step 3 hi sharing ko surakshit banata hai. Jab call lautti hai, `visited` aur `path` bilkul waise hain jaise step 1 se pehle the, to loop ka agla move saaf state se shuru hota hai.

Ab order. Hum moves ko `D`, `L`, `R`, `U` order me try karte hain, jo unke letters ka alphabetical order hai. Tab raaste **pehle se sorted** nikalte hain. Kyun?

Do alag raaste `A` aur `B` lo, dictionary order me `A < B`. Koi bhi doosre ki shuruaat nahi hai (raasta khaane par rukta hai). To wo kuch pehle letters par milte hain aur phir ek position `k` par alag hote hain: wahan `A` ka letter `B` se chhota hai. Dono raaste ek hi call se guzarte hain: wo call jo unke saajhe pehle `k` letters ke baad aati hai. Us call me loop moves ko alphabetical order me try karta hai, to `A` ke letter waali branch `B` ke letter waali branch shuru hone se pehle **poori** ghoom li jaati hai. Pehli branch ka har raasta, `A` samet, doosri branch ke har raaste, `B` samet, se pehle jud jaata hai. To `A` `B` se pehle print hota hai. Ye har pair ke liye sach hai, to poori list sorted hai.

"Koi bhi doosre ki shuruaat nahi" waala hissa maayne rakhta hai. Agar raasta khaane ke baad aage ja sakta, to chhota raasta `RD` khaane par jud jaata, aur lamba `RDxx...` baad me usi call se aata. Sanyog se wo bhi dictionary order hi hai, kyunki prefix chhota hota hai. Par hamari samasya me ye ho hi nahi sakta: statement ke hisaab se khaane tak pahunchna raasta khatam karta hai.

Function ke chaar hisse ye hain:

- **Vaada.** `findPaths(r, c, path, out)` `(r, c)` se khaane tak ka har raasta, `path` ko aage badhaate hue, dictionary order me jodta hai.
- **Base case.** `(r, c)` khaana hai: `path` ko `out` me jodo aur lauto.
- **Bharosa.** Har allowed move ke liye, `D`, `L`, `R`, `U` order me: use choose karo, bharosa karo ki call is letter se aage badhne waala har raasta jodegi, use unchoose karo.
- **Skip.** Move allowed nahi agar wo maze se bahar jaaye, deewar se takraaye, ya visited cell par utre.

```python
MOVES = [(1, 0, 'D'), (0, -1, 'L'), (0, 1, 'R'), (-1, 0, 'U')]

def find_paths(r, c, path, out):
    if r == n - 1 and c == n - 1:
        out.append("".join(path))
        return
    for dr, dc, letter in MOVES:
        nr, nc = r + dr, c + dc
        if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == '1' and not visited[nr][nc]:
            visited[nr][nc] = True
            path.append(letter)
            find_paths(nr, nc, path, out)
            path.pop()
            visited[nr][nc] = False
```

Aur call: `if grid[0][0] == '1': visited[0][0] = True; find_paths(0, 0, [], out)`. Phir hum `out` aur uski lambai print karte hain.

Chalo pehle sample par haath se chalate hain:

```text
     c0 c1 c2
r0   1  1  0
r1   1  1  0
r2   0  1  1
```

Ye raha poora tree. Har line ek call hai; dead end wo call hai jise na koi move milta hai na raasta:

```text
(0,0)
├── D (1,0)
│   └── R (1,1)
│       ├── D (2,1)
│       │   └── R (2,2)   food: add DRDR
│       └── U (0,1)       dead end: D, L visited, R wall
└── R (0,1)
    └── D (1,1)
        ├── D (2,1)
        │   └── R (2,2)   food: add RDDR
        └── L (1,0)       dead end: D wall, R and U visited
```

Ab frames, step by step:

1. `find_paths(0, 0)`. `D` try karo: `(1, 0)` khula hai. Use mark karo, path `D`.
2. `find_paths(1, 0)`. `D` deewar `(2, 0)` se takraata hai, `L` maze se bahar jaata hai. `R`: `(1, 1)` khula hai. Path `DR`.
3. `find_paths(1, 1)`. `D`: `(2, 1)` khula hai. Path `DRD`.
4. `find_paths(2, 1)`. `D` maze se bahar, `L` deewar. `R`: `(2, 2)`, path `DRDR`. Wo call khaana hai: `DRDR` jodo. Frame 4 me wapas, `R` pop karo; `U` `(1, 1)` hai, visited. Lauto.
5. Frame 3 me wapas, `D` pop karo, `(2, 1)` unmark karo. `L` `(1, 0)` hai, visited. `R` deewar hai. `U`: `(0, 1)`, path `DRU`. Uski call ko har move band milta hai: dead end. Pop, unmark.
6. Frame 1 me wapas, `D` pop karo, `(1, 0)` unmark karo. `R` try karo: `(0, 1)`, path `R`. Wahi steps `RDDR` dete hain, phir dead end `RDL`.
7. `DRDR`, `RDDR`, `2` print karo.

Search ne 11 calls aur 10 moves kiye. Do moves dead ends tak le gaye. Dekho step 6 me `(1, 0)` ka unmark hi doosre hisse ko `(1, 0)` dobara use karne deta hai, dead end `RDL` me. Unmarks ke bina tree ke doosre hisse ko purane marks se bhara maze dikhta.

Doosra sample order ka niyam kaam karte dikhata hai. Start `(0, 0)` ke neeche deewar hai, to sirf `R` mumkin hai, aur sab kuch usi ek branch me hota hai:

```text
(0,0)
└── R (0,1)
    ├── D (1,1)
    │   ├── D (2,1)
    │   │   ├── L (2,0)     dead end
    │   │   └── R (2,2)     food: add RDDR
    │   └── R (1,2)
    │       ├── D (2,2)     food: add RDRD
    │       └── U (0,2)     dead end
    └── R (0,2)
        └── D (1,2)
            ├── D (2,2)     food: add RRDD
            └── L (1,1)
                └── D (2,1)
                    ├── L (2,0)   dead end
                    └── R (2,2)   food: add RRDLDR
```

Ye 4 raaston ke liye 15 moves aur 16 calls hain, 3 dead ends ke saath. Raaste upar se neeche padho: `RDDR`, `RDRD`, `RRDD`, `RRDLDR`. Yahi print hua order hai, aur yahi dictionary order hai. `RRD` ke baad `(1, 2)` waali call dekho: uska loop pehle `D` try karta hai, jo turant khaane tak pahunchta hai, aur doosra `L`, jo lamba ghoom kar jaata hai. Kyunki `D < L`, chhota raasta pehle aata hai. Jis call me `L` chhote raaste se aur `D` lambe raaste se khaane tak pahunchta, wahan lamba `D` raasta pehle aata, aur wo bhi sahi hota: dictionary order letters dekhta hai, lambai nahi.

Saari calls ke beech ek `visited` grid aur ek `path` list share karna surakshit kyun hai? Ek invariant ki wajah se: **jab call lautti hai, `visited` aur `path` bilkul waise hain jaise uske shuru hone par the.** Base case ke liye ye sach hai, wo kuch nahi badalta. Baaki har call ke liye ye sach hai agar uski banaayi calls ke liye sach ho: har move ek cell mark karta hai aur ek letter push karta hai, andar ki call sab kuch waisa hi chhodti hai jaisa use mila, aur phir hum wo letter pop karte hain aur wo cell unmark karte hain. To leap of faith se ye har call ke liye sach hai. Yahi invariant loop ko agla move saaf state se try karne deta hai.

> **Note:** Order `D`, `L`, `R`, `U` "chalne ka natural tareeka" nahi hai (pehle neeche aur right, khaane ki taraf). Ye letters ka **alphabetical** order hai. Output order se milta move order chunna ek chhota idea hai jo poora sort bachata hai, aur ye theek wahi ordering hai jiski baat lesson karta hai.

Ye kitna kaam hai? Har call ya to kisi raaste ki taraf jaati hai, ya kisi dead end me. Poore khule `5 × 5` maze par 8512 raaste hain aur search 90111 calls karta hai. Hamare sabse bade tests me 20000 ke kareeb raaste hain aur search `10^6` se kaafi kam calls karta hai. Raaste khud 48 letters tak ke hain, to unhe print karna bhi keemat ka hissa hai.

Ye rahe hamare kuch test mazes ke numbers:

```text
maze                          paths     calls
first sample                  2         11
second sample                 4         16
open 5 × 5                    8512      90111
random 6 × 6, 88% open        17870     237759
random 6 × 6, 88% open        19026     460862
dead-end room next to start   1         6723
```

Calls raaston ki ginti ke saath badhti hain, plus dead ends. Sabse bhaari test bhi aadhe million calls se kam hai.

Stack kitna gehra jaata hai? Raaste ke har cell ka ek frame: zyada se zyada 49 cells, to zyada se zyada 49 frames, plus `main`. Har language ke liye ye bahut chhota hai.

Kya saare raaste ek list me rakhne zaroori hain? Asal me nahi. Kyunki wo sahi order me nikalte hain, hum har ek ko milte hi print kar sakte hain aur aakhri line ke liye sirf ek counter rakh sakte hain. C reference theek yahi karta hai: wo base case par print karta hai aur ginta hai. Baaki references pehle raaste jama karte hain aur ek baar me print karte hain, jo aksar tez hota hai, kyunki ek bada write 20000 chhote writes se sasta hai. Dono theek hain. Maayne ye rakhta hai ki ginti raaston ke **baad** print ho, to jo program saath-saath print karta hai use ginti pehle print karne ki koshish nahi karni chahiye.

Output kitna bada hai? `L` moves ka har raasta newline ke saath `L + 1` bytes leta hai. Hamare sabse bade test par lagbhag 19000 raaste, har ek lagbhag 20 moves ka, kuch sau kilobytes dete hain. Statement total ko 900 KB se neeche rakhta hai, to print karne ka sabse slow tareeka bhi surakshit hai, par ek string bana kar ek baar likhna achhi aadat hai.

### Kya hum aur prune kar sakte hain?

Lesson ka niyam hai ki branch tab hi rok do jab wo jawab tak na le ja sake. Kya yahan koi sasta test hai? Haan: "**kya khaana abhi bhi pahuncha ja sakta hai** is cell se khule, unvisited cells ke raaste?" Agar nahi, to poori branch dead end hai. Ek flood fill iska jawab `O(n^2)` me deta hai.

Iska sabse zyada farak aise maze me hai, jo hamare boundary tests me hai:

```text
1111111
1011101
1011111
1011011
1011111
1000000
1111111
```

Akela raasta left column se neeche aur bottom row ke saath chalta hai. Par start ke bagal me ek **dead-end kamra** hai: upar ki paanch rows ka right hissa, jo baaki maze se sirf `(0, 1)` se juda hai. Jab Golu right kadam rakh kar usme ghusta hai, start uske peeche hai aur kamre se koi aur raasta bahar nahi. Seedha search ye nahi jaanta. Wo kamre ke andar har walk ghoomta hai: ek raaste ke liye 6723 calls. Flood-fill check ke saath `(0, 1)` waali call dekhti hai ki khaana pahunch se bahar hai aur turant lautti hai: kul 14 calls.

25 cells ke poore khule kamre ke saath seedha search lagbhag 150 hazaar calls karta hai. `7 × 7` maze me is tarah ka kamra itna hi bigaad sakta hai, aur ye phir bhi tez hai. To in limits ke liye seedha search kaafi hai, aur hum code seedha rakhte hain. Bade maze par reachability check sabse pehle jodne waali cheez hoti.

Ab kuch galat raaste jo dekhne laayak hain.

**Galat raasta 1: doosra move order, aur sort nahi.** Koi moves ko `R`, `D`, `L`, `U` order me try karta hai ("pehle right aur neeche, khaana neeche aur right me hai") aur raaste milte hi print karta hai. Har raasta milta hai, aur ginti sahi hai. Par pehle sample par ye `DRDR` se pehle `RDDR` print karta hai. **Seekh: output ka order loop ke order ke peeche chalta hai. Ya to us order me loop karo jisme print karna hai, ya ant me sort karo.**

**Galat raasta 2: mark karna par unmark nahi.**

```cpp
visited[nr][nc] = true;
path.push_back(LETTER[k]);
findPaths(nr, nc, path, out);
path.pop_back();
// missing: visited[nr][nc] = false;
```

Pehla raasta mil jaata hai. Par uske cells marked rehte hain, to tree ke doosre hisse ko band maze dikhta hai. Pehle sample par `DRDR` ke baad `(1, 1)` aur `(2, 1)` marked rehte hain, aur `RDDR` kabhi nahi milta: ye `DRDR` aur `1` print karta hai. **Seekh: letter pop hota hai aur cell unmark hota hai, hamesha jode me. Ek pop karo to doosra unmark karo.**

**Galat raasta 3: deewar par shuru karna.** Code `(0, 0)` mark karta hai aur check kiye bina `findPaths(0, 0, ...)` bulata hai ki `(0, 0)` khula hai. Search sirf un cells ko check karta hai jinme wo **ghusta** hai, to start kabhi test nahi hota. Maze `011 / 111 / 111` par ye lambi list print karta hai, jabki Golu start par khada bhi nahi ho sakta. **Seekh: shuruaati state ko bhi wahi niyam lagao jo har doosri state ko. Pehli call special nahi hai.**

**Galat raasta 4: bhool jaana ki raaste upar ya left ja sakte hain.** Sirf `D` aur `R` waala version bahut aasaan samasya hai, jisme seedhi ginti hoti hai. Yahan doosre sample ko raasta `RRDLDR` chahiye, aur hamare tests me aise maze hain jinka akela raasta upar ya left jaata hai. **Seekh: moves ki list statement se padho, kisi milti-julti samasya se yaad waali se nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya moves `D`, `L`, `R`, `U` order me hain, sahi row aur column badlaav ke saath? Haan: `D` `(1, 0)` hai, `L` `(0, -1)` hai, `R` `(0, 1)` hai, `U` `(-1, 0)` hai.
- Kya hum move se pehle "andar", "khula" aur "visited nahi" check karte hain? Haan.
- Kya har mark undo hota hai, aur har push pop? Haan, jodon me.
- Kya pehli call se pehle check karte hain ki start khula hai? Haan.
- Kya base case save karne ke baad **lautta** hai, taaki raasta khaane par ruke? Haan.
- Kya hum raaston ke baad ginti print karte hain, 0 hone par bhi? Haan.

Kuch language notes. C++ me `path` ek `string` hai jo reference se pass hoti hai, `push_back` aur `pop_back` ke saath; output ek badi string me banta hai aur ek baar print hota hai. Java me `path` ek `StringBuilder` hai, aur hum `setLength(path.length() - 1)` se pop karte hain; raaste seedhe output `StringBuilder` me jaate hain, aakhri line ke liye ek counter ke saath. C me `path` ek `char` array hai jiski lambai neeche pass hoti hai; khaane par hum us lambai par `'\0'` likhte hain aur print karte hain, aur ek bada `stdout` buffer printing ko tez rakhta hai. Python aur JavaScript ek list use karte hain aur khaane par use join karte hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har move jo ek cell mark karta hai, aur har baar jab khaana milta hai aur ek raasta judta hai.

[[visual:rat-maze-dry-run]]

### Time complexity kya hai?

Time complexity `O(calls + output)` hai. Har call apne 4 moves me se har ek par `O(1)` kaam karti hai, aur har raasta apni lambai jitna save aur print karne me leta hai. Calls ki ginti ka koi seedha formula nahi, kyunki wo deewaron par nirbhar hai. Tests zyada se zyada 20000 raaston aur 900 KB se kam output ka vaada karte hain, aur unke liye search `10^6` se kam calls karta hai.

### Space complexity kya hai?

Grid aur visited marks ke liye `O(n^2)`, aur stack me zyada se zyada 49 frames. Output list saare raaste rakhti hai, 900 KB tak.

### Dilchasp observations

- Poore khule maze `n = 2` se 5 tak 2, 12, 184 aur 8512 raaste dete hain. `n = 6` ke liye ye 1262816 hai, aur `n = 7` ke liye 575780564. Isiliye tests deewaron waale maze use karte hain: khule `7 × 7` maze ka output kahin fit nahi hota.
- Move order ki trick isliye chalti hai kyunki koi raasta doosre ka prefix nahi. Jin samasyaon me ek hal doosre ka prefix ho sakta hai, wahan bhi sorted order ka DFS sorted output deta hai, bas hal ko gehra jaane se **pehle** save karna hota hai.
- Dead ends calls khaate hain par kuch print nahi karte. Zyadatar maze me ye kaam ka chhota hissa hain: doosre sample me 16 me se 3 calls.
- Raasta seedhe raaste se door ke cells bhi ghoom sakta hai, jaise `RRDLDR`. Koi bhi "sirf khaane ki taraf chalo" shortcut yahan galat hai.
- Ek maze aur main diagonal ke saath uske mirror ka jawab same ginti hai, har raaste me `D` aur `R` adla-badli ke saath, aur `L` aur `U` adla-badli ke saath.

### Aam galtiyan

- Moves alag order me try karna aur sort na karna.
- Call ke baad cell unmark karna bhool jaana.
- Check na karna ki start khula hai.
- Khaane par na lautna. Yahan corner se aage jaane waali walk kabhi wapas us tak nahi aa sakti, to ye sirf time barbaad karta hai, par jis maze me khaana corner me na ho wahan ye khaane se guzarne waale raaste print kar deta.
- Koi raasta na hone par `0` ki jagah kuch bhi print na karna.
- Sirf `D` aur `R` moves use karna.

### Hamare tests kin edge cases ko check karte hain

`2 × 2` khula maze; deewar waala start, akela aur peeche poore khule maze ke saath; deewar waala khaana; deewaron ki poori row; poore khule `3 × 3`, `4 × 4` aur `5 × 5` maze; 24 moves ke ek raaste waala ghumaavdaar galiyara; aise maze jinka akela raasta upar, ya left jaata hai; do raaston waali rings; start ke bagal ka dead-end kamra; aur lagbhag 19000 tak raaston aur kai sau kilobytes ke output waale random maze.

### Interview follow-ups

- "Sirf raaston ki **ginti** print karo." Wahi search, strings ke bina. Sirf `D` aur `R` moves waale maze ke liye har cell ki ginti ki ek table kaafi hai; chaaron moves ke saath aam taur par aisa koi shortcut nahi pata.
- "**Sabse chhota** raasta print karo." Iski jagah breadth-first search use karo; backtracking sabse chhota dhoondhne ke liye har raasta ghoomega.
- "Kuch cells me time lagta hai; sabse sasta raasta print karo." Ab tak ki sabse achhi keemat rakho aur branch tab rok do jab uski keemat us tak pahunch jaaye. Ye lesson ka bound waala idea hai.
- "Khaana kat jaaye to branch jaldi rok do." Upar waala flood-fill reachability check jodo.
- "Raaste **sabse chhote** se sabse lambe tak print karo, aur barabar lambai me dictionary order me." Unhe jama karo aur jode (length, string) se sort karo. Yahan koi loop order ye hamare liye nahi kar sakta, kyunki chhota raasta kisi aisi branch me gehra baitha ho sakta hai jo der se ghoomi jaati hai.

**Reflection ek naye idea ko purane se jodta hai: visited marks aur unka undo word-search template hai, aur ek naya idea ye hai ki loop ka order output ka order tay karta hai, to loop order `D`, `L`, `R`, `U` chunna ek sort ki jagah le leta hai.**
