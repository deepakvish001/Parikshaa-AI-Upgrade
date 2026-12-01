## Samasya

**Players round-robin line me baari lete hain: front wala player khelta hai aur peeche jaata hai. Players line me kahin se bhi ja sakte hain aur baad me peeche phir jud sakte hain. Har leave par line search kiye bina "abhi kaun khelta hai" (`T`) aur "agla kaun hai" (`N`) ka jawab do.**

```text
Input    Output
10       4
J 4      9
J 7      9
J 9      4
T        9
L 7
N
T
J 7
T
T
```

`T` ke baad line `7 9 4` hai. Player 7 front se jaata hai, to agla 9 hai. Jab 7 wapas aata hai, wo sabke peeche judta hai: `4 9 7`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Queue dono siron par tez aur beech me dheemi hai. Jaise hi samasya kahe "is item ko jahan bhi ho wahan se hatao", poochho: "kya ise abhi hataana sach me zaroori hai, ya sirf ye pakka karna ki ye kabhi use na ho?" Wo sawaal ek classic chaal tak le jaata hai jise **lazy deletion** kehte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Baari ka kram ek **queue** hai; baari front player ko peeche le jaati hai. Ye **round robin** hai.
- `L x` player ko **kahin se bhi** hataata hai, sirf front se nahi.
- Jo player gaya wo baad me phir `J` kar sakta hai, aur tab wo naye player ki tarah **peeche** khada hota hai.
- `T` khelne wale player ko print karke peeche le jaata hai; `N` sirf dekhta hai.
- `100000` tak commands, aur leave ko line search nahi karni chahiye.

Koi logic likhne se pehle, chalo un functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
void joinPlayer(int x);   // x joins at the back
void leavePlayer(int x);  // x leaves from wherever they stand
int takeTurn();           // front plays and goes to the back; -1 if empty
int nextPlayer();         // who is next; -1 if empty
```

Har line abhi nahi pata. Par chaar me se teen saade queue operations hain. Sirf `leavePlayer` queue ke niyam todta hai, aur saara sochna wahin jaata hai.

### Input ke baare me sawaal

- Kya `L x` aise player ka naam le sakta hai jo line me nahi? **Nahi.** Statement vaada karta hai ki `x` line me hai.
- Kya `J x` aise player ka naam le sakta hai jo pehle se line me hai? **Nahi.** Par wo aise player ka naam le sakta hai jo pehle line me tha aur chala gaya.
- Kya player kai baar ja kar jud sakta hai? **Haan**, kitni bhi baar.
- Kya line khaali ho tab `T` ya `N` aa sakta hai? **Haan.** `EMPTY` print karo.

### Speed ke baare me sawaal

- Line kitni lambi ho sakti hai? **Lagbhag `100000` players tak.**
- Kitne leaves? **Hazaaron.** Har leave par search lagbhag `10^9` steps hoga.
- To leave ka kharch kya hona chahiye? **`O(1)`**, ya kam se kam poore run par average me `O(1)`.

### State ke baare me sawaal

- Program ko har player ke baare me kya jaanna hai? **Wo line me hai ya nahi, aur queue me abhi uski entry kaunsi hai.**
- Kya queue un players ki entries rakh sakti hai jo line me nahi? **Hamare hal me, haan, kuch der ke liye.** Wo tab tak bekaar hain jab tak koi unhe zinda na maane.
- Baari ka kram kya tay karta hai? **Sirf zinda entries**, queue ke kram me.

### Output ke baare me sawaal

- Kya `T` line badalta hai? **Haan**: player peeche jaata hai. `N` ye nahi badalta ki agla kaun khelega.
- Agar front player ja chuka hai, to "agla" kaun hai? **Line me pehla player jo ab bhi wahan hai.**

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
J 1, J 2, J 3, J 4, L 1, L 2, L 3, T   ->  4
```

**Kyun ye example?** Front ke teeno players chale jaate hain. Baari ko **teeno** chhod kar 4 ko milni chahiye. Jo hal sirf ek chhode, wo ek gaye hue player ko khilayega.

```text
J 1, J 2, J 3, L 1, J 1, T, T, T, T   ->  2, 3, 1, 2
```

