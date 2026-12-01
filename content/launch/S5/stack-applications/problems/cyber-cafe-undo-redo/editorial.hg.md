## Samasya

**Ek editor me paanch keys hain: `T c` (ek letter type karo), `D k` (aakhri `k` letters delete karo), `U` (undo), `R` (redo) aur `Q p` (`p`-va letter print karo, ya `-`). Naya edit redo list khaali karta hai. Har key `O(1)` ki honi chahiye, 60000 letters wale delete ka undo bhi.**

```text
Input     Output
11        x
T a       b
T b       -
T c
D 2
T x
Q 2
U
U
Q 2
R
Q 3
```

`abc`, phir `D 2` se `a` bachta hai, aur `T x` se `ax`. `U` `x` hatata hai, agla `U` `bc` wapas laata hai. `R` `bc` phir delete karta hai, to letter 3 hai hi nahi.

## Samasya samjho

Turant code par mat koodo. Do stacks ke saath undo aur redo ek jaana-pehchana pattern hai, aur pehla sample usse turant pass ho jaayega. Mod keemat me hai: ek `D` 60000 letters hata sakta hai, aur phir `U`, `R`, `U`, `R` unhe 100000 baar wapas la aur hata sakte hain. Aam tareeka har baar har letter ki keemat chukata hai.

> **Note:** Interview me jab "undo" suno, do sawaal poochho: "kya redo hai, aur use kya khaali karta hai?" aur "ek edit kitna bada ho sakta hai?". Pehla niyam tay karta hai. Doosra batata hai ki kya tum edit ko letter-letter dohra sakte ho.

Chalo statement ko uske **key hisson** me todte hain:

- Text ek line hai jo sirf **apne ant par** badalti hai: hum ant me type karte hain aur ant se delete karte hain.
- **Edit** ek `T` hai, ya ek `D` jisne **sach me** kuch delete kiya.
- `U` **sabse naya abhi-tak-undo-nahi-hua edit** ulatta hai; `R` **sabse naya undo hua edit** phir karta hai.
- **Naya edit** redo list **khaali karta** hai.
- Text se bade `k` wala `D k` **sab** delete karta hai; khaali text par wo **kuch nahi** karta aur edit **nahi** hai.
- `Q p` ek letter poochhta hai, **1 se** ginkar, ya `-`.
- Har key **`O(1)`** honi chahiye.

Koi logic likhne se pehle, chalo un functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
void typeChar(char c);
void deleteLast(long long k);
void undo();
void redo();
char charAt(long long p);
// state: the text, a stack of edits to undo, a stack of edits to redo
```

Har line abhi nahi pata. Par ye pata hai ki `U` aur `R` edits ko do stacks ke beech hilate hain, aur jab wo aisa karein to text `O(1)` me badalna chahiye.

### Input ke baare me sawaal

- Kya undo karne ko kuch na ho tab `U` aa sakta hai? **Haan**: kuch nahi hota.
- Kya redo karne ko kuch na ho tab `R` aa sakta hai? **Haan**: kuch nahi hota.
- Kya `k` text se bada ho sakta hai? **Haan**: sab delete hota hai.
- Kya khaali text par `D` aa sakta hai? **Haan**: kuch nahi hota, aur redo list **bachi rehti** hai.
- `k` aur `p` kitne bade ho sakte hain? **`10^9` tak**, yahan ke kisi bhi text se bahut bade.
- Kitni keys? **`2 · 10^5` tak.**

### Undo aur redo ke baare me sawaal

- `U`, `T c` ke baad kya `R` undo hua edit wapas la sakta hai? **Nahi**: naye edit ne redo list khaali kar di.
- `U`, `U` ke baad `R` kaunsa edit redo karta hai? **Jo aakhir me undo hua**, doosre `U` ka edit.
- Kya undo ya redo ek edit hai? **Nahi.** Wo sirf edits ko do lists ke beech hilate hain.

> **Note:** History ko do stacks ki tarah likhna niyamon ko mashini bana deta hai. Har edit **undo** stack par jaata hai. `U` undo stack ka top **redo** stack par le jaata hai (use ulat kar). `R` redo stack ka top wapas le jaata hai (use phir karke). Naya edit redo stack khaali karta hai. Bas yahi poore niyam hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
T a, T b, U, T c, R, Q 3      ->  -
```

