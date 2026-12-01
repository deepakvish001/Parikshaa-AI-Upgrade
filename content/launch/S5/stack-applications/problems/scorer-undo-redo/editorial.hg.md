## Samasya

**Cricket scorer me chaar buttons hain: nayi ball (`run x` ya `out`), `undo` aur `redo`. Nayi ball har wapas li gayi ball ko bhula deti hai. Har button ke baad score `runs/wickets` ki tarah print karo, har button O(1) me.**

```text
Input      Output
8          4/0
run 4      10/0
run 6      10/1
out        10/0
undo       4/0
undo       10/0
redo       11/0
run 1      11/0
redo
```

Do undo wicket aur 6 wapas lete hain. `redo` 6 wapas laata hai. `run 1` nayi ball hai, to wapas liya wicket bhula diya jaata hai, aur aakhri `redo` kuch nahi karta.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Undo aur redo ke liye teen sawaal sab tay karte hain: "jab undo karne ko kuch na ho tab undo kya karta hai?" (kuch nahi), "naye action ke baad redo kya karta hai?" (kuch nahi: wapas liye actions bhula diye jaate hain), aur "kya main lagaatar kai baar undo daba sakta hoon?" (haan, har press ek ball aur peeche jaata hai).

Chalo statement ko uske **key hisson** me todte hain:

- **Score** do numbers hai: runs aur wickets. Dono 0 se shuru hote hain.
- **Nayi ball** score badalti hai, aur wo sabse nayi ball ban jaati hai jise undo wapas le sakta hai.
- `undo` **sabse nayi** abhi gini ja rahi ball wapas leta hai. Phir dabao to usse pehle wali, aur aise hi.
- `redo` **sabse haal me** wapas li gayi ball laata hai. Phir dabao to usse pehle wapas li gayi.
- **Nayi ball har** wapas li gayi ball **bhula deti hai**.
- `run 0` asli ball hai. Ye scoreboard par kuch nahi badalti, par baaki ki tarah undo aur redo ho sakti hai.

Koi logic likhne se pehle, chalo functions ka dhaancha likh lete hain jise hum bharenge:

```cpp
int score = 0, wk = 0;

void newAction(int a);   // a = 0..6 runs, or 7 for a wicket
void undo();
void redo();
```

Har line abhi nahi pata. Par ye pata hai ki score do counters me rehta hai, aur har function unhe ek baar me ek ball se badalta hai.

### Input ke baare me sawaal

- Kya `undo` bilkul pehla button ho sakta hai? **Haan.** Tab kuch nahi hota.
- Kya `redo` tab aa sakta hai jab kuch wapas na liya gaya ho? **Haan.** Kuch nahi hota.
- Kya wickets 10 se upar ja sakte hain? **Haan**, ye practice hai; app bas ginta hai.
- Kitne buttons? **`5 · 10^4` tak.**

### Output ke baare me sawaal

- Kya hum **har** button ke baad print karte hain, us button ke baad bhi jisne kuch nahi kiya? **Haan.**
- Format kya hai? `runs/wickets`, jaise `10/1`.
- Kya score `0/0` se neeche ja sakta hai? **Nahi.** Undo sirf gini gayi balls wapas leta hai.

### "Sabse nayi abhi gini ja rahi ball" asal me kya hai?

