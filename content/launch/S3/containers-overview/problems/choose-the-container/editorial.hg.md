## Samasya

**Tokens ki ek line ko 5 operations ke saath sambhalo: aage jodo (`pf x`), peeche jodo (`pb x`), aage se hatao (`of`), peeche se hatao (`ob`), aur jagah `i` ka token padho, 1 se ginti karke (`get i`). Har `get` ka jawab print karo.**

```
Input:
9
pb 10
pb 20
pf 5
get 1
get 3
of
pb 30
get 2
get 3

Output:
5
20
20
30
```

`pb 10`, `pb 20` aur `pf 5` ke baad line `5 10 20` hai. Jagah 1 par 5 aur jagah 3 par 20. Phir `of` 5 hatata hai, aur `pb 30` 30 ko peeche jodta hai. Line `10 20 30` hai, to jagah 2 par 20 aur jagah 3 par 30.

## Samasya samjho

Turant code par mat koodo. Yahan har akela operation aasaan hai. Poori samasya ek sawaal hai: **kaunsa container saare 5 tez karta hai?** Ye chapter ki aakhri problem hai, aur bilkul isi chunav ke baare me hai.

Statement ko tod kar dekho:

- **Line dono siron par badalti hai.** Tokens aage bhi judte hain aur peeche bhi. Tokens aage se bhi nikalte hain aur peeche se bhi.
- **Line beech me padhi jaati hai.** `get i` koi bhi jagah poochh sakta hai, sirf sire nahi.
- **Jagah 1 se ginti hoti hai.** `get 1` aage ka token hai. `get size` peeche ka token.
- **Har operation valid hai.** Hum kabhi khaali line se pop nahi karte, aur `get i` hamesha maujood jagah poochhta hai.

Hal pata nahi, par dhaancha pata hai:

```
for each operation:
    change the line at one end, or read 1 place of it
print the answers
```

> **Note:** Interview me container chunne se pehle operations aur har ek kitni baar hota hai, ye list karo. Phir har jaane hue container ke liye har operation ki keemat likho. Us chhoti table se sahi chunav aksar saaf ho jaata hai.

### Input ke sawaal

- Kitne operations? **2 se 2 · 10^5 tak.** Har ek 5 me se koi bhi ho sakta hai.
- Token kitna bada? **1 se 10^9 tak.** Ye `int` me aata hai. Hum tokens sirf rakhte aur print karte hain, to overflow nahi.
- Line kitni lambi ho sakti hai? **2 · 10^5 tak**, agar har operation jodna ho.
- Kya line khaali ho sakti hai? **Haan**, operations ke beech. Par khaali line se koi pop ya read nahi karta.

### Output ke sawaal

- Kitni lines? **Har `get` ki ek.** Kam se kam 1 `get` hai.
- Output kitna? **Lagbhag 2 · 10^5 lines tak.** Hum unhe ek string me banakar ek baar print karte hain.

Ab kaam pata hai. Chalo sahi container dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch chhote cases haath se chalate hain.

**Example 1:** `pb 10`, `pb 20`, `pf 5`, `get 1`, `get 3`, `of`, `pb 30`, `get 2`, `get 3` → `5 20 20 30`.

**Kyun ye example?** Isme dono siron par jodna, aage se hatana, aur pehli, beech wali aur aakhri jagah ke reads hain. `of` ke baad jagah 1 par pehle se alag token hai. To jo bhi use karein use aage badlaav ke baad har jagah ka matlab "khiskana" padega.

**Example 2:** `pf 1000000000`, `pf 7`, `get 1`, `get 2`, `ob`, `get 1` → `7 1000000000 7`.

**Kyun ye example?** 2 baar aage jodna ulta nikalta hai: sabse naya aage wala token jagah 1 par hai. Isme sabse bada token bhi hai, aur `ob` ke baad bacha akela token pehla bhi hai aur aakhri bhi.

**Example 3:** `pb 3`, `of`, `pf 8`, `pb 2`, `get 2`, `ob`, `get 1` → `2 8`.

