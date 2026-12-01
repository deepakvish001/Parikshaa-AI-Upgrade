## Samasya

**Ek line jisme students dono siron par judte aur jaate hain, poori line ghoom sakti hai ("about turn"), aur hume batana hai ki front se `i`-th kaun hai. Har command `O(1)` honi chahiye.**

```text
Input    Output
10       20
B 21     22
B 22     22
F 20     20
Q 1      23
R
Q 1
f
B 23
Q 2
b
```

`R` se pehle line `20 21 22` hai. `R` ke baad wo `22 21 20` hai: front ab 22 hai, to `Q 1` 22 print karta hai aur `f` 22 ko serve karta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jab koi operation mehnga dikhe, jaise "sab kuch ulat do", to poochho: "kya sach me kuch hilta hai, ya sirf hamara **nazariya** badalta hai?" Yahan galiyare me koi nahi hilta. Sirf khidki badalti hai. Wahi ek sawaal poora hal tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Line ek **deque** hai: dono siron par judna aur jaana.
- `R` **front aur peechha** badalta hai. List ki bhasha me, line ulat deta hai.
- `Q i` **abhi ke front** se `i`-th student poochhta hai, ya `NONE`.
- `f` aur `b` jaane wale student ko print karte hain, ya `EMPTY`.
- `i` `10^9` tak ho sakta hai, line se bahut zyada.
- `200000` tak commands, aur har ek **`O(1)`** honi chahiye.

Koi logic likhne se pehle, chalo un functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
void joinFront(int x);
void joinBack(int x);
int leaveFront();          // -1 if empty
int leaveBack();           // -1 if empty
void aboutTurn();
int personAt(long long i); // -1 if fewer than i students
```

Har line abhi nahi pata. Par inme se chaar saadi deque hain, aur ring buffer par deque lesson ki ring hai jiska doosra sira bhi khisakta hai. Naye hisse `aboutTurn` aur `personAt` hain.

### Input ke baare me sawaal

- Kya kisi ke jaate waqt, ya cook ke chillane par, line khaali ho sakti hai? **Haan.** `EMPTY` print karo; khaali line par about turn kuch nahi badalta.
- Kya `R` lagataar kai baar aa sakta hai? **Haan.** Do about turns ek doosre ko kaat dete hain.
- Kya `i` line se bada ho sakta hai? **Haan**, `10^9` tak. `NONE` print karo.

### Speed ke baare me sawaal

- Kya `R` line par chal sakta hai? **Nahi.** `100000` students ki line aur `95000` about turns lagbhag `9.5 · 10^9` moves honge.
- Kya `Q i` line par chal sakta hai? **Nahi**, usi wajah se. Use array ki tarah seedha access chahiye.
- To hume kya chahiye? Aisa structure jisme dono siron par `O(1)` **aur** position se `O(1)` access **aur** `O(1)` ulatna ho.

### State ke baare me sawaal

- Line ke baare me hume kya yaad rakhna hai? **Galiyare ke kram me students, aur kaunsi khidki khuli hai.** Aur kuch nahi.
- Kya `R` par galiyare ka kram kabhi badalta hai? **Nahi.** Sirf judna aur jaana use badalte hain, aur sirf uske do siron par.
- "Khuli khidki ke paas wala sira" kaise milega? **Flag se**: line na ghoomi ho to baayan sira, ghoomi ho to daayan.

### Output ke baare me sawaal

- Kya `F`, `B` aur `R` kuch print karte hain? **Nahi.**
- Kya `i` 1 se gina jaata hai? **Haan**, `Q 1` front hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
B 1, B 2, B 3, R, R, Q 1, f, R, f   ->  1, 1, 3
```

**Kyun ye example?** Do about turns kat jaate hain: `R, R` ke baad front phir 1 hai. Phir 1 jaata hai, teesra `R` line `2 3` ko `3 2` banata hai, aur 3 jaata hai. Sirf ye maayne rakhta hai ki turns ki ginti **odd hai ya even**.

```text
B 1, B 2, R, F 3, B 4, Q 1, Q 4   ->  3, 4
```

