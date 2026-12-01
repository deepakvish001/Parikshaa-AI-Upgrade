## Samasya

**Ration ki line teen events leti hai: end par `join v`, aage `vip v`, aur aage se `serve`. Inhe head aur tail wali linked list par chalao, har ek O(1) me, aur print karo ki har `serve` kya deta hai aur din ke end me line kaisi hai.**

```text
Input           Output
1               7
9               101
join 101        205
vip 7           empty
join 205        4 9
serve
serve
serve
serve
join 9
vip 4
```

Line `7 101 205` banti hai, teen serve use khaali karte hain, chautha kisi ko nahi paata, aur phir `9` aur `4` nayi line shuru karte hain: `4 9`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse kaam ka sawaal hai "kya line khaali hokar phir se bhar sakti hai?" Jawab haan hai, aur is problem ke lagbhag saare bugs usi pal me rehte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Line ek **singly linked list** hai. **Head** counter wala insaan hai. **Tail** aakhri insaan hai.
- `join v` **tail ke baad** ek node jodta hai.
- `vip v` **head se pehle** ek node jodta hai.
- `serve` **head** ko hatata hai aur uska card print karta hai. Khaali line par ye **`empty`** print karta hai. Ye zaroori hai: shabd, 0 nahi, aur line jaisi thi waisi rehti hai.
- Din ke end me hum poori line print karte hain, ya **`empty`**.
- Har din **khaali** line se shuru hota hai.

To hume ek saath **dono end** tak pahunchna hai: `vip` aur `serve` ke liye aage, `join` ke liye peeche. Singly linked list aage wala end muft me deti hai. Peeche ke liye hum ek doosra pointer rakhte hain.

Koi logic likhne se pehle, chalo teeno functions ka dhaancha likh lete hain jise hum bharenge:

```cpp
void join(int& head, int& tail, int v) {
    // new node with next = null, linked after the tail
}

void vip(int& head, int& tail, int v) {
    // new node linked in front of the head
}

int serve(int& head, int& tail) {
    // empty line: return 0, the caller prints "empty"
    // otherwise: remove the head node and return its card
}
```

Har line abhi nahi pata. Par ye pata hai ki har function `head`, `tail` ya dono badal sakta hai, isliye dono reference se aate hain. Ye bhi pata hai ki 0 ka matlab "koi nahi" ho sakta hai, kyunki card numbers 1 se shuru hote hain.

### Input ke baare me sawaal

- Kya line khaali ho tab `serve` aa sakta hai? **Haan.** Ye din ka bilkul pehla event bhi ho sakta hai.
- Kya khaali line me `vip` aa sakta hai? **Haan.**
- Kya ek card number do baar aa sakta hai? **Haan.** Do log, do nodes.
- Ek din me kitne events? **5 · 10^4 tak.**
- Kya har din ki shuruaat me line khaali hai? **Haan.**

### Output ke baare me sawaal

- Ek din kitni lines print karta hai? **Har `serve` ki ek, plus aakhri line ki ek.**
- Agar end me line khaali ho to? **Shabd `empty`.**
- Kya koi jawab do tarah ka ho sakta hai? **Nahi.** Events line ko poori tarah tay karte hain.

> **Note:** Ye sawaal chhote lagte hain, par upar ka har "haan" ek test case hai. Jo program ye sochte hue likha gaya ki "VIP hamesha bhari line me aata hai", wo usi pal fail hota hai jab din ka pehla insaan VIP ho.

### Line ki teen states

Line ki shakalon ko naam dena madad karta hai, kyunki har operation har shakal par thoda alag bartaav karta hai:

```text
empty:      head = null, tail = null
one person: head = tail = [x], x.next = null
many:       head = [a] -> ... -> [z] = tail, z.next = null
```

Wo niyam jo hum **har** event ke baad sach rakhenge:

- head null hai **theek tabhi** jab tail null hai, aur
- agar wo null nahi hain, to tail aakhri node hai, jo head se `next` follow karke milta hai, aur uska `next` null hai.