**Kyun ye example?** `of` ke baad line khaali hoti hai aur phir dono taraf se bharti hai. Jo implementation khaali line par uljhan me pad jaaye wo yahan tootti hai.

Ab wo table jo ye chapter bana raha tha. Har operation ke liye har container ki keemat kya hai?

| operation | `vector` / `ArrayList` | `deque` (C++) | `ArrayDeque` (Java) | `list` / `LinkedList` |
|---|---|---|---|---|
| peeche jodna | amortised O(1) | O(1) | amortised O(1) | O(1) |
| aage jodna | O(n) | O(1) | amortised O(1) | O(1) |
| peeche se hatana | O(1) | O(1) | O(1) | O(1) |
| aage se hatana | O(n) | O(1) | O(1) | O(1) |
| jagah `i` padhna | O(1) | O(1) | milta nahi | O(n) |

Observations:

- `vector` / `ArrayList` aage fail hote hain. Har aage jodna ya hatana poori line khiskata hai.
- `list` / `LinkedList` `get i` par fail hote hain. Jagah `i` tak pahunchne ke liye wo node by node chalta hai.
- `ArrayDeque` dono siron par tez hai, par Java use `get(i)` deta hi **nahi**.
- Sirf C++ ke `deque` me koi dheema khaana nahi. To C++ me jawab seedha hai. Java me hume khud kuch banana padega.

### Brute force

Seedha tareeka hai sabse jaana pehchana container, badhne wala array, lena aur har operation saaf tareeke se karna.

```
line = empty growable array
pf x:  insert x at index 0        # shifts every item 1 place right
pb x:  append x
of:    erase index 0              # shifts every item 1 place left
ob:    remove the last item
get i: print line[i - 1]
```

Ye saaf taur par sahi hai: har operation wahi karta hai jo statement kehta hai. Par kaam gino. Agar saare 2 · 10^5 operations `pf` hain, to k-wa operation k − 1 items khiskata hai. Kul milakar lagbhag (2 · 10^5)^2 / 2 = 2 · 10^10 item moves. Bahut tez memory copy ke saath bhi ye C++ me kai seconds hai. Hamara test bilkul yahi karta hai, aur `long long` ka C++ `vector` us par 3 seconds se zyada leta hai. Time limit 1 second hai.

Brute force phir bhi chhote tests par kaam ka hai, jahan wo tez hal jaanchta hai.

### Optimal

**C++: `deque`.** `deque<int>` me saare 5 operations O(1) hain: `push_front`, `push_back`, `pop_front`, `pop_back`, aur `d[i]`. Andar se deque memory ka 1 block nahi hai. Ye fixed-size blocks ka set hai plus unke pointers ki ek chhoti table. Aage jodna pehle block ko uske end se bharta hai, ya uske pehle naya block jodta hai. `d[i]` padhna ek division se "kaunsa block, aur usme kahan" nikalta hai, jo O(1) hai, `vector` ke index se bas thoda dheema.

Un blocks ki keemat chhoti par asli hai. `deque` `vector` se thodi zyada memory leta hai, uske items memory ke 1 tukde me nahi hote, aur har `d[i]` `v[i]` se kuch zyada steps leta hai. Jab tum sirf peeche jodte ho, `vector` abhi bhi behtar auzaar hai. `deque` apni jagah tab kamata hai jab aage bhi badlaav ho, jaise yahan.

To C++ hal operations par ek loop hai, `get i` ke liye `d[i - 1]` ke saath, kyunki statement jagah 1 se ginta hai aur `deque` 0 se.

**Java: khud banao.** Java me aisa koi container nahi jo dono siron par O(1) **aur** jagah `i` ke liye O(1) ho. `ArrayDeque` andar se circular array hai, to wo `get(i)` sasta de sakta tha, par uske designers ne wo method chhod diya. `ArrayList` me `get(i)` hai par aage dheema. `LinkedList` ke sire tez hain aur `get(i)` dheema.

