## Samasya

**Course `i` `d[i]` din leta hai aur din `e[i]` tak khatam hona chahiye. Courses din 1 se ek ke baad ek padhe jaate hain, har ek zyada se zyada ek baar, kisi bhi kram me. Time par khatam ho sakne wale sabse zyada courses print karo, aur utne courses wale plans me kam se kam kul din.**

```text
Input      Output
1          4 11
6
5 5
2 6
2 7
4 12
6 13
3 13
```

Sabse achhe plans chaar chhote courses lete hain: 2, 2, 4 aur 3 din. Deadline ke kram me ye din 2, 4, 8 aur 11 par khatam hote hain, har ek apne aakhri din (6, 7, 12 aur 13) tak. Paanch courses namumkin hain: paanch sabse chhote hi `2 + 2 + 3 + 4 + 5 = 16` din lete hain, par aakhri deadline din 13 hai.

## Samasya samjho

Turant code par mat koodo. Deadline wali samasyaayein hume "shortest first" ya "earliest first" jaise niyam se shuru karne ko lubhaati hain, aur unme se kuch niyam chupchaap galat hote hain. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me poochho: "agar mujhe pehle se pata ho ki kaunse courses lene hain, kya main plan jaldi jaanch sakta hoon?" Yahan jawab haan hai, aur wahi jaanch hal ka pehla kadam hai.

Chalo statement ko uske **key hisson** me todte hain:

- Wo **ek waqt me ek course** padhti hai, **din 1** se, course ke beech koi break nahi.
- `T` din pehle ki padhai ke baad shuru hone wala `d` din ka course **din `T + d` par khatam** hota hai.
- Wo time par hai agar `T + d ≤ e`. **Deadline wale din khatam karna theek hai.**
- Wo chun sakti hai **kaunse** courses aur **kis kram me**.
- Hume **sabse zyada courses** chahiye; utne courses wale plans me **kam se kam kul din**.
- Jis course ka `d > e` hai wo **kabhi** nahi ho sakta.
- `t` summers, har ek alag.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def best_plan(dur, due):
    # dur[i]: the days course i needs
    # due[i]: the last day on which course i may finish
    # return: (most courses, fewest total days for that many courses)
    ...
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki ye ek summer leta hai aur do numbers lautata hai.

### Input ke baare me sawaal

- Kitne courses? Ek summer me **1 se `10^5`**, saare summers me `10^5`.
- Kya ye sorted hain? **Nahi.**
- Kya do courses ki deadline ek ho sakti hai? **Haan.**
- Numbers kitne bade hain? **`10^9` tak** din.

### Plan ke baare me sawaal

- Kya courses ke beech break kabhi madad karta hai? **Nahi.** Break sirf aage ke courses ko aur aage dhakelta hai.
- Kya plan ke andar kram maayne rakhta hai? **Haan**, aur ek sabse achha kram hai: deadline se. Neeche dekhenge kyun.
- Kya course tukdon me padha ja sakta hai? **Nahi.** Ek waqt me ek course, shuru se ant tak.

### Tareeke ke baare me sawaal

- Kya courses ka har set aazma sakte hain? **Sahi hai, par `2^n` sets.** 40 courses bhi lagbhag `10^12` hain.
- Kya sort kar sakte hain? **Haan.** Lagataar dinon wali samasyaon ke ulat, yahan input ke kram ka koi matlab nahi: courses ek set hain, aur kram hum khud chunte hain.
- Kya chune hue set ke liye koi kram hamesha surakshit hai? **Haan, deadline se**, jo hum neeche saabit karte hain. Isse "set aur kram chuno" ban jaata hai "set chuno".
- Kya mana kiya hua course kabhi wapas aata hai? Hum dekhenge ki **nahi**, aur isi se ek pass kaam karta hai.

### Output ke baare me sawaal

- Ginti: 0 se `n` tak. **0 mumkin hai** jab har course ka `d > e` ho; tab total bhi 0 hai.
- Total: zyada se zyada aakhri deadline, to `10^9` se neeche. Par course hatane se **pehle** chalta total `10^9 + 10^9` ho sakta hai, jo `2147483647` paar karta hai. **64 bits lo.**
- Barabari: kai plans me sabse zyada courses ho sakte hain; hum unme **sabse chhota** total print karte hain, jo ek hi number hai, to output unique hai.