**Kyun ye example?** Ye "naya edit redo khaali karta hai" niyam check karta hai. `U` ke baad redo list me `T b` hai. Phir `T c` naya edit hai, to list khaali hoti hai aur `R` kuch nahi karta. Text `ac` hai, aur letter 3 hai hi nahi. Agar list rakhi jaati, to `R` phir `b` type karta.

```text
T a, D 5, T b, Q 1            ->  b
```

**Kyun ye example?** Ek letter wale text par `D 5` sirf wahi letter delete karta hai. Agar hum lambai se 5 ghataate, to wo `-4` hoti, aur agla `T` aisi jagah likhta jo hai hi nahi.

```text
T a, T b, T c, D 2, T x, U, U, Q 2   ->  b
```

**Kyun ye example?** Ye tez tareeke ka jaal hai. `T x` wahan likhta hai jahan pehle `b` tha. Jab hum `D` undo karte hain, `b` wahan phir hona chahiye. Hum dekhenge ki isme dhyaan kyun chahiye.

Haath se chalane ke liye hum pehla sample lenge: isme typing, 2 ka delete, delete hue letters ke upar typing, do undo, ek redo aur teen sawaal hain. Iska teesra sawaal ant se aage ki position bhi poochhta hai, to ye `-` jawab bhi check karta hai.

Kuch observations:

- Text sirf apne ant par badalta hai. To ye **letters ka stack** hai.
- `D k` matlab "`k` letters pop karo", aur uska undo "wahi `k` letters wapas push karo". Agar wo letters kahin abhi bhi hain, to unhe copy karne ki zaroorat nahi.
- Array wale stack me pop cell nahi mitata; wo sirf lambai ghatata hai. Pop hue letters array me hi baithe hain, bas text ke bahar.
- Un cells ke upar sirf baad ka push, yaani `T`, likh sakta hai. Aur `D` ke baad ka har `T` `D` ke undo hone se pehle undo hoga, kyunki undo sabse naya pehle chalte hain.

### Brute force

Sabse seedha idea asli text rakhta hai aur har `D` edit me uske hataye letters store karta hai.

```python
D k:  gone = text[-d:]; del text[-d:]; push ("D", gone)
U on ("D", gone):  text.extend(gone)          # O(d)
R on ("D", gone):  del text[-len(gone):]      # O(d)
```

Ye sahi hai, aur saral hai. Par `D` ka undo aur redo delete hue letters jitna kharch karte hain. Hamara anti test lagbhag 66000 letters type karta hai, ek `D` se sab delete karta hai, aur phir `U`, `R`, `U`, `R`, ... lagbhag 130000 baar dabata hai. Har dabaav 66000 letters hilata hai: lagbhag `8 · 10^9` moves. Bahut zyada dheema.

Ek aur bhi saral brute force, jo hamara checker chhote tests par use karta hai, text ka **har version** ek list me rakhta hai aur `U` aur `R` ke liye ek index aage-peeche karta hai. Is par bharosa karna aasaan hai, par har edit poora text copy karta hai.

| method | `T` | `D k` | `U` / `R` of a `D` | swing test |
|---|---|---|---|---|
| saare versions | `O(n)` copy | `O(n)` copy | `O(1)` | memory aur time dono khatam |
| asli text | `O(1)` | `O(d)` | `O(d)` | lagbhag `8 · 10^9` moves |
| `buf` + `size` | `O(1)` | `O(1)` | `O(1)` | lagbhag `2 · 10^5` steps |

