## Samasya

**Scores board par likhe jaate hain (`1 x`) aur phir mitaaye jaate hain (`2 x`, `x` ki ek copy, hamesha maujood). Har sawaal `3` par board ke `k` sabse bade scores ka sum print karo, ya `k` se kam hon to sabka. `8 · 10^4` commands tak, scores `10^6` tak.**

```text
Input      Output
9 2        16
1 5        12
1 9        14
1 7
3
2 9
3
1 7
2 5
3
```

`k = 2` ke saath: `5`, `9`, `7` ke baad do sabse achhe `9 + 7 = 16` hain. `9` mitaya jaata hai, to `5` best do me aa jaata hai: `7 + 5 = 12`. Doosra `7` aata hai aur `5` ko bahar dhakelta hai: `7 + 7 = 14`. `5` mitane se kuch nahi badalta, kyunki wo best do me nahi tha: ab bhi `14`.

## Samasya samjho

Seedhe code par mat koodo. Ye ladder problem hai, to pehla kaam pata lagana hai ki ye kis tarah ki problem hai. Board hamesha badalta rehta hai: scores aate **aur jaate** hain. Har badlaav ke baad hume board ke **upar ke hisse** ka ek summary chahiye. Top `k` ka aisa summary jo insertions aur deletions dono jhel le, **do heaps** ka classic kaam hai: ek upar ke hisse ke liye, ek baaki ke liye, aur dono ke beech ek border.

> **Note:** Interview me har "items aate-jaate rahein aur best `k` rakhne hain" wale sawaal par pehle poochho: "removals value batate hain ya position?", "kya values repeat ho sakti hain?" aur "agar `k` se kam items hon to?". Yahan: value, haan, aur tab sab gina jaata hai. Har jawab code badalta hai.

Statement ko uske **key parts** me todte hain:

- Board ek **multiset** hai: barabar scores alag entries hain.
- `1 x` ek entry `x` **jodta** hai.
- `2 x` `x` ke barabar ek entry **hatata** hai. Wo hamesha hoti hai, to gayab score kabhi sambhalna nahi padta.
- `3` **`k` sabse badi entries ka sum** maangta hai, ya `k` se kam hon to saari entries ka sum.
- `k` poore input ke liye fixed hai.
- Sum `8 · 10^4 · 10^6 = 8 · 10^10` tak ja sakta hai: **64 bits**.

Koi bhi logic se pehle, us class ka shape likhte hain jise hum bharenge:

```python
class TopBoard:
    def __init__(self, k):
        ...

    def add(self, x):
        # one more entry x on the board
        ...

    def remove(self, x):
        # one entry equal to x leaves the board (it is always there)
        ...

    def best_sum(self):
        # sum of the k largest entries (all of them if fewer than k)
        ...
```

Andar kya jaayega, abhi nahi pata. Par operations, output aur size pata hain.

### Input ke baare me sawaal

- Kitne commands? **1 se `8 · 10^4`.**
- `k` kitna bada? **1 se `q`.** Ye 1 ho sakta hai, ya board jitna kabhi bade usse bhi bada.
- Score kitna bada? **1 se `10^6`.**
- Kya scores repeat ho sakte hain? **Haan.** Do `7` do entries hain.
- Kya hataya gaya score hamesha board par hota hai? **Haan.**

### Method ke baare me sawaal

- Kya har sawaal par board sort kar sakte hain? **Sahi hai, par slow.** Board par `4 · 10^4` scores aur `4 · 10^4` sawaalon ke saath ye lagbhag `4 · 10^4 · 4 · 10^4 · 16` steps hain.
- Kya ek max-heap "top `k` ka sum" de sakta hai? **Nahi.** Heap akeli sabse badi entry sasti deta hai, `k` sabse badi ka sum nahi. Har sawaal par `k` entries pop karni padengi.
- Agar entries aate-jaate waqt **top `k` ka sum update** rakhein to? Tab sawaal ki keemat zero hai. Hume bas har badlaav par jaanna hai ki kaunsi entry "top `k`" aur "baaki" ke beech border paar karti hai. Top ki sabse chhoti aur baaki ki sabse badi theek wahi hain jo do heaps dete hain.

### Output ke baare me sawaal

- Print kab karte hain? **Sirf `3` par.**
- Board khaali ho to? **`0`.**
- Kitna bada? Lagbhag `8 · 10^10` tak. **64 bits.**

