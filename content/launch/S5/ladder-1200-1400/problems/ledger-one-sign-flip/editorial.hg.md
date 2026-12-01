## Samasya

**Numbers, `+`, `-` aur brackets ki ek line di gayi hai. Zyada se zyada ek `+` ko `-` ya ek `-` ko `+` badlo, aur line ki sabse badi value print karo.**

```text
Input            Output
1-(2-(3-4))      6
```

Line ki value `1 - (2 - (-1)) = -2` hai. Aakhri `-` badalne se `1 - (2 - 7) = 6` milta hai, aur koi aur badlav isse behtar nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye chhupe topic wali ladder problem hai. Brackets aur operators ka matlab **expression evaluation** hai, jo S5 ka ek stack auzaar hai. Par is baar evaluation ek bade kaam ka sirf hissa hai: hume `100000` tak sambhav badlavon ko parakhna hai. Chaal ye hai ki **ek baar** evaluate karo aur us ek pass me itna seekh lo ki har badlav parakh sako.

Chalo statement ko uske **key hisson** me todte hain:

- Line sirf `+`, `-` aur brackets use karti hai. Koi `*` nahi, to precedence ki fikr nahi.
- Bracket ke aage ka `-` **poora bracket ghatata** hai, to wo andar ki har cheez ka nishaan palat deta hai.
- Hum **ek** nishaan badal sakte hain, ya **koi nahi**.
- Hume badlav ke baad **sabse badi** value chahiye.
- `200000` tak characters, `10^9` tak numbers, `100000` gehre tak brackets.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
long long bestAfterOneFlip(const string& s);  // largest value after changing at most one sign
```

### Input ke baare me sawaal

- Kya line me koi nishaan na ho, aisa ho sakta hai? **Haan**, jaise `7` ya `((5))`. Tab jawab uski value hai.
- Kya nishaan pehle aa sakta hai, jaise `-5`? **Nahi.** Har nishaan do hisson ke beech khada hai.
- Kya numbers 0 ho sakte hain? **Haan.** 0 ke aage ka nishaan badalne se kuch nahi badalta.
- Brackets kitne gehre ja sakte hain? **`100000` tak.** Recursive parser har bracket level par ek call karega, jo surakshit stack ke liye bahut gehra hai. Hum line par apne stack ke saath chalte hain.

### Output ke baare me sawaal

- Kya jawab negative ho sakta hai? **Haan**, siddhant me. Jaisa hai waisa print karo.
- Kya ye 32 bits me aata hai? **Nahi.** `10^9` ke paas `100000` numbers `10^14` tak pahunchte hain.
- Agar koi badlav madad na kare, to? Hum kuch nahi badalte aur asli value print karte hain.

### Speed ke baare me sawaal

- Kitne badlav aazma sakte hain? Har nishaan ka ek, `100000` tak.
- Ek evaluation kitna leta hai? `200000` characters par ek pass.
- To "har badlav aazmao aur evaluate karo" `2 · 10^10` steps hai: **bahut dheema**. Hume ek pass ke baad har badlav O(1) me parakhna hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1-(2-(3-4))   ->  6
```

**Kyun ye example?** Ye pehla sample hai. `4` teen minus nishaanon ke neeche hai: apna, aur uske aas-paas ke do brackets ke aage wale. To poori line me wo `-4` ginta hai. Uska apna nishaan badalne se wo `+4` ban jaata hai: 8 ka faayda. Jo idea sirf number ke theek aage ka nishaan dekhta hai, wo ise galat karega.

```text
10-(2-7)   ->  15
```

**Kyun ye example?** Ye doosra sample hai. Dono sambhav badlav line ko chhota karte hain: `10+(2-7) = 5` aur `10-(2+7) = 1`. To jawab line jaisi hai waisi, 15. Jo code hamesha kuch badalta hai wo 5 print karta hai.

```text
5-(3-2)+4   ->  10
```

**Kyun ye example?** Sabse accha badlav **bracket** ke aage ka `-` hai. Bracket ki value 1 hai aur wo `-1` ginta hai; uska nishaan badalne se wo `+1` banta hai, 2 ka faayda. Number ke aage ka nishaan badalna yahan isse behtar nahi kar sakta. Jo code sirf numbers ke aage ke nishaan aazmata hai wo ise chhod deta hai aur 8 print karta hai.

### Kaunsa auzaar, aur kyun

