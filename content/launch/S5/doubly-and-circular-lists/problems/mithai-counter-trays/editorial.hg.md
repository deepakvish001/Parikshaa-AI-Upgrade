## Samasya

**Ek counter `c` trays rakhta hai. `get key` tray ki value ya `-1` batata hai; `put key value cls` class `cls` ki ek tray jodta ya update karta hai. Jab nayi tray bhare counter se milti hai, to sabse pehle use hui regular tray (class 1) jaati hai, ya, agar koi nahi hai, to sabse pehle use hui festival tray (class 2). Har operation O(1) hona chahiye.**

```text
Input          Output
3 11           50
put 1 50 1     -1
put 2 80 2     65
put 3 30 1     80
get 1
put 4 60 1
put 4 65 2
put 5 90 1
get 3
get 4
put 6 20 2
get 2
```

`get 1` tray 1 ko taaza karta hai, to `put 4` purani regular tray 3 hatata hai. `put 4 65 2` tray 4 ko festival tray banata hai. `put 5` phir regular tray 1 hatata hai, aur `put 6` regular tray 5. Festival trays 2 aur 4 har eviction se bach jaati hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan jo sawaal maayne rakhte hain: "use kya ginta hai?", "update par kya hota hai?" aur "counter bhara ho to kaun si tray jaati hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Counter zyada se zyada `c` trays rakhta hai. Har tray ki ek key, ek value aur ek **class** hai.
- Jo `get` tray dhoondh leta hai aur **har** `put` us tray ka **use** ginte hain.
- Counter par pehle se maujood tray par `put` ek **update** hai: nayi value, **shayad nayi class**, aur ye kabhi kuch nahi hatata.
- **Bhare** counter par **nayi** tray ka `put` pehle ek tray hatata hai: sabse pehle use hui **regular** tray; sirf agar koi regular tray nahi hai, to sabse pehle use hui **festival** tray.
- Hum har `get` ki ek line print karte hain aur `put` ke liye kuch nahi.

Koi logic likhne se pehle, chalo un functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
int getTray(int key);                         // value, or -1
void putTray(int key, int value, int cls);    // add or update, evict if needed
```

Dono ek hi state share karte hain: counter ki trays aur wo kram jisme unka use hua.

### Input ke baare me sawaal

- Kya `c` 1 ho sakta hai? **Haan.** Tab har nayi tray akeli tray ki jagah le leti hai.
- Kya `get` aisi tray maang sakta hai jo kabhi put nahi hui? **Haan**, aur jawab `-1` hai.
- Kya hatai gayi tray wapas aa sakti hai? **Haan.** Tab wo phir se ek **nayi** tray hai.
- Kitne operations? **4 · 10^4 tak**, aur `c` utna bada ho sakta hai.

### Niyamon ke baare me sawaal

- Kya miss hone wala `get` kisi ka use ginta hai? **Nahi.**
- Kya bhare counter par update tray hatata hai? **Nahi.** Tray pehle se wahan hai.
- Agar regular tray abhi use hui aur festival tray bahut pehle, to kaun jaati hai? **Regular tray.** Pehle class, phir recency.
- Kya update class badal sakta hai? **Haan**, aur tab se tray apni nayi class ke niyam maanti hai.

### Output ke baare me sawaal

- Har `get` ki ek line? **Haan**, kram se.
- Agar koi `get` nahi? **Hum kuch print nahi karte.**

> **Note:** "**Neeche wali class ke andar** least recently used" ek do-level niyam hai. Time se lagi ek akeli list ise O(1) me nahi bata sakti: jo tray chahiye wo us list me kahin bhi ho sakti hai.

Ye dekhna bhi madad karta hai ki shop ye niyam kyun chahegi. Festival trays chhote season me bikti hain aur peeche ke kamre se dobara laana mehenga hai; regular trays hamesha stock me hain. To shop festival trays ko jitna ho sake counter par rakhti hai, aur ek hi tarah ki trays me un trays ko rakhti hai jo customers ne haal me maangi. Hamara niyam bilkul yahi hai.

Chalo kaam ko ek baar apne shabdon me kehte hain: **"ek LRU cache, par eviction pehle regular trays dekhta hai, aur festival trays par tabhi jaata hai jab counter par koi regular tray na ho."**

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har class ko ek list ki tarah likhte hain jisme sabse haal me use hui tray pehle hai.

```text
c = 2
put 2 20 2      regular: []         festival: [2]
put 1 10 1      regular: [1]        festival: [2]
put 3 30 2      full -> remove the back of regular: 1
                regular: []         festival: [3, 2]
