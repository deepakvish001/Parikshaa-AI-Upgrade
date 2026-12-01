## Samasya

**Ek playlist gaanon ki singly linked list hai jisme ek current gaana hai. `q` commands sambhalo (`add x` current gaane ke baad, `del` current gaana, `next`, `first`), har ek `O(1)` me. Har command ke baad current gaana print karo (`0` agar playlist khaali hai), aur end me playlist ya `EMPTY` print karo.**

```text
Input          Output
4 9            2
7 2 9 4        2
next           5
add 5          9
next           4
del            7
next           2
del            9
del            2
next           2 9
first
```

Playlist `7 2 9 4` se shuru hoti hai aur `7` current hai. Gaana `5` gaane `2` ke baad aata hai aur jaldi hi wapas hat jaata hai. Phir `4` (aakhri gaana) aur `7` (pehla gaana) hat-te hain, aur `2 9` bachta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle kono ke baare me poochho. Yahan wo ye hain: "Aakhri gaane ke baad kya hota hai?", "Agar pehla gaana delete ho to?" aur "Agar playlist khaali ho jaaye to?" Statement teeno ka jawab deta hai, aur har jawab ek test case hai.

Chalo statement ko uske **key hisson** me todte hain:

- Playlist ek **singly linked list** hai: ek gaana apne baad wala gaana jaanta hai, pehle wala nahi.
- Hamesha ek **current gaana** hota hai, jab tak playlist khaali na ho.
- `add x` ek naya gaana current gaane ke **theek baad** rakhta hai. Current gaana **nahi** hilta.
- `del` current gaana hatata hai. **Agla** gaana current banta hai, aur aakhri gaane ke baad **pehla** gaana aata hai.
- `next` bhi ghoom kar aata hai: aakhri gaane se wo **pehle** gaane par jaata hai.
- Har command **`O(1)`** honi chahiye. Asli chunauti yahi hai.

Koi logic likhne se pehle, chalo jo bharna hai uska dhaancha likh lete hain:

```cpp
void addAfter(int x);      // link a new node after cur
void deleteCurrent();      // unlink cur, pick the new cur
void moveNext();           // cur moves one step (or back to the first song)
void goFirst();            // cur goes to the first song
```

Har line abhi nahi pata. Par ye pata hai ki chaaron commands ek hi saajha list aur ek hi saajhi "current" jagah ko chhooti hain. To state functions ke bahar rehti hai: nodes, aur unke andar kuch pointers.

### Input ke baare me sawaal

- Kya playlist khaali shuru ho sakti hai? **Nahi.** `n ≥ 1`. Par kuch `del` commands ke baad wo khaali ho sakti hai.
- Kya do gaanon ka number same ho sakta hai? **Haan.** To hum kabhi gaana uske number se nahi dhoondh sakte; hum **nodes** ke saath kaam karte hain.
- Kya `add` khaali playlist par aa sakta hai? **Haan.** Tab `x` akela gaana aur current gaana ban jaata hai.
- Kya `del`, `next` ya `first` khaali playlist par aa sakte hain? **Haan.** Wo kuch nahi karte, aur hum `0` print karte hain.
- Kitna bada? **Shuru me `5 · 10^4` tak gaane aur `5 · 10^4` tak commands**, to kul milakar `10^5` tak nodes.

### Output ke baare me sawaal

- Command ke baad kya print karna hai? Current gaane ka **gaana number**, uska node index nahi.
- Agar playlist khaali hai to? **`0`**, kyunki asli gaanon ke number kam se kam `1` hain.
- Aakhri line par kya hai? **Saare gaane**, pehle se aakhri tak, ya **`EMPTY`**.

> **Note:** "Same gaana number do baar" ek chupa hua jaal hai. Jo code current gaane ko uske number se dhoondhta hai, wo doosre sample me galat `3` pakad lega. Hamesha node ko hi pakad kar rakho.

### Kya store karein

Hume ek aisi list chahiye jisme node ke baad insert kar sakein, node hata sakein, aur aage badh sakein. Lesson ka **array pool** yahan accha baithta hai: node `k` me gaana `val[k]` aur link `nxt[k]` hai, aur `-1` ka matlab "koi node nahi". Naye nodes arrays ke end me jude jaate hain. Kul milakar zyada se zyada `n + q` nodes bante hain, to arrays ko `10^5 + 1` se zyada jagah kabhi nahi chahiye.

