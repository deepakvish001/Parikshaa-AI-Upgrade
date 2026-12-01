## Samasya

**Brackets ki ek line boxes batati hai: `()` ek khaali box hai jiski keemat 1 hai, bagal-bagal ke boxes jodte hain, aur jis box ke andar cheezein hain wo andar ki keemat ka double hai. Kul keemat modulo `1000000007` print karo. Ise `boxValue(s)` ke roop me likho.**

```text
Input        Output
(()(()))     6
```

Bade box me `()` (keemat 1) aur `(())` (keemat `2 · 1 = 2`) hain. Uske andar ki keemat 3 hai, to bada box `2 · 3 = 6` ka hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal sab kuch tay karte hain: "boxes kitne gehre ja sakte hain?" (ye tay karta hai recursion ya nahi) aur "keemat kitni badi ho sakti hai?" (ye modulo aur types tay karta hai).

Chalo statement ko uske **key hisson** me todte hain:

- Input `(` aur `)` ki ek **balanced** string hai: har box khulta aur band hota hai.
- **Khaali** box `()` ki keemat **1** hai.
- **Bagal-bagal** ke boxes **jodte** hain.
- Jis box ke andar kuch hai wo andar ka **double** hai.
- Jawab **modulo `1000000007`** print hota hai.
- String me **400000** characters ho sakte hain, aur boxes **200000** gehre nest ho sakte hain.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long boxValue(const string& s) {
    // returns the total value of the row s, modulo 1000000007
}
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki input ek string hai, output ek number hai, aur niyam "andar" aur "bagal-bagal" ki baat karte hain: dhaancha **nested** hai.

### Input ke baare me sawaal

- Kya string hamesha balanced hai? **Haan.** Hume ise jaanchna nahi hai.
- Kya sabse bahar ke level par kai boxes ho sakte hain? **Haan**, jaise `()()()`. Wo table par bagal-bagal hain, to jodte hain.
- Kya ek box me kai boxes ho sakte hain? **Haan**, jaise `(()())`, jiske andar ki keemat `1 + 1 = 2` hai, to box 4 ka hai.
- Kya koi aur characters hain, jaise spaces ya letters? **Nahi**, ek line par sirf `(` aur `)`.
- Kitna gehra ja sakta hai? **200000** boxes, ek ke andar ek, jab string pehle saare `(` aur phir saare `)` ho.

### Keemat ke baare me sawaal

- Kya keemat bahut badi ho sakti hai? **Haan.** Depth `d` ka nest `2^(d−1)` ka hai. `d = 200000` par ye lagbhag 60000 digits ka number hai.
- Kya `long long` use rakh sakta hai? **Nahi.** `2^63` par hi overflow ho jaata hai. To hum chalte-chalte modulo `1000000007` remainder lete hain. Jod aur double dono remainders ke saath theek chalte hain: `(a + b) mod M` aur `(2a) mod M` ko `a mod M` aur `b mod M` se nikaala ja sakta hai.
- Kya koi beech ki value `2 · M` se badi hai? **Nahi**, agar har step ke baad ghatayein. `2 · 1000000006` lagbhag `2 · 10^9` hai, jo 64-bit integer me aaram se aata hai (aur JavaScript `Number` me bhi).

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? Ye ek positive number ka remainder hai, to siddhant me koi keemat `1000000007` ka multiple ho sakti hai. Hamare tests me ye bahut kam sambhav hai, par code ko "remainder 0" ko "khaali box" nahi samajhna chahiye. Ise yaad rakho; ye tay karta hai ki hum khaali box kaise pehchaanenge.