**Kyun ye example?** Player 1 front par khade-khade jaata hai aur turant phir judta hai. Ab 1 ko purani front jagah par nahi, **3 ke peeche** khada hona chahiye. Pehli baari 2 ki hai, phir 3 ki, phir 1 ki. Yahi case zyadatar jaldi wale jugaad todta hai.

```text
J 6, J 8, L 6, N, N, T, N   ->  8, 8, 8, 8
```

**Kyun ye example?** 6 ke jaane ke baad `N` ko 6 ke aage dekhna hai. Do baar poochhne par wahi jawab aana chahiye. 8 ke khelne ke baad 8 akela hai, to agla phir 8 hai.

Haath se chalane ke liye hum pehla sample lenge: usme joins, ek baari, front wale player ka jaana, ek sawaal, aur wapas aane wala player hai.

Kuch observations:

- Queue beech se `O(1)` me nahi hata sakti. Par gaya hua player sirf tab maayne rakhta hai jab wo **front** par pahunchta hai: usse pehle use koi nahi dekhta.
- To hum queue me ek "mari" entry chhod sakte hain aur jab wo front par pahunche tab use phenk sakte hain. Ye **lazy deletion** hai: hum delete ko tab tak taalte hain jab tak wo sasta na ho.
- Ye jaanne ke liye ki entry mari hai ya nahi, hume har player ke liye yaad rakhna hai ki uski **abhi** ki entry kaunsi hai. Jo player ja kar wapas judta hai uski queue me **do** entries hain, ek purani aur ek nayi, aur sirf nayi zinda hai.

### Brute force

Sabse seedha idea: line ko baari ke kram me list rakho aur `L x` par player ko sach me hatao:

```python
line.append(x)            # J x
line.remove(x)            # L x: searches the list
x = line.pop(0)           # T: front plays...
line.append(x)            # ...and goes to the back
line[0]                   # N
```

Ye sahi hai, aur chhote tests ke liye hamara brute force hai. Par `remove(x)` list par tab tak chalta hai jab tak `x` na mile, aur phir uske baad sab kuch khiskata hai. Hamare anti tests `45000` players ki line banate hain aur phir unme se lagbhag `27500` ko ja kar phir judwate hain. Sirf searches ke liye ye lagbhag `1.2 · 10^9` steps hain. `list::remove` wali C++ `std::list` har baar **poori** list chalti hai, player milne ke baad bhi, aur kai seconds leti hai.

### Pehla lazy idea, aur ye kaafi kyun nahi

Chalo ek saade mark se lazy deletion try karein: `present[x]` true hai jab tak `x` line me hai.

- `J x`: `present[x] = true`, `x` push karo.
- `L x`: `present[x] = false`. Queue ko mat chhuo.
- `T` aur `N`: jab tak front player present nahi, front se pop karo.

Ye tab tak chalta hai jab tak koi player ja kar wapas na aaye jabki uski purani entry ab bhi queue me ho. Doosra example lo: `J 1, J 2, J 3, L 1, J 1`. Queue me ab `1 (old), 2, 3, 1 (new)` hain, aur `present[1]` true hai. Front ki purani entry zinda dikhti hai, to pehla `T` 1 ko uski **purani** jagah se baari deta hai. Galat: 1 ko 3 ke peeche hona chahiye.

**Seekh: har player ka ek mark ek hi player ki do entries ko alag nahi kar sakta. Hume har entry ka mark chahiye.**

### Optimal

Har join ko ek naye number ke saath **ticket** do, ek **stamp**. Ek global counter `clock` har join par ek badhta hai.

- `J x`: `clock += 1`, `stamp[x] = clock`, ticket `(x, clock)` push karo.
- `L x`: `stamp[x] = 0`. Queue ko nahi chhua jaata.
- Ticket `(x, s)` theek tab **zinda** hai jab `stamp[x] == s`. Gaye hue player ke ticket ke liye `stamp[x] = 0` hai; wapas aaye player ke purane ticket ka `s` `stamp[x]` se purana hai. Dono mare hue hain.
- `T` ya `N` se pehle **front saaf karo**: jab tak queue khaali nahi aur front ticket mara hai, use pop karo.
- `T`: saaf karo, phir front ticket `(x, s)` pop karke peeche push karo, **usi stamp ke saath**: wo ab bhi x ka abhi ka ticket hai.
- `N`: saaf karo, phir front dekho.

