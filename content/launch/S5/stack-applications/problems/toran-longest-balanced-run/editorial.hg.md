## Samasya

**Ek string me teen tarah ke brackets hain, `( ) [ ] { }`. Sabse lamba lagaatar balanced hissa dhoondho, aur uski lambai aur shuruaat print karo (1 se, tie par sabse left wala), ya `0 0` agar koi nahi hai. Ise stack ke saath ek pass me karo.**

```text
Input       Output
3           2 2
(()]        6 1
{[]}()      0 0
)(
```

`(()]` me sirf beads 2 aur 3 wala `()` balanced hai. Poora `{[]}()` balanced hai. `)(` me kuch bhi nahi.

## Samasya samjho

Turant code par mat koodo. "Kya ye string balanced hai?" stack ki wo pehli samasya hai jo sab seekhte hain. "Is string ka **sabse lamba balanced hissa** kya hai?" ek chhota badlaav lagta hai, par isme ek naya idea chahiye: **indices** ka stack jiske neeche ek **wall** ho.

> **Note:** Interview me bracket samasyaon ke baare me do cheezein poochho: "kitni kinds?" aur "lagaatar ya nahi?". Ek kind ke saath counter kaafi hai; kai kinds ke saath stack chahiye. Lagaatar ka matlab substring hai, subsequence nahi: hum beads chhod nahi sakte.

Chalo statement ko uske **key hisson** me todte hain:

- **Teen kinds** hain: `()`, `[]`, `{}`. Jodi **same kind** ki honi chahiye.
- Hissa **balanced** hai agar har opener baad me apni kind se band ho, aur jodiyan ek doosre ko na kaatein.
- Hume sabse **lamba** balanced **lagaatar** hissa chahiye.
- Hum uski **lambai** aur uski **shuruaat** print karte hain, **1 se** ginkar.
- Tie par hum **sabse left** wali shuruaat print karte hain.
- Agar kuch balanced nahi hai, to **`0 0`** print karte hain.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
pair<int, int> longestBalanced(const string& s) {
    // a stack of indices: a wall at the bottom, then the openers still waiting
    // one pass over s; at each closer that matches, measure the stretch that ends here
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek pass hai, stack par indices rakhta hai, aur do numbers lautata hai.

### Input ke baare me sawaal

- Kya string me sirf openers ho sakte hain, jaise `(((`? **Haan**: jawab `0 0` hai.
- Kya wo closer se shuru ho sakti hai? **Haan**, aur wo closer kabhi balanced hisse me nahi ho sakta.
- Kya ek akela bead kabhi balanced hai? **Nahi.** Balanced hisse ki lambai even hoti hai, kam se kam 2.
- Saari strings milakar kitni lambi? **200000 beads.**

### Balance ke baare me sawaal

- Kya `([)]` balanced hai? **Nahi.** Jodiyan kaatti hain: `)` ko top par `[` milta hai.
- Kya `(]` balanced hai? **Nahi.** Kinds alag hain.
- Kya `()[]` balanced hai? **Haan.** Agal-bagal do balanced hisse milkar balanced hain.
- Kya `([])` balanced hai? **Haan.** Jodi ke andar ka balanced hissa balanced hai.

> **Note:** Aakhri do jawab wo do niyam hain jo har balanced hissa banate hain: **jodna** (`A` phir `B`) aur **lapetna** (`(` `A` `)`). Hamara tareeka hisson ko theek inhi do tareekon se badhayega.

### "Lagaatar" kya mana karta hai?

`(]()` lo. Lagaatar ka matlab hai ki hum toran ko left me ek baar aur right me ek baar kaatte hain aur beech ka sab rakhte hain. Hum beech se `]` nikaal kar gap band nahi kar sakte, jaisa beads chhodne ki ijaazat hoti to kar paate. To `(]()` me sirf beads 3 aur 4 wala `()` balanced hissa hai, aur jawab `2 3` hai. Ye yaad rakhna hume dimaag me string ko "theek" karne se rokta hai: bura bead hatta nahi, wo **kaat-ta** hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
(()]        ->  ( () ]          ->  2 2
```

**Kyun ye example?** Isme ek opener hai jo kabhi band nahi hota (bead 1) aur ek galat kind ka closer (bead 4). Jawab beech wali chhoti jodi hai. Dono "bure" beads jawab ke bahar hone chahiye.

```text
{[]}()      ->  {[]} + ()       ->  6 1
```

**Kyun ye example?** Ek balanced hissa `{[]}` ke baad doosra, `()`, aata hai. Jab `)` aata hai, jawab ko 4 se 6 par koodna chahiye: dono hisse **judte** hain. Jo tareeka sirf milti jodi ko dekhe wo 2 kahega.

```text
()][{}      ->  () ] [ {}       ->  2 1
```

**Kyun ye example?** Lambai 2 ke do hisse. Niyam kehta hai sabse left wala jeetta hai, to jawab bead 1 se shuru hota hai, bead 5 se nahi.

Haath se chalane ke liye hum pehla sample lenge: isme ek andar ki jodi, ek galat kind ka closer, jodna, aur ek aisi string hai jisme koi balanced hissa nahi.

Kuch observations:

- Closer sirf **sabse paas ke abhi khule opener** se jodi bana sakta hai. Wo khule beads ke stack ka top hai.
- Agar wo sabse paas ka opener galat kind ka hai, to closer **nirasha** wala hai: koi balanced hissa use nahi rakh sakta. Tab koi balanced hissa use **paar** bhi nahi kar sakta.
- Jis closer ke liye koi khula bead hi nahi, wo bhi isi wajah se nirasha wala hai.
- To nirasha wale closers string ko alag-alag tukdon me kaat-te hain. Tukde ke andar har closer milta hai.
- Jab closer milta hai, to wahan khatam hone wala balanced hissa **abhi khule ya nirasha wale aakhri bead** ke theek baad shuru hota hai. Agar stack par **indices** rakhein, to us bead ka index pop ke baad naya top hai.

### Brute force

Sabse seedha idea har shuruaat check karta hai. Shuruaat `a` se ek naye stack ke saath right chalo. Har baar stack khaali ho, to `s[a..b]` balanced hai; sabse lamba rakho. Pehle nirasha wale closer par ruko.

```python
for a in range(n):
    st = []
    for b in range(a, n):
        if s[b] is an opener: push it
        elif it matches the top: pop; if st is empty: s[a..b] is balanced
        else: break
```

Ye sahi hai, aur `O(n^2)` hai. 200000 beads wali `()()()...()` jaisi string par koi shuruaat jaldi nahi toot-ti: har shuruaat ant tak chalti hai. Ye lagbhag `2 · 10^10` steps hain. Aur bhi saada, har substring alag se check karna `O(n^3)` hai; hamara brute solution yahi karta hai, sirf chhote tests par.

Barbaadi saaf hai: shuruaat `a` aur shuruaat `a + 1` wali walks lagbhag same jodiyan milaati hain. Hume har jodi **ek baar** milaani hai.

### Optimal

**Indices** ka ek stack rakho. Stack ke neeche hamesha ek **wall** hoti hai: aakhri nirasha wale bead ka index, ya shuru me `-1`. Wall ke upar un openers ke indices hain jo abhi apne closer ka intezaar kar rahe hain.

`i` ko left se right chalao:

- **Opener:** `i` push karo.
- **Top wale opener se milta closer** (stack me wall se zyada hai, aur `s[top]` `s[i]` ki kind ka opener hai): pop karo. Ab naya top is hisse se pehle ka aakhri abhi-khula bead hai, ya wall. Uske baad, `i` tak, sab balanced hai. To lambai `i - top` hai. Agar ye ab tak ke best se **strictly** lambi hai, to use record karo, shuruaat `top + 1` (0-based), jo 1 se ginne par `top + 2` hai.
- **Koi aur closer** (wall ke upar koi opener nahi, ya top par galat kind): ye nirasha wala hai. Poora stack phenk do aur `i` ko nayi wall banao: `stack = [i]`.

Ant me best lambai aur shuruaat jawab hain, ya `0 0` agar kuch nahi mila.

Python me core ye hai:

```python
stack = [-1]
best, start = 0, 0
for i in range(len(s)):
    c = s[i]
    if c in OPENERS:
        stack.append(i)
    elif len(stack) > 1 and s[stack[-1]] == OPEN_OF[c]:
        stack.pop()
        length = i - stack[-1]
        if length > best:
            best = length
            start = stack[-1] + 2
    else:
        stack = [i]
```

Yahan `OPENERS` teen kholne wale aakaaron ki string hai, aur `OPEN_OF` har closer ko uski kind ke opener se jodta hai.

Nirasha wale closer ke neeche ke openers phenk kyun sakte hain? Kyunki koi balanced hissa nirasha wale closer ko paar nahi kar sakta. Un openers ko apne right me closer chahiye, aur aisa koi bhi hissa nirasha wale bead ko rakhega. To wo kabhi balanced hisse ke andar band nahi ho sakte, aur ab maayne nahi rakhte.

"Lambai" wala kadam **jodna** muft me kyun sambhaalta hai? `{[]}()` dekho. `{[]}` band hone ke baad stack wapas sirf wall `-1` hai. Phir `(` push hota hai aur `)` use pop karta hai, aur naya top phir wall `-1` hai, to lambai `5 - (-1) = 6` hai. Hume kabhi "yaad" nahi rakhna pada ki `{[]}` balanced tha: wall apni jagah rahi, aur wall se naap dono tukdon ko dhak leta hai.

Chalo pehle sample par ise haath se chalate hain. Stack neeche se upar bana hai.

Line 1, `(()]`:

```text
i  bead  action                                  stack        best start
0  (     opener: push 0                          [-1, 0]
1  (     opener: push 1                          [-1, 0, 1]
2  )     matches s[1]: pop; length = 2 - 0 = 2   [-1, 0]      2    2
3  ]     top s[0] is '(' : wrong kind, wall      [3]          2    2
answer 2 2
```

Line 2, `{[]}()`:

```text
i  bead  action                                  stack        best start
0  {     push 0                                  [-1, 0]
1  [     push 1                                  [-1, 0, 1]
2  ]     matches: pop; length = 2 - 0 = 2        [-1, 0]      2    2
3  }     matches: pop; length = 3 - (-1) = 4     [-1]         4    1
4  (     push 4                                  [-1, 4]
5  )     matches: pop; length = 5 - (-1) = 6     [-1]         6    1
answer 6 1
```

Line 3, `)(`:

```text
i  bead  action                                  stack        best start
0  )     nothing above the wall: new wall        [0]
1  (     push 1                                  [0, 1]
answer 0 0
```

Baarah steps, aur output `2 2`, `6 1`, `0 0` expected wala hi hai. Line 2 me shuruaat dekho: bahar wala `}` band hone par wo 2 se 1 par jaati hai, kyunki hissa lapetne se **left** ki taraf badha. Shuruaat hamesha "top ke ek baad" hai, to wo apne aap stack ke peeche chalti hai.

> **Note:** Wall hi formula `i - top` ko hamesha chalne layak banati hai. Iske bina, `{[]}` ke baad stack khaali hota aur `top` hota hi nahi. Neeche wall `-1` ke saath, "hisse se theek pehle ka index" hamesha hota hai, aur nirasha wale closer ke baad wall us closer par chali jaati hai.

**Ye sahi kyun hai?** Daawa: har kadam ke baad stack `[wall, o1, o2, ..., ok]` hai, jahan `wall` aakhri nirasha wala bead (ya `-1`) hai, `o` wall ke baad ke abhi-khule openers ke indices hain, kram se, aur stack ke do padosiyon ke beech ka har hissa, aur aakhri ke baad `i` tak ka hissa, balanced hai. Opener ise sach rakhta hai: uske baad ka hissa khaali hai. Milta closer `ok` ko band karta hai; tab `o(k-1)` aur `i` ke beech ke beads `balanced + ( + balanced + )` hain, aur abhi band hua hissa apne pehle wale balanced hisse se judta bhi hai, to naye top ke baad ka poora hissa balanced hai. Nirasha wala closer kisi balanced hisse ke andar nahi ho sakta, to wo wall banta hai. Ab, `i` par khatam hone wala koi bhi balanced hissa `s[a..i]` stack ke kisi index ke theek baad shuru hona chahiye (warna wo ek khuli jodi kaatega ya nirasha wala bead rakhega), aur sabse lamba top ke theek baad shuru hota hai. To har milte closer par hum theek wahan khatam hone wala sabse lamba balanced hissa naapte hain, aur saare `i` me best jawab hai.

**Strict `>` ke saath sabse left kyun?** Same lambai ke do hisse alag beads par khatam hote hain. Sabse left wala pehle **khatam** bhi hota hai, to hamara pass use pehle naapta hai. `>` ke saath same lambai ka baad wala hissa use nahi badalta. `>=` ke saath aakhri wala jeet jaata.

### Ek aur `O(n)` tareeka: jawabon ka array

Ek doosra linear tareeka bhi jaanne layak hai, kyunki ye wahi "jodo aur lapeto" idea doosri taraf se dikhata hai. `end[i]` bead `i` par **khatam** hone wale sabse lambe balanced hisse ki lambai ho (koi na ho to 0). Opener ke liye `end[i] = 0`. Closer ke liye, `i - 1` par khatam hone wale hisse ki lambai `end[i - 1]` hai, to usse theek pehle ka bead `j = i - 1 - end[i - 1]` hai. Agar `j ≥ 0` aur `s[j]` `s[i]` ki kind ka opener hai, to `s[j..i]` ek balanced hisse ko lapetta hai, aur `j - 1` par khatam hone wale balanced hisse se jud bhi sakta hai:

```text
end[i] = end[i - 1] + 2 + end[j - 1]     (when s[j] matches s[i]; end[-1] counts as 0)
end[i] = 0                               (otherwise)
```

`{[]}()` ke liye ye `end = [0, 0, 2, 4, 0, 6]` deta hai, wahi lambaiyan jo hamare stack ne naapi. Dono tareeke `O(n)` hain. Stack wala version lesson ke zyada kareeb hai, aur uski wall "nirasha wale closer" ka niyam dikhati hai; array wale ko stack nahi chahiye par usme `j` aur `j - 1` indices par galti aasaan hai. Jise tum sabse achhe se samjha sako, wo chuno.

#### Ek galat mod: saari kinds ke liye ek counter

Ek kind ke bracket ke saath ek saaf trick ko stack chahiye hi nahi: do counters `open` aur `close` ke saath left se right chalo; jab barabar hon, `2 · close` ek balanced hissa hai; jab `close > open`, dono reset karo. Phir yahi right se left karo. Ye `O(n)` hai aur memory nahi leta. Teen kinds ke saath ye toot-ta hai, kyunki ye kabhi kinds compare nahi karta:

```text
(]      open = 1, close = 1: "balanced", length 2      (correct: 0 0)
([)]    open = 2, close = 2: "balanced", length 4      (correct: 0 0)
```

**Seekh: counters yaad rakhte hain kitne, stack yaad rakhta hai kaun se. Jaise hi kind maayne rakhe, stack chahiye.**

#### Ek galat mod: galat kind ka closer chhod dena

Kuch solutions galat kind ke closer ko shor ki tarah lete hain: na pop karte hain, na wall hilate hain.

```text
(])     i=0 push 0; i=1 ']' wrong kind: skip; i=2 ')' matches s[0]: length 2 - (-1) = 3
```

Jawab `3` even number bhi nahi hai, jo achhi chetavni hai. `]` naape gaye hisse ke andar baitha hai. **Seekh: jo closer mil nahi sakta use string kaatni chahiye. Wo nayi wall banta hai, aur usse pehle ka har opener bhula diya jaata hai.**

#### Ek galat mod: ties par `>=`

`if length >= best` ke saath string `()][{}` shuruaat 5 batati hai, sabse right wala hissa. Statement sabse left wala maangta hai. **Seekh: jab statement tie ka niyam bataye, to check karo kaunsa comparison use deta hai. Left se right scan me pehla mila hi sabse left hai, aur `>` use rakhta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya stack `[-1]`, yaani wall, se shuru hota hai? Haan.
- Kya closer pop se pehle "wall se zyada" **aur** "top par sahi kind" dono check karta hai? Haan.
- Kya lambai `i - top` pop ke **baad** naapi jaati hai? Haan.
- Kya shuruaat `top + 2` (1 se) hai? Haan.
- Kya nirasha wala closer poore stack ko `[i]` se badalta hai? Haan.
- Kya update `>` hai, `>=` nahi? Haan.
- Kya kuch na milne par jawab `0 0` hai? Haan: `best` aur `start` 0 se shuru hote hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: characters ki jagah indices, wall, aur nirasha wale closer ka matlab.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Har opener, har match aur har nayi wall ek frame hai. Indices ka stack aur uske top se naapi lambai dekho.

[[visual:toran-balanced-dry-run]]

### Time complexity kya hai?

Har bead zyada se zyada ek baar push aur ek baar pop hota hai. Reset ek saath poora stack phenkta hai, par jo bhi index wo phenkta hai wo ek baar push hua tha, to poore pass me resets kul milakar zyada se zyada `n` ke hain. Time complexity har string ke liye `O(n)`, kul `O(N)` hai jahan `N ≤ 2 · 10^5`.

Hamare anti test `()()()...()` par ise brute force se milao: har shuruaat wala scan lagbhag `2 · 10^10` steps karta hai, jabki index stack 200000 pushes aur 200000 pops karta hai. Yahan stack chhota bhi hai: wo wall aur ek opener se zyada kabhi nahi rakhta, kyunki har opener theek agle bead se band ho jaata hai. Gehre tests par ulta hai: stack ooncha ho jaata hai, par kaam phir bhi har jodi par ek push aur ek pop hai.

### Space complexity kya hai?

Stack har bead ka zyada se zyada ek index rakhta hai: `O(n)`. `((((...` ke liye wo har index rakhta hai. Stack ke alawa hum sirf `best`, `start` aur loop index rakhte hain, to extra memory theek stack hai aur kuch nahi.

### Dilchasp observations

- Jawab ki shuruaat hamesha "stack par maujood kisi index ke ek baad" hai. To stack har us hisse ki har sambhav shuruaat rakhta hai jo abhi badh sakta hai.
- Balanced hisse ki lambai even hoti hai. Agar tumhara program kabhi odd lambai print kare, to koi closer string kaate bina nikal gaya.
- Wall "string se pehle ke `-1` virtual index" ka kaam karti hai. Bahut si index-stack samasyayein yahi trick use karti hain: neeche ek sentinel taaki "pichhla index" hamesha ho.
- Har balanced hissa un jagahon par "blocks" me toot-ta hai jahan stack wapas same oonchai par aata hai. Jodne ka niyam theek wo blocks ek line me hain, aur lapetne ka niyam ek block ke chaaron taraf ek jodi. Hamara pass jude blocks ko kabhi store kiye bina naapta hai.
- Pehle sample ki line `(()]` dikhati hai ki intezaar karta reh gaya opener (bead 1) wall nahi hai. Wo stack par rehta hai, aur uske baad ke hisse usse naape jaate hain. Sirf closers wall ban sakte hain, kyunki opener baad me band ho sakta hai, jabki nirasha wala closer kabhi theek nahi ho sakta.
- Tareeka kabhi substring nahi banata aur kabhi do substrings compare nahi karta. Wo sirf indices ke saath kaam karta hai, isiliye `O(n)` hai.

### Aam galtiyan

- Saari kinds ke liye ek counter: `(]` aur `([)]` balanced lagte hain.
- Galat kind ke closer ko wall banane ki jagah chhod dena.
- Indices ki jagah characters push karna: tab lambai naapne ka koi tareeka nahi.
- Wall bhool jaana: aakhri opener pop karne par stack khaali, aur `top` crash karta hai ya kachra padhta hai.
- `i - top` ki jagah `i - top + 1` naapna: ek ki galti, kyunki `top` hisse se **pehle** ka bead hai.
- `>=` use karke sabse right wala tie batana.
- Shuruaat 1 ki jagah 0 se print karna.

### Hamare tests kaun se edge cases check karte hain

Ek bead, ek jodi, alag kind ke do beads, opener se pehle closer, `([)]` jaisi kaatti jodiyan, `(])` jaisi jodi ke beech galat kind ka closer, agal-bagal teeno kinds, shuru me intezaar karte openers, wall ke dono taraf lambai 2 aur 8 ke ties, jinme kuch balanced nahi aisi strings, jude hue nested blocks, sirf `(` aur `)` ki strings jinhe doosri kind ke kuch beads todte hain, aur `()()()...` jaisi lambi lagbhag-balanced strings jahan har shuruaat wale scan ka time khatam ho jaata hai.

### Ek lamba haath ka run: beech me reset

Sample sirf line ke ant me reset karta hai. Yahan ek reset string ko do hisson me kaat-ta hai, aur lamba hissa right me hai. String `([)]{[]}`:

```text
i  bead  action                                  stack       best start
0  (     push 0                                  [-1, 0]
1  [     push 1                                  [-1, 0, 1]
2  )     top s[1] is '[': wrong kind, wall       [2]
3  ]     nothing above the wall: new wall        [3]
4  {     push 4                                  [3, 4]
5  [     push 5                                  [3, 4, 5]
6  ]     matches: pop; length 6 - 4 = 2          [3, 4]      2    6
7  }     matches: pop; length 7 - 3 = 4          [3]         4    5
answer 4 5
```

Do walls ke baad naap index 3 se shuru hota hai. Indices 0 aur 1 wale `(` aur `[` purane stack ke saath phenk diye gaye, aur baad me koi unhe band nahi kar sakta: jo hissa karta wo walls ko rakhta.

### Beads ki jagah indices kyun?

Lesson ka checker khud beads push karta tha, kyunki use sirf kinds compare karni thi. Yahan hume **doori** bhi chahiye, aur bead ko nahi pata wo kahan hai. Index dono jaanta hai: `s[index]` kind deta hai, aur `i - index` doori. Ye pattern tum monotonic stack samasyaon me phir dekhoge: indices push karo, aur unke zariye values padho. Iski koi extra keemat nahi, aur ye har raasta khula rakhta hai.

### Khud test karo: ek stress test

Ek chhota generator likho jo chhaon aakaaron se 1 se 12 beads ki strings banaye, reference aur `O(n^3)` brute force ko hazaaron par chalao, aur pehle farak par ruko. Chhoti strings kaafi hain: is editorial ki har galti 4 beads ke andar dikhti hai (`(])`, `(]`, tie niyam ke saath `()()`). Jab outputs alag hon, to chhoti string ko `i`, stack, `best` aur `start` ki table ke saath haath se trace karo, theek upar ke haath ke runs ki tarah. Ye aadat, chhote random inputs par brute force, stack samasyaon ke zyaadatar bugs kisi judge se pehle pakad leti hai.

### Har language me

C++ me `st.assign(1, i)` ek call me poore vector ko ek wall se badal deta hai. Java aur C me stack lesson ki tarah `top` counter wala saada `int` array hai; reset bas `top = 0` aur ek push hai, to `O(1)` ka hai aur purane cells baad me bas overwrite ho jaate hain. Python aur JavaScript me `stack = [i]` ek nayi list banata hai; purani phenk di jaati hai. Paanchon ka total same `O(n)` hai, kyunki har index ek baar push hota hai.

### Tests kaise bane

Generator explicit stack ke saath random balanced strings banata hai (taaki bina recursion gehri strings bana sake) aur unhe akele galat beads se jodta hai. Doosre modes shuddh shor, `()[]{}` jodiyon ki lambi lines (har shuruaat wale scan ke anti tests), gehre nests, ek closer doosri kind se badle hue balanced tukde (one-counter aur skip-mismatch galtiyan pakadne ke liye), walls se alag barabar lambai ke tukdon ki lines (`>=` pakadne ke liye), aur doosri kind ke kuch beads se tooti ek kind ki strings banate hain.

### Khud jaancho

Har string ka jawab index stack se dhoondho. Har bead ke baad stack likho.

```text
{()}[        ->  4 1
]()()        ->  4 2
(([]){})     ->  8 1
```

Pehle me aakhri `[` push hota hai aur kabhi band nahi hota. Doosre me `]` index 0 par wall hai, aur usse naap doosra `)` aane par 4 tak badhta hai. Teesre me `{}` `([])` se judta hai, aur phir bahar ka `)` unhe lapetta hai, to shuruaat wapas bead 1 par aati hai.

### Ek gehri string, stack ki nazar se

`({[({[]})]}))` lo: chhe openers, chhe closers, aur ant me ek extra `)`. Chhe openers wall `-1` ke upar ek-ek karke stack par jaate hain:

```text
after the openers   [-1, 0, 1, 2, 3, 4, 5]
after ]             [-1, 0, 1, 2, 3, 4]       length 6 - 4 = 2
after }             [-1, 0, 1, 2, 3]          length 7 - 3 = 4
after )             [-1, 0, 1, 2]             length 8 - 2 = 6
after ]             [-1, 0, 1]                length 9 - 1 = 8
after }             [-1, 0]                   length 10 - 0 = 10
after )             [-1]                      length 11 - (-1) = 12
after the extra )   [12]                      a new wall
```

Har closer ek parat utaarta hai, aur naapi lambai har baar 2 badhti hai, kyunki hissa ek aur jodi lapetta hai. Extra `)` ko sirf wall milti hai aur wo nayi wall banta hai. Jawab `12 1` hai. Hamare gehre tests par stack isi tarah das hazaaron indices tak badhta hai; wo heap par ek array hai, to koi dikkat nahi.

### Reset kul milakar sasta kyun hai

Reset poora stack phenkta hai, jisme bahut se indices ho sakte hain. Kya ye har baar `O(n)` aur kul `O(n^2)` nahi? Nahi. Reset jo bhi index phenkta hai wo theek ek baar push hua tha, aur ek baar phenka gaya to kabhi wapas nahi aata. To saare resets milkar zyada se zyada `n` indices phenkte hain. Ye "har cheez ek baar push aur ek baar hatti hai" wala tark stack algorithm ko linear dikhane ka standard tareeka hai, tab bhi jab ek kadam bahut si cheezein hataye. Tum ise monotonic stacks ke liye phir use karoge.

### Interview follow-ups

- "Sirf ek kind ka bracket, aur `O(1)` extra memory." Two-counter trick use karo, left se right aur right se left.
- "Gino ki sabse badi lambai wale kitne balanced hisse hain." Ek counter rakho: lambai strictly badi ho to 1 karo, barabar ho to 1 jodo.
- "Sabse lamba balanced subsequence lautao, beads chhode ja sakte hain." Ye alag samasya hai. Ek kind ke saath greedy ginti chalti hai: har closer ko kisi pehle ke bina-jode opener se milao. Kai kinds ke saath intervals par dynamic programming chahiye. Pehle exact niyam poochho.
- "Bahut si substrings `s[l..r]` ke liye jawab do." Isi stack se milti jodiyan pehle nikaalo, phir segment tree use karo; ek bada kadam.
- "Kam se kam kitne beads hatao ki poori string balanced ho jaaye." Ek kind ke saath, ant me bache bina-jode beads; kai kinds ke saath dynamic programming chahiye.

**Reflection ek naye idea ko purane se jodta hai: lesson ka bracket checker characters push karta tha aur poochhta tha "kya ant me stack khaali hai?"; yahan stack indices rakhta hai aur har closer par poochhta hai "top kitna peeche hai?". Wahi pushes aur pops, ek aur jaankari ke saath, haan-ya-na wale check ko ek naap me badal dete hain.**