Kehna aasaan hai, aur galat samajhna bhi. `run 1, run 2, undo, run 3` ke baad gini ja rahi balls 1 aur 3 hain, isi order me; 2 hamesha ke liye gayi. To sabse nayi gini ja rahi ball 3 hai, aur ab undo 3 wapas leta hai, 2 nahi. "Sabse nayi" ka matlab **abhi gini ja rahi** balls me sabse nayi, us order me jisme wo gini gayi, aur redo hui ball redo ke pal se phir gini hui maani jaati hai. Ye order haath se rakhna theek wahi hai jo stack hamare liye karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
run 2, run 4, undo, redo, undo, undo, redo   ->  2/0 6/0 2/0 6/0 2/0 0/0 2/0
```

**Kyun ye example?** Ek hi ball ka undo aur redo, aage-peeche. Do undo ke baad sab chala jaata hai, aur redo pehle **purani** ball 2 laata hai, kyunki wo sabse baad me wapas li gayi thi.

```text
run 3, undo, out, redo   ->  3/0 0/0 0/1 0/1
```

**Kyun ye example?** 3 wapas liya gaya, phir nayi ball aayi. Redo ko 3 wapas **nahi** laana chahiye. Agar laata, to score me wo 3 dikhta jise scorer ne phenk diya.

```text
run 5, undo, undo, redo, redo   ->  5/0 0/0 0/0 5/0 5/0
```

**Kyun ye example?** Extra presses. Doosre undo aur doosre redo ke paas kaam karne ko kuch nahi, aur unhe kuch nahi badalna chahiye aur crash nahi hona chahiye.

Haath se chalane ke liye hum pehla sample lenge: isme nayi balls, do undo, ek redo, aur ek nayi ball hai jo aage ka raasta saaf kar deti hai.

Kuch observations:

- Undo ko hamesha **sabse nayi** gini ja rahi ball chahiye. Balls jis order me aayi uske ulte order me wapas li jaati hain. Ye **LIFO** hai: gini ja rahi balls ka stack.
- Redo ko hamesha **sabse nayi wapas li gayi** ball chahiye. Phir LIFO: doosra stack.
- Undo ek ball ko pehle stack se doosre par le jaata hai. Redo ek ball wapas le jaata hai. **Balls sirf dono tops ke beech chalti hain.**
- Nayi ball naya bhavishya shuru karti hai. Doosra stack purana bhavishya rakhta hai, to use **khaali** karna hai.

### Brute force

Poori history ek list me rakho, saath me ek pointer `done` ki abhi kitni balls gini ja rahi hain:

- nayi ball: list ko position `done` ke baad kaato, ball jodo, aur `done` aage badhao;
- `undo`: `done` ek kadam peeche (0 se neeche nahi);
- `redo`: `done` ek kadam aage (list ke end ke paar nahi).

Har button ke baad score ke liye pehli `done` balls ko shuru se jodo.

```python
s = sum(a for a in hist[:done] if a >= 0)
w = sum(1 for a in hist[:done] if a < 0)
```

Ye sahi hai, aur chhote tests par stack version ko **jaanchne** ka achha tareeka hai. Par `q` buttons me se har ek ke baad `done` balls jodna har button par `O(q)` aur kul `O(q^2)` leta hai: `5 · 10^4` buttons ke liye lagbhag `10^9` steps.

Dhyan do ki pointer wale idea me do stacks pehle se chhupe hain: list ka gina hua hissa undo stack hai, aur pointer ke baad ka hissa redo stack hai, ulta padha hua. Nayi ball par list kaatna theek "redo stack bhool jao" hai.

### Optimal

Score do counters me rakho, aur balls do stacks me:

- `undo_st`: gini ja rahi balls, sabse nayi top par;
- `redo_st`: wapas li gayi balls, sabse haal wali top par.

Ball ko number `a` ki tarah rakho: runs ke liye `0` se `6`, wicket ke liye `7`. Ball lagaana `a` runs ya ek wicket jodta hai; ulta karna unhe hata deta hai. Phir:

- **Nayi ball** `a`: use lagao, `undo_st` par push karo, aur `redo_st` **khaali** karo.
- **undo**: agar `undo_st` khaali hai, kuch mat karo. Warna `undo_st` se `a` pop karo, ulta karo, aur `redo_st` par push karo.
- **redo**: agar `redo_st` khaali hai, kuch mat karo. Warna `redo_st` se `a` pop karo, lagao, aur `undo_st` par push karo.

```python
def new_action(a):
    global redo_st
    apply(a, 1)
    undo_st.append(a)
    redo_st = []


