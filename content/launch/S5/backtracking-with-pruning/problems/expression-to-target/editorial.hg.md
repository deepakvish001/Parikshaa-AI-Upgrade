## Samasya

**Ek card par zyada se zyada 9 digits `s` aur ek target `T` hai. Padosi digits ke beech kuch nahi, `+` ya `-` likho, aur koi number `0` se shuru na ho (sirf `0` ko chhod kar). Har wo expression print karo jiski value `T` hai, gap-dar-gap "kuch nahi, phir `+`, phir `-`" ke kram me, aur phir unki ginti. Backtracking `build(i, done, last, ...)` aur function `findExpressions(s, T)` likho.**

```text
Input      Output
1          1+0+5
105 6      1-0+5
           2
```

`1+0+5` aur `1-0+5` dono 6 hain. `1+05` bhi 6 hota, par `05` zero se shuru hota hai, to wo nahi ginta.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me jaldi poochho ki jawab kis kram me chahiye. Jab samasya saare jawab "ek tay kram me" print karne ko kahe, to wo kram aksar ek ishaara hota hai ki tumhari search apni choices kis kram me try kare.

Chalo statement ko uske **key hisson** me todte hain:

- Digits apna **kram** rakhte hain. Hum sirf ye chunte hain ki har **gap** me kya jaaye.
- Har gap ki **3 choices** hain: kuch nahi (digits jodo), `+`, ya `-`.
- **Pehle digit se pehle koi sign nahi**, to pehla number kabhi negative nahi hota.
- **Leading zeros nahi**: `0` ek number hai, par `05`, `00` ya `007` nahi.
- Hum `T` value wale **saare** expressions ek **tay kram** me print karte hain, phir unki **ginti**.
- Agar koi kaam nahi karta, to bas **`0`** print karte hain.

Koi logic likhne se pehle, chalo un do functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
void build(int i, long long done, long long last, const string& s, long long T, const vector<long long>& rest,
           const vector<long long>& pow10, string& expr, vector<string>& found) {
    // base case: i == n, check done + last == T
    // prune: stop if T can no longer be reached
    // choice 1: nothing (join), choice 2: '+', choice 3: '-'
}

vector<string> findExpressions(const string& s, long long T) {
    // prepare rest[] and pow10[], start with the first digit as last
}
```

Har line abhi nahi pata. Par state pata hai: position `i`, poora hua hissa `done`, abhi likha ja raha number `last`, aur text `expr`. Aur template pata hai: choose, explore, unchoose.

### Input ke baare me sawaal

- `s` kitni lambi hai? **1 se 9 digits.**
- Kya `s` `0` se shuru ho sakti hai? **Haan.** Tab pehla number theek `0` hona chahiye.
- Kya `T` negative ho sakta hai? **Haan**, `-10^9` se `10^9` tak.
- Kitne cards? **100 tak.**
- Kya values `int` me aati hain? **Haan.** Sabse bada number `999999999` hai. Bound test ko bhi hum neeche jaanchenge.

### Output ke baare me sawaal

- Ek card ke kitne expressions ho sakte hain? 9 digits ke liye **zyada se zyada `3^8 = 6561`**. Ek card ke liye hume mile sabse zyada jawab 368 hain, `111111111` aur `T = 1` ke liye.
- Agar koi nahi hai to? **`0` print karo.**
- Kya `0` sahi number hai? **Haan**, akela. `1+0+5` theek hai.

### Search ke baare me sawaal

- Kya expressions ki ginti chhoti hai? **Haan**: har card ke zyada se zyada 6561, 100 cards ke 656100.
- To kya seedhi search kaafi tez hai? **Sirf tab jab har expression `O(1)` le.** Har expression ke liye ek text parse karna itna sasta nahi hai.
- Kya hume har jawab chahiye? **Haan**, to hum pehle par ruk nahi sakte. Har wo branch jo abhi bhi `T` tak pahunch sake, explore karni padegi.
- Kya hum jaldi jaan sakte hain ki branch mar chuki hai? **Haan**, is bound se ki bache digits value ko kitna door le ja sakte hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
s = 105, T = 6   ->  1+0+5, 1-0+5   (count 2)
```