```

**Kyun ye example?** Tray 2 tray 1 se bahut pehle use hui thi. Phir bhi tray 1 jaati hai, kyunki wo counter par akeli regular tray hai. Class recency par bhaari hai.

```text
c = 2
put 7 10 2      festival: [7]
put 8 20 2      festival: [8, 7]
get 7           festival: [7, 8]    prints 10
put 9 30 2      full, no regular tray -> remove the back of festival: 8
```

**Kyun ye example?** Koi regular tray nahi, to hum festival list par jaate hain. Aur `get` ne kram badla: uske bina tray 7 chali jaati.

```text
c = 2
put 1 10 1      regular: [1]
put 2 20 1      regular: [2, 1]
put 1 11 2      regular: [2]        festival: [1]       (update, class change)
get 2           regular: [2]        festival: [1]       prints 20
put 3 30 1      full -> remove the back of regular: 2
get 1           prints 11
```

**Kyun ye example?** Ye update wala jaal hai. Tray 1 festival list me chali gayi. Jo solution use regular list me rakhta hai wo yahan tray 1 hatata (wo sabse purani "regular" tray hoti) aur `get 1` ke liye `-1` print karta.

Haath se chalane ke liye hum pehla sample lenge: isme ek hit, ek miss, class badalne wala ek update, aur teen evictions hain.

Kuch observations:

- Ek class ke andar kram saada LRU kram hai: use tray ko aage le jaata hai, victim peeche hai.
- Do classes kabhi milti nahi: har tray ek waqt me theek ek class me hai.
- To do alag LRU lists sab bata deti hain: victim regular list ka aakhri hai agar wo khaali nahi, warna festival list ka aakhri.
- Har operation ek tray aur zyada se zyada ek victim ko chhoota hai. Aur kuch khiskaana nahi padta.

### Brute force

Sabse seedha idea key se `(value, class, last use time)` ka map aur ek ghadi jo har operation par tick karti hai:

```python
if key not in trays and len(trays) == cap:
    ones = [k for k in trays if trays[k][1] == 1]
    pool = ones if ones else list(trays)
    victim = min(pool, key=lambda k: trays[k][2])
    del trays[victim]
trays[key] = [value, cls, clock]
```

Ye sahi hai aur bharosa karne me aasaan: ye niyam ko lagbhag shabd-dar-shabd kehta hai. Par har eviction counter ki **saari** trays scan karta hai. `c = 2 · 10^4` aur nayi trays ke `2 · 10^4` puts ke saath ye Python ke `4 · 10^8` steps hain, bahut dheema. Time se lagaya heap "sabse purani dhoondho" wale hisse me madad karta, par updates aur gets times badalte hain, aur heap beech se item sasta nahi khiska sakta.

### Heap, ya sorted set ka kya?

Ek natural doosra idea `(class, last use time)` se laga priority queue hai: top sabse pehle use hui regular tray hai, ya koi regular na bachi ho to sabse pehle use hui festival tray. Pairs ka `std::set` ya `TreeSet` ye achhe se karta hai: use purana pair hatata hai aur naya daalta hai, `O(log c)`, aur victim sabse chhota pair hai, wo bhi `O(log c)`. Ye sahi aur tez solution hai, aur interview me achha pehla jawab hai.

Saada binary heap mushkil hai. Wo sabse chhota pair dhoondh sakta hai, par jab wo tray phir use ho to beech se item nahi hata sakta. Aam trick "lazy deletion" hai: har use par naya pair daalo, aur pop karte waqt wo pairs chhodo jo tray ke abhi wale time aur class se nahi milte. Ye chalta hai, par heap har operation ke saath badhta hai, aur class badalne wala update theek wahi jagah hai jahan log purana pair invalid karna bhoolte hain.

Linked-list design dono baaton par jeetta hai: har step O(1) hai, aur invalid karne ko kuch nahi. Wajah ye hai ki recency ki ek khaas shakal hai: use hamesha tray ko **sabse naya** banata hai. Hum time ke kram ke beech me kabhi nahi daalte, sirf aage. Aage aur peeche wali ek list hi us kram ko chahiye.

### Optimal

Pehle lesson ka ek-class wala LRU cache yaad karte hain: key se node ka ek **hash map** aur ek **doubly linked list** jisme sabse haal me use hua node aage hai.

- Use: node ko unlink karo (O(1), kyunki wo dono padosi jaanta hai) aur aage jodo (O(1)).
- Eviction: victim peeche wala node hai (O(1), wo `tail.prev` hai).

Ab do classes hain, aur har class ke andar niyam bilkul LRU hai. To hum **do lists** rakhte hain, har class ki ek, aur **ek map**:

- **`get key`**: node dhoondho. Agar nahi hai, to `-1` jawab do. Warna use unlink karo, **uski apni class list** ke aage jodo, aur uski value jawab do.
- **`put key value cls`**, key pehle se hai: node unlink karo, nayi value set karo, aur use **nayi** class `cls` ki list ke aage jodo. Kuch nahi hatta.
- **`put key value cls`**, nayi key: agar counter bhara hai, victim list chuno: regular list agar wo khaali nahi, warna festival list. Uska peeche wala node hatao, aur uski key map se delete karo. Phir naya node banao, use list `cls` ke aage jodo, aur map me daalo.

Har list ke do sentinels hain, ek head aur ek tail. "Kya regular list khaali hai?" bas `head1.next == tail1` hai. Victim `tail.prev` hai. Aage `head.next` hai.

> **Note:** Sentinels ke saath `unlink` aur `addFront` kabhi null pointer se nahi milte. Wahi do helpers dono lists ki seva karte hain; bas unhe milne wala head alag hai.

Ye rahe Python me do helpers, array pool ke saath (`prv[k]`, `nxt[k]` node `k` ke links hain; nodes 0 aur 1 regular list ke head aur tail hain, nodes 2 aur 3 festival list ke):

```python
def unlink(node):
    nxt[prv[node]] = nxt[node]
    prv[nxt[node]] = prv[node]

