## Samasya

**Text khaali shuru hota hai, cursor uski shuruaat par. `n` commands chalao (`I c` cursor ke baayen ek letter type karta hai, `B` cursor ke baayen wala letter delete karta hai, `L` aur `R` cursor khiskaate hain) aur aakhri text print karo, ya `EMPTY`. Text ko ek doubly linked list me rakho.**

```text
Input      Output
10         notice
I n
I o
I t
I x
B
I c
I e
L
L
I i
```

Typist `notx` type karti hai, aur `B` `x` hata deta hai. Phir `c` aur `e` se `notce` banta hai. Do `L` moves cursor ko `t` aur `c` ke beech laate hain, aur `I i` khaali jagah bharta hai: `notice`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal hai: "cursor theek kahan hai, aur har command kis letter ko chhooti hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Cursor letters ke beech ki ek **khaali jagah** hai, letter nahi.
- `I c` letter ko cursor ke **baayen** rakhta hai; cursor theek uske baad rehta hai.
- `B` cursor ke **baayen** wala letter delete karta hai.
- `L` aur `R` cursor ko ek letter khiskaate hain aur **siron par ruk jaate hain**.
- Hum text **ek baar** print karte hain, aakhir me. Khaali text `EMPTY` print karta hai.

Koi logic likhne se pehle, chalo un functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
void insertChar(char c);   // type c at the cursor
void backspace();          // delete the letter left of the cursor
void moveLeft();
void moveRight();
```

Chaaron ek hi shared pointer `cur` aur uske aas-paas ki list par kaam karte hain.

### Input ke baare me sawaal

- Kya text khaali ho tab `B` aa sakta hai? **Haan**, aur kuch nahi hota.
- Kya shuruaat par `L` ya ant par `R` aa sakta hai? **Haan**, aur kuch nahi hota.
- Kya letters sirf chhote hain? **Haan.**
- Kitni commands? **2 · 10^5 tak.**
- Kya type karne ke baad text phir khaali ho sakta hai? **Haan**, tab hum `EMPTY` print karte hain.

### Cursor ke baare me sawaal

- `I c` ke baad cursor `c` se pehle hai ya baad? **Baad.** `a`, `b`, `c` type karne se `abc` banta hai, `cba` nahi.
- `B` ke baad cursor kahan hai? **Jahan delete hua letter tha**: uske do purane padosiyon ke beech.
- Kya `L` text badalta hai? **Nahi.** Sirf `I` aur `B` use badalte hain.

### Output ke baare me sawaal

- Kitni lines print karte hain? **Ek**, saari commands ke baad.
- Kya cursor print karte hain? **Nahi**, sirf letters.
- Agar har letter delete ho gaya to? **Hum `EMPTY` print karte hain**, khaali line nahi.

> **Note:** Is samasya ka sabse kaam ka faisla hai ki **`cur` kis par point karta hai**. "Cursor ke daayen wala letter" ya "cursor ke baayen wala letter", dono chalte hain, par tumhe ek chunna hai aur use banaye rakhna hai. Hum **baayen** chunte hain, kyunki `I` aur `B` dono baayen taraf kaam karte hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Cursor ko hum `|` likhte hain.

```text
I a      a|
I b      ab|
L        a|b
I x      ax|b
B        a|b
```

**Kyun ye example?** Ye **beech** me insert dikhata hai: `x` `a` aur `b` ke beech jaata hai, aur cursor theek `x` ke baad rehta hai. Phir `B` theek wahi `x` hatata hai. Insert aur backspace ek doosre ko undo karte hain.

```text
I a      a|
L        |a
L        |a
B        |a
```

**Kyun ye example?** Cursor shuruaat par hai. Doosra `L` aur ek `B` kuch nahi karte. Yahan bina check wala koi bhi solution crash karta hai ya kuch aisa delete karta hai jo hai hi nahi.

```text
I a      a|
L        |a
I b      b|a
L        |ba
I c      c|ba
```

**Kyun ye example?** Har letter bilkul shuruaat par type hota hai, to text `cba` banta hai. Array me in me se har insert poora text khiskaata hai; list me har ek ek link ka badlaav hai.

Haath se chalane ke liye hum pehla sample lenge: isme saadi typing, ant par backspace, baayen moves, aur beech me insert hai.

Kuch observations:

- Har command sirf **cursor ke paas wale** letters ko chhooti hai. Door kuch nahi badalta.
- To har command ka kaam text ki lambai par nirbhar nahi hona chahiye.
- Array me beech me insert daayen ke har letter ko khiskaata hai. Linked list me ye chaar links badalta hai.
- `B` aur `L` ke liye doubly list chahiye: `cur` se hume uske **pehle** wale letter tak O(1) me pahunchna hai.

### Brute force

Sabse seedha idea letters ka ek array aur cursor ek index `c` ki tarah (cursor ke baayen letters ki ginti):

```python
text.insert(c, letter); c += 1        # I letter
if c > 0: text.pop(c - 1); c -= 1     # B
if c > 0: c -= 1                      # L
if c < len(text): c += 1              # R
```

Ye sahi hai. Par beech me `insert` aur `pop` `c` ke daayen ke har letter ko khiskaate hain. Agar typist ek lambe text ki shuruaat par kaam kare, to har command `2 · 10^5` tak letters khiskaati hai, aur `2 · 10^5` commands kul lagbhag `2 · 10^10` letters khiska sakti hain. Ye bahut dheema hai.

### Optimal

Hum letters ko do **sentinels** wali **doubly linked list** me rakhte hain: pehle letter se pehle `HEAD` aur aakhri ke baad `TAIL`. Khaali text bas `HEAD <-> TAIL` hai. Pointer `cur` cursor ke theek **baayen** wala node hai; jab cursor shuruaat par ho, `cur = HEAD`.

- **`I c`:** letter `c` ka ek node `node` banao. `after = cur.next` lo. Chaar updates se `cur <-> node <-> after` jodo. Khisko: `cur = node`.
- **`B`:** agar `cur == HEAD`, kuch mat karo. Warna `before = cur.prev` aur `after = cur.next` lo, `before <-> after` jodo, aur `cur = before` khisko.
- **`L`:** agar `cur != HEAD`, to `cur = cur.prev`.
- **`R`:** agar `cur.next != TAIL`, to `cur = cur.next`.

Aakhir me `HEAD.next` se `TAIL` tak chalo aur letters print karo.

Sentinels kyun madad karte hain? Unke bina pehle letter ka koi `prev` nahi aur aakhri ka koi `next` nahi, aur shuruaat par insert ko ek `head` variable badalna padta hai. Unke saath har asli node ke do asli padosi hain, aur insert ke chaar link updates hamesha wahi chaar lines hain. Bache hue **sirf** checks `B`, `L` aur `R` ke do "kya wahan kuch hai?" sawaal hain.

Ye raha array pool ke saath Python me insert (`prv[k]` aur `nxt[k]` node `k` ke links hain):

```python
node = len(ch)
ch.append(c)
after = nxt[cur]
prv.append(cur)
nxt.append(after)
nxt[cur] = node
prv[after] = node
cur = node
```

Kram thoda maayne rakhta hai: hum `nxt[cur]` overwrite karne se **pehle** `after = nxt[cur]` padhte hain. Agar pehle `nxt[cur] = node` likhte, to purane next node tak jaane ka raasta kho dete.

Chalo pehla sample haath se chalate hain. Node 0 `HEAD` hai, node 1 `TAIL` hai, aur letters ko nodes 2, 3, 4 waghera milte hain.

```text
command  action                                   text after   cur (letter)
I n      node 2 between HEAD and TAIL             n|           2 (n)
I o      node 3 between 2 and TAIL                no|          3 (o)
I t      node 4 between 3 and TAIL                not|         4 (t)
I x      node 5 between 4 and TAIL                notx|        5 (x)
B        unlink 5: link 4 <-> TAIL                not|         4 (t)
I c      node 6 between 4 and TAIL                notc|        6 (c)
I e      node 7 between 6 and TAIL                notce|       7 (e)
L        cur = prv[7] = 6                         notc|e       6 (c)
L        cur = prv[6] = 4                         not|ce       4 (t)
I i      node 8 between 4 and 6                   noti|ce      8 (i)
```

Aakhri walk `HEAD → 2 → 3 → 4 → 8 → 6 → 7 → TAIL` chalti hai aur `notice` print karti hai. Node 5, `x`, abhi bhi pool me hai, par koi link uski taraf point nahi karta.

Chalo doosra sample bhi jaanchte hain, kyunki ye khaali hokar khatam hota hai:

```text
command  action                                   text after   cur
I a      node 2 between HEAD and TAIL             a|           2
I b      node 3 between 2 and TAIL                ab|          3
L        cur = prv[3] = 2                         a|b          2
B        unlink 2: link HEAD <-> 3                |b           HEAD
R        nxt[HEAD] = 3 is not TAIL: cur = 3       b|           3
B        unlink 3: link HEAD <-> TAIL             |            HEAD
```

`HEAD.next` se walk turant `TAIL` se milti hai, to koi letter nahi aur hum `EMPTY` print karte hain.

### Wo niyam jo sach rehna chahiye

Har command ke baad do baatein sach rehni chahiye, aur har function likhte waqt inhe mann me jaanchna faayde ka hai:

1. **Links sahmat hain.** List ke har node `a` ke liye `a.next.prev` phir se `a` hai. Insert chaar links badalta hai aur ise banaye rakhta hai; unlink do links badalta hai aur list me bache nodes ke liye ise banaye rakhta hai.
2. **`cur` list me hai.** `cur` `HEAD` hai ya aisa node jahan `HEAD` se `next` links se pahuncha ja sake. Insert `cur` ko naye node par le jaata hai, jo list me hai. Backspace `cur` ko `before` par le jaata hai, jo list me rehta hai. Moves sirf links par step karte hain.

Agar tum kabhi baat 1 todte ho, to baad ka `B` ya `L` ek purana `prev` follow karta hai aur text aise ulajhta hai jise debug karna bahut mushkil hai. Agar baat 2 todte ho, to `cur` ek delete hue node par point karta hai, aur agla insert letter ko list ke us hisse me jodta hai jise koi print nahi karta. Chhote cases par ek jaldi self-test: har command ke baad list ko aage aur peeche chalo aur milao.

Ek galat mod jo dekhna chahiye: "insert naye node ko `cur` ke baad rakhta hai, aur bas ho gaya".

```python
nxt[cur] = node
prv[after] = node
# forgot: cur = node
```

Links bilkul sahi hain, par `cur` wahin reh jaata hai. Agla letter `cur` aur abhi type kiye letter ke **beech** jaata hai, to `n, o, t` type karne se `ton` banta hai. **Seekh: har command ke do hisse hain, list ka badlaav aur cursor ki nayi jagah; dono jaancho.**

Ek aur galat mod `B` ko Delete key samajhna hai: `cur` ki jagah `cur.next` hatana. Text ke ant par `cur.next` `TAIL` hai, to ek dhyaan se likha version kuch delete nahi karta, aur beech me galat letter delete karta hai. Pehle sample par `notx` ke baad `B` `x` ko wahin chhod dega.

Teesra galat mod crash hai. Sentinels ke bina text ki shuruaat `cur == null` hai, aur wahan `cur.prev` padhne wala `B` `NullPointerException` phenkta hai. Sentinel wala version is tarah crash nahi kar sakta: `cur` kabhi null nahi, aur check `cur == HEAD` hi poori kahani hai.

### `cur` kis taraf point kare?

Humne kaha dono choices chalti hain. Chalo ek pal ke liye "daayen" aazma kar dekhte hain ki "baayen" aasaan kyun hai. Agar `cur` cursor ke **daayen** wala node hota (jahan `TAIL` matlab "ant par"), to:

- `I c` naye node ko `cur` se **pehle** jodta, aur `cur` nahi khisakta.
- `B` `cur.prev` delete karta, agar wo `HEAD` nahi; `cur` nahi khisakta.
- `L` `cur = cur.prev` step karta agar `cur.prev` `HEAD` nahi.
- `R` `cur = cur.next` step karta agar `cur` `TAIL` nahi.

Ye bhi chalta hai, aur code utna hi hai. "Baayen" wali choice ek chhoti baat par jeetti hai: text badalne wali dono commands, `I` aur `B`, `cur` wale node par ya uske theek baad kaam karti hain, aur `cur` theek wahi node hai jo `B` delete karta hai. "Daayen" wali choice me `B` aisa node delete karta hai jo `cur` **nahi** hai, jo dimaag me rakhne ki ek aur cheez hai. Jab do designs barabar hon, wo chuno jisme pointer us node par baithe jise tum sabse zyada badalte ho.

### Singly list kyun nahi?

Singly list me sirf `next` hai. `cur` ke baad insert phir bhi O(1) hota. Par `B` ko `cur` se **pehle** wale letter ko uske baad wale letter se jodna hai, aur `L` ko `cur` se pehle wale letter par jaana hai. Singly list me "pehle wala node" dhoondhne ka matlab head se chalna hai: har command O(lambai), array wala hi jaal. Doosra arrow, `prev`, hi `B` aur `L` ko O(1) banata hai. Ye chapter ki mukhya seekh apne sabse chhote roop me hai: **agar kisi command ko baayen ka padosi chahiye, to har node ko ek baayan arrow do.**

### Array sach me kitna dheema hai?

Chalo brute force par numbers lagate hain. Maan lo typist `I` aur phir `L` dabati hai, baar baar, har ek `10^5` baar. Har letter bilkul shuruaat par jaata hai, to `i`-va insert `i - 1` letters khiskaata hai. Kul lagbhag `10^5 · 10^5 / 2 = 5 · 10^9` khiskaav hain. C++ me bhi, tez memory moves ke saath, ye kai seconds hain; Python me minutes. Linked list wahi `2 · 10^5` commands lagbhag `2 · 10^5` chhote steps me karti hai. Hamare anti tests theek yahi pattern use karte hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `cur` hamesha cursor ke **baayen** wale node par point karta hai, jahan `HEAD` matlab "shuruaat par"? Haan.
- Kya insert `cur.next` badalne se pehle `after = cur.next` padhta hai? Haan.
- Kya insert `cur = node` par khatam hota hai? Haan.
- Kya `B` `cur` delete karta hai (`cur.next` nahi) aur `cur` ko `before` par le jaata hai? Haan.
- Kya `B` aur `L` `cur != HEAD` jaanchte hain, aur `R` `cur.next != TAIL` jaanchta hai? Haan.
- Kya aakhri walk dono sentinels chhodti hai aur koi letter na ho to `EMPTY` print karti hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har insert `cur` ke theek baad ek node jodta hai, backspace ek node unlink karta hai, aur moves sirf ye badalte hain ki `cur` kis node par point karta hai.

[[visual:typist-dry-run]]

### Time complexity kya hai?

Har command constant number of link reads aur writes karti hai: O(1). Aakhri walk har bache letter par ek baar jaati hai. `n` commands ke liye Time complexity `O(n)` hai, zyada se zyada lagbhag `2 · 10^5` steps, jabki array version me lagbhag `2 · 10^10` letter moves tak.

### Space complexity kya hai?

Har `I` command ka ek node aur do sentinels: zyada se zyada `n + 2` nodes, to `O(n)`. Delete hue nodes pool me rehte hain; zyada se zyada `2 · 10^5` ke saath ye theek hai.

### Dilchasp observations

- Cursor node nahi hai; wo ek **khaali jagah** hai. Khaali jagah ke ek taraf ke node (`cur`) ko naam dena hi us jagah ko aisi cheez banata hai jise hum store kar sakein.
- Sentinels chaar special cases (shuruaat par insert, ant par insert, pehla delete, aakhri delete) ko zero bana dete hain. Bache checks cursor ke baare me hain, list ke nahi.
- Yahan undo sasta hai: insert aur uske theek baad backspace links ko bilkul pehle jaisa chhod dete hain.
- Asli editors chhote roop me text aise hi rakhte hain. Bade editors smart structures (gap buffers, ropes) use karte hain, par idea "sirf cursor ke paas wala badlo" wahi hai.

### Aam galtiyan

- Insert ke baad `cur = node` bhoolna: letters ulte aate hain.
- `B` par cursor ke daayen wala letter delete karna.
- Shuruaat par cursor ka check nahi: `B` ya `L` crash karta hai ya ek sentinel unlink karta hai.
- Insert ke dauraan `cur.next` ko bachaye bina overwrite karna: baaki text kho jaata hai.
- `EMPTY` ki jagah kuch nahi (khaali line) print karna.
- Beech me insert ke saath string ya array use karna: sahi, par lambe text ki shuruaat par typing ke liye bahut dheema.
- `I c` ko ek word ki tarah padhna: command aur letter do words hain, to letter tabhi padho jab `I` dikhe.

### Edge cases jo hamare tests jaanchte hain

Khaali text par `B`, `L` aur `R`, letters se zyada backspaces, har letter shuruaat par type hona (text ulta aata hai), baayen jaane ke baad shuruaat par backspace, pehle letter se pehle inserts, ant par bahut se `R`, dohraaye letters, aur sabse lambe output ke saath `2 · 10^5` commands.

### Interview follow-ups

- "Ek command jodo jo kisi bhi pal text print kare." List chalna O(lambai) hai. Agar aise prints aksar hon, to kam se kam lambai O(1) me jaanne ke liye letters ka ek counter rakho.
- "`D` jodo, cursor ke daayen delete." Agar `cur.next != TAIL`, to `cur.next` unlink karo; `cur` nahi khisakta.
- "Aakhri command ka undo jodo." Har command ne kya kiya uska ek stack rakho (jo node joda ya hataya, aur purana `cur`). `prev` aur `next` ki wajah se hataye node ko dobara jodna O(1) hai jab tak uske padosi nahi badle.
- "Cursor ko ek saath `k` letters khiskao, `k` `10^9` tak." List ek baar me sirf ek letter chal sakti hai; tumhe alag structure chahiye, jaise do stacks (baayan hissa aur daayan hissa) aur seema me rakhna, ya chhalaang ke liye ek balanced tree.
- "Do typists do cursors ke saath ek hi notice edit karti hain." Usi list me do pointers rakho. Ek hi khatra hai ek typist ka aisa backspace jo us node ko delete kare jis par doosri typist ka `cur` point karta hai; tab doosre cursor ko bhi `before` par jaana hoga.

**Reflection: cursor ek khaali jagah hai, aur sentinels wali doubly list tumhe us jagah ke dono taraf O(1) me edit karne deti hai; jagah ko dikhane wala node ek baar chuno, aur har command kuch link badlaav aur ek pointer move ban jaati hai.**
