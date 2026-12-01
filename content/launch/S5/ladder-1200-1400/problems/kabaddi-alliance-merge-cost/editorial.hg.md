## Samasya

**`n` teams `a[i]` taaqat ke saath ek line me khadi hain. Baar-baar do padosi alliances judte hain, aur match ka kharcha (left ki sabse taaqatwar team) × (right ki sabse taaqatwar team) hai. Sab kuch sabse kam total inaam ke saath ek alliance me jodo, aur wo total print karo.**

```text
Input          Output
4              58
6 2 4 5
```

`2` `8` ke liye `4` se judti hai, phir `4` `20` ke liye `5` se, phir `5` `30` ke liye `6` se. Total `58` sabse kam sambhav hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye chhupe topic wali ladder problem hai. "Padosiyon ko tab tak jodo jab tak ek na bache, jitna sasta ho sake" stretches par dynamic program jaisa lagta hai, aur wo DP sahi hai, par `O(n^3)` hai. `n = 100000` ke saath hume proof wala ek **greedy** chahiye (ek exchange argument), aur greedy ek **monotonic stack** nikalta hai: do S5 auzaar jo bilkul ek saath fit hote hain.

Chalo statement ko uske **key hisson** me todte hain:

- Sirf **padosi** alliances jud sakte hain, to line ka kram kabhi nahi badalta.
- Inaam ke liye alliance sirf apni **sabse taaqatwar** team se pehchana jaata hai.
- Match ka inaam do sabse taaqatwar teams ka **guna** hai.
- `n - 1` matches ke baad sab ek alliance hai. Matches ka kram hum chunte hain.
- `100000` tak teams, `10^6` tak taaqat; ek inaam `10^12` ho sakta hai.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
long long leastPrize(const vector<long long>& a);  // smallest total prize
```

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Koi match nahi: jawab 0.
- Kya taaqat dohra sakti hai? **Haan.** Barabar padosiyon ko stack me dhyan chahiye, aur hum dekhenge ki wo bekhatar hain.
- Kya line sorted hai? **Nahi.**

### Output ke baare me sawaal

- Ek number? **Haan.**
- Kya ye 32 bits me aata hai? **Nahi.** `10^6` taaqat ki do teams hi `10^12` banati hain. `100000` teams ke saath total lagbhag `10^17` tak ja sakta hai.

### Speed ke baare me sawaal

- Kitne plans hain? Plan line par brackets lagane ka ek tareeka hai: Catalan jitne, khagoliya. List karna **nahi**.
- Saare stretches par interval DP `O(n^3)` hai: `n = 100000` par `10^15`. **Nahi.**
- Sahi greedy bhi, har baar sabse kamzor team ke scan ke saath, `O(n^2)` hai: `5 · 10^9`. **Bahut dheema.**
- To hume ek pass chahiye: `O(n)`.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a = 6 2 4 5   ->  58
```

**Kyun ye example?** Ye pehla sample hai. Kamzor team `2` `6` aur `4` ke beech hai. Use `4` se jodna 8 ka hai, `6` se 12 ka. Uske baad `4` `6` aur `5` ke beech kamzor hai. Har step ek kamzor team hatata hai, aur har ek apne **kamzor** padosi ke saath bhugtan karti hai.

```text
a = 9 3 6   ->  72
```

**Kyun ye example?** Ye doosra sample hai. Do plans hain `(9 3) 6`, kharcha `27 + 54 = 81`, aur `9 (3 6)`, kharcha `18 + 54 = 72`. Kamzor team ko apne kamzor padosi se judna chahiye. Jo code taaqatwar padosi use karta hai wo 81 deta hai.

```text
a = 1 2 3 4 5   ->  40
```

**Kyun ye example?** Badhti taaqat. Har team agli se kamzor hai, to har ek agli se judti hai: `1·2 + 2·3 + 3·4 + 4·5 = 40`. Stack me har nayi team pichhli ko turant pop karti hai. Aaina, `5 4 3 2 1`, bhi 40 deta hai, par stack me aakhir tak kuch pop nahi hota.

### Kaunsa auzaar, aur kyun