def add_front(node, cls):
    head = HEADS[cls]
    first = nxt[head]
    prv[node] = head
    nxt[node] = first
    prv[first] = node
    nxt[head] = node
    tcls[node] = cls
```

`add_front` node ki class bhi likhta hai, taaki baad ka `get` jaane ki use kis list me wapas daalna hai.

Chalo pehla sample haath se chalate hain, `c = 3` ke saath. Har list ko aage se peeche dikhate hain.

```text
op            action                                  regular     festival   print
put 1 50 1    new; 0 trays                            [1]         []
put 2 80 2    new; 1 tray                             [1]         [2]
put 3 30 1    new; 2 trays                            [3, 1]      [2]
get 1         hit; move 1 to the front                [1, 3]      [2]        50
put 4 60 1    new; full; regular back = 3, remove     [4, 1]      [2]
put 4 65 2    update; class 1 -> 2                    [1]         [4, 2]
put 5 90 1    new; full; regular back = 1, remove     [5]         [4, 2]
get 3         miss                                    [5]         [4, 2]     -1
get 4         hit; move 4 to the front                [5]         [4, 2]     65
put 6 20 2    new; full; regular back = 5, remove     []          [6, 4, 2]
get 2         hit; move 2 to the front                []          [2, 6, 4]  80
```

Print hui lines `50, -1, 65, 80` hain, expected jaisi hi. `put 6` dekho: regular list me sirf tray 5 hai, jo bas do operations pehle put hui thi. Festival tray 2 aakhri baar bilkul shuruaat me use hui thi. Phir bhi tray 5 jaati hai, kyunki class pehle aati hai.

Chalo doosra sample bhi chalate hain, `c = 2` ke saath, kyunki ye festival list par jaana use karta hai:

```text
op            action                                  regular     festival   print
put 7 10 2    new                                     []          [7]
put 8 20 2    new                                     []          [8, 7]
get 7         hit                                     []          [7, 8]     10
put 9 30 2    new; full; regular empty; remove 8      []          [9, 7]
get 8         miss                                    []          [9, 7]     -1
get 9         hit                                     []          [9, 7]     30
put 7 11 1    update; class 2 -> 1                    [7]         [9]
put 10 5 2    new; full; regular back = 7, remove     []          [10, 9]
get 7         miss                                    []          [10, 9]    -1
get 9         hit                                     []          [9, 10]    30
```

Output `10, -1, 30, -1, 30` milta hai. Tray 7 tray 9 ke baad use hui thi, phir bhi tray 7 jaati hai: wo regular tray ban gayi thi.

### Capacity 1, sabse chhota counter

Chhoti capacities me off-by-one bugs rehte hain, to chalo `c = 1` haath se chalate hain:

```text
op            action                                  regular     festival   print
put 5 7 1     new; 0 trays                            [5]         []
get 5         hit                                     [5]         []         7
put 6 3 2     new; full; regular back = 5, remove     []          [6]
put 6 4 1     update; class 2 -> 1; no eviction       [6]         []
put 9 1 2     new; full; regular back = 6, remove     []          [9]
get 6         miss                                    []          [9]        -1
```

Chauthi line zaroori hai: counter bhara hai, par tray pehle se wahan hai, to kuch nahi jaata. Agar code "kya counter bhara hai?" ko "kya key pehle se hai?" se pehle jaanchta, to wo tray 6 hata deta aur phir ek gayi hui tray ko update karne ki koshish karta. **Do checks ka kram maayne rakhta hai: pehle key dhoondho.**

### Ek map kyun kaafi hai

Har key zyada se zyada ek list me hai, to key se node ka ek map use kahin bhi dhoondh leta hai. Node khud apni class (`tcls`) yaad rakhta hai, to hume alag se "ye kis list me hai?" poochhna nahi padta. Jab tray doosri class me jaati hai, map entry nahi badalti: wahi node hai, ab doosri list me juda. Ye linked lists ki ek achhi khoobi hai: **node ko lists ke beech le jaana bas ek unlink aur ek link hai**; node, aur us par har pointer, sahi rehta hai.

### Wo niyam jo sach rehne chahiye

Do functions likhte waqt chaar baatein dimaag me rakhna, aur chhote cases par har operation ke baad jaanchna, madad karta hai:

1. Counter ki har tray do lists me se **theek ek** me hai, aur uske node ka class field `tcls` us list se milta hai.
2. Map me ek key ki entry **tabhi aur sirf tabhi** hai jab wo tray counter par ho, aur entry uske node ki taraf point karti hai.
3. `size` dono lists ke asli nodes ki kul ginti ke barabar hai, aur kabhi `c` se upar nahi jaata.
4. Har list ke andar trays aakhri use ke kram me hain, sabse nayi aage.

Har operation chaaron ko banaye rakhta hai. Hit usi list me ek node unlink karke phir jodta hai: baatein 1 se 3 nahi badaltin, aur baat 4 sach rehti hai kyunki node ab sabse naya hai. Update yahi karta hai par list badal sakta hai, aur `add_front` nayi class likhta hai, to baat 1 sach rehti hai. Eviction ek list ka peeche wala node aur uski map entry saath me hatata hai, to baatein 2 aur 3 sach rehti hain. Nayi tray ek node aur ek map entry jodti hai aur `size` badhati hai.

Agar koi bug in me se ek baat todta hai, to lakshan aksar bahut operations baad dikhta hai, ek galat `-1` ya ek tray jo rehni chahiye thi. Baaton ko seedhe jaanchna aise bugs dhoondhne ka output ghoorne se tez tareeka hai.

### Galat mod

Ek galat mod jo dekhna chahiye: "ye LRU cache hai; class bas extra data hai".

```cpp
if ((int)order.size() == cap) {
    where.erase(order.back().first);   // the oldest tray of any class
    order.pop_back();
}
```

Ye ek bilkul sahi LRU cache hai, aur niyam ka aadha hissa andekha karta hai. Pehle sample par `put 4 60 1` tray 2 hatata, kul me sabse purani tray, jo festival tray hai, aur aakhri `get 2` `-1` print karta. **Seekh: jab niyam ke do level hon ("pehle class, phir time"), to jaancho ki tumhara structure pehle level ka jawab doosre se pehle de sakta hai.**

Doosra galat mod update me hai:

```java
unlinkNode(node);
tval[node] = value;
addFront(node, listOf[node]);   // the OLD list, the new class is ignored
```

Value sahi hai, recency sahi hai, par tray galat list me baithi hai. Doosre sample par `put 7 11 1` tray 7 ko festival list me chhod deta hai; phir `put 10 5 2` ko koi regular tray nahi milti aur wo sabse purani festival tray, 9, hatata hai. Baad ki dono `get` lines galat aati hain. **Seekh: update item ka har field badal sakta hai, unhe bhi jo tay karte hain ki wo kahan rehta hai.**

Ye raha doosra galat mod doosre sample par, sahi jawab ke bagal me:

```text
op            right: regular / festival     wrong: regular / festival
put 7 11 1    [7] / [9]                     [] / [7, 9]       (7 stays festival)
put 10 5 2    remove 7 -> [] / [10, 9]      remove 9 -> [] / [10, 7]
get 7         -1                            11
get 9         30                            -1
```

Ek bhoole hue argument se do galat lines.

Teesra galat mod bhoolta hai ki `get` ek use hai:

```js
out.push(where.has(key) ? tval[where.get(key)] : -1);   // no move to the front
```

Doosre sample par `get 7` tray 7 ko taaza nahi karta, to `put 9` tray 8 ki jagah tray 7 hatata hai, aur `get 8` `-1` ki jagah `20` print karta hai.

Chautha galat mod brute force wala dheema scan hai: sahi jawab, par har eviction `O(c)`.

### Doubly list kyun, aur sentinels kyun

Victim list ke peeche hai. Use hatane ke liye uske `prev` ko tail se jodna hai. Singly list me peeche wale node ka `prev` dhoondhne ka matlab poori list chalna hai. Aur `get` ko node apni list ke **beech** se nikaalna hai; phir se iske liye node ka `prev` chahiye. `prev` arrow hi dono ko O(1) banata hai.

Sentinels special cases "list khaali hai", "node pehla hai" aur "node aakhri hai" hata dete hain. Unke bina `unlink` ko chaar branches chahiye aur `add_front` ko do, do lists me se har ek me. Har branch ek bug ki jagah hai.

### Nodes dobara use karna

Hamara pool kabhi node free nahi karta: hatai gayi tray ka node arrays me unlinked pada rehta hai. `q ≤ 4 · 10^4` ke saath ye zyada se zyada `4 · 10^4` nodes hai, jo kuch nahi. Par lambe chalne wale program me pool hamesha badhta rahega. Sudhaar simple hai: jab nayi tray eviction karaye, to **victim ka node** nayi tray ke liye **dobara use karo** (uski key, value aur class overwrite karo, aur use sahi list ke aage jodo). Tab pool me kabhi `c + 4` se zyada nodes nahi hote. C++ me asli nodes ke saath yahi idea har eviction par ek `delete` aur ek `new` bachata hai.

### Tests har galti ko kaise pakadte hain

Upar ke har galat idea ke liye tests bane hain. Anti tests `2 · 10^4` trays ka counter bharte hain aur phir baar baar nayi trays put karte hain, to har `put` evict karta hai aur scan har baar `2 · 10^4` steps leta hai. Kuch keys par bahut se updates wale tests aksar class badalte hain, jo "purani class" bug pakadta hai. Puts ke beech maangi jaane wali kuch "hot" trays wale tests chhoota hua refresh pakadte hain: un trays ko bachna chahiye. Sirf festival trays wale tests fallback jaanchte hain, aur haath se bane chhote cases capacity 1 aur bhare counter par updates jaanchte hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hit node ko **uski apni** class list ke aage le jaata hai? Haan.
- Kya update node ko unlink karke **nayi** class list ke aage jodta hai? Haan.
- Kya update **kabhi** evict nahi karta? Haan: hum eviction code se pehle return karte hain.
- Kya victim list "regular agar khaali nahi, warna festival" hai? Haan: `head1.next != tail1`.
- Kya hum victim ki key map se delete karte hain? Haan, warna baad ka `get` hatai gayi tray dhoondh lega.
- Kya hum trays sahi ginte hain (`size`), nayi tray par ek jod kar aur victim par ek ghata kar? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha. C++ aur Java versions pool ko worst case ke size wale arrays me rakhte hain, aur key se node ka map `10^5 + 1` size ka saada array hai, kyunki keys chhoti hain.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har frame ek hit, miss, update ya eviction hai, aur arrays dikhate hain ki har node kis list me hai.

[[visual:trays-dry-run]]

### Time complexity kya hai?

Har `get` ek map lookup, ek unlink aur ek add-front hai: O(1). Har `put` ek map lookup, zyada se zyada ek eviction (ek unlink aur ek map delete), aur ek add-front hai: O(1). `q` operations ke liye Time complexity `O(q)` hai, scan wale brute force ke `O(q · c)` ke muqable: `4 · 10^8` tak ki jagah lagbhag `4 · 10^4` steps.

### Space complexity kya hai?

Nayi tray ke har `put` ka ek node, aur chaar sentinels, aur counter ki har tray ki ek map entry: pool ke liye `O(q)` (hum nodes dobara use nahi karte) aur counter ki trays ke liye `O(c)`. Victim ka node nayi tray ke liye dobara use karna pool ko bhi `O(c)` bana dega.

### Dilchasp observations

- Sirf class 2 ke saath structure bilkul lesson ka LRU cache hai. Sirf class 1 ke saath bhi wahi. Do-class version do LRU caches hain jo ek capacity share karte hain.
- Niyam failta hai: `K` classes ke saath `K` lists rakho aur victim sabse neeche ki non-empty class se lo. Wo class dhoondhna O(K) hai, ya non-empty classes ke bitmask ke saath O(1).
- Tray ko classes ke beech le jaana kuch extra nahi leta: node aur uski map entry wahi rehte hain; sirf uske links badalte hain.
- Do lists ko kabhi ek doosre se compare nahi karna padta: class list tay karti hai, aur uske baad hi time node tay karta hai. Isiliye kahin timestamps store nahi hote; list me jagah **hi** time hai.
- Abhi put hui regular tray agla victim ho sakti hai. Niyamon ke hisaab se ye sahi hai, aur pehli baar trace karne par log hairaan hote hain.

### Aam galtiyan

- Class andekha karke kul me least recently used tray hatana.
- Update se class badalne ke baad tray ko purani class list me rakhna.
- `get` ko use na ginna.
- Counter bhara ho tab update par evict karna (tray pehle se hai; kuch nahi jaana chahiye).
- Victim ki key map se hatana bhoolna, to baad ka `get` hatai gayi tray lautata hai.
- Victim ke liye scan karna, ya "lazy" purani entries wala heap updates ko sahi sambhaale bina use karna.
- "Kya counter bhara hai?" ko "kya ye key pehle se hai?" se pehle jaanchna, to bhare counter par update ek tray hata deta hai.
- Har class ka alag map use karna: class badalne wali tray ko tab maps ke beech bhi le jaana padta hai, jo bhoolna aasaan hai.

### Edge cases jo hamare tests jaanchte hain

Capacity 1, khaali counter par `get`, sabse badi key aur value, bhare counter par updates, regular tray jo festival ban jaati hai (to doosri regular tray jaati hai, chahe wo baad me use hui), akeli regular tray ka festival banna (to sabse purani festival tray jaati hai), bahut baar maangi gayi trays, lagaatar hatai gayi do regular trays, aur `4 · 10^4` operations jisme har `put` evict karta hai.

### Interview follow-ups

- "Har `put` se hatai gayi tray print karo." Victim eviction ke pal pata hai; uski key wahin print karo.
- "`remove key` jodo." Node dhoondho, unlink karo, map se delete karo, size ghataao: O(1).
- "Teen classes, ya das." Har class ki ek list rakho; sabse neeche se non-empty list ke liye classes scan karo, ya ek bitmask rakho.
- "Iski jagah least **frequently** used se evict karo." Ye LFU hai. Classic O(1) design har frequency ki ek list rakhta hai aur har use par node ko agli frequency ki list me le jaata hai, yahan wala hi "bahut si lists, ek map" idea.
- "Har class ki apni capacity hai: zyada se zyada `c1` regular aur `c2` festival trays." Tab do lists do poori tarah alag LRU caches hain, har ek ka apna size aur apna victim; map phir bhi share ho sakta hai.
- "Ek saath bahut se counters ke liye ise thread-safe banao." Har operation ke around ek lock simple jawab hai; har operation chhota hai, to lock thodi der hi pakda jaata hai.
- "Ise kaise test karoge?" Scan wala brute force likho, hazaaron chhote random cases banao (capacity 1 se 4, keys 1 se 6, dono classes, bahut se updates), aur milao. Class-change bug aur no-refresh bug dono kuch darjan cases me dikh jaate hain.

**Reflection: do-level eviction niyam do saade structures hain, har level ka ek, jo ek map share karte hain; jab niyam kahe "pehle class se, phir time se", to har class ko apni time-ordered list do.**
