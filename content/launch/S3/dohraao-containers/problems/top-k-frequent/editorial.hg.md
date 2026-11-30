## Samasya

**Tags ek ek karke aate hain, sawaalon `?` ke saath mile hue. Har `?` par ab tak sabse zyada use hue `k` tags print karo, har ek apni count ke saath; barabar counts alphabetical order me jaate hain. `k` se kam tags hon to sab print karo, aur abhi koi tag na ho to `EMPTY`.**

```
Input:
10 2
chai
vada
chai
?
poha
vada
poha
?
idli
?

Output:
chai 2 vada 1
chai 2 poha 2
chai 2 poha 2
```

1st `?` par chai ke 2 posts hain aur vada ka 1. 2nd par chai, poha aur vada sabke 2 posts hain. Tie alphabet se tootta hai, to top 2 chai aur poha hain, aur vada bahar reh jaata hai. Naye tag idli ka sirf 1 post hai, to 3rd jawab nahi badalta.

## Samasya samjho

Ye revision problem hai: statement nahi batata ki kaunsa container lena hai. Chalo ise dheere padhte hain aur theek se likhte hain ki program ko kya karna hai.

Statement ko tod kar dekho:

- **Counts ab tak ke sab kuch ke baare me hain.** `?` par hum usse pehle post hua har tag ginte hain, sirf pichhle `?` ke baad wale posts nahi.
- **Order hai "zyada posts pehle, phir alphabet".** Same count wale 2 tags dictionary ke words ki tarah lagte hain: `a` pehle `aa` se, `aa` pehle `ab` se, `ab` pehle `b` se.
- **Har line zyada se zyada `k` tags dikhaati hai**, unki counts ke saath, `tag count` pairs ki tarah, spaces ke saath.
- **`k` se kam alag tags?** Sab print karo. **Abhi koi tag nahi?** `EMPTY` print karo.
- **Posts aur sawaal mile hue hain.** Sawaalon ke beech counts badalte rehte hain, to hum ek baar gin kar end me sab jawab nahi de sakte.

Hal pata nahi, par dhaancha pata hai:

```
for each line:
    a tag -> add 1 to its count
    "?"   -> print the k best tags by (count desc, tag asc), or EMPTY
```

> **Note:** Is problem me 2 kaam hain, aur unhe alag auzaar chahiye. Kaam 1 hai ginna: "tag → kitne posts". Kaam 2 hai order: "abhi sabse achhe tags kaunse hain". Zyaadatar galtiyan dono kaam 1 container se karne ki koshish se aati hain, ya har sawaal par kaam 2 ko shuru se dobara karne se.

### Input ke sawaal

- Kitni lines? **1 se 10^5 tak.** Har ek tag hai ya `?`.
- `k` kya hai? **1 se 10 tak.** Har sawaal ke liye same.
- Tag kya hai? **1 se 8 lowercase letters.** To 10^5 tak alag tags ho sakte hain.
- Kitne sawaal? `?` lines ki ginti guna `k` zyada se zyada 5 · 10^4 hai, jo output ko chhota rakhta hai. Par `k = 1` par phir bhi 5 · 10^4 sawaal ho sakte hain.
- Count kitni badi ho sakti hai? Zyada se zyada 10^5. `int` me aaram se fit. Par Java me ye 127 se aage jaati hai, aur wo maayne rakhta hai, jaise hum dekhenge.

### Output ke sawaal

- Kitni lines? **Har `?` ki 1.**
- Line par kya hai? `k` tak pairs `tag count`, sabse achha pehle, ya shabd `EMPTY`.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se karte hain.

**Example 1:** upar wala sample → `chai 2 vada 1`, phir 2 baar `chai 2 poha 2`.

**Kyun ye example?** 2nd `?` par 3 tags 2 posts par tied hain aur sirf 2 fit hote hain. Jawab sirf alphabet par tika hai. Jo program sirf count se order kare wo 3 me se koi bhi 2 print kar sakta hai, aur jo program ties ulta padhe wo `vada 2 poha 2` print karta hai.

**Example 2:** `k = 3`, lines `?`, `zebra`, `apple`, `?` → `EMPTY`, phir `apple 1 zebra 1`.

