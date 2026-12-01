## Samasya

**`n` slots ki ek ring me sabse naye `n` train numbers rakho. Bhari ring par naya number sabse purane ko overwrite karta hai. "Sabse purana hatao" (`D`) aur "`k`-th sabse purana dikhao" (`G k`) ka jawab do, aur aakhir me jo rakha hai wo print karo.**

```text
Input          Output
3 8            12952
A 12951        12952
A 12952        NONE
A 22691        22691 12001 19019
A 12001
G 1
D
G 3
A 19019
```

Ring me 3 slots hain. Chautha announcement `12951` ko bahar dhakelta hai, to sabse purana number `12952` ban jaata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Kisi bhi fixed-size buffer ke liye pehla sawaal hamesha yahi hai: "bhar jaane par kya hota hai?" Kuch buffers naya item mana kar dete hain, aur kuch sabse purana phenk dete hain. Ye samasya doosri tarah ki hai.

Chalo statement ko uske **key hisson** me todte hain:

- Memory me **theek `n` slots** hain aur wo kabhi nahi badhti.
- Numbers ek **queue** banate hain: sabse purana pehle jaata hai, sabse naya peeche judta hai.
- Bhari memory par `A x` **sabse purane ko overwrite** karta hai. `A` kuch print nahi karta.
- `D` sabse purana hata kar print karta hai, ya `EMPTY` print karta hai.
- `G k` sirf **dekhta** hai; wo `k`-th sabse purana print karta hai, ya `NONE` jab `k` se kam rakhe hon.
- Aakhir me hum poori memory print karte hain, sabse purana pehle, ya `EMPTY`.
- Har command `O(1)` honi chahiye: array ko khiskana nahi.

Koi logic likhne se pehle, chalo un functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
int n;              // number of slots
vector<int> slots;  // the ring
int front_ = 0;     // slot of the oldest number
int cnt = 0;        // how many numbers are stored

void addNumber(int x);        // store x, overwrite the oldest if full
int dropOldest();             // remove and return the oldest, or -1
int kthOldest(long long k);   // return the k-th oldest, or -1
```

Har line abhi nahi pata. Par poori state pata hai: ek array aur do numbers. Har command sirf inhi ko padhti ya badalti hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab har naya number pichhle ko overwrite karta hai.
- Kya `D` ya `G` kisi `A` se pehle aa sakte hain? **Haan.** Jawab `EMPTY` aur `NONE` hain.
- `k` kitna bada ho sakta hai? **`10^9` tak**, `n` se bahut zyada. Bina check ke ise index ki tarah use nahi karna.
- Kitni commands? **`100000` tak.**

### State ke baare me sawaal

- Kya hume pata hona chahiye ki kaunsa slot khaali hai? **Nahi.** Agar `front` aur `count` pata hain, to har slot ya to `front` se shuru hone wale `count` slots ke run ke andar hai (asli) ya uske bahar (khaali). Aur kuch rakhne ki zaroorat nahi.
- Kya memory kabhi `n` se zyada numbers rakh sakti hai? **Nahi.** `count` `n` tak jaata hai aur phir wahin rukta hai jab adds overwrite karte hain.
- Kya sabse purana number hamesha slot 0 me hota hai? **Nahi.** Pehle overwrite ya pehle `D` ke baad sabse purana number kisi bhi slot me ho sakta hai. Sirf `front` jaanta hai ki wo kahan hai.

### Output ke baare me sawaal

- Kya `A` kuch print karta hai? **Nahi.** Sirf `D` aur `G` print karte hain, aur aakhri line.
- Aakhri line kis kram me hai? **Sabse purane se sabse naye tak**, usi kram me jisme `D` unhe hataata.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 2:  A 11111, A 22222, A 33333   ->  stored: 22222 33333
```