> **Note:** Sawaal chhote hain par zaroori; ek jawab badla to hal badal jaata hai. Agar wo do courses ek saath padh sakti, to ye bilkul alag samasya hoti.

Ab input aur output samajh aa gaye. Chalo hal ki taraf chalte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
(5, 4)          ->  0 0
```

**Kyun ye example?** Ye bina jawab wala case hai: 5 din din 4 tak khatam nahi ho sakte. Hamara code `0 0` print kare, khaali plan par crash na ho.

```text
(3, 3) (3, 6)   ->  2 6
```

**Kyun ye example?** Dono courses **theek** apne aakhri din khatam hote hain: din 3 aur din 6. Jo program "usi din" ko late maanta hai, use yahan 1 course milta hai.

```text
(10, 10) (1, 11) (1, 11)  ->  2 2
```

**Kyun ye example?** Pehla course akele fit hota hai, par 10 din kha jaata hai. Agar use rakhein, to sirf ek aur course fit hota hai (wo din 11 par khatam hota hai), yaani 11 din me 2 courses. Agar use hata dein, to dono chhote courses fit hote hain, aur sirf 2 din me 2 courses milte hain. Ginti wahi, total chhota. Yahin "jo liya wo rakho" galat hota hai.

```text
(7, 7) (2, 8) (3, 9) (2, 9)  ->  3 7
```

**Kyun ye example?** Jaldi deadline wala ek lamba course teen chhote courses ko rokta hai. 7-din wala course rakhne par zyada se zyada ek aur course aata hai; use hatane par teen aate hain.

Haath se chalane ke liye hum pehla sample lenge: usme ek course hai jo lene ke baad hatana padta hai, ek course jo aate hi hatta hai, aur ek hi deadline wale do courses.

Kuch observations:

- **Plan hamesha deadline ke kram me chal sakta hai.** Agar plan kisi kram me kaam karta hai, to deadline se sort karne par bhi karta hai. Do padosi lo jahan baad wale ki deadline pehle ho, aur unhe badlo: pehli deadline wala course ab jaldi khatam hota hai, aur doosra ab wahan khatam hota hai jahan jodi pehle khatam hoti thi, jo pehli deadline ke liye time par tha, to apni baad wali deadline ke liye bhi time par hai. Sort hone tak dohraao.
- Badalna late kram ko theek bhi kar sakta hai: courses `(3, 9)` phir `(2, 4)` din 3 aur 5 par khatam hote hain, aur din 5 doosre ke liye late hai. Badalne par `(2, 4)` phir `(3, 9)` din 2 aur 5 par khatam hote hain: dono time par. Jodi abhi bhi din 5 par khatam hoti hai, par ab wahan khatam hone wale course ki deadline baad wali hai.
- To courses ka set kaam karta hai **tabhi aur sirf tabhi** jab deadline ke kram me har prefix total us course ki deadline se zyada na ho.
- Deadline se sorted courses me, kisi bhi chune hue set ka **aakhri** course set ke **total** par khatam hota hai. Isliye "total" aur "plan khatam hone ka din" ek hi number hain.
- Chhote courses achhe hain, par deadlines tay karti hain ki unki **kab** zaroorat hai. Na "shortest first" na "earliest deadline first, sab rakho" dono baaton ko use karta hai.

### Brute force

Chalo index 0 se shuru karte hain, jaise kaagaz par. `n` courses ke `2^n` sets hain. Har set ko deadline se sort karo aur har prefix jaancho. Sabse achha (ginti, total) rakho. 20 courses ke liye ye ek million sets hain; `10^5` ke liye sochna bhi bekaar.

Table behtar hai. Courses ko deadline se sort karo. `dp[j]` = **ab tak dekhe courses se theek `j` courses wala plan kam se kam kitne din le sakta hai**. Shuru me `dp[0] = 0` aur baaki infinite. Course `(d, e)` ke liye, `j` courses wala plan use **aakhir me** le sakta hai (abhi tak iski deadline sabse badi hai) agar `dp[j] + d ≤ e`:

```python
cs.sort()  # by deadline
dp = [0] + [INF] * n
for i, (e, d) in enumerate(cs):
    for j in range(i, -1, -1):
        if dp[j] + d <= e:
            dp[j + 1] = min(dp[j + 1], dp[j] + d)