**Kyun ye example?** 1st sawaal kisi post se pehle aata hai, to jawab `EMPTY` hai. 2nd par sirf 2 tags hain, `k = 3` se kam, to dono print hote hain, alphabetical order me kyunki wo tied hain.

**Example 3:** `k = 2`, tag `y` 128 baar post hua, phir tag `x` 128 baar, phir `?` → `x 128 y 128`.

**Kyun ye example?** Counts 128 par tie hain. Java me 2 `Integer` objects ko `==` se compare karna 127 tak chalta hai aur 128 se fail hota hai. 127 posts har ek ke saath, ek buggy Java program sahi `x 127 y 127` print karta hai. 128 har ek ke saath, wahi program `y 128 x 128` print karta hai. Chhote tests ye bug kabhi nahi dikhaate.

Hamare haathon ne kya kiya? Humne ek tally rakhi: har tag ek count ke saath, har post par 1 jodte hue. `?` par humne sabse badi counts dhoondhi, ties alphabet se todi, aur pehle `k` padh liye. Tally sirf "1 tag ke liye +1" se badalti hai. To 2 sawaalon ke beech best list thodi hi badalti hai, aur sirf abhi post hue tags ke aas paas.

Observations:

- Ginne ko chahiye "is tag ki count jaldi dhoondho", kisi bhi tag ke liye. Wo hash map hai.
- Order ko chahiye tags (count descending, tag ascending) se sorted, aur unme sirf pehle `k`, har sawaal par.
- Ek post us order me theek 1 tag ko upar le jaata hai. Aur kuch nahi hilta.

### Kaunsa auzaar aur kyun

Chalo kaam 2, yaani order, ke candidates compare karte hain. Yahan `P` posts ki ginti hai, `Q` sawaalon ki aur `D` alag tags ki.

| Tool for the order | per post | per `?` | worst case here |
|---|---|---|---|
| sort all tags at every `?` | O(1) | O(D log D) | about 5 · 10^4 sorts of 5 · 10^4 tags |
| heap of size `k` over all tags at every `?` | O(1) | O(D log k) | about 2.5 · 10^9 steps |
| ordered set of (−count, tag), updated on every post | O(log D) | O(k) | fast |
| max-heap of (count, tag) with lazy delete | O(log P) | O(k log P) amortised | fast |

- **Har sawaal par sort** pehla natural idea hai, aur sahi hai. Par anti test me 5 · 10^4 alag tags hain aur phir 5 · 10^4 sawaal. Wo 5 · 10^4 poore sorts hain. Bahut zyada dheema.
- **Size `k` ka heap** "ek fixed list ke top `k`" ka classic jawab hai: saare `D` tags par ek baar chalo aur `k` best ek chhote heap me rakho. 1 sawaal ke liye ye badhiya hai. Par ye phir bhi har sawaal par har tag dekhta hai, to isme sort wali hi dikkat hai.
- **Ordered set** pairs (−count, tag) ka, badalte hue bhi sorted rehta hai. Post tag ka purana pair hataata hai aur naya insert karta hai, O(log D) me. Sawaal pehle `k` pairs par chalta hai, O(k) me. C++ (`set<pair<int, string>>`) aur Java (`TreeSet`) me ye saaf choice hai.
- **Lazy deletion wala heap** Python aur JavaScript ki choice hai, jinme ordered set nahi. Har post par hum ek nayi entry (count, tag) push karte hain aur purani heap me hi chhod dete hain. Purani ab "stale" hai: uski count ab tag ki asli count nahi. Sawaal par hum entries pop karte hain, stale wali phenk dete hain, pehli `k` asli rakhte hain, aur unhe wapas push karte hain. Har stale entry ek hi baar phenki jaati hai, to ye bhi tez hai.

Kaam 1, yaani ginne, ke liye har jagah hash map sahi auzaar hai: C++ `unordered_map<string, int>`, Java `HashMap<String, Integer>`, Python `dict`, JavaScript `Map`.

> **Note:** "Top `k`" ka matlab hamesha "size `k` ka heap" nahi hota. Wo heap sabse achha auzaar tab hai jab list fixed ho aur tum ek baar poochho. Jab counts badalte rahein aur tum kai baar poochho, to poora order up to date rakho, ordered set ya lazy heap se, aur har sawaal sirf O(k) leta hai.

### Brute force

