## Samasya

**Jagah `p` par `n` tractor speed `v` se `D` par gate ki taraf aise raaste par chalte hain jahan koi overtake nahi kar sakta. Jo tez tractor pakad leta hai wo aage wale ke saath kaafila bana leta hai; theek gate par pakadna bhi ginta hai. Kaafilon ki ginti aur unke size pahunchne ke kram me print karo. Ise `convoys(D, tractors)` ke roop me likho.**

```text
Input        Output
3 10         2
0 2          1 2
8 1
5 1
```

8 wala tractor samay 2 par akela pahunchta hai. 5 aur 0 wale dono samay 5 par gate pahunchte hain, to saath pahunchte hain: 2 ka kaafila.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan code tay karne wale sawaal hain "kya theek gate par pakadna judna hai?" (haan) aur "do pahunchne ke samay kaise milaun?". Doosre sawaal me samasya ka sabse mushkil jaal chhupa hai.

Chalo statement ko uske **key hisson** me todte hain:

- Tractor **kisi khaas kram me nahi** diye gaye; sadak ka kram jagah se hai.
- Koi **overtake** nahi karta, to sadak par kram kabhi nahi badalta.
- Jo tez tractor **pakad leta** hai wo dheema hokar jud jaata hai; kaafile badh sakte hain.
- **Theek gate par** pakadna judna hai. "Gate ke baad" pakadna nahi.
- Hum kaafilon ki **ginti** aur unke **size** print karte hain, pehle pahunchne wala pehle.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> convoys(long long D, vector<pair<long long, long long>> tractors) {
    // returns the sizes of the convoys, the first convoy to reach the gate first
}
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki output group sizes ki list hai, aur groups sadak par **lagaataar** tractor hain, kyunki koi overtake nahi karta.

### Input ke baare me sawaal

- Kya jagahein sorted hain? **Nahi.** Hume unhe sort karna hoga.
- Kya do tractor ek jagah par ho sakte hain? **Nahi.**
- Kya koi tractor pehle se gate par ho sakta hai? **Nahi**, `p < D`, to har doori `D − p` kam se kam 1 hai.
- Numbers kitne bade hain? Jagah aur `D` `10^9` tak, speed `10^9` tak.

### Samay ke baare me sawaal

- Tractor **akela** kab pahunchta? Samay `(D − p) / v` par. Ye ek fraction hai, hamesha poora number nahi.
- Kya do fractions **bahut** paas ho sakte hain? **Haan.** Jaise `538888943 / 239506197` aur `538888934 / 239506193` me lagbhag `1.7 · 10^-17` ka fark hai. `double` me lagbhag 16 significant digits hote hain, to wo inhe barabar dekhta hai.
- To `a / b` ko `c / d` se kaise milayein? Integers se: `a / b ≤ c / d` theek tab jab `a · d ≤ c · b` (`b` aur `d` dono positive hain). Guna `10^9 · 10^9 = 10^18` tak jaata hai, jo signed 64-bit integer me aata hai (lagbhag `9.2 · 10^18` tak).

### Kaafilon ke baare me sawaal

- Kya kaafila kabhi phir tez hota hai? **Nahi.** Uska aage wala tractor apni speed rakhta hai, aur peeche wale sab uske peeche phanse hain.
- Kya ek kaafila doosre kaafile ko pakad sakta hai? **Haan**, agar uska aage wala tractor aage ke kaafile se tez hai. Tab dono ek kaafila ban jaate hain, aage wale ke peeche.
- Kya ye maayne rakhta hai ki sadak par pakad **kahan** hoti hai? **Nahi**, sirf ye ki gate se pehle (ya theek gate par) hoti hai ya nahi. Milne ki jagah hume kabhi nahi chahiye.

### Output ke baare me sawaal

- Kya hamesha kam se kam ek kaafila hai? **Haan**, `n ≥ 1`.
- Kya har tractor apna alag kaafila ho sakta hai? **Haan**, jab koi kisi ko nahi pakadta.
- Kya sab kuch ek kaafila ho sakta hai? **Haan**, jab aage wala tractor samay me sabse dheema ho.
- Kya hum tractoron ki jagah ya speed print karte hain? **Nahi**, sirf sizes. To hume kabhi yaad nahi rakhna ki kaunsa tractor kis kaafile me hai, sirf ki kitne hain.

