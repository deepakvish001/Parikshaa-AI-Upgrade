## Samasya

**Orders rakam ke saath aate hain aur unhe number 1, 2, 3, ... milte hain. Grahak number se order cancel kar sakta hai; pehle se serve ya cancel hua order cancel karna kuch nahi karta. `s` par sabse badi rakam wala active order (tie par chhota number) serve karo aur uska number print karo, ya `EMPTY`. `n` par active orders ki ginti print karo.**

```text
Input                 Output
10                    2
a 50                  3
a 80                  1
a 80                  4
c 2
n
s
c 3
s
a 70
s
```

Order 2 cancel hota hai, to do orders active hain. Pehla batch order 3 ko jaata hai, sabse bada active order. Uske baad order 3 cancel karna kuch nahi karta. Phir order 1, aur phir naya order 4, serve hote hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me jab design sawaal "mujhe best do" ko "ise naam se hatao" ke saath milaaye, to jaldi kaho ki saadha heap beech se nahi hata sakta. Phir poochho kitne hatane aur sawaal hain; jawab batata hai ki lazy deletion, balanced tree ya indexed heap me se sahi auzaar kaunsa hai.

Chalo statement ko uske **key hisson** me todte hain:

- Chaar commands: **jodo**, **number se cancel**, **sabse bada serve**, **active gino**.
- Order serve ya cancel hone tak **active** hai. Wo phir kabhi active nahi hota.
- Jo order **active nahi** uska cancel **kuch nahi** karta: na error, na ginti me badlaav.
- Serve **sabse badi rakam**, phir **chhote number** se chunta hai. Koi active order na ho to `EMPTY` print karo.
- `150000` tak commands. Rakam `10^9` tak; wo kabhi judti nahi, to overflow nahi.

Kisi bhi logic se pehle, un functions ka shape likhte hain jo hum bharenge:

```cpp
void addOrder(long long x);
void cancelOrder(int id);
int serveNext();      // the served number, or -1 for EMPTY
int activeCount();
```

Abhi tareeka nahi pata, par ye pata hai ki kya andar jaata hai aur kya bahar aata hai.

### Input ke baare me sawaal

- Kya cancel kisi pehle se serve hue order ka naam le sakta hai? **Haan.** Tab kuch nahi hota.
- Kya ek hi order do baar cancel ho sakta hai? **Haan.** Doosri baar kuch nahi hota.
- Kya cancel kisi aise order ka naam le sakta hai jo abhi juda hi nahi? **Nahi.** Number hamesha ab tak jode orders ki ginti tak hai.
- Kya rakam dohra sakti hai? **Haan.** Tab chhota number jeetta hai.

### Output ke baare me sawaal

- Kaun se commands print karte hain? **Sirf `s` aur `n`.**
- Koi active order na ho to `s` kya print karta hai? **`EMPTY`.**
- Kya `n` 0 print kar sakta hai? **Haan.**

### Speed ke baare me sawaal

- Kya har `s` par saare orders scan kar sakte hain? **Nahi.** `75000` orders aur phir `75000` serves ke saath ye lagbhag `5.6 · 10^9` checks hain.
- Kya heap beech se order `O(log n)` me hata sakta hai? **Saadha heap nahi.** Yahi hal karne wali problem hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a 50, a 80, a 80, c 2, n, s, c 3, s, a 70, s   ->  2, 3, 1, 4
```

**Kyun ye example?** Ye pehla sample hai. Sabse bada order pehle serve se pehle cancel hota hai, to us pal heap ka top "mara hua" hai. Rakam ki tie (order 2 aur 3, dono 80) number se tootti hai. Aur ek aise order ka cancel aata hai jo serve ho chuka.

```text
s, a 5, c 1, c 1, n, s   ->  EMPTY, 0, EMPTY
```

**Kyun ye example?** Ye doosra sample hai: kuch na hone par serve, do baar cancel, aur ek ginti jo 0 par rehni chahiye. Teen alag galat ideas yahan teen alag galat jawab print karte hain.

```text
a 2, c 1, a 2, n, s   ->  1, 2
```

**Kyun ye example?** Order 1 cancel hota hai, par uski entry abhi bhi heap me kahin hai. Sirf order 2 active hai. Jo program `n` ka jawab heap ke size se deta hai wo 2 print karta hai.

Kuch observations:

- Kisi bhi pal hume **sabse bada active** order chahiye. Ye max-heap ka kaam hai.
- Cancel **kisi bhi** order ko maar sakta hai, sirf top ko nahi. Heap beech ka item saste me dhoondh ya hata nahi sakta.
- Par hume cancel hua order turant heap se **nikalna** nahi chahiye. Bas wo kabhi **serve** na ho. Wo tabhi maayne rakhta hai jab top par pahunche.
- Active orders ki ginti ko heap bilkul nahi chahiye: ek counter har jod, cancel aur serve ke saath chal sakta hai.

### Brute force

Sabse seedha idea: har order uski rakam aur state ke saath rakho. Har `s` par ab tak jode saare orders me sabse badi rakam wala active scan karo.

```python
live = [i for i in range(1, len(state)) if state[i] == "active"]
if not live:
    out.append("EMPTY")