Pehle kuch aisa jo pakka sahi ho. Har post yaad rakho. Har `?` par saare posts shuru se gino, tags ko (count descending, tag ascending) se sort karo, aur pehle `k` print karo.

```
posts = empty list
for each line:
    a tag -> append it to posts
    "?"   -> counts = tally of posts; sort by (-count, tag); print the first k, or EMPTY
```

Ye saaf saaf sahi hai, aur hamara `brute` chhote tests isi se check karta hai. Par har sawaal 10^5 tak posts dobara ginta hai. 5 · 10^4 sawaalon ke saath ye lagbhag 5 · 10^9 steps hain.

Counts ko hash map me rakhna, aur har sawaal par sirf sort karna, dobara ginti hata deta hai. Par sort phir bhi har sawaal par O(D log D) hai. Wo hamara `wrong-sort-each` hai, aur anti test par apni limit se bahut aage chalta hai.

### Optimal

2 containers saath saath rakho: tag se count tak ek hash map `cnt`, aur pairs (−count, tag) ka ek ordered set `board`.

```
cnt = empty hash map;  board = empty ordered set of (-count, tag)
for each line:
    a tag w -> c = cnt[w]
               if c > 0: remove (-c, w) from board
               cnt[w] = c + 1;  insert (-(c + 1), w) into board
    "?"     -> print the first k pairs of board as "tag count", or EMPTY if board is empty
```

Ye sahi kyun hai? Hum har line ke baad 1 niyam sach rakhte hain: "`board` me ab tak post hue har tag ka theek 1 pair hai, aur wo pair hai (−uski count, tag)". `w` ka post sirf `w` ki count badalta hai. To wo `w` ka purana pair hataata hai, agar tha, aur naya pair insert karta hai. Baaki har pair abhi bhi sahi hai.

Niyam sach ho to socho pairs kaise compare hote hain. Pairs ka set pehle 1st hisse compare karta hai: −5 −3 se chhota hai, to count 5 count 3 se pehle aati hai. Yahi "zyada posts pehle" hai. Jab 1st hisse barabar hon, to wo tags compare karta hai, aur chhota tag pehle aata hai. Yahi "alphabet" hai. To `board` ke pehle `k` pairs theek jawab hain. Agar `board` me `k` se kam pairs hain, hum sab print karte hain.

Ek post 1 hash lookup aur 2 set operations leta hai, O(log D). Ek sawaal O(k) leta hai. Kul milakar ye O(P log D + Q · k) hai.

Ab lalchaane wala galat mod. −count likhna bhadda lagta hai, to bahut log (count, tag) store karte hain aur set ko `rbegin()` se peeche se padhte hain. Sabse badi count peeche hai, to sabse bade tags pehle aate hain. **Lekin ye galat jawab deta hai!** Example 1 ka 2nd sawaal dekho. Set me (2, chai), (2, poha) aur (2, vada) hain, isi order me. Peeche se padhne par vada milta hai, phir poha. Jawab hai chai, phir poha. Ulta padhna tie ka order bhi ulat deta hai, sirf count ka order nahi. −count store karna dono orders sahi taraf rakhta hai.

Doosra mashhoor jaal Java me hai, aur wo hamara Example 3 hai. Maan lo board entry apni count `Integer` me rakhti hai, aur comparator aise likha hai:

```java
(a, b) -> a.c == b.c ? a.w.compareTo(b.w) : (a.c > b.c ? -1 : 1)
```

2 `Integer` objects par `a.c == b.c` poochta hai "kya ye same object hain?", na ki "kya ye same number hain?". Java −128 se 127 tak har value ka 1 shared `Integer` object rakhta hai. To chhoti counts ke liye 2 barabar counts sanyog se same object hain, aur `==` true hai. 128 se har boxing ek naya object banati hai. 128 ki 2 counts tab 2 alag objects hain, `==` false hai, aur comparator barabar hone par bhi ek ko "bada" kehta hai. Tie kabhi alphabet se nahi tootta. Aur bura, `TreeSet.remove` wahi comparator use karta hai, to wo purani entry miss kar sakta hai, aur stale entries jama hoti jaati hain. `int` fields use karo, ya `a.c.equals(b.c)` ya `Integer.compare(a.c, b.c)` se compare karo.

Ab har language ko dekhte hain.