Node `0` khaas hoga: pehle gaane ke aage ek **dummy**. Kyun, ye abhi dekhenge. Asli nodes ke saath dummy bas ek extra `Node` hai jiske gaane se koi fark nahi padta.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Current gaana brackets me hai.

```text
[1] 2 3      add 9      ->  [1] 9 2 3
```

**Kyun ye example?** Ye dikhata hai ki `add` current gaane aur uske purane agle gaane ke **beech** me daalta hai, aur current gaana `1` hi rehta hai. Do links badalte hain: naya node `2` ki taraf point karta hai, aur `1` naye node ki taraf.

```text
1 2 [3]      del        ->  [1] 2
```

**Kyun ye example?** Aakhri gaana hat-ta hai, to "uske baad wala gaana" hai hi nahi. Niyam kehta hai ki pehla gaana current banta hai. Jo link badalta hai wo `2` ke andar hai, jo `3` se **pehle** wala gaana hai.

```text
[1] 2 3      del        ->  [2] 3
```

**Kyun ye example?** Ab **pehla** gaana hat-ta hai. Uske pehle koi gaana nahi, to jo link badalta hai wo list ki apni shuruaat hai. Jo code sirf "pehle wale gaane" ka link badalna jaanta hai, wo yahan toot-ta hai, jab tak pehle gaane ke aage bhi ek node na ho.

Haath se chalane ke liye hum pehla sample lenge. Usme ek `add` hai, beech me ek `del`, aakhri gaane ka `del`, pehle gaane ka `del`, aur dono tarah ke `next`, to har niyam ek baar dikhta hai.

Kuch observations:

- Singly linked list se ek node hatane ke liye hum uske **pehle** wale node ka link badalte hain. Akela current node kaafi nahi.
- To hume current gaane se pehle wala node chahiye, aur **turant** chahiye, kisi khoj ke baad nahi.
- `next` current gaane ko ek node aage le jaata hai. Agar usi waqt "pehle wala node" bhi ek node aage badhe, to wo bina mehnat sahi rehta hai.
- Pehla gaana akela gaana hai jiske pehle koi node nahi. Ek dummy node ye khaas case hata deta hai.

### Brute force

Sabse seedha idea ek saada array aur ek index use karta hai. `add` hai `songs.insert(i + 1, x)`, `del` hai `songs.pop(i)`, `next` hai `i = (i + 1) % len(songs)`.

```python
if c == "add":
    songs.insert(i + 1, x)
elif c == "del":
    songs.pop(i)
    if not songs:
        i = -1
    elif i == len(songs):
        i = 0
```

Ye sahi hai, aur chhote tests ke liye hamara **checker** hai. Par array ke beech me `insert` aur `pop` index ke baad ke har element ko khiskate hain. `10^5` gaane aur aage ki taraf `5 · 10^4` commands ho to arabon moves ho jaate hain. Array "index `i` par kood jao" me accha hai, aur "yahan kuch ghusa do" me bura. Linked list iska ulta hai, aur yahan ki saari commands doosri tarah ki hain.

Ek aadha-adhoora idea bhi hai: linked list lo, par sirf current node rakho. Tab `add`, `next` aur `first` `O(1)` hain. Par `del` ko current se pehle wala node chahiye, to wo pehle gaane se tab tak chalta hai jab tak aisa node na mile jiska `nxt` current node ho:

```python
p = 0
while nxt[p] != cur:
    p = nxt[p]
nxt[p] = nxt[cur]
```

Ye sahi hai. Par agar current gaana list me `25000` gaane neeche hai aur ek ke baad ek `25000` deletes aate hain, to har delete lagbhag `25000` steps chalta hai: kul `6 · 10^8` se zyada steps. Ye bahut dheema hai, aur hamara `anti` test theek yahi karta hai.

### Optimal

Ilaaj ye hai ki current se pehle wala node **kabhi mat khoo**. Hum hamesha do pointers rakhte hain:

- `cur`: current gaane ka node (`-1` agar playlist khaali hai);
- `prev`: `cur` se theek pehle wala node, to `nxt[prev] == cur` hamesha sach hai.

Aur pehle gaane ke aage ek dummy node `0` rakhte hain, taaki `prev` hamesha maujood ho: jab pehla gaana current hai, `prev` dummy hai. Pehla gaana hamesha `nxt[0]` hai.

```text
node:   0(dummy) -> 1(7) -> 2(2) -> 3(9) -> 4(4) -> -1
               prev ^       cur ^              (after one next)
```