else:
    best = min(live, key=lambda i: (-amount[i], i))
    state[best] = "served"
    out.append(str(best))
```

Pehle sample par: `c 2` ke baad states active, cancelled, active hain. Pehla `s` order 1 aur 3 scan karta hai aur 3 chunta hai (80 50 ko harata hai). Doosra 1 chunta hai. `a 70` ke baad teesra 4 chunta hai. Sahi.

Par har `s` ab tak jode har order ko scan karta hai. Hamara anti test `60000` orders jodta hai aur phir `60000` baar serve karta hai: `3.6 · 10^9` checks.

### Optimal

`(amount, number)` ka **max-heap**, har number ki ek **state**, aur ek **active counter** use karo. Ye lesson ka **lazy deletion** hai.

- **Jodo**: agla number do, active mark karo, push karo, counter me 1 jodo.
- **Cancel**: agar order active hai, cancelled mark karo aur counter se 1 ghatao. Heap ko **mat** chhuo.
- **Serve**: jab tak heap ka top active nahi, use pop karke phenko. Phir, agar heap khaali hai, `EMPTY` print karo; warna top pop karo, served mark karo, 1 ghatao, uska number print karo.
- **Gino**: counter print karo.

```python
def cancel_order(oid):
    global active
    if state[oid] == ACTIVE:
        state[oid] = CANCELLED
        active -= 1


def serve_next():
    global active
    while heap and state[heap[0][1]] != ACTIVE:
        dead = heapq.heappop(heap)
    if not heap:
        return -1
    negamt, oid = heapq.heappop(heap)
    state[oid] = SERVED
    active -= 1
    return oid