Clue hai "padosiyon ko milao, kharcha har taraf ke maximum par nirbhar". Yahan do S5 auzaar milte hain. **Exchange argument** batata hai ki *kaunsi* team se pehle nipatna hai: jo team apne padosiyon se zyada taaqatwar nahi, use bina kuch khoye pehle apne kamzor padosi se joda ja sakta hai. **Monotonic stack** batata hai ki aisi teams *kaise* jaldi dhoondhein: un teams ko rakho jinki taaqat neeche se upar girti ho; jab taaqatwar team aaye, to top aisi team hai jiske do taaqatwar padosi hain (uske neeche wali aur nayi), to use turant hataya ja sakta hai. Har team ek baar push aur ek baar pop hoti hai, to poori cheez O(n) hai.

### Brute force

Kisi par bharosa na karne wala exact tareeka interval DP hai:

```text
best[i][i] = 0
best[i][j] = min over k in i..j-1 of
             best[i][k] + best[k+1][j] + max(a[i..k]) * max(a[k+1..j])
answer = best[0][n-1]
```

Stretch `i..j` ka aakhri match kisi left hisse `i..k` ko right hisse `k+1..j` se jodta hai, aur dono hisse pehle optimal bane. Ye `O(n^3)` time aur `O(n^2)` memory hai, `n ≤ 20` ke liye theek, aur ye hamara `brute.py` hai.

### Optimal

**Step 1: ek team kya deti hai.** Ek team `m` dekho. Jab tak wo akeli hai, wo apne alliance ki sabse taaqatwar hai. Apne **pehle** match me uska alliance (sirf `m`) left ya right ke padosi alliance `G` se judta hai. Inaam `m × max(G)` hai. Us match ke baad `m` ek bade alliance me hai jiski sabse taaqatwar team `max(G)` ya `m` hai, jo bhi bada ho.

**Step 2: local minimum.** Ab `m` ko aisi team maano jo **kisi bhi padosi se zyada taaqatwar nahi** (ise local minimum kaho). Tab:

- uska pehla match `m × max(G)` ka hai, aur `max(G)` us taraf ke padosi se kam se kam utna hai, to kam se kam `m × min(left neighbour, right neighbour)`;
- us match ke baad, `m` wale alliance me ek team bhi hai jo `m` jitni taaqatwar ho, to `m` phir kabhi kisi ki "sabse taaqatwar" nahi. Wo kisi aur inaam me nahi aati.

To `m` **kisi bhi** plan me kam se kam `m × min(neighbours)` deti hai, aur uske baad kuch nahi.

**Step 3: exchange argument.** `a` line ka koi bhi plan lo. `m` ko line se aur plan se hatao: har baad ka match unhi alliances ke beech hai, `m` ke bina, aur kyunki `m` unme kabhi sabse taaqatwar nahi thi, har baad ka inaam same hai. To

```text
cost(plan for a) >= m * min(neighbours) + cost(some plan for a without m)
                 >= m * min(neighbours) + best(a without m)
```

Aur hum is bound tak **pahunch** sakte hain: pehle `m` ko uske kamzor padosi se jodo (inaam `m × min(neighbours)`; jude alliance ki taaqat padosi ki hai, to baaki line ko lagta hai `m` thi hi nahi), phir `m` ke bina line ka sabse accha plan khelo. To

```text
best(a) = m * min(neighbours of m) + best(a without m)
```

**kisi bhi** local minimum `m` ke liye. Kisi bhi sire ki team ka sirf ek padosi hai; tab "padosiyon ka min" bas wahi ek hai.

**Step 4: stack local minima dhoondhta hai.** Line par left se right chalo aur aisa stack rakho jiski taaqat neeche se upar **girti** ho. Jab nayi team `x` aaye:

- jab tak top `mid` `≤ x` hai: stack par `mid` ke neeche ki team `mid` se taaqatwar hai (stack girta hai), aur `x` kam se kam `mid` hai. To `mid` current line ka local minimum hai (unke beech ki teams pehle hi hat chuki). Use pop karo aur `mid × min(below, x)` do, ya neeche kuch na ho to `mid × x`.
- `x` push karo.

Aakhir me stack neeche se upar girta hai, to uska top sirf left padosi wala local minimum hai: pop karo aur `top × below` do, jab tak ek team na bache.

```text
total = 0; st = []
for x in a:
    while st and top(st) <= x:
        mid = pop(st)
        total += mid * (min(top(st), x) if st else x)
    push x
while len(st) > 1:
    mid = pop(st); total += mid * top(st)
```

Har pop current line ke ek local minimum ko uske kamzor padosi ke saath hatata hai, to Step 3 se total optimal hai.