To hum `ArrayDeque` ke andar wala idea seedha ek saade `int[]` ke saath use karte hain:

- Size **2q + 1** ka array `buf` banao.
- 2 indices rakho, `head` aur `tail`. Line hai `buf[head]`, `buf[head + 1]`, …, `buf[tail − 1]`. Uski lambai `tail − head` hai.
- `head = tail = q` se shuru karo: khaali line, array ke bilkul beech me.

Phir har operation 1 ya 2 kadam hai:

- `pf x`: `head--`, phir `buf[head] = x`. Line 1 slot left badhti hai.
- `pb x`: `buf[tail] = x`, phir `tail++`. Line 1 slot right badhti hai.
- `of`: `head++`. Aage wala slot bas line ka hissa nahi rehta. Kuch erase ya khiskaya nahi jaata.
- `ob`: `tail--`.
- `get i`: `buf[head + i − 1]` print karo. Jagah 1 hai `buf[head]`.

**2q + 1 kaafi kyun hai?** Sirf `q` operations hain. To zyada se zyada `q` baar aage jodna, aur `head` `q` se shuru hokar har aage jodne par 1 ghatta hai: kabhi 0 se neeche nahi jaata. Isi tarah zyada se zyada `q` baar peeche jodna, to `tail` `q` se shuru hokar kabhi `q + q = 2q` se upar nahi jaata, jo size 2q + 1 ke array ka valid index hai. Hatana indices ko sirf beech ki taraf wapas le jaata hai. To koi index kabhi array se bahar nahi jaata, aur hume use badhana ya ghumana nahi padta.

q = 2 · 10^5 par array me 400001 `int` slots hain, lagbhag 1.6 MB. Ye chhota hai.

Chalo ise Example 1 par chalate hain, jahan q = 9, to `buf` me 19 slots hain aur `head = tail = 9`:

- `pb 10`: `buf[9] = 10`, `tail = 10`. Line: `10`.
- `pb 20`: `buf[10] = 20`, `tail = 11`. Line: `10 20`.
- `pf 5`: `head = 8`, `buf[8] = 5`. Line: `5 10 20`.
- `get 1`: `buf[8 + 1 − 1] = buf[8] = 5`. `get 3`: `buf[10] = 20`.
- `of`: `head = 9`. Line: `10 20`. 5 abhi bhi `buf[8]` me hai, par ab line ke bahar hai.
- `pb 30`: `buf[11] = 30`, `tail = 12`. Line: `10 20 30`.
- `get 2`: `buf[9 + 2 − 1] = buf[10] = 20`. `get 3`: `buf[11] = 30`.

Jawab hain `5 20 20 30`, jaisa expected.

**Sahi hai, iska saboot.** Har operation ke baad line theek `buf[head .. tail)` hai, order me. Shuru me dono `q` hain, jo khaali line hai. `pf` naya token purane aage wale ke theek left me likhta hai aur use naya aage banata hai, to order bana rehta hai. `pb` right par yahi karta hai. `of` aur `ob` sahi sire se theek 1 token girate hain. Aur `buf[head .. tail)` ki jagah `i` hai `buf[head + i − 1]`. To har `get` sahi token print karta hai.

> **Note:** Ye "2 khiskte indices wala array" ek container hai jo tum khud banate ho. Jab koi library container wo keemat na de jo chahiye, array se ek chhota sa bana lo. Ye aksar sirf 5 lines hota hai.

Agar `q` pehle se pata na hota, jaise jab operations hamesha aate rahein, to hum **circular buffer** use karte: ek fixed array jisme ek sire se bhaagne wala index doosre sire se chalu ho jaata hai, `% capacity` se, aur jo bhar jaane par size double karta hai. `ArrayDeque` andar bilkul yahi karta hai. Yahan `q` input ka pehla number hai, to saada fixed array kaafi hai.