### Kaunsa tool aur kyun

Clue tha "items aate-jaate hain, aur har badlaav ke baad best `k` ka sum chahiye". Board ko do groups me baanto: **`top`**, `k` sabse badi entries, aur **`rest`**, baaki sab. `top` ko **min-heap** rakho, kyunki `top` se jo entry nikalti hai wo uski sabse chhoti hai; `rest` ko **max-heap** rakho, kyunki `top` me jo entry judti hai wo `rest` ki sabse badi hai. Ek running `top_sum` rakho. Removals value se hote hain aur heap ke andar gehri entry ko lag sakte hain, jise heap seedha nahi hata sakta; isliye hum **lazy deletion** use karte hain: hum sirf likhte hain "ek `x` chala gaya" aur entry ko baad me phenkte hain, jab wo apne heap ke top par pahunche. Tool hai **lazy deletion ke saath do heaps**.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek kisi galat idea ko todne ke liye chuna gaya hai.

```text
k = 2: add 5, 9, 7; remove 9; ask      ->  12
```

**Kyun ye example?** `9` hatane se top group se ek entry nikalti hai. Top group me ab sirf ek entry, `7`, hai, par board par abhi `5` hai. Best do ka sum `7 + 5 = 12` hai. Jo solution `9` hatata hai aur **baaki me se best ko upar laana** bhool jaata hai, wo `7` print karta hai.

```text
k = 2: add 5, 9, 7, 7; remove 5; ask   ->  16
```

**Kyun ye example?** `5` top group me nahi hai (top do `9` aur ek `7` hain). Use hatane se sum **nahi** badalna chahiye. Jo solution hamesha hataya gaya score `top_sum` se ghatata hai, wo `11` print karta hai.

```text
k = 3: ask; add 4, 4; ask; remove 4; ask   ->  0 8 4
```

**Kyun ye example?** Ye doosra sample hai. Board kabhi `k` entries tak nahi pahunchta, to har sawaal sabka sum print karta hai, aur khaali board `0` print karta hai. Do `4` do entries hain: sum `8` hai, `4` nahi. Ek `4` hatane se sirf ek copy hatti hai.

```text
k = 3000: 40000 scores near 10^6; ask   ->  about 3 · 10^9
```

**Kyun ye example?** Sum `2^31 − 1` se aage hai. `int` sum ghoom kar negative number ban jaata hai.

Jo dikha wo likh lete hain:

- Agar dono groups sahi rakhein, to answer hamesha `top_sum` hai, `top` group ka sum.
- Groups sahi hain jab: `top` me `min(k, board size)` entries hon, aur **`top` ki har entry `rest` ki har entry se `≥` ho**.
- To har badlaav ke baad do cheezein theek karni hain: `top` ka **size**, aur **border** (`min(top) ≥ max(rest)`).
- Har badlaav me sirf ek entry ko border paar karni padti hai. Isi liye har badlaav `O(log n)` ka hai.

### Brute force

Pehla sahi idea statement ko follow karta hai: board ko list me rakho, aur har sawaal par use sort karo.

```python
def best_sum(self):
    return sum(sorted(self.board, reverse=True)[:self.k])
```

Ye saaf taur par sahi hai. Par har sawaal par `O(n log n)` lagta hai. Aadhe commands board bharein aur aadhe poochhein, to ye `4 · 10^4` entries ke `4 · 10^4` sorts hain, lagbhag `6 · 10^9` steps. Ye hamara **wrong turn** hai: sawaalon ke beech board **ek** entry se badalta hai, par brute force har baar poora order dobara banata hai. Seekh: jab summary har update ke baad thoda sa badle, to summary update karo, poora data nahi.

### Doosra wrong turn: ek heap, `k` baar pop

Ek aam beech ka kadam hai poore board ka ek max-heap. Sawaal par `k` sabse badi entries pop karo, jodo, aur wapas push karo. Ye `O(n log n)` ki jagah har sawaal par `O(k log n)` hai, jo tarakki jaisa lagta hai. Par `k` board jitna bada ho sakta hai: `k = 4 · 10^4` ke saath ye sort jitna hi slow hai. Isse removal bhi mushkil hota hai, kyunki hatayi gayi value heap me kahin bhi ho sakti hai. Seekh: akela heap sirf apna top jaanta hai, aur hume poora **top group** jaanna hai. Do heaps aur running sum ye muft me dete hain.