**C++.** `unordered_map<string, int> cnt` ginta hai. Yahan `cnt[w]` theek wahi hai jo hume chahiye: naye tag ke liye ye count 0 bana deta hai. Par list wala jaal yaad rakho: sirf ye *check* karne ke liye ki tag hai ya nahi, `cnt[w]` use karna use insert bhi kar deta hai, jo `size()` badalta hai aur baad ka loop galat kar sakta hai. Bina insert kiye check karne ke liye `cnt.count(w)` ya `cnt.find(w)` use karo. Board `set<pair<int, string>>` hai. `erase({-c, w})` 1 exact pair hataata hai, aur `insert` naya jodta hai. `begin()` se range walk hume chahiye wala order deta hai. Output 1 `string` me jaata hai.

**Java.** `HashMap<String, Integer> cnt` `getOrDefault(w, 0)` ke saath ginta hai. Board ek `TreeSet<Entry>` hai, jahan `Entry` me ek `int c`, ek `String w`, aur ek `compareTo` hai jo pehle `Integer.compare(o.c, c)` aur doosre `w.compareTo(o.w)` use karta hai. `TreeSet` me pehle se baithi entry ke andar count kabhi mat badlo. Set use nahi khiskaayega, aur baad ki searches use miss kar dengi. Purani entry hatao aur nayi jodo. Comparator `o.c - c` bhi yahan chal jaata, kyunki counts zyada se zyada 10^5 hain, par badi values par subtraction overflow kar sakta hai, to `Integer.compare` safe aadat hai. Input `BufferedReader` se line by line padha jaata hai, aur output ek `StringBuilder` me jaata hai.

**Python.** Ek `dict` ginta hai. Python me ordered set nahi hai, to board (−count, tag) ka `heapq` min-heap hai, lazy deletion ke saath. Sawaal par hum tab tak pop karte hain jab tak `k` asli entries na mil jaayein, jis entry ki count tag ki abhi ki count nahi use skip karte hain, aur asli wali wapas push karte hain.

**JavaScript.** Ek `Map` ginta hai, aur lazy deletion wala ek chhota haath se likha binary heap order rakhta hai. Uska "better" test hai "badi count, ya barabar count aur chhota tag". Strings `<` se alphabetical order me compare hoti hain, jo yahan chalta hai kyunki har tag lowercase hai.

**C.** Isme map ya set nahi hai. Reference pehle saari lines padhta hai, alag tags sort karta hai aur har ek ko alphabet me uska rank deta hai. Tab ek board entry 1 number me fit ho jaati hai: count · 2^17 plus ek hissa jo pehle wale tag ke liye bada hai. In numbers ka ek max-heap, lazy deletion ke saath, baaki kaam karta hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya post naya entry jodne se pehle tag ki purani entry hataata hai?
- Kya order badi counts pehle rakhta hai, aur barabar counts me chhote tags pehle?
- Kya counts numbers ki tarah compare hoti hain, kabhi `Integer` objects ki tarah `==` se nahi?
- Kya `k` se kam tags wala sawaal sab print karta hai, aur bina tags wala `EMPTY`?
- Kya ek sawaal O(k) leta hai, har tag par walk nahi?
- Kya saara output 1 buffer me jud kar ek baar print hota hai?

[[code-tabs]]

C++ aur Java code plan ko line by line follow karte hain. Post purani count dekhta hai, board se purana pair hataata hai, nayi count store karta hai, aur naya pair insert karta hai. Sawaal board ke pehle `k` pairs par chalta hai. C++ `unordered_map` aur −count ke saath `set<pair<int, string>>` use karta hai, aur 1 output `string`. Java `HashMap`, `int` count wali chhoti `Entry` class ka `TreeSet`, aur ek `StringBuilder` use karta hai. Python version `dict` me ginta hai aur (−count, tag) ka lazy heap rakhta hai.

## Jaancho aur seekho

Chalo Python code ko `k = 2` wale ek chhote input par chalaate hain: chai, dosa, chai, `?`, idli, dosa, dosa, `?`. Counts, heap aur lines dekho.

[[visual:trend-dry-run]]