Dono samasya dikhate hain: keemat **letters hilane** me hai. Hume `U` aur `R` se text badalwana hai bina ek bhi letter hilaye.

### Optimal

**Text.** Ek array `buf` aur ek lambai `size` rakho. Text `buf[0..size-1]` hai. `size` se aage ke cells text ka hissa nahi hain, par hum unhe kabhi saaf nahi karte.

- `T c`: `buf[size]` par `c` likho aur `size += 1` karo.
- `D k`: `d = min(k, size)` lo. Agar `d = 0`, kuch mat karo (edit nahi). Warna `size -= d` karo. `d` letters `buf` me rehte hain, bas text ke bahar.
- `Q p`: agar `p > size` to jawab `-`, warna `buf[p - 1]`.

**Edits ke do stacks.** `T` edit type hua letter **aur jis letter ko usne dhaka** dono yaad rakhta hai: jo bhi pehle `buf[size]` me tha (shayad koi delete hua letter). `D` edit `d` yaad rakhta hai, usne kitne letters hataye.

- **`T` ka undo:** `size -= 1`, aur dhaka hua letter wapas `buf[size]` me rakho.
- **`D` ka undo:** `size += d`. Letters pehle se wahin hain.
- **`T` ka redo:** type hua letter phir `buf[size]` par likho (wo pehle wala hi letter dhakta hai), `size += 1`.
- **`D` ka redo:** `size -= d`.

Inme se har ek `O(1)` hai. Naya edit redo stack khaali karta hai. Khaali karna `O(1)` ho sakta hai (counter reset karo, ya nayi list banao), aur agar wo list par chale bhi, to har edit har undo par ek baar redo stack par jaata hai, to total linear rehta hai.

`T` ko dhaka hua letter save kyun karna chahiye? `abc`, `D 2`, `T x`, `U`, `U` phir dekho:

```text
after T a, T b, T c   buf [a, b, c]   size 3   text abc
after D 2             buf [a, b, c]   size 1   text a      (b, c still in buf)
after T x             buf [a, x, c]   size 2   text ax     (x covered the b: saved)
after U (undo T x)    buf [a, b, c]   size 1   text a      (b put back)
after U (undo D 2)    buf [a, b, c]   size 3   text abc
```

`b` wapas rakhe bina aakhri line `axc` padhti. `D` edit bharosa karta hai ki uske letters abhi bhi `buf` me hain; uske baad aaye `T` edits ki zimmedaari hai ki cells ko jaisa paaya waisa chhodein.

Python me core ye hai:

```python
def type_char(c):
    old = put(c)
    undo_stack.append(("T", c, old))
    redo_stack.clear()


def undo():
    global size
    if not undo_stack:
        return
    e = undo_stack.pop()
    if e[0] == "T":
        size -= 1
        buf[size] = e[2]
    else:
        size += e[1]
    redo_stack.append(e)
```

Yahan `put(c)` `buf[size]` par `c` likhta hai, text ek badhata hai, aur pehle wahan jo letter tha wo lautata hai (ya kuch nahi, agar array ko badhna pada).

Chalo pehle sample par ise haath se chalate hain. `buf` apne saare cells dikhata hai; text `size` se pehle wala hissa hai.

```text
key    buf          size  undo stack                       redo stack      output
T a    [a]          1     [T a]                            []
T b    [a, b]       2     [T a, T b]                       []
T c    [a, b, c]    3     [T a, T b, T c]                  []
D 2    [a, b, c]    1     [T a, T b, T c, D 2]             []
T x    [a, x, c]    2     [T a, T b, T c, D 2, T x/b]      []
Q 2                                                                        x
U      [a, b, c]    1     [T a, T b, T c, D 2]             [T x/b]
U      [a, b, c]    3     [T a, T b, T c]                  [T x/b, D 2]
Q 2                                                                        b
R      [a, b, c]    1     [T a, T b, T c, D 2]             [T x/b]
Q 3                                                                        -
```