> **Note:** "Gehra nesting" is samasya ka jaal hai. Niyam recursive hain, to recursive function swabhavik lagta hai. Par 200000 calls gehri recursion C++ (lagbhag 8 MB), Java (aksar lagbhag 512 KB se 1 MB), Python (default limit 1000 frames) aur JavaScript me default stack ko overflow kar deti hai. Substrings par recursion dheemi bhi hai. Hume ek loop aur ek apna stack chahiye.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
()()()   ->   1 + 1 + 1 = 3
```

**Kyun ye example?** Sirf "bagal-bagal" wala niyam. Koi box doosre ke andar nahi.

```text
((()))   ->   innermost 1, middle 2 · 1 = 2, outer 2 · 2 = 4
```

**Kyun ye example?** Sirf "andar" wala niyam. Har level double karta hai, to depth 3 `2^2 = 4` deti hai.

```text
()(())((()))   ->   1 + 2 + 4 = 7
```

**Kyun ye example?** Dono niyam saath me, table par teen alag nest. Achha check ki "bagal-bagal" har level par hota hai, table samet.

Haath se chalane ke liye hum pehla sample `(()(()))` lenge: isme ek box ke andar khaali box hai, ek gehre box ke bagal me.

Kuch observations:

- Jab hum ek `)` padhte hain, to jo box band hota hai wo **sabse haal me khula** box hai jo abhi bhi khula hai. Yahi stack ki khaasiyat hai: aakhir me khula, pehle band.
- Us pal hume uske andar ka sab pata hai, to hum uski keemat nikaal sakte hain.
- Phir uski keemat uske aas-paas wale box me **jodni** hai, jo abhi khula hai, aur ab sabse haal ka khula box hai.
- To hume har khule box ke liye uske andar mile boxes ki keematon ka ek **chalta total** chahiye. Aur table (sabse bahar ka level) ke liye ek aur chalta total.

Pehle sample ko ek baar tree ki tarah banana madad karta hai. Har box ek node hai, aur uske theek andar ke boxes uske bachche hain; table root hai:

```text
table
└── big box            2 · (1 + 2) = 6
    ├── A  ()          1
    └── B  (())        2 · 1 = 2
        └── C  ()      1
```

Ek node ki keemat ko pehle uske bachchon ki keemat chahiye: ye **neeche se upar** nikalti hai. Recursive function is tree ko upar se neeche chalta hai aur wapas aate waqt jodta hai. String, baayen se daayen padhi jaaye, to har node ka band hone wala bracket uske saare bachchon ke band hone ke baad hi aata hai. To ek baayen-se-daayen pass nodes ko theek usi neeche-se-upar kram me milta hai jo hume chahiye, aur ek stack un nodes ko rakhta hai jinke bachche abhi ikatthe ho rahe hain. Hum tree kabhi nahi banate; brackets hi tree hain.

### Kaunsa tool aur kyun

Shabd "andar" aur "jo box band hota hai wo aakhri khula hua hai" **stack** ka clue hain, wahi tool jo balanced brackets jaanchta hai. Yahan stack sirf ye yaad nahi rakhta **ki** box khula hai; har entry us box ka ek **chalta total** bhi rakhti hai. Jab box band hota hai, uska total pop hota hai, box ki keemat banta hai, aur neeche wali entry me jud jaata hai. Ye "stack se expressions" wala pattern hai: brackets ek tree banate hain, aur stack tree banaye ya recursion kiye bina neeche se upar hisaab karne deta hai. Size ka clue bhi yahi kehta hai: 400000 characters matlab ek pass, aur 200000 levels matlab recursion nahi.

### Brute force

Niyam ek recursive function jaise padhe jaate hain. Brackets gin kar row ko top-level boxes me todo, aur har box ki keemat uske andar se nikaalo:

```python
def value(s, lo, hi):          # value of the row s[lo:hi]
    total = 0
    i = lo
    while i < hi:
        find j, the bracket that closes s[i], by counting depth
        if j == i + 1:
            total += 1                         # empty box
        else:
            total += 2 * value(s, i + 1, j)    # box with things inside
        i = j + 1
    return total
```

Ye sahi hai, aur exact Python integers aur ant me `% M` ke saath ye chhoti strings ke liye hamara `brute.py` hai.

Bade input par do cheezein bigadti hain:

1. **Samay.** `j` dhoondhna poora box scan karta hai. Gehre nest `((((...))))` ke liye bahar ki call saare `n` characters scan karti hai, agli call `n − 2`, phir `n − 4`, aur aage. Ye lagbhag `n^2 / 4` steps hain: `n = 400000` ke liye `4 · 10^10`. Bahut dheema.
2. **Depth.** Calls 200000 gehri jaati hain. C++ me ye aksar stack overflow hai; Python me shuru karne ke liye hi badhi recursion limit aur bade stack wala thread chahiye.

Chalo ek chhote gehre nest `((((()))))` par, `n = 10` ke saath, scan ka kharcha dekhte hain:

```text
value(0, 10): scan from 0 to find the close of s[0]: 10 characters
  value(1, 9): scan 8 characters
    value(2, 8): scan 6 characters
      value(3, 7): scan 4 characters
        value(4, 6): scan 2 characters, empty box: 1