Jo bhi bug hum dekhenge wo is niyam ka ek hissa todta hai.

### Kya store karein

Array pool me, aane wale har insaan ko agla khaali node number milta hai: `val[node]` card hai aur `nxt[node]` agla insaan. Node `0` null hai, isliye `head = 0` ka matlab khaali line. Serve hua node bas pool me peeche chhoot jaata hai; ab koi use point nahi karta. C++ me asli nodes ke saath tum use `serve` me `delete` karte; Java aur Python me garbage collector ye sambhal leta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
join 5, serve                         ->  5 / empty
```

**Kyun ye example?** Sabse chhota din jisme line khaali se ek insaan tak jaati hai aur wapas khaali. `serve` ko head **aur** tail dono saaf karne hain.

```text
vip 8, join 9, join 10                ->  8 9 10
```

**Kyun ye example?** VIP khaali line me aata hai. Wo VIP aakhri insaan bhi hai, isliye agla `join` VIP ke baad jaana chahiye. Agar `vip` tail bhool jaata, to `join` ko pata hi nahi hota ki end kahan hai.

```text
join 1, serve, vip 2, join 3, serve, serve   ->  1 / 2 / 3 / empty
```

**Kyun ye example?** Line khaali hokar phir bharti hai. Agar `serve` tail ko card 1 ke purane node par chhod deta, to `vip` ko ek aisa tail dikhta jo null nahi hai aur wo use rehne deta, aur `join` card 3 ko aise node ke baad jodta jo ab line me hai hi nahi. Card 3 kho jaata.

```text
serve, serve, join 3, serve           ->  empty / empty / 3 / empty
```

**Kyun ye example?** Khaali line par serve ko `empty` print karna hai aur kuch nahi badalna, na crash karna na 0 print karna.

Haath se chalane ke liye hum pehla sample lenge. Isme teeno events hain, khaali line par ek `serve` hai, aur ek line hai jo khaali hokar phir bharti hai.

Kuch observations:

- `vip` bilkul notice-board problem wala head insert hai, aur `join` bilkul registration problem wala tail append. Nayi baat ye hai ki dono ek hi list share karte hain, aur `serve` usse hatata hai.
- Har operation sirf ends ko chhoota hai. Beech me kabhi kuch nahi badalta. Isiliye har event O(1) mumkin hai.
- `serve` aur `vip` dono head par kaam karte hain, isliye aane wala VIP agla serve hone wala insaan hai. Line ek end par queue jaisi aur doosre par stack jaisi bartaav karti hai.

### Brute force

Sabse seedha idea sirf head rakhta hai. Head par `vip` aur `serve` aasan hain. `join` ke liye head se aakhri insaan tak chalo aur uske baad jodo:

```python
def join(val, nxt, head, v):
    node = new_node(v)
    if head == 0:
        return node
    last = head
    while nxt[last] != 0:
        last = nxt[last]
    nxt[last] = node
    return head