`T x/b` matlab "`x` type hua, `b` dhaka". Output `x`, `b`, `-` expected wala hi hai. `R` wali row dekho: `D 2` ka redo sirf `size` ko 1 karta hai. Letters `b` aur `c` `buf` me rehte hain, agle `U` ke liye taiyaar. Isiliye hamara anti test, 66000 letter wale delete par 130000 `U` aur `R` dabaav ke saath, hume `8 · 10^9` nahi, 130000 steps ka padta hai.

> **Note:** Aakhri row me redo stack me abhi bhi `T x/b` hai. Agar agli key `R` hoti, to wo `buf[1]` par phir `x` likhti, phir `b` ko dhakti, aur phir `b` save karti: bilkul wahi edit. `T` ka redo naya dhaka letter nahi gadhta; wo abhi jo hai use dhakta hai, aur wo wahi letter hai, kyunki sab kram se wapas rakha gaya tha.

**Ye sahi kyun hai?** Ek tathya sab sambhaalta hai: **jab koi edit undo ya redo hota hai, array theek waisa dikhta hai jaisa us edit ke theek baad (undo ke liye) ya theek pehle (redo ke liye) tha.** Undo aur redo stack ki tarah sakhti se sabse naya pehle chalte hain, to kisi edit ke baad ka har edit usse pehle undo hota hai. `T` ka har undo apne `T` ke badle ek cell ko wapas rakhta hai, aur `D` koi cell nahi badalta. To jab tak hum `D` undo karte hain, cells `buf[size..size+d-1]` me uske hataye letters hote hain. Yahi tark aage ki taraf chalakar redo ko dhakta hai. Aur naya edit redo stack khaali karta hai, to redo kabhi aise array se nahi milta jise kisi alag bhavishya ne badla ho.

### Undo matlab "ulta operation"

Har undo system ke peeche ek aam nuskha hai: har edit ke liye bas utna store karo jitna uska **ulta** karne ke liye chahiye. `T c` ka ulta hai "ek letter pop karo aur cell wapas rakho"; to hum dhaka hua letter store karte hain. `D k` ka ulta hai "`d` letters wapas push karo"; kyunki wo kabhi `buf` se gaye hi nahi, hum sirf `d` store karte hain. Redo ke liye hum edit ko **phir** karne layak store karte hain: type hua letter, ya `d`. Har tarah ke edit ke liye khud se poochho, "use ulatne ke liye mujhe sabse chhoti kya cheez yaad rakhni hai?". Wahi jawab tumhara push kiya record hai. Jitna chhota, undo utna sasta, aur yahan wo ek letter ya ek number hai.

#### Ek galat mod: dhaka hua letter bhool jaana

Jo solution delete hue letters `buf` me rakhta hai par `T` ka dhaka hua letter save nahi karta, wo zyaadatar saade tests pass kar leta hai. Wo theek "delete, type, undo, undo" par fail hota hai: `abc`, `D 2`, `T x`, `U`, `U` se `axc` milta hai. **Seekh: jab time bachane ke liye purana data jagah par rakho, to us jagah me har likhai ko yaad rakhna chahiye ki usne kya mitaya.**

#### Ek galat mod: naye edit ke baad redo rakhna

```text
T a, T b, U, T c, R
correct:  R does nothing, text ac
wrong:    R types b again, text acb
```

Koi editor aise kaam nahi karta, aur statement ise mana karta hai. **Seekh: naya edit naya bhavishya shuru karta hai, to purana bhavishya (redo stack) jaana chahiye.**

#### Ek galat mod: `D k` ko clamp na karna

