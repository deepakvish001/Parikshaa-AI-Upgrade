## Samasya

**Toy train me coaches dono siron par judte aur hat-te hain. Har badlaav ke baad kisi diye gaye coach ki engine se gini position `O(1)` me batao.**

```text
Input    Output
9        3
B 7      12
B 3      2
F 12     3
P 3      GONE
f
F 5
P 7
b
P 3
```

`F 5` ke baad engine se train `5, 7, 3` hai, to coach 7 position 2 par hai. `b` ke baad coach 3 ab juda nahi hai: `GONE`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal hai: "jab koi coach aage judta hai to kya badalta hai?" Uske peeche ka har coach ek jagah peeche khisak jaata hai. Agar hamare program ko un sabko update karna pade, to wo bahut dheema hai.

Chalo statement ko uske **key hisson** me todte hain:

- Badlaav sirf **dono siron** par hote hain: ye ek **deque** hai.
- `F` aur `B` jodte hain, `f` aur `b` alag karke coach print karte hain, ya `EMPTY`.
- `P x` **engine se position** maangta hai, **1** se shuru.
- Jo coach alag ho chuka, ya kabhi juda hi nahi, wo `GONE` hai.
- Har coach number **zyada se zyada ek baar** judta hai, to koi number wapas nahi aata.
- Har command `O(1)` honi chahiye.

Koi logic likhne se pehle, chalo un functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
void attachFront(int x);
void attachBack(int x);
int detachFront();      // coach number, or -1 if empty
int detachBack();       // coach number, or -1 if empty
int positionOf(int x);  // 1-based position from the engine, or -1
```

Har line abhi nahi pata. Par dikh raha hai ki chaar functions saade deque operations hain. Sirf `positionOf` ko naya idea chahiye.

### Input ke baare me sawaal

- Kya alag karte waqt train khaali ho sakti hai? **Haan.** `EMPTY` print karo.
- Kya `P` aise coach ke baare me pooch sakta hai jo kabhi juda hi nahi? **Haan.** `GONE` print karo.
- Kya alag hone ke baad coach phir jud sakta hai? **Nahi.** Har number zyada se zyada ek baar judta hai.
- Kitni commands? **`100000` tak.**

### Speed ke baare me sawaal

- Kya `P` ke liye train par scan chalega? **Nahi.** Train me `100000` coaches ho sakte hain aur `100000` queries ho sakti hain.
- Kya `F` ke baad saare coaches ko naye number dena chalega? **Nahi**, usi wajah se: lambi train par `100000` front attaches lagbhag `5 · 10^9` updates lenge.
- To `P` ka kharch kya hona chahiye? **`O(1)`**: train kaisi bhi ho, steps ki ek fixed ginti.

### Output ke baare me sawaal

- Engine ke saath wale coach ki position kya hai? **1**, 0 nahi.
- Kya `F` aur `B` kuch print karte hain? **Nahi.**

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
F 1, F 2, F 3, P 1, P 3   ->  3, 1
```

**Kyun ye example?** Sirf front attaches. Coach 1 aate waqt engine ke saath tha, par har agla `F` use ek jagah peeche dhakelta hai. Uski position **bina kisi command ke use chhue** badalti hai.

```text
B 8, B 9, f, F 7, P 9, P 8   ->  2, GONE
```

**Kyun ye example?** Coach 8 aage se jaata hai, aur coach 7 aage aata hai. Coach 9 position 2 par tha, phir 1, phir dobara 2. Aur coach 8, alag hone ke baad, `GONE` hona chahiye.

```text
P 1, B 1, P 1   ->  GONE, 1
```

**Kyun ye example?** Wahi coach pehle anjaan hai aur phir juda hai. Jawab sirf **abhi** ki state par nirbhar hai.

Haath se chalane ke liye hum pehla sample lenge: usme peeche ke attaches, ek aage ka attach, dono siron se alag karna aur ek `GONE` hai.

Kuch observations:

- Coach ki position hai "uske aage kitne coaches hain, plus 1".
- Peeche jodne se koi position nahi badalti. **Aage** jodne ya alag karne se **har** position ek se badalti hai.
- To positions rakhna buri cheez hai. Hume coach ke baare me kuch aisa chahiye jo jude rehne tak **nahi badalta**.

### Brute force

Sabse seedha idea engine se peeche tak ek Python list hai:

```python
train.insert(0, x)       # F x
train.append(x)          # B x
train.pop(0)             # f
train.pop()              # b
train.index(x) + 1       # P x, if x is in train
```

Ye sahi hai. Par `insert(0, x)` aur `pop(0)` poori list khiskate hain, aur `index(x)` aur `x in train` us par chalte hain. `100000` commands aur lambi train ke saath ye worst case me lagbhag `10^10` steps hain. Ye sirf chhote tests ke liye hamara brute force hai.