# answer: the largest j with dp[j] < INF, and dp[j]
```

"Kam se kam din" rakhna sahi kyun hai? Barabar size ke plans me sabse chhota plan har wo course le sakta hai jo baaki le sakte hain, kyunki wo sabse jaldi khatam hota hai.

Chalo pehle sample ke liye ise haath se bharte hain, deadline se sorted: `(5,5) (2,6) (2,7) (4,12) (6,13) (3,13)`. Dash matlab "namumkin".

```text
course    dp[0] dp[1] dp[2] dp[3] dp[4] dp[5]
start       0     -     -     -     -     -
(5, 5)      0     5     -     -     -     -
(2, 6)      0     2     -     -     -     -
(2, 7)      0     2     4     -     -     -
(4, 12)     0     2     4     8     -     -
(6, 13)     0     2     4     8     -     -
(3, 13)     0     2     4     7    11     -
```

Value wala sabse bada `j` 4 hai, aur `dp[4] = 11`: jawab `4 11`. Row `(2, 6)` dekho: `dp[1]` 5 se 2 ho jaata hai, kyunki ek 2-din wala course 5-din wale se behtar 1-course plan hai. Row `(6, 13)` dekho: kuch nahi badalta, kyunki kisi bhi plan me 6 din jodne se wo din 13 ke baad khatam hota hai. Aur aakhri row me `dp[3]` 7 ho jaata hai: plan 2, 2, 3.

Ye table hamara `solutions/brute.py` hai. Ye sahi hai, par iski cost `O(n^2)` hai: `10^5` courses ke liye lagbhag `5 · 10^9` kadam, aur hamare anti test ke 70000 courses ke liye lagbhag `2.5 · 10^9`, Python me bahut dheema aur kisi bhi language me dheema.

Chalo **complexity ke dabbe** dekhte hain:

- `O(n log n)`: deadline se sorting (waise bhi chahiye), aur ek heap jisme har course par ek push aur zyada se zyada ek pop.
- `O(n)`: sort ke baad har course par `O(1)`. Mushkil: hume "plan ka sabse lamba course" chahiye, jo badalta rehta hai.
- `O(n^2)`: jo hamare paas hai.

> **Note:** Abhi mat socho kaunsa observation kaam aayega; sab dekho. Deadline ke kram wala observation hume courses ko ek-ek karke dekhne deta hai, naye course ko hamesha plan ke **ant** me jodte hue.

### Optimal

Chalo pehle sabse natural greedy aazmate hain.

**Galat raasta: "deadline se sort karo; course fit ho to lo, warna chhod do."** Ise `(10, 10) (1, 11) (1, 11)` par chalao. 10-din wala course fit hota hai: total 10. Pehla 1-din wala course din 11 par khatam hota hai: fit, total 11. Doosra din 12 > 11 par khatam hota: chhodo. Ye 2 courses aur 11 din print karta hai. Ginti sahi hai, par total nahi: 10-din wala course hatane se 2 din me 2 courses milte hain.

Ab sample, jahan ginti bhi galat ho jaati hai. `(5, 5)`: total 5, fit. `(2, 6)`: din 7 > 6 par khatam hota, chhodo. `(2, 7)`: din 7 ≤ 7, lo, total 7. `(4, 12)`: din 11, lo. `(6, 13)`: din 17, chhodo. `(3, 13)`: din 14, chhodo. Teen courses.

**Lekin ye galat jawab hai!** Sahi jawab 4 hai. Pehle liye 5-din wale course ne baad me aane wale saste courses ko rok diya. Auzaar ke thaile ke liye seekh: **jo greedy sirf jodta hai wo kabhi pehle ka chunaav sudhaar nahi sakta; use apna sabse bura chunaav wapas lene do.**

To chalo wapas lene ki ijaazat dete hain. Idea teen kadam me:

1. Courses ko **deadline se** dekho, aur har ek ko plan ke ant me **jodo**. Total `d` se badhta hai.
2. Agar ab `total ≤ e`, plan abhi bhi time par hai: har pehle ka course pehle time par tha, aur naya `total ≤ e` par khatam hota hai.
3. Agar `total > e`, plan late hai, aur theek karne ke liye theek ek course hatana hai. **Plan ka sabse lamba course hatao.** Wo naya bhi ho sakta hai ya koi purana.

**Ek** course hatana hamesha theek kyun karta hai? Jodne se pehle plan time par tha, to uska total pichhli deadline tak tha, jo zyada se zyada `e` hai. `d` jodne aur sabse lamba course `x ≥ d` hatane ke baad total `old total + d − x ≤ old total ≤ e` hai. Aur hataye gaye course se pehle ke courses ke end din wahi rehte hain, jabki uske baad wale `x` din pehle khatam hote hain. To sab phir time par hai.

**Sabse lamba** kyun? Do kaaran. Ginti: koi bhi course hatao, ginti wahi rehti hai, to ginti ko fark nahi padta. Jagah: sabse lamba hatane se **sabse chhota** total bachta hai, aage ke courses ke liye sabse zyada jagah. Chhota total baad me kabhi nuksaan nahi karta: har baad wale course ko bas `total + d ≤ e` chahiye.

Ginti ke liye **exchange argument**, thoda dhyaan se. Pehle `i` courses (deadline se) ke baad, maan lo hamare plan me `k` courses hain. Kya pehle `i` courses ka koi plan `k + 1` wala ho sakta hai? Har baar hamara plan bada hua, ek se bada hua; har baar hamne hataya, naya course purane size ke **kisi bhi** plan me nahi jud sakta tha: aisa plan, naye course par khatam hota hua, kam se kam `(the smallest total for k courses) + d` din leta, aur hamara total wahi sabse chhota total hai, jo pehle hi zyada tha. To hamari ginti hamesha sabse zyada mumkin hai, aur total us ginti ke liye hamesha sabse chhota. Humne ise hazaaron chhote random summers par table se bhi jaancha.

Ek **recap**:

1. Deadline se sort karo.
2. Har course ke liye: `d` ko **max-heap** me push karo, `d` ko `total` me jodo.
3. Agar `total > e`: sabse badi length pop karo aur ghatao.
4. Jawab `(heap size, total)` hai.

Plan ko do kaam chahiye: **length jodo** aur **sabse badi length hatao**. Ye max-heap hai.

Ye raha pseudocode:

```text
sort courses by deadline
heap = empty max-heap, total = 0
for each course (d, e):
    push d into heap
    total = total + d
    if total > e:
        total = total - pop the largest from heap