**Kyun ye example?** Ye pehla sample hai, aur isme zero ka jaal hai. `1+05` ki value bhi 6 hai, aur jo program leading-zero rule bhool jaaye wo ise print karta hai.

```text
s = 123, T = -22  ->  1-23   (count 1)
```

**Kyun ye example?** Minus sign **poore** number `23` ka hai, sirf digit `2` ka nahi. Jab hum `1-2` padhte hain aur phir `3` jodte hain, to number `-2` se `-23` ban jaata hai. Laaparwah update iski jagah `-2 · 10 + 3 = -17` deta hai.

```text
s = 2020, T = 0  ->  20-20, 2+0-2+0, 2+0-2-0, 2-0-2+0, 2-0-2-0   (count 5)
```

**Kyun ye example?** Ye doosre sample ka pehla card hai. Ye kram dikhata hai: `20-20` pehle aata hai kyunki uska pehla gap "kuch nahi" hai, aur "kuch nahi" `+` se pehle aata hai. Ye ye bhi dikhata hai ki `+0` aur `-0` dono allowed hain aur ek hi value dete hain, to wo **do alag** expressions hain.

Haath se chalane ke liye hum pehla sample lenge: ye chhota hai, aur isme jod aur zero rule dono hain.

Kuch observations:

- `n` digits me `n - 1` gaps hain, to zyada se zyada `3^(n-1)` expressions. 9 digits ke liye ye 6561 hain. Sabko try karna theek hai **agar har try sasta ho**.
- Statement ka kram theek yahi hai "har gap par baayen se daayen, kuch nahi, phir `+`, phir `-` try karo". Jo depth-first search apni choices isi kram me try kare, wo **expressions pehle se sorted dhoondhti hai**. Hume kabhi sort nahi karna.
- Expression ki value **chalte-chalte** banayi ja sakti hai: poora text dobara padhne ki zaroorat nahi.

### Brute force

Sabse seedha idea: 8 gaps ki har choice list karo, text banao, zero rule check karo, aur language se text ki value nikalwao.

```python
from itertools import product

for ops in product(["", "+", "-"], repeat=len(s) - 1):
    expr = s[0] + "".join(o + c for o, c in zip(ops, s[1:]))
    numbers = expr.replace("-", "+").split("+")
    if any(len(x) > 1 and x[0] == "0" for x in numbers):
        continue
    if eval(expr) == T:
        found.append(expr)
```

`product` choices ko `["", "+", "-"]` ke dictionary order me deta hai, jo hamara kram hai. To ye sahi hai, aur yahi hamara `brute.py` hai.

Par keemat dekho. 6561 expressions me se har ek ke liye ye text banata hai, use todta hai, aur `eval` se parse karta hai. Python me ye har ek ke liye lagbhag 8 microseconds hai. 9 digits ke 100 cards me 656100 texts hain, lagbhag 5 seconds. Time limit 3 seconds hai. Dikkat expression ke kaam me hai, expressions ki ginti me nahi.

### Optimal

Hum keemat do steps me theek karte hain, aur phir ek prune jodte hain.

**Step 1: sirf text nahi, value bhi saath le chalo.** Banate waqt do numbers rakhte hain:

- `done`: un numbers ka sum jo poore ho chuke hain (unke baad ek sign hai);
- `last`: wo number jo hum abhi likh rahe hain, **apne sign ke saath**.

Shuru me `done = 0` aur `last` pehla digit hai. Har gap par hum chunte hain:

- **Kuch nahi:** agla digit `d` `last` se judta hai. Agar `last` positive hai, to wo `last · 10 + d` banta hai. Agar `last` negative hai, to wo `last · 10 - d` banta hai. (`-2` aur `3` ke liye: `-20 - 3 = -23`.)
- **`+`:** `last` poora ho gaya: `done` ban jaata hai `done + last`, aur naya number `last = +d` shuru hota hai.
- **`-`:** wahi, par naya number `last = -d` hai.