Line brackets wala expression hai, to **stack** swaabhavik auzaar hai: sabse naya khula bracket sabse pehle band hota hai. Ise ladder problem banane wali baat ye hai ki hum stack ko sirf value nikalne ke liye nahi, balki line ke har hisse ko do baatein dene ke liye bhi use karte hain: uski value, aur poori line me uska nishaan. In do baaton se har sambhav badlav ek formula hai, `-2 · e · v`, aur "bada kaam" usi pass me bhari list par ek maximum ban jaata hai. Ye S5 ka "har hisse ka yogdaan gino" wala idea hai, expression par lagaya hua.

### Brute force

Har badlav aazmao:

```text
best = value(s)
for each position k with a sign:
    flip the sign at k
    best = max(best, value(s))
    flip it back
print best
```

`value(s)` stack ke saath saada ek-pass evaluation hai. Ye sahi hai, aur hamara `brute.py` hai. Par `100000` nishaanon aur `200000` characters ke saath ye `2 · 10^10` character steps karta hai. Iska hamara C++ version anti test par ek minute se zyada chala.

### Optimal

**Step 1: terms aur unke nishaan.** Line ko **terms** ke ek tree ki tarah dekho. Term ya to number hai ya poora bracket. Har bracket ke andar terms jode ya ghataaye jaate hain. Apne bracket ke pehle term ko chhod kar har term ke aage ek **operator** hai.

Har term ko **poori** line me ek nishaan `e` do: uske apne operator (`+1` ya `-1`; bracket ke pehle term ka koi operator nahi aur wo `+1` ginta hai) ko uske aas-paas ke saare brackets ke nishaanon se guna karo. `1-(2-(3-4))` me do brackets hain: `A = (2-(3-4))` aur, uske andar, `B = (3-4)`.

```text
term   operator in front   brackets around   e in the whole line
1      none (first)        none              +1
A      -                   none              -1
2      none (first in A)   A (-1)            -1
B      -                   A (-1)            (-1) * (-1) = +1
3      none (first in B)   A, B              +1
4      -                   A, B              (+1) * (-1) = -1
```

To poori line `1 - 2 + 3 - 4 = -2` hai: har number apne nishaan `e` ke saath ek baar ginta hai.

Bracket ke pehle term ke saath saavdhaan raho. `(2` se theek pehle likha `-` bracket `A` ka operator hai, number 2 ka nahi. Number 2 `A` ke andar pehla term hai aur uska apna koi operator nahi. In dono ko milana is problem ki sabse aam galti hai.

**Step 2: ek badlav kya karta hai.** Maan lo ek term `T` ki value `v` hai (bracket ke liye, uske andar ki har cheez ki value) aur poori line me nishaan `e`, aur uske aage operator hai. Wo operator badalne se poore term ka nishaan palat jaata hai, aur kuch nahi badalta. To uska yogdaan `e · v` se `-e · v` ho jaata hai, aur total theek itna badalta hai

```text
gain(T) = -e · v - e · v = -2 · e · v
```

Sample me operator wale teen terms hain, to teen sambhav badlav:

```text
term   v    e    gain = -2 * e * v   check by hand
A      3    -1   6                   1+(2-(3-4)) = 4
B      -1   +1   2                   1-(2+(3-4)) = 0
4      4    -1   8                   1-(2-(3+4)) = 6
```

Har "check by hand" value `-2` plus gain hai, jaisa formula kehta hai. Sabse bada gain 8 hai, aur jawab `-2 + 8 = 6` hai.

**Step 3: ek pass me `v` aur `e` lo.** Line par left se right khule brackets ke stack ke saath chalo. Stack ka har frame rakhta hai:

- `value`: is bracket ke andar ab tak ke terms ka jod;
- `eff`: poori line me is bracket ka nishaan;
- `op`: is bracket ke aage ka operator;
- `had`: kya iske aage koi operator tha bhi.

Sabse neeche ka frame poori line hai, `eff = +1` ke saath. Hum abhi padha gaya operator (`op`) aur ye bhi yaad rakhte hain ki pichhle term ke baad koi operator padha gaya ya nahi (`has_op`).

