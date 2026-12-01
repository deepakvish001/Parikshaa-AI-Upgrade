## Samasya

**Kitaabein ek trolley par line me khadi hain. Wo sirf do siron par rakhi aur utaari jaati hain. `q` operations me se kisi ke bhi baad ek sawaal trolley ki sabse moti kitaab poochh sakta hai. Har sawaal ka jawab do, ya khaali trolley ke liye `-1` print karo.**

```text
Input          Output
13             8
2 5            5
1 8            3
2 3            2
5
3
5
3
5
1 7
1 2
4
4
5
```

Line `8 5 3` tak badhti hai. Phir `8` aur `5` baayen se jaati hain, `7` aur `2` baayen aati hain, `3` aur `7` daayen se jaati hain, aur sirf `2` bachti hai. Chaaron sawaal alag sabse moti kitaab dekhte hain, kyunki is sample me sabse moti kitaab agle sawaal se pehle trolley chhodti rehti hai.

## Samasya samjho

Ye revision ki samasya hai, to statement tool ka naam nahi leta. Wo library ki trolley ki baat karta hai. Chalo pehle kahani me structure dhoondhte hain, aur phir wo trick jo ise tez banati hai.

Chalo statement ko uske **key hisson** me todte hain:

- Kitaabein **dono siron** par judti aur hatti hain, beech me kabhi nahi. Ye ek **deque** hai.
- Sawaal trolley par abhi ki har cheez ka **maximum** poochhta hai.
- Trolley **khaali** ho sakti hai, aur khaali trolley par sawaal `-1` print karta hai.
- `10^5` tak operations hain, kisi bhi kram me mile hue.

Koi logic likhne se pehle, us function ki shakal likhte hain jise hum bharenge:

```cpp
vector<int> runTrolley(const vector<pair<int, int>>& ops) {
    // ops[k] = {code, x}; return the answers of the code-5 questions, in order
}
```

Abhi body nahi pata. Par input, output aur unke types pata hain.

### Input ke baare me sawaal

- Kya khaali trolley se kitaab utaari ja sakti hai? **Nahi**, input aisa kabhi nahi karta.
- Kya do kitaabon ki motai barabar ho sakti hai? **Haan.** Jawab phir bhi ek number hai.
- Kya trolley khaali hokar phir bhar sakti hai? **Haan**, kai baar.
- Kya saari utaarai ek sire par ho sakti hai? **Haan.** Aur wo baar-baar sire badal bhi sakti hai.
- Kya koi sawaal kisi kitaab ke rakhe jaane se pehle aa sakta hai? **Haan.** Tab jawab `-1` hai, jaise hamare doosre sample me.
- Kya operations ko kahani ki tarah samajh me aana zaroori hai, jaise kitaabein usi kram me utrein jisme rakhi gayi? **Nahi.** Koi bhi kram allowed hai, bas khaali trolley se koi kitaab na utre.

### Numbers ke baare me sawaal

- Kitaab kitni moti ho sakti hai? **Zyada se zyada `10^5`**, to har jagah `int` kaafi hai.
- Ek saath trolley par kitni kitaabein ho sakti hain? **`10^5` tak**, agar har operation kitaab rakhe.

### Output ke baare me sawaal

- Har sawaal ki ek line, kram se? **Haan.**
- Khaali trolley ke liye kya print hota hai? **`-1`.**

> **Note:** Yahan khatra galat jawab ka nahi, dheeme jawab ka hai. Ek saral solution jo har test par sahi hai, phir bhi operations ke ek khaas kram par bahut dheema ho sakta hai: aisi utaarai jo baar-baar sire badalti hai. Us kram ko yaad rakho; wahi poora design tay karta hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo module ke tools yaad karte hain aur dekhte hain ki kaunsa lagbhag fit hota hai.

**Running maxima wala stack.** Agar stack ki har entry neeche se us tak ka maximum bhi rakhe, to poore stack ka maximum bas top par rakhi value hai. Push aur pop `O(1)` hain, aur maximum bhi. Ye stack chapter ka "sabse halka laddoo box" idea tha, min ki jagah max ke saath.

**Do stacks se queue.** Do stacks se queue ban sakti hai: ek par push, doosre se pop, aur jab pop wala stack khaali ho, sab kuch udhar le jao. Har item zyada se zyada ek baar chalta hai, to ye amortized `O(1)` hai. Dono stacks me running maxima ke saath, queue ka maximum dono topon me bada hai. Queue chapter ne ise gcd ke saath use kiya tha.