### Optimal

**Idea 1: dono taraf jagah wale array par deque.** `2q + 2` size ka array lo aur `head` aur `tail` ko beech me shuru karo. Coaches `train[head..tail-1]` hain.

- `F x`: `head = head - 1`, phir `train[head] = x`.
- `B x`: `train[tail] = x`, phir `tail = tail + 1`.
- `f`: `train[head]` padho, phir `head = head + 1`.
- `b`: `tail = tail - 1`, phir `train[tail]` padho.
- Train khaali hai jab `head == tail`.

Zyada se zyada `q` commands aage jod sakti hain, to `head` kabhi 0 se neeche nahi jaata. Zyada se zyada `q` peeche jod sakti hain, to `tail` kabhi ant ke paar nahi jaata. Na ghoomna, na `%`, har step `O(1)`.

**Idea 2: coach ka index kabhi nahi badalta.** Jab coach `x` `train[i]` me likha jaata hai, wo alag hone tak cell `i` me rehta hai. Aage jodna baayen ek **naye** cell me likhta hai; kisi ko khiskata nahi. To `at[x] = i` rakho, fixed index, aur jab coach juda na ho to `-1`.

**Idea 3: index se position.** Engine ke saath wala coach cell `head` me hai. Cell `i` wale coach ke aage `i - head` coaches hain. To:

```text
position of x = at[x] - head + 1
```

Har `F` aur `f` `head` badalta hai, aur wo ek number saare coaches ki positions ek saath update kar deta hai. Poori chaal yahi hai.

```python
def attach_front(x):
    global head
    head -= 1
    train[head] = x
    at[x] = head


def position_of(x):
    if x not in at:
        return -1
    return at[x] - head + 1
```

Python me hum `at` ko dictionary rakhte hain aur alag hone par coach delete karte hain. C, C++, Java aur JavaScript me `at` `100001` size ka array hai jo `-1` se bhara hai.

Chalo pehle sample par haath se chalate hain. `q = 9` ke saath array me `2 · 9 + 2 = 20` cells hain aur `head = tail = 10`:

```text
command  head tail  train[head..tail-1]  at                    printed
start     10   10   []                   {}
B 7       10   11   [7]                  {7:10}
B 3       10   12   [7, 3]               {7:10, 3:11}
F 12       9   12   [12, 7, 3]           {7:10, 3:11, 12:9}
P 3        9   12                                              11 - 9 + 1 = 3
f         10   12   [7, 3]               {7:10, 3:11}          12
F 5        9   12   [5, 7, 3]            {7:10, 3:11, 5:9}
P 7        9   12                                              10 - 9 + 1 = 2
b          9   11   [5, 7]               {7:10, 5:9}           3
P 3                                                            GONE
```

Coach 7 dekho: uska index poore samay 10 hai. Uski position 1, 2, 1, 2 sirf isliye hoti hai kyunki `head` khisakta hai. Cell 9 bhi dekho: coach 12 wahan raha, gaya, aur phir coach 5 ne wahi cell use kiya. Ye theek hai, kyunki `at` sirf abhi jude coaches yaad rakhta hai.

> **Note:** Ye lesson ke ring buffer wala hi idea hai, doosri taraf se dekha hua: hum items ko kabhi nahi khiskate, hum **indexes** khiskate hain. Ring ko `% n` chahiye kyunki wo ek fixed array dobara use karti hai; yahan hum array ko worst case ke hisaab se bada rakhte hain, to saada `-1` aur `+1` kaafi hai.

Ab doosra sample, usi array idea ke saath. `q = 4`, to array me 10 cells hain aur `head = tail = 5`:

```text
command  head tail  at        printed
f          5    5   {}        EMPTY      (head == tail)
P 9                           GONE       (9 not in at)
F 9        4    5   {9:4}
P 9                           4 - 4 + 1 = 1
```

Pehle `f` ko array ko chhoona hi nahi chahiye: train khaali hai, aur `head` aur `tail` jahan hain wahin rehte hain. Agar hum phir bhi `head` khiskate, to train sochti ki usme `-1` coaches hain.

**Indexes kabhi takraate kyun nahi?** Ek saath jude do alag coaches ke hamesha alag cells hote hain, kyunki `F` hamesha har istemaal wale cell ke baayen ka cell leta hai, aur `B` hamesha har istemaal wale cell ke daayen ka. Aur kyunki array me shuruaat ke dono taraf `q + 1` khaali cells hain, `head - 1` aur `tail` kabhi array se bahar nahi jaate: lagataar `q` front attaches bhi `head` ko sirf 1 tak laate hain.

