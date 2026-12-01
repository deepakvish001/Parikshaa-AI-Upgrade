## Samasya

**`n` dinon ke run totals `r[i]` aur ek target `T` diye gaye hain. Lagataar dinon ke us sabse lambe stretch ki lambai print karo jiska ausat kam se kam `T` ho (theek `T` ausat bhi ginta hai), ya `0` agar aisa koi nahi.**

```text
Input          Output
6 4            2
3 1 6 2 1 5
```

Stretch `6 2` ka ausat theek 4 hai. Teen ya zyada dinon ka har stretch ausatan 4 se neeche hai, to jawab 2 hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye chhupe topic wali ladder problem hai. "Kam se kam `T` ausat wala sabse lamba stretch" sliding window jaisa lagta hai, par window tabhi chalti hai jab bura stretch badhkar kabhi accha na ho sake. Yahan ho sakta hai. Chaal hai ausat ko **prefix sums** se ek **jod** me badalna, aur phir sawaal ban jaata hai "jagahon ka sabse chauda pair jahan baad ka prefix sum neecha na ho", jiska jawab **monotonic stack** ek pass me deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Stretch **lagataar** dinon `i .. j` ka block hai.
- Uska ausat `(r[i] + ... + r[j]) / (j - i + 1)` hai, aur wo **kam se kam** `T` hona chahiye. Barabar ginta hai.
- Hume aisa **sabse lamba** stretch chahiye, aur sirf uski lambai.
- Agar koi din akela `T` tak na pahunche, to koi stretch nahi pahunch sakta, aur jawab 0 hai.
- `100000` tak din, `10^5` tak runs aur targets.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
int longestStretch(const vector<long long>& r, long long target);  // longest length, or 0
```

### Input ke baare me sawaal

- Kya kisi din 0 runs ho sakte hain? **Haan.** Shayad baarish ke din.
- Kya target har din se bada ho sakta hai? **Haan.** Tab jawab 0 hai.
- Kya din sorted hain? **Nahi.** Yahi ise dilchasp banata hai.

### Output ke baare me sawaal

- Ek number? **Haan**, lambai.
- Kya shuruaat chahiye? **Nahi.**
- Kya jawab `n` ho sakta hai? **Haan**, jab poore season ka ausat target tak pahunche.

### Speed ke baare me sawaal

- Kitne stretches hain? Lagbhag `n^2 / 2 = 5 · 10^9`. **Bahut zyada.**
- Kya two-pointer window ye kar sakti hai? Sirf tab jab window me "accha" monotone ho; hum dekhenge ki nahi hai.
- To hume lagbhag O(n) chahiye: prefix sums plus ek stack.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
T = 4, r = 3 1 6 2 1 5   ->  2
```

**Kyun ye example?** Ye pehla sample hai. Acche stretches chhote hain: `6`, `6 2` aur `5`. Stack ke liye ye accha pehla trace hai, aur target ke **theek** barabar ausat ko maana jaata dikhata hai.

```text
T = 5, r = 8 1 1 9 9   ->  5
```

**Kyun ye example?** Ye doosra sample hai, aur sliding window tod deta hai. Pehle teen din, `8 1 1`, ka ausat 5 se neeche hai. Jo window unhe chhod deti hai wo apni shuruaat unke aage le jaati hai. Par poore season ka, aakhir ke do 9s ke saath, ausat 5.6 hai. Sabse lamba accha stretch din 0 se shuru hota hai, ek buri shuruaat ke baad.

```text
T = 3, r = 0 0 0 0 15   ->  5
```

**Kyun ye example?** Chaar bure din aur ek shandaar din. Season ka har prefix bura hai, phir bhi poora season theek accha hai (5 dinon me 15 runs). Sirf poore stretch ke **total** ke baare me tark ise dekhta hai.

### Kaunsa auzaar, aur kyun

Do S5 auzaar saath fit hote hain. **Prefix sums** "stretch ka ausat kam se kam `T`" ko, har din se `T` ghatane ke baad, "do prefix sums ka farak kam se kam 0" me badalte hain. Tab sawaal hai "sabse chauda pair `i < j` jisme `P[i] ≤ P[j]`". Ye pairs ke baare me "kitni door" wala sawaal hai, jiska matlab S5 me **monotonic stack** hai: sirf wahi shuruaati jagahein rakho jo kabhi sabse acchi ho sakein (jo apne se pehle ki sab se neeche hain), aur unhe right se milao. Har jagah ek baar push aur ek baar pop hoti hai, to ye O(n) hai.