```

Ye sahi hai. Par iska kharcha kitna hai? Agar ek din me `5 · 10^4` joins hain aur koi serve nahi, to k-va join lagbhag k nodes chalta hai. Kul lagbhag

```text
1 + 2 + ... + 50000  =  50000 · 50001 / 2  ≈  1.25 · 10^9 steps
```

Ye 1 second ki limit ke liye bahut dheema hai, aur hamare tests me aisa din hai. `new` se bane asli nodes ke saath nodes memory me idhar-udhar baithe hote hain, aur har step ek cache miss hai, isliye ye aur bhi dheema hai.

Ek aur "saral" idea ek seedha array hai: `join` ke liye `append`, `vip` ke liye `insert(0, v)`, `serve` ke liye `pop(0)`. Ye bhi sahi hai, aur hamara `brute.py` checker bilkul yahi karta hai. Par `insert(0)` aur `pop(0)` har element ko ek jagah khiskate hain, isliye har ek O(length) leta hai. Bahut saare VIPs aur serves wala din phir se O(q^2) hai.

Dono dheeme ideas ka ilaaj ek hi hai: jis **har** end par tum kaam karte ho uska ek pointer rakho, taaki kisi operation ko kabhi chalna na pade.

### Optimal

Hum `head` aur `tail` rakhte hain. Chalo har operation ko boxes aur arrows se design karte hain, aur phir har ek ke liye do sawaal poochte hain: "agar line pehle khaali thi to?" aur "agar baad me khaali hai to?"

**join v.** Naya node `x` aakhri node hoga, isliye `x.next = null`.

```text
before:   head -> [7] -> [101] -> null          tail = [101]
step 1:   x = [205], x.next = null
step 2:   tail.next = x                         [7] -> [101] -> [205] -> null
step 3:   tail = x                              tail = [205]
```

Pehle khaali thi? Tab jodne ke liye koi tail nahi. `x` akela insaan hai, isliye step 2 ki jagah `head = x`. Step 3 phir bhi chalta hai: `tail = x`.

Baad me khaali? Kabhi nahi: `join` hamesha ek insaan jodta hai.

**vip v.** Naya node `x` head ke aage jaata hai.

```text
before:   head -> [101] -> null                 tail = [101]
step 1:   x = [7], x.next = head                [7] -> [101] -> null
step 2:   head = x                              head = [7]
```

Pehle khaali thi? Tab `head` null tha, isliye step 1 `x.next = null` karta hai aur step 2 `x` ko head banata hai. Par `x` **aakhri** insaan bhi hai, aur tail abhi bhi null hai. Isliye hum jodte hain: agar tail null hai, to `tail = x`. Yahi line log bhool jaate hain.

Baad me khaali? Kabhi nahi.

**serve.** Head node hatao.

```text
before:   head -> [7] -> [101] -> [205] -> null
step 1:   node = head; card = node.val          card = 7
step 2:   head = node.next                      head -> [101] -> [205] -> null
```

Pehle khaali thi? Tab serve karne ko koi nahi. "Koi nahi" lautao aur kuch mat badlo.

Baad me khaali? Ye tab hota hai jab hataya gaya node akela tha: `head` null ho gaya. Tail abhi bhi hataye gaye node ko point karta hai. Isliye hum jodte hain: agar head ab null hai, to `tail = null`. Ye doosri line hai jo log bhool jaate hain.

Ye raha poora plan array pool me, null ke liye `0`:

```python
def join(val, nxt, head, tail, v):
    node = len(val)
    val.append(v)
    nxt.append(0)
    if head == 0:
        head = node
    else:
        nxt[tail] = node
    tail = node
    return head, tail


def vip(val, nxt, head, tail, v):
    node = len(val)
    val.append(v)
    nxt.append(head)
    head = node
    if tail == 0:
        tail = node
    return head, tail


def serve(val, nxt, head, tail):
    if head == 0:
        return head, tail, 0
    node = head
    head = nxt[node]
    if head == 0:
        tail = 0
    return head, tail, val[node]