> **Note:** "Fractions milana" floating point ke chupchaap fail hone ki purani jagah hai. Seedha niyam: agar inputs integers hain aur sawaal sirf "kaun bada" ya "kya barabar" hai, to integers me cross-multiply karo. Jaancho ki guna aate hain: yahan `10^18` 64 bits me aata hai, par 32 bits me nahi, aur JavaScript `Number` me theek-theek nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain. Ek line me plan: tractoron ko sadak ke kram me rakho, har ek ke liye tay karo ki wo aage wale group me judta hai ya peeche wale me, aur kabhi `double` mat use karo.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. `t = (D − p) / v` likho, wo samay jo tractor ko akele chahiye.

```text
D = 10:  p = 0, v = 5 (t = 2)   p = 5, v = 1 (t = 5)   ->   1 convoy: 2
```

**Kyun ye example?** Peeche wala tractor samay me tez hai (2 < 5), to wo gate se pehle pakad leta hai aur aage wale ke saath samay 5 par pahunchta hai.

```text
D = 100: p = 0..40 step 10, all v = 1   ->   5 convoys: 1 1 1 1 1
```

**Kyun ye example?** Same speed: doori kabhi kam nahi hoti. Aage wala tractor hamesha pehle pahunchta hai, aur koi kisi se nahi judta.

```text
D = 12:  p = 10 (t = 2), p = 8 (t = 1/2), p = 7 (t = 5), p = 5 (t = 1), p = 3 (t = 3), p = 0 (t = 12)
```

**Kyun ye example?** Ye pehla sample hai. Isme ek tractor hai jise ek tractor pakadta hai (10 wala) aur 7 par ek dheema tractor hai jo apne peeche ke do tractor ikatthe karta hai, jinme se ek (3 wala) 5 wale se dheema hai par 7 wale se phir bhi tez.

Haath se chalane ke liye hum yahi sample lenge.

Kuch observations:

- Koi tractor apne aage ke kisi tractor se **pehle** kabhi nahi pahunch sakta, kyunki wo unhe paar nahi kar sakta. To uska **asli** pahunchne ka samay khud aur apne aage ke sab tractoron ke akele samay me **sabse bada** hai.
- Sadak par do padosi theek tab ek kaafile me hain jab unke asli samay barabar hain: peeche wala gate se pehle ya gate par kahin pakad leta hai, aur tab se wo saath chalte hain.
- Sadak par peeche jaate hue asli samay sirf badh sakte hain: har tractor ka asli samay ek lambi list ka maximum hai.
- To aage se dekhein to naya kaafila theek wahan shuru hota hai jahan kisi tractor ka akela samay uske aage wale tractor ke asli samay se **bada** hai.

### Kaunsa tool aur kyun

Sadak ko peeche se aage padho. Har tractor poochhta hai: "mere peeche ke kaunse kaafile mujhe pakadte hain?" Wo kaafile jinka leader mujhse der se nahi pahunchta. Wo mere peeche ke **sabse paas** ke kaafile hain, unki ek line, aur pehla kaafila jo mujhse dheema hai line rok deta hai: wo mujhe kabhi nahi pakadta, aur apne peeche sabko rok leta hai. Yahi "agla dheema kab tak" wala clue hai, clue map ka **monotonic stack**: peeche ke kaafile stack par rakho, jo naye tractor me milte hain unhe pop karo, naya kaafila push karo. Stack par samay neeche se upar strictly ghatte hain, isiliye top se ek comparison har step tay karta hai. Doosra tool seedha hai: pehle jagah se **sort** karo, kyunki input sadak ke kram me nahi hai.

### Brute force

Pehle observation se seedha: aage se sort karo, aur har tractor ke liye uska asli samay khud aur aage ke sab tractoron ke akele samay ka maximum nikaalo:

```python
tr = sorted(tractors, reverse=True)     # front of the road first
for i in range(n):
    real[i] = max(alone[j] for j in range(i + 1))
neighbours with equal real times are one convoy
```

Exact fractions (Python me `Fraction`) ke saath ye sahi hai, aur yahi hamara `brute.py` hai. Par har maximum shuru se nikaalne me `O(n)` lagta hai, to poora `O(n^2)` hai: `30000 · 30000 / 2 = 4.5 · 10^8` fraction comparisons. Python me bahut dheema, aur C++ me bhi dheema. Python me lagbhag 10 million fraction comparisons prati second par, ek test ke liye lagbhag 45 seconds, jabki limit 3 hai.

(Dhyan se padhne wala dekhega ki maximum ko aage se chalte hue ek chalti value ki tarah rakha ja sakta hai. Isse sort ke baad `O(n)` scan milta hai, aur ye bilkul achha hal hai. Hum ise neeche phir milenge, usi stack ke ek doosre nazariye ki tarah.)