Ab har command kuch link badlaav hai. Chalo `del` ko boxes aur arrows se banate hain, gaana `9` delete karte hue jab `prev` gaane `2` par hai:

```text
before:   [2] -> [9] -> [4] -> -1        prev = node of 2, cur = node of 9
after:    [2] ---------> [4] -> -1       nxt[prev] = nxt[cur]; cur = nxt[prev]
```

Ek link badla, aur naya current gaana bas `nxt[prev]` hai. `prev` nahi hilta: naye current gaane se pehle wala gaana abhi bhi gaana `2` hai. Agar hataya gaana aakhri tha, to `nxt[prev]` ab `-1` hai. Tab hum shuruaat par wapas jaate hain: `prev = 0` aur `cur = nxt[0]`. Agar list ab khaali hai, to `nxt[0]` bhi `-1` hai, to `cur` apne aap `-1` ban jaata hai.

Ye rahe chaaron commands:

```python
def add_after(x):
    k = new_node(x)
    if cur == -1:            # empty playlist
        nxt[0] = k
        prev, cur = 0, k
        return
    nxt[k] = nxt[cur]        # first: the new node points to cur's old next
    nxt[cur] = k             # then: cur points to the new node

def delete_current():
    if cur == -1:
        return
    nxt[prev] = nxt[cur]
    if nxt[prev] == -1:
        prev = 0             # the last song was removed: back to the first
    cur = nxt[prev]

def move_next():
    if cur == -1:
        return
    if nxt[cur] == -1:
        prev = 0             # from the last song, back to the first
    else:
        prev = cur
    cur = nxt[prev]

def go_first():
    if cur == -1:
        return
    prev = 0
    cur = nxt[0]
```

`add_after` ki do lines ka kram dekho. Agar hum pehle `nxt[cur] = k` likhte, to cur ka purana agla node kho dete, aur baaki playlist kat jaati. **Hamesha pehle naye node ko baaki list se jodo, phir purane node ko naye se.**

Ye bhi dekho ki `add_after` na `cur` badalta hai na `prev`: naya node `cur` ke baad jaata hai, to `nxt[prev] == cur` sach rehta hai. Aur `move_next` aur `delete_current` ek hi line par khatam hote hain, `cur = nxt[prev]`. Ye niyam `nxt[prev] == cur` hi code ki shakal me hai.

Chalo pehla sample haath se chalaate hain. Nodes `1, 2, 3, 4` me gaane `7, 2, 9, 4` hain; dummy node `0` hai. Shuru me `prev = 0`, `cur = 1`.

```text
command  action                                   prev  cur  current  list
next     prev = 1, cur = nxt[1] = 2               1     2    2        7 2 9 4
add 5    node 5: nxt[5] = 3, nxt[2] = 5           1     2    2        7 2 5 9 4
next     prev = 2, cur = nxt[2] = 5               2     5    5        7 2 5 9 4
del      nxt[2] = nxt[5] = 3, cur = 3             2     3    9        7 2 9 4
next     prev = 3, cur = nxt[3] = 4               3     4    4        7 2 9 4
del      nxt[3] = -1, so prev = 0, cur = 1        0     1    7        7 2 9
del      nxt[0] = nxt[1] = 2, cur = 2             0     2    2        2 9
next     prev = 2, cur = nxt[2] = 3               2     3    9        2 9
first    prev = 0, cur = nxt[0] = 2               0     2    2        2 9
```

Print hua column `2 2 5 9 4 7 2 9 2` hai, aur aakhri line `2 9`. Mel khaata hai.

Doosre `del` wali row dekho: gaana `7`, jo pehla gaana hai, hatane se `nxt[0]` badla, yaani dummy ka link. List ki shuruaat aise hi hilti hai, bina kisi khaas `if` ke. Aur aakhri gaane (gaana `4`) ke pehle `del` ne `nxt[prev] == -1` check se pehle gaane par wapas jaana kiya.

Ab doosra sample, jisme playlist khaali hoti hai. Do nodes, dono gaana `3`.

```text
command  prev  cur  printed   list
del      0     2    3         3
del      0     -1   0         (empty)
del      0     -1   0         (empty)
next     0     -1   0         (empty)
add 8    0     3    8         8
add 6    0     3    8         8 6
next     3     4    6         8 6
next     0     3    8         8 6
```