```

Python me heap `(-amount, number)` rakhta hai: sabse chhote tuple ki rakam sabse badi hai, aur tie par number chhota.

Mare hue entries heap me chhodna surakshit kyun hai? Mari hui entry sirf tab dikkat kar sakti hai jab wo top par ho, kyunki top hi wo cheez hai jo hum kabhi padhte hain. Aur har baar top padhne se pehle hum mari entries tab tak phenkte hain jab tak zinda (ya kuch nahi) na bache. To koi mara order kabhi serve nahi hota.

Ye tez kyun hai? Har entry **ek baar** push hoti hai, jab uska order judta hai, aur **zyada se zyada ek baar** pop, ya to serve hone par ya mari hui phenke jaane par. To saare commands par kul kaam `O(q log q)` hai, chahe ek `s` ek saath bahut si mari entries phenk de.

Chalo pehle sample par haath se chalate hain, commands ke index 0 se:

```text
cmd     heap after (amount, number)     state of 1 2 3 4     active   prints
a 50    (50,1)                          A                    1
a 80    (80,2) (50,1)                   A A                  2
a 80    (80,2) (80,3) (50,1)            A A A                3
c 2     (80,2) (80,3) (50,1)            A C A                2
n       (80,2) (80,3) (50,1)            A C A                2        2
s       pop (80,2): dead; pop (80,3)    A C S                1        3
c 3     (50,1)                          A C S                1
s       pop (50,1)                      S C S                0        1
a 70    (70,4)                          S C S A              1
s       pop (70,4)                      S C S S              0        4
```

`A` active hai, `C` cancelled aur `S` served. Row `c 2` dekho: heap nahi badalta, sirf state. Pehle `s` par `(80,2)` top par hai kyunki wo number par `(80,3)` ko harata hai, par wo mara hua hai, to phenka jaata hai, aur `(80,3)` serve hota hai. Row `c 3` kuch nahi badalti: order 3 pehle hi serve ho chuka, to na state hilti na counter.

Ab doosra sample. Khaali heap ke saath `s`: `EMPTY`. `a 5` order 1 push karta hai, active 1. `c 1` use cancel karta hai, active 0. Doosra `c 1` use cancelled paata hai aur kuch nahi karta. `n` 0 print karta hai. Aakhri `s` `(5,1)` ko mara hua pop karta hai, heap khaali, `EMPTY`.

> **Note:** Lazy deletion "abhi hatao" ko "jab maayne rakhe tab hatao" se badalta hai. Ye tab chalta hai jab tum sirf top dekhte ho, aur har item ko `O(1)` me zinda ya mara jaanch sakte ho, yahan `state` array se.

### Kaun mara hai, kaise yaad rakhein

Hume har order ke baare me ek baat jaldi chahiye: kya wo abhi active hai? Ise rakhne ke do aam tareeke hain.

- Order number se indexed ek **state array**. Numbers 1, 2, 3, ... diye jaate hain, to wo chhote aur ghane hain, aur `q + 1` bytes ka array kaafi hai. Ek look-up ek memory read hai.
- **Mare numbers ka set** (hash set). Ye tab bhi chalta hai jab ids bade ya bikhre hon, jaise phone numbers. Har look-up ab bhi average `O(1)` hai, par asal me dheema.

Yahan array natural chunaav hai. Ye doosra sawaal bhi bata deta hai jo hume chahiye, "kya ye order pehle se serve ya cancel ho chuka?", jo cancelled numbers ka saadha set nahi batata, jab tak hum served orders bhi usme na daalein. Teen values wali ek state dono sawaal ek jagah rakhti hai, aur yahi cancel niyam ("sirf active order cancel ho sakta hai") ko ek `if` banata hai.

### Heap me order dhoondh kyun na lein?

Heap array me rakha jaata hai, to us array me cancel hua order dhoondhna, aakhri item se swap karna, aur sift karna lalchaata hai. Ye chal sakta hai, par order dhoondhna hi samasya hai: heap sirf parent se child tak ordered hai, to order kahin bhi ho sakta hai, aur search `O(n)` hai. `50000` orders ke heap par `50000` cancels ke saath ye phir arabon steps hain. Kuch libraries ka hal ek **indexed heap** hai jo yaad rakhta hai har item kahan baitha hai, aur har swap par wo jagah update karta hai. Ye tez hai, par bahut zyada code, aur galti karna aasan. Lazy deletion yahan teen extra lines me wahi speed deta hai.

### Galat raaste

Pehla galat raasta `n` ka jawab heap ke size se dena hai. Ye natural lagta hai, "heap me orders hain", par lazy deletion ke saath heap me wo mari entries bhi hain jo top tak nahi pahunchin. `a 2, c 1, a 2, n` par ye 1 ki jagah 2 print karta hai. **Seekh: lazy deletion ke saath heap ka size zinda items ki ginti nahi. Alag counter rakho.**

Doosra galat raasta cancel hue orders mark karna par `s` me skip loop bhoolna hai. Tab heap ka top cancel hua order ho sakta hai, aur wo serve ho jaata hai. Pehle sample par pehla batch cancel hue order 2 ko jaata hai. **Seekh: mark bekaar hai jab tak har padhne wala use jaanche nahi.**

Teesra galat raasta **har** cancel par counter se 1 ghatana hai. Pehle se serve ya cancel hue order ka cancel kuch nahi badalna chahiye. Doosre sample par do baar cancel ginti ko `-1` le jaata hai. **Seekh: counter badalne se pehle jaancho ki event sach me gini ja rahi cheez badalta hai.**

Chautha galat raasta scan hai, sabse bure case me `O(q²)`.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya heap rakam (badi pehle), phir number (chhota pehle) se ordered hai? Haan.
- Kya cancel sirf state aur counter chhoota hai, aur sirf tab jab order active ho? Haan.
- Kya `s` khaali jaanchne se **pehle** mari entries skip karta hai? Haan, to sirf mari entries bachne par `EMPTY` print hota hai.
- Kya counter cancel ke saath serve par bhi ghatta hai? Haan.
- Kya `n` ka jawab counter se aata hai, heap se kabhi nahi? Haan.

Languages par kuch notes:

- **C++**: `(amount, -number)` ke saath `priority_queue<pair<long long, int>>`. Default max-heap badi rakam pehle rakhta hai aur, tie par, bada `-number`, jo chhota number hai.
- **Java**: order numbers ka `PriorityQueue<Integer>`, ek comparator ke saath jo `amount[]` padhta hai: `Long.compare(amount[y], amount[x])`, phir `Integer.compare(x, y)`. Order judne ke baad rakam kabhi nahi badalti, to comparator me unhe padhna surakshit hai.
- **Python**: `heapq` me tuples `(-amount, number)`, aur states ke liye ek list.
- **C**: numbers ka array heap ek `first(x, y)` function ke saath, states ke liye `char` array.
- **JavaScript**: wahi array heap; states ke liye `Uint8Array` chhota aur tez hai.

[[code-tabs]]

Paanchon versions wahi chaar chhote functions share karte hain; sirf `serve` ka skip loop saadha heap code nahi hai.

## Jaancho aur seekho

Chalo code ko pehle sample par step by step dekhte hain: orders heap me judte hain, cancel sirf mark karta hai, aur serve serve karne se pehle mara top phenkta hai.

[[visual:order-board-dry-run]]

### Time complexity kya hai?

Har jod ek baar push karta hai, `O(log q)`. Har cancel `O(1)` hai. Har ginti `O(1)` hai. Serve kuch mari entries aur phir ek zinda entry pop karta hai; par poore run me har entry zyada se zyada ek baar pop hoti hai, to saare pops milkar `O(q log q)` ke hain. To Time complexity **O(q log q)** hai.

| method | per serve | anti test: `60000` adds, then `60000` serves |
|---|---|---|
| scan all orders | `O(orders added)` | `3.6 · 10^9` checks: TLE |
| heap with lazy deletion | `O(log q)` amortized | about `120000 · 17 = 2 · 10^6` steps |

### Space complexity kya hai?

Heap har order ki zyada se zyada ek entry rakhta hai, aur state array har order ka ek byte: **O(q)**.

### Skip loop sasta kyun hai

Ek `s` kai mari entries pop kar sakta hai. Hamare "dead" anti test me ek tihaai commands orders jodte hain, agli tihaai unme se kai cancel karti hai, aur aakhri tihaai serve karti hai. Pehla `s` ek saath hazaaron mari entries phenk sakta hai. Ye dheema lagta hai, par wo entries hamesha ke liye gayi: koi baad ka `s` unhe phir nahi dekhega. Saare commands par failaane par har entry ek push aur zyada se zyada ek pop ki padti hai. Ye monotonic stack wala hi "amortized" tark hai: kaam har item ki poori zindagi par gino, har command par nahi.

### Lazy deletion kya nahi kar sakta

Lazy deletion sirf tab chalta hai jab hum **top** padhte hain. Agar problem ye bhi poochhti "doosra sabse bada active order kya hai?" ya "saare active orders kram me print karo", to heap me gehri chhupi mari entries raaste me aatin. Unke liye balanced search tree (C++ `set`, Java `TreeSet`) jo sach me item `O(log n)` me hataata hai behtar auzaar hai. C++ me cancel par `erase` ke saath `set<pair<long long, int>>` bhi ye problem lagbhag usi speed se hal karta hai. Dono jaanna, aur kab kaunsa fit hota hai, yahi interviewer sunna chahta hai.

### Ek lamba haath ka run

Chalo `a 1, a 2, a 3, c 3, c 2, s, n, s` try karte hain. Order 1, 2 aur 3 1, 2 aur 3 rupaye ke hain. Order 3 aur 2 cancel hote hain, to sirf order 1 active hai. Pehle `s` par top `(3,3)` hai: mara, phenka. Phir `(2,2)`: mara, phenka. Phir `(1,1)`: zinda, serve, 1 print. `n` 0 print karta hai. Aakhri `s` khaali heap paata hai: `EMPTY`. Ek serve ne do mari entries phenki, aur doosre serve ne bilkul skip nahi kiya, kyunki mari entries pehle hi ja chuki thin.

### Ek trace jahan skip bahut baad me aata hai

Mari entries heap me lambe samay reh sakti hain. `a 5, a 9, c 1, s, a 7, s, s` lo. Order 1 (5 rupaye) turant cancel hota hai, par uski entry top par nahi: order 2 (9) hai. Pehla `s` bina skip ke order 2 serve karta hai. Order 3 (7) judta hai. Doosra `s` top par `(7,3)` dekhta hai aur use serve karta hai, ab bhi bina skip; mara `(5,1)` ab bhi neeche hai. Sirf teesra `s` `(5,1)` ko top par paata hai, use phenkta hai, heap khaali paata hai, aur `EMPTY` print karta hai. To cancel hui entry kisi ke dekhne se pehle do serves tak zinda rahi. Lazy deletion ka yahi matlab hai: jab tak maayne nahi rakha, kisi ne uske liye kuch nahi chukaaya.

### "Dead" test par kaam gino

Hamare "dead" anti test me `100000` commands me se lagbhag ek tihaai orders jodte hain, lagbhag ek tihaai orders cancel karte hain, aur baaki serve ya ginti karte hain. Kai cancels unhi orders ko dobara ya pehle se gaye orders ko maarte hain, aur har ek `O(1)` ka hai. Jab serves shuru hote hain, pehle kuch ek jhatke me hazaaron mari entries phenk sakte hain. Par poore test me kul pops zyada se zyada jodon ki ginti hain, lagbhag `33000`, har ek `O(log q)`. To poora test ek million heap steps se kaafi kam leta hai, aur kisi ek serve ka kharch maayne nahi rakhta.

### Code ko ek baar aur padho

Chaar functions ko chaar vaakyon me padho. "Naya order dher par jaata hai, aur ginti badhti hai." "Cancel sirf order ke card par 'cancelled' likhta hai, agar wo abhi active tha, aur ginti ghatti hai." "Serve karne ke liye upar se wo cards phenko jin par 'cancelled' ya 'served' likha hai, phir upar ka card serve karo." "Ginti ginti hai." Akela chaalaak hissa doosra vaakya hai: hum dher me card dhoondhte hi nahi.

### Asli duniya me ye kahan dikhta hai

Food delivery apps orders ki priority wali qatar rakhte hain, aur grahak hamesha cancel karte hain. Ride app sabse paas ke intezaar karte rider ko milata hai, aur riders requests cancel karte hain. Stock exchange sabse acchi kharid offer top par rakhta hai, aur traders apne offers waapas lete hain. Har case me system ko "abhi best kaun?" ka jawab bahut jaldi dena hai, jabki cancellations kahin bhi lagti hain. Cancel hue items mark karna aur unhe top par skip karna ise karne ka seedha, tez aur aam tareeka hai.

### Dilchasp observations

- Heap active orders ki ginti se bahut bada ho sakta hai, par kabhi bhi jode gaye orders ki ginti se bada nahi.
- Jo cancel hua order kabhi top par nahi aata wo kabhi pop hi nahi hota. Ye theek hai: wo sirf apni memory ka kharch hai.
- Kise serve karna hai ye chunna kabhi counter nahi padhta, aur ginna kabhi heap nahi padhta: dono hisse alag hain.
- `EMPTY` jawabon ki ginti rakam par bilkul nirbhar nahi, sirf commands ke kram par.
- Ties number se tootti hain, to output wahi rehta hai chahe heap andar barabar rakam kaise bhi rakhe.
- Har order ki state sirf aage chalti hai: active se served, ya active se cancelled. Yahi ek-tarfa niyam lazy check ko sahi banata hai.

### Apna code kaise jaancho

Submit karne se pehle ye chhote cases haath se try karo:

- Pehla sample: `2 3 1 4` print hona chahiye, har line par ek.
- Doosra sample: `EMPTY 0 EMPTY` print hona chahiye. Heap-size ginti 1 print karti hai; har cancel par ghatne wali ginti `-1`.
- `a 2, c 1, a 2, n, s`: `1` aur `2` print hona chahiye.
- `a 9, a 9, a 9, s, s`: `1` aur `2` print hona chahiye.
- `a 4, a 6, c 1, n, c 1, n, s`: `1`, `1` aur `2` print hona chahiye.

Phir 30 commands tak aur 1 se 5 tak ki rakam wale kuch sau random tests par brute force se milao. Chhoti rakam ties ko aam banati hai, aur kai cancels wale chhote tests mare orders ke har niyam ko chhoote hain.

### Hamare anti tests kaise bane hain

Ek anti test `60000` orders jodta hai aur phir `60000` baar serve karta hai: scan hal ko `3.6 · 10^9` checks chahiye. Doosra orders jodta hai, unme se zyadatar cancel karta hai, aur phir serve aur ginti karta hai: heap ka top mari entries se bhara hai, to bina skip loop ka serve cancel hue orders serve karta hai, aur heap ke size se ginti bahut badi hai. Teesra `150000` commands par 1 se 5 tak ki rakam leta hai, to ties har jagah hain.

### Aam galtiyaan

Ye sab is baat ko bhoolne se aati hain ki heap ab sach nahi. Lazy deletion ke saath sach state array aur counter hain; heap sirf ek candidate jaldi dhoondhne ka tareeka hai.

- `n` ka jawab heap ke size se dena.
- Skip loop bhoolna, ya skip karne se pehle khaali heap jaanchna.
- Jo order active nahi uske cancel par ginti ghatana.
- Serve par ginti ghatana bhoolna.
- Ties ko bade number se todna.
- Java me `int` me cast kiya `amount[y] - amount[x]` comparator: `10^9` ke paas ki do rakam `10^9` tak alag hoti hain, jo fit hota hai, par ye aadat doosri problems todti hai; `Long.compare` lo.
- Cancel hua order heap me dhoondh kar hataane ki koshish, jo har cancel par `O(n)` hai.
- Kuch active na hone par shabd `EMPTY` ki jagah `-1` print karna.

### Hamare tests kaun se edge cases jaanchte hain

Bina orders ke ginti aur serve; ek order serve; sabse badi aur sabse chhoti rakam; teen barabar rakam; serve hua order cancel karna; sabse bada order cancel; ek hi order do baar cancel; heap me ab bhi baithi cancel hui entry; top par do mari entries; jodon aur phir serves ki lambi qatar; aur pehle se gaye orders ke kai cancels.

### Interview follow-ups

- "Order `id` ki rakam badalna bhi support karo." Purani entry ko version number se mara mark karo, aur nayi rakam ke saath nayi entry push karo. Top par entry tabhi zinda hai jab uska version order ke abhi ke version se mile.
- "Serve kiye bina top 3 active orders print karo." Yahan lazy deletion bhaari padta hai; balanced tree lo, ya zinda entries ek temporary list me pop karke wapas push karo.
- "Cancel hue orders wapas aa sakte hain." Tab state ek-tarfa nahi, aur purani heap entry phir zinda dikh sakti hai. Har activation ko naya version do, aur states ki jagah versions jaancho.
- "Board ko maangne par **sabse chhota** order bhi serve karna hai." Do heaps rakho, ek max aur ek min, ek hi state array share karte hue; har ek mari entries lazily skip karta hai.
- "Memory tight hai aur serves se bahut zyada cancels hain." Jab mari entries aadhe heap se zyada ho jaayen to heap zinda orders se dobara banao; isse size zinda ginti ke do guna ke andar rehta hai.

**Seekh: jab tum heap ka sirf top padhte ho, to beech se hatane ki zaroorat nahi. Item mark karo, sachchi ginti kahin aur rakho, aur marked items top par pahunchne par phenko. Har item ek baar push aur zyada se zyada ek baar pop hota hai.**