1 lambai ke text par `D 5` ko sirf 1 letter delete karna chahiye. `size -= k` ke saath `size` `-4` ban jaata hai; Java me agla `T` `buf[-4]` likhta hai aur exception phenkta hai; C++ me ye undefined behaviour hai. Wahi solution khaali text par `D` ko bhi edit record karta hai, to baad ka `U` "kuch nahi" ulatta hai, aur redo list tab khaali hoti hai jab nahi honi chahiye. **Seekh: `d = min(k, size)` se clamp karo, aur sirf wahi edits record karo jinhone kuch badla.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `D` sirf `size` ghatata hai, kabhi letters nahi mitata? Haan.
- Kya `d = 0` wala `D` bina record kiye aur bina redo khaali kiye laut-ta hai? Haan.
- Kya `T` edit apna dhaka hua letter save karta hai? Haan, aur undo use wapas rakhta hai.
- Kya `D` ka undo bas `size` badhata hai? Haan.
- Kya `T` aur asli `D` redo stack khaali karte hain? Haan; `U` aur `R` kabhi nahi.
- Kya `Q p` `p` ko `size` se compare karta hai, `p` `10^9` tak ke saath? Haan, C++ aur Java me 64-bit number ki tarah.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: lazy deletion, aur wo save kiya dhaka letter jo lazy deletion ko surakshit banata hai. Paanchon functions har language me teen se chhe lines ke hain, aur kisi me letters par loop nahi hai.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Har key ek frame hai. Dekho kaise `size` hilta hai jabki letters `buf` me rehte hain, aur edits do stacks ke beech safar karte hain.

[[visual:cyber-cafe-dry-run]]

### Time complexity kya hai?

Har key constant kaam karti hai: ek likhai ya koi nahi, `size` me ek badlaav, aur stack par ek push ya pop. Redo stack khaali karna zyada se zyada utna kharch karta hai jitne records wo hatata hai, aur saare khaali karna milkar har undo par zyada se zyada ek record hatate hain (neeche dekho). To Time complexity har key par `O(1)`, amortised, aur kul `O(q)` hai, swing tests par brute force ke lagbhag `8 · 10^9` letter moves ke mukable.

### Space complexity kya hai?

`buf` sirf tab badhta hai jab typing uske ant se aage jaaye, to usme har `T` ka zyada se zyada ek cell hai: `O(q)`. Har stack har edit ka zyada se zyada ek record rakhta hai: `O(q)`. Java aur C me references `2 · 10^5` cells ke fixed arrays use karte hain.

### Dilchasp observations

- `buf` text se zyada rakhta hai: wo har wo letter rakhta hai jo **wapas aa sakta** hai. Text uske upar ek khidki `[0, size)` hai.
- `D` record ek akela number hai. Wo kabhi letters store nahi karta, kyunki letters kabhi `buf` nahi chhodte.
- Ise surakshit banane wala tathya wahi LIFO tathya hai jo parcel pile me tha: undo sabse naya pehle chalte hain, to edit tabhi undo hota hai jab uske baad ka sab undo ho chuka ho.
- Agar editor text ke beech me typing allow karta, to text stack nahi rehta, aur ye trick fail hoti. Tab rope ya gap buffer chahiye hota.
- Edits ke do stacks kabhi text ke letters nahi rakhte, sirf chhote records. Saare letters ek jagah, `buf`, me rehte hain, aur har operation bas ye sawaal hai ki seema `size` kahan khadi hai aur kaun se kuch cells wapas rakhne hain. "Data kahan rehta hai" ko "history kya yaad rakhti hai" se alag karna hi har key ko sasta rakhta hai.

### Aam galtiyan

- Delete hue letters sach me hatana aur undo par wapas copy karna: sahi, par har undo ya redo par `O(k)`.
- `T` edit me dhaka hua letter save na karna.
- Naye edit ke baad redo stack rakhna.
- `D k` ko clamp na karna, ya khaali text par `D` record karna.
- `U` ya `R` se redo stack khaali karwana, ya naya edit record karwana.
- `T` ko redo karte waqt galat pal par padha naya dhaka letter rakh kar bilkul naya edit record push karna: purana record dobara use karo.
- Pehle `p > size` check kiye bina `Q p` ka jawab `buf[p - 1]` se dena: us cell me koi delete hua letter ho sakta hai jo text ka hissa nahi.

