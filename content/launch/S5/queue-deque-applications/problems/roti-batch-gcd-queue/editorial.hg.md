## Samasya

**Batches line me peeche judte hain aur aage se jaate hain. Kisi bhi pal batao: line me ab bhi ruke saare batch sizes ka gcd kya hai? Har command tez honi chahiye.**

```text
Input    Output
8        6
+ 12     12
+ 18     2
?        18
-        8
+ 8
?
-
?
```

Line me `12, 18` ke saath gcd 6 hai. 12 ke jaane aur 8 ke judne ke baad line `18, 8` hai aur gcd 2 hai. 18 ke jaane ke baad sirf `8` bachta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan zaroori sawaal hai: "sawaal kitni baar aate hain, aur line kitni lambi ho sakti hai?" Agar line chhoti hai ya sawaal kam aate hain, to saada loop kaafi hai. Yahan dono bade ho sakte hain, to hume kuch samajhdaar chahiye.

Chalo statement ko uske **key hisson** me todte hain:

- Batches ek **queue** banate hain: peeche judo, aage se jao.
- `-` jaane wale batch ka size print karta hai, ya `EMPTY`.
- `?` **abhi line me maujood sab ka gcd** poochhta hai.
- Khaali line ka gcd **0** hai. Ye niyam `gcd(0, v) = v` se mel khaata hai: 0 gcd ke liye "neutral" value hai.
- `100000` tak commands, `10^9` tak sizes.
- Statement **do stacks se bani queue** maangta hai.

Koi logic likhne se pehle, chalo un functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
void pushBatch(long long x);   // join at the back
long long popBatch();          // oldest batch, or -1 if empty
long long lineGcd();           // gcd of the whole line, 0 if empty
```

Har line abhi nahi pata. Par teen me se do hume pehle se pata hain: lesson ne do stacks se bani queue dikhayi thi, push aur pop ke saath. Naya hissa `lineGcd` hai.

### Input ke baare me sawaal

- Kya line khaali ho tab `-` ya `?` aa sakta hai? **Haan.** `EMPTY` ya `0` print karo.
- Kya ek hi size kai baar aa sakta hai? **Haan.** Isse gcd ke liye kuch nahi badalta.
- Sizes kitne bade hain? **`10^9` tak.** Wo 32 bits me aate hain, aur har gcd sabse bade size se zyada nahi hota.

### Speed ke baare me sawaal

- Line kitni lambi ho sakti hai? **Lagbhag `100000` batches tak.**
- Kitne sawaal ho sakte hain? **Wo bhi lagbhag `100000` tak.**
- To kya har `?` line par chal sakta hai? **Nahi.** `40000` batches ki line aur `60000` sawaal `2.4 · 10^9` gcd steps lenge.

### Khud gcd ke baare me sawaal

- `gcd(0, v)` kya hai? **`v`.** Har number 0 ko baant-ta hai, to 0 aur `v` ke common divisors `v` ke divisors hain.
- `gcd(0, 0)` kya hai? Aam convention se **0**. Khaali line ka jawab yahi hai.
- Kya numbers ka kram maayne rakhta hai? **Nahi.** `gcd(a, b) = gcd(b, a)` aur `gcd(gcd(a, b), c) = gcd(a, gcd(b, c))`.
- Ek gcd kitna tez hai? **Bahut tez**: Euclid ka algorithm `(a, b)` ko `(b, a % b)` se badalta hai jab tak `b` 0 na ho, aur numbers jaldi chhote hote hain, `10^9` tak ke numbers ke liye zyada se zyada lagbhag 45 steps.

### Output ke baare me sawaal

- Kya `+` lines kuch print karti hain? **Nahi.**
- Khaali line par `?` kya print karta hai? **0.**

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
+ 6, + 10, + 15, ?   ->  1
-, ?                 ->  6, then 5
-, ?                 ->  10, then 15
```