**Observation 1: trolley ek deque hai, to dono stacks ko kitaabein deni padti hain.** **Baayen stack** me line ka baayan hissa rakho, top par sabse baayen kitaab, aur **daayen stack** me daayan hissa, top par sabse daayen kitaab. Baayen kitaab rakhna baayen stack par push hai; daayen, daayen stack par push. Kitaab utaarna pop hai, jab tak us side me kitaabein hain.

**Observation 2: maximum ab bhi aasaan hai.** Har kitaab do me se ek stack me hai, to sabse moti kitaab dono topon ke running maxima me badi hai. Khaali stack nahi ginta; dono khaali hon to `-1`.

**Observation 3: akela mushkil pal khaali side se utaarai hai.** Maan lo baayan stack khaali hai aur baayen ki kitaab jaani hai. Sabse baayen kitaab daayen stack ke **neeche** hai. Hume kitaabein udhar le jaani padengi. Sawaal ye hai: kitni?

Speed dhoondhne se pehle teen examples dekhte hain.

```text
2 5, 1 8, 2 3, 5, 3, 5   ->  8, 5
```

**Kyun ye example?** Ye hamare pehle sample ki shuruaat hai. Sabse moti kitaab, 8, chali jaati hai. Jo solution ek "ab tak sabse moti" number rakhta hai aur use sirf badhata hai, wo ab bhi 8 kehta hai. Jawab **neeche** bhi aa sakna chahiye.

```text
5, 2 4, 2 4, 1 4, 5, 4, 4, 5, 3, 5   ->  -1, 4, 4, -1
```

**Kyun ye example?** Ye hamara doosra sample hai. Shuru aur ant me khaali trolley par sawaal, aur ek jaisi motai ki teen kitaabein. Jab tak koi 4 bachi hai, jawab 4 rehta hai.

```text
1 1, 1 2, 1 3, 4, 5, 4, 5   ->  3, 3
```

**Kyun ye example?** Saari kitaabein baayen rakhi jaati hain, aur saari daayen se jaati hain. Pehli utaarai par daayan stack khaali hai, to baayen stack ko apne **neeche** se kitaabein deni padti hain. Ye hamare edge tests me se ek hai.

### Brute force

Pehla idea line ko deque me rakhna aur har sawaal par scan karna hai:

```python
best = -1
for x in row:
    if x > best:
        best = x
```

Ye sahi hai, aur ye hamara `brute.py` hai. Rakhna aur utaarna `O(1)` hain, par sawaal line ki lambai jitna padta hai. Trolley par `5 · 10^4` kitaabein aur uske baad `5 · 10^4` sawaal ke saath ye `2.5 · 10^9` steps hai. Hamare anti tests ki shakal theek yahi hai.

Doosra dheema idea zyada dilchasp hai, kyunki ye bina soche copy ki gayi queue trick hai: **jab ek side khaali ho, doosra poora stack udhar le jao.** Queue ke liye ye theek hai: items sirf push wale stack se pop wale stack ki taraf jaate hain, har ek ek baar. Deque ke liye ye toot jaata hai. `5 · 10^4` kitaabein daayen rakho, phir baayen, daayen, baayen, daayen, ... se utaaro. Pehli baayen utaarai saari kitaabein baayen stack me le jaati hai. Agli daayen utaarai daayan stack khaali paati hai aur sab wapas le jaati hai. Har utaarai poori line ko hilaati hai:

```text
50000 + 49999 + 49998 + ... ≈ 1.25 · 10^9 book moves
```

Theek is see-saw wala hamara anti test is idea ke saath C++ me do second se zyada leta hai. **Seekh: "har item ek baar chalta hai" queue ki khaasiyat thi, do stacks ki nahi. Jab items wapas bhi ja sakte hain, to amortized tark dobara karna padta hai.**

### Optimal

Fix chhota hai: **jab ek side khaali ho, doosre stack ka sirf aadha udhar le jao.**

#### Aadhe me baantna

Maan lo baayan stack khaali hai aur hume sabse baayen kitaab leni hai. Saari `m` kitaabein daayen stack me hain. Neeche se upar wo line baayen se daayen hain. Neeche ki `half = ⌈m / 2⌉` kitaabein lo, line ka baayan aadha, aur unhe baayen stack me aise rakho ki sabse baayen wali top par aaye. Baaki `m - half` kitaabein daayen stack me apne kram me rehti hain. Phir **dono stacks ke running maxima dobara banao**, kyunki daayen stack ne apna neeche ka hissa kho diya aur uske rakhe maxima un kitaabon ko ginte the. Ab baayan stack khaali nahi hai, aur hum use pop karte hain.