### Optimal

Jagah se sort karo, **sadak ka peechla hissa pehle**. Ab tak current tractor ke peeche bane kaafilon ka ek stack rakho. Har entry kaafile ke **leader** (uska aage wala tractor) ko `(distance, speed)` ki tarah rakhti hai, to uska samay `distance / speed` hai, aur kaafile ka `size`.

Har tractor `(p, v)` ke liye, `d = D − p` ke saath:

1. `size = 1`.
2. Jab tak stack khaali nahi aur top kaafile ka samay is tractor ke samay se **zyada nahi**, wo kaafila pakad leta hai (zyada se zyada gate par): uska size jodo aur pop karo.
   - Test `db / vb ≤ d / v` ko `db · v ≤ d · vb` likha jaata hai.
3. `(d, v, size)` push karo: ab ye tractor ek kaafile ka leader hai.

Ant me stack ka top aage wala kaafila hai, jo pehle pahunchta hai. Stack ko top se neeche padho.

```python
st = []
for p, v in sorted(tractors):
    d = D - p
    size = 1
    while st and st[-1][0] * v <= d * st[-1][1]:
        size += st[-1][2]
        st.pop()
    st.append((d, v, size))
return [c[2] for c in reversed(st)]
```

Chalo ise pehle sample par haath se chalate hain. Jagah se sorted: `0, 3, 5, 7, 8, 10`. Akele samay: `12, 3, 1, 5, 1/2, 2`.

```text
tractor  d   v   time   action                                  stack (bottom .. top), as time:size
p = 0    12  1   12     empty: push                             12:1
p = 3    9   3   3      top 12 > 3: push                        12:1  3:1
p = 5    7   7   1      top 3 > 1: push                         12:1  3:1  1:1
p = 7    5   1   5      top 1 <= 5: pop, size 2                 12:1  3:1
                        top 3 <= 5: pop, size 3                 12:1
                        top 12 > 5: stop, push                  12:1  5:3
p = 8    4   4   1      top 5 > 1: push                         12:1  5:3  1:1
p = 10   2   1   2      top 1 <= 2: pop, size 2                 12:1  5:3
                        top 5 > 2: stop, push                   12:1  5:3  2:2
```

Top se: `2 3 1`, aur 3 kaafile. Yahi expected output hai. Stack par samay neeche se `12, 5, 2` padhe jaate hain: top ki taraf strictly ghatte hue, jaisa kaha tha.

Ab doosra sample, `D = 10`, tractor `(0, 2), (8, 1), (5, 1)`. Sorted: `0, 5, 8`, samay `5, 5, 2`.

```text
p = 0   d 10  v 2   time 5   push                          5:1
p = 5   d 5   v 1   time 5   top 5 <= 5 (10 · 1 <= 5 · 2): pop, size 2, push   5:2
p = 8   d 2   v 1   time 2   top 5 > 2: push               5:2  2:1
```

Top se: `1 2`. `p = 5` wale pop ne barabari ke saath `<=` use kiya: 0 wala tractor 5 wale ko theek gate par pakadta hai.

Aur edge tests ka float jaal, `D = 10^9`, tractor `461111057` (speed `239506197`) aur `461111066` (speed `239506193`) par. Dooriyan `538888943` aur `538888934` hain.

```text
back tractor:  d = 538888943, v = 239506197
front tractor: d = 538888934, v = 239506193
test for "back catches front": d_back · v_front <= d_front · v_back ?
  538888943 · 239506193 = 129067239187723999
  538888934 · 239506197 = 129067239187723998
  129067239187723999 <= 129067239187723998 ?  No.
```

Peeche wala tractor samay me theek `1 / (239506197 · 239506193)` se dheema hai, lagbhag `1.7 · 10^-17`. Wo kabhi nahi pakadta: do kaafile, `1 1`. Integer guna me theek 1 ka fark hai, aur 64-bit arithmetic us fark ko bina pareshani ke dekhta hai.

> **Note:** `while` ka har test **naye** tractor ko uske theek peeche ke kaafile se milata hai, aur peeche ke tractoron se seedha kabhi nahi. Ye naye tractor ko sadak par uske theek peeche wale tractor se bhi nahi milata, jab tak wo apne kaafile ka leader na ho: jo tez tractor peeche ke kisi dheeme kaafile me jud chuka hai wo apne leader ke saath pahunchta hai, to sirf leader ka samay maayne rakhta hai. Itna kaafi hai, kyunki top ke neeche wala kaafila top se dheema hai (samay top ki taraf ghatte hain). Agar top nahi pakadta, to uske neeche koi bhi nahi pakad sakta: wo top ke peeche phansa hai.