Jab saare digits use ho jaayein, `last` bhi poora ho jaata hai, aur value `done + last` hai. Har step ab kuch additions hai, to ek leaf parse ki jagah `O(1)` leti hai.

**Step 2: zero rule, search ke andar.** Digit `last` se kab jud sakta hai? Sirf tab jab `last` akela `0` na ho. Bina leading zeros wala number `0` tabhi hai jab wo akela digit `0` ho. To rule bas itna hai: **sirf tab jodo jab `last != 0`**. Isme `-0` bhi aata hai, jo `0` hi hai. Agar `s` `0` se shuru hoti hai, to pehla number `0` hai aur kabhi bada nahi ho sakta.

Ye rahi search:

```python
def build(i, done, last, expr):
    if i == n:
        if done + last == T:
            found.append("".join(expr))
        return
    d = int(s[i])
    if last != 0:
        expr.append(s[i])
        build(i + 1, done, last * 10 + d if last > 0 else last * 10 - d, expr)
        expr.pop()
    expr.append("+" + s[i])
    build(i + 1, done + last, d, expr)
    expr.pop()
    expr.append("-" + s[i])
    build(i + 1, done + last, -d, expr)
    expr.pop()
```

`expr` list hamari state hai. Har choice ek tukda jodti hai (choose), agle gap ko bulati hai (explore), aur tukda hata deti hai (unchoose). `done` aur `last` arguments ki tarah jaate hain, to wo khud undo ho jaate hain: caller ki copies kabhi nahi badli.

**Step 3: ek bound.** Maan lo `T = 10^9`. 9 digits ka koi expression wahan tak nahi pahunch sakta, phir bhi upar wali search tree ki saari 9841 calls karti hai. Kya hum pehle ruk sakte hain? Chalo poochhte hain: state `(i, done, last)` se, aakhri value `done` se kitni door ja sakti hai?

Aakhri value `done + L + F` hai, jahan `L` `last` ka aakhri roop hai (shayad aur digits jud kar) aur `F` aane wale numbers ka sum hai. Maan lo `last` ko `j` aur digits milte hain. Tab `|L| = |last| · 10^j + (those j digits as a number)` (yaani wo j digits ek number ki tarah). Uske baad ke numbers bache digits se bante hain, aur digits todne se total unhe ek number ki tarah padhne se chhota hi hota hai. To `|F|` zyada se zyada bache digits ek number ki tarah hai. Jodne par:

```text
|L + F|  <=  |last| * 10^j + int(s[i..i+j-1]) + int(s[i+j..])
         <=  |last| * 10^(n-i) + int(s[i..])
```

To agar `|T - done| > |last| · 10^(n-i) + rest[i]`, jahan `rest[i]` `s[i..]` ko ek number ki tarah padhna hai, to **is call ke neeche kisi leaf ki value `T` nahi ho sakti.** Hum turant laut jaate hain. `rest[]` aur ten ki powers har card ke liye ek baar nikaalte hain.

Prune surakshit hai: ye sirf bina jawab wale subtrees kaatta hai. To jawab aur unka kram nahi badalte; hum bas mari hui branches chhodte hain.

Ye kitna bachata hai? Ye rahi hamare tests par calls ki ginti, 9 digits ke 100 cards ke liye:

| cards | bound ke bina calls | bound ke saath calls |
|---|---|---|
| T ek random expression ki value hai | 984100 | 456904 |
| T -100 aur 100 ke beech | 984100 | 595240 |
| T -10^9 se 10^9 tak kahin bhi | 984100 | 1552 |

Jab `T` door hai, lagbhag poora tree jad par hi mar jaata hai. Jab `T` chhota aur aam hai, lagbhag 40 percent kat jaata hai: jo branches kai digits jodti hain wo bahut bade numbers banati hain jo `T` tak wapas nahi aa sakte. Ek card `987654321` aur `T = 10^9` ke liye bound search ko 1 call ke baad rok deta hai.