"Daayan stack khaali" wala case iska aaina hai, aur references me wahi `refill(src, dst)` function dono karta hai.

```python
def refill(src_val, src_max, dst_val, dst_max):
    half = (len(src_val) + 1) // 2
    moving = src_val[:half]
    staying = src_val[half:]
    src_val.clear()
    src_max.clear()
    for x in staying:
        push(src_val, src_max, x)
    for x in reversed(moving):
        push(dst_val, dst_max, x)
```

`len // 2` ki jagah `(len + 1) // 2` kyun? Ek kitaab ke saath `len // 2` 0 hai, kuch nahi chalta, aur pop fail hota hai. Upar round karna pakka karta hai ki kam se kam ek kitaab chale.

#### Aadha karna tez kyun banata hai

Ek refill `m` steps leta hai: doosre stack ki har kitaab ek baar chhui jaati hai. Ye bahut hai, to hume dikhana hai ki ye baar-baar nahi ho sakta. Dono stacks ke size ka antar, `D = |size(left) - size(right)|`, ek bachat khaate ki tarah lo:

- Push ya normal pop 1 step leta hai aur `D` ko zyada se zyada 1 badalta hai.
- Refill tab hota hai jab ek side khaali ho, to theek pehle `D = m`. Theek baad dono size `⌈m / 2⌉` aur `⌊m / 2⌋` hain, to `D` zyada se zyada 1 hai. Refill `m` leta hai, par `D` lagbhag `m` girta hai.

Har operation ka kharcha aur `D` ka badlaav milakar gino. Normal operations zyada se zyada 2 ginte hain. Refill `m` aur lagbhag `m` ki giraavat ginta hai, to phir ek chhota number. `D` 0 se shuru hota hai aur kabhi 0 se neeche nahi jaata, to asli kul kharcha is ginti se zyada nahi: saare `q` operations ke liye `O(q)`, har operation **amortized** `O(1)`. Ye amortized analysis chapter ka **potential argument** hai.

Sab kuch le jaane se milao: tab refill ke baad phir `D = m`, khaata kabhi chukta nahi, aur see-saw har step par `m` deta hai.

#### See-saw dobara, aadhe ke saath

Chalo bura pattern fix ke saath chalate hain aur ginte hain. Aath kitaabein daayen hain: `a b c d e f g h`, baayen se daayen. Phir utaarai baayen, daayen, baayen, daayen, ... chalti hai.

```text
remove left:  left empty, refill: m = 8, move a b c d (4 steps of 8)
              left top a, right top h. Pop a.        left: b c d    right: e f g h
remove right: pop h                                  left: b c d    right: e f g
remove left:  pop b                                  left: c d      right: e f g
remove right: pop g                                  left: c d      right: e f
remove left:  pop c                                  left: d        right: e f
remove right: pop f                                  left: d        right: e
remove left:  pop d                                  left: (empty)  right: e
remove right: pop e                                  both empty
```

Sirf pehli utaarai ne refill diya, 8 steps; baaki saat akele pops the. Sab kuch le jaane se 8, 7, 6, 5, 4, 3, 2 aur 1 steps lagte: har badlaav par poori line. Aadhe split ke baad dono taraf santulit hain, to agla refill tabhi aa sakta hai jab lagbhag aadhi kitaabein ja chuki hon. Yahi amortized seema hai, ek chhote case par dekhi gayi.

#### Kaunsi kitaabein chalti hain, aur kis kram me

Jab baayan stack khaali hai, baayen se jaane wali agli kitaab poori line ki sabse baayen kitaab hai. Daayen stack me wo **neeche** baithi hai, kyunki daayen stack ke top par sabse daayen kitaab hai. To chalne wali kitaabein daayen stack ka **neeche** wala hissa hain. Upar wala hissa le jaane se baayen stack ko line ke beech ki kitaabein milti, aur agli baayen utaarai galat kitaab le jaati.

Kram bhi maayne rakhta hai. Neeche wala hissa, neeche se upar padha jaaye to, line baayen se daayen hai: `a b c d`. Baayen stack ko sabse baayen kitaab **top** par chahiye, to hum unhe ulta push karte hain: `d`, `c`, `b`, `a`. Tab `a` top par hai aur pehle jaati hai. References ye Python me `reversed(moving)` se aur baaki languages me ulti ginti wale loop se karte hain.