### Teesra wrong turn: beech me insert wali sorted list

Ek aur idea hai board ko sorted array me rakhna aur har naye score ko binary search se uski jagah insert karna. Jagah dhoondhna `O(log n)` hai, par jagah banane ke liye array shift karna `O(n)` hai. `8 · 10^4` commands aur `4 · 10^4` ke board ke saath ye `3 · 10^9` element moves tak hai. C++ me moves fast `memmove` calls hain aur tez machine par shayad paas ho jaaye, par Java, Python aur JavaScript me ye bahut slow hai. Seekh: binary search jagah jaldi dhoondhta hai, par array jaldi gap nahi khol sakta.

### Optimal

Rakho:

- `top`: top group ki entries ka min-heap;
- `rest`: baaki entries ka max-heap (Python me, negate ki gayi values ka min-heap);
- `top_n`, `rest_n`: har group me kitni **zinda** entries hain;
- `top_sum`: `top` ki zinda entries ka sum;
- `gone_top[x]`, `gone_rest[x]`: har heap me `x` ki kitni copies hat chuki hain par ab bhi andar padi hain.

Ek helper `clean()` har heap ke top se mari hui entries pop karta hai, taaki jab hum dekhein to `top[0]` aur `rest[0]` hamesha zinda hon.

```text
add(x):
    clean()
    if top_n < k:            push x into top; top_n += 1; top_sum += x
    elif x > min(top):       low = pop min(top); push low into rest; rest_n += 1
                             push x into top; top_sum += x - low
    else:                    push x into rest; rest_n += 1

remove(x):
    clean()
    if top_n > 0 and x >= min(top):            # x is in the top group
        gone_top[x] += 1; top_n -= 1; top_sum -= x
        clean()
        if rest_n > 0:                         # refill the top group
            up = pop max(rest); rest_n -= 1
            push up into top; top_n += 1; top_sum += up
    else:                                      # x is in the rest
        gone_rest[x] += 1; rest_n -= 1

best_sum(): return top_sum
```

`remove` ko kaise pata ki `x` kis group me hai? Border ki wajah se: `top` ki har entry `rest` ki har entry se `≥` hai. Agar `x > min(top)`, to `x` `rest` me nahi ho sakta. Agar `x < min(top)`, to `top` me nahi ho sakta. Agar `x == min(top)`, to `x` pakka `top` me hai (minimum khud `x` ki ek copy hai); `rest` me bhi copies ho sakti hain, par wo barabar hain, to kaunsi copy hataayein isse koi sum nahi badalta.

"`rest` khaali nahi hai" ki jagah `rest_n > 0` kyun chahiye? Kyunki `rest` me ab bhi mari hui entries ho sakti hain. Counters `top_n` aur `rest_n` sirf zinda entries ginte hain, jabki heaps physically bade ho sakte hain. Heap ka top padhne se pehle `clean()` pakka karta hai ki hum kabhi mari hui entry use na karein.

Pehla sample haath se chalaate hain, index 0 se. `k = 2`. Mari hui entry star ke saath dikhayi gayi hai.

| command | top (min-heap) | rest (max-heap) | top_sum | printed |
|---|---|---|---|---|
| `1 5` | 5 | | 5 | |
| `1 9` | 5 9 | | 14 | |
| `1 7` | 7 9 | 5 | 16 | |
| `3` | 7 9 | 5 | 16 | 16 |
| `2 9` | 5 7 9* | | 12 | |
| `3` | 5 7 9* | | 12 | 12 |
| `1 7` | 7 7 9* | 5 | 14 | |
| `2 5` | 7 7 9* | 5* | 14 | |
| `3` | 7 7 9* | 5* | 14 | 14 |

`2 9` dekho: `9 ≥ min(top) = 7`, to `9` top group me hai. Use mara hua mark kiya jaata hai, `top_sum` `7` par girta hai, aur `rest` ka best, `5`, upar aata hai: `12`. Mara hua `9` heap ke andar rehta hai; wo min-heap ki sabse badi entry hai, to top par tabhi pahunchega jab baaki sab chala jaaye, aur tab `clean()` use phenk dega. `2 5` dekho: `5 < min(top) = 7`, to wo `rest` me hai; use mara hua mark kiya jaata hai aur `top_sum` nahi badalta. Output `16 12 14` hai.