**Kyun ye example?** `R` ke baad line `2 1` hai. `F 3` **naye** front par judta hai: `3 2 1`. `B 4` naye peeche judta hai: `3 2 1 4`. Galiyare me 3 purane peeche ke paas khada hai aur 4 purane front ke paas. Judna bhi turn ko follow kare, sirf jaana nahi.

```text
B 1, B 2, B 3, B 4, Q 4, Q 5, R, Q 4, Q 5, Q 1   ->  4, NONE, 1, NONE, 4
```

**Kyun ye example?** Size par aur usse ek aage ke sawaal, turn se pehle aur baad. `R` ke baad front se student 4 wo hai jo pehle sabse aage tha. `NONE` check size use karta hai, jise turn nahi badalta.

Haath se chalane ke liye hum pehla sample lenge: usme dono siron par judna, ek turn, turn se pehle aur baad ek sawaal, aur turn ke baad dono siron se jaana hai.

Kuch observations:

- About turn **kisi ko nahi hilata**. Students galiyare me usi jagah rehte hain; sirf "front" ka matlab badalta hai.
- To agar hum students ko galiyare ke kram me array me rakhein, to `R` par array kabhi nahi badalna chahiye. Hume sirf yaad rakhna hai ki **front kaunsa sira hai**: ek boolean.
- Flag ke saath har logical operation do me se ek sire par physical operation ban jaata hai. Aur "front se `i`-th" array ke "baayen se `i`-th" ya "daayen se `i`-th" ban jaata hai.

Yahan doosra example do nazariyon me hai, galiyara (array me kya hai) aur line (commands ka matlab kya hai):

```text
after      corridor, left to right    open window   line from the front
B 1, B 2   1 2                        left          1 2
R          1 2                        right         2 1
F 3        1 2 3                      right         3 2 1
B 4        4 1 2 3                    right         3 2 1 4
```

Turn ke baad `F 3` 3 ko galiyare ke **daayen** sire par rakhta hai, kyunki khuli khidki wahin hai, aur `B 4` 4 ko **baayen** sire par. Galiyara sirf apne do siron par badalta hai, aur line wahi galiyara hai jo khuli khidki se padha jaaye. Ye tasveer chaar lines me poora idea hai.

### Brute force

Sabse seedha idea ek list rakhna aur `R` par use sach me ulatna hai:

```python
line.reverse()                 # R
line.insert(0, x)              # F x
line.append(x)                 # B x
line.pop(0) / line.pop()       # f / b
line[i - 1] if i <= len(line)  # Q i
```

Ye sahi hai, aur chhote tests ke liye hamara brute force hai. Par `reverse` har student ko chhoota hai. Jis test me line me `100000` students hain aur phir `95000` about turns, use lagbhag `9.5 · 10^9` moves chahiye. `std::reverse` se ulta kiya C++ `std::deque` bhi hamare anti tests par kai seconds leta hai.

### Optimal

**Idea 1: ring par deque.** `cap` slots ka array `a` lo. Galiyare ke kram me baayen se daayen students wo `size` slots hain jo `head` se shuru hote hain, ghoom kar:

- baayen sire par rakho: `head = (head - 1 + cap) % cap`, phir `a[head] = x`;
- daayen sire par rakho: `a[(head + size) % cap] = x`;
- baayen sire se lo: `a[head]` padho, phir `head = (head + 1) % cap`;
- daayen sire se lo: `a[(head + size - 1) % cap]` padho.

Inme se har ek `O(1)` hai, aur `size` ek se badalta hai. Ring kitni badi ho? Line me kabhi judne ki ginti se zyada log nahi hote, to `cap = q` hamesha kaafi hai.

**Idea 2: turn ke liye flag.** `rev` rakho, shuru me false, aur `R` sirf `rev = !rev` kare. Tab:

| command | `rev` false hai | `rev` true hai |
|---|---|---|
| `F x` | baayen sire par rakho | daayen sire par rakho |
| `B x` | daayen sire par rakho | baayen sire par rakho |
| `f` | baayen sire se lo | daayen sire se lo |
| `b` | daayen sire se lo | baayen sire se lo |

**Idea 3: front se `i`-th.** Agar `rev` false hai, to front baayan sira hai, aur student `i` `head` se offset `i - 1` par hai. Agar `rev` true hai, to front daayan sira hai, aur student `i` `head` se offset `size - i` par hai. Dono tarah slot `(head + offset) % cap` hai, `i ≤ size` check karne ke baad.