### Stack sahi kyun hai

Invariant: **ek tractor process karne ke baad, stack me theek wahi kaafile hain jo ab tak process hue tractor aapas me banate hain, peeche (neeche) se aage (top) tak, aur leaders ke samay neeche se top tak strictly ghatte hain.**

- Jab naya tractor `T` aata hai (wo stack ke sabse aage hai), to wo apne peeche kaun kise pakadta hai ise sirf apne zariye badalta hai: peeche ka kaafila `T` ko theek tab pakadta hai jab uske leader ka samay `T` ke samay se zyada na ho. Top kaafila `T` ke peeche sabse paas hai. Agar wo `T` ko pakadta hai, to mil jaata hai. Agla kaafila purane top se dheema tha (strictly bada samay), aur ab `T` ke kaafile se milta hai, jiska samay `T` ka samay hai; to wo theek tab milta hai jab uska samay `T` ke samay se zyada na ho, jo wahi test phir se hai. Pehla kaafila jo `T` se dheema hai ruk jaata hai: wo aur uske peeche sab aur dheeme hain, aur `T` tak kabhi nahi pahunchte.
- Pops ke baad top (agar hai) ka samay `T` ke samay se strictly bada hai, to `T` push karne se samay strictly ghatte hue rehte hain.

Jab aakhri tractor process hota hai, stack kaafilon ki poori list hai. Uska top aage wala kaafila hai, sabse chhote samay wala, jo pehle pahunchta hai; neeche jaate hue har kaafila apne upar wale se strictly baad me pahunchta hai.

### Wahi cheez aage se dekhi hui

Sorted sadak ko **aage** se chalo, aur sirf current kaafile ka asli samay `T` rakho. Har agle tractor ke liye (peeche jaate hue), agar uska akela samay `T` se zyada nahi, to wo current kaafile me judta hai; warna wo naya kaafila shuru karta hai aur `T` uska samay ban jaata hai. Ye brute force ka "chalta maximum" version hai, aur sort ke baad ye bhi `O(n)` hai. Stack version aur ye version bilkul wahi cheez nikaalte hain; stack version wo hai jo peeche se "online" poochhe gaye sawaal par bhi chalta hai, aur yahi wo monotonic-stack pattern hai jo ye ladder practice karwaati hai.

Ek galat mod jo dekhne layak hai: "samay `(D − p) / v` hai, to `double` use karo". Lagbhag har random test par ye theek hai, aur yahi ise khatarnaak banata hai. `D = 10^9` ke saath jodi `p = 461111057, v = 239506197` aur `p = 461111066, v = 239506193` par peeche wala tractor aage wale se lagbhag `1.7 · 10^-17` der se pahunchta, to wo kabhi nahi pakadta: do kaafile. Dono divisions ek hi `double` par round hote hain, comparison `<=` "barabar" kehta hai, aur code unhe mila deta hai: ek kaafila. **Seekh: fractions ko integers cross-multiply karke milao; jaancho ki guna aate hain (`10^18` ko 64 bits chahiye).**

Doosra galat mod: `<=` ki jagah `<`, kyunki "pakadna matlab strictly tez hona". Statement kehta hai theek gate par pakadna ginta hai, aur doosra sample theek wahi case hai. **Seekh: jab statement barabari wale case par ek vaakya kharch kare, to tests me wo hoga.**

Teesra galat mod: sort karna bhool jaana. Stack ka logic maanta hai ki har naya tractor stack par pehle se rakhe sabke aage hai. Input ke kram me ye jhooth hai, aur jawab bekaar hai. **Seekh: jab koi scan kisi kram par nirbhar ho, to likho kaunsa kram, aur pakka karo ki data usi kram me hai.**