**Kyun ye example?** `gcd(6, 10) = 2`, `gcd(10, 15) = 5`, `gcd(6, 15) = 3`, par `gcd(6, 10, 15) = 1`. Batch ke jaane par jawab **badh** sakta hai: 6 ke jaane par 1 se 5. To hum ek number rakh kar use sirf chhota nahi kar sakte.

```text
+ 2, + 3, ?, -, ?, -, ?, -   ->  1, 2, 3, 3, 0, EMPTY
```

**Kyun ye example?** Line poori khaali ho jaati hai. `+ 2, + 3` ke baad gcd 1 hai. Pehla `-` 2 print karta hai, aur line `3` ka gcd 3 hai. Doosra `-` 3 print karta hai, aur khaali line ka gcd 0 hai. Aakhri `-` ko kuch nahi milta: `EMPTY`. Ye dono khaali cases ek saath jaanchta hai.

```text
+ 4, + 6, -, + 9, ?   ->  4, then 3
```

**Kyun ye example?** `-` ke baad batch 6 ab bhi ruka hai, aur 9 uske peeche judta hai. Gcd ko `6` aur `9` dono ko dhakna hai: `gcd(6, 9) = 3`. Two-stack tasveer me 6 out-stack par aur 9 in-stack par baitha hai, to jawab ko dono stacks milane honge.

Haath se chalane ke liye hum pehla sample lenge: usme do pushes, in-stack ko le jaane wala ek pop, out-stack busy hote hue in-stack par ek push, aur ek pop hai jo kuch nahi le jaata.

Kuch observations:

- Numbers ke set ka gcd **unke kram par nirbhar nahi**. `gcd(12, 18, 8)` kisi bhi kram me wahi hai. Saath hi, `gcd(a, b, c) = gcd(gcd(a, b), c)`: hum line ko hisson me baant kar, har hisse ka gcd lekar, mila sakte hain.
- Jab batch **judta** hai, naya jawab aasaan hai: `gcd(old answer, x)`.
- Jab batch **jaata** hai, koi aasaan update nahi. Ye jaanna ki `gcd(12, 18) = 6` hume akele `gcd(18)` ke baare me kuch nahi batata. Gcd ko "undo" nahi kar sakte.
- **Stack** ko aisi koi dikkat nahi. Agar har stack cell "mera aur mere neeche sab ka gcd" rakhe, to top hataane se bas neeche wala cell dikhta hai, jiska rakha gcd ab bhi sahi hai.

Ye chaar baatein hi poora hal hain: stack gcd rakh sakta hai, do stacks se queue ban sakti hai, aur poori line ka gcd dono hisson ka gcd hai.

### Brute force

Sabse seedha idea: ek deque rakho, aur har `?` par poori line par gcd chalao.

```python
g = 0
for x in line:
    g = gcd(g, x)
print(g)
```

Ye sahi hai, aur chhote tests ke liye hamara brute force hai. Par har sawaal `O(n)` gcd steps leta hai. Jis test me `40000` batches rukte hain aur phir `60000` sawaal aate hain, wahan `2.4 · 10^9` gcd steps hain. C++ me bhi ye kai seconds leta hai. Hamare anti tests theek aise hi bane hain, aur wo gcd ko 1 se upar rakhte hain, to gcd 1 par jaldi rukne wala loop bhi nahi bachta.

### Ek lalchane wala shortcut jo fail hota hai

Sums ke liye ek mashhoor chaal hai: chalta total rakho, push par jodo, pop par ghatao. Chalo gcd ke saath wahi try karein:

```text
running = gcd of all pushes so far
on pop:  ???  (there is no "un-gcd")
```

12 aur 18 push karo: running = 6. Ab 12 jaata hai. Sahi jawab 18 hai, par sirf 6 aur 12 se hum 18 wapas nahi pa sakte: `gcd(6, 12) = 6`, aur 6 18 nahi hai. Sums ke liye ghatana chalta hai kyunki har number ka ulta hota hai. Gcd me aisa kuch nahi. Agar hum bas running gcd rakhein aur pops ko ignore karein, to hum hamesha 6 jawab denge, bhale hi line me akela 18 ho.