#### Index 0 se haath se chalao

Pehla sample chalate hain. Har stack neeche se upar likha hai, `book|running max` ki tarah. Operations 0 se numbered hain.

```text
op 0  "2 5": right push 5           left []                right [5|5]
op 1  "1 8": left push 8            left [8|8]             right [5|5]
op 2  "2 3": right push 3           left [8|8]             right [5|5, 3|5]
op 3  "5":   max(8, 5) = 8                                                    answer 8
op 4  "3":   left pop 8             left []                right [5|5, 3|5]
op 5  "5":   left empty, right top max 5                                      answer 5
op 6  "3":   left empty: refill from right, m = 2, half = 1
             moving [5], staying [3]
             right rebuilt [3|3], left gets [5|5]; then left pop 5
                                    left []                right [3|3]
op 7  "5":   right top max 3                                                  answer 3
op 8  "1 7": left push 7            left [7|7]             right [3|3]
op 9  "1 2": left push 2            left [7|7, 2|7]        right [3|3]
op 10 "4":   right pop 3            left [7|7, 2|7]        right []
op 11 "4":   right empty: refill from left, m = 2, half = 1
             left from bottom: 7, 2; moving [7], staying [2]
             left rebuilt [2|2], right gets [7|7]; then right pop 7
                                    left [2|2]             right []
op 12 "5":   left top max 2                                                   answer 2
```

Jawab `8, 5, 3, 2` hain, jaisa expected tha. Op 6 dekho: agar hum daayen stack ke purane maxima rakhte, to `3` ab bhi chali gayi kitaab ka running max `5` uthaaye hota, aur op 7 5 jawab deta. Theek yahi hamara ek wrong solution hai.

#### Doosre sample par haath se

```text
"5":    both empty                                    answer -1
"2 4", "2 4", "1 4":   left [4|4], right [4|4, 4|4]
"5":    max(4, 4) = 4                                 answer 4
"4":    right pop                left [4|4], right [4|4]
"4":    right pop                left [4|4], right []
"5":    left top max 4                                answer 4
"3":    left pop                 both empty
"5":    both empty                                    answer -1
```

Barabari ko koi khaas dhyaan nahi chahiye: barabar kitaabon ka running maximum bas wahi motai hai. Aur yahan koi refill hua hi nahi, kyunki har utaarai ko apni side par kitaabein mili. Aam use me refills kam hote hain; wo sirf un patterns ke liye maayne rakhte hain jo warna dheeme hote.

#### Sawaal aasaan hissa hai

Stacks sahi shakal me hon to sawaal do nazar aur ek tulna hai. Har stack ka top us poore stack ka maximum rakhta hai, kyunki running maximum neeche se top tak naapa jaata hai. Trolley ki har kitaab do me se theek ek stack me hai, to dono top maxima me bada trolley ki sabse moti kitaab hai. Khaali stack ka koi top nahi, to hum use bas chhod dete hain; dono khaali hon to `-1` print karte hain. Kuch scan nahi hota, kuch nahi badalta, aur sawaal sabse bure case me bhi `O(1)` padta hai, sirf average me nahi. Solution ki saari hoshiyaari stacks ko is saste nazar ke liye taiyaar rakhne me hai.

#### Tests kaise bane

Random operations dheeme ideas ko kam hi dheema banate hain, to generator me khaas shakalein hain. **seesaw** aadhe operations jitni kitaabein daayen rakhta hai aur phir utaarai baayen aur daayen badalta hai, beech-beech me sawaal ke saath: yahi pattern "sab kuch le jao" ko todta hai. **tall** `5 · 10^4` kitaabein rakhta hai aur phir `5 · 10^4` sawaal poochhta hai: ye scanning todta hai. **falling** daayen sabse moti se sabse patli tak kitaabein rakhta hai aur phir har utaarai ke baad sawaal ke saath baayen se utaarta hai, to jawab har baar badalta hai, jo kabhi neeche na aane wala maximum pakadta hai. **tiny** 1 se 3 tak motai use karta hai, to barabari har jagah hai.

#### Dekhne layak galat mod