```python
def join_front(x):
    global size
    if rev:
        put_at_physical_back(x)
    else:
        put_at_physical_front(x)
    size += 1


def person_at(i):
    if i > size:
        return -1
    off = size - i if rev else i - 1
    return a[(head + off) % cap]
```

Chalo pehle sample par haath se chalate hain, index 0 se. `q = 10`, to `cap = 10`, `head = 0`, `size = 0`, `rev` false.

```text
command  rev    action                          head size  ring (slots in use)        printed
B 21     false  right end: slot (0+0)%10 = 0     0    1    a[0]=21
B 22     false  right end: slot 1                0    2    a[0..1]=21 22
F 20     false  left end: head=(0-1+10)%10 = 9   9    3    a[9]=20, a[0..1]=21 22
Q 1      false  off = 0, slot 9                  9    3                               20
R        true   only rev flips                   9    3
Q 1      true   off = 3-1 = 2, slot (9+2)%10 = 1 9    3                               22
f        true   right end: slot (9+3-1)%10 = 1   9    2                               22
B 23     true   left end: head = 8, a[8]=23      8    3    a[8]=23 a[9]=20 a[0]=21
Q 2      true   off = 3-2 = 1, slot 9            8    3                               20
b        true   left end: a[8], head = 9         9    2                               23
```

Galiyare ke kram me (baayen se daayen) ring ant me `20 21` hai, aur `rev` true ke saath front se padhi line `21 20` hai. Har output milta hai.

> **Note:** `F 20` dekho: `head` 0 se 9 par jaata hai, **aakhri** slot. Ye ring ka baayen ki taraf ghoomna hai. Formula `(head - 1 + cap) % cap` hi ise surakshit banata hai; `+ cap` number ko negative hone se rokta hai.

Ab doosra sample. Khaali line par `f` `EMPTY` print karta hai aur kuch nahi badalta; `Q 1` ko `1 > 0` milta hai: `NONE`. `R` khaali line par `rev` palat-ta hai. `rev` true ke saath `F 5` 5 ko daayen sire par, slot `(0 + 0) % 7 = 0` me rakhta hai. `R` wapas palat-ta hai. `rev` false ke saath `b` daayen sire se, slot `(0 + 1 - 1) % 7 = 0` se leta hai: wo 5 print karta hai. `Q 1000000000` size 0 se bahut bada hai: `NONE`.

**Ye hamesha sahi kyun hai?** Har command ke baad ye niyam sach rakho: "ring ko `head` se `size` slots tak padhna galiyare ka kram deta hai, aur front se line wahi kram hai agar `rev` false hai, ya wahi kram ulta agar `rev` true hai".

- Front par judna khuli khidki ke paas ek student jodta hai. Agar `rev` false hai, to wo khidki baayen sire par hai; true ho to daayen sire par. Table theek yahi karta hai. Peeche aur jaane ke liye bhi yahi baat.
- `R` front se line ko ulat-ta hai, aur `rev` palatna usi galiyare ke kram ko padhne ka tareeka ulat-ta hai. Niyam ke dono hisse saath badalte hain.
- `Q i` baayen se offset `i - 1` padhta hai, ya baayen se offset `size - i`, jo daayen se `i`-th hai. Dono cases me wahi front se `i`-th hai.

**`cap = q` kaafi kyun hai, aur agar hume `q` na pata hota to?** Har judna ek student jodta hai aur har jaana ek hataata hai, to line me ab tak ke joins se zyada students kabhi nahi hote, jo zyada se zyada `q` hain. Kyunki hum `q` pehle padhte hain, ring ek baar me size kar sakte hain. Agar commands bina ginti ke ek-ek aati, to hum ring ko badhne dete, is chapter ki badhne wali ring ki tarah: bhar jaane par array doguna karo aur students ko galiyare ke kram me `head` se copy karo. Flag ko copy se fark nahi padta, kyunki galiyare ka kram wahi rehta hai.

**Do stacks kyun nahi, gcd wali problem ki tarah?** Do stacks amortized `O(1)` push aur pop wali queue dete hain, aur kuch mehnat se deque bhi. Par wo `i`-th student `O(1)` me nahi dete, kyunki line do stacks me do dishaon me bati hai. Ring poori line ko slots ke ek run me rakhti hai, to har position ek `%` door hai.