Chautha galat mod simulate karna hai: "padosiyon ke har jode ke liye nikaalo kab aur kahan milte hain, milan ko samay ke kram me process karo, aur milao". Milne ki events ke heap ke saath ise sahi banaya ja sakta hai, par ye lamba hai, milne ke samay ke liye bhi exact fractions chahiye, aur har milan mile hue kaafile ka agla milan badal deta hai, to purani events chhodni padti hain. Ye saara kaam ek aise sawaal ka jawab deta hai jo kabhi poochha hi nahi gaya (kab aur kahan). **Seekh: kisi process ko simulate karne se pehle poochho ki kya aakhri haalat ka seedha varnan hai. Yahan hai: tractor ka asli samay uske aage ke akele samayon ka maximum hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya list jagah se sorted hai, **sabse chhoti pehle** (sadak ka peechla hissa)? Haan.
- Kya doori `d = D − p` har tractor ke liye ek baar, 64-bit number ki tarah nikaali gayi? Haan, taaki use surakshit guna kiya ja sake.
- Kya samay ka comparison `db · v <= d · vb` **64-bit** integers me hai? Haan. JavaScript me ye `BigInt` hai.
- Kya ye `<=` hai, taaki gate par pakadna mile? Haan.
- Kya jawab stack ko **top se** padhna hai? Haan.
- Kya mila hua kaafila **naye** tractor ko leader rakhta hai? Haan: naya tractor aage hai, aur kaafila uski raftaar se chalta hai (wo samay me unme sabse dheema hai).

[[code-tabs]]

Languages ke notes:

- **C++:** ek chhote struct ke saath `vector<Convoy>`; `st.back()` top hai. `long long` guna surakshit hain: `10^9 · 10^9 = 10^18 < 9.2 · 10^18`.
- **Java:** stack teen saade arrays (`sd`, `sv`, `sz`) aur ek index `top` hai, jo har tractor ke liye object banane se bachata hai. Sort jagahon par `Long.compare` use karta hai.
- **C:** `qsort` ek aise comparator ke saath jo `(x > y) − (x < y)` lautata hai, kabhi `x − y` nahi, jo bade values par overflow kar sakta hai.
- **JavaScript:** jagahein `2^53` se neeche hain, to unhe `Number` ki tarah sort karna sateek hai, par guna nahi: comparison `BigInt` use karta hai.
- **Python:** integers kabhi overflow nahi hote, to code plan hi hai.

Input me do numbers ki 30000 lines hain, lagbhag 600 KB. Sab ek saath padho (Python me `sys.stdin.buffer.read().split()`, Java me `In` class, JavaScript me `readFileSync(0)`); dheeme tareekon se line-by-line padhna algorithm se zyada mehenga pad sakta hai. Output do chhoti lines hain, to print karna sasta hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har frame ya to theek peeche ke kaafile ko current tractor me milata hai ya current tractor ko ek kaafile ke leader ki tarah push karta hai.

[[visual:tractor-convoys-dry-run]]

### Time complexity kya hai?

Sort me `O(n log n)` lagta hai. Scan me har tractor ka kaafila ek baar push aur zyada se zyada ek baar pop hota hai, to saare `while` loops milakar zyada se zyada `n` baar chalte hain, plus har tractor par ek fail hua test. Scan `O(n)` hai, aur kul Time complexity `O(n log n)` hai.

### Space complexity kya hai?

Stack me zyada se zyada `n` kaafile: `O(n)`.

### Dilchasp observations

- Kaafilon ke pahunchne ke samay aage se peeche strictly badhte hain. To "jis kram me wo pahunchte hain" bas kaafilon ka sadak wala kram hai, aage wala pehle.
- Kaafile ka leader hamesha samay me uska sabse dheema sadasya hai, aur wo uska **aage** wala tractor hai. Baaki har sadasya ka akela samay leader ke samay se zyada nahi tha.
- Jawab is par nirbhar nahi ki pakad kahan hoti hai, sirf is par ki gate se pehle ya gate par hoti hai ya nahi. Isiliye hum milne ki jagah kabhi nahi nikaalte.
- Agar sabki speed barabar hai, to koi kisi ko nahi pakadta (doori kabhi kam nahi hoti), aur jawab 1 ke `n` kaafile hai. Agar aage wale tractor ka akela samay sabse bada hai, to jawab `n` ka ek kaafila hai.
- Stack `n` jitna ooncha ho sakta hai (jab koi kisi ko nahi pakadta) aur ek tractor ek saath bahut kaafile pop kar sakta hai (lambe tez group ke aage ek dheema tractor). Dono scan ki `O(n)` seema nahi todte, kyunki har kaafila entry kul milakar zyada se zyada ek baar pop hoti hai.

### Aam galtiyan

- Samay ko `double` ki tarah milana: lagbhag barabar fractions par chupchaap galat.
- `<=` ki jagah `<`: gate par pakadna nahi milta.
- C++ ya Java me `int` guna: `2^31` ke upar overflow.
- Jagah se sort na karna.
- Stack ko neeche se upar print karna (aakhri kaafila pehle).
- Naye tractor ko kaafile ki jagah uske theek peeche wale **akele** tractor se milana (kaafile ka leader koi doosra, dheema tractor ho sakta hai).