**Position ka formula sahi kyun hai?** Istemaal wale coaches theek cells `head, head + 1, …, tail - 1` hain, bina kisi khaali jagah ke, kyunki hum cells sirf dono siron par jodte ya hataate hain. Cell `i` wale coach ke aage cells `head` se `i - 1` tak hain, yaani `i - head` coaches. Uski position ek zyada hai: `i - head + 1`.

Ek galat mod jo dekhne layak hai: "har coach ki position judte waqt save kar lo".

```cpp
void attachFront(int x) { /* ... */ savedPos[x] = 1; }
void attachBack(int x)  { /* ... */ savedPos[x] = tail - head; }
int positionOf(int x)   { return savedPos[x]; }
```

Ye tab tak chalta hai jab tak aage kuch nahi hota. Pehle sample par coach 3 position 2 par save hota hai, aur `F 12` ke baad wo asal me position 3 par hai, to `P 3` 2 print karta hai. **Seekh: jo fixed rehta hai (index) wo rakho aur jo badalta hai (position) use usi se nikaalo, jis pal zaroorat ho.**

Doosra galat mod: alag hue coach ko mark karna bhool jaana. Tab `b` ke baad `P 3` purana index 11 dhoondh leta hai aur `11 - 9 + 1 = 3` print karta hai, ek aise coach ke liye jo ab wahan hai hi nahi. Har detach ko `at[x] = -1` set karna chahiye (ya key delete karni chahiye).

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `head` aur `tail` dono beech, `q + 1`, se shuru hote hain? Haan, taaki har taraf `q` attaches ki jagah ho.
- Kya `F` likhne se **pehle** `head` khiskata hai, aur `b` padhne se **pehle** `tail` khiskata hai? Haan: cells `[head, tail)` hain.
- Kya dono detaches pehle `head == tail` check karte hain? Haan.
- Kya dono detaches coach ko gaya hua mark karte hain? Haan.
- Kya position `at[x] - head + 1` hai, `+ 1` ke saath? Haan.

Languages par kuch notes:

- **Python** `at` ko dictionary rakhta hai. Coach ke jaane par key delete karne se `GONE` check bas `x not in at` ban jaata hai. `-1` se bhari `100001` size ki list bhi chalti hai; dictionary bas chhoti hai.
- **C++ aur Java** `train` aur `at` ke liye saade arrays use karte hain, aur command ko ek chhoti string ki tarah padhte hain. Java `In` class se padhta hai, kyunki `100000` lines ke liye `Scanner` dheema hai.
- **C** command ko `scanf("%3s", op)` se padhta hai aur sirf `op[0]` dekhta hai. Letters `F` aur `f` alag characters hain, to case maayne rakhta hai, aur test `op[0] == 'f'` sahi detach chunta hai.
- **JavaScript** `train` aur `at` ke liye `Int32Array` use karta hai: fixed size, numbers se bhara, index karne me tez.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha, aur ye chunne me ki kya rakhna hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: `at` ke indexes fixed rehte hain, aur `P` ka har jawab abhi ke `head` ke saath ek ghatav se aata hai.

[[visual:toy-train-dry-run]]

### Time complexity kya hai?

Har command array ke fixed ginti ke reads aur writes karti hai. To har ek `O(1)` hai, aur poore run ki Time complexity `O(q)` hai. Brute force `insert(0)`, `pop(0)` aur `index` ke liye train ki lambai tak kharch karta hai, to worst case me `O(q^2)`.

| version | `F x` | `f` | `P x` |
|---|---|---|---|
| `insert(0)` aur `index` wali list | `O(n)` | `O(n)` | `O(n)` |
| har position rakho, `F` par sab update | `O(n)` | `O(n)` | `O(1)` |
| fixed index plus `head` | `O(1)` | `O(1)` | `O(1)` |

Beech wali row wo jaal hai jisme bahut log girte hain: wo update ko dheema karke query ko tez karte hain. Aakhri row alag cheez rakh kar dono ko tez karti hai.

### Space complexity kya hai?

Array `train` me `2q + 2` cells hain aur `at` me har sambhav coach number ka ek cell: `O(q + 100000)`.

### Dilchasp observations

- Ek number, `head`, har front attach aur detach ka har position par asar rakhta hai. Ye "global offset" chaal aksar aati hai: `n` rakhi values me 1 jodne ki jagah ek shift rakho aur padhte waqt lagao.
- Array kabhi dobara use nahi hota, to hume ring nahi chahiye. Agar commands hamesha chalti rehti, to hum `% n` wali fixed size ki ring par jaate, aur position ka formula `(at[x] - head + n) % n + 1` ban jaata.
- C++ ka `std::deque` bhi dono siron par `O(1)` deta hai, par ye nahi batata ki koi value kahan hai. Extra map `at` hi `P` ko tez banata hai.
- Alag karna `train` ka cell saaf nahi karta. Purana number wahan reh jaata hai, par wo `[head, tail)` ke bahar hai, to use koi nahi padhta, aur `at` ab uski taraf ishaara nahi karta.
- Java ke `ArrayDeque` me index access bilkul nahi hai. Deque ko khud array par banana, jaise yahan, dono samasyaon ko ek saath hal karta hai.