**Seekh: koi chaal dobara use karne se pehle jaancho ki use kaunsi property chahiye. Prefix sums ko ghatana chahiye; gcd me wo nahi, to hume aisa structure chahiye jise kabhi kuch undo na karna pade.**

### Optimal

**Step 1: aisa stack jo apna gcd jaanta hai.** Har cell me value aur us value aur uske neeche ki har value ka gcd rakho:

```text
push 12:  cell (12, gcd 12)
push 18:  cell (18, gcd(12, 18) = 6)
push 8:   cell (8,  gcd(6, 8) = 2)
```

Poore stack ka gcd **top** cell ka rakha gcd hai. Top cell pop karne se neeche wala cell dikhta hai, jo bache hue ke liye ab bhi sahi gcd rakhta hai. Kuch bhi undo nahi hota; hum bas top dekhna band kar dete hain.

**Step 2: do stacks se queue.** Lesson ki tarah: `in` par push karo; pop ke liye, agar `out` khaali hai, to `in` ka har item `out` par le jao (isse kram ulta hota hai, to sabse purana top par aata hai), phir `out` se pop karo. **Sirf tab le jao jab `out` khaali ho.**

**Step 3: dono stacks ke liye gcd.**

- `in` se hum kabhi akele items pop nahi karte: wo ek move me poora khaali hota hai. To ek chalta number kaafi hai: push par `in_g = gcd(in_g, x)`, aur move ke baad `in_g = 0`.
- `out` se items top se ek-ek karke jaate hain, to use har cell ka gcd chahiye, step 1 ki tarah. Hum ise move karte waqt bharte hain: har le jaaye gaye item ko `gcd(gcd of the cell below, x)` milta hai.

**Step 4: jawab.** Line ka har batch ya to `in` par hai ya `out` par. To line ka gcd `gcd(in_g, gcd stored at the top of out)` hai, jahan khaali hissa 0 gina jaata hai.

```python
def push_batch(x):
    global in_g
    inv.append(x)
    in_g = gcd(in_g, x)


def pop_batch():
    global in_g
    if not outv:
        while inv:
            x = inv.pop()
            g = gcd(outg[-1] if outg else 0, x)
            outv.append(x)
            outg.append(g)
        in_g = 0
    if not outv:
        return -1
    outg.pop()
    return outv.pop()


def line_gcd():
    return gcd(in_g, outg[-1] if outg else 0)
```

Chalo pehle sample par haath se chalate hain, index 0 se:

```text
command  in-stack (bottom..top)  in_g  out-stack (bottom..top) with gcds   printed
+ 12     [12]                    12    []
+ 18     [12, 18]                6     []
?                                                                          gcd(6, 0) = 6
-        move 18: out [18 (18)]; move 12: out [18 (18), 12 (6)]; in_g = 0
         pop 12                  0     [18 (18)]                           12
+ 8      [8]                     8     [18 (18)]
?                                                                          gcd(8, 18) = 2
-        out not empty: no move; pop 18
                                 8     []                                  18
?                                                                          gcd(8, 0) = 8
```

Move dekho. 18 pehle le jaaya jaata hai, to wo `out` ke neeche gcd 18 ke saath baithta hai. Phir 12 `gcd(18, 12) = 6` ke saath top par aata hai. Sabse purana batch, 12, top par hai, jaane ko taiyaar. Uske jaane ke baad neeche wala cell ab bhi 18 kehta hai, jo us taraf sirf 18 wali line ke liye sahi hai.

> **Note:** Do stacks line ko do hisson me baantte hain: **purana** hissa `out` par (sabse purana top par) aur **naya** hissa `in` par (sabse naya top par). Poori line ka gcd dono hisson ka gcd hai. Ye "do aadhon me baanto aur milao" nazariya poori samasya ki chaabi hai, aur ye har us operation ke liye chalta hai jo do hisson ko mila sake, sirf gcd nahi.

