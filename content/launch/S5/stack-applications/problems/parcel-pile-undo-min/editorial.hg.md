## Samasya

**Parcels ke ek pile ko chaar commands se chalao: `+ w` (push), `-` (pop), `u` (sabse naya badlaav jo abhi undo nahi hua, use undo karo) aur `?` (sabse halka weight print karo, ya `EMPTY`). Har command `O(1)` time le.**

```text
Input     Output
12        5
+ 5       3
+ 3       5
+ 7
-
-
?
u
?
u
u
u
?
```

`5, 3, 7` aur do pops ke baad sirf `5` bachta hai. Pehla undo `3` wapas rakhta hai, to sabse halka `3` hai. Agle teen undo kram se `7` ka pop, `7` ka push aur `3` ka push ulatte hain. Phir se sirf `5` bachta hai.

## Samasya samjho

Turant code par mat koodo. Ye samasya lesson ke do ideas jodti hai, **min stack** aur **undo**, aur bugs theek wahin rehte hain jahan ye dono milte hain.

> **Note:** Interview me "undo" wali samasya me hamesha pehle ek sawaal chahiye: "kya undo ko khud undo kiya ja sakta hai?" Yahan jawab **nahi** hai. Yahi ek jawab tay karta hai ki history ek saada stack hai (hamara case) ya kuch aisa jisme redo ki taraf bhi ho.

Chalo statement ko uske **key hisson** me todte hain:

- Pile ek **stack** hai: hum sirf top par jodte aur hatate hain.
- `?` poore pile ka **sabse halka** weight poochhta hai, top ka nahi.
- **Badlaav** ek `+` hai, ya ek `-` jisne sach me parcel hataya.
- `u` **sabse naye badlaav ko jo abhi undo nahi hua** ulatta hai. Badlaav ulte kram me undo hote hain: last in, first out.
- Undo **kabhi** badlaav nahi hai: wo record nahi hota aur undo nahi ho sakta.
- Khaali pile par `-` kuch nahi karta aur badlaav **nahi** hai.
- Har command **`O(1)`** hona chahiye.

Koi logic likhne se pehle, chalo un functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
void pushParcel(int w);    // put w on top, remember the change
void popParcel();          // take the top off (if any), remember the change
string undoLast();         // reverse the newest change; return "push", "pop" or ""
int lightest();            // lightest weight now, or -1
```

Har line abhi nahi pata. Par ye pata hai ki state do tarah ki hai: khud pile, aur un badlaavon ki list jo abhi undo ho sakte hain.

### Input ke baare me sawaal

- Kya khaali pile par `?` aa sakta hai? **Haan**: `EMPTY` print karo.
- Kya khaali pile par `-` aa sakta hai? **Haan**: kuch nahi hota, kuch record nahi hota.
- Kya undo karne ko kuch na ho tab `u` aa sakta hai? **Haan**: kuch nahi hota.
- Kya do parcels ka weight same ho sakta hai? **Haan**, aur ye bahut maayne rakhta hai.
- Weights kitne bade hain? **`10^9` tak**: 32-bit `int` me aa jaate hain.
- Kitne commands? **`2 · 10^5` tak.**

### Undo ke baare me sawaal

- `+` ka undo: wo parcel ab kahan hai? **Top par.** Uske baad ka har badlaav pehle hi undo ho chuka hai, to pile theek waisa hai jaisa us push ke turant baad tha.
- `-` ka undo: kya wapas jaata hai? **Wahi parcel**, wahi weight, top par.
- Lagaatar do undo? **Wo do sabse naye badlaav** ek ke baad ek ulatte hain.

> **Note:** Upar ka pehla sawaal poori samasya ka sabse zaroori tathya hai. Kyunki undo ulte kram me chalte hain, jis badlaav ko hum undo karte hain wo hamesha **abhi ke top** ko chhoota hai. To undo ko kabhi pile ke beech me nahi jaana padta, aur wo `O(1)` ho sakta hai.

### Undo hua push hamesha top par kyun hai? Ek timeline

Chalo ek timeline se khud ko yakeen dilaate hain, kyunki poora hal isi par tika hai. Badlaavon ko unke hone ke kram me 1, 2, 3, ... number do. Maan lo hum badlaav `k` undo karne wale hain, jo `w` ka push hai. `k` ke baad ka har badlaav (number `k + 1`, `k + 2`, ...) pehle hi undo ho chuka hai, warna unme se koi zyada naya hota aur pehle undo hota. Ek badlaav undo karna pile ko us badlaav se theek pehle wali state me le jaata hai. To jab wo sab undo ho chuke, pile theek badlaav `k` ke **baad** wala pile hai, aur `w` ke push ke theek baad parcel `w` top par hota hai.

```text
change 1: + 5      pile [5]
change 2: + 3      pile [5, 3]
change 3: - (3)    pile [5]
undo 3             pile [5, 3]     back to "after change 2"
undo 2             pile [5]        3 is on top, as promised
```

Yahi tark dikhata hai ki `w` ke pop ka undo sahi parcel sahi jagah wapas rakhta hai: badlaav `k` ke theek baad pile "`k` se pehle" wala tha bina apne top `w` ke, to `w` ko wapas push karna theek "`k` se pehle" wali state lauta deta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
+ 5   + 3   u   u   ?      ->  EMPTY
```