Doosra `del` `nxt[0] = -1` karta hai, phir `prev = 0` aur `cur = nxt[0] = -1`. Khaali case ko `delete_current` me koi extra code nahi chahiye tha: wahi do lines use sambhal leti hain.

> **Note:** Jodi (`prev`, `cur`) jisme `nxt[prev] == cur` ho, ek chhota **invariant** hai: ek baat jo har command se pehle aur baad me sach hai. Har function ko bas use sach rakhna hai. Jab list ka code design karo, pehle invariant likh lo; code lagbhag khud likh jaata hai.

Ye hamesha sahi kyun hai? Jaancho ki har command `nxt[prev] == cur` ko sach rakhti hai. `add` sirf `nxt[cur]` aur `nxt[k]` badalta hai, `nxt[prev]` nahi, to wo sach rehta hai. `del` aakhri step me `cur = nxt[prev]` set karta hai, to wo banaawat se hi sach hai. `next` aur `first` bhi yahi karte hain. Jab list khaali hai, `cur = -1` aur `nxt[0] = -1`, saath me `prev = 0`, aur ye bhi mel khaata hai. To har command `prev` par bharosa kar sakti hai, aur koi bhi kabhi khojti nahi.

Ab teen galat mod jo dekhne laayak hain.

**Galat mod 1: sirf `cur` rakhna.** Ye brute force section ka aadha-adhoora idea hai. Har jawab sahi hai, par har `del` shuru se chalta hai. `anti` test par time khatam ho jaata hai. **Seekh: agar kisi operation ko "pehle wala node" chahiye, to chalte waqt us node ko saath rakho, use dhoondho mat.**

**Galat mod 2: dummy nahi.** Dummy ke bina, jab pehla gaana current hai to `prev` `null` hai, aur `del` ko ek `if` chahiye:

```java
if (prev == null) {
    cur = cur.next;       // forgot: head = cur;
} else {
    prev.next = cur.next;
    cur = cur.next;
}
```

Pehla gaana "hat" gaya, par `head` abhi bhi us par point karta hai. Aakhri playlist use phir bhi print karti hai, aur `first` wapas us par kood jaata hai. Doosra sample hi fail ho jaata hai. **Seekh: jab pehla node badal sakta hai, to ya har branch me `head` update karo, ya shuruaat ek dummy ko pakadne do taaki bhoolne ko kuch bache hi nahi.**

**Galat mod 3: `cur` hilana par `prev` nahi.**

```cpp
} else {
    cur = nxt[cur];     // prev stays behind
}
```

Pehle gaane se do `next` commands ke baad `prev` abhi bhi dummy hai par `cur` teesra gaana hai. Agla `del` `nxt[prev] = nxt[cur]` chalata hai, jo pehla, doosra **aur** teesra gaana ek saath kaat deta hai. **Seekh: ek hi jagah batane wale do pointers ko saath-saath hilna chahiye, usi command me, har baar.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya node `0` dummy hai, aur `nxt[0]` = pehla gaana (ya `-1`)? Haan.
- Kya har command ke baad `nxt[prev] == cur` sach hai? Haan, har function `cur = nxt[prev]` set karke khatam hota hai ya dono ko nahi chhoota.
- `add` me kya naya node baaki list se `cur` ke usse judne se **pehle** juda? Haan.
- Kya har function "agar playlist khaali hai" se shuru hota hai? Haan; tab sirf `add` kuch karta hai.
- Kya arrays `n + q + 1` nodes ke liye kaafi bade hain? Haan.
- Kya hum gaana `val[cur]` print karte hain, node `cur` nahi, aur `cur == -1` par `0`? Haan.

[[code-tabs]]

C++ code pointer ko `prevNode` naam deta hai, kyunki `prev` ek `std` function ka bhi naam hai, aur `using namespace std` ke saath naam takra sakte hain. Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain: har frame ek command hai, `prev` aur `cur` ke saath aur pool ke dono arrays ke saath.

[[visual:playlist-dry-run]]

### Time complexity kya hai?

Har command gine-chune steps karti hai: ek ya do link badlaav aur ek ya do assignments, koi loop nahi. To har command `O(1)` hai, aur saari `q` commands `O(q)` leti hain. List banana `O(n)` leta hai, aur end me print karna `O(n + q)`, kyunki usme zyada se zyada `n + q` gaane ho sakte hain. Time complexity kul milakar `O(n + q)` hai. Brute force array aur "prev dhoondhne ke liye chalo" wala idea, dono worst case me har command par `O(n + q)` lete hain.