Code se pehle ek aur sawaal poochhne layak hai: **offset `size - i` ka asal matlab kya hai?** `rev` true ke saath front galiyare ka daayan sira hai, `head` se offset `size - 1` wala slot. Student 1 wahan hai: `i = 1` ke liye `size - 1 = size - i`. Student 2 ek slot baayen hai, `size - 2` par. Student `size` offset 0 par hai, baayan sira. To jaise `i` badhta hai, offset har baar ek ghat-ta hai, aur `size - i` formula hai. Dono siron ko aise jaanchna, `i = 1` aur `i = size`, kisi bhi index formula par bharosa karne ka sabse tez tareeka hai.

### Galat mod

Ek galat mod jo dekhne layak hai: kuch operations me flag use karna par ek jagah bhool jaana. Jaise, `Q i` ka jawab hamesha baayen se dena:

```python
off = i - 1          # wrong here: ignores rev
```

Pehle sample par `R` ke baad `Q 1` 22 ki jagah 20 print karega. Ya flag ko jaane aur sawaalon me sambhalna par judne me nahi: tab turn ke baad `B 23` daayen sire par, khuli khidki ke paas, pahunchta hai, aur baad me `b` galat student leta hai. **Seekh: jo flag "front" ka matlab badalta hai, use har us operation me jaancha jaaye jo "front" ya "back" kehta hai. Sabki list banao, table ki tarah, aur har ek jaancho.**

Doosra galat mod negative numbers par `%` ke baare me hai. Java, C aur C++ me `(0 - 1) % 10` `-1` hai, 9 nahi: result baayen hisse ka sign rakhta hai. To `head = (head - 1) % cap` `head` ko `-1` bana deta hai, aur `a[-1]` Java me `ArrayIndexOutOfBoundsException` phenkta hai, ya C aur C++ me chupchaap array ke bahar likhta hai. Python ka `%` yahan 9 deta hai, jo bug ko chhupa deta hai jab tum pehle Python me test karte ho. Hamesha `(head - 1 + cap) % cap` likho.

Teesra galat mod khud brute force hai: sach me ulatna sahi hai, aur har chhota test paas karta hai. Wo sirf time par fail hota hai. Isiliye hamare anti tests me lambi line aur hazaaron about turns hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `aboutTurn` `rev` palatne ke alawa kuch nahi karta? Haan.
- Kya `F`, `B`, `f`, `b` chaaron `rev` dekhte hain? Haan, chaar chhote physical helpers ke zariye.
- Kya `head` `(head - 1 + cap) % cap` se baayen khisakta hai? Haan.
- Kya dono leaves pehle `size == 0` check karte hain? Haan.
- Kya `Q i` offset nikaalne se pehle `i > size` check karta hai? Haan, aur `i` 64-bit number ki tarah padha jaata hai kyunki wo `10^9` ho sakta hai.
- Kya `cap = q` hai? Haan: line me judne se zyada students kabhi nahi ho sakte.

Pehle chaar physical helpers, `putAtPhysicalFront`, `putAtPhysicalBack`, `takePhysicalFront` aur `takePhysicalBack`, likhna logical functions ko do-do lines ka rakhta hai. Phir flag theek chhe jagah aata hai, aur tum har ek ko table se mila sakte ho.

Languages par kuch notes:

- **Python**: positive `cap` ke liye `%` hamesha 0 se `cap - 1` ke beech result deta hai, to `(head - 1) % cap` bhi chalta. Hum phir bhi `+ cap` likhte hain, taaki code har language me ek hi matlab rakhe.
- **C++**: ring `q` size ka `vector<int>` hai. Hum capacity ko `cap_` naam dete hain kyunki `size` ya `count` naam ka global `std` ke naamon se takra sakta hai.
- **Java**: `personAt` `long` leta hai, kyunki `i` `10^9` ho sakta hai; `i ≤ size` check ke baad offset `int` me aa jaata hai.
- **C**: `calloc` ke saath wahi ring, aur command letter padhne ke liye `scanf("%3s", op)`. `F` aur `f` alag commands hain, to exact character compare karo.
- **JavaScript**: `q` size ka `Int32Array` numbers ki fixed ring hai; roll numbers aur offsets ke liye saade numbers exact hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: ye dekhne me ki koi nahi hilta, aur koi code likhne se pehle chhe jagahon ka table likhne me.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: ring dono siron se bharti hai, about turn sirf `rev` palat-ta hai, aur uske baad har operation doosra physical sira use karta hai.