Ab lalchaane wale galat mod. Pehla hai jaana pehchana `vector` / `ArrayList` `pf` ke liye `insert(v.begin(), x)` ya `list.add(0, x)` ke saath. Ye sahi aur chhota hai, aur har chhota test pass karta hai. Jaisa upar gina, jab saare operations `pf` hon tab ye lagbhag 2 · 10^10 moves leta hai, aur iska time khatam ho jaata hai.

Doosra hai Java ka `LinkedList`. Isme `addFirst`, `addLast`, `removeFirst` aur `removeLast` hain, sab O(1), aur `get(i)` bhi hai, to ye perfect fit lagta hai. Par `get(i)` list ke paas wale sire se node by node chalta hai. 10^5 tokens aur beech ke paas 50000 gets ke saath ye lagbhag 50000 · 50000 = 2.5 · 10^9 steps hain, har ek memory ki nayi jagah ka pointer pakadta hai. Iska bhi time khatam ho jaata hai.

Teesra galat mod chhota aur bahut aam hai: `get i` ke liye `buf[head + i]` padhna. Ye wo index hai jo tum likhte agar jagah 0 se ginti hoti. **Lekin ye galat jawab deta hai!** Example 1 me `get 1` `buf[9]` padhega, jo 10 hai, 5 nahi. Aur `get 3` `buf[11]` padhega, jo us pal line ke paar hai: purani value ya 0. Statement jagah 1 se ginta hai, to 1 ghatao. C++ me yahi bug `d[i − 1]` ki jagah `d[i]` hai, jo aakhri jagah ke liye deque ke end se aage padhta hai: undefined behaviour.

**Python aur JavaScript ka kya?** Python ke `collections.deque` ke sire tez hain, par beech me `d[i]` padhna O(n) hai, kyunki wo blocks ki chain hai jo paas wale sire se chali jaati hai. JavaScript ke `unshift` aur `shift` normal array par O(n) hain. To dono references Java wala hi `head` / `tail` array use karte hain: size 2q + 1 ki Python list, aur JavaScript ka `Int32Array`. C bhi saada `int` array isi tarah use karta hai.

## Code likho

Plan saaf ho to code chhota hai. Pehle sanity checks:

- C++: kya container **`deque<int>`** hai, `insert(begin())` wala `vector` nahi, aur `list` nahi?
- Java: kya ye size 2q + 1 ka 1 **`int[]`** hai `head = tail = q` ke saath, `get(i)` wala `LinkedList` nahi?
- Kya `get i` **`d[i − 1]`** ya **`buf[head + i − 1]`** padhta hai?
- Kya `pf` likhne se **pehle** `head` khiskata hai, aur `pb` `tail` khiskane se **pehle** likhta hai?
- Kya `of` / `ob` sirf index khiskate hain, bina kuch khiskaye?
- Kya input tez padha ja raha hai? 2 · 10^5 lines ho sakti hain. Dono references bytes padhte hain aur har operation naam ke sirf pehle 2 letters dekhte hain.
- Kya output ek string me banakar ek baar print ho raha hai?

[[code-tabs]]

C++ aur Java code ka aakaar ek hai: 1 loop aur 5 branches. C++ branches `deque` methods bulati hain. Java branches `head` aur `tail` haath se khiskati hain, jo wahi kaam hai jo deque andar karta hai. Java ka `int[]` saade numbers bina boxing ke rakhta hai, to ye kisi bhi `ArrayDeque<Integer>` se halka bhi hai.

> **Note:** C++ `deque` kisi bhi sire par jodne par apne items ke references valid rakhta hai, par koi bhi `push_front` ya `push_back` uske **iterators** ko invalid kar deta hai. Agar tum deque me iterators rakhte ho, to jodne ke baad unhe dobara lo.

## Jaancho aur seekho

Chalo code ko 8 operations par chalate hain: `pb 4`, `pf 9`, `pb 6`, `get 3`, `of`, `get 1`, `ob`, `get 1`. Yahan q = 8, to `buf` me 17 slots hain aur shuru me `head = tail = 8`. Hum `head`, `tail` aur unke beech ke slots dekhte hain.

[[visual:line-dry-run]]