- **Number `v`**: poori line me uska nishaan `eff of the top frame · op` hai. Top frame ki value me `op · v` jodo. Agar `has_op`, to wo gain `-2 · e · v` wala ummeedwaar hai.
- **`+` ya `-`**: `op` aur `has_op` set karo.
- **`(`**: `value = 0`, `eff = top.eff · op`, current `op` aur `has_op` ke saath ek frame push karo. Andar ke pehle term ke liye `op = +1`, `has_op = false` reset karo.
- **`)`**: frame pop karo. Uski value `v` ab final hai. Naye top ki value me `frame.op · v` jodo. Agar `frame.had`, to wo gain `-2 · frame.eff · v` wala ummeedwaar hai.

Aakhir me neeche ke frame ki value total hai. Jawab `total + max(0, the best gain)` hai; 0 kuch na badalne ki choice hai.

**Step 4: bracket ki value samay par kyun pata hai.** Bracket ke gain ko uski poori value chahiye, aur wo value sirf bracket band hone par pata chalti hai. Theek usi pal hum use pop karte hain, to tabhi uska gain nikalte hain. Number ka gain turant pata hai. To har ummeedwaar usi pass me parakha jaata hai, aur kisi ko doosri nazar nahi chahiye.

### Pehle sample ka haath se run

`s = 1-(2-(3-4))`. Frames `[value, eff, op, had]` ki tarah likhe hain.

```text
read 1:   bottom [1, +1]            no op in front: not a candidate
read -:   op = -1, has_op
read (:   push [0, -1, -1, yes]      eff = +1 * -1
read 2:   e = -1 * +1 = -1, top value 2     first in bracket: not a candidate
read -:   op = -1, has_op
read (:   push [0, +1, -1, yes]      eff = -1 * -1
read 3:   e = +1, top value 3        first in bracket: not a candidate
read -:   op = -1, has_op
read 4:   e = +1 * -1 = -1, top value -1    candidate: gain -2 * -1 * 4 = 8
read ):   pop [-1, +1, -1, yes]      parent value 2 - (-1) = 3   gain -2 * +1 * -1 = 2
read ):   pop [3, -1, -1, yes]       bottom value 1 - 3 = -2     gain -2 * -1 * 3 = 6
total -2, best gain 8 -> answer 6
```

### Line ek tree ki tarah

Pehle sample ko tree ki tarah banana madad karta hai. Har bracket ek node hai jiske children uske terms hain, aur har edge child ke aage ka operator rakhti hai:

```text
            line
          +/    \-
          1      A
               +/  \-
               2    B
                  +/  \-
                  3    4
```

Term ka nishaan `e` upar se usse tak ke raaste par operators ka guna hai. `4` ka raasta `-`, `-`, `-` hai: teen minus nishaan, to `e = -1`. `3` ka `-`, `-`, `+`: `e = +1`. Ek operator badalna ek edge palatta hai, aur wo us edge ke neeche ki har cheez ka nishaan palat deta hai, jo theek ek term ka subtree hai. `-2 · e · v` ke peeche yahi tasveer hai: subtree ka yogdaan `e · v` `-e · v` se badal jaata hai.

Hamare code ka stack is tree ke upar se current jagah tak ka raasta hai. Frame push karna ek edge neeche jaana hai, pop karna wapas upar. Isiliye har frame `eff` rakh sakta hai, ab tak ke raaste par operators ka guna.

### Doosre sample ka haath se run

`s = 10-(2-7)`. Frames `[value, eff, op, had]` hain.

```text
read 10:  bottom [10, +1]           first term: not a candidate
read -:   op = -1, has_op
read (:   push [0, -1, -1, yes]
read 2:   e = -1, top value 2       first in bracket: not a candidate
read -:   op = -1, has_op
read 7:   e = -1 * -1 = +1, top value -5   candidate: gain -2 * +1 * 7 = -14
read ):   pop [-5, -1, -1, yes]     bottom value 10 - (-5) = 15   gain -2 * -1 * -5 = -10
total 15, best gain max(0, -14, -10) = 0 -> answer 15
```

Dono asli badlavon ka gain negative hai, to "kuch na badlo" wala 0 jeetta hai.

### Wrong turns

**Wrong turn 1: local nishaan.** "`v` ke aage ka `-` `+` ban jaata hai, to line `2v` kamaati hai." Ye sirf top level par sach hai. `10-(2-7)` ke andar, 7 ke aage ka `-` badalne se bracket 14 bada hota hai, aur bracket ghataya jaata hai, to line 14 **khoti** hai. Poori line me term ka nishaan uske upar ke saare minus nishaanon ka guna hai. Doosra sample local niyam tod deta hai: wo 14 kamaata aur 29 print karta.