[[visual:about-turn-dry-run]]

### Time complexity kya hai?

Har command ek fixed kaam karti hai: ek comparison, ek ya do `%`, ek array access. To har ek `O(1)` hai, aur poore run ki Time complexity `O(q)` hai. Brute force har `R` ke liye `O(size)` deta hai.

| version | `R` | `Q i` | sabse bura test |
|---|---|---|---|
| sach me ulatne wali list | `O(n)` | `O(1)` | lagbhag `9.5 · 10^9` moves |
| flag wali linked list | `O(1)` | `O(n)` | dheeme sawaal |
| `rev` flag wali ring | `O(1)` | `O(1)` | lagbhag `2 · 10^5` steps |

Beech wali row sochne layak hai: linked list bhi flag se apne sire badal sakti hai, par `i`-th student par kood nahi sakti. Ring dono deti hai.

Chalo sach me ulatne wale idea ke liye anti test bhi gin lein. Wo ek-digit roll numbers wale `100000` students jodta hai, phir lagbhag `95000` baar "about turn" chillata hai aur kuch sawaal poochhta hai. Har reverse saare `100000` students ko chhoota hai: lagbhag `9.5 · 10^9` moves, C++ me `std::reverse` ke liye bhi kai seconds. Flag wali ring har about turn par ek step kharch karti hai: `95000` steps.

### Space complexity kya hai?

`q` slots ka ek array aur chaar numbers: `O(q)`.

### Dilchasp observations

- Ye ek **lazy** operation hai. Ulatne ki jagah hum likh lete hain ki ulatna hai, aur har agla operation use chalte-chalte lagata hai. Bahut se tez data structures lazy flags aise hi use karte hain.
- `R` par physical array kabhi nahi badalta. Agar kai turns ke baad raw ring print karo, to tumhe galiyare ka kram dikhega, line ka kram nahi.
- `size` ko flag se fark nahi padta, aur `NONE` check ko bhi nahi.
- Even ginti ke turns bina turn ke barabar hain. Isiliye ek boolean kaafi hai, counter nahi.
- Turn ke baad `Q i` ka jawab turn se pehle `Q (size - i + 1)` ka jawab hai. Isse tum code haath se jaanch sakte ho: `R` se pehle aur baad wahi student dono siron se poochho, aur roll numbers ki jagah badal jaani chahiye.
- `100000` students ki line par bhi turn ka kuch kharch nahi. Ulatne ka kaam kabhi hota hi nahi; wo agle operations par ek extra `if` ki tarah bikhar jaata hai.
- C++ `std::deque` me index se `O(1)` access hai, par us par `std::reverse` ab bhi `O(n)` hai. Deque khud banana hi flag jodne deta hai.

### Chhe jagahein, ek-ek karke

Flag theek chhe jagah padha jaana chahiye. Unki list banana madad karta hai ki line ghoomi ho to har ek kya karta hai, aur apne code me unhe tick karna:

| function | ghoomi nahi | ghoomi hui |
|---|---|---|
| `joinFront` | baayan sira | daayan sira |
| `joinBack` | daayan sira | baayan sira |
| `leaveFront` | baayan sira | daayan sira |
| `leaveBack` | daayan sira | baayan sira |
| `personAt` | offset `i - 1` | offset `size - i` |
| `aboutTurn` | flag palat-ta hai | flag palat-ta hai |

Agar tumhare code me koi row chhoot gayi, to hamara koi test use dikha dega: hamare tests me har operation odd ginti ke turns ke baad hota hai.

### Apna code kaise jaancho

Submit karne se pehle ye chhote cases haath se try karo:

- `B 1, B 2, B 3, R, Q 1`: 3 print hona chahiye.
- `B 1, B 2, R, F 3, Q 1, b`: 3, phir 1 print hona chahiye.
- `F 3, F 2, F 1, Q 1, Q 3`: 1, phir 3 print hona chahiye. Ye `head` ko 0 se aakhri slot tak ghumata hai.
- `R, f, Q 1`: `EMPTY`, phir `NONE` print hona chahiye.