### Brute force

Har shuruaat aazmao aur right chalo:

```text
best = 0
for i in 0 .. n - 1:
    s = 0
    for j in i .. n - 1:
        s += r[j] - T
        if s >= 0: best = max(best, j - i + 1)
```

Ye sahi hai: `s` `i .. j` par `r - T` ka jod hai, aur stretch theek tab accha hai jab `s ≥ 0`. Ye hamara `brute.py` hai. `n = 100000` par ye lagbhag `5 · 10^9` steps karta hai; hamare C++ version ko 2 second se zyada lagte hain, aur hamare anti tests ise pakadte hain.

### Optimal

**Step 1: target ghatao.** `b[i] = r[i] - T` lo. Tab

```text
average(i .. j) >= T   <=>   r[i] + ... + r[j] >= T * (j - i + 1)   <=>   b[i] + ... + b[j] >= 0
```

Koi bhaag nahi, koi fractions nahi. Stretch theek tab accha hai jab uska `b` ka jod negative na ho.

**Step 2: prefix sums.** `P[0] = 0` aur `P[k] = b[0] + ... + b[k - 1]` lo. Din `i .. j - 1` par `b` ka jod `P[j] - P[i]` hai. To din `i .. j - 1` ka stretch, lambai `j - i`, theek tab accha hai jab

```text
P[i] <= P[j]
```

Hume `P[i] ≤ P[j]` wale pairs `i < j` par sabse bada `j - i` chahiye. Ise kabhi-kabhi array me **sabse chauda ramp** kehte hain.

**Step 3: sirf neechi shuruaatein maayne rakhti hain.** Maan lo `i < i'` aur `P[i] ≤ P[i']`. Tab `i'` kabhi sabse acchi shuruaat nahi ho sakti: jo bhi `j` `i'` ke saath chalta hai (`P[i'] ≤ P[j]`) wo `i` ke saath bhi chalta hai (`P[i] ≤ P[i'] ≤ P[j]`), aur `i` lamba stretch deta hai. To sirf kaam ki shuruaatein wo jagahein hain jinka prefix sum **har pehli jagah se neeche** hai. Left se right chalte hue ye strictly girta sequence banati hain. Inhe ek stack par push karo.

**Step 4: right se milao.** Ab `j` ko `n` se 1 tak neeche chalao. Jab tak stack ke top `i` ka `P[i] ≤ P[j]` hai, pair `(i, j)` accha hai: `j - i` record karo, aur `i` ko **pop** karo. Hum use pop kyun kar sakte hain? Is chaal me har baad ka `j` chhota hai, to wo `i` ko abhi record kiye gaye se chhota stretch dega. To `i` khatam. Pop ke baad stack par agli shuruaat aur left me aur **oonchi** hai, aur wo bhi `P[j]` me fit ho sakti hai, to hum jab tak ho sake pop karte rehte hain.

```text
P[0] = 0; P[k] = P[k - 1] + r[k - 1] - T
stack = []
for i in 0 .. n:
    if stack empty or P[i] < P[top]: push i
best = 0
for j in n down to 1:
    while stack not empty and P[top] <= P[j]:
        best = max(best, j - top); pop
```

**Step 5: kuch chhootta kyun nahi.** `(i*, j*)` ko sabse chauda accha pair maano. Step 3 se maan sakte hain ki `i*` stack par hai (`i*` par ya usse pehle ki sabse neechi shuruaat stack par hai aur kam se kam utni acchi hai). Jab chaal `j*` par pahunchti hai, kya `i*` pehle hi pop ho chuka? Sirf kisi `j > j*` se jisme `P[i*] ≤ P[j]`, par tab `(i*, j)` sabse chaude pair se chauda hota, jo namumkin hai. To `i*` abhi bhi wahan hai. Stack par uske upar ki har shuruaat uske right me aur usse neeche hai, to `≤ P[j*]` bhi, aur wo pehle pop hoti hain; phir `i*` `j* - i*` ke saath pop hota hai. To sabse acchi lambai hamesha record hoti hai.

### Pehle sample ka haath se run

`T = 4`, `r = 3 1 6 2 1 5`, to `b = -1 -3 2 -2 -3 1`.