return (size of heap, total)
```

Chalo ise pehle sample par haath se chalate hain, sorted list ke index 0 se.

```text
course (5, 5):   push 5   total 5    5 <= 5    heap {5}
course (2, 6):   push 2   total 7    7 > 6     pop 5, total 2      heap {2}
course (2, 7):   push 2   total 4    4 <= 7    heap {2, 2}
course (4, 12):  push 4   total 8    8 <= 12   heap {4, 2, 2}
course (6, 13):  push 6   total 14   14 > 13   pop 6, total 8      heap {4, 2, 2}
course (3, 13):  push 3   total 11   11 <= 13  heap {4, 3, 2, 2}
answer: 4 courses, 11 days
```

Ye `4 11` hai, table aur expected output jaisa hi. Do tarah ke hatna dekho: `(2, 6)` par hatne wala course **purana** hai, 5-din wala; `(6, 13)` par wo **naya** hai, kyunki wahi sabse lamba hai.

Chalo doosre sample ka summer 2 bhi chalate hain, `(3, 3) (3, 6)`:

```text
course (3, 3):   push 3   total 3    3 <= 3    heap {3}
course (3, 6):   push 3   total 6    6 <= 6    heap {3, 3}
answer: 2 courses, 6 days
```

Dono jaanch barabari wali hain. `>` ki jagah `>=` ke saath pehla course hi hat jaata.

Ab chautha example, `(7, 7) (2, 8) (3, 9) (2, 9)`, jahan ek lamba course teen chhote courses ko rokta hai:

```text
course (7, 7):   push 7   total 7    7 <= 7    heap {7}
course (2, 8):   push 2   total 9    9 > 8     pop 7, total 2      heap {2}
course (3, 9):   push 3   total 5    5 <= 9    heap {3, 2}
course (2, 9):   push 2   total 7    7 <= 9    heap {3, 2, 2}
answer: 3 courses, 7 days
```

7-din wala course aate waqt time par tha. Ek kadam baad wo late plan ka sabse lamba course tha, to wo hata, aur do aur courses ke liye jagah bani.

**Total sabse chhota kyun hai, sirf ginti sabse badi kyun nahi?** Har course ke baad plan ko "ab tak ke apne size ka sabse achha plan" socho: sabse zyada courses, aur unme sabse kam din. Jab naya course fit hota hai, use jodne se agle size ka sabse achha plan milta hai, kyunki us size ke har plan ko naya course use karna hi padega (purane courses akele us size tak nahi pahunch sakte) aur uska baaki hissa hamare purane plan jitne ya zyada din leta hai. Jab naya course fit nahi hota, size badh nahi sakta, aur size bachaane ka sabse sasta tareeka hai hamare paas ke courses me se sabse lamba phenkna, naye ko milakar. Dono case me invariant bacha rehta hai, to aakhir me total sabse zyada courses ke liye kam se kam din hai.

**Bacha masla #1: comparison.** Late matlab `total > e`. Din `e` par khatam karna time par hai.

**Bacha masla #2: heap ki disha.** Hum **sabse lamba** hatate hain, to heap max-heap hai. Java ka `PriorityQueue` aur Python ka `heapq` min-heaps hain; galti se unke saath hum sabse chhota course hatate hain, aur plan late reh sakta hai.

**Bacha masla #3: ek hi deadline wale courses.** Unka aapas ka kram maayne nahi rakhta: har ek ant me judta hai, aur jab bhi total saanjhi deadline paar kare, sabse lamba hatta hai. Deadline se koi bhi stable ya unstable sort theek hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya pehle **deadline se sort** karte hain? Haan.
- Kya jaanch **`total > e`** hai? Haan.
- Kya heap **max-heap** hai? C++ `priority_queue<long long>` hai; Java ko `Collections.reverseOrder()` chahiye; Python `-d` push karta hai.
- Kya `total` **64-bit** hai? Haan, ye thodi der ke liye `2 · 10^9` tak ja sakta hai.
- Kya har naye course par **zyada se zyada ek** course hatate hain? Haan: humne dikhaya ki ek hamesha kaafi hai.
- Kya khaali plan `0 0` print karta hai? Haan: heap khaali hai aur total 0 hai.
- C aur JavaScript me ek chhota haath se likha max-heap hai.

[[code-tabs]]

> **Note:** Jab greedy sahi lage par tum use poori tarah saabit na kar pao, to use test karo. Dheemi table likho (ya chhote inputs ke liye `2^n` brute force), kuch hazaar random chhote summers banao, aur dono jawab milao. Agar kabhi fark aaye, to sabse chhota fail hone wala input aksar ek minute me galti dikha deta hai. Thos counterexample se seekha hua bataye gaye niyam se kahin zyada yaad rehta hai, isliye is editorial ka har galat raasta apne chhote example ke saath aata hai.

> **Note:** Dekho loop kitna chhota hai: push, jodo, shayad pop. Asli kaam wapas lene ka idea tha aur ye kaaran ki wo surakshit hai: sabse lamba course hatana kabhi ginti kam nahi karta aur sabse zyada jagah chhodta hai.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain. Har course juda jaata hai; jab plan late hota hai, sabse lamba course jaata hai.

[[visual:certificates-dry-run]]

### Time complexity kya hai?

Sorting ki cost `O(n log n)` hai. Har course ek baar push aur zyada se zyada ek baar pop hota hai, har ek `O(log n)`. Time complexity har summer `O(n log n)` hai, aur poori file par `O(N log N)` jahan `N ≤ 10^5`. Hamare 70000-course wale anti test ke liye ye ek sort aur zyada se zyada 140000 heap kaam hain, har ek lagbhag 17 levels gehra: kuch million kadam, table ke `2.5 · 10^9` ke saamne.

### Space complexity kya hai?

Heap zyada se zyada `n` lengths rakhta hai, aur sorted kram `n` entries leta hai: `O(n)`. Asal me heap theek abhi ka plan rakhta hai, to aakhir me uska size hi pehla number hai jo hum print karte hain; chune courses ki koi aur list nahi chahiye. Agar courses bhi print karne hon, to wahi heap unke indices rakh sakta hai. Brute force ki table ko bhi sirf `O(n)` memory chahiye thi; wo time par haari, memory par nahi.

### Dilchasp observations

- Ye "sabse bura chunaav wapas lo" wala pattern hai. Heap har chunaav ko aise yaad rakhta hai ki sabse bura dhoondhna sasta ho. Is chapter ki bus wali samasya se milao, jahan heap un pumps ko yaad rakhta tha jo humne **nahi** liye, taaki baad me ek le sakein.
- Deadline ka sort scheduling ke sawaal ko **ek-pass** sawaal bana deta hai: har naye course ki deadline ab tak sabse baad ki hai, to wo hamesha plan ke ant me jaata hai.
- Wahi greedy dono outputs ek saath deta hai. Sabse lamba course hatana ginti ko sabse achha rakhta hai aur saath hi total ko jitna ho sake chhota.
- Chhota achha hai, par "shortest first" **nahi**: bahut der wali deadline ka lamba course aasani se fit ho sakta hai, aur bahut jaldi deadline wale chhote courses bilkul fit na hon. Deadline ka kram aur heap milkar dono sambhaalte hain.
- Do heap greedies, do dishaayein. Bus wali samasya me heap un options ko rakhta tha jo humne use **nahi** kiye, aur zaroorat par unme se sabse achha lete the. Yahan heap un chunaavon ko rakhta hai jo humne **kiye**, aur zaroorat par unme se sabse bura chhodte hain. Dono ek baat par tike hain: der se badli cheez der se badalne ki koi extra keemat nahi leti.
- Hataya gaya course kabhi wapas nahi aata. Jaate waqt wo plan ka sabse lamba tha, aur har baad ka pal plan ko aur bhara hua banata hai, to wo phir sabse pehle jaata.

### Aam galtiyan

- **Badalne ki jagah chhodna.** Course sirf fit hone par lena, aur kabhi na hatana, zyada chhote courses wale plans miss karta hai. Hamare `early` aur `tight` tests ise pakadte hain.
- **`>` ki jagah `>=`.** Deadline wale din khatam karna time par hai. Hamare `exact` tests har course ko uske aakhri din khatam karte hain.
- **Min-heap.** Sabse chhota course pop karne se plan late aur jawab galat reh sakta hai.
- **Length se sort.** Ye deadlines ko andekha karta hai: jaldi deadline wala chhota course bhi namumkin ho sakta hai. Jaise `(1, 9) (4, 4)`: shortest first 1-din wala course din 1 par padhta hai aur phir 4-din wala din 5 par khatam karta hai, late; deadline ka kram dono fit karta hai.
- **`int` total.** `10^9` din ke do courses hatne se pehle `2 · 10^9` ka chalta total dete hain.
- **Summers ke beech reset na karna.** Pichhle summer ka heap ya total purane courses naye plan me jod deta hai. Yahan har test file me kai summers hain.
- **Bade input par `O(n^2)` table.** Sahi hai, par hamare 70000-course wale test par bahut dheemi.

### Edge cases jo hamare tests jaanchte hain

Ek course jo bas fit hota hai ya kabhi nahi, ek deadline wale do ek-din ke courses, `10^9` din ke courses, do courses jo saare `10^9` din theek bharte hain, har course theek apne aakhri din khatam, ek jaldi wala lamba course jise chhote courses ke liye hatna padta hai, koi course mumkin hi nahi, ek saanjhi deadline wale barabar courses, ek ginti par alag totals wale plans, aur ek file me `10^4` tak summers.

### Interview follow-ups

- "Chune hue courses print karo." Heap me `(d, index)` rakho; aakhir me heap hi plan hai; padhai ka kram print karne ke liye use deadline se sort karo.
- "Har certificate ki ek value hai, aur sabse zyada kul value chahiye." Tab sabse lamba hatana sahi nahi rehta; samasya weighted ban jaati hai, aur aam auzaar time par table ya value per day key wale heap ke saath zyada dhyaan wala exchange hai.
- "Wo tyohaaron ke liye zyada se zyada `k` din chhod sakti hai." Har deadline ko uske pehle ke khoye dinon se khiska do; greedy wahi rehta hai.
- "Course `i` din `r[i]` se pehle shuru nahi ho sakta, jab uske videos aate hain." Release din deadline-kram wala argument tod dete hain: ab khaali din majboori ban sakta hai. Ye version aam taur par bahut mushkil hai, aur interview me achha jawab hai ye kehna aur seemaayein poochhna.
- "Do students kaam baant-te hain." Ab ye do-machine scheduling ki samasya hai, aur simple greedy ab sabse achhi ginti nahi deta.

**Reflection se seekh purane idea se judti hai: deadline se sorting kaam ka kram deti hai, aur jo liya uska max-heap greedy ko apna sabse bura chunaav wapas lene deta hai, wahi "chunaav yaad rakho, sabse achha use karo ya sabse bura chhodo" idea jo is chapter ke har heap pattern me hai.**