```python
def join_player(x):
    global clock
    clock += 1
    stamp[x] = clock
    line.append((x, clock))


def leave_player(x):
    stamp[x] = 0


def clean_front():
    while line and stamp.get(line[0][0], 0) != line[0][1]:
        line.popleft()


def take_turn():
    clean_front()
    if not line:
        return -1
    x, s = line.popleft()
    line.append((x, s))
    return x
```

Chalo pehle sample par haath se chalate hain, index 0 se:

```text
command  action                                  line (front .. back)        stamp            printed
J 4      clock 1                                 (4,1)                        4:1
J 7      clock 2                                 (4,1) (7,2)                  4:1 7:2
J 9      clock 3                                 (4,1) (7,2) (9,3)            4:1 7:2 9:3
T        front (4,1) alive: to the back           (7,2) (9,3) (4,1)                             4
L 7      stamp[7] = 0, queue untouched            (7,2) (9,3) (4,1)            7:0
N        (7,2) dead: pop; (9,3) alive             (9,3) (4,1)                                   9
T        (9,3) alive: to the back                 (4,1) (9,3)                                   9
J 7      clock 4                                 (4,1) (9,3) (7,4)            7:4
T        (4,1) alive: to the back                 (9,3) (7,4) (4,1)                             4
T        (9,3) alive: to the back                 (7,4) (4,1) (9,3)                             9
```

Player 7 dekho. Uska pehla ticket `(7,2)` `N` phenk deta hai, 7 ke jaane ke baad pehli baar jab koi front dekhta hai. Uska doosra ticket `(7,4)` peeche ek nayi entry hai. Output `4, 9, 9, 4, 9` hai, jaisa expected.

> **Note:** Stamp hi dobara judna surakshit banata hai. Purana ticket `(x, 2)` kabhi zinda nahi ho sakta, kyunki `stamp[x]` ko hamesha **naye** number milte hain: `x` ke jaane par 0, aur `x` ke phir judne par naya `clock` value. Purane stamps kabhi dobara use nahi hote.

Ab doosra sample. Pehle `T` ko khaali queue milti hai: `EMPTY`. `J 5` ticket `(5,1)` banata hai, `L 5` `stamp[5] = 0` karta hai, aur `J 5` `stamp[5] = 2` ke saath ticket `(5,2)` banata hai. Queue `(5,1) (5,2)` hai. Agla `T` `(5,1)` phenkta hai, kyunki `1 ≠ 2`, aur `(5,2)` khilata hai, jo peeche jaata hai: queue bas `(5,2)` hai. Agla `T` 5 ko phir khilata hai. `L 5` stamp 0 karta hai, aur `N` `(5,2)` phenk kar kuch nahi paata: `EMPTY`.

Yahan doosre example ki queue hai `J 1, J 2, J 3, L 1, J 1` ke baad, mare ticket ke saath:

```text
front                                   back
(1,1) dead   (2,2) alive   (3,3) alive   (1,4) alive
stamp: 1 -> 4, 2 -> 2, 3 -> 3
```

Player 1 ke do tickets hain. Sirf `(1,4)` `stamp[1] = 4` se milta hai, to sirf wahi zinda hai. Pehla `T` `(1,1)` phenkta hai aur baari 2 ko deta hai. Haan/na marks ke saath player 1 ke dono tickets zinda dikhte, aur 1 pehle khelta.

**Ticket par "mara" flag kyun nahi, player ke record me stamp kyun?** Player ke jaane par ticket ko hi mara mark karna lalchata hai. Par use mark karne ke liye pehle use queue me **dhoondhna** padega, aur dhoondhna theek wahi search hai jisse hum bachna chahte the. Stamp sawaal ulat deta hai: leave player ke record me likhta hai, jahan hum player ke number se seedhe pahunch sakte hain, aur ticket baad me us record se jaancha jaata hai, jab wo front par hai aur wahan pahunchne ka kuch kharch nahi. Har lazy deletion aise hi kaam karta hai: delete aasaan pahunch wali jagah likhta hai, aur jaanch wahan hoti hai jahan item dekhna sasta ho.

**Ye hamesha sahi kyun hai?** Har command ke baad ye niyam sach rakho: "queue ke zinda tickets, front se peeche padhe gaye, theek line ke players hain, baari ke kram me, har ek ek baar".