def undo():
    if not undo_st:
        return
    a = undo_st.pop()
    apply(a, -1)
    redo_st.append(a)


def redo():
    if not redo_st:
        return
    a = redo_st.pop()
    apply(a, 1)
    undo_st.append(a)
```

Yahan `apply(a, sign)` wickets me `sign` jodta hai agar `a` 7 hai, warna runs me `sign * a`. Ek hi function dono dishaayein karta hai, to "lagaana" aur "ulta karna" kabhi asahmat nahi ho sakte.

Chalo pehla sample haath se chalate hain. Padhne ke liye stacks me wicket `W` likha hai, halaanki code 7 rakhta hai.

```text
button   action                           undo_st      redo_st    score
run 4    apply 4, push, clear redo        4            -          4/0
run 6    apply 6, push, clear redo        4 6          -          10/0
out      apply W, push, clear redo        4 6 W        -          10/1
undo     pop W, reverse, push on redo     4 6          W          10/0
undo     pop 6, reverse, push on redo     4            W 6        4/0
redo     pop 6, apply, push on undo       4 6          W          10/0
run 1    apply 1, push, CLEAR redo        4 6 1        -          11/0
redo     redo_st is empty: nothing        4 6 1        -          11/0
```

Aakhri do lines dekho. `run 1` se pehle wicket redo stack par intezaar kar raha tha. Nayi ball ne use saaf kar diya. Us saaf ke bina aakhri redo wicket pop karta aur `11/1` print karta, ek aisa wicket jise scorer ne jaan-boojh kar wapas liya aur phir aage badh gaya.

Aur doosra sample, jo khaali cases aur dot ball jaanchta hai:

```text
button   undo_st   redo_st   score
undo     -         -         0/0      nothing to undo
redo     -         -         0/0      nothing to redo
run 0    0         -         0/0      a dot ball is still a ball
run 2    0 2       -         2/0
undo     0         2         0/0
undo     -         2 0       0/0      the dot ball is taken back
undo     -         2 0       0/0      nothing left
redo     0         2         0/0      the dot ball comes back first
redo     0 2       -         2/0
redo     0 2       -         2/0      nothing left
```

Yahan das me se saat lines par score `0/0` hai, par **stacks** lagbhag har baar alag hain. Isiliye akela output state nahi batata, aur isiliye tests aise bahut cases rakhte hain.

#### Do stacks hamesha sahi kyun hain

Innings ki poori kahaani ko balls ki ek line socho, "gini ja rahi" aur "wapas li gayi" ke beech ek marker ke saath. Undo stack marker se pehle ka hissa hai, sabse purani neeche; redo stack marker ke baad ka hissa hai, marker ke sabse paas wali ball top par. Undo marker ko ek ball baayen le jaata hai: uske theek baayen wali ball `undo_st` ka top hai, aur wo `redo_st` ka top ban jaati hai. Redo marker ko ek ball daayen le jaata hai, ulta. Nayi ball marker ke daayen ka sab kuch phenk deti hai aur marker par ball jod deti hai. Har button is tasveer ko sach rakhta hai, to dono tops hamesha wahi balls hain jo undo aur redo ko chahiye.

#### Pehla sample marker wali line ki tarah

Yahi run balls ki ek line ki tarah, "gini ja rahi" aur "wapas li gayi" ke beech marker `|` ke saath:

```text
after run 4, run 6, out    4 6 W |
after undo                 4 6 | W
after undo                 4 | 6 W
after redo                 4 6 | W
after run 1                4 6 1 |          (W is thrown away)
after redo                 4 6 1 |          (nothing right of the marker)
```

Marker ke baayen `undo_st` hai, neeche se padha hua. Marker ke daayen `redo_st` hai, top se padha hua. Har button ya to marker ko ek ball hilaata hai ya line ko marker par kaat kar ek ball jodta hai. Ek baar ye tasveer dikh jaaye, to teeno niyam khud likh jaate hain.

#### Brute force se milaana

List aur pointer wala brute force dheema hai, par us par bharosa aasaan hai, kyunki wo upar ki tasveer ko seedha maanta hai. Achhi aadat hai dono ko kuch sau random chhote tests par chalana aur outputs milaana. Agar kabhi fark aaye, to us button par stacks ko list aur pointer ke bagal me print karo; galti lagbhag hamesha us pal me hoti hai jab redo stack saaf hota hai, ya aise redo me jo wapas push karna bhool jaata hai.

### Galat mod jo dekhne layak hain

**Redo stack saaf na karna.** Baaki sab chalta hai, aur zyadatar saadhe tests pass hote hain. Ye sirf "undo, phir nayi ball, phir redo" pattern par fail hota hai, jo phenke gaye bhavishya ki ball wapas le aata hai. Pehle sample me ye end me `11/1` print karta hai. **Seekh: naya action nayi shaakha shuru karta hai. Purana redo stack purani shaakha ka hai.**

**Redo jo undo stack par wapas push nahi karta.** Ball phir gini jaati hai, par undo ko iska pata nahi. Agla undo tab ek **purani** ball wapas leta hai, aur redo hui ball kabhi wapas nahi li ja sakti. `run 2, run 4, undo, redo, undo` me aakhri undo ko redo hua 4 wapas lena chahiye aur `2/0` dikhana chahiye. Is version ke undo stack par abhi bhi sirf 2 hai, to wo 2 wapas leta hai aur `4/0` dikhata hai. **Seekh: undo aur redo ek doosre ka theek aaina hone chahiye: har ek ek stack se pop karta hai aur doosre par push.**

**Khaali stack pop karna.** Pehla button `undo` ho sakta hai. C++ me khaali `vector` par `back()` ya `pop_back()` **undefined behaviour** hai; Java me `ArrayDeque.pop()` `NoSuchElementException` phenkta hai. **Seekh: undo aur redo dono me pehle `empty()` check karo.**

> **Note:** Asli editor har action me hamare ek number se zyada rakhta hai: jaise hataya gaya text ka tukda save karna padta hai taaki undo use wapas rakh sake. Niyam wahi hai: har action me **khud ko ulta karne layak** jaankari honi chahiye. Hamari balls aasaan hain kyunki ball ke runs aur wicket sirf ball se pata chal jaate hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya nayi ball redo stack **saaf** karti hai? Haan.
- Kya undo aur redo dono pehle **khaali** check karte hain? Haan.
- Kya redo undo stack par **wapas push** karta hai? Haan.
- Kya `run 0` baaki ball ki tarah undo stack par jaata hai? Haan.
- Kya hum **har** button ke baad score print karte hain? Haan.

C++ me stacks `vector<int>` hain, aur `clear()` redo stack khaali karta hai. Java aur C me ye size `uz` aur `rz` wale saadhe `int` arrays hain; redo stack saaf karna bas `rz = 0` hai. Python aur JavaScript me hum purani list ki jagah nayi khaali list rakhte hain. Teeno tareeke O(1) hain (ya, ints par `vector::clear` ke liye, kaafi saste: har element ek baar push hua tha).

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam ye sochne me tha ki har button kaunsa stack chhoota hai, aur kis order me.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain: balls dono stacks ke beech chalti hain, aur nayi ball redo stack khaali karti hai.

[[visual:nets-undo-dry-run]]

### Time complexity kya hai?

Har button kuch tay pushes, pops aur jod karta hai. Redo stack saaf karna ek saath kai balls gira sakta hai, par har ball redo stack par ek undo se push hui thi, to saare clears milkar zyada se zyada undo ki ginti jitna kharcha karte hain. Kul Time complexity `O(q)` hai, ausatan har button `O(1)`.

### Space complexity kya hai?

Har nayi ball do stacks me se theek ek par hai, ya bhula di gayi. To dono stacks milkar zyada se zyada `q` balls rakhte hain: `O(q)`.

### Dilchasp observations

- Kisi bhi pal `len(undo_st) + len(redo_st)` hamari tasveer ki abhi ki "balls ki line" ki lambai hai.
- Score sirf `undo_st` ko jod kar bhi nikal sakta hai. Hum counters rakhte hain taaki kabhi jodna na pade.
- `run 0` scoreboard par dikhta nahi par undo ko bahut dikhta hai. Dot balls wale tests un solutions ko pakadte hain jo "khaali" actions chhod dete hain.
- Same runs wali do balls phir bhi do alag balls hain. Hamare stacks values rakhte hain, jo yahan kaafi hai, kyunki ek 4 ko ulta karna kisi bhi doosre 4 jaisa hai.
- Redo stack sirf undo se bharta hai. To agar kisi test me undo hai hi nahi, redo stack khaali rehta hai aur har redo pichhli line wala score print karta hai.

### Kisi bhi output par jaldi sanity check

Do baatein jawab ko nazar se jaanchne deti hain. Pehli, ek line apni pichhli line se sirf ek ball ka fark rakh sakti hai: zyada se zyada 6 runs, ya theek ek wicket, upar ya neeche. Doosri, agar `run` ya `out` button ke theek baad `redo` aaye, to use wahi score phir print karna chahiye. Agar tumhare output par koi bhi baat galat ho, to redo stack ka saaf hona aur har badlaav ka size dekho.

### Aam galtiyan

- Nayi ball par redo stack saaf na karna.
- **Undo** par bhi redo stack saaf karna: tab redo ke paas kabhi kuch nahi hota.
- Redo jo undo stack par wapas push nahi karta.
- Khaali stack par undo ya redo.
- `run 0` ko "koi ball nahi" maan kar push na karna.
- Har button ke baad ki jagah sirf score badalne par print karna.

### Tests har galat idea ko kaise pakadte hain

- `branch` tests "balls, kuch undo, ek nayi ball, kuch redo" dohraate hain: jo redo stack saaf nahi hota wo wahan purani balls wapas laata hai.
- `zigzag` tests sab kuch aur zyada undo karte hain, sab kuch aur zyada redo, phir dobara undo: jo redo wapas push nahi karta wo us aakhri undo par fail hota hai, aur bina check wala undo extra presses par crash hota hai.
- Minimal tests `undo` aur `redo` se shuru hote hain.

### Hamare tests kaunse edge cases jaanchte hain

Kuch na hone par undo aur redo, ek wicket jo wapas liya gaya, poori aage-peeche ki sair, extra undo aur redo, sirf wickets, dot balls, clear se pehle aur baad same runs, lagbhag sirf nayi balls wale `5 · 10^4` buttons, aur lambe zigzags.

### Interview follow-ups

- "Undo ko aakhri 100 balls tak seemit karo." Undo stack deque ban jaata hai: ek end par push, doosre se sabse purani hatao.
- "Poori redo list dikhao." Ye bas `redo_st` hai, top se neeche padha hua.
- "Aakhri `k` balls ek saath undo karo." Undo `k` baar dohrao; ye `O(k)` hai, aur undo stack khatam ho jaaye to pehle ruk jaata hai.
- "Kai shaakhaayein support karo (undo, nayi ball, phir purani shaakha par wapas jao)." Iske liye do stacks ki jagah states ka tree chahiye; editors ise undo tree kehte hain.

**Reflection: undo aur redo do features lagte hain, par wo actions ki ek line hain jisme ek marker hai. Do stacks us line ke do hisse hain, aur har button marker ko ek jagah hilaata hai ya line ko wahan kaatta hai.**