**Step 5: barabariyaan.** Jab `top == x`, hum `<=` se pop karte hain. Ye theek hai: `mid` kisi bhi padosi se zyada taaqatwar nahi, jo Step 2 ko bas chahiye. Inaam `mid × min(below, x)` hai; `mid == x` ke saath ye khud `x` ko jodne jaisa hai. Sirf `<` par pop karna bhi chalta, kyunki barabar team baad me usi keemat par pop hoti; `<=` stack chhota rakhta hai.

### Pehle sample ka haath se run

`a = 6 2 4 5`.

```text
x = 6: push            st = 6
x = 2: push            st = 6 2
x = 4: top 2 <= 4: pop 2, pay 2 * min(6, 4) = 8      total 8
       push            st = 6 4
x = 5: top 4 <= 5: pop 4, pay 4 * min(6, 5) = 20     total 28
       push            st = 6 5
end:   pop 5, pay 5 * 6 = 30                         total 58
```

### Doosre sample ka haath se run

`a = 9 3 6`.

```text
x = 9: push            st = 9
x = 3: push            st = 9 3
x = 6: top 3 <= 6: pop 3, pay 3 * min(9, 6) = 18     total 18
       push            st = 9 6
end:   pop 6, pay 6 * 9 = 54                         total 72
```

### Zigzag ka haath se run

`a = 2 9 1 8 3 7`. Taaqatwar aur kamzor teams baari-baari aati hain, to kai teams local minima hain.

```text
x = 2: push                                      st = 2
x = 9: pop 2 (left end), pay 2 * 9 = 18          total 18
       push                                      st = 9
x = 1: push                                      st = 9 1
x = 8: pop 1, pay 1 * min(9, 8) = 8              total 26
       push                                      st = 9 8
x = 3: push                                      st = 9 8 3
x = 7: pop 3, pay 3 * min(8, 7) = 21             total 47
       push                                      st = 9 8 7
end:   pop 7, pay 7 * 8 = 56                     total 103
       pop 8, pay 8 * 9 = 72                     total 175
```

Har kamzor team (2, 1, 3) jaise hi uske right me taaqatwar team aati hai hata di jaati hai, aur apne kamzor padosi ke saath bhugtan karti hai. Bachi taaqatwar teams neeche se upar girti hain, `9 8 7`, aur end loop unhe top se jodta hai. Sabse taaqatwar team, 9, kabhi kamzor taraf ki tarah bhugtan nahi karti.

### Wrong turns

**Wrong turn 1: left se right jodna.** "Pehli do milao, phir nateeje ko teesri se, aur aise hi." Ye valid plan hai, par left hissa jaldi taaqatwar bana deta hai, aur har baad ka match wo taaqat chukaata hai. `9 3 6` par ye `27 + 54 = 81` deta hai.

**Wrong turn 2: taaqatwar padosi.** Kamzor team ko apne **kamzor** padosi se judna chahiye. Pop me `min` ki jagah `max` use karna `9 3 6` par bhi 81 deta hai.

**Wrong turn 3: pehle sabse taaqatwar hatao.** Kuch learners sochte hain "pehle taaqatwar teams se nipto, taaki wo ek baar bhugtan karein". Par taaqatwar team chahe kuch bhi karo kai matches me bhugtan karti hai; bachat kamzor teams ko saste me gayab karne se aati hai. Greedy disha "sabse kamzor pehle" hai.

**Wrong turn 4: `int`.** `10^6 × 10^6` ka ek inaam hi `10^12` hai. Java me `int` total turant ghoom jaata hai.

**Wrong turn 5: seedha greedy.** "Sabse kamzor team dhoondho, bhugtan karo, mitao, dohraao" sahi hai (sabse kamzor team hamesha local minimum hai), par har round scan aur erase karta hai: `O(n^2)`. `100000` teams par hamare C++ version ko lagbhag 15 second lagte hain.

**Wrong turn 6: taaqat sort karna.** Line ka kram maayne rakhta hai, kyunki sirf padosi jud sakte hain. Teams sort karke phir jodna aisi teams ke beech matches allow karta jo padosi nahi. `1 5 1 5 1` par sahi jawab 40 hai, par sorted line `1 1 1 5 5` sirf `1 + 1 + 5 + 25 = 32` deti, jahan koi asli plan nahi pahunch sakta.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya stack taaqat ko neeche se upar girta rakhta hai? Haan, `x` push karne se pehle har `≤ x` top pop karke.
- Kya pop `min(below, x)` se, aur neeche kuch na ho to `x` se chukaaya jaata hai? Haan.
- Kya aakhri loop ek team bachne tak `top × below` deta hai? Haan.
- Kya total 64-bit hai, aur product bhi? Haan.
- Kya `n = 1` 0 deta hai? Haan: koi pop nahi aur koi aakhri bhugtan nahi.