> **Note:** Ye samasya bound ki wajah se paas nahi hoti. Step 1 pehle hi har call ko `O(1)` bana deta hai, aur 984100 sasti calls second ka ek hissa leti hain. Bound wo aadat hai jo chapter sikhata hai: explore karne se pehle poochho "kya ye branch abhi bhi jeet sakti hai?" Mushkil samasyaon par yahi sawaal paas hone aur time out hone ka fark hai.

**Kya numbers `int` me aate hain?** `last` aur har value size me zyada se zyada `999999999` hain. Bound me daayan hissa `|last| · 10^(n-i) + rest[i]` zyada se zyada `10^n - 1 = 999999999` hai, kyunki `|last|` me `i` digits hain. `done` size me zyada se zyada `99999999` hai, to `|T - done|` `1.2 · 10^9` se neeche rehta hai, `2^31 - 1 = 2147483647` ke neeche. To `int` chalta hai. Hamare references phir bhi 64-bit integers use karte hain; isme kuch kharch nahi aur limits badhein to ye bachata hai.

Chalo pehle sample, `s = 105`, `T = 6`, par search haath se chalaate hain. Search `last = 1` se shuru hoti hai. Ye raha poora tree, us kram me jisme calls hoti hain:

```text
build(1, done=0, last=1, "1")
  nothing: build(2, done=0, last=10, "10")
    nothing: leaf "105"     value 105
    '+':     leaf "10+5"    value 15
    '-':     leaf "10-5"    value 5
  '+': build(2, done=1, last=0, "1+0")
    nothing: not allowed (last is a lone 0)
    '+':     leaf "1+0+5"   value 6   found
    '-':     leaf "1+0-5"   value -4
  '-': build(2, done=1, last=0, "1-0")
    nothing: not allowed (last is a lone 0)
    '+':     leaf "1-0+5"   value 6   found
    '-':     leaf "1-0-5"   value -4
```

Dekho har frame ko kya yaad rakhna hai. Frame `build(2, done=1, last=0, "1+0")` nahi jaanta ki wo wahan kaise pahuncha, aur use jaanne ki zaroorat bhi nahi: `done` aur `last` beete hue ki wo sab baat batate hain jo aage ke liye maayne rakhti hai. Ek hi `i`, `done` aur `last` wale do alag texts ke neeche bilkul ek jaisa subtree hoga.

11 calls, 7 leaves, 2 jawab, jis kram me mile usi me print, phir ginti 2. Do gayab leaves `1+05` aur `1-05` hain, jo zero rule ne kaati.

Ye search jawab statement ke kram me kyun print karti hai? Do jawab `A` aur `B` lo, aur pehla gap dekho jahan wo alag hain. Us gap tak dono tree me ek hi raaste se neeche jaate hain, to wo ek hi call me baithe hain. Us call me loop "kuch nahi", phir `+`, phir `-` try karta hai. Agar `A` ki us gap par pehle wali choice hai, to `A` wala poora subtree explore hokar khatam ho jaata hai, `B` wale subtree me ghusne se bhi pehle. To `A` pehle milta hai. Har jode ke liye yahi tark hai, to list kram me aati hai.

Chalo ise card `2020` aur `T = 0` par jaanchte hain. Pehli call me `last = 2` hai, aur uski pehli choice `0` jodti hai: `last = 20`. Us subtree me `20-20` hai, jo pehle milta hai. Uske khatam hone ke baad hi search `2+0...` aur phir `2-0...` try karti hai:

```text
build(1, 0, 2, "2")
  nothing: last = 20 ... finds 20-20
  '+': last = 0 (a lone 0, so no join next)
    '+': 2+0+2 ...  2+0+20, 2+0+2+0, 2+0+2-0: none is 0
    '-': 2+0-2 ...  finds 2+0-2+0 and 2+0-2-0
  '-': last = 0
    '+': 2-0+2 ...  none is 0
    '-': 2-0-2 ...  finds 2-0-2+0 and 2-0-2-0
```