**Kyun ye example?** Ye sabse chhota overwrite hai. Teesra number fit nahi hota, to sabse purana, `11111`, kho jaata hai. Rakha hua kram ab bhi sabse purana pehle hai: `22222`, phir `33333`.

```text
n = 3:  A 10001, A 10002, D, A 10003, A 10004, G 3   ->  D gives 10001, G 3 gives 10004
```

**Kyun ye example?** `D` ke baad slot 0 khaali hai jabki slots 1 aur 2 bhare hain. Agle do numbers slot 2 aur phir slot 0 me jaate hain: ring **ghoom kar** shuru par aati hai. `G 3` ko `10004` slot 0 me dhoondhna hai, bhale hi wo sabse naya hai.

```text
n = 4:  A 10001, A 10002, G 2, G 3   ->  10002, NONE
```

**Kyun ye example?** `G 2` theek count jitna maangta hai, aakhri asli number. `G 3` count se ek zyada maangta hai. Array me slot 2 maujood hai, par usme kuch asli nahi hai, isliye jawab `NONE` hai.

Haath se chalane ke liye hum pehla sample lenge: usme khaali slots, ek overwrite, ek get, ek drop, count se aage ka get aur ek refill hai.

Kuch observations:

- Rakhe hue numbers hamesha slots ke ek **run** me baithte hain jo `front` se shuru hota hai aur jiski lambai `count` hai, array ke ant par ghoom kar.
- **Agla khaali slot**, rear, `(front + count) % n` hai.
- Jab memory bhari hai, `count == n`, to rear `(front + n) % n = front` hai. Agla khaali slot **wahi** sabse purane number ka slot hai. Theek wahi slot jise hum overwrite karna chahte hain.

### Brute force

Sabse seedha idea ek Python list hai jo queue ke kram me rakhi jaaye:

```python
board = []
# A x
board.append(x)
if len(board) > n:
    board.pop(0)        # forget the oldest
# D
board.pop(0) if board else "EMPTY"
# G k
board[k - 1] if k <= len(board) else "NONE"
```

Ye sahi hai aur chhota hai. Par `board.pop(0)` pehla item hataata hai aur **baaki har item ko baayen khiskata hai**. `n = 20000` aur bhari memory ke saath har `A` 20000 numbers khiskata hai. `100000` commands me ye lagbhag `2 · 10^9` moves hain, time limit ke liye bahut dheema. Statement bhi har command ke liye `O(1)` maangta hai. Is version ko hum sirf brute force ki tarah chhote tests jaanchne ke liye use karte hain.

### Optimal

Chalo numbers ko bilkul na khiskayein. Chalo ek fixed array par **do indexes** chalayein, jaise lesson ke circular buffer me.

State: `slots` (size `n`), `front` (sabse purane number ka slot), `count` (kitne rakhe hain).

- **`A x`**: `rear = (front + count) % n` nikalo aur `x` wahan likho.
  - Agar memory **bhari nahi** thi (`count < n`), to slot khaali tha. `count` me 1 jodo.
  - Agar wo **bhari thi** (`count == n`), to rear `front` hai, matlab humne abhi sabse purana number overwrite kiya. Naya sabse purana agla slot hai: `front = (front + 1) % n`. Count `n` hi rehta hai.
- **`D`**: agar `count == 0`, to jawab `EMPTY` hai. Warna `slots[front]` padho, `front = (front + 1) % n` karo, aur `count` me se 1 ghatao.
- **`G k`**: agar `k > count`, to jawab `NONE` hai. Warna `k`-th sabse purana front se `k - 1` slots aage hai: `slots[(front + k - 1) % n]`.
- **Ant**: `i = 0, 1, …, count - 1` ke liye `slots[(front + i) % n]` print karo.

```python
def add_number(x):
    global front, count
    rear = (front + count) % n
    slots[rear] = x
    if count == n:
        front = (front + 1) % n
    else:
        count += 1
```