### Lazy deletion safe kyun hai

Heap sirf apna top hata sakta hai. Beech se entry hatane ke liye uski position chahiye, aur positions har push aur pop par badalti hain. Lazy deletion is sawaal se bachta hai: entry rehti hai, aur ek counter kehta hai "`x` ki itni copies mari hui hain". Mari hui entry sirf tab maayne rakhti hai jab hum uske heap ka **top dekhte hain**, aur `clean()` har baar dekhne se theek pehle chalta hai. To har heap ka zinda hissa hamesha zinda entries ke sahi heap jaisa bartaav karta hai.

Har entry constant baar push hoti hai (jodte waqt ek baar, plus har baar border paar karne par ek baar, aur har crossing kisi doosri entry ke push ke saath hoti hai), aur har push par zyada se zyada ek baar pop hoti hai. To saare commands par kul kaam `O(q log q)` hai, chahe ek akela `clean()` ek saath bahut si mari entries pop kare. Ye ek **amortized** bound hai: kabhi-kabhi ke mehenge cleans ki keemat un saste pushes ne chuka di jinhone mari entries banayi.

### Har badlaav par ek move kaafi kyun hai

`add` ke baad zyada se zyada ek entry border paar karti hai: ya to `x` `top` me jaata hai aur `top` ka purana minimum neeche, ya `x` `rest` me jaata hai. `remove` ke baad zyada se zyada ek entry `rest` se upar aati hai. Har case ke baad border check karte hain:

- `add`, `top` bhara nahi: tab `rest` khaali hai (use entries tabhi milti hain jab `top` bhara ho), to border sahi hai.
- `add`, `x > min(top)`: purana minimum `rest` me jaata hai; wo har doosri `top` entry se `≤` aur har `rest` entry se `≥` tha, to wo `rest` ka naya maximum banta hai, aur naya `min(top)` usse `≥` hai.
- `add`, `x ≤ min(top)`: `x` `rest` me jaata hai, aur `x ≤ min(top)` border bachaye rakhta hai.
- `top` se `remove`: `rest` ki sabse badi upar aati hai. Wo har `top` entry se `≤` hai, to `top` ka naya minimum banti hai, aur `rest` me bachi har cheez se `≥` hai.

To har command ke baad dono groups theek "`k` sabse badi" aur "baaki" rehte hain.

### Ties ke saath board kaise bantta hai

Zyaadatar bugs ties me chhupte hain, to `k = 2` ke saath ek aur chhota case dekhte hain: `7`, `7`, `7` jodo, phir `7` hatao, phir poochho.

- Teen adds ke baad: `top` me `7 7`, `rest` me `7`. Teesra `7` `min(top) = 7` se bada nahi, to wo `rest` me gaya.
- `remove 7`: `7 ≥ min(top) = 7`, to hum ise `top` entry maante hain: `top` me ek `7` mara hua mark hota hai, `top_sum` `7` banta hai, aur `rest` ka `7` upar aata hai. `top_sum` phir `14` hai.
- Sawaal `14` print karta hai, jo sahi hai: board par ab bhi do `7` hain.

Agar hum `rest` se hataate, to bhi answer `14` hota. Barabar values me copy ka chunaav kabhi sum nahi badalta. Isi liye test `x >= min(top)` safe hai, chahe `x` ki copies dono taraf hon.

### Contest me clue padhna

Kahani ke bina ye tool kaise pehchaanoge? Statement ke teen signal iski taraf ishaara karte hain. Pehla, **updates aur sawaal mile hue hain**: answer badlaavon ke beech kai baar chahiye, to shuru se dobara banane wala har method sawaalon ki ginti se guna ho jaata hai. Doosra, sawaal ek **order statistic** ka hai, "`k` sabse bade", jo sorted order me ek border hai. Teesra, **value se removals** hain, jo saade heap ko bahar karte hain aur lazy deletion ya balanced tree ki taraf ishaara karte hain. Jab teeno dikhein, koi code likhne se pehle "do heaps, ek border, ek running sum" likh lo, aur costs check karo: har command `O(log q)` aaram se fit hota hai.

## Code likho

Code me plan:

1. `q` aur `k` padho. Ek `TopBoard(k)` banao.
2. Har command ke liye `add(x)`, `remove(x)` ya `best_sum()` bulao, aur print hone wali values jama karo.
3. Unhe print karo, ek line me ek.

Har language me kuch details zaroori hain:

- **Max-heap.** C++ `priority_queue<int>` pehle se max-heap hai; Java ko `Collections.reverseOrder()` chahiye; Python ka `heapq` min-heap hai, to `rest` `-x` store karta hai.
- **Mari entries ke counters.** Scores zyada se zyada `10^6` hain, to C++, Java, C aur JavaScript `10^6 + 1` size ke arrays use karte hain. Python dictionaries use karta hai.
- **`top_sum` 64-bit hai.** C aur C++ me `long long`, Java me `long`. Python aur JavaScript theek hain (sum `2^53` se neeche rehta hai).
- Heap top ko **har baar dekhne se pehle `clean()`**, aur `top` me removal mark karne ke baad, `rest` se refill se pehle, ek baar aur.
- C++ aur Java me class ke andar `remove` method ka naam theek hai; C me functions `board_add`, `board_remove`, `board_best_sum` hain, jo global heaps par kaam karte hain.

### Wahi idea, har method ki ek line me

- `add`: nayi entry sahi taraf rakho; agar `top` bahut bada ho gaya, uski sabse chhoti neeche dhakelo.
- `remove`: entry ko uski taraf mara hua mark karo; agar `top` bahut chhota ho gaya, `rest` ki sabse badi upar kheencho.
- `best_sum`: running sum lautao.

Jab tum design ko aise teen lines me keh sako, to code aksar chhota hota hai aur bugs kam. Agar nahi keh sakte, to design shayad abhi poora nahi hua, aur use debugger ki jagah kaagaz par theek karna sasta hai.

[[code-tabs]]

## Jaancho aur seekho

[[visual:quiz-dry-run]]

Code par bharosa karne se pehle kuch chhote cases ke expected answers check karte hain. Ye **sanity checks** hain: jaldi wale cases jinka answer bina kisi method ke pata hai.

- `k = 1`: har sawaal board ka abhi ka maximum print karta hai.
- `k` board ki kabhi bhi size se bada: har sawaal poore board ka sum print karta hai.
- Sirf barabar scores: answer `min(k, count) · x` hai.
- Ek score jodo aur turant hata do: board pehle jaisa hai, aur har answer bhi.

### Doosra hand run: doosra sample

`k = 3`, commands `3`, `1 4`, `1 4`, `3`, `2 4`, `3`.

| command | top | rest | top_sum | printed |
|---|---|---|---|---|
| `3` | | | 0 | 0 |
| `1 4` | 4 | | 4 | |
| `1 4` | 4 4 | | 8 | |
| `3` | 4 4 | | 8 | 8 |
| `2 4` | 4 4* | | 4 | |
| `3` | 4 4* | | 4 | 4 |

Board kabhi `top` nahi bharta (usme 3 ki jagah hai), to `rest` khaali rehta hai aur har sawaal poore board ka sum print karta hai. Do `4` alag entries hain, aur ek hatane se sirf ek mari hui mark hoti hai. Output `0 8 4` hai.

### Code ko khud test karna

1. Dono samples chalao.
2. Brute force likho (ek list, har sawaal par sorted) aur use apne heap code se 40 commands tak ki kuch sau random command lists par compare karo, `k` 1 se 4 aur scores 20 tak, taaki ties aam hon.
3. Ek mode daalo jisme removals hamesha top `k` ko lagein, taaki refill aksar chale.
4. Ek bada test banao: `4 · 10^4` adds aur phir bade `k` ke saath `4 · 10^4` sawaal. Ye speed aur 64-bit sum ek saath check karta hai.

### Kitna fast kaafi hai?

| Method | Work for `q = 8 · 10^4` | Time |
|---|---|---|
| har sawaal par sort | lagbhag `6 · 10^9` | kai seconds |
| lazy deletion ke saath do heaps | lagbhag `8 · 10^4 · 2 · 17` heap steps | kuch ms |

### Mari hui entries ki keemat