Paanch jawab, theek expected output ke kram me.

Chalo bound ko ek asli tree ke andar chalte bhi dekhte hain. Card `123456789` aur `T = 100` lo. Maan lo search ne `12345+6` likh liya hai. Ab `i = 6`, `done = 12345` aur `last = 6`. Bache digits `789` hain, to daayan hissa `6 · 10^3 + 789 = 6789` hai. Baayan hissa `|100 - 12345| = 12245` hai. Kyunki `12245 > 6789`, baad me aane wala kuch bhi value ko 100 tak neeche nahi la sakta: `12345 - 6789` bhi `5556` hai. Call turant laut jaati hai aur apne teen bachche kabhi nahi banati, to `12345+6` ke neeche kuch bhi visit nahi hota. Card `987654321` aur `T = 10^9` ke liye bound bilkul pehli call me chal jaata hai: daayan hissa `9 · 10^8 + 87654321 = 987654321` hai, jo `10^9` se chhota hai.

Ab card `123` aur `T = -22` ke stack frames step by step likhte hain, ye dekhne ke liye ki `last` apna sign kaise rakhta hai:

1. `build(1, 0, 1, "1")`. Pehli choice kuch nahi hai: `last` `12` ban jaata hai.
2. `build(2, 0, 12, "12")` kuch nahi (`123`), `+` (`12+3`) aur `-` (`12-3`) try karta hai. Koi `-22` nahi. Ye laut jaata hai.
3. Wapas frame 1 me, choice `+`: `build(2, 1, 2, "1+2")`. Iski leaves `1+23` (24), `1+2+3` (6) aur `1+2-3` (0) hain. Ye laut jaata hai.
4. Wapas frame 1 me, choice `-`: `build(2, 1, -2, "1-2")`. Yahan `last` `-2` hai.
5. Iski pehli choice `3` jodti hai: `last` ban jaata hai `-2 · 10 - 3 = -23`. Leaf me `done + last = 1 - 23 = -22` hai. Mil gaya.
6. Iski baaki leaves `1-2+3` (2) aur `1-2-3` (-4) `-22` nahi hain.

Step 5 wahi jagah hai jahan sign maayne rakhta hai. `last · 10 + d` ke saath leaf `1 + (-17) = -16` nikaalti, aur `1-23` kho jaata.

Ab galat mod dekhte hain, kyunki har ek asli galti hai.

**Galat mod 1: leading zeros.** Ek learner number ka sign aur size alag rakhta hai, `sign` aur `num`, aur digit ko hamesha judne deta hai: `num = num · 10 + d`. Saaf dikhta hai. Par `105` par ye `1+05` bhi print karta hai, aur `1005` par `1+005` aur `1+0+05` print karta hai. **Seekh: input format ka rule search ka rule hai. Use usi pal check karo jab choice ki jaati hai, yahan jodne se pehle.**

**Galat mod 2: jude number ka sign.** Ek learner `last` ko sign ke saath rakhta hai par har baar `last · 10 + d` se jodta hai. Positive numbers ke liye ye sahi hai, to chhote tests paas ho jaate hain. `1-23` ke liye ye `-17` nikaalta hai. **Seekh: jab state me sign wala number ho, to har update ko ek negative value ke saath haath se jaancho.**

**Galat mod 3: aakhri number bhool jaana.** Ek learner `last` ko `done` me sirf sign par jodta hai, aur ant me `done` ko `T` se milata hai. Par aakhri number ke baad koi sign nahi, to wo kabhi juda hi nahi. Card `7` aur `T = 7` par ye `0` print karta hai. `9` aur `T = 0` par ye expression `9` ko jawab ki tarah print karta hai. **Seekh: base case par jo abhi khula hai use poora karo. Yahan wo `last` hai.**