Ab doosra sample. Khaali line par `?` `gcd(0, 0) = 0` deta hai, aur `-` ko dono stacks khaali milte hain: `EMPTY`. Phir `+ 1000000000` aur `+ 600000000` `in_g = 200000000` banate hain, to `?` 200000000 print karta hai. `-` dono ko le jaata hai: 600000000 `out` ke neeche gcd 600000000 ke saath, phir 1000000000 top par gcd 200000000 ke saath. Wo 1000000000 pop karta hai. Aakhri `?` `gcd(0, 600000000) = 600000000` deta hai.

Line aur do stacks ko saath-saath banana madad karta hai. Pehle sample me `+ 8` ke baad ka pal lo:

```text
the line, oldest to newest:        18      8
                                   |       |
out-stack (top = oldest):        [18]      |
in-stack  (top = newest):                 [8]

answer = gcd( gcd of out = 18 , gcd of in = 8 ) = 2
```

Line kisi jagah do tukdon me kat-ti hai. Purana tukda `out` par ulta rehta hai, aur naya tukda `in` par. Har tukda apna gcd jaanta hai, aur jawab dono ko jodta hai. Cut kahan hai ye is par nirbhar hai ki aakhri move kab hua, par jawab ko iski parwaah nahi.

**Jawab hamesha sahi kyun hai?** Har command ke baad do baatein sach rehti hain:

1. Line ka har batch theek ek stack par hai, aur `out` (top se neeche) ke baad `in` (neeche se top) line ko sabse purane se sabse naye tak deta hai.
2. `in_g` `in` ki har cheez ka gcd hai, aur har `outg[i]` `outv[0..i]` ka gcd hai.

Push dono ko bachata hai: wo `in` me jodta hai aur `in_g` update karta hai. Bina move ka pop `out` ka top aur uska gcd cell hataata hai; neeche ke cells nahi badalte aur ab bhi sahi hain. Move `in` ko top se neeche le jaata hai, to sabse naya batch `out` ke neeche jaata hai aur sabse purana top par aata hai, aur har naya gcd cell neeche wale cell se nikaala jaata hai. Phir `in` khaali hai aur `in_g = 0` uska gcd hai. Dono baatein sach hon to `gcd(in_g, top of outg)` poori line ka gcd hai.

Ek aur run, do moves ke saath, ye dekhne ke liye ki move sirf tab hota hai jab `out` khaali ho. Commands `+ 30, + 42, -, + 70, + 105, ?, -, -, ?` hain:

```text
command  in (bottom..top)  in_g  out (bottom..top) with gcds      printed
+ 30     [30]              30    []
+ 42     [30, 42]          6     []
-        move: out [42 (42), 30 (6)], in_g = 0; pop 30         30
+ 70     [70]              70    [42 (42)]
+ 105    [70, 105]         35    [42 (42)]
?                                                               gcd(35, 42) = 7
-        out not empty: pop 42                                  42
-        out empty: move: out [105 (105), 70 (35)]; pop 70      70
?                          0     [105 (105)]                    gcd(0, 105) = 105
```

Doosra `-` move **nahi** karta, bhale hi `in` me do batches hain, kyunki 42 ab bhi `out` par ruka hai aur wo dono se purana hai. Sirf teesra `-`, jise `out` khaali milta hai, 70 aur 105 le jaata hai. Aakhri gcd, 105, pehle wale gcd, 7, se bahut bada hai: chhote common factors ke line chhodne par wo badha.

### Galat mod

Ek galat mod jo dekhne layak hai: **har** pop par `in` se `out` le jaana.

```java
// wrong here: no "if (outTop == 0)"
while (inTop > 0) { /* move one item onto out */ }
```