**Wrong turn 2: hamesha ek nishaan badlo.** Statement kehta hai "zyada se zyada ek". Jab har badlav nuksaan kare, to jawab line jaisi hai waisi. Best gain ko 0 se shuru karna ise sambhaalta hai; minus infinity se shuru karna nahi. Doosra sample ise pakadta hai, aur bina kisi nishaan wali line bhi.

**Wrong turn 3: sirf numbers.** Bracket ke aage ka nishaan bhi ek nishaan hai, aur use badalna poora bracket palat deta hai. `5-(3-2)+4` me ye hi ek accha badlav hai. Jo code gains sirf number padhte waqt nikalta hai wo 10 ki jagah 8 print karta hai.

**Wrong turn 4: recursion.** Swaabhavik parser recursive hai: `parseExpr` `parseTerm` ko bulata hai, jo bracket ke liye `parseExpr` bulata hai. `100000` gehre brackets ke saath ye `100000` nested calls hain. C++ me ye shayad bas samaa jaaye, Java me bada stack chahiye, aur Python me crash hota hai. Loop me hamara apna stack memory ke alawa koi seema nahi rakhta.

**Wrong turn 5: `int`.** `10^9` ke paas `100000` numbers ki line `10^14` tak ki hai. Saari values 64 bits me rakho.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya bracket ka pehla term bina operator ka ginta hai? Haan: `(` `has_op` reset karta hai.
- Kya bracket ka nishaan `parent.eff · op` **khulte waqt** liya jaata hai? Haan.
- Kya bracket ka gain **band hote waqt**, uski final value ke saath, nikalta hai? Haan.
- Kya best gain 0 se shuru hota hai? Haan, "kuch na badlo" ke liye.
- Kya numbers apne saare digits ke saath padhe jaate hain? Haan, digits par ek loop.
- 64-bit values? Haan.

Languages par kuch baatein:

- **C++**: stack ki tarah `vector<Frame>`, `long long` values, aur `-2LL * eff * v` taaki product 64-bit ho.
- **Java**: `top` index wale parallel arrays objects ke stack se tez hain. Line `BufferedReader` se padho, `Scanner` se nahi.
- **Python**: frames ki tarah lists; numbers padhne ke liye `s[i].isdigit()`. Recursion nahi, to recursion limit badhane ki zaroorat nahi.
- **C**: parallel arrays, ek bade buffer me `scanf("%s")`.
- **JavaScript**: values lagbhag `2 · 10^14` ke andar rehti hain, `2^53` se bahut neeche, to saade numbers exact hain.

[[code-tabs]]

Code `+`, `-` aur brackets ka saada stack evaluator hai, har frame me do extra fields aur har number aur har band hote bracket par ek `max` ke saath.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: har number poori line me apne nishaan ke saath, aur har band hota bracket apni value, nishaan aur gain ke saath.

[[visual:ledger-flip-dry-run]]

### Time complexity kya hai?

Har character ek baar padha jaata hai. Har `(` ek frame push karta hai aur har `)` ek pop. Har number aur har bracket apne gain ke liye O(1) extra kaam karta hai. Lambai `L` ki line ke liye **time complexity** O(L) hai: lagbhag `200000` steps, brute force ke `2 · 10^10` ke against.

### Space complexity kya hai?

Sabse bure case me O(L), stack ke liye jab brackets bahut gehre hon.

### Gain formula ko brute force se check karna

Formula `-2 · e · v` hal ka dil hai, to use akele test karo. Ek random chhoti line ke liye, har nishaan ke gains formula se nikalo, aur har ek ko "wo nishaan badlo aur dobara evaluate karo" se compare karo. Agar koi pair alag ho, to ya to koi nishaan `e` galat hai ya koi bracket value `v`. Ye Step 1 ki "pehle term ka koi operator nahi" wali gadbad jaldi pakad leta hai, kyunki tab formula aise badlav ka gain deta hai jo maujood hi nahi.

### Code ko ek baar phir padho

Number wale branch ke andar kram maayne rakhta hai. Nishaan `e` number ki value jodne se **pehle** operator se nikalta hai, aur ummeedwaar check hone ke **baad** `has_op` saaf hota hai. Agar `has_op` pehle saaf hota, to koi number kabhi ummeedwaar nahi banta.

`(` wala branch **current** `has_op` ko frame me rakhta hai aur phir reset karta hai. Wahi rakha flag `)` wala branch padhta hai ye tay karne ke liye ki bracket badla ja sakta hai ya nahi. Line kholne wala bracket, jaise `(1+2)-...`, ke aage koi operator nahi aur wo kabhi ummeedwaar nahi, jo sahi hai.