### Hamare tests kaun se edge cases check karte hain

Khaali text par sawaal, ek letter type karke undo, sabse bade `k` aur `p`, delete hue letters ke upar typing aur uske baad undo, naya edit redo khaali karta hua, text se lamba delete, khaali text par `D` jo redo list bachata hai, undo aur redo ki chains, dono siron ke aage undo aur redo, aur swing tests jinme lagbhag 66000 letters ka ek delete lagbhag 65000 baar undo aur utni hi baar redo hota hai.

### Ek lamba haath ka run: kai undo ke baad redo

Sample ek baar redo karta hai. Yahan lagaatar do redo hain, kram check karne ke liye. `T p`, `T q`, `D 1` se shuru karo, phir `U`, `U`, `R`, `R`, `Q 1`, `Q 2`:

```text
key    buf      size  undo stack           redo stack
T p    [p]      1     [T p]                []
T q    [p, q]   2     [T p, T q]           []
D 1    [p, q]   1     [T p, T q, D 1]      []
U      [p, q]   2     [T p, T q]           [D 1]
U      [p, _]   1     [T p]                [D 1, T q]
R      [p, q]   2     [T p, T q]           [D 1]
R      [p, q]   1     [T p, T q, D 1]      []
Q 1    -> p
Q 2    -> -
```

Redo stack edits ko unke undo ke ulte kram me lautata hai, jo asli kram hai. Dono redo ke baad hum theek wahin hain jahan do undo se pehle the. Doosra `U` dekho: `T q` ka undo wo wapas rakhta hai jo `q` ne dhaka tha, ek khaali cell (`_` se dikhaya), aur pehla `R` wahan phir `q` likhta hai. Is run ka har doosra undo aur redo `size` ka ek akela badlaav tha, bina kisi cell ko chhooye.

### Redo khaali karna sasta kyun hai?

Python me `redo_stack.clear()` ko har hataye record ko chhodna padta hai, to ek clear mehnga ho sakta hai. Par har record redo stack me sirf ek undo se aata hai, aur har undo ek key dabaav hai. To saare clear milkar zyada se zyada utne records hatate hain jitne undo hue: kul `O(q)`. Java aur C references aur aage jaate hain aur bas top counter 0 kar dete hain, jo har baar `O(1)` hai; purane records arrays me rehte hain aur baad me bas overwrite ho jaate hain. Ye wahi "har cheez ek baar judti aur ek baar hatti hai" wala tark hai jo bahut se stack algorithms ko linear banata hai.

### Java aur C me arrays kaise dikhte hain

Java aur C references sab kuch lesson ki tarah fixed arrays me rakhte hain:

```text
buf       [a][b][c][ ][ ] ...       size = 1      (text "a"; b and c kept)
undo      kind  [T][T][T][D]        typed [a][b][c][-]   covered [ ][ ][ ][-]   count [0][0][0][2]
redo      (empty: top = 0)
```

Ek edit same index wale chaar parallel arrays me faila hai: uski kind, type hua letter, dhaka hua letter aur count. Edit ko ek stack se doosre me le jaana chaar cells copy karta hai. Program shuru ke baad kabhi memory allocate nahi karta, jo Java version ko tez aur bharosemand rakhta hai.

### Tests kaise bane

Generator har key ko ek saadi list model par dohraata hai, taaki uske `Q` asli positions poochhein: text ke andar, aakhri letter, ya ant se theek aage. Modes random mix, "cover" sequences (chhote deletes, typing, phir undo: dhaka-letter jaal), "redo" sequences (undo ke baad naye edits aur redo: redo-khaali jaal), "clamp" sequences (text se lambe deletes aur khaali text par), aur swing tests banate hain. Swing tests ke liye generator `U` aur `R` keys seedhe likhta hai, bina unhe dohraaye, kyunki list par unhe dohraana brute force jitna hi dheema hota.