Pehle sample par doosra `-` tab aata hai jab `out` me ab bhi 18 hai aur `in` me 8. Galat code 8 ko 18 ke upar le jaata hai, aur pop 18 ki jagah 8 lautata hai. Gcd ke jawab ab bhi sahi hain, kyunki gcd ko kram ki parwaah nahi, par jaane wala batch galat hai. **Seekh: "sirf tab le jao jab `out` khaali ho" wala niyam hi kram bachata hai. Ye lesson ki two-stack queue wala hi niyam hai, aur aggregate jodne se wo nahi badalta.**

Doosra galat mod upar wale shortcut wala hai: saare pushes ka ek chalta gcd. Ye un tests me paas hota hai jahan batches kabhi nahi jaate, aur jaise hi koi chhota batch line chhodta hai fail ho jaata hai.

Teesra, chupchaap galat mod: le jaaye gaye cell ka gcd neeche wale cell ki jagah `in_g` se nikaalna. Move se pehle `in_g` **poore** `in` ka gcd hai. Agar har le jaaya gaya cell wahi ek value copy kare, to har cell poore purane `in` ka gcd batata hai, apne neeche ke hisse ka nahi. Sabse purane batch ke jaane ke baad agla cell ab bhi purana gcd rakhta hai, jo bahut chhota ho sakta hai. `+ 4, + 6, -, ?` par 4 ke neeche wala cell `gcd = 2` kahega jabki sirf 6 bacha hai, aur `?` 6 ki jagah 2 print karega. Har cell ko **khud ko aur apne neeche wale ko** batana hai, aur kuch nahi.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya push **sirf** `in` aur `in_g` update karta hai? Haan.
- Kya pop items **sirf** tab le jaata hai jab `out` khaali ho? Haan.
- Kya move har naya gcd uske **neeche** wale cell se nikaalta hai, pehle ke liye 0 se? Haan.
- Kya move ke baad `in_g` 0 reset hota hai? Haan, kyunki `in` ab khaali hai.
- Kya pop value ke saath uska gcd cell bhi hataata hai? Haan.
- Kya `?` khaali hisse ko 0 maanta hai? Haan, aur `gcd(0, 0) = 0` khaali line ke liye 0 deta hai.

Languages par kuch notes:

- **C++**: hum loop se apna `gcdOf` likhte hain. `using namespace std` ke saath apne function ka naam kabhi `gcd` mat rakho: wo `std::gcd` se takra sakta hai.
- **Java**: stacks `q` size ke saade `long[]` arrays hain top index ke saath. `ArrayDeque<Long>` bhi chalega, par har number ko box karna dheema hai.
- **Python**: `math.gcd` 0 ko sahi sambhalta hai: `gcd(0, v) = v`.
- **C aur JavaScript**: wahi arrays aur gcd ke liye wahi loop.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam ye sochne me tha ki har stack ko kya yaad rakhna hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: pushes in-stack ka gcd update karte hain, pehla pop dono batches le jaata hai aur har cell ke liye gcd rakhta hai, aur sawaal dono stacks ko milate hain.

[[visual:roti-gcd-dry-run]]

### Time complexity kya hai?

Ek batch ki poori zindagi ke peeche chalo. Wo ek baar `in` par push hota hai (ek gcd), ek baar `out` par jaata hai (ek gcd), aur ek baar pop hota hai. To poore run me har batch ke liye zyada se zyada `3` stack steps aur `2` gcd hain. Har `?` ek aur gcd hai. `10^9` tak ke numbers ka gcd zyada se zyada lagbhag 45 loop steps leta hai (Euclid ke algorithm ko numbers ka lagbhag `log_φ` chahiye), aur aksar bahut kam.

To total `O(q · log V)` hai, jahan `V = 10^9`: Time complexity har command par **amortized** `O(log V)` hai. Ek akela pop dheema ho sakta hai, jab wo ek saath `50000` batches le jaaye, par wo kaam usse pehle ke `50000` pushes ne chuka diya hai.