### Ye asli duniya me kahan dikhta hai

"Reverse selection" wale text editors, "reverse playlist" button wale music players, aur rake ki disha badalne wala train software, sab ek hi choice ka saamna karte hain: har item hilao, ya ek disha yaad rakho. Disha yaad rakhna lagbhag hamesha sasta hai. Contests me yahi flag chaal "poora array ulto" commands ke saath aati hai, aur ek mushkil version, "array ka ek hissa ulto", baad me balanced trees se hal hota hai jo har node me lazy flag rakhte hain.

### Brute force se jaanch

Kyunki brute force list ko sach me ulat-ta hai, wo flag logic ka behtareen check hai. Wo ring version ke saath code ki ek bhi line share nahi karta: na `head`, na `%`, na flag. Dono ko bahut se `R` wale kuch sau random chhote tests par chalao. Agar wo har jagah milte hain, to table ki chhe jagahein sahi hain. Hamare random chhote tests theek yahi idea use karte hain: brute force unme se har ek par chalta hai.

### Aam galtiyan

- Har `R` par line ko sach me ulatna.
- Chhe operations me se kisi ek me flag bhoolna.
- `(head - 1 + cap) % cap` ki jagah `(head - 1) % cap`: Java, C aur C++ me negative index.
- Ghoomi hui line me offset ke liye `size - i + 1` ya `i` use karna: ek sire par off-by-one.
- Bahut chhoti ring, jaise fixed `cap = 1000`, jab line me `100000` students ho sakte hain. Ring ko sabse lambi sambhav line rakhni chahiye, aur `q` surakshit size hai kyunki line ke har student ko ek join command chahiye thi.
- Boolean palatne ki jagah turns ginna, aur phir "odd" ki jagah `turns == 1` test karna.

### Hamare tests kaunse edge cases jaanchte hain

Khaali line par jaana aur turns, ek student wali line ka ghoomna, kat jaane wale do turns, turn ke baad dono siron par judna, `head` ka slot 0 se neeche ghoomna, size par, usse ek aage aur `10^9` par sawaal, front se khaali ki gayi ghoomi line, lambe random runs, aur `100000` students aur `95000` about turns wale anti tests.

### Boolean kyun, disha ka number kyun nahi?

Kuch log disha ko `+1` ya `-1` ki tarah rakhte hain aur `head + dir * (i - 1)` jaise formule likhte hain. Wo bhi chalta hai, par ek line me do idea mila deta hai aur `%` ko sahi karna mushkil banata hai, kyunki `dir * (i - 1)` negative ho sakta hai. Boolean rakhna aur dono cases alag likhna, table ki tarah, kuch characters lamba hai aur jaanchna bahut aasaan. Jab kisi chalaak formula ke sahi hone par bharosa na ho, to saada `if` aksar behtar code hai.

### Interview follow-ups

- "Line ko `k` se ghumao bhi: front student `k` baar peeche jaata hai." `head` ko sahi disha me `k % size` khiskao; flag ke saath disha palat jaati hai.
- "Line ka sum bhi batao." Chalta sum rakho: judne par jodo, jaane par ghatao. Turn use nahi badalta.
- "Sirf pehle `k` students ulto." Flag ab kaam nahi karta, kyunki sirf ek hissa ghoomta hai. Iske liye lazy reverse flags wala balanced tree ya rope chahiye, baad ka topic.
- "Kai alag lines, har ek ki apni khidki." Har line ko apni ring, `head`, `size` aur flag do. Kuch saajha nahi, to har command ab bhi `O(1)` hai.
- "Ant me poori line front se print karo." `i` ko 1 se `size` tak chalao aur `personAt(i)` print karo: ek baar `O(size)`, jo theek hai.

**Seekh: jab koi operation data ko dekhne ka tareeka badle par data ko nahi, to badlaav nahi, nazariya rakho. Yahan ek flag `O(n)` reverse ko `O(1)` bana deta hai, aur ring buffer dono siron aur kisi bhi position tak `O(1)` access deta hai.**