**Galat mod 4: sirf text saath le chalna.** Ek learner text ko recursion se banata hai aur har leaf par `eval` bulata hai. Ye sahi hai, aur ye theek brute force ka recursive roop hai. 9 digits ke 100 cards par ye 656100 `eval` calls karta hai aur lagbhag 5 seconds leta hai. **Seekh: agar value har step par `O(1)` me update ho sakti hai, to use ant me dobara nikaalne ki jagah state me saath le chalo.**

**Galat mod 5: bahut tight bound.** Ek learner saada prune chahta hai: "bache digits zyada se zyada `rest[i]` jod sakte hain, to ruko agar `|T - done - last| > rest[i]`". Wo bhool jaata hai ki `last` khud abhi bhi bada ho sakta hai. Card `105` aur `T = 105` par pehli call me `done = 0`, `last = 1` aur `rest[1] = 5` hai. Test kehta hai `104 > 5` aur ruk jaata hai, to jawab `105` kho jaata hai. **Seekh: prune har us tareeke ke liye sach hona chahiye jisse branch aage badh sakti hai. Sabse bada abhi bhi mumkin badlaav likho, state ke us hisse ke saath jo abhi poora nahi hua.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya search `last` ko pehla digit aur `done = 0` lekar shuru hoti hai? Haan.
- Kya choices ka kram kuch nahi, `+`, `-` hai? Haan, to jawab sorted nikalte hain.
- Kya jod sirf tab allowed hai jab `last != 0`? Haan.
- Kya jod `last` negative hone par `last · 10 - d` use karta hai? Haan.
- Kya base case `done + last` check karta hai, sirf `done` nahi? Haan.
- Kya bound `|T - done| > |last| · 10^(n-i) + rest[i]` hai, `rest[]` har card ke liye ek baar nikaal kar? Haan.
- Kya `expr` me har append ka pop hai? Haan, Python aur C++ me; Java `StringBuilder` ko uski purani lambai par kaat deta hai; C position `len` par buffer me likhta hai.
- Kya depth surakshit hai? Zyada se zyada 9 frames.

[[code-tabs]]

Paanchon languages par ek baat. Python aur JavaScript `expr` ko tukdon ki list rakhte hain aur use sirf jawab milne par jodte hain. C++ ek `string` rakhta hai aur characters push aur pop karta hai. Java ek `StringBuilder` rakhta hai aur use `setLength` se wapas kaatta hai. C tukdon ko position `len` par ek `char` buffer me likhta hai aur jawab milte hi print kar deta hai; agli choice bas unhi positions par dobara likhti hai, to pop karne ko kuch nahi. Har language me text saari calls me share hota hai, aur undo hi use sahi rakhta hai.

Dekho code har call par kitna kam karta hai: bound ke liye ek comparison, phir do-do additions ke saath teen calls. Asli soch state chunne me thi.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har leaf apni value dikhati hai, aur 6 ke barabar do leaves save hoti hain.

[[visual:expression-dry-run]]

### Time complexity kya hai?

Tree me zyada se zyada `1 + 3 + 9 + ... + 3^(n-1)` calls hain, lagbhag `1.5 · 3^(n-1)`, aur har call `O(1)` kaam karti hai, saath me mile expression ko copy karne ke liye `O(n)`. To time complexity har card ke liye `O(3^(n-1))` hai, 9 digits ke liye zyada se zyada 9841 calls, aur bound ke saath kam. 100 cards ke liye ye das laakh se kam calls hain. Python me hamara reference sabse mushkil test par lagbhag second ka dasva hissa leta hai, jabki har text parse karne wala version lagbhag 5 seconds leta hai.

### Space complexity kya hai?

Stack aur ban rahe text ke liye `O(n)`, saath me jawabon ki list, hamare tests me ek card ke zyada se zyada 368.

### Dilchasp observations