| version | ek `?` | ek `-` | sabse bura test |
|---|---|---|---|
| deque dobara scan | `O(n)` gcds | `O(1)` | lagbhag `2.4 · 10^9` gcds |
| sirf chalta gcd | `O(1)` | `O(1)` | galat jawab |
| gcds wale do stacks | `O(log V)` | amortized `O(log V)` | lagbhag `3 · 10^5` gcds |

Chalo anti test ko theek gino. Wo `40000` batches push karta hai, sab ek bade number ke multiples, aur phir `60000` sawaal poochhta hai:

- rescan `60000 · 40000 = 2.4 · 10^9` gcd steps karta hai, har ek me kam se kam ek division: C++ me bhi kai seconds;
- do stacks push karte waqt `40000` gcds aur sawaalon ke liye `60000` gcds karte hain, kul lagbhag `10^5` gcds, kuch milliseconds.

Anti test me koi pop hai hi nahi, to yahan move bhi kabhi nahi hota. Wave tests me, jahan line baar-baar bharti aur khaali hoti hai, moves hote hain, aur har batch phir bhi sirf ek baar le jaaya jaata hai.

### Space complexity kya hai?

Dono stacks milkar har batch ek baar rakhte hain, aur `out` har cell ke liye ek extra gcd rakhta hai: `O(q)`.

### Dilchasp observations

- Yahi structure **har** milane ke tareeke ke liye chalta hai jo associative ho: min, max, sum, prime modulo product, bitwise OR, bitwise AND. Sirf milane wala step badalta hai. Min ke liye tum har cell me "ab tak ka sabse chhota" rakhoge. Isiliye ye pattern ek baar seekhne layak hai.
- Sums ke liye do stacks ki zaroorat nahi, kyunki ghatana sum ko undo kar sakta hai. Gcd, min aur max ke liye kuch undo nahi kar sakta, aur do stacks saada raasta hain.
- Line ke andar ka kram gcd ke liye maayne nahi rakhta, phir bhi two-stack kram ka niyam maayne rakhta hai, kyunki `-` ko **sabse purana** batch print karna hai.
- Out-stack ke gcd cells neeche se upar bharte hain, to neeche wala cell ek akeli value rakhta hai aur top cell poore out-stack ka gcd. `?` ke liye sirf top padhna kaafi hai, aur `-` ke liye sirf top se pop karna. Beech ke cells hume sirf "agle top" ki tarah chahiye.
- Batch ke judne par gcd sirf wahi reh sakta hai ya ghat sakta hai, par batch ke jaane par wo **badh** sakta hai. Har cell ka rakha gcd hi use bina dobara gine wapas badhne deta hai.

### Kya "amortized" yahan kaafi hai?

Ek pop saare batches ek saath le ja sakta hai, to ek akeli command hazaaron steps le sakti hai. Kya ye samasya hai? Judge ke liye nahi: sirf kul time ginta hai, aur kul chhota hai. Asli mess counter ke liye bhi theek hota, kyunki kabhi-kabhi kuch milliseconds ki der dhyaan me nahi aati. Par kuch systems me, jaise car ka brake controller, har ek step tez hona chahiye, aur wahan kuch na khiskane wala ring buffer zyada surakshit choice hai. Lesson ne bhi yahi baat kahi thi: amortized `O(1)` ka matlab hai **jod** chhota hai, ye nahi ki har step chhota hai. Jab samasya ya interviewer sabse bure akele step ki parwaah kare, to ye bolo aur uske liye structure chuno.

### Apna code kaise jaancho

Submit karne se pehle ye chhote cases haath se try karo:

- `+ 6, + 10, + 15, ?, -, ?, -, ?`: `1, 6, 5, 10, 15` print hona chahiye.
- `+ 4, + 6, -, + 9, ?`: `4, 3` print hona chahiye: jawab dono stacks milata hai.
- Khaali line par `?` aur `-`: `0` aur `EMPTY`.
- `+ 2, + 3, -, + 4, -, ?`: `2, 3, 4` print hona chahiye. Doosra `-` 4 nahi, 3 print kare: jaancho ki `out` khaali na hone par tumne move nahi kiya.