**Kyun ye example?** Ye lagaatar do undo ka matlab pakka karta hai. Pehla undo `+ 3` ulatta hai, doosra `+ 5`. Agar undo ko undo kiya ja sakta, to doosra `u` `3` ko wapas laata, aur jawab `3` hota.

```text
+ 9   -   -   u   ?        ->  9
```

**Kyun ye example?** Doosra `-` khaali pile se milta hai. Wo badlaav nahi hai, to `u` pehle `-` ko ulatta hai, aur `9` wapas aata hai. Agar humne khaali pop record kiya hota, to undo "kuch nahi" ko ulatta aur pile khaali rehta.

```text
+ 4   + 4   -   ?          ->  4
```

**Kyun ye example?** Sabse halka weight do baar hai. Ek pop ke baad doosra `4` abhi bhi pile me hai. Jo tareeka "minimum" ko sirf ek baar rakhta hai, wo ise yahan kho dega.

Haath se chalane ke liye hum pehla sample lenge: isme pushes, pops, badalta minimum, aur dono tarah ke undo ki ek chain hai.

Kuch observations:

- Stack sirf top par badalta hai. Jab tak ek parcel pile me hai, uske **neeche** ka sab kuch waisa hi rehta hai. To "neeche se is parcel tak sabse halka" jab tak parcel hai tab tak nahi badalta.
- Badlaav ulte kram me undo hote hain. Badlaav khud ek **doosra stack** banate hain.
- Push ka undo ek pop hai. Pop ka undo same weight ka push hai. To undo ko koi nayi machinery nahi chahiye: wo hamare paas pehle se maujood operations ko ulte kram me bulata hai.

### Brute force

Sabse seedha idea: pile ko list ki tarah rakho, badlaav stack rakho, aur har `?` par pile scan karo.

```python
if pile:
    best = pile[0]
    for w in pile:
        best = min(best, w)
```

Ye sahi hai. Undo abhi bhi `O(1)` hai: badlaav stack pop karo aur ulta karo. Par `n` parcels ke pile par `?` `O(n)` leta hai. Hamara anti test lagbhag 66000 parcels push karta hai aur phir lagbhag 120000 sawaal poochhta hai. Ye lagbhag `8 · 10^9` comparisons hain: bahut zyada dheema.

Ek aur bhi saada brute force, jo hamara checker chhote tests par use karta hai, har badlaav ke baad **poore pile ka snapshot** rakhta hai. Undo bas ek snapshot peeche jaata hai. Is par bharosa karna aasaan hai, par har badlaav pile copy karta hai, to wo bhi har badlaav par `O(n)` hai.

| method | `+` and `-` | `u` | `?` | anti test |
|---|---|---|---|---|
| snapshots | `O(n)` copy | `O(1)` | `O(n)` | bahut dheema |
| scan on `?` | `O(1)` | `O(1)` | `O(n)` | lagbhag `8 · 10^9` steps |
| `mins` next to `vals` | `O(1)` | `O(1)` | `O(1)` | lagbhag `2 · 10^5` steps |

