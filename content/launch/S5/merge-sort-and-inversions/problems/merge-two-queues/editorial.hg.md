## Samasya

**Students ki do queues hain, dono height ke hisaab se sorted. Unhe ek line me jodo, sabse chhota aage, aur barabar height par queue A ka student pehle jaaye. Nayi line ke labels (queue letter + 1-based jagah) print karo.**

```text
Input                 Output
4 3                   B1 A1 A2 A3 B2 A4 B3
150 152 152 160
148 152 165
```

`148` (B1) sabse chhota hai. Phir `150` (A1). Teen students `152` cm lambe hain: A2 aur A3, B2 se pehle aate hain, kyunki har tie queue A jeetti hai. Phir `160` (A4). Ab queue A khaali hai, to B3 (`165`) sabse peeche aata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal hai "barabar height par kya hota hai?" Poori samasya isi jawab par tiki hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **heights ki do lists** milti hain, `a` (queue A) aur `b` (queue B).
- Har list **pehle se sorted** hai, sabse chhota aage. Barabar heights saath-saath ho sakti hain.
- Hum **ek** line banate hain, sabse chhota aage, baar-baar kisi queue ke **front** se ek student le kar.
- Tie par **queue A ka student pehle jaata hai**. Ye chhoti baat nahi: yahi output tay karti hai.
- Hum **labels** print karte hain, heights nahi. Label queue ka letter aur us queue me **1-based** jagah hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<string> mergeQueues(const vector<int>& a, const vector<int>& b) {
    // two pointers: i at the front of A, j at the front of B
    // repeat: send the shorter front student (A on a tie)
    // copy whatever is left
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (do sorted lists), bahar kya aata hai (`n + m` labels), aur algorithm dono lists par aage se chalta hai.

### Input ke baare me sawaal

- Kya koi queue khaali ho sakti hai? **Nahi.** `n` aur `m` dono kam se kam 1 hain.
- Kya har queue sorted hai? **Haan**, non-decreasing: ek height dohra sakti hai.
- Kya A ki koi height B ki kisi height ke barabar ho sakti hai? **Haan.** Wahin tie ka niyam kaam aata hai.
- Kitne students? **Har queue me `5 · 10^4` tak**, to nayi line me `10^5` tak.
- Kitne lambe? **100 se 200 cm.** Kahin overflow nahi: hum heights jodte hi nahi.

### Output ke baare me sawaal

- Kya print karna hai? **Labels**, jaise `A3` ya `B1`, single space se alag, ek line me.
- Jagah 0-based hai ya 1-based? **1-based.** A ka aage wala student `A1` hai.
- Kya hamesha jawab hai? **Haan**: har student line me theek ek baar aata hai, to hamesha `n + m` labels hote hain.
- Kya do alag outputs sahi ho sakte hain? **Nahi.** Tie ka niyam kram poori tarah tay karta hai: har do students ka ek fixed kram hai.

> **Note:** Aakhri jawab har us samasya me jaanchna chahiye jiska output sorted ho. Agar tie kisi bhi taraf ja sakta, to judge ko special checker chahiye hota. Yahan statement wo chhoot hata deta hai, aur exact output ek hi hai.

### Kya store karein

Output labels maangta hai, par comparison ko heights chahiye. Hum dono height lists ko waise hi rakhte hain aur unpar indexes se chalte hain. Student ka label usi pal ke index se banta hai jab wo line me aata hai: `"A" + (i + 1)`. To hume pairs ya objects store nahi karne; index ko height (`a[i]`) aur jagah (`i + 1`) dono pata hain.

Ye chhoti par kaam ki aadat hai: koi structure banane se pehle dekho ki kya ek saada index hi saari zaroori jaankari rakhta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
A: 150          B: 150          ->  A1 B1
```

**Kyun ye example?** Ye sabse chhota mumkin case hai, aur ye tie hai. Ye turant batata hai ki A pehle jaata hai, tab bhi jab aur kuch alag nahi.

```text
A: 120 130 140  B: 150 160 170 180  ->  A1 A2 A3 B1 B2 B3 B4
```

**Kyun ye example?** A ka har student B ke har student se chhota hai. Teen steps ke baad queue A khaali hai, aur poori B **bach jaati** hai. Code ko wo bacha hua hissa copy karna hoga.

```text
A: 145 145 150 170 180  B: 145 160  ->  A1 A2 B1 A3 B2 A4 A5
```

**Kyun ye example?** Ye doosra sample hai. B1 ki jagah 1 hai aur A2 ki jagah 2, phir bhi A2 pehle jaata hai kyunki tie ka niyam **queue** ke baare me hai, jagah ke baare me nahi. Phir queue B khatam hoti hai aur A bach jaati hai.

Haath se chalane ke liye hum pehla sample lenge. Isme pehle B ka student hai, `152` par teen-taraf tie hai, aur end me bacha hua hissa hai, to ye merge ka har hissa dikhata hai.

Kuch observations:

- Nayi line ka pehla student sab me sabse chhota hai. Kyunki dono queues sorted hain, sabse chhota **do front students me se ek** hai. Kisi front student ke peeche koi bhi us front student se chhota nahi ho sakta.
- Us student ke jaane ke baad haalat pehle jaisi hai, bas ek queue ek se chhoti ho gayi. To wahi chunaav dohraata hai.
- Har chunaav **do numbers** dekhta hai aur `O(1)` time leta hai. Kul `n + m` chunaav hain.
- Jab ek queue khaali ho jaaye, compare karne ko kuch nahi. Doosri queue pehle se sorted hai, to uske baaki students waise hi aa jaate hain.

### Brute force

Sabse seedha idea: bhool jao ki queues sorted hain. Har student ko ek badi list me triple `(height, queue, place)` bana kar daalo aur list sort karo.

```python
students = []
for i in range(n):
    students.append((a[i], "A", i + 1))
for j in range(m):
    students.append((b[j], "B", j + 1))
students.sort()
```

Python triples ko item-by-item compare karta hai. Barabar height par wo queue letters compare karta hai, aur `"A" < "B"`, to A pehle jaata hai. Ek hi queue ke andar barabar height par wo jagah compare karta hai, to har queue apna kram rakhti hai. Yahi hamara niyam hai.

Ye sahi hai, aur chhote tests ke liye ek accha **checker** hai. Par ye `n + m` items sort karta hai, jiska kharcha `O((n + m) log(n + m))` hai, aur jo kaam pehle se ho chuka hai use phenk deta hai: dono queues hume sorted mili thi.

Ab complexity ki jaanch. Kya hum `O((n + m) log(n + m))` se behtar kar sakte hain?

- `O(n + m)` matlab ek pass, har student par `O(1)` kaam. Har student output me aana hi chahiye, to isse kam ho hi nahi sakta.
- Ek pass ke liye bina dhoondhe agla student jaanne ka tareeka chahiye. Upar wala observation theek wahi deta hai: agla student hamesha do fronts me se ek hai.

To `O(n + m)` hamara lakshya hai.

### Optimal

**Do pointers** rakho: `i` A ka front hai (A ka agla student jo abhi line me nahi aaya), aur `j` B ka front. Shuru me `i = 0` aur `j = 0`.

Jab tak dono queues me students hain:

- `a[i]` aur `b[j]` compare karo;
- agar `a[i] <= b[j]`, to student `A(i + 1)` line me aata hai aur `i` aage badhta hai;
- warna `B(j + 1)` aata hai aur `j` aage badhta hai.

Loop ke baad ek queue khaali hai. A ke baaki (agar hain) copy karo, phir B ke baaki (agar hain). In do loops me se sirf ek hi kuch karega, par hum dono likhte hain, kyunki hume nahi pata kaunsi queue khatam hui.

```python
def merge_queues(a, b):
    n, m = len(a), len(b)
    i, j = 0, 0
    res = []
    while i < n and j < m:
        if a[i] <= b[j]:
            res.append("A" + str(i + 1))
            i += 1
        else:
            res.append("B" + str(j + 1))
            j += 1
    while i < n:
        res.append("A" + str(i + 1))
        i += 1
    while j < m:
        res.append("B" + str(j + 1))
        j += 1
    return res
```

Chalo ise pehle sample par haath se chalate hain, index 0 se. `a = [150, 152, 152, 160]`, `b = [148, 152, 165]`.

```text
i  j  a[i]  b[j]  compare         joins  line so far
0  0  150   148   150 <= 148? no  B1     B1
0  1  150   152   150 <= 152? yes A1     B1 A1
1  1  152   152   152 <= 152? yes A2     B1 A1 A2
2  1  152   152   152 <= 152? yes A3     B1 A1 A2 A3
3  1  160   152   160 <= 152? no  B2     B1 A1 A2 A3 B2
3  2  160   165   160 <= 165? yes A4     B1 A1 A2 A3 B2 A4
4  2  -     165   A is empty      B3     B1 A1 A2 A3 B2 A4 B3
```

Saat students, saat rows, har row me ek label. Output match karta hai.

Chalo doosra sample bhi chalate hain, kyunki wahan doosri queue bachti hai. `a = [145, 145, 150, 170, 180]`, `b = [145, 160]`.

```text
i  j  a[i]  b[j]  compare         joins
0  0  145   145   145 <= 145? yes A1
1  0  145   145   145 <= 145? yes A2
2  0  150   145   150 <= 145? no  B1
2  1  150   160   150 <= 160? yes A3
3  1  170   160   170 <= 160? no  B2
3  2  170   -     B is empty      A4
4  2  180   -     B is empty      A5
```

Output `A1 A2 B1 A3 B2 A4 A5`, jaisa chahiye tha. Is baar doosra leftover loop kuch nahi karta aur pehla do students copy karta hai.

Pehli table ki rows 3 aur 4 dekho: wahi comparison `152 <= 152` A2 aur phir A3 ko B2 se pehle bhejta hai. Yahi tie ka niyam kaam kar raha hai. `<=` ke andar ka `=` hi poora niyam hai.

> **Note:** Merge `<=` ki wajah se **stable** hai. Stable matlab: do barabar items usi kram me nikalte hain jisme aaye the, agar hum maanein ki queue A, queue B se "pehle" khadi hai. Merge sort theek isi merge par bana hai, aur isi wajah se merge sort ek stable sort hai.

Ye hamesha sahi kyun hai, sirf hamare do samples par nahi? Ye raha tark teen lines me.

1. **Invariant:** har step se pehle, ab tak bani line me sab me sabse chhote students hain, sahi kram me, aur har intezaar karta student line ke aakhri student jitna ya usse lamba hai.
2. **Step:** agla student do fronts me se chhota hai. A ka har intezaar karta student kam se kam `a[i]` lamba hai, aur B ka har intezaar karta student kam se kam `b[j]` lamba, kyunki queues sorted hain. To chhota front sab intezaar karte students me sabse chhota hai, aur tie par A ka front theek wahi student hai jise niyam pehle chahta hai.
3. **End:** `n + m` steps ke baad koi intezaar nahi karta, aur invariant ke hisaab se poori line sahi kram me hai.

Is tarah ka tark (kya sach rehta hai, ek step use sach kyun rakhta hai, end me iska matlab kya hai) hi wo tareeka hai jisse tum khud ko, aur interviewer ko, yakeen dilaate ho ki greedy two-pointer loop sahi hai.

Ab ek galat raasta jo dekhne laayak hai. Bahut log comparison ulta likhte hain, "chhota lo; chhota nahi to B lo":

```python
if a[i] < b[j]:
    res.append("A" + str(i + 1))
    i += 1
else:
    res.append("B" + str(j + 1))
    j += 1
```

Pehle sample par, `152` vs `152` par test `152 < 152` false hai, to B2, A2 aur A3 se pehle aa jaata hai. Line `B1 A1 B2 A2 A3 A4 B3` ban jaati hai. Heights ab bhi sorted hain, to sahi lagta hai, par labels galat hain. **Seekh: jab tie ka niyam ho, to sirf sorted nateeja kaafi nahi. `<` ya `<=` tay karta hai ki tie kaun jeetega, to use soch kar chuno.**

Doosra galat raasta: "tie par wo student pehle jaaye jo apni queue ke front ke zyada paas hai". Ye queues ki jagah places compare karta hai, `i <= j`. Doosre sample par A2 (jagah 2) vs B1 (jagah 1) B1 ko pehle bhej dega. **Seekh: tie ka niyam shabdon ke hisaab se padho. "Queue A pehle jaati hai" sirf queue ki baat hai.**

Teesra wala chupa hua hai. Main loop ke baad kuch log sirf A ke baaki copy karte hain, kyunki unke test me A lambi queue thi. Pehle sample par B3 bacha hai aur bas gayab ho jaata hai: output me saat ki jagah chhe labels hain. **Seekh: two-pointer loop ke baad poochho "kaunsi taraf bach sakti hai?" Jawab aksar "koi bhi" hota hai, to dono sambhalo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya comparison `a[i] <= b[j]` hai (`=` ke saath), taaki tie A jeete? Haan.
- Kya har branch **apna** pointer badhati hai, A ke liye `i` aur B ke liye `j`? Haan.
- Kya label 1-based hai, `i + 1` aur `j + 1`? Haan.
- Kya do leftover loops hain, ek A ke liye aur ek B ke liye? Haan.
- Kya output ek line me single spaces ke saath hai? Haan. Hum poori line ek string me banate hain aur ek baar print karte hain, kyunki `10^5` tak chhote prints kuch languages me dheemi hongi.

C version strings nahi banata. Wo do arrays bharta hai: nayi line ke har student ka queue letter aur jagah, aur `main` unhe `%c%d` se print karta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par step-by-step dekhte hain: har frame ek student ka line me aana hai, queue A se, queue B se, ya bache hue hisse se.

[[visual:queues-dry-run]]

### Time complexity kya hai?

Main loop ka har step `i` ya `j` ko ek aage badhata hai, aur leftover loop ka har step bhi. Kul milakar `i`, `n` baar badhta hai aur `j`, `m` baar, to theek `n + m` steps hain, har ek `O(1)`. Time complexity `O(n + m)` hai: yahan zyada se zyada `10^5` steps.

### Space complexity kya hai?

Jawab me khud `n + m` labels hain, to output ke liye `O(n + m)`. Uske alawa merge sirf do pointers use karta hai: `O(1)` extra space.

### Dilchasp observations

- Merge kabhi peeche nahi dekhta. Jab ek student line me aa gaya, to baad me koi usse chhota nahi aa sakta, kyunki dono fronts us student jitne ya usse lambe hain.
- Comparisons zyada se zyada `n + m - 1` hain. Jab ek queue jaldi khatam ho, to bahut kam ho sakte hain: example `A: 120 130 140` me sirf 3 comparisons hote hain, aur B ke 4 students bina kisi comparison ke copy hote hain.
- Stable merge merge sort ka dil hai. Lesson ke merge sort me left half queue A banta hai aur right half queue B. Kyunki tie left half jeetta hai, barabar numbers kabhi jagah nahi badalte, aur poora sort stable hai.
- Merge ke liye dono queues sorted honi chahiye. Agar queue A `160 150` hoti, to front `160` apne peeche chhote `150` ko chhupa leta, aur fronts compare karne se lamba student pehle aa jaata. Shart "har queue sorted hai" hi "do fronts compare karo" ko kaafi banati hai. Jab merge, merge sort ke andar use hota hai, to recursion hi merge shuru hone se pehle dono halves ko sorted banati hai.
- Tie ke niyam ko sort key ki tarah bhi padh sakte hain: `(height, queue, place)` se sort karo. Merge theek wahi kram banata hai, par poore sort ki jagah ek pass me.

### Aam galtiyan

- `<=` ki jagah `<`: tie B jeet jaati hai.
- Tie ko queue ki jagah place se todna (`i <= j`).
- Sirf ek leftover copy karna, to doosri queue ka lamba hissa kho jaata hai.
- 1-based ki jagah 0-based places (`A0`) print karna.
- Sab kuch dobara sort karna: sahi hai, par sorted input ka tohfa bhool jaata hai.

### Brute force se jaanch

Aisi samasya ke liye **stress test** sasta hai. Ek chhota generator likho jo chhoti range ki heights (taaki tie aksar ho) se do chhoti sorted lists banaye, merge aur sort wala brute force dono chalao, aur outputs compare karo. Ise kuch hazaar baar dohraao. Sirf teen values ki heights ke saath lagbhag har run me queues ke beech tie hota hai, to `<=` ki jagah `<` pehle kuch runs me hi pakda jaata hai. Bahut alag sizes ke saath, jaise 1 aur 9, leftover wala bug bhi pakda jaata hai. Jab do programs alag jawab dein, to generator ka chhota input pehle se hi haath se debug karne laayak minimal example hai.

### Edge cases jo hamare tests jaanchte hain

Har queue me ek student (tie ke saath aur bina), sab students ki ek hi height (lagatar `10^5` ties), har A har B se chhota (poori B bachi), har B har A se chhota, har jode par tie, ek B student jo badi jagah wale kai A students se tie karta hai, aur `5 · 10^4` ki do poori queues.

### Interview follow-ups

- "Do nahi, `k` sorted queues merge karo." Unhe jodon me do-do karke merge karo, tournament ki tarah, ya `k` fronts ko heap me rakho. Dono tum aage miloge.
- "Ise in place karo, ek array me jisme pehle A aur phir B hai." Saadhe merge ko doosra array chahiye. In-place stable merging hoti hai par bahut mushkil hai; practice me hum ek temporary buffer lete hain, jaise merge sort karta hai.
- "Ab tie B jeete." `<=` ko `<` kar do. Ek character stability tay karta hai, isiliye wo code me ek comment ka haqdaar hai.

**Reflection ek naye idea ko purane se jodta hai: do sorted lists par two pointers "sab me sabse chhota dhoondho" ko "do fronts compare karo" bana dete hain, aur `<=` ka `=` hi wo wajah hai jisse merge sort barabar items ko kram me rakhta hai.**