Languages par kuch baatein:

- **C++**: stack ki tarah `vector<long long>`; product ke liye `long long`.
- **Java**: `top` index ke saath `long[]` stack.
- **Python**: ek list; integers kabhi overflow nahi hote.
- **C**: `long long` array.
- **JavaScript**: har product zyada se zyada `10^12` hai, number me exact, par total `10^17` tak ja sakta hai, to wo `BigInt` hai.

[[code-tabs]]

Code ek monotonic stack hai jisme har pop ki ek keemat hai. Proof hi un keematon ko sabse sasta plan banata hai.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: taaqat girne tak push hoti teams, apne kamzor padosi ki keemat par pop hoti kamzor teams, aur aakhir me chukaayi jaati aakhri teams.

[[visual:kabaddi-merge-dry-run]]

### Time complexity kya hai?

Har team ek baar push aur zyada se zyada ek baar pop hoti hai. Har push aur har pop O(1) hai. To **time complexity** O(n) hai: `100000` push aur pop, seedhe greedy ke `5 · 10^9` steps aur DP ke `10^15` ke against.

### Space complexity kya hai?

Stack ke liye O(n): girti taaqat ke saath aakhir tak kuch pop nahi hota, to saari `n` teams ek saath stack par intezaar karti hain.

### Doosre sample par DP, ek check ki tarah

Brute force ek haath ke run ke layak hai. `9 3 6` ke liye:

```text
best[0][1] = 9 * 3 = 27          (9 with 3)
best[1][2] = 3 * 6 = 18          (3 with 6)
best[0][2] = min( best[0][0] + best[1][2] + 9 * 6,     split after 9
                  best[0][1] + best[2][2] + 9 * 6 )    split after 3
           = min(0 + 18 + 54, 27 + 0 + 54) = 72
```

DP dono aakhri matches aazmata hai aur 72 rakhta hai, stack jaisa hi. Chhoti random lines par dono har baar milte hain; editorial likhne se pehle humne sainkdon check kiye.

### Local minimum kyun, sirf global minimum kyun nahi

Seedha greedy **sabse kamzor** team hatata hai, global minimum. Stack **local** minima alag kram me hatata hai. Step 3 iski ijaazat ka kaaran hai: uske proof ne sirf ye use kiya ki `m` apne do padosiyon se zyada taaqatwar nahi. To koi bhi local minimum pehle hataya ja sakta hai, aur hataane ka kram total nahi badalta. Yahi azaadi stack ko har baar sabse kamzor team dhoondhne ki jagah left se right kaam karne deti hai.

Isse haath se stack check karne ka tez tareeka bhi milta hai. Har pop par current line dekho (stack plus na padhi gayi teams). Pop hui team stack par apne neeche wali team se zyada taaqatwar nahi honi chahiye aur nayi team se bhi nahi. Agar tum kabhi aisi team pop karo jo in do me se kisi se taaqatwar ho, to stack ka kram toot gaya, aur keemat bahut zyada ho sakti hai. Code me ye ho nahi sakta, kyunki `while` shart aur girta stack dono tulnaon ki guarantee dete hain, par ek baar kaagaz par check likhna proof ko thos bana deta hai.

### Code ko ek baar phir padho

Jab pop ke baad stack khaali ho, to pop hui team current line ke left sire par thi, to uska akela padosi `x` hai. Yahi `if st else x` branch hai. Ise bhoolna stack ke tal ke neeche padhta hai.

Aakhri loop me stack neeche se upar girta hai. Uske top ka koi right padosi nahi, to uska kamzor padosi bas neeche wala hai. Neeche wali ko chhod kar har team wahan ek baar chukaayi jaati hai. Neeche wali team, sabse taaqatwar (ya unme se ek), kabhi "kamzor taraf" ki tarah nahi chukaayi jaati; wo sirf alliance ki sabse taaqatwar team ki tarah aati hai, jise baaki inaam pehle hi gin chuke.

### Dheema idea sach me dheema kyun hai

Seedha greedy `n - 1` rounds karta hai. Har ek me wo sabse kamzor ke liye bachi teams scan karta hai (`n - r` steps) aur use vector se mitaata hai (`n - r` tak values khiskaate hue). `n = 100000` par ye har tarah ke lagbhag `n^2 / 2 = 5 · 10^9` steps hain. Hamare C++ version ko badhti aur random lines par lagbhag 15 second lagte hain. Stack ko `200000` chhote steps chahiye.