Dono check ke liye kaam ke hain, aur dono dikhate hain ki kis cheez se bachna hai: **ek command ke andar pile ke size ke anupaat me koi kaam nahi**.

### Optimal

**Step 1: min stack.** Har parcel ke saath hum ek aur number rakhte hain:

```text
mins[i] = the lightest weight among vals[0], vals[1], ..., vals[i]
```

Jab hum `w` push karte hain, naye top ka `mins` `min(w, mins[-1])`, yaani `w` aur `mins` ke purane top me chhota, hota hai, ya sirf `w` agar pile khaali tha. Jab pop karte hain, dono cells hata dete hain. `?` ka jawab hamesha `mins` ka top hai.

Pops ke baad ye sahi kyun hai? Kyunki top ke neeche wala cell tab nikaala gaya tha jab **uska** parcel push hua, aur tab se uske neeche kuch nahi badla. To pop ke baad `mins` ka naya top bhi bilkul sahi hai.

**Step 2: history stack.** Har badlaav ek stack `hist` par push hota hai:

- `w` ka push `("push", w)` record karta hai;
- `w` hatane wala pop `("pop", w)` record karta hai;
- khaali pop kuch record nahi karta;
- undo kuch record nahi karta.

**Step 3: undo.** `hist` se sabse naya record pop karo:

- `("push", w)`: parcel `w` top par hai (upar ka note dekho). Use pop karo: `vals` aur `mins` dono ka top hatao.
- `("pop", w)`: `w` ko **aam tareeke se** wapas top par push karo, jo uska `mins` cell bhi phir se nikaalta hai.

Bas itna. Har command constant number of stack operations karta hai.

Python me core ye hai:

```python
def put_on_top(w):
    low = w if not mins else min(w, mins[-1])
    vals.append(w)
    mins.append(low)


def undo_last():
    if not hist:
        return ""
    kind, w = hist.pop()
    if kind == "push":
        vals.pop()
        mins.pop()
    else:
        put_on_top(w)
    return kind
```

Chalo pehle sample par ise haath se chalate hain. `vals`, `mins` aur `hist` neeche se upar, left se right bane hain.

```text
cmd   vals        mins        hist                                   output
+ 5   [5]         [5]         [push 5]
+ 3   [5, 3]      [5, 3]      [push 5, push 3]
+ 7   [5, 3, 7]   [5, 3, 3]   [push 5, push 3, push 7]
-     [5, 3]      [5, 3]      [push 5, push 3, push 7, pop 7]
-     [5]         [5]         [push 5, push 3, push 7, pop 7, pop 3]
?                                                                    5
u     [5, 3]      [5, 3]      [push 5, push 3, push 7, pop 7]        (pop 3 reversed)
?                                                                    3
u     [5, 3, 7]   [5, 3, 3]   [push 5, push 3, push 7]               (pop 7 reversed)
u     [5, 3]      [5, 3]      [push 5, push 3]                       (push 7 reversed)
u     [5]         [5]         [push 5]                               (push 3 reversed)
?                                                                    5
```

Output `5, 3, 5` hai, expected jaisa hi. `+ 7` ke baad wali row dekho: `mins` `5, 3, 3` padhta hai, kyunki `7` `3` se halka nahi hai. Aur `7` ko wapas rakhne wala undo dekho: wo `min(7, 3) = 3` phir se nikaalta hai, pehle jaisa hi cell. Aam tareeke se wapas push karna cell ko muft me bana deta hai.

> **Note:** Dhyaan do ki `hist` aur `vals` saath chalte hain par ek hi stack **nahi** hain. Pop `vals` ko chhota par `hist` ko bada karta hai. Undo `hist` ko chhota karta hai aur `vals` ko bada ya chhota kar sakta hai. Do alag matlabon ke liye do alag stacks rakhna hi poora design hai.

Ab doosra sample, jo khaali cases aur barabar weights ke baare me hai:

```text
cmd   vals      mins      hist                 output
?     []        []        []                   EMPTY
-     []        []        []                   (empty pile: nothing, not recorded)
u     []        []        []                   (nothing to undo)
+ 4   [4]       [4]       [push 4]
+ 4   [4, 4]    [4, 4]    [push 4, push 4]
-     [4]       [4]       [push 4, push 4, pop 4]
?                                              4
u     [4, 4]    [4, 4]    [push 4, push 4]     (pop 4 reversed)
-     [4]       [4]       [push 4, push 4, pop 4]
?                                              4
```

Ek aur trace, jisme undo se pehle pops aur pushes mile hue hain, kyunki log yahin sochte hain ki undo "kho jaayega":

```text
cmd   vals        mins        hist
+ 8   [8]         [8]         [push 8]
+ 2   [8, 2]      [8, 2]      [push 8, push 2]
-     [8]         [8]         [push 8, push 2, pop 2]
+ 6   [8, 6]      [8, 6]      [push 8, push 2, pop 2, push 6]
u     [8]         [8]         [push 8, push 2, pop 2]           (push 6 reversed: 6 was on top)
u     [8, 2]      [8, 2]      [push 8, push 2]                  (pop 2 reversed: 2 is back, lightest 2)
u     [8]         [8]         [push 8]                          (push 2 reversed)
```

Har undo par, jo parcel utaara ya wapas rakha ja raha hai wo top par hai, theek jaisa timeline wale tark ne waada kiya tha. Kabhi kuch dhoondhna nahi padta.

**Aam taur par ye sahi kyun hai?** Do tathya, dono check karne me aasaan.

1. **`mins` invariant.** Har pal `mins[i]` `vals[0..i]` ka minimum hai. Push ise banaye rakhta hai, kyunki naya cell neeche wale cell se nikalta hai. Pop ise banaye rakhta hai, kyunki wo ek cell aur uska saathi hatata hai aur kuch nahi chhoota.
2. **Undo invariant.** Har pal pile wahi hai jo `hist` ke record kiye badlaavon ko, kram se, khaali pile par lagaane se milta hai. Push ya asli pop ek badlaav jodta hai aur use lagata hai. Undo sabse naya badlaav hatata hai aur uska ulta lagata hai, to pile us badlaav se pehle wali state me laut jaata hai. Kyunki hamesha sirf sabse naya badlaav hatta hai, uska ulta hamesha top par kaam karta hai.

Dono milkar: pile hamesha sahi hai, aur `?` top se sahi minimum padhta hai.

#### Ek galat mod: `<` wala doosra min stack

Lesson min stack banane ka doosra tareeka dikhata hai: ek alag stack `low` jisme weight tabhi jaata hai jab wo uske top se halka ya barabar ho, aur jab pop hua weight uske barabar ho to uska top hatta hai. Bahut log "halka" ko strict `<` se likhte hain:

```text
+ 4      pile [4]       low [4]
+ 4      pile [4, 4]    low [4]          (4 < 4 is false: not saved)
-        pile [4]       low []           (popped 4 == low top: low loses its only 4)
?        prints EMPTY, but a 4 is still on the trolley
```

**Seekh: barabar minimums me har copy save honi chahiye, to test `<=` hai.** Hamare parallel `mins` array me aisa koi jaal nahi, kyunki har parcel ko hamesha apna cell milta hai.

`<=` se likha jaaye to doosre stack wala tareeka khud theek hai. Yahi trace `<=` ke saath, aur ek undo ke saath, taaki dikhe ki ye hamari history ke saath bhi chalta hai:

```text
+ 4      pile [4]       low [4]
+ 4      pile [4, 4]    low [4, 4]       (4 <= 4: saved again)
-        pile [4]       low [4]          (popped 4 == low top: one copy goes)
?        prints 4
u        pile [4, 4]    low [4, 4]       (undo of the pop is a normal push)
```

Jab minimum kam badalta hai to ye memory bachata hai, kyunki `low` chhota rehta hai. Par isme galti ki do jagah hain (`<=` aur pop par barabari ka test), jabki parallel `mins` array me ek bhi nahi. Contest me kam jaal wala version chuno.

#### Ek galat mod: "undo bhi ek badlaav hai"

Undo ko ulte badlaav ki tarah record karna swabhavik lagta hai, taaki baad ka undo use ulat de:

```text
+ 5   + 3   u   u
first u:   reverses push 3, then records pop 3
second u:  reverses pop 3: 3 comes back!
```

Ye ek **toggle** hai, is samasya ka undo nahi. Yahan doosre `u` ko `+ 5` ulatna chahiye. **Seekh: undo ka niyam do baar padho. Badlaavon ka aisa stack jisme undo kabhi record nahi hote, "sirf undo" model hai; toggle ya redo ko alag design chahiye.**

#### Ek galat mod: khaali pop record karna

Agar `popParcel` pile khaali hone par bhi badlaav record kare (jaise 0 weight ke saath, ya bina weight ke), to baad ka undo ek aise pop ko "ulatta" hai jo kabhi hua hi nahi. Ya to ek bhoot parcel aa jaata hai, ya usse pehle ka asli badlaav chhoot jaata hai. **Seekh: sirf wahi record karo jo sach me hua.**

#### Ek galat mod: Java me `Integer ==`

`Deque<Integer>` aur doosre stack wale tareeke me, "kya pop hua weight `low` ke top jaisa hai?" wala check aksar `pile.peek() == low.peek()` likha jaata hai. Ye do `Integer` **objects** compare karta hai. Java sirf -128 se 127 tak ki values ke objects dobara use karta hai. `500` jaise weight ke liye dono stacks me same value ke do alag objects hote hain, `==` false hai, aur minimum `low` se kabhi nahi hatta. **Seekh: boxed numbers ko `equals` se compare karo, ya pehle `int` me unbox karo, ya hamare reference ki tarah saade `int` arrays use karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya har parcel ko apna `mins` cell milta hai, neeche wale cell se nikla hua? Haan.
- Kya `?` sirf `mins` ka top padhta hai, kabhi scan nahi karta? Haan.
- Kya khaali pile par pop bina record kiye laut jaata hai? Haan.
- Kya undo kuch record nahi karta? Haan.
- Kya pop ka undo weight ko aam push code se wapas push karta hai, taaki uska `mins` cell phir bane? Haan.
- Kya Java aur C me stacks lesson ki tarah size counter wale saade arrays hain? Haan; har ek me zyada se zyada `2 · 10^5` cells.

Do chhoti coding baatein. Pehli, input ek saath padho aur tokens me todo: `2 · 10^5` commands ke saath, dheeme input functions se line-line padhna poore algorithm se zyada mehnga pad sakta hai. Hamare references Python aur JavaScript me saare tokens ek saath padhte hain, C++ me `sync_with_stdio(false)` ke saath `cin` use karte hain, aur Java me `In` class. Doosri, isi wajah se jawab ek buffer me jamaa karo aur aakhir me ek baar print karo. Ye do aadatein bahut commands wali har samasya me kaam aati hain, sirf isme nahi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: do matlabon ke liye do stacks, aur ye tathya ki undo hamesha top par kaam karta hai.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Har push, pop, undo aur sawaal ek frame hai. Dekho kaise `mins` har parcel ke saath sabse halka weight rakhta hai, aur `hist` badlaavon par badhta aur undo par ghatta hai.

[[visual:parcel-pile-dry-run]]

### Time complexity kya hai?

Har command `vals`, `mins` aur `hist` par constant number of pushes aur pops karta hai. To Time complexity har command par `O(1)` aur sab milakar `O(q)` hai. Ise scan wale brute force se milao: har sawaal par `O(n)`, hamare anti test par lagbhag `8 · 10^9` steps.

### Space complexity kya hai?

`vals` aur `mins` pile ke har parcel ke liye zyada se zyada ek cell rakhte hain. `hist` har badlaav ke liye zyada se zyada ek record rakhta hai, aur badlaav zyada se zyada `q` hain. To memory `O(q)` hai: `2 · 10^5` commands ke liye kuch megabytes.

### Dilchasp observations