- `J x` peeche ek zinda ticket jodta hai, aur `x` pehle line me nahi tha: ab bhi har player ek baar.
- `L x` stamp saaf karke x ka akela zinda ticket maar deta hai. Zinda tickets ab bina `x` ki line hain, usi kram me.
- Front saaf karna sirf mare tickets pop karta hai: zinda tickets aur unka kram nahi badalta.
- `T`, saaf karne ke baad, pehla zinda ticket leta hai, jo baari ke kram me pehle player ka hai, aur use peeche le jaata hai: theek ek round-robin baari.

To saaf karne ke baad `T` aur `N` ko front par hamesha sahi player dikhta hai.

**Ye tez kyun hai?** Commands nahi, tickets gino. Har `J` ek ticket push karta hai, aur har `T` ek ticket wapas push karta hai (pop karne ke baad). To zyada se zyada `q` tickets kabhi push hote hain. Har ticket zyada se zyada ek baar pop hota hai, ya to mara samajh kar phenkte waqt ya baari lete waqt. Ek akela `T` hazaaron mare tickets pop kar sakta hai, par har mara ticket poore run me sirf ek baar pop hota hai. To saari safai milkar zyada se zyada `q` pops leti hai: har command par **amortized `O(1)`**.

### Ek aur tez idea: har player ke pointer wali linked list

Ek doosra sahi `O(1)` hal bhi hai, linked list chapters se. Baari ka kram **doubly linked list** ki tarah rakho, aur har player ke liye uske node ka pointer rakho. Tab `L x` bina search ke `O(1)` me node alag karta hai, `J x` tail par node jodta hai, aur `T` head node ko tail par le jaata hai. Ye chalta hai, aur isme koi mari entry hoti hi nahi.

Hum yahan stamped queue kyun pasand karte hain? Use sirf numbers ke arrays chahiye, na node objects na pointer jodna, to wo chhoti hai aur usme galti karna mushkil. Aur lazy deletion ka idea un jagahon tak jaata hai jahan linked list madad nahi karti, jaise heaps, jahan beech se element alag nahi kar sakte. Interview me dono achche jawab hain; dono jaanna kaam ka hai.

### Galat mod

Pehla galat mod upar wala haan/na mark hai. Wo har us test me paas hota hai jahan koi purane ticket ke rehte wapas nahi judta, aur doosre example par fail hota hai.

Doosra galat mod: `while` ki jagah `if` se saaf karna.

```cpp
if (!line.empty() && stampOf[line.front().first] != line.front().second)  // wrong here
    line.pop_front();
```

Pehle example, `J 1, J 2, J 3, J 4, L 1, L 2, L 3, T`, par ye sirf `(1,1)` phenkta hai; front ab `(2,2)` hai, jo bhi mara hai, par code dobara nahi dekhta. Player 2 khelta hai jabki wo ja chuka. **Seekh: lazy deletion mari entries ki lambi lines chhodta hai. Safai ek loop honi chahiye jo sirf zinda entry ya khaali queue par ruke.**

Teesra galat mod: `T` se pehle saaf karna par `N` se pehle nahi. Tab `N` mare front player ka naam le sakta hai. Pehle sample par `L 7` ke theek baad `N` 7 print karega, jo ja chuka hai.

### Safai wale loop par kareeb se nazar

Safai wala loop hal ka dil hai, to chalo use ek baar aur, condition dar condition, padhein:

```text
while the queue is not empty
  and the front ticket (x, s) has s != stamp[x]:
    pop the front ticket
```