```

`serve` "koi nahi" ke liye 0 lautata hai, aur caller `empty` print karta hai. Card number kabhi 0 nahi hota, isliye 0 ko kisi asli card se galti se nahi milaya ja sakta.

Chalo pehla sample haath se chalate hain. Har naye insaan ko agla node number milta hai:

```text
event      node  head  tail  line after       printed
join 101    1     1     1    101
vip 7       2     2     1    7 101
join 205    3     2     3    7 101 205
serve       -     1     3    101 205          7
serve       -     3     3    205              101
serve       -     0     0    (empty)          205      <- tail reset
serve       -     0     0    (empty)          empty
join 9      4     4     4    9
vip 4       5     5     4    4 9
end of day                                     4 9
```

Teesra `serve` dekho. Card 205 akela insaan tha, isliye `head` 0 ho jaata hai, aur reset `tail` ko bhi 0 kar deta hai. Phir `join 9` khaali line dekhta hai aur node 4 ko head aur tail dono banata hai. Reset ke bina bhi `join 9` yahan chal jaata, kyunki wo `head` check karta hai, par khaali hone ke theek baad aaya `vip` nahi chalta.

> **Note:** "Line khaali hai" ke liye **ek** test chuno aur use har jagah sach rakho. Hum `join` aur `serve` me `head == 0` use karte hain, aur `vip` me `tail == 0`. Ye sirf isliye surakshit hai kyunki hamara niyam kehta hai ki head aur tail saath me null hote hain. Agar unme se ek purana reh sakta hai, to dono checks alag jawab dete hain, aur list toot jaati hai.

#### Niyam sach kyun rehta hai

Chalo niyam "head null hai theek tabhi jab tail null hai, aur tail aakhri node hai" ko har operation ke baad jaanchte hain, ye maan kar ki wo pehle sach tha.

- Khaali line par `join`: head aur tail dono `x` bante hain, aur `x.next` null hai. Sach.
- Bhari line par `join`: purana tail `x` se judta hai, `x.next` null hai, tail `x` par khisakta hai. `x` ab aakhri node hai. Sach.
- Khaali line par `vip`: head `x` banta hai, `x.next` null hai, aur tail `x` banta hai. Sach.
- Bhari line par `vip`: `x` aage jaata hai; aakhri node nahi badalta, aur tail bhi nahi. Sach.
- Khaali line par `serve`: kuch nahi badalta. Sach.
- Ek insaan wali line par `serve`: head null hota hai, aur reset tail ko null karta hai. Sach.
- Lambi line par `serve`: head doosre node par jaata hai; aakhri node nahi badalta. Sach.

Saat case, sab surakshit. Is tarah ki case list khud ko, aur interviewer ko, ye yakeen dilane ka sabse accha tareeka hai ki pointer program sahi hai.

### Galat mod jo dekhne chahiye

**Galat mod 1: tail reset nahi hota.** Kai programs `serve` ko do lines me likhte hain, `card = head.val; head = head.next`, aur ruk jaate hain. Teesra example is par chalao:

```text
join 1     head = tail = [1]
serve      prints 1; head = null, tail still = [1]   (stale)
vip 2      head = [2]; tail is not null, so it stays [1]
join 3     head is not null, so [1].next = [3]; tail = [3]
serve      prints 2; head = [2].next = null
serve      prints empty    -- card 3 was never in the line
```

Card 3 card 1 ke purane node ke baad juda, jahan ab koi pahunch nahi sakta. **Seekh: jo operation list ko khaali kar sakta hai use usme jaane wala har pointer saaf karna hai, sirf head nahi.**

**Galat mod 2: `vip` tail bhool jaata hai.** Agar `join` "line khaali hai" ye `tail == 0` check karke tay karta hai, to khaali line par `vip` ke baad tail 0 hai jabki head VIP hai. Agla `join` apne node ko head bana deta hai, aur VIP line se gayab ho jaata hai. Doosre sample par ye pehle serve ke liye `50` ki jagah `60` print karta hai. **Seekh: list ka pehla node dono end hai; jo use banata hai use dono set karne hain.**

**Galat mod 3: bina empty check ke `serve`.** Array pool ke saath `val[0]` 0 hai, isliye khaali line par `serve` `empty` ki jagah `0` print karta hai. Asli nodes ke saath ye aur bura hai: null pointer par `head->val` crash karta hai. **Seekh: head se padhne se pehle poochho ki head hai bhi ya nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `join` naye node ka next **null** set karta hai? Haan.
- Kya khaali line par `join` **head** set karta hai, aur kya har `join` tail khiskata hai? Haan.
- Kya khaali line par `vip` **tail** set karta hai? Haan.
- Kya `serve` **pehle** khaali line check karta hai? Haan.
- Kya line khaali hone par `serve` tail reset karta hai? Haan.
- Kya har din ki shuruaat me head aur tail reset hote hain? Haan.
- Kya head null hone par aakhri line `empty` hai? Haan.

C++, Java aur C solutions `head` aur `tail` ko wahan rakhte hain jahan har function unhe badal sake: C++ me reference se, Java me static fields ki tarah, C me pointers se. Python solution naye values lautata hai. Logic sab me ek hi hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: joins tail khiskate hain, VIP head khiskata hai, serves head ko aage chalate hain, aur aakhri serve tail reset karta hai.

[[visual:ration-lane-dry-run]]

### Time complexity kya hai?

Har event zyada se zyada do links aur do pointers badalta hai: O(1). `q` events ka din O(q) hai, aur aakhri print line par ek baar chalta hai, zyada se zyada O(q). Saare dinon par Time complexity O(5 · 10^4) hai. End tak chalne wala idea O(q^2) tha, lambe din par lagbhag `1.25 · 10^9` steps.

### Space complexity kya hai?

Har `join` ya `vip` ka ek node: O(q). Array pool me serve hua node dobara use nahi hota, jo yahan theek hai kyunki pool me din ke har event ke liye jagah hai.

### Dilchasp observations

- Hamari list ek saath **queue** (peeche se andar, aage se bahar) aur **stack** (aage se andar, aage se bahar) ki tarah use hoti hai. Jo structure dono end par jodta hai par sirf aage se hatata hai, use kabhi-kabhi output-restricted deque kehte hain.
- Hume `tail` ki zaroorat sirf `join` ki wajah se hai. Agar `join` na hota, to akela head kaafi tha. Agar "aakhri insaan chala jaata hai" bhi hota, to singly linked list kaafi nahi hoti: tail hatane ke liye usse pehle wala node chahiye, isliye hume doubly linked list chahiye hoti.
- Zyada tar code khaali line ke baare me hai. "Bahut log" wala case aasan wala hai.
- Library queues ye sab tumhare liye karti hain: C++ me `std::deque`, Java me `ArrayDeque`, Python me `collections.deque`. Ise ek baar haath se likhna dikhata hai ki wo tumhe kin cheezon se bachati hain.

### Aam galtiyan

- `serve` jo tail ko hataye gaye node par chhod deta hai.
- `vip` jo line khaali hone par tail set nahi karta.
- `serve` jo khaali line check kiye bina head padhta hai.
- `join` jo tail use karne ki jagah end tak chalta hai.
- Dinon ke beech head aur tail reset na karna.
- `empty` ki jagah `0` ya khaali line print karna.

### Hamare tests kaunse edge cases jaanchte hain

Bilkul pehla event `serve`; sirf serves; khaali line par `vip` aur uske baad joins; line ka kai baar khaali hokar phir bharna; `5 · 10^4` events ke din par sirf joins; sirf VIPs; ek hi card kai baar; aur lagataar kai chhote din.

### Interview follow-ups

- "`leave` bhi support karo, jisme line ka aakhri insaan haar maan kar ghar chala jaata hai." Singly linked list ke saath ye O(n) hai, kyunki hume tail se pehle wala node chahiye. Doubly linked list (`prev` pointers bhi) ise O(1) bana deti hai.
- "Har event ke baad line ki length print karo." Ek counter rakho: `join` aur `vip` par +1, safal `serve` par −1.
- "Fixed array use karo, pool ka badhna nahi." Front index aur size wala circular buffer bhi `join`, `vip` aur `serve` O(1) me karta hai, jab tak line buffer se lambi na ho.
- "Ek hi line se do counters serve karte hain." `serve` abhi bhi O(1) hai; sirf print hui lines ka kram badalta hai.

**Seekh: do end wali list ko do pointers chahiye, aur khaali list wo ek state hai jahan dono ko saath me badalna hai; har operation ke liye wo state jaancho aur baaki apne aap sambhal jaata hai.**