- `hist` pile se **ooncha** ho sakta hai. 1000 pushes aur 1000 pops ke baad pile khaali hai par `hist` me 2000 records hain. Tab undo poora pile, ek-ek parcel karke, phir se bana sakta hai.
- Undo ko minimum ke liye koi naya code nahi chahiye. Pop ulatna bas ek push hai, aur push ko pehle se pata hai ki apna `mins` cell kaise banaye.
- `mins` array ek **prefix minimum** hai jo stack par rehta hai. Array ka prefix minimum end me jodne par nahi badalta; stack sirf end par jodta aur hatata hai, to dono ekdum fit baithte hain.
- History stack hi wo cheez hai jo editors, spreadsheets aur version control bhi kisi roop me rakhte hain. Har ek "kya badla" rakhta hai, "poora document" nahi, usi wajah se jis wajah se hum snapshots nahi rakhte: har badlaav par sab copy karna bahut dheema hai.
- Agar undo pile ke beech tak pahunch sakta (jaise "time 17 par hua badlaav undo karo"), to ye kuch bhi `O(1)` me nahi chalta. Undo ka LIFO kram hi samasya ko aasaan banata hai.

### Agar weights bahut bade ya negative hote to?

Tareeka weights ke size ya sign par nirbhar nahi; wo bas unhe compare karta hai. Agar weights negative ho sakte, to `lightest()` ka "`-1` matlab khaali" niyam toot jaata, kyunki `-1` asli jawab ho sakta tha. Tab ek pair (mila, value) lautao, ya `mins` padhne se pehle khaalipan alag se check karo. Ye aam taur par achhi aadat hai: "koi jawab nahi" ke liye special value tabhi surakshit hai jab wo kabhi asli jawab na ho sake.

### Aam galtiyan

- Har `?` par pile scan karna: sahi par bahut dheema.
- Doosre stack wale tareeke me `<=` ki jagah `<`: barabar minimums kho jaate hain.
- Khaali pile par pop record karna.
- Undo record karna, jo undo ko toggle bana deta hai.
- Pop ulatte waqt weight wapas likhna par uska `mins` cell bhool jaana (ya purani value copy karna).
- Java me do `Integer` objects ko `==` se compare karna.
- `EMPTY` ki jagah `-1` print karna: `lightest()` `-1` lautata hai, aur print karne wale code ko use `EMPTY` me badalna hai.
- Pile khaali nahi hai ye check kiye bina `mins` padhna: C++ me khaali `vector` par `back()` undefined behaviour hai, aur Python me `mins[-1]` error deta hai.

### Hamare tests kaun se edge cases check karte hain

Khaali trolley par sawaal, kuch na hone par pops aur undos, khaali pile par pop aur uske baad undo, do aur teen barabar sabse halke weights, 127 se upar barabar weights, undo ki lambi chains jo pile ko banati aur phir todti hain, sabse bada weight `10^9`, aur lagbhag 120000 sawaalon wale bahut oonche piles (jahan scan wale tareeke ka time khatam ho jaata hai).

### Tests kaise bane

Generator test likhte waqt har command ko ek model pile par dohraata hai, taaki wo mix ko modh sake: wo aksar abhi ke sabse halke se halka weight push karta hai (taaki jawab bahut badle), wo pushes, phir pops, phir undos ki "lehrein" banata hai (taaki pop ka undo hazaaron baar test ho), ek mode me sirf weights 1, 2 aur 3 use karta hai (taaki barabar minimums har jagah hon), aur "tall" mode me pehle ek tihaai commands push karta hai aur phir zyaadatar `?` poochhta hai.

### Khud test karo: ek stress test

Aise hal par bharosa karne ka sabse pakka tareeka hai use hazaaron chhote random tests par snapshot brute force se milaana. Ek chhota generator likho jo 1 se 5 tak ke weights ke saath 10 se 20 commands print kare (chhote weights barabar minimums aam bana dete hain), dono programs chalao, aur pehle farak par ruko. Chhote tests hi asli baat hain: jab dono outputs alag hon, to test itna chhota hota hai ki teen columns, `vals`, `mins` aur `hist`, ke saath haath se trace ho jaaye, jaisa humne upar kiya. Is editorial ke zyaadatar galat mod pehle sau random tests me dikh jaate hain: `<` wali galti ko sirf do barabar weights aur ek pop chahiye, toggle wali galti ko sirf lagaatar do undo, aur khaali-pop wali galti ko sirf khaali pile par ek `-` aur uske baad `u`.