**Galat mod 1: ek maximum variable.** Har push par `best = max(best, x)` sirf badhte dher ke liye sahi hai. Yahan kitaabein jaati hain, aur jab sabse moti jaati hai to variable baasi ho jaata hai. **Seekh: jo maximum neeche aa sake use structure chahiye, variable nahi.**

**Galat mod 2: split ke baad baasi running maxima.** Stack ke running maxima uske neeche se naape jaate hain. Split neeche ka hissa hata deta hai, to uske upar ka har rakha maximum un kitaabon ko gin sakta hai jo ja chuki hain. Values ke saath max array ko bhi slice karna theek wahi galat numbers rakhta hai. **Seekh: jab stack ka neeche badle, to "neeche se" rakhi har cheez dobara banni chahiye.**

**Galat mod 3: sab kuch le jaana.** Sahi, aur utaarai ke see-saw par `O(q^2)`. **Seekh: amortized seema use ke ek pattern ki hoti hai. Pattern badlo (queue ki jagah deque) aur seema dobara check karo.**

**Galat mod 4: har sawaal par scan.** Sahi, aur jab trolley bhari ho aur sawaal bahut hon to `O(q^2)`. **Seekh: agar jawab aksar poochha jaata hai, to use taiyaar rakho.**

#### Brute force ke khilaaf check

Refill niyam wala structure lagbhag sahi likhna aasaan hai, aur yahan "lagbhag sahi" ka matlab hai ki hazaar operations me ek baar galat kitaab trolley chhodti hai. To us par bharosa karne se pehle humne do-stack solution aur scanning brute force ko har generator shakal ke bahut se chhote random tests par saath chalaya, 1 se 20 tak motai ke saath taaki jawab aksar badle, aur har jawab milaya. Isse wahi bugs pakde jaate hain jo hamare wrong solutions me hain: split ke baad baasi maxima, aisa split jo neeche ki jagah upar ka aadha le jaaye, aur sawaal me padha gaya khaali stack. Kisi bhi data structure samasya ke liye achhi aadat: pehle dheema, seedha version likho, use rakho, aur tez wale ko test karne me use karo.

#### Signals sunna

- "Dono siron par rakhi aur utaari jaati": ek **deque**.
- "Abhi ki sabse moti", jab kitaabein aati-jaati hain: ek running maximum jo **neeche** aa sake. Running maxima wala stack ek sire par ye kar sakta hai.
- "Dono sire" aur "running maximum": **do aise stacks**, har sire ke liye ek, wahi chaal jo do stacks se queue banane me thi.
- "Kitaabein udhar le jaana mehenga ho sakta hai": sabse bure pattern par **cost check** chalao, aur fail ho to sasti chaal design karne ke liye **potential argument** use karo. Aadha karna classic jawab hai.

Monotonic deque, sliding window maximum ka tool, yahan fit nahi hota. Wo tab kaam karta hai jab naye items ek sire par aayein aur purane doosre sire se jaayein. Yahan nayi kitaabein baayen bhi aati hain, aur monotonic deque ke paas "purane" sire par push hui item ke saath apna kram rakhne ka koi tareeka nahi.

> **Note:** Positions par segment tree bhi ye samasya hal karta hai: pehli kitaab ko position 0 do, baayen ki kitaabon ko -1, -2, ..., daayen ki kitaabon ko 1, 2, .... Trolley hamesha positions ki ek range hai, aur sabse moti kitaab range maximum hai. Ye har operation `O(log q)` hai aur `2q + 1` positions ka tree chahiye. Contest me ye achha jawab hai; do stacks is module ka tool hain, aur wo amortized `O(1)` hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya baayen stack ke top par sabse baayen kitaab hai, aur daayen ke top par sabse daayen? Haan.
- Kya har push `max(previous top max, x)` rakhta hai? Haan.
- Kya refill sirf tab hota hai jab jis side se pop karna hai wo khaali ho? Haan.
- Kya refill doosre stack ke neeche se `⌈m / 2⌉` kitaabein, kam se kam ek, le jaata hai? Haan.
- Kya refill ke baad **dono** stacks ke running maxima dobara bante hain? Haan.
- Kya sawaal dono top maxima me bada leta hai, khaali stack ko chhod kar, aur dono khaali hon to `-1` print karta hai? Haan.

[[code-tabs]]