Dhyaan do ki overwrite wala case bhi normal case wale **usi** slot formula me likhta hai. Hume alag se "sabse purana dhoondho" step nahi chahiye. Fark sirf itna hai ki baad me `front` aur `count` ka kya hota hai.

Chalo pehle sample par haath se chalate hain, `n = 3`, index 0 se:

```text
command    rear  slots              front  count  printed
start       -    [ .   .   .  ]       0      0
A 12951     0    [12951 .  .  ]       0      1
A 12952     1    [12951 12952 . ]     0      2
A 22691     2    [12951 12952 22691]  0      3
A 12001     0    [12001 12952 22691]  1      3     (full: overwrite slot 0, front moves)
G 1         -    slot (1+0)%3 = 1                  12952
D           -    read slot 1, front -> 2  count 2  12952
G 3         -    3 > count 2                       NONE
A 19019     1    [12001 19019 22691]  2      3
end: slots 2, 0, 1 -> 22691 12001 19019
```

Aakhri line dekho. Array baayen se daayen `12001 19019 22691` rakhta hai, par queue ka kram `22691 12001 19019` hai, kyunki front slot 2 hai. **Array ka kram queue ka kram nahi hai.** Hamesha `front` se padho.

> **Note:** Yahan "khaali slot" ke do alag idea milte hain. `D` ke baad slot 1 memory me ab bhi purani value `12952` rakhta hai. Wo ab asli nahi hai, kyunki wo `front` se shuru hone wale `count` lambai ke run ke bahar hai. Isiliye `G k` ko pehle `k ≤ count` check karna hai: ek purani value array me ab bhi baithi hai, aur use padhne se `NONE` ki jagah galat jawab milta hai.

Ab doosra sample, `n = 1`, sabse chhoti ring dekhne ke liye:

```text
command   rear  slots   front  count  printed
start      -    [ . ]     0      0
A 5        0    [ 5 ]     0      1
A 7        0    [ 7 ]     0      1     (full: overwrite slot 0, front = (0+1)%1 = 0)
D          -    read 7    0      0     7
D          -    count 0                EMPTY
G 1        -    1 > 0                  NONE
end: count 0 -> EMPTY
```

Ek slot ke saath `% 1` hamesha 0 hai, to `front` aur rear kabhi slot 0 nahi chhodte. Wahi code phir bhi kaam karta hai: full branch akele number ke upar likhti hai, aur `front` 0 se 0 par "jaata" hai.

**Run sahi kyun rehta hai?** Chalo wo niyam likhte hain jise har command sach rakhti hai, **invariant**: rakhe hue numbers, sabse purane se sabse naye tak, slots `front, front + 1, …, front + count - 1` me hain, har ek `% n` lekar.

- Shuru me `count = 0`, to run khaali hai, aur niyam sach hai.
- `count < n` ke saath `A x` run ke theek baad wale slot me likhta hai aur run ko ek lamba karta hai. Sabse purana ab bhi `front` par hai.
- `count = n` ke saath `A x` slot `front` me likhta hai, jisme sabse purana tha. `front` ko ek aage badhane se wo slot run ki shuruaat se hat jaata hai aur run ab us slot par khatam hota hai jisme humne likha, jisme sabse naya hai. Lambai ab bhi `n` hai.
- `D` `front` aage badha kar run ka pehla slot hataata hai, aur run ko ek chhota karta hai.
- `G k` aur aakhri line sirf padhte hain.

Har command niyam ko bachaati hai, to run padhne wale jawab hamesha sahi hain. Ye chhota proof ek achchi aadat bhi hai: jab kisi data structure me do ya teen numbers hon, to likho ki unka **matlab** kya hai, aur check karo ki har operation wo matlab bachaata hai.

### State chunna: front aur count, ya front aur rear?