### Space complexity kya hai?

Pool har bana hua node rakhta hai: zyada se zyada `n + q + 1` nodes, har ek me do numbers. Ye `O(n + q)` space hai. Hataye gaye nodes arrays me pade rehte hain, bina kaam ke; ab koi unki taraf point nahi karta.

### Dilchasp observations

- Dummy kabhi print nahi hota aur kabhi hat-ta nahi. `prev` dummy ho sakta hai; `cur` kabhi nahi.
- `add` kabhi `cur` ya `prev` nahi badalta. Lagaataar kai adds `cur` ke baad gaanon ko commands ke **ulte** kram me rakhte hain: gaane `1` ke baad `add 3`, `add 4`, `add 5` se `1 5 4 3` banta hai. Hamara ek edge test theek yahi jaanchta hai.
- Playlist ko kabhi tail pointer nahi chahiye. "Pehle gaane par ghoom kar aao" `nxt[0]` use karta hai, aur "kya ye aakhri gaana hai?" hai `nxt[cur] == -1`.
- C++ me asli nodes ke saath `del` ko hataya node `delete` bhi karna chahiye (uska `next` padhne ke baad), warna har delete ke saath thodi memory leak hoti hai. Java me jab koi node ki taraf point nahi karta, garbage collector ye tumhare liye kar deta hai.
- Lesson ki library lists bhi ye kar sakti hain: `cur` ke liye iterator ke saath `std::list` `O(1)` insert aur erase deta hai. Par singly linked `std::forward_list` me sirf `insert_after` aur `erase_after` hain, aur isi wajah se hume `prev` chahiye tha.

### Aam galtiyan

- Har `del` par `cur` se pehle wala node dhoondhna.
- `nxt[k] = nxt[cur]` se pehle `nxt[cur] = k` likhna, jo baaki playlist kaat deta hai.
- Aakhri gaana delete karne ke baad ghoom kar aana bhool jaana, to gaane bache hone par bhi `cur` `-1` ban jaata hai.
- `next` me `cur` ke saath `prev` hilana bhool jaana.
- Dummy nahi, aur pehla gaana delete hone par `head` update nahi.
- Gaane ke number ki jagah node index print karna.
- Gaanon ko unke number se dhoondhna, jo numbers dohraane par toot-ta hai.

### Brute force se milaan

Array-aur-index wala brute force stress test ka accha saathi hai. 1 se 10 gaanon ki chhoti playlists aur 10 se 30 commands banao, bahut saare `del` ke saath taaki playlist khaali ho aur phir bhare, aur bahut saari `first` + `del` jodiyon ke saath taaki pehla gaana aksar delete ho. Har line milao. "Dummy nahi" wale bug ko delete hua pehla gaana chahiye; "purana `prev`" wale bug ko `next` ke baad `del` chahiye; "ghoom kar aana bhoola" wale bug ko delete hua aakhri gaana chahiye. Chhote random tests lagbhag har run me teeno ko pakad lete hain.

### Hamare tests kin edge cases ko jaanchte hain

Ek gaane ki playlist jo delete hoti hai, ek gaane ki playlist par `next` (wo usi gaane par wapas aata hai), pehla gaana baar-baar delete, aakhri gaana delete, aakhri gaane ke baad `add`, khaali playlist par har command, lagaataar adds, dohraaye gaye gaana numbers, end me `10^5` gaane, aur shuruaat se door deletes ki ek lambi line (chalne wale idea ke khilaaf `anti` test).

### Interview follow-ups

- "Ek gaana peeche jaane ke liye `prev` command jodo." Singly linked list `O(1)` me peeche nahi ja sakti. Tumhe **doubly** linked list chahiye: har node `next` ke saath `prev` bhi rakhta hai, aur har insert aur delete dono links update karta hai.
- "`del` ko gaana uske number se hatane do." Tab pehle use dhoondhna padega, jo `O(n)` hai, jab tak gaana number se node tak ka ek map na rakho.
- "Agar commands me `last` bhi ho to?" Ek tail pointer rakho, aur jab bhi aakhri node delete ho ya uske baad node jude, use update karo. Tab `prev` wali trick tail ke liye bhi chahiye.

**Seekh: singly linked list me jis node par kaam kar rahe ho uske pehle wala node saath rakho, dono pointers saath hilao, aur aage ek dummy rakho taaki pehla node khaas na rahe.**