Pehli condition khaali queue par loop rokti hai, to hum kabhi kuch-nahi ka front nahi padhte. Doosri condition kehti hai "ye ticket x ka abhi ka nahi". Ye do alag haalaton me sach hai, aur dono me ticket phenkna hai: `x` gaya aur wapas nahi aaya (`stamp[x] = 0`, aur koi asli stamp 0 nahi), ya `x` gaya aur wapas aaya (`stamp[x]` naya number hai). Jo ticket test paas karta hai wo pehla zinda ticket hai, aur loop wahin rukta hai. Kyunki clock 1 se shuru hota hai, asli stamp kabhi 0 nahi hota, to saaf kiya stamp kabhi sanyog se kisi ticket se nahi milta.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya har `J` ko sirf badhne wale counter se **naya** stamp milta hai? Haan.
- Kya `L` bina search ke sirf stamp saaf karta hai? Haan.
- Kya `T` aur `N` dono pehle `while` loop se front saaf karte hain? Haan.
- Kya `T` **wahi** ticket, usi stamp ke saath, wapas push karta hai? Haan; naya stamp bhi chalta, agar `stamp[x]` ko bhi usse update kiya jaaye, par wahi ticket rakhna saada hai.
- Kya ring kaafi badi hai? Zyada se zyada `q` tickets kabhi push hote hain, aur queue usse zyada kabhi nahi rakhti, to `q + 1` slots kaafi hain.

Languages par kuch notes:

- **Python**: tuples ka `deque` aur stamps ke liye dictionary. `stamp.get(x, 0)` kabhi na jude player ko 0 maanta hai.
- **C++**: ek `deque<pair<int, int>>` aur stamps ka `vector<int>`, size `100001`.
- **Java**: objects ki queue ki jagah do parallel `int[]` rings, `who` aur `tag`. Wo `ArrayDeque<int[]>` se tez hain aur kam memory lete hain.
- **C aur JavaScript**: wahi do parallel rings, `head` aur `size` ke saath.

Ek aur baat: C, Java aur JavaScript me queue `q + 1` slots ki ring hai, par wo kabhi nuksaan wale tareeke se nahi ghoomti. Baari `head` se pop karke `head + size` par push karti hai, to ring aage khisakti rehti hai, aur `% cap` dono siron ko array ki shuruaat par wapas laata hai. Size kabhi ab tak push hue tickets se aage nahi jaata, jo zyada se zyada `q` hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: chaaron functions milkar lagbhag bees lines hain, aur akela loop safai wala loop hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: leave sirf stamp saaf karta hai, purana ticket front par pahunchne par phenka jaata hai, aur wapas aaye player ko peeche naya ticket milta hai.

[[visual:carrom-turns-dry-run]]

### Time complexity kya hai?

Safai ke alawa har command `O(1)` hai. Safai mare tickets pop karti hai, aur har ticket poore run me zyada se zyada ek baar pop hota hai. Zyada se zyada `q` tickets kabhi push hote hain. To poora run `O(q)` hai, aur Time complexity har command par **amortized `O(1)`** hai.

| version | `L x` | `T` / `N` | sabse bura test |
|---|---|---|---|
| list, dhoondho aur hatao | `O(n)` | `O(1)` | lagbhag `1.2 · 10^9` steps |
| haan/na marks | `O(1)` | amortized `O(1)` | rejoin ke baad galat |
| stamp wale tickets | `O(1)` | amortized `O(1)` | lagbhag `2 · 10^5` steps |

Chalo anti test gino. Wo pehle `45000` players jodta hai, phir "ek random player jaata hai aur phir judta hai" lagbhag `27500` baar dohraata hai, kuch baariyon ke saath. Dhoondho-aur-hatao idea har leave par lagbhag `45000` players ki poori line chalta hai: lagbhag `27500 · 45000 ≈ 1.2 · 10^9` steps. Stamped queue har command par `O(1)` kaam karti hai, aur safai poore run me har leave par zyada se zyada ek mara ticket pop karti hai: kul lagbhag `10^5` steps.

### Space complexity kya hai?

Ring zyada se zyada `q` tickets rakhti hai, aur stamp array me har sambhav player ka ek cell: `O(q + 100000)`.

### Dilchasp observations