### Off-by-one, ek baar aur

`+ 1` ek aur nazar ka haqdaar hai, kyunki is samasya me ye sabse aam chook hai. Hamare cells `head` se shuru hote hain. Cell `head` wala coach engine ke saath hai, aur `head - head = 0`. 1 se gini position isliye `0 + 1 = 1` hai. Ek kaam ki aadat: kisi bhi position formula ko **pehle** item par check karo: agar wahan 1 nahi deta, to wo har jagah galat hai. Yahi check ulti galti bhi pakadta hai, `at[x] - head + 2`, jo kuch log `[head, tail)` ko `(head, tail]` se mila dene ke baad likhte hain.

Poore program ke liye ek convention rakhna aur use comment me likhna bhi madad karta hai: "coaches cells `head` se `tail - 1` tak hain". Phir har function usi se nikalta hai. `F` ko likhne se pehle `head` chhota karna hai, kyunki naya coach range ke andar hona chahiye. `b` ko padhne se pehle `tail` chhota karna hai, kyunki cell `tail` khud range ke bahar hai. Agar tum beech me convention badlo, to yahi chhoti baatein pehle tootti hain.

### Apna code kaise jaancho

Submit karne se pehle ye chhote cases haath se try karo:

- `F 1`, `F 2`, `F 3`, `P 1`: 3 print hona chahiye.
- `B 4`, `f`, `B 5`, `P 5`: 1 print hona chahiye, kyunki coach 5 ab engine ke saath hai.
- `B 1`, `B 2`, `b`, `b`, `b`: 2, 1, `EMPTY` print hona chahiye.
- Kisi bhi cheez se pehle `P 100000`: `GONE` print hona chahiye.

### Ye asli duniya me kahan dikhta hai

Browser ki back aur forward history, text editor ke khule tabs ki list jo dono siron par badh sakti hai, aur game me table ke kisi bhi sire par judne wale players ki list, sabko "ek sire par jodo" plus "ye abhi kahan hai?" chahiye. Fixed-index chaal tab kaam karti hai jab items sirf siron par aate aur jaate hain. Bahut se asli systems har item ka ek fixed id aur ek khisakta offset rakhte hain, bilkul yahan ke `head` ki tarah, kyunki ek number update karna hamesha kai numbers update karne se sasta hai.

### Do chhote extensions

- "`P` ka jawab peeche se bhi do: coach `x` guard ke dibbe se kitna door hai?" Wo `tail - at[x]` hai, doosre khisakte number se.
- "Train ki lambai print karo." Wo `tail - head` hai, phir ek ghatav, kyunki istemaal wale cells me koi khaali jagah nahi.
- "Train ke beech wala coach print karo." Wo cell `head + (tail - head - 1) / 2` me hai, engine ki taraf round karke. Positions ka har sawaal `head`, `tail` aur ek fixed index par arithmetic ban jaata hai.

### Aam galtiyan

- `+ 1` bhool kar 0-based positions print karna.
- Fixed indexes ki jagah judte waqt positions save karna.
- Alag hue coaches ko mark na karna, jisse `P` purana index dhoondh leta hai.
- `head` ko 0 se shuru karna, jisse pehla `F` index `-1` par likhta hai.
- List ya `ArrayList` par `insert(0, x)` ya `remove(0)`: sahi, par har ek `O(n)`.

### Hamare tests kaunse edge cases jaanchte hain

Khaali train se alag karna, ek coach wali train, sirf front attaches (har position khisakti hai), head ka array ke purane beech ko paar karna, khaali karke dobara bhari trains, alag hue aur kabhi na jude coaches ki queries, aur lambi trains ke saath `100000` commands.

### Interview follow-ups

- "Ye bhi batao: position `k` par kaunsa coach hai?" Wo `train[head + k - 1]` hai, agar `k ≤ tail - head`.
- "Coaches beech se bhi alag ho sakte hain." Tab indexes positions ke liye tabhi chalte hain jab tum coach ke aage alag hue cells gin sako; uske liye Fenwick tree jaisa structure chahiye, jo tum baad me miloge.
- "Coaches dobara jud sakte hain." Detach par `at[x]` saaf karo (hum pehle se karte hain), aur naya attach bas naya index likhta hai.

**Seekh: jab har item ka jawab ek saath badalta hai, to wo hissa rakho jo kabhi nahi badalta aur badalne wale hisse ke liye ek saajha number rakho. Yahan har coach ka fixed index aur khisakta `head` har position ko ek ghatav bana dete hain.**