```text
P = 0, -1, -4, -2, -4, -7, -6      (P[0] .. P[6])

push: i = 0 (0), i = 1 (-1), i = 2 (-4), i = 5 (-7)      stack = 0 1 2 5
      (i = 3 has -2, not below -4; i = 4 has -4, not below -4; i = 6 has -6, not below -7)

j = 6 (P = -6): top 5 (P = -7 <= -6): length 1, best 1, pop
                top 2 (P = -4 <= -6? no)
j = 5 (P = -7): top 2: -4 <= -7? no
j = 4 (P = -4): top 2 (P = -4 <= -4): length 2, best 2, pop
                top 1: -1 <= -4? no
j = 3 (P = -2): top 1: -1 <= -2? no
j = 2, j = 1: no
answer 2
```

Pair `(2, 4)` din 2 aur 3 ka stretch hai: `6 2`, ausat 4.

### Doosre sample ka haath se run

`T = 5`, `r = 8 1 1 9 9`, to `b = 3 -4 -4 4 4`.

```text
P = 0, 3, -1, -5, -1, 3

push: i = 0 (0), i = 2 (-1), i = 3 (-5)       stack = 0 2 3
j = 5 (P = 3): top 3 (-5 <= 3): length 2, pop
               top 2 (-1 <= 3): length 3, pop
               top 0 (0 <= 3):  length 5, pop    best 5
answer 5
```

Bilkul pehla `j` sab kuch pop kar deta hai, aur sabse chauda pair `(0, 5)` poora season hai.

### Shandaar aakhri din ka haath se run

`T = 3`, `r = 0 0 0 0 15`, to `b = -3 -3 -3 -3 12`.

```text
P = 0, -3, -6, -9, -12, 0

push: 0 (0), 1 (-3), 2 (-6), 3 (-9), 4 (-12)     stack = 0 1 2 3 4
j = 5 (P = 0): pops 4 (length 1), 3 (2), 2 (3), 1 (4), 0 (5)    best 5
answer 5
```

Season ka har prefix ek naya low hai, to sab stack par hain, aur akela end `j = 5` sabko pop kar deta hai. Aakhri pop sabse chauda hai: poora season, 5 dinon me 15 runs, ausat theek 3.

### Wrong turns

**Wrong turn 1: sikudti window.** "Window ko right badhao; jab tak uska `b` jod negative hai, left sira aage khiskao." Ye sahi tareeka hai jab saare `b` non-negative hon ya "accha" monotone ho, par yahan abhi buri window baad me acchi ban sakti hai. `T = 5` ke saath `8 1 1 9 9` par window pehle teen din chhod deti hai aur sirf `9 9` paati hai: 5 ki jagah lambai 2.

**Wrong turn 2: strict compare.** `P[i] < P[j]` use karna `T` se strictly upar ausat maangta hai. Statement barabari maanta hai: `T = 4` ke saath `6 2` accha hai. Strict version ise chhod deta hai.

**Wrong turn 3: `int` prefix sums.** `10^5` runs ke `100000` dinon aur `10^5` ya 0 ke paas `T` ke saath, `b` ke jod lagbhag `10^10` tak pahunchte hain. Java me `int` ghoom jaata hai, aur tulnaayein `P[i] ≤ P[j]` galat jawab deti hain.

**Wrong turn 4: floating point se ausat.** Ausat nikalne ke liye bhaag dena chhote numbers par chalta hai, par rounding ki pareshani bulaata hai, aur iske baare me sochna bahut dheema hai. `T` ghatana sab kuch exact integers me rakhta hai.

**Wrong turn 5: ek se galat.** Pair `(i, j)` din `i .. j - 1` ke liye hai, lambai `j - i`. `j - i + 1` use karne se har jawab ek zyada lamba hota hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `P` size `n + 1` ka hai, `P[0] = 0` ke saath? Haan.
- Kya shuruaatein sirf top se strictly neeche hone par push hoti hain? Haan, to stack strictly girta hai.
- Kya `j` `n` se 1 tak neeche chalta hai? Haan.
- Kya pop test `<=` ke saath `P[top] <= P[j]` hai? Haan.
- Kya lambai `j - top` hai? Haan.
- 64-bit prefix sums? Haan.

Languages par kuch baatein:

- **C++**: `P` ke liye `vector<long long>`, stack ki tarah `vector<int>`.
- **Java**: `P` ke liye `long[]`, `top` index ke saath `int[]` stack.
- **Python**: lists; integers kabhi overflow nahi hote.
- **C**: `long long` arrays.
- **JavaScript**: prefix sums lagbhag `10^10` ke andar rehte hain, `2^53` se bahut neeche, to saade numbers exact hain.

[[code-tabs]]