3 jodne se line `9 4 6` banti hai `buf[7 .. 10)` me. `get 3` padhta hai `buf[7 + 3 − 1] = buf[9] = 6`. `of` `head` ko 8 par le jaata hai, to `get 1` 4 padhta hai. `ob` `tail` ko 9 par le jaata hai, aur `get 1` abhi bhi 4 padhta hai. Output `6 4 4` hai.

**Time complexity:** O(q). Har operation O(1) hai: kuch index kadam aur zyada se zyada 1 array write ya read. Aage insert wale `vector` se milao, O(q^2), aur `get(i)` wale `LinkedList` se, har get par O(q).

**Space complexity:** 2q + 1 slots ke array ke liye O(q), plus output.

Dilchasp observations:

- **Operations container chunte hain.** Pehle keemat ki table likhne se jawab saaf ho gaya: C++ me `deque`, aur Java me haath se bana deque.
- **Hatana free ho sakta hai.** `of` aur `ob` sirf index khiskate hain. Purani values array me line ke bahar padi rehti hain, aur koi nuksaan nahi karti.
- **`q` pehle se pata ho to array simple hai.** Har taraf zyada se zyada `q` jodne ke saath, size 2q + 1 ka beech se shuru array kabhi jagah se khaali nahi hota.

Humne kaise test kiya:

- Brute force, `insert(0, x)` aur `pop(0)` wali saadi list, ne har chhota test jaancha.
- 2 · 10^5 − 2 baar aage jodne wala test har aage khiskane wale container se lagbhag 2 · 10^10 moves karwata hai.
- 10^5 baar peeche jodne aur beech ke paas 50000 gets wala test `LinkedList.get` ko lagbhag 2.5 · 10^9 nodes chalwata hai.
- Pehli aur aakhri jagah padhne wale tests, aur line khaali hokar phir bharne wale tests, off-by-one galtiyan pakadte hain.

Aam galtiyan:

- `vector` par `insert(begin(), x)`, ya `ArrayList` par `add(0, x)`.
- Loop ke andar `LinkedList.get(i)`.
- `get i` ko `d[i]` ya `buf[head + i]` padhna.
- `q` baar aage ya `q` baar peeche jodne ke liye bahut chhota array, jaise size `q`.
- `head` ko 0 se shuru karna, jisse pehla `pf` index −1 par jaata hai.

Is chapter ki related problems: `two-ended-line` (dono siron se use hone wala deque, bina random access ke) aur `rotate-the-queue` (ek queue jisme items aage se peeche jaate hain).

Interview follow-ups:

- **Agar beech me, jagah `i` par, insert bhi karna ho to?** Koi simple container wo, sire, aur `get i` sab O(1) me nahi karta. Position se keyed balanced tree, ya rope, sab O(log n) me karta hai. Kam beech ke inserts ke liye `deque` ka apna `insert` O(n) hai par theek hai.
- **Agar `q` pata na ho aur line hamesha badh sake to?** Bhar jaane par double hone wala circular buffer lo, jaise `ArrayDeque` karta hai: index `(head + i) % capacity`.
- **Agar `get i` peeche se gine to?** Peeche se jagah `i` hai `buf[tail − i]`, ya C++ me `d[d.size() − i]`.
- **Agar memory kam ho aur `q` bahut bada, par line hamesha chhoti ho to?** Tab 2q + 1 slots jagah barbaad karte hain. Sabse lambi line jitna circular buffer sirf utni jagah leta hai jitni line ko chahiye.

**Revision card:** operations aur har container me unki keemat list karo; C++ `deque<int>` `d[i − 1]` ke saath; Java `int[2q + 1]` `head = tail = q` ke saath, `buf[--head]`, `buf[tail++]`, `buf[head + i − 1]`; kabhi `insert(begin())` nahi, kabhi `LinkedList.get(i)` nahi.

**Container operations se chuno: har ek ki keemat likho, aur agar kisi library container me sab tez na ho, to array se ek chhota sa bana lo.**