Bahut si kitaabein `front` aur `count` ki jagah `front` aur `rear` rakhti hain. Tab khaali ring aur bhari ring dono me `front == rear` hota hai, aur ek extra niyam chahiye: ya to ek slot hamesha khaali rakho, ya ek flag rakho. Is samasya ke liye `count` sahaj choice hai, kyunki `G k` (`k` ko `count` se compare karo) aur full test (`count == n`) dono ko waise bhi iski zaroorat hai. `front` aur `count` ke saath rear bas `(front + count) % n` hai, jab chahiye tab nikaal lo.

Ek galat mod jo dekhne layak hai: "bhari ring bhari hai, to naya number ignore karo", lesson ki us ring ki tarah jo `FULL` print karti thi.

```python
def add_number(x):
    if count == n:
        return              # wrong here: the new number is lost
    slots[(front + count) % n] = x
    count += 1
```

Pehle sample par `A 12001` gir jaata hai, memory `12951` rakh leti hai, aur `G 1` `12952` ki jagah `12951` print karta hai. **Seekh: padho ki is samasya me "bhari" ka matlab kya hai. Mana karne wala buffer aur overwrite karne wala buffer theek ek branch me alag hain.**

Doosra galat mod: slot overwrite karo par `front` aage badhana bhool jao. Tab `front` usi slot ki taraf ishaara karta hai jisme abhi likha, jisme **sabse naya** number hai. `G 1` aur `D` `12952` ki jagah sabse naya `12001` lautayenge. Overwrite ke saath hamesha `front = (front + 1) % n` aana chahiye.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya rear hamesha `(front + count) % n` hai? Haan, `A` ki dono branches me.
- Bhari memory par kya `front` ek aage jaata hai aur `count` `n` rehta hai? Haan.
- Kya `D` padhne se **pehle** `count == 0` check karta hai? Haan, aur wo `-1` lautata hai taaki `main` `EMPTY` print kare.
- Kya `G` slot nikaalne se **pehle** `k > count` check karta hai? Haan. C++ aur Java me `k` 64-bit number ki tarah padha jaata hai kyunki wo `10^9` ho sakta hai; check ke baad wo zyada se zyada `n` hai, to `front + k - 1` chhota hai.
- Kya aakhri line `front` se print hoti hai, slot 0 se nahi? Haan.
- Kya har `% n` maujood hai? Haan: `A` me, `D` me, `G` me aur aakhri loop me.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: adds slots 0, 1 aur 2 bharte hain, chautha add slot 0 overwrite karke front aage badhata hai, aur saare reads front se shuru hote hain.

[[visual:station-board-dry-run]]

### Time complexity kya hai?

Har command ek fixed kaam karti hai: ek `%`, ek ya do array access aur ek ya do updates. To har command `O(1)` hai, aur poore run ki Time complexity `O(q + n)` hai, jahan `n` aakhri line hai. `q = 100000` ke saath ye turant hai, jabki `pop(0)` wala list version lagbhag `2 · 10^9` moves kar sakta hai.

Chalo sabse bade test par dono versions ki tulna karein, jahan memory bhari hai aur lagbhag har command ek add hai:

| version | bhari memory par har add ka kaam | lagbhag 100000 adds |
|---|---|---|
| `pop(0)` wali list | 20000 tak numbers khiskao | lagbhag `2 · 10^9` moves |
| `front` aur `count` wali ring | ek write aur do updates | lagbhag `3 · 10^5` steps |

Ye fark chhota speed-up nahi hai; ye us program ka fark hai jo turant khatam hota hai aur jo kai seconds chalta hai.

### Space complexity kya hai?

`n` numbers ka ek array aur do integers: `O(n)`. Memory kabhi nahi badhti, aur asli device me ring buffer ka poora matlab yahi hai.

### Dilchasp observations