### Ek jaldi stress test

Chhoti sadakein banao (`D` 60 tak, speeds ek chhote set se jaise `1, 2, 3, 4, 6, 12`, taaki bahut exact ties hon) aur `brute.py` se milao, jo exact `Fraction` values use karta hai. Phir float jaal haath se banao: do tractor jinke samay me lagbhag `10^-17` ka fark ho, extended Euclid ki pehchaan `dA · vB − dB · vA = 1` se dhoondhe gaye. Hamare edge tests me teen aise jode hain.

### Tests har galat hal ko kaise pakadte hain

- **Doubles:** sirf lagbhag-barabar jodon wale edge tests ise pakadte hain, aur wo jaan-boojh kar wahan hain.
- **Strict `<`:** doosra sample, "sab samay 10 par pahunchte hain" wala test, "sab samay 1 par pahunchte hain" wala test, aur bade tie wale tests.
- **`int` guna:** bade random tests aur bade numbers wala edge test.
- **Sort nahi:** lagbhag sab kuch, pehle sample samet.
- **Har tractor ke liye aage dekhna (`O(n^2)`):** sahi, par 30000 tractoron wale tests use time limit se bahut aage le jaate hain.

### Stack ko ek tasveer ki tarah padhna

Kisi bhi pal stack "deewaron" ki list hai: har entry ek dheema tractor hai jo apne aur peeche ki agli deewar ke beech sabko rok kar rakhta hai. Jab naya tractor aage aata hai, to wo apne peeche har us deewar ko gira deta hai jo usse dheemi nahi (wo groups use pakad lenge), aur ek nayi deewar ban jaata hai. Ek deewar sirf ek baar girti hai. Ye wahi tasveer hai jo "next greater element" problems me hai: har element stack par tab tak intezaar karta hai jab tak uske aage koi usse bada ya barabar na aaye, aur theek tab pop hota hai.

### Hamare tests ke edge cases

Ek tractor; do tractor jo milte hain; lagbhag barabar samay jo nahi milne chahiye (teen jode); gate par theek pakadna; saare tractor ek hi pal pahunchte hue; `10^18` ke paas guna wale bade numbers; sabki same speed (1 ke 30000 kaafile); sabse dheema tractor aage (30000 ka ek kaafila); lehrein jahan kuch dheeme tractor lambe kaafile ikatthe karte hain; aur bahut exact ties wali sadakein.

### Interview ke follow-up sawaal

- "Har kaafile ke pahunchne ka samay bhi print karo." Ye uske leader ka samay `d / v` hai; sateek rehne ke liye ise reduced fraction ki tarah print karo. Pehle sample ke liye ye `2`, `5` aur `12` hai, har kaafile ke liye ek, aage wala pehle.
- "Aakhri `L` metre me sadak do lane chaudi hai, wahan overtake ho sakta hai." Tab `D − L` ke baad ki pakad nahi milti: `D` ki jagah `D − L` tak pahunchne ke samay se milao.
- "Tractor ek-ek karke ek side lane se sadak par aate hain, har ek baaki sab ke aage, aur har ek ke baad kaafilon ki ginti print karo." Ye theek hamara scan kram hai (peeche se aage), to har push ke baad stack ab tak ke tractoron ka jawab hai, aur uska size kaafilon ki ginti. Har update amortized `O(1)` leta hai.
- "Jagah aur speed `10^18` tak." Guna `10^36` tak jaate hain: 128-bit integers (C++ me `__int128`), Java me `BigInteger`, ya koi saavdhaan bina-division wala tareeka use karo.
- "Kuch tractor kharab hokar hamesha ke liye ruk jaate hain." Ruke tractor ki speed 0 aur samay anant hai: uske peeche sab uske kaafile me judte hain aur us kaafile ka koi kabhi nahi pahunchta. Kisi bhi cross-multiplication se pehle `v = 0` sambhalo, kyunki `d / 0` aisa fraction nahi jise is tarah milaya ja sake.

**Seekh: jis sadak par koi overtake nahi karta wo bhes badla hua stack hai: tumhare peeche ka sabse paas wala group hi tum tak pahunch sakta hai, aur ek dheema group apne peeche sabko rok leta hai. Pehle sort karo, fractions ko integers se milao, aur har item ko ek baar push aur ek baar pop hone do.**