3 posts chai 2 aur dosa 1 dete hain, aur har post 1 entry push karta hai. 1st `?` par heap (−2, chai) deta hai aur phir (−1, chai). Wo 2nd entry stale hai, kyunki chai ke ab 2 posts hain, to wo skip hoti hai. Phir aata hai (−1, dosa). Line `chai 2 dosa 1` hai. Phir idli ko 1 post milta hai aur dosa 3 tak pahunchta hai. 2nd `?` par heap (−3, dosa) deta hai, phir (−2, chai), aur line `dosa 3 chai 2` hai.

**Time complexity:** ordered set ke saath O(P log D + Q · k), jahan `P` posts ki ginti hai, `D` alag tags ki aur `Q` sawaalon ki. Har post 1 hash lookup aur 2 set operations hai. Har sawaal `k` pairs par chalta hai. Lazy heap ke saath ye O((P + Q · k) log P) hai: har push hui entry stale ki tarah zyada se zyada ek baar pop hoti hai, aur har sawaal `k` asli entries pop karke wapas push karta hai.

**Space complexity:** map aur set ke liye O(D) (lazy heap ke liye O(P)), plus output.

Dilchasp baatein:

- **2 kaam, 2 containers.** Hash map jawab deta hai "is tag ki count kya hai?", aur ordered set jawab deta hai "top par kaun hai?". Koi bhi dono achhe se nahi karta.
- **Count ko negate karna "descending" ko "ascending" bana deta hai**, to pairs ka default order poora kaam karta hai, ties samet.
- **`Integer ==` ek bug hai jo 128 se neeche chhupa rehta hai.** Chhoti counts wale tests pass hote hain. Sirf 128 ya zyada ki counts ise pakadti hain.
- **Order ko up to date rakhna use dobara banaane se behtar hai**, jab sawaal bahut hon.

Humne kaise test kiya:

- Brute force ne, jo har sawaal par dobara ginta aur sort karta hai, har chhota test check kiya.
- Bahut barabar counts wale tests sirf count se order aur ulta tie order pakadte hain.
- Jin tests me 2 tags 128 ya zyada par tie hote hain wo `Integer ==` comparator pakadte hain, jabki 127 par wahi tests pass hote hain.
- 5 · 10^4 alag tags aur phir 5 · 10^4 sawaalon wala test har-sawaal-par-sort wale program ko uski limit se bahut aage le jaata hai.
- Kisi post se pehle wale sawaal, aur `k` se kam tags wale sawaal, `EMPTY` aur chhoti lines check karte hain.

Aam galtiyan:

- Sirf count se order karna, to ties kisi bhi order me aate hain.
- (count, tag) ke set ko peeche se padhna, jo ties ulat deta hai.
- Java me `Integer` counts ko `==` se compare karna.
- `TreeSet` ke andar baithe object ki key badalna.
- C++ me sirf ye check karne ke liye `cnt[w]` use karna ki tag hai ya nahi.
- Har sawaal par har tag sort karna, ya heap ke saath har tag scan karna.

Is chapter ke related problems: `merged-distinct-list` (ek aur "kaunsa container?" problem, jahan values aate hue ordered set up to date rakha jaata hai) aur `plate-stack-max` (ek aur case jahan log jo pehla auzaar uthaate hain, heap, wo sabse achha nahi).

Interview follow-ups:

- **Agar sirf 1 sawaal ho, bilkul end me?** Tab hash map se gino aur size `k` ke heap se top `k` chuno (ya C++ me `partial_sort`): ek baar O(D log k).
- **Agar post delete ho sake to?** Wahi plan +1 ki jagah −1 ke saath chalta hai: purana pair hatao, naya insert karo, aur count 0 hone par tag hata do.
- **Agar `k` bada ho, jaise 10^5?** Tab har jawab waise bhi lamba hai. Ordered set phir bhi har sawaal par sirf O(k) leta hai, jo jawab ka size hai.

**Revision card:** "count se top `k`, ties alphabetical, badalti counts ke saath" ke liye 2 containers lo: tag → count ka hash map, aur (−count, tag) ka ordered set, C++ `set<pair<int, string>>` ya `Integer.compare` wala Java `TreeSet`. Post purana pair hataata hai aur naya insert karta hai, O(log D); sawaal pehle `k` par chalta hai, O(k). `Integer` ko kabhi `==` se compare mat karo, aur "descending" ke liye (count, tag) set ko kabhi ulta mat padho.

**Hash map se gino, sorted set se order karo, aur order ko dobara banaane ki jagah up to date rakho.**