### Dheema idea sach me dheema kyun hai

Anti line `d+d-d+d-...` hai, `100000` nishaanon aur ek-ek digit ke saath. Brute force `200000` characters ki `100001` lines evaluate karta hai: `2 · 10^10` character steps, har ek me ek branch aur aksar ek guna. Hamare C++ brute force ko is par lagbhag 78 second lage. Ek-pass tareeka wahi line ek baar padhta hai.

### Nishaan nikalne ka doosra tareeka

`e` ko frames ke bina dekhne ka ek aur tareeka hai. Line par chalo aur sirf khule brackets ke nishaanon ka stack rakho; current nishaan us stack ka guna times abhi padha operator hai. Ye wahi jaankari hai, thode alag tareeke se rakhi hui. Kuch log pehle har number ke liye ginna pasand karte hain ki uske "upar" kitne minus nishaan hain, aur `e = (-1)^count` lete hain. Inme se koi bhi theek hai; maayne ye rakhta hai ki nishaan term ke aas-paas ke **saare** brackets se aata hai, sirf uske apne operator se nahi.

Bracket ke gain ke liye uski value bhi chahiye, aur wahan partial sums ka stack sabse saada auzaar hai. Bracket ki value uske terms ka unke **local** nishaanon (bracket ke andar) ke saath jod hai, aur wo apne `)` par final hoti hai. To frame ko dono chahiye: local partial sum aur global nishaan.

### Dilchasp observations

- Agar line me brackets nahi, to problem aasaan hai: sabse accha badlav sabse bade number ke aage ka `-` hai (gain `2v`), ya agar koi `-` nahi to kuch nahi. Brackets nishaanon ko dilchasp banate hain.
- Badlav jis term ko chhoota hai uske liye `2 · |v|` se zyada nahi kama sakta, aur sabse accha gain hamesha kam se kam 0 hai kyunki kuch na badalna allowed hai.
- Alag terms ke gains ek doosre se azaad hain, kyunki ek badlav theek ek term palatta hai. Isiliye ek pass aur ek maximum kaafi hain. Agar do badlav allowed hote, to wo aapas me asar daal sakte the (ek hi bracket ke andar do nishaan), aur problem ko aur soch chahiye hoti.
- 0 ke aage, ya 0 value wale bracket ke aage, nishaan badalne ka gain 0 hai. Aise badlav nuksaan nahi karte par bekaar hain.
- Ummeedwaaron ki ginti line ke nishaanon ki ginti ke barabar hai: har nishaan theek ek term ka operator hai, number ya bracket. To gains ki list me har nishaan ki ek entry hai, na zyada na kam.

### Har language me gehre brackets

Gehri anti line koi bhi band karne se pehle hazaaron brackets kholti hai. Hamare loop ke saath bhi ye jaanna faayde ka hai ki har language aisi line ke saath kya karti hai.

- **C++** aur **C**: hamare frames `vector` ya heap par arrays me rehte hain, call stack par nahi, to gehraai maayne nahi rakhti. Har bracket ke liye ek frame wala recursive parser 8 MB call stack use karta; kuch local variables ke saath `100000` levels par ye kinaare ke paas hai, aur kuch judges par crash hota hai.
- **Java**: hamare arrays heap par hain. Recursive parser ko bade stack wala thread chahiye hota, kyunki kai judges par default Java stack sirf lagbhag `10^4` frames rakhta hai.
- **Python**: default recursion limit 1000 hai. Use `10^5` tak badhana akela kaafi nahi; interpreter khud crash ho sakta hai. Loop is sawaal se bachta hai.
- **JavaScript**: Node ka default stack parser function ke lagbhag `10^4` frames rakhta hai. Loop phir isse bachta hai.

To S5 lessons ka niyam lagta hai: jab gehraai `10^5` tak ja sakti hai, to chaal apne stack ke saath likho. Yahan iski koi keemat nahi, kyunki evaluator waise bhi stack chaal hai.

### Kisi bhi jawab ke tez checks

- Jawab kam se kam line ki value hai (kuch na badalna).
- Bina kisi nishaan ke, jawab value ke barabar hai.
- Sirf `+` nishaanon aur bina brackets wali line ke liye jawab value ke barabar hai: har badlav khota hai.
- Jawab minus value even hona chahiye, kyunki har gain `2 · e · v` hai.