Mari entries tab tak memory me rehti hain jab tak apne heap ke top par na pahunchein. Worst case me ek bada score baar-baar joda aur hataya jaata hai: har baar ek nayi mari copy `top` me gehri reh jaati hai. `q` commands me `q` tak mari entries ho sakti hain, to heaps board se lagbhag dugne ho sakte hain. Ye ab bhi `O(q)` memory hai, yahan kuch sau kilobytes. Agar memory tang hoti, to jab bhi mari entries heap ki aadhi se zyada ho jaayein, hum zinda entries se heap dobara bana sakte the; rebuild `O(size)` leta hai aur kabhi-kabhi hota hai, to amortized cost har command par `O(log q)` rehti hai.

### Time aur space

Time complexity **har command par `O(log q)` amortized** hai: constant pushes aur pops, plus mari entries ki safai, jo har entry ke liye ek baar chukayi jaati hai. Kul `O(q log q)`. Extra space do heaps ke liye **`O(q)`** (mari entries upar aane tak rehti hain) aur mari entries ke counters ke liye `O(V)`, jahan `V = 10^6`.

Brute force har sawaal par `O(n log n)` hai.

### Observations

- **Border par baanto.** "Best `k`" ek border wala group hai. Do heaps border ke dono taraf rakhte hain aur uske paas ki entries dikhate hain.
- **Summary chalta rakho.** Sum har command par ek ya do entries se badalta hai, to use dobara nikaalne ki jagah update karo.
- **Lazy deletion "value se hatao" ko "top hatao" me badal deta hai.** Keemat hai mari entries ki memory, aur har baar dekhne se pehle safai ka ek step.
- **Counters zinda entries ginein.** Heap ki physical size me mari entries shaamil hain aur use kabhi group size nahi maanna chahiye.
- **Jab sirf sums poochhe jaayein to ties nuksaan nahi karte.** Barabar value ki koi bhi copy same total deti hai, to border test koi bhi taraf chun sakta hai.

### Aam galtiyan

- Usse entry hatane ke baad **`top` refill na karna**. Baaki me se best ko upar aana chahiye.
- **Har hataye gaye score ko `top_sum` se ghatana**, chahe wo `rest` me tha.
- Zinda counters ki jagah **heap ki physical size use karna**. Mari entries se bhara heap bada dikhta hai par khaali hai.
- **`clean()` ke bina heap top padhna.** Top par mari entry border test tod deti hai.
- **`int` sums.** Bade `k` ke saath sum `2^31` paar karta hai.
- **Har sawaal par board sort karna.** Sahi, par bade tests par lagbhag `6 · 10^9` steps.

### Test kiye gaye edge cases

- `k = 1`, aur board se bada `k`.
- Khaali board par sawaal.
- Bahut se barabar scores, jahan hatayi copy `top` ya `rest` me ho sakti hai.
- Removals jo hamesha top `k` ko lagte hain, to refill lagbhag har command par chalta hai.
- `4 · 10^4` adds ke baad `4 · 10^4` sawaal, `2^31` se aage ke sum ke saath.

### Interview follow-ups

- **"Sum ki jagah `k`-va sabse bada score batao."** Ye `clean()` ke baad `min(top)` hai, agar `top_n == k`.
- **"Sawaalon ke beech `k` badalta hai."** Tab border chalta hai; heaps ke beech entries ek-ek karke tab tak shift karo jab tak `top_n` naye `k` se na mile. Har shift `O(log q)` hai.
- **"Removals board par position batate hain, value nahi."** Har entry ki value uske id se store karo, aur wahi lazy deletion har id ke mari counter ke saath chalta hai.
- **"Top-`k` sum ki jagah median."** Wahi do heaps, border board ke aadhe par: ye running median hai, aur sliding median lazy deletion ke saath wahi hai.
- **"Kai boards, har class ka ek, aur kisi bhi board par sawaal."** Class se board tak ke map me har class ka ek `TopBoard` rakho; har command ek board ko chhoota hai, to har command ki keemat nahi badalti.
- **"Kya ek balanced tree se kar sakte ho?"** Haan: C++ me `multiset` aur border par ek iterator, har badlaav par ek step chalaya hua. Do heaps wo version hai jo har language me chalta hai.

**Reflection: jab items aate-jaate hon aur best `k` ka summary chahiye, border par bante do heaps rakho, har badlaav par zyada se zyada ek item paar karao, aur value se lazily hatao.**