Code do chhote loops hai: ek kaam ki shuruaaton ka stack banata hai, doosra unhe right se milata hai.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: apne se pehle ki sab se neeche shuruaatein stack par jaati hui, aur right se ends unhe milate hue.

[[visual:run-rate-dry-run]]

### Time complexity kya hai?

`P` banana O(n) hai. Har index zyada se zyada ek baar push aur zyada se zyada ek baar pop hota hai, aur har `j` zyada se zyada ek fail hua test karta hai. To **time complexity** O(n) hai: brute force ke `5 · 10^9` ke against kuch lakh steps.

### Space complexity kya hai?

`P` aur stack ke liye O(n). Jab prefix sums sirf girte hain (har din target se neeche), to stack har jagah rakh sakta hai, aur tab jawab 0 hai: koi end apne se pehle ki shuruaat jitna ooncha nahi.

### Window idea kyun fail hota hai, ek tasveer me

`P` ko jagahon `0 .. n` par ek line ki tarah banao. Accha stretch do points ka pair hai jahan baad wala neecha nahi. Doosre sample me line `0, 3, -1, -5, -1, 3` chalti hai: upar, phir gehre neeche, phir wapas 3 tak upar. Sabse chauda accha pair bilkul pehle point (0) ko aakhri (3) se jodta hai. Jo window jod negative hote hi apni shuruaat khiskaati hai, wo asal me poochh rahi hai "kya current point shuruaati point se neeche hai?", aur gaddhe me wo haan kehkar aage badh jaati hai, kabhi jagah 0 par wapas nahi aati. Stack kabhi shuruaat "aage" nahi khiskaata; wo har naye low wali shuruaat rakhta hai, aur har end ko jitna door ho sake peeche dekhne deta hai.

### Code ko ek baar phir padho

Push loop `<` (strictly neeche) use karta hai. `<=` ke saath stack barabar values bhi rakhta; ye ab bhi sahi hai, kyunki barabar baad ki shuruaat kabhi behtar nahi, par ye extra kaam karta hai. `>` ya `>=` ke saath stack girne ki jagah chadhta aur tareeka toot jaata.

Milane wala loop shart sach rehne **tak** pop karta hai, sirf ek baar nahi. Shuruaat `i` pop karne ke baad stack par agli shuruaat aur left me aur oonchi hai, aur wo usi `j` me aur lambe stretch ke saath fit ho sakti hai. Doosre sample me `j = 5` lagataar teen shuruaatein pop karta hai.

### Dheema idea sach me dheema kyun hai

Brute force `n = 100000` par `n (n + 1) / 2`, lagbhag `5 · 10^9`, values jodta hai. Kasa hua C++ loop bhi hamare random anti test par lagbhag 2.3 second leta hai. Stack tareeka `P` banata hai (`10^5` jod), zyada se zyada `10^5 + 1` shuruaatein push karta hai aur har ek ek baar pop.

### Doosra tareeka: lows par binary search

Naye lows ka stack sorted hai: uske prefix sums neeche se upar girte hain. To kisi bhi end `j` ke liye, sabse left acchi shuruaat stack ki pehli entry (neeche se) hai jiska prefix sum zyada se zyada `P[j]` ho, aur wo **binary search** se mil sakti hai. `j` ko left se right chalana aur har baar binary search karna `O(n log n)` deta hai. Ye thoda dheema hai, par iska ek faayda hai: ye tab bhi chalta hai jab din ek-ek karke aayein, kyunki use kabhi bhavishya dekhne ki zaroorat nahi. Hamara right-se-left milana tez hai kyunki wo bhavishya use karta hai: wo jaanta hai ki baad ke `j` se pop hui shuruaat kisi pehle wale ke kabhi kaam ki nahi.

### Har language me prefix sums

Yahan har language ko prefix array 64-bit chahiye, aur har ek ko apne tareeke se.

- **C++**: `vector<long long> p(n + 1, 0)`; expression `p[i] + r[i] - target` `long long` me rehta hai kyunki `p[i]` hai.
- **Java**: `long[] p`; `r[i]` aur `target` ko bhi `long` ki tarah padho, ya ghatane se pehle cast karo.
- **Python**: koi seema nahi, par `p` phir bhi `n + 1` numbers ki list hai.
- **C**: `long long *p`, `T` padhte waqt `%lld`.
- **JavaScript**: `Float64Array` `2^53` tak ke integers exact rakhta hai, aur hamare jod usse bahut neeche rehte hain.