- Full case aur khaali case **ek hi** formula `(front + count) % n` me likhte hain. Sabse purane ko overwrite karna koi search nahi hai; wo arithmetic se khud nikal aata hai.
- `count` hi bhari aur khaali me fark batata hai. Sirf `front` aur `rear` ke saath bhari ring aur khaali ring dono me `front == rear` hota hai.
- `D` ke baad purani values array me reh jaati hain. Wo tab tak bekaar hain jab tak har read `front` se `count` slots ke run ke andar rahe.
- Bahut bade `k` wala `G k` input ko index ki tarah use karne se bachaav hai. Bahut se asli bugs bahar se aaye number par bharosa karne se aate hain.

### Apna code kaise jaancho

Submit karne se pehle ye chhote cases haath se try karo. Har ek ek branch jaanchta hai:

- `n = 1`, phir `A 5`, `A 7`, aur print: aakhri line `7` honi chahiye, kabhi `5 7` nahi.
- `n = 2`, phir `A`, `A`, `D`, `A`, `A`: rear ghoom kar slot 0 par jaata hai aur phir full branch chalti hai jab `front` 1 hai.
- `k = count` aur `k = count + 1` ke saath `G`, ek `D` ke theek baad: purani value array me ab bhi hai, aur sirf check hi tumhe use print karne se rokta hai.
- Chhoti ring par adds ki lambi line, phir aakhri line: usme sabse naye `n` numbers hone chahiye, sabse purana pehle.

Agar chaaron kaagaz par nikale jawab se milte hain, to code bahut sambhav hai sahi hai. Is samasya ke tests me ye chaaron idea hain, aur bade random runs bhi.

### Ye asli duniya me kahan dikhta hai

Ek dashcam pichhle kuch minute ka video rakhta hai aur sabse purane minute ke upar record karta hai. Ek phone apne call log me pichhli 100 calls rakhta hai. Ek server jaldi dekhne ke liye memory me pichhli 1000 log lines rakhta hai. Teeno wahi ring hain: fixed ginti ke slots, sabse naya item rear par likha jaata hai, aur jagah na ho to sabse purana overwrite hota hai. Ek baar pattern dikh gaya, to tum inme se koi bhi is samasya ke teen functions se likh sakte ho.

### Aam galtiyan

- Bhari hone par sabse purane ko overwrite karne ki jagah naya number mana kar dena.
- Overwrite karna par `front` na badhana, jisse sabse naya number sabse purana maana jaata hai.
- `k ≤ count` check nahi: ek purana ya kabhi na likha slot print hota hai.
- Kisi ek jagah `% n` bhool jaana, aksar `D` me ya aakhri loop me, jisse `front` array ke ant se aage nikal jaata hai.
- Aakhri line `front` ki jagah slot 0 se print karna.
- `pop(0)` ya `erase(begin())` se list khiskana: sahi par har command `O(n)`.

### Hamare tests kaunse edge cases jaanchte hain

`n = 1` (har add overwrite karta hai), khaali memory par `D` aur `G`, `G k` jisme `k` count ke barabar, count se ek zyada aur `10^9` hai, bhari rehte hue kai baar ghoomti ring, khaali tak nikaali gayi aur phir bhari gayi ring, aur `n = 20000` aur `100000` commands wala sabse bada case.

### Interview follow-ups

- "Buffer overwrite ki jagah mana kare, aur `FULL` bataye." Sirf `A` ki full branch badlo.
- "Sabse purane ki jagah sabse naye `k` numbers lautao." `k`-th sabse naya `k ≤ count` check ke baad `(front + count - k) % n` par hai.
- "Kai readers apni-apni speed se padhte hain." Har reader ko apna `front` do; writer us slot ko overwrite na kare jise sabse dheema reader ne abhi tak nahi padha. Logging systems aur audio drivers ek ring aise hi baantte hain.

**Seekh: circular buffer ek fixed array par queue hai. Do numbers, `front` aur `count`, batate hain ki kaunse slots asli hain, aur `% n` array ke ant ko uski shuruaat bana deta hai; bhari ring mana kare ya overwrite kare, ye ek branch hai, jise samasya chunti hai, data structure nahi.**