### Plan ek tree ki tarah

Har plan ek binary tree hai: leaves line ke kram me teams hain, aur har andar ka node ek match hai jo apne do children ko jodta hai. Node ka inaam uske left ki sabse taaqatwar leaf aur right ki sabse taaqatwar leaf ka guna hai. Pehle sample ke liye stack ka plan hai:

```text
              (30)
             /    \
            6     (20)
                 /    \
              (8)      5
             /   \
            2     4
```

Neeche se padho: `2` aur `4` pehle milte hain (inaam 8), unke alliance ki sabse taaqatwar team 4 hai, jo `5` se milti hai (inaam 20), aur wo alliance, sabse taaqatwar team 5 ke saath, `6` se milta hai (inaam 30). Interval DP aise saare trees me dhoondhta hai; stack sabse sasta seedha banata hai, ek-ek local minimum karke.

### Har team ke inaam ginna

Jawab padhne ka ek aur tareeka: har match ki ek **kamzor taraf** hai, jiski sabse taaqatwar team doosri taraf wali se zyada taaqatwar nahi. Inaam ko kamzor taraf ki sabse taaqatwar team par daalo. Stack ke plan me sabse taaqatwar ko chhod kar har team theek ek baar, apne pop par, charge hoti hai, aur charge uski taaqat guna us pal uska kamzor padosi hai. To jawab `n - 1` products ka jod hai. Jo plan kisi team ko do baar charge kare, ya team ko uske taaqatwar padosi ke saath charge kare, wo sirf mehnga ho sakta hai.

### Barabariyaan, step by step

`a = 7 7 7 7` lo. `<=` ke saath stack barabar teams turant pop karta hai:

```text
x = 7: push                         st = 7
x = 7: pop 7 (left end), pay 49     st = 7    total 49
x = 7: pop 7 (left end), pay 49     st = 7    total 98
x = 7: pop 7 (left end), pay 49     st = 7    total 147
```

Jawab `3 · 49 = 147` hai, jo `(n - 1) · v^2` hai, jaisa hona chahiye: har match taaqat 7 ke do alliances ke beech hai. `<=` ki jagah `<` ke saath stack chaaron 7 push karta aur end loop me teen baar `49` deta. Total same hai; sirf bhugtan ka pal badalta hai.

### Dilchasp observations

- Sabse taaqatwar team kabhi kamzor taraf ki tarah nahi chukaayi jaati. Baaki har team **theek ek baar** kamzor taraf ki tarah chukaayi jaati hai, hatne ke pal apne kamzor padosi ke guna. To jawab `n - 1` products ka jod hai, sabse taaqatwar ko chhod kar har team ka ek.
- Badhti ya girti lines ke liye jawab padosiyon ke products ka jod hai, `Σ a[i] · a[i+1]`, kyunki har team ka kamzor padosi hamesha chhoti values ki disha me agla hai.
- Agar saari taaqat `v` ke barabar ho, to jawab `(n - 1) · v^2` hai.
- Line ke kisi bhi sire par dono siron se kamzor team jodna theek uski taaqat guna sire wali team jodta hai: wo ek padosi wala local minimum hai, to stack turant uska bhugtan karta hai aur kuch aur nahi badalta.
- Problem line par aisa tree banane jaisi hai jahan har andar ka node apne do subtrees ki sabse badi leaves ka guna leta hai. Stack bina banaye sabse sasta tree banata hai.

### Kisi bhi jawab ke tez checks

- Jawab kam se kam `(n - 1) · min(a)^2` hai, kyunki `n - 1` matches me se har ek kam se kam sabse kamzor taaqat ka square deta hai.
- Jawab zyada se zyada left-se-right plan hai.
- Barabar taaqat ke liye ye `(n - 1) · v^2` hai; badhti lines ke liye `Σ a[i] · a[i+1]`.
- Line ulti karne par jawab kabhi nahi badalta, kyunki ulti padhi line ka plan aaine me bana wahi tree hai.
- `n ≤ 20` ke liye interval DP se compare karo.

### Hamare anti tests kaise bane hain