Overflow ka ek chupa roop hai `r[i] - target` ko `int` me nikalna aur sirf phir 64-bit jod me jodna. Yahan ye surakshit hai (farak `int` me aata hai), par products ke saath yahi aadat nahi, to ise notice karna faayde ka hai.

### Dilchasp observations

- Jawab theek tab `n` hai jab `P[n] ≥ P[0] = 0`, yaani jab poore season ka ausat `T` tak pahunche. Ye tez pehla check hai.
- Naye lows ka stack sirf `P` ke left hisse par nirbhar hai, aur milana sirf peeche dekhta hai. To tareeka asal me season ke do scans hai, ek aage aur ek peeche, aur `P` aur stack ke alawa kuch store nahi hota.
- Target badhana jawab ko sirf chhota kar sakta hai ya waisa rakhta hai: har `b` same rakam se girta hai, aur jo stretch bade target ke liye accha hai wo chhote ke liye bhi accha hai.
- Agar har din akela `T` tak pahunchta hai, to har `b` non-negative hai, `P` kabhi nahi girta, aur jawab `n` hai.
- Tareeka kisi bhi array me `P[i] ≤ P[j]` wala sabse chauda pair `i < j` dhoondhta hai, sirf prefix sums me nahi. Wahi code kisi bhi series ke liye "neechi reading aur baad ki kam se kam utni oonchi reading ke beech sabse lamba samay" ka jawab deta hai.
- Kam se kam `K` jod wale **sabse chhote** stretch ke liye (alag sawaal), sahi auzaar prefix sums par monotonic **deque** hai: ye deque chapter ki `shortest-profit-streak` problem hai.

### Shuruaatein naye lows kyun honi chahiye

**Har** jagah stack par push karke pehle ki tarah right se milana lubhaavna hai. Ye tareeka tod deta hai. `P = 0, 3, 1` lo. Har jagah push karne se stack neeche se upar `0 1 2` hai. `j = 2` ke liye top khud 2 hai (lambai 0, pop), phir top 1 hai, aur `3 ≤ 1` jhooth hai, to loop ruk jaata hai. Ye kabhi jagah 0 tak nahi pahunchta, jabki `0 ≤ 1` lambai 2 ka stretch deta.

Sirf naye lows rakhna ise theek karta hai. Tab stack me akela `0` hai (3 aur 1 0 se neeche nahi), aur `j = 2` use turant milata hai: lambai 2. Kaaran stack ke andar ka kram hai: naye lows left se right **girti** values ke saath push hote hain, to top ke neeche ki har entry ka prefix sum top se **ooncha** hai. Agar top `P[j]` me fit nahi hota, to uske neeche kuch bhi fit nahi ho sakta, aur rukna surakshit hai. Har jagah push karne se stack ka koi kram nahi, aur jaldi rukna acchi shuruaat chhod sakta hai.

### Kisi bhi jawab ke tez checks

- Jawab 0 aur `n` ke beech hai.
- Agar koi akela din `T` tak pahunchta hai, to jawab kam se kam 1 hai.
- Print hui lambai ke ek stretch ka ausat dobara nikalo (brute force use dhoondh sakta hai) taaki pakka ho ki wo sach me `T` tak pahunchta hai.
- Agar har din **aur** `T` me same number `d` jodo, to jawab nahi badalta, kyunki har `b` waisa hi rehta hai.
- Season ulta karne se jawab nahi badalta: stretch ulta padhne par apne din aur apna ausat rakhta hai.

### Tay lambai wala wahi sawaal

Ek kareebi rishtedaar poochhta hai: "kya theek `L` dinon ka koi stretch hai jiska ausat kam se kam `T` ho?" Use stack nahi chahiye: `L` dinon ki window khiskao, uska jod rakho, aur har step par `sum ≥ T · L` check karo, O(n) me.

To us check ke saath lambai `L` par binary search kyun nahi? Kyunki acchi lambaiyan **monotone nahi** hain. `T = 2` aur `r = 3 0 3` lo. Poore season ka ausat theek 2 hai: lambai 3 acchi hai. Har akela 3 accha hai: lambai 1 acchi hai. Par 2 dinon ke dono stretches, `3 0` aur `0 3`, ka ausat 1.5 hai: lambai 2 buri hai. Binary search maanta hai "agar `L` accha hai, to har chhoti lambai acchi hai", aur yahan ye jhooth hai, to wo galat jawab par kood sakta hai. Sabse-chauda-ramp stack aisi koi maanyata nahi rakhta: wo har kaam ke jagahon ke pair ko seedhe check karta hai.