- Queue line ke players se zyada tickets rakh sakti hai: mare tickets front tak pahunchne ka intezaar karte hain. Ye lazy deletion ki keemat hai, aur joins ki ginti se bandhi hai.
- Stamp koi bhi number ho sakta hai jo kabhi dobara use na ho. Input me command ka index bhi chalta hai.
- Baari kachra nahi banati: wo ek zinda ticket ko khiskati hai. Sirf leaves mare tickets banate hain, har leave par ek.
- Agar koi kabhi nahi jaata, to hal lesson ki saadi round-robin queue hai: stamps hamesha zinda hain, aur safai loop kabhi kuch pop nahi karta. Jab zaroorat na ho to lazy deletion ka kuch kharch nahi.
- Agar bahut se players ek saath jaate hain, to agla `T` sabka kharch ek baar me deta hai. Ek akeli command dheemi ho sakti hai, par total kabhi nahi badhta, kyunki har mare ticket ka kharch sirf ek baar hota hai.
- Lazy deletion priority queues ke saath lagbhag bina badle phir aata hai: shortest-path algorithms me purani entry heap me chhod di jaati hai aur bahar aane par chhodi jaati hai.
- Zinda tickets ka kram sirf baari se badalta hai, jo front wale ko peeche le jaati hai. Joins peeche jodte hain aur leaves sirf maarte hain. Isiliye baari ka kram nyaayi rehta hai: line me rehne wale har ek ko har round me ek baari milti hai.

### Apna code kaise jaancho

Submit karne se pehle ye chhote cases haath se try karo:

- `J 1, J 2, J 3, J 4, L 1, L 2, L 3, T`: 4 print hona chahiye.
- `J 1, J 2, J 3, L 1, J 1, T, T, T, T`: 2, 3, 1, 2 print hona chahiye.
- `J 6, J 8, L 6, N, N`: 8, 8 print hona chahiye.
- `J 3, L 3, J 3, L 3, J 3, T, N`: 3, 3 print hona chahiye. Yahan player 3 ke teen tickets queue me hain, aur sirf aakhri zinda hai.

### Ye asli duniya me kahan dikhta hai

Operating systems programs ko round robin me chalate hain: har taiyaar program ko processor ka chhota hissa milta hai aur wo peeche jaata hai. Jo program khatam hota hai ya so jaata hai use ready queue chhodni padti hai, aksar beech se. Game servers jude hue players me baari ghumate hain, aur players hamesha jaate aur dobara judte rehte hain. Dono aksar yahi chaal use karte hain: purani entry ko mara mark karo aur saamne aane par chhod do, ek generation number ke saath, jo hamara stamp hai, taaki dobara juda player apne purane session se na mil jaaye.

### Aam galtiyan

- Har leave par line search karna.
- Har ticket ke ek stamp ki jagah har player ka ek haan/na mark.
- Front saaf karte waqt `while` ki jagah `if`.
- `N` se pehle saaf karna bhoolna.
- Wapas judte player ko uska purana stamp dena, jo purana ticket jaga deta hai.
- Clock ko 0 se shuru karna, jisse pehle ticket ka stamp 0 hota hai aur "line me nahi" jaisa dikhta hai.
- `100000` size ki ring jab usme ek saath `q` tak tickets ho sakte hain, ya bina `% cap` ki ring.

### Hamare tests kaunse edge cases jaanchte hain

Khaali line, ek player jo baar-baar khelta hai, front par lagataar teen mare tickets, purana ticket front par rehte wapas judta player, do baar poochha `N`, akele player ka jaana aur lautna, kai baar ja kar judte players, bahut se rejoins wale lambe random runs, leaves ke jhund, aur `45000` players aur `27500` leave-and-rejoin pairs wale anti tests.

### Interview follow-ups

- "Ye bhi batao ki line me kitne players hain." Ek counter rakho: `J` par `+1`, `L` par `-1`. Mare tickets nahi ginte, to queue ka size print karne ke liye galat number hai.
- "Do carrom boards, har ek ki apni line, aur player ek samay me sirf ek line me ho sakta hai." Tickets ki do queues aur ek stamp array rakho: ticket tabhi zinda hai jab uska stamp mile, wo kisi bhi queue me ho.
- "Ant me poora baari ka kram print karo." Queue ko front se peeche chalo aur sirf zinda tickets print karo: ek baar `O(q)`.
- "Har player ki ek priority hai, aur sabse oonchi priority pehle khelti hai." Wahi lazy deletion queue ki jagah priority queue ke saath chalta hai; tum ise heap chapters me miloge.

**Seekh: queue beech se delete nahi kar sakti, par use zaroorat bhi nahi. Mari entry ko wahin chhodo, har entry ko stamp do taaki ek hi player ki purani aur nayi entries alag pehchani jaayein, aur mari entries ko sirf front par pahunchne par phenko. Har entry ek baar phenki jaati hai, to poora run linear rehta hai.**