total scanned: 10 + 8 + 6 + 4 + 2 = 30
```

`n` characters ke liye kul `n + (n − 2) + (n − 4) + ... ≈ n^2 / 4` hai. `n` double karo to ye chaar guna dheema. Stack wala hal har character theek ek baar padhta hai.

### Optimal

String ek baar baayen se daayen padho, chalte totals ke stack `st` ke saath. `st = [0]` se shuru karo: table, jis par abhi kuch nahi.

- `(` par: ek box khulta hai. `0` push karo: naye box me abhi kuch nahi.
- `)` par: ek box band hota hai. Uska total `inside` pop karo.
  - Agar pichhla character `(` hai, to box **khaali** hai: keemat 1.
  - Warna keemat `2 · inside` (modulo `M`).
  - Keemat ko naye top (aas-paas wala box, ya table) me jodo, modulo `M`.

Ant me stack wapas ek entry par aa jaata hai, table, aur wahi jawab hai.

```python
st = [0]
for i, ch in enumerate(s):
    if ch == "(":
        st.append(0)
    else:
        inside = st.pop()
        if s[i - 1] == "(":
            val = 1
        else:
            val = 2 * inside % MOD
        st[-1] = (st[-1] + val) % MOD
return st[0]
```

Chalo ise pehle sample `(()(()))` par haath se chalate hain, characters 0 se gine. Stack neeche se upar likha hai; neeche table hai.

```text
i  ch  action                                   stack after
0  (   open the big box                         [0, 0]
1  (   open box A                               [0, 0, 0]
2  )   A closes, previous is (: empty, val 1    [0, 1]
3  (   open box B                               [0, 1, 0]
4  (   open box C                               [0, 1, 0, 0]
5  )   C closes, empty, val 1, add to B         [0, 1, 1]
6  )   B closes, inside 1, val 2, add to big    [0, 3]
7  )   big closes, inside 3, val 6, add        [6]
```

Jawab `st[0] = 6` hai. Dekho kaise stack har pal theek un boxes ki list hai jo khule hain, plus neeche table, aur har entry jaanti hai ki uske andar ab tak kitna mila.

Ek aur, `()(())((()))`, table par teen nest bagal-bagal:

```text
i   ch  stack after       note
0   (   [0, 0]
1   )   [1]               empty box on the table: +1
2   (   [1, 0]
3   (   [1, 0, 0]
4   )   [1, 1]            empty box: +1 to its box
5   )   [3]               that box is 2 · 1 = 2: table 1 + 2
6   (   [3, 0]
7   (   [3, 0, 0]
8   (   [3, 0, 0, 0]
9   )   [3, 0, 1]
10  )   [3, 2]
11  )   [7]               2 · 2 = 4: table 3 + 4
```

Table wali entry `1 + 2 + 4 = 7` ikattha karti hai. "Bagal-bagal" wala niyam bas neeche wali entry me jodna hai, har level par, table samet.

### Stack sahi kyun hai

Ye raha invariant, wo baat jo har character ke baad sach rehti hai: **stack me table ke liye ek entry aur abhi khule har box ke liye ek entry hai, bahar se andar ki taraf, aur har entry (modulo `M`) ab tak uske theek andar baithe band boxes ki kul keemat ke barabar hai.**

- Shuru me kuch khula nahi aur kuch band nahi: `[0]`. Sach.
- `(` par ek naya box khulta hai jiske andar abhi koi band box nahi: hum `0` push karte hain. Baaki entries nahi badalti. Sach.
- `)` par sabse andar ka khula box band hota hai. Uski entry uske theek andar ke boxes ka total hai, jo uska saara saamaan hai, kyunki uske andar ka har box pehle hi band ho chuka (string balanced hai). To uski keemat 1 hai agar wo saamaan khaali hai, aur warna total ka double, theek niyamon jaisa. Wo box agli entry ke theek andar ka band box hai, to hum uski keemat wahan jodte hain. Phir se sach.

Ant me har box band hai, sirf table bachti hai, aur uski entry table par theek rakhe boxes ki kul keemat hai, jo jawab hai.

Ab doosra sample: ek nest me 40 boxes, phir unke bagal me ek khaali box. Sabse andar ka box khaali hai aur 1 deta hai. Uske aas-paas ke 39 boxes me se har ek keemat double karta hai: `2^39 = 549755813888`. Har double par remainder lene se numbers `2 · 10^9` se neeche rehte hain, aur ant me nest table me `549755813888 mod 1000000007 = 755810045` jodta hai. Bagal ka khaali box 1 jodta hai. Jawab: `755810046`.

Chalo wo remainder haath se jaanchte hain: `1000000007 · 549 = 549000003843`, aur `549755813888 − 549000003843 = 755810045`. Program ko number `2^39` khud kabhi nahi chahiye, sirf raaste ke remainders; depth 70 par to 64-bit variable exact value rakh bhi nahi sakta.

> **Note:** Hum "khaali" **pichhle character** ko dekh kar tay karte hain, `inside == 0` jaanch kar nahi. Kyunki hum sirf remainders rakhte hain, siddhant me andar cheezon wale box ka `inside ≡ 0 (mod M)` ho sakta hai, aur tab `inside == 0` wala check use khaali samajh kar 0 ki jagah 1 dega. Pichhle character wala test bilkul sateek hai aur kuch kharcha nahi: `()` khaali hai, aur brackets ke beech kuch bhi aur ho to nahi.

Ek galat mod jo dekhne layak hai: "box apne saamaan me 1 jodta hai (khud box)". Ye niyam `(()) = 2` kismat se deta hai (andar 1, plus 1), to sabse chhote test par sahi lagta hai. Par `(()()) = 3` aata hai `4` ki jagah, aur pehla sample 6 ki jagah 4 deta hai. **Seekh: niyam ko aise case par test karo jahan do alag niyam alag jawab dein, us case par nahi jahan wo sanyog se mel kha jaayein.**

Doosra galat mod: "Python aur Java me bade numbers hain, to exact nikaalo aur ant me `% M` lo". Java me `long` 63 doubling ke baad chupchaap overflow karta hai: depth 68 ka nest pehle hi kachra print karta hai. Python me exact number sahi hai par hazaaron digits ka hai, aur har jod uski lambai jitna samay leta hai. **Seekh: jab statement "modulo" kahe, to har step ke baad ghatao.**

Teesra galat mod chalaak hai: "keemat khaali boxes par `2^depth` ka jod hai". Ye sach hai agar `depth` khaali box ke **aas-paas** ke boxes gine, khud ko nahi: table par rakha khaali box depth 0 par hai aur `2^0 = 1` ka hai. Agar `depth` khud box ko gine, to har term double hota hai, aur jawab bhi. **Seekh: kisi formula ko pehle base case par jaancho: `()` ko 1 dena chahiye.**

Wo teesra idea asal me ek achha doosra hal hai. Dekhte hain ye sahi kyun hai: har double ek aise box se aata hai jo khaali box ko gherta hai, to jis khaali box ke aas-paas `d` boxes hain wo total me `2^d` ke factor se gina jaata hai. Aur jod wala niyam total ko theek in hisson ka jod banata hai. Ek chalte `depth` counter aur modulo `M` 2 ki powers ke saath (ek chalti power ko double karke, ya `pow(2, d, M)`), ye bhi `O(n)` hai.

```python
depth, total = 0, 0
for i, ch in enumerate(s):
    if ch == "(":
        depth += 1
    else:
        if s[i - 1] == "(":
            total = (total + pow(2, depth - 1, MOD)) % MOD
        depth -= 1
```

Pehle sample me khaali boxes jagah 1–2 par hain (unke aas-paas ek box, `depth − 1 = 1`, keemat 2) aur 4–5 par (aas-paas do boxes, keemat 4): `2 + 4 = 6`. Wahi jawab. Yahan stack wala version seekhne layak hai, kyunki wo un niyamon par bhi chalta hai jo powers ka seedha jod nahi hain, jaise alag kism ke brackets ke liye alag multipliers.

Chautha, chhota galat mod: stack **khaali** se shuru karna, kyunki "stack khule boxes rakhta hai, aur shuru me koi box khula nahi". Tab `()` ka aakhri `)` akeli entry pop karta hai aur uski keemat jodne ki koi jagah nahi: Python me khaali list par `st[-1]` error deta hai, C++ me khaali vector par `st.back()` undefined hai. **Seekh: sabse bahar ke level (table) ko bhi apni entry chahiye, bilkul har box ki tarah.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya stack table ke liye **ek** entry se shuru hota hai? Haan, `[0]`.
- Kya "khaali" **pichhle character** ke `(` hone se tay hota hai? Haan.
- Kya `% M` double ke baad **aur** jod ke baad liya jaata hai? Haan.
- Kya types `2 · (M − 1) + (M − 1)` ke liye kaafi bade hain? Ye lagbhag `3 · 10^9` hai: C++, C aur Java me `long long` / `long`. JavaScript me `Number` `2^53` tak sateek hai, zaroorat se kahin zyada.
- Kya **koi recursion nahi** hai? Haan: depth 200000 surakshit hai kyunki stack hamara apna array hai.
- Kya code `s[i − 1]` sirf tab padhta hai jab `s[i]` `)` ho? Haan, aur tab `i ≥ 1` hamesha sach hai, kyunki balanced string kabhi `)` se shuru nahi hoti.

[[code-tabs]]

Languages ke notes:

- **Java** stack ke liye `n / 2 + 2` size ka `long[]` aur ek index `top` use karta hai, `ArrayDeque<Long>` ki jagah, jo har number ko box karta. Input ek lambi line hai; `In` class use bade buffer se padhti hai. 400000 characters ke saath line ek baar padh kar `charAt` se chalna tez hai; har character ke liye naya `String` banana nahi hota.
- **C** string ko 400005 characters ke static array me aur stack ko `n / 2 + 2` numbers ke ek `malloc` me rakhta hai.
- **C++** `push_back` / `pop_back` ke saath `vector<long long>` use karta hai; `st.back()` top hai.
- **Python** aur **JavaScript** lists use karte hain; `st[-1]` aur `st[st.length - 1]` top hain.

Kyun na bas recursion limit badha kar recursive brute force rakh lein? Ye raha ki har language default se 200000 nested calls ke saath kya karti hai:

```text
C++ / C     about 8 MB of stack: often a crash (segmentation fault) somewhere above 10^5 frames
Java        about 512 KB to 1 MB on many judges: StackOverflowError far earlier
Python      limit 1000 frames: RecursionError, and raising it can crash the interpreter
JavaScript  about 10^4 frames: RangeError: Maximum call stack size exceeded
```

Tum har ek ka jugaad kar sakte ho (Java aur Python me bade stack wala thread), aur S5 dikhata hai kaise. Par yahan recursion `O(n^2)` bhi hai, to jugaad sirf aadhi samasya theek karta hai. Apne stack wala loop dono theek karta hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har `(` ek naya chalta total push karta hai, aur har `)` ek pop karta hai, use box ki keemat banata hai aur aas-paas wale box me jodta hai.

[[visual:gift-box-dry-run]]

### Time complexity kya hai?

Har character ek baar padha jaata hai aur `O(1)` kaam karta hai: ek push, ya ek pop ke saath ek guna, ek jod aur do remainders. To Time complexity `O(n)` hai: 400000 steps, har language me turant. Ise recursive brute force ke gehre nest par `n^2 / 4 = 4 · 10^10` character reads se milao: fark kisi constant ka nahi, palak jhapakne aur kai minuton ka fark hai.

### Space complexity kya hai?

Stack me har khule box ki ek entry plus table: zyada se zyada `depth + 1 ≤ 200001` numbers, `O(depth)`, jo worst case me `O(n)` hai. Ye 64-bit numbers ka lagbhag 1.6 MB hai, memory limit se bahut neeche. Wahi depth recursion ke roop me 200001 call frames maangti, har ek me return address, saved registers aur local variables: kai guna zyada memory, aur bade heap ki jagah chhote system stack par.

### Dilchasp observations

- Kisi bhi pal stack khule boxes ki tasveer hai, table (neeche) se sabse andar (upar) tak. Ye wahi stack hai jo recursive hal use karta, par yahan ye hamara apna array hai, to uski depth sirf memory se seemit hai.
- Keemat ka ek seedha roop hai: khaali boxes par `2^d` ka jod, jahan `d` us khaali box ke aas-paas ke boxes ki ginti hai. To keemat hamesha 2 ki powers ka jod hai, aur jin do strings me khaali-box depths ka multiset same hai unki keemat same hai, chahe shakal kuch bhi ho.
- Di gayi lambai `n` ke liye sabse badi keemat ek gehra nest hai (`2^(n/2 − 1)`), aur sabse chhoti ek seedhi row (`n / 2`).
- Box ki keematein hamesha 2 ki powers ya unke jod hain, to remainder se pehle har keemat ek positive integer hai, aur jawab tabhi 0 hai jab exact keemat `1000000007` ka multiple ho. Kyunki `1000000007` odd hai, ek shuddh nest `2^(d−1)` kabhi uska multiple nahi, to uska remainder kabhi 0 nahi.
- Pichhle character se "khaali" jaanchna string ke bilkul pehle `)` par bhi chalta hai, kyunki balanced string ka pehla character hamesha `(` hai, to jab bhi `s[i]` `)` hai, `s[i − 1]` maujood hai.

### Aam galtiyan

- `2 · A` ki jagah `(A) = A + 1`.
- Remainder sirf ant me lena: C++ aur Java me overflow, Python me dheemapan.
- Khaali box ke test ke liye `inside == 0`: galat jab non-empty andar ka remainder 0 ho.
- Recursion: depth 200000 par stack overflow, aur `O(n^2)` agar har call apna matching bracket scan kare.
- Stack khaali se shuru karna (table ki entry nahi): aakhri `)` ke paas keemat jodne ki jagah nahi.

### Ek jaldi stress test

2 se 24 lambai ki random balanced strings banao (ek random walk jo 0 se neeche nahi jaata aur 0 par khatam hota hai), aur stack wale hal ko `brute.py` se milao, jo exact Python integers use karta hai. Haath se khaas shakalein jodo: `()()...()`, `((((...))))`, aur ek "comb" `(()(()(()...)))`, jahan har level me ek khaali box aur agla level hai. Bade inputs ke liye stack wale hal ko "`2^depth` ka jod" wale hal se milao: do alag sahi idea jo 400000 characters par mel khaayein achha saboot hain.

### Tests har galat hal ko kaise pakadte hain

- **`2 · A` ki jagah `A + 1`:** pehla sample turant fail (6 ki jagah 4), aur har wo test jisme ek box ke andar do boxes hain.
- **Ant tak remainder nahi:** jab tak sabse gehra nest 64 levels se neeche hai tab tak sahi; 68 levels wale edge test, gehre boundary test aur bade random tests par galat.
- **Depth me box khud gina:** har jawab theek double. Ye `()` par bhi fail hota hai.
- **Substrings par recursion:** chhote tests par sahi, par gehre tests (199998 levels) aur combs use lagbhag `10^10` characters scan karwaate hain: time limit exceeded.

### Hamare tests ke edge cases

Akela `()`; `(())`; teen ki seedhi row; `(()())` (`A + 1` wala jaal); depth 3 ka nest; comb; depth 1, 2 aur 3 ke nest bagal-bagal; 68 gehra nest (64 bits paar); 62 gehra nest (uski exact keemat `2^61` abhi bhi signed 64-bit `long` me aati hai, to sirf remainder wala step jaancha jaata hai); ek row me 200000 khaali boxes; aas-paas khaali boxes ke saath 199998 gehra nest; 400000 characters ki random strings, chhote nests ki ghani rows, aur gehre combs, jahan koi bhi `O(n^2)` idea bahut dheema hai.

### Interview ke follow-up sawaal

- "Sabse gehre khaali box ki depth bhi print karo." Ek depth counter rakho (ye `len(st) − 1` hai) aur uska maximum.
- "Teen kism ke brackets, `()`, `[]`, `{}`, alag multipliers (2, 3, 5) ke saath." Chalte total ke saath multiplier push karo, ya band hone wala character dekho: stack ka dhaancha wahi rehta hai.
- "String unbalanced ho sakti hai: tab `-1` print karo." Har pop se pehle `len(st) > 1` aur ant me `len(st) == 1` jaancho.
- "Rohan brackets ke beech gifts ke letters bhi likhta hai, har ek ki apni keemat." Letter padhte waqt uski keemat top entry me jodo; baaki loop wahi hai. Yahi bracket checker se ek chhote expression evaluator tak ka kadam hai.
- "Har box ki keemat print karo, us kram me jisme boxes band hote hain." Har `)` par `val` output karo; stack use pehle se nikaalta hai.
- "Sabse keemti akela box dhoondho." Saare boxes par `val` ka maximum rakho, par exact keematein milao, remainders nahi: depths aur sizes milao, ya keematein logarithms ke roop me rakho, kyunki remainders kram nahi bachaate.
- "Bahut se queries ka jawab do: jagah `l` aur `r` ke beech substring ki keemat, jahan wo balanced ho." Har jagah ke liye depth aur khaali boxes par `2^depth` ke prefix sums pehle se nikalo, phir har query do prefix sums ka fark hai jise `2^(depth at l)` se bhaag diya jaaye (2 ke modular inverse ke saath).

**Seekh: nested definition recursion ko bulaati hai, par stack wahi kaam neeche se upar, ek-ek character karke, bina depth limit ke karta hai. Har stack entry me theek wahi rakho jo band hone wale bracket ko chahiye, aur har step par modulo ghatao.**