### Hamare anti tests kaise bane hain

- **Target ke aas-paas random din**, `n = 100000`: `O(n^2)` brute force ke against.
- **Ek lamba bura daur, phir ek bahut accha daur**: sabse accha stretch jaldi shuru hota hai, sikudti window ke against.
- **Ek valley aur ek climb**: lagbhag `2.5 · 10^9` aur zyada ke prefix sums, `int` prefix sums ke against.
- **Theek `T` ausat wale kai stretches**: strict compare ke against.

### Apna code kaise test karo

0 se 9 runs aur 1 se 6 targets wale 1 se 30 lambai ke hazaaron random seasons par brute force se compare karo. Chhote numbers theek ausat aur lambe acche stretches aam banate hain. Phir speed ke liye `100000` dinon ka ek season, aur ek aisa jahan prefix sums `2^31` paar karein, chalao.

### Aam galtiyan

Inme se zyaadatar problem ko sliding window maanne se aati hain.

- Sikudti window.
- Milane wale test me `<=` ki jagah `<`.
- `int` prefix sums.
- `j - i` ki jagah lambai `j - i + 1`.
- Har index stack par push karna, jisse wo girta nahi rehta.
- Har `j` par sirf ek baar pop karna.
- Har stretch check karna: sahi, par bahut dheema.
- Lambai par binary search, jaise acchi lambaiyan monotone hon.

### Hamare tests ke edge cases

Target par theek ek din aur ek neeche (sabse chhote seasons), theek target ausat wale do din, sabse bade numbers, bilkul runs nahi, aakhir ka ek shandaar din jo poora season bacha leta hai, dono siron par shandaar din, har din theek target par, zigzags, beech me ek accha din, har din bas neeche, lambe bure daur ke baad acche, aur `2^31` paar ke prefix sums.

### Asli duniya me ye kahan dikhta hai

"Seema se kam se kam ausat wala sabse lamba daur" har jagah hai: sabse lamba daur jisme dukaan ne ausatan apna daily sales target poora kiya, mareez ki readings ka sabse lamba healthy-ausat wala stretch, sabse lamba daur jisme bus route ne apna samay-paalan target poora kiya. Har case me seema ghatana ausat ko jod banata hai, aur sabse-chauda-ramp stack ek pass me jawab deta hai.

Coach Mishra ke liye stack sponsor ko samjhaana aasaan hai: "Humne target se upar ya neeche runs ka chalta total likha. Season ka stretch accha hai jab uske ant par chalta total uski shuruaat se neecha na ho. Humne sirf wahi shuruaati points rakhe jo naye lows the, aur har ant ke liye, aakhri Ravivaar se peeche ki taraf, sabse door ka wo low milaya jise wo harata hai."

### Interview follow-ups

- "Ye bhi print karo ki stretch kahan shuru hota hai, barabari me sabse left." Lambai ke saath shuruaat record karo, aur barabar lambaiyon par chhoti shuruaat rakho.
- "Ausat kam se kam `T` aur stretch zyada se zyada `L` din lamba hona chahiye." Sabse-chauda-ramp chaal ab seedhe nahi chalti; `L` ki window ke saath prefix sums par deque madad karta hai.
- "Acche stretches gino." Ye `P[i] ≤ P[j]` wale pairs `i < j` ginna hai: S5 divide-and-conquer chapter ka merge sort counting, `O(n log n)` me.
- "Club ko zyada se zyada `T` ausat wala sabse lamba stretch chahiye (ek bura daur)." `r[i] - T` ki jagah `T - r[i]` use karo; wahi code use dhoondhta hai.
- "Kai targets `T` ke liye jawab do." Har target ko apna `P` chahiye, to har target O(n); bahut saare targets ke liye unhe sort karke structure dhoondho.
- "Din ek-ek karke aate hain; har ek ke baad aaj khatam hone wala sabse lamba accha stretch print karo." Har naye `j` ke liye tumhe `P[i] ≤ P[j]` wala sabse left `i` chahiye: prefix lows ke stack par binary search, jo din aane par valid rehta hai.

**Reflection: target ghatane par ausat ek jod ban jaata hai, aur stretch par jod prefix sums ka farak hai. Sabse lamba accha stretch tab jagahon ka wo sabse chauda pair hai jisme baad ka prefix sum neecha nahi, aur prefix lows ka girta stack, right se milaya gaya, use O(n) me dhoondhta hai.**