### Java aur C ke stacks kaise dikhte hain

Hamare Java aur C references koi library stack use nahi karte. Wo saade arrays aur ek size counter use karte hain, jaise lesson ne banaye the:

```text
vals  [5][3][7][ ][ ] ...      size = 3   (top is vals[size - 1])
mins  [5][3][3][ ][ ] ...
push: vals[size] = w; mins[size] = low; size++
pop:  size--             (the old cells stay in memory but are ignored)
```

Pop cell ko saaf bhi nahi karta; wo sirf `size` hilata hai. Agla push bas uske upar likh deta hai. Kyunki arrays `2 · 10^5` cells ke liye bane hain, jo pile ka sabse bada size ho sakta hai, kabhi resize nahi hota. C++ me `push_back` aur `pop_back` ke saath `vector` hamare liye yahi karta hai. Python me `append` aur `pop` ke saath `list` phir wahi tasveer hai.

### Khud jaancho

`vals`, `mins` aur `hist` ke saath haath se output nikaalo:

```text
+ 6   + 2   + 9   -   -   -   u   u   ?   u   ?
```

Teen pops pile khaali kar dete hain. Pehla undo `6` wapas laata hai, doosra `2`, to pehla `?` `2` print karta hai. Teesra undo `9` wapas laata hai, aur sabse halka ab bhi `2` hai. To output `2` aur `2` hai.

### Hal ke baad khud se poochhne layak sawaal

Is samasya ko **do** stacks kyun chahiye the, jabki lesson ke min stack ko sirf ek (pairs ka) chahiye tha? Kyunki yahan do alag "last in, first out" kram hain. Pile **jagah** me LIFO hai: jo parcel aakhir me rakha, wahi pehle utar sakta hai. History **samay** me LIFO hai: jo badlaav aakhir me hua, wahi pehle undo hota hai. Pop pehle kram ko badalta hai aur doosre me jodta hai; undo doosre ke saath peeche chalta hai aur pehle ko kisi bhi disha me hilata hai. Jab bhi kisi samasya me do tarah ke "sabse naya" hon, do stacks ki ummeed rakho, aur har ek ko ek saaf, akela matlab do. Dono ko ek stack me milaana hi toggle bug aur khaali-pop bug ko janm deta hai.

Code likhne se pehle shabdon me bolna bhi madad karta hai ki har stack me kya hai: "`vals` pile hai, neeche se upar; `mins[i]` `vals[0..i]` ka sabse halka hai; `hist` har wo asli badlaav hai jo undo nahi hua, sabse purana pehle." Agar tum ise ek vaakya me bol sakte ho, to debugging ke waqt har command ke baad ise check bhi kar sakte ho, aur jis pehle command ke baad vaakya galat ho jaaye, wahi tumhara bug hai.

### Interview follow-ups

- "Redo jodo." Ek doosra stack rakho: undo apna record wahan bhejta hai; redo use wapas laata hai aur phir se lagata hai; naya badlaav use khaali kar deta hai. Hamari cyber-cafe editor wali samasya yahi use karti hai.
- "Sabse bhaari parcel bhi batao." Isi tarah ek `maxs` array rakho.
- "Aakhri `k` badlaav ek saath undo karo." `k` records pop karo; cost `O(k)` hai, jo theek hai kyunki is model me har record kul milakar zyada se zyada ek baar undo hota hai.
- "Top ke `k` parcels me sabse halka batao." Ye alag sawaal hai: neeche se prefix minimum madad nahi karta. Positions par sparse table ya segment tree karega.
- "Ise stack ki jagah queue banao." Min-queue alag trick hai: do stacks, ya ek monotonic deque.

**Reflection ek naye idea ko purane se jodta hai: lesson ka min stack push ke waqt thoda extra rakhta hai taaki top ko hamesha jawab pata ho; yahan ka undo badlaav ke waqt thoda extra rakhta hai taaki `hist` ke top ko hamesha pata ho ki wapas kaise jaana hai. Dono isliye chalte hain kyunki stack hamesha sirf apne top par badalta hai.**