- Search ka kram aur output ka kram ek hi cheez hain. Loop ka kram "kuch nahi, `+`, `-`" chunna hi statement ko poora karna hai, bina kisi sorting ke.
- `+0` aur `-0` ek hi value dete hain par alag texts hain, to dono print hote hain. Ginti texts ginti hai, values nahi.
- Number ka sign khud `last` me rehta hai. Isse state chhoti rehti hai: do numbers aur ek position.
- Bound ke bina calls ki ginti sirf digits par nirbhar hai, `T` par nahi. Bound ke saath ek hi card ek target ke liye hazaaron calls aur doosre ke liye 1 call le sakta hai.
- Bound is baat ka use karta hai ki digits ka block ek number ki tarah padhne par apne tukdon ke kisi bhi sum jitna ya usse bada hota hai. Wahi ek inequality ek surakshit aur sasta prune deti hai.

### Humne ise kaise jaancha

Humne search ko `brute.py` ke saath kai chhote random cards par chalaya, aise targets ke saath jo lagte hain, chhote targets, door ke targets, aur kai zeros wali strings. Dono ko theek wahi lines usi kram me print karni chahiye. Galat prune chupchaap jawab gira deta, aur galat kram lines badal deta, to dono tarah ke bug pakde jaate hain. Humne unhi cards par bound on aur off karke calls bhi gini; upar ki table unhi runs se aayi hai.

Zeros tree ka size badalte hain. Akela `0` joda nahi ja sakta, to card `000000000` ke sirf `2^8 = 256` expressions hain, sabki value 0, aur sab print hote hain. Bina zero wale card ke poore 6561 hain.

### Aam galtiyan

- Akele `0` ke baad jod allow karna: `1+05` jaise expressions.
- `last` negative hone par `last · 10 + d` se jodna.
- Ant me `done` ko `T` se milana aur `last` bhool jaana.
- Pehle digit se pehle sign allow karna: `99` ke liye `-99` galti se pahunch me aa jaata.
- Expressions se pehle ginti print karna, ya jawab na hone par kuch bhi print na karna (`0` ki jagah).
- Har text banakar ant me uski value nikaalna: sahi, par Python me bahut dheema.
- Aisa bound jo bhool jaaye ki `last` abhi bhi bada ho sakta hai: ye asli jawab kaat deta hai, jaise card `105` aur `T = 105` par `105`.

### Hamare tests kin edge cases ko jaanchte hain

Ek digit (`T` ke barabar aur barabar nahi); akela digit `0`; ek digit ke saath negative `T`; sabse bada number `999999999`; `T = 10^9` aur `T = -10^9`, jahan koi nahi pahunchta; sabse chhoti value `1-23456789`; beech me zeros (`1005`); nau zeros ka card 256 jawabon ke saath; `0` se shuru hone wali strings; jude numbers se pehle minus sign (`123` ke saath `-22`, `98765` ke saath `-30`); `111111111` ke 30 cards, har ek ke 368 jawab; aur 9 digits ke 100 cards paas, chhote aur door ke targets ke saath.

### Interview follow-ups

- "`*` bhi allow karo." Tab `last` kaafi nahi: `2+3*4` ko multiply karne se pehle `+3` undo karna padta hai. Aakhri **term** rakho aur use multiply karo, isi state ka ek classic vistaar.
- "Sirf expressions gino, 15 digits ke liye." 3^14 lagbhag 4.8 million leaves hain; wahi search C++ me chal jaati hai. Aur digits ke liye, dekho ki position `i` se ginti `done` aur `last` par nirbhar hai, aur dohraaye states dhoondho.
- "Digits ka kram bhi badla ja sakta hai." Tab search ki do parten hain: digits ka ek permutation, pichhle chapter ki tarah, aur uske andar ke gaps. Tree `9!` guna tak badhta hai, to pruning zaroori ho jaati hai.
- "`T` ke sabse paas wala expression print karo." Ab tak ka sabse achha fark rakho, aur wahi bound use karke un branches ko prune karo jo use hara nahi sakti.

**Seekh: dheema aur tez version theek wahi 6561 expressions try karte hain. Tez wala isliye jeetta hai kyunki uski state me value pehle se hai. State aisi chuno ki har step sasta ho, aur phir bound se prune karo.**