### Khud test karo: ek stress test

Apne hal ko versions wale brute force se bahut si chhoti random key lists par milao: 10 se 30 keys, `a` se `c` tak ke letters, 1 se 4 tak `k`, aur bahut se `U` aur `R`. Har key ke baad, 1 se lambai plus 1 tak har position ke liye `Q` poochho. Upar ke teeno galat mod kuch sau random tests me dikh jaate hain, aur fail hone wali list itni chhoti hoti hai ki `buf`, `size` aur do stacks ki table se trace ho jaaye.

### Khud jaancho

`buf`, `size` aur do stacks ke saath outputs nikaalo:

```text
T m, T n, D 1, T o, U, R, Q 2        ->  o
T m, D 3, U, D 1, R, Q 1             ->  -
```

Pehle me `T o` delete hue `n` ko dhakta hai; undo `n` ko wapas rakhta hai (text ke bahar), redo phir `o` likhta hai. Doosre me `D 3` ek letter delete karta hai, `U` `m` wapas laata hai, `D 1` naya edit hai aur redo stack khaali karta hai, to `R` kuch nahi karta aur text khaali hai.

### Anti test ek jhoola kyun hai

Dheema solution sirf aise test se pakda jaata hai jo use apni sabse buri keemat baar-baar chukwaaye. Asli-text wale solution ki sabse buri keemat ek bade delete ka ek undo ya redo hai. To swing test sabse bada delete banata hai jo bana sake (saari keys ka ek tihaai typing me jaata hai), aur phir har bachi key `U` aur `R` par kharch karta hai, sakhti se baari-baari, taaki har key usi ek delete ko undo ya redo kare. `U` aur `R` ka random mix ye nahi karta: undo jaldi hi saste `T` edits me bhatak jaate, aur dheema solution pass ho jaata. Anti tests likhte waqt pehle theek us operation ka naam lo jo dheema hai, phir aisa input banao jo use dohraaye.

### Yahi idea aur kahin

Delete hua data jagah par rakh kar sirf seema hilana asli software me aam hai. Memory me stack stack pointer hilakar "pop" karta hai; purani values tab tak rehti hain jab tak kuch unke upar na likhe. Bahut se file systems file ko uski jagah ko khaali mark karke "delete" karte hain, isiliye undelete tools kaam kar paate hain. Aur har program ka call stack bhi aise hi chalta hai: jab function lautata hai, uska frame mitaya nahi jaata, stack pointer bas upar chala jaata hai.

### Interview follow-ups

- "`C` jodo, letters ki ginti." Wo `size` hai, `O(1)`.
- "Undo ek saath aakhri `n` edits cancel kare." `n` records pop karo; har record har undo par zyada se zyada ek baar undo hota hai, to total theek rehta hai.
- "Beech me cursor par typing allow karo." Text ab stack nahi: gap buffer use karo (cursor ke left aur right do stacks) aur har edit me cursor position store karo.
- "Edits ko group karo: poora type hua shabd ek saath undo ho." Shabd ki seemaon par undo stack par ek marker push karo aur marker tak undo karo.
- "History ki har shaakha rakho, sirf ek redo line nahi." Wo undo **tree** hai: har state parent wala ek node hai, lab terminal samasya ke frames ki tarah.

**Reflection ek naye idea ko purane se jodta hai: lesson ka array stack pop ke liye ek counter ghatata hai aur purani value cell me chhod deta hai; yahan hum un bachi values ko jaan-boojh kar use karte hain, taaki bade delete ka undo bas counter phir badhana ho. Iski ek hi keemat hai: un par likhne wali har typing ke liye ek save kiya letter.**