### Ye asli duniya me kahan dikhta hai

Monitoring systems haal ki window ki readings ka minimum, maximum ya sum rakhte hain: sabse nayi reading judti hai, sabse purani jaati hai, aur dashboard hamesha aggregate poochhta hai. Stream processing libraries theek yahi two-stack chaal use karti hain, kabhi "two-stack aggregation" naam se, kyunki ye har milane wale step ke liye chalti hai aur ise koi ulta nahi chahiye. Contest problems me ye "queue with minimum" ya "queue with gcd" ki tarah aata hai, aur array ki windows wali bahut si problems ki neev hai.

### Aam galtiyan

- `out` khaali na ho tab bhi `in` se `out` le jaana.
- Ek chalta gcd rakhna aur usse kabhi kuch na hataana.
- Move ke baad `in_g` ko 0 reset karna bhoolna.
- Le jaaye gaye cell ka gcd neeche wale cell ki jagah `in_g` se nikaalna.
- Value pop karna par uska gcd cell nahi, jisse rakhe gcds kram se khisak jaate hain.
- `?` ka jawab sirf ek stack se dena.
- Khaali line ke liye 0 ki jagah 1 print karna: statement 0 maangta hai, gcd ki neutral value.

### Code ko ek baar aur padho

Teeno functions ko saath dekho aur dhyaan do ki har ek kitna kam karta hai. `pushBatch` do lines hai. `lineGcd` ek line hai. Saari saavdhani `popBatch` me hai, aur wahan bhi niyam ek vaakya me aa jaata hai: agar `out` khaali hai, to `in` ko usme undel do, gcd cells banate hue; phir top lo. Jab structure itna chhota ho, to use haath se jaanchna aasaan hai, aur ye achcha sanket hai. Agar tumhare version ko bahut se special cases chahiye, jaise `lineGcd` ke andar "dono stacks me items hain" ke liye ek branch aur "sirf `in` me items hain" ke liye doosri, to wo ek niyam dhoondho jo sabko dhak le: yahan wo hai "khaali hissa 0 gina jaata hai".

### Hamare tests kaunse edge cases jaanchte hain

Khaali line par sawaal, ek akela batch, 1 ka batch jo jaane tak gcd ko 1 rakhta hai, ek bada prime, batch ke jaane par badhta gcd, out-stack busy hote hue push, ek test me do moves, bade common factor wali lambi lines, bharne aur khaali hone ki lehrein, aur `40000` ruke batches aur `60000` sawaalon wale anti tests.

### Interview follow-ups

- "Sirf `?` par nahi, har command ke baad gcd print karo." Kuch nahi badalta: `lineGcd` sasta hai, to har command ke baad bulao.
- "Gcd ki jagah minimum batao." Wahi structure: har `out` cell me ab tak ka minimum rakho aur `in` ke liye chalta minimum rakho.
- "`pop_back` bhi allow karo, sabse naya batch jaata hai." Tab do stacks se bana deque chahiye, aur jab ek taraf khaali ho to doosri taraf ko aadha baant kar dono dobara banao. Ye ab bhi har operation par amortized `O(1)` stack steps hai, par tark mushkil hai.
- "Mess ko har push ke baad sirf sabse naye `k` batches ka gcd chahiye." Naya batch push karo, line `k` se lambi ho to sabse purana pop karo, aur poochho. Wahi queue iska jawab deti hai, har step amortized `O(log V)`.

**Seekh: gcd undo nahi ho sakta, par stack ko kabhi undo karna nahi padta: wo bas apna top dekhna band kar deta hai. Aise do stacks queue banate hain, aur poori line ka jawab dono aadhon ka gcd hai.**