C++ aur Java me har side ek chhota `Side` structure hai do arrays ke saath, motai aur running maxima, aur wahi `refill(src, dst)` dono dishaon me kaam aata hai. Java size counter ke saath saadi `int` arrays use karta hai, to `10^5` kitaabon ke liye koi `Integer` objects nahi bante.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Hum har refill dekhte hain, jab ek side khaali thi aur doosri side ka aadha udhar gaya, aur har sawaal, jo topon ke do running maxima padhta hai.

[[visual:trolley-dry-run]]

### Time complexity kya hai?

Refill ko chhod kar har operation `O(1)` hai, aur refill `O(m)` hai. Potential argument se refills apne se pehle ke operations se chukaaye jaate hain, to Time complexity kul `O(q)` hai, har operation amortized `O(1)`. Sab kuch le jaana see-saw par `O(q^2)` hai, aur bahut sawaalon ke saath scanning `O(q^2)` hai.

### Space complexity kya hai?

`O(q)`: motai ke do stacks aur running maxima ke do.

### Dilchasp observations

- Wahi do-stack idea queue, deque, maximum wali queue aur maximum wala deque deta hai. Sirf refill niyam badalta hai: queue ke liye "sab le jao", deque ke liye "aadha le jao".
- Running maxima har us kaam ke liye chalte hain jo neeche se upar joda ja sake: maximum, minimum, gcd, sum. Unhe undo nahi karna padta; pop bas top entry bhool jaata hai.
- Refill kram bhi theek karta hai: ek stack ka neeche doosre ka top ban jaata hai, to khaali sire ki kitaab sach me pehle nikalti hai.
- Potential `|size(left) - size(right)|` bahut se "khaali hone par santulan" wale structures ke baare me sochne ka achha tareeka hai.
- Refill kabhi line nahi badalta, sirf ye ki line kaise rakhi hai. Isiliye refill ke theek baad ka sawaal theek pehle jaisa jawab deta hai, aur undo ko kabhi refill undo nahi karna padta.

### Aam galtiyan

- Ek maximum variable jo kabhi neeche nahi aata.
- Jis stack ne kitaabein di uske running maxima dobara na banana.
- `len // 2` kitaabein le jaana, jo ek kitaab ke liye 0 hai.
- Poora stack le jaana, jo queue ke liye theek aur deque ke liye bahut dheema hai.
- Sawaal me khaali stack ka top padhna.
- Khaali trolley ke liye `-1` bhoolna.
- Sirf ek sire par utaarai ke saath test karna, to doosri disha ka refill kabhi chalta hi nahi.

### Hamare tests kaunse edge cases check karte hain

Khaali trolley par sawaal; ek kitaab rakhi aur utaari; saari kitaabein ek sire par rakhi aur doosre se utaari, taaki split chahiye; sabse moti kitaab baar-baar pehle jaati hai; sire badalti utaarai; barabar motai; khaali hokar phir bharti trolley; zyadatar sawaalon wale `10^5` operations; aur utaarai ka see-saw jo "sab le jao" ko bahut dheema bana deta hai.

### Interview follow-ups

- "'Sabse patli kitaab' ka jawab bhi do." Running minima bhi rakho; refill dono dobara banata hai.
- "'`t` se moti kitni kitaabein hain' ka jawab do." Running maxima ye nahi kar sakte. Motai par Fenwick tree, har push aur pop par update, `O(log V)` me kar sakta hai.
- "Kitaabein beech me bhi daali ja sakti hain." Tab line deque nahi rehti. Position se keyed balanced tree, ya skip list, chahiye.
- "Aakhri operation undo karo." Operations ka stack rakho; push undo karna usi sire par pop hai, aur pop undo karna bachaayi kitaab ka push. Refill ko undo nahi karna padta, kyunki wo line nahi badalta.
- "Kai trolleys, aur kitaabein ek trolley ke sire se doosri ke sire par jaati hain." Har trolley apne do stacks ki jodi hai; chaal ek par pop aur doosri par push hai, dono amortized `O(1)`.
- "Saabit karo ki aadhe ki jagah ek tihaai le jaana bhi chalta hai." Koi bhi tay hissa chaal ke baad `D` ko chhota rakhta hai, to wahi potential argument amortized `O(1)` deta hai; sirf constant badalta hai.

**Reflection: is samasya ne revision ke do ideas jode. Running maxima wale stacks sawaal ka jawab `O(1)` me dete hain, unme se do ek deque banate hain, aur amortized analysis ne dikhaya ki "aadha le jao" har operation ko average me `O(1)` kyun rakhta hai, jahan queue ka "sab le jao" `O(q^2)` padta.**