### Hamare anti tests kaise bane hain

- **`100000` nishaanon wali saadi line**, ek-ek digit ke saath: brute force `200000` characters ki `100000` lines evaluate karta hai.
- **Sirf `+` nishaan, brackets ke saath**: har badlav nuksaan karta hai, "hamesha ek badlo" ke against.
- **Zyaadatar `-` nishaan, nested**: terms ke nishaan kai baar palatte hain, local-nishaan niyam ke against.
- **Bahut gehre nested brackets**: recursive parsers ke against, aur ye check karne ke liye ki stack gehraai sambhaalta hai.

### Apna code kaise test karo

Yahan brute force aasaan aur surakshit hai: har nishaan palto, evaluate karo, maximum rakho. 40 tak lambai, chhote numbers aur kai brackets wali hazaaron random lines par compare karo. Phir speed aur gehraai ke liye gehri line aur saadi line chalao.

### Aam galtiyan

Inme se zyaadatar nishaanon se aati hain, stack se nahi.

- Term ke aage ka nishaan use karna, poori line me uska nishaan nahi.
- Theek ek badlav par zor dena.
- Bracket ke aage ka nishaan kabhi na aazmana.
- Bracket ke andar ke pehle term ko aise maanna jaise bracket ka `-` uska apna operator ho.
- `100000` gehri nested lines par recursive parser.
- `int` values.
- Har badlav aazma kar dobara evaluate karna: sahi, par bahut dheema.

### Hamare tests ke edge cases

Ek akela number, ek nishaan jo madad karta hai, ek jo nuksaan karta hai, sabse bade numbers, line `0`, bina nishaan ke brackets, bracket ke aage sabse accha badlav, zeros, minus brackets ki chain, do brackets ke beech nishaan, badhte numbers ke saath gehri chain, plus bracket ke andar minus, akele bracket ke andar nishaan, akele numbers ke aas-paas brackets, bahut gehri nesting, aur lambi saadi lines.

### Asli duniya me ye kahan dikhta hai

Season ke aakhir me Lalaji ke munim ko socho. Hisaab cash box se nahi milta, aur use ek galat nishaan par shak hai. Ledger ko `100000` baar dobara likhne ki jagah, wo har nishaan ke bagal me likh sakta hai ki agar wo nishaan galat hota to total kitna khisakta: `-2 · e · v`. Phir wo wo nishaan dhoondhta hai jo ledger aur cash ke farak ke barabar ho. Ek pass, nishaanon ki ek list, aur shak wali entry mil gayi.

"Kaunsi akeli entry, agar galat hoti, total ko sabse zyada badalti?" accounting aur data cleaning me asli sawaal hai: ye auditor ko us entry tak le jaata hai jo sabse zyada maayne rakhti hai. Yahi "poore expression me nishaan" wala idea spreadsheet tools use karte hain ye samjhaane ke liye ki har cell aakhri formula me kitna yogdaan deta hai, aur compilers jo nested minus nishaanon wale expressions saral karte hain.

### Interview follow-ups

- "Print karo ki kaunsa nishaan badalna hai, ya kisi ke liye nahi to `-1`." Har ummeedwaar gain ke saath uski jagah rakho.
- "Value ko sabse chhota karo." Sabse chhota gain lo, aur use 0 se compare karo.
- "`*` bhi allowed karo." Ab badlav poore product par asar daal sakta hai, aur term structure ke do levels hain. "Poori line me value guna nishaan" ka idea har product term ke liye ab bhi chalta hai, par parse ko S5 ka do-stack precedence tareeka chahiye.
- "Tum `k` tak nishaan badal sakte ho." Ek hi bracket ke andar ke badlav aapas me asar daalte hain, to `k` sabse bade gains ka greedy chunaav aam taur par galat hai. Brackets par tree DP ise hal karta hai.
- "Kai sawaal: agar nishaan `j` badla jaaye to line ki value kya hai?" Gains pehle se iska jawab dete hain: value + us nishaan ka gain, ek pass ke baad har ek O(1) me.

**Reflection: jab kaam poochhe "agar ek hissa badal jaaye to?", to pehle dhoondho ki har hissa poore me kya yogdaan deta hai. Yahan ek stack pass har term ko uski value aur poori line me uska nishaan deta hai, aur har sambhav badlav ek formula ban jaata hai, `-2 · e · v`.**