- **Badhti taaqat, `n = 100000`**: har team agli se turant pop hoti hai; seedha greedy har baar aage ke sabse kamzor ko dhoondhne ke liye poori line scan karta hai.
- **Girti taaqat**: aakhir tak kuch pop nahi hota; seedha greedy har baar peeche sabse kamzor dhoondhta hai.
- **Random aur `10^6` ke paas taaqat**: sabse bade totals, `int` ke against, aur dheeme idea ke liye lambe scans.
- **Zigzags aur peaks**: bahut alag padosiyon wale kai local minima, "taaqatwar padosi" ke against.

### Apna code kaise test karo

Interval DP likho (das lines) aur 1 se 9 taaqat wali 1 se 12 lambai ki hazaaron random lines par compare karo, taaki barabariyaan aam hon. Phir speed ke liye `100000` teams ki ek badhti aur ek girti line aur overflow ke liye `10^6` ki line chalao.

### Aam galtiyan

Inme se zyaadatar bina proof ke plan par bharosa karne se aati hain.

- Left se right jodna.
- Taaqatwar padosi use karna.
- Pop ke baad khaali stack wala case bhoolna.
- Bache stack par aakhri loop bhoolna.
- `int` products ya totals.
- Scan se sabse kamzor team hatana: sahi, par `O(n^2)`.
- Sirf `<` par pop karna aur phir barabar teams ko kisi khaas, galat tareeke se sambhaalna.
- Pop hui team ko sirf uske neeche wali team se chukaana, ye bhool kar ki nayi team `x` kamzor padosi ho sakti hai.

### Hamare tests ke edge cases

Ek team, do teams, do sabse taaqatwar teams (`10^12` ka ek inaam), do taaqatwar ke beech kamzor team, teen sabse kamzor teams, badhti aur girti lines, saari barabar, ek valley, zigzags, dono siron par kamzor teams, kamzor team ke aas-paas barabar padosi, kuch peaks wali lines, aur `10^17` ke paas totals.

### Asli duniya me ye kahan dikhta hai

Sabse bade hisse par nirbhar keemat wala merge tree tournament scheduling me, sorted files milane me jahan keemat har group ki sabse badi file se tay hoti hai, aur expressions jodne wale compilers me dikhta hai. Aam seekh proof ka shape hai: aisa item dhoondho jiski sabse acchi chaal zaroori ho (yahan, local minimum apne kamzor padosi se judta hai), exchange se dikhao ki use pehle karna kuch nahi khota, aur phir aisa data structure dhoondho jo aise items jaldi dhoondhe.

District me hi, panchayat secretary ye plan ek register ke saath bina maths ke chala sakta hai. Wo gaon dar gaon teams padhta hai aur "abhi ruki" teams ki list rakhta hai, sabse taaqatwar page ke upar. Jab naye gaon ki team aakhri ruki team jitni taaqatwar ho, to wo ruki team abhi khelti hai, apne do padosiyon me kamzor ke against, aur kaat di jaati hai. Nahar ke ant par ruki teams page ke neeche se upar khelti hain. Har team ek baar likhi aur ek baar kaati jaati hai, to register ko kaam ke doosre page ki kabhi zaroorat nahi.

### Interview follow-ups

- "Plan print karo." Har pop ko record karo "team `mid` apne left ya right padosi se judti hai". Pops, kram me, ek valid plan hain.
- "Inaam do sabse taaqatwar teams ka **jod** hai, guna nahi." Wahi local-minimum tark `m + min(neighbours)` ke saath chalta hai, to wahi stack chalta hai.
- "Sirf teen-teen ke groups me jodo." Local tark toot jaata hai; interval DP surakshit auzaar hai.
- "Teams ek gol ghere me khadi hain." Tab sabse taaqatwar team ko uske theek baad shuru hone wali line ke ant me rakh sakte hain, aur line wala tareeka us line par chalta hai.
- "Do teams tabhi judti hain jab unki taaqat me zyada se zyada `d` ka farak ho." Ab kuch local minima apne kamzor padosi se nahi jud sakte, exchange argument ab nahi lagta, aur plan maujood bhi na ho. Pehle search se chhote cases check karo.
- "Line ke stretches `l..r` par kai sawaal." Har stretch ka jawab apne stack se `O(r - l)` me diya ja sakta hai. Tez jawabon ke liye bahut zyada machinery chahiye.

**Reflection: interval DP jaisi dikhne wali merge problem ek greedy chhupa sakti hai. Wo item dhoondho jiski sabse sasti chaal zaroori ho, exchange se prove karo ki wo chaal pehle karna surakshit hai, aur monotonic stack wo saari chaalein ek pass me kar deta hai.**
