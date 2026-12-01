## Samasya

**`n` patang ek dor par bandhi hain. Dor patang `head` se shuru hoti hai, aur `next_k` wo patang hai jo patang `k` ke baad bandhi hai. Har patang ke liye dor par uske baad ki pehli strictly oonchi patang tak ke links gino (koi na ho to 0), aur jawab patang numbers ke kram me print karo.**

```text
Input              Output
6 3                1 1 4 0 0 2
6 5 1 0 4 2
2 4 5 1 7 4
```

Dor 3, 1, 6, 2, 5, 4 hai. Isi kram me unki oonchai 5, 2, 4, 4, 7, 1 hai. Patang 3 (oonchai 5) ko patang 5 (oonchai 7) tak pahunchne ke liye 4 links aage dekhna padta hai, jo dor par usse oopar udne wali pehli patang hai.

## Samasya samjho

Ye revision ki samasya hai. Statement patangon aur dor ki baat karta hai, lists ya stacks ki nahi. Par "ek ke baad ek bandhi" aur "theek baad bandhi patang" linked list ke shabd hain, aur "aage ki pehli jo oonchi ho" ek stack chapter ka sawaal hai. Chalo dheere padhte hain aur dono dhoondhte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Patang ek **chain** banati hain: `head`, phir `next[head]`, phir `next[next[head]]`, ..., `0` par khatam. Ye array me rakhi singly linked list hai, pointers chapter ka "array pool".
- Patang ke **numbers** chain ke kram me nahi hain. Patang 1 kahin bhi bandhi ho sakti hai.
- Har patang ke liye hum chain par **aage** dekhte hain, haath se door.
- Hume **pehli** patang chahiye jo **strictly** oonchi ho, aur hum **links** ginte hain, patang numbers nahi.
- Jawab **patang number ke hisaab se** print hote hain, `1` se `n` tak.

Koi logic likhne se pehle, us function ki shakal likhte hain jise hum bharenge:

```cpp
vector<int> higherKiteGaps(int head, const vector<int>& nxt, const vector<int>& h) {
    // return gap[1..n]: links from kite k to the first strictly higher kite after it, or 0
}
```

Abhi body nahi pata. Par input, output aur unke types pata hain.

### Input ke baare me sawaal

- Kya patang number ke kram me bandhi hain? **Aam taur par nahi.** Kuch tests unhe kram me baandhte hain, kuch ulte, zyadatar random kram me.
- Kya har patang ek hi dor par hai? **Haan.** `head` se links har patang par ek baar jaate hain aur `0` par khatam hote hain.
- Kya do patang ek hi oonchai par ud sakti hain? **Haan**, aur oonchai zyada se zyada `10^4` hai, to barabar oonchai aam hai.
- Kya `n` 1 ho sakta hai? **Haan.** Akeli patang ko 0 milta hai.
- Kya dor par pehli patang hamesha patang 1 hai? **Nahi.** Wo patang `head` hai, jo koi bhi number ho sakta hai. Aakhri patang wo hai jiska `next` `0` hai.

### Numbers ke baare me sawaal

- Jawab kitna bada ho sakta hai? **Zyada se zyada `n - 1`**, jab dor ki pehli patang ka jawab aakhri patang ho.
- Kya 64 bits chahiye? **Nahi.**

### Output ke baare me sawaal

- Kis kram me? **Patang number ke hisaab se**, dor par position ke hisaab se nahi.
- Jis patang ke baad koi oonchi patang nahi, uske liye kya print hota hai? **`0`.**

> **Note:** Is samasya me do kram hain: patang **numbers** ka kram aur **dor** ka kram. Kaam dor ke kram me hota hai; print number ke kram me hota hai. Inhe mila dena yahan sabse aam galti hai, aur hamare do wrong solutions theek yahi karte hain, do alag tareekon se.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo dono kramon ko ek-ek karke lete hain.

**Observation 1: pehle list ko row banao.** Sawaal "mere baad pehli oonchi patang" dor par positions ke baare me hai. `head` se links par ek baar chalne se patang dor ke kram me mil jaati hain:

```text
head = 3 -> next[3] = 1 -> next[1] = 6 -> next[6] = 2 -> next[2] = 5 -> next[5] = 4 -> next[4] = 0
row of kites:   3  1  6  2  5  4
their heights:  5  2  4  4  7  1
```

Ab kisi patang ka jawab oonchaiyon ki row me "agle strictly bade element tak ki doori" hai, aur positions me doori theek links ki ginti hai.

**Observation 2: jis patang se koi oonchi aage nikal jaaye, uska jawab hamesha ke liye mil gaya.** Jab koi oonchi patang aati hai, uske pehle rukti har neechi patang ko jawab milta hai, aur wo jawab kabhi nahi badalta. Jinka jawab abhi nahi mila wo apne se oonchi kisi cheez ka intezaar kar rahi hain.

**Observation 3: rukti patang ek aisi seedhi banati hain jo upar nahi jaati.** Agar koi rukti patang kisi baad wali rukti patang se neechi hoti, to baad wali use jawab de chuki hoti. To purani se nayi ki taraf, rukti patangon ki oonchai kabhi nahi badhti. Jab nayi patang aati hai, jinka jawab wo deti hai wo sabse nayi rukti hain, jo **top** par hain. Ye ek **stack** hai: next-greater-element samasyaon ka monotonic stack.

Speed dhoondhne se pehle teen examples dekhte hain.

```text
string 3 1 6 2 5 4, heights 5 2 4 4 7 1   ->  1 1 4 0 0 2
```

**Kyun ye example?** Ye hamara pehla sample hai. Patang 6 (oonchai 4) ke theek baad patang 2 **barabar** oonchai par hai, jo nahi ginti, to uska jawab 2 hai, 1 nahi. Aur patang numbers bikhre hue hain, to jawab number ke hisaab se wapas rakhne padte hain.

```text
string 5 4 3 2 1, heights 1 9 2 2 6   ->  0 1 2 0 1
```

**Kyun ye example?** Ye hamara doosra sample hai. Dor **ulte** number kram me chalti hai. Jo solution links nazarandaaz karke patang 1, 2, 3, ... ko dor maanta hai, use bilkul alag row aur galat jawab milte hain.

```text
string 1 2 3 4 5 6, heights 9 1 8 2 7 3   ->  0 1 0 1 0 0
```

**Kyun ye example?** Ek zigzag: neechi patangon ko theek agli patang jawab deti hai, aur oonchi hamesha rukti hain. Yahan patang number ke kram me hain, to "links nazarandaaz" wali galti pass ho jaati hai, isiliye ek example kabhi kaafi nahi. Ye hamare edge tests me se ek hai.

### Brute force

Pehla idea har patang se chalna hai:

```python
for k in range(1, n + 1):
    steps, j = 1, nxt[k]
    while j != 0:
        if h[j] > h[k]:
            gap[k] = steps
            break
        steps += 1
        j = nxt[j]
```

Isse na stack chahiye na row, aur ye sahi hai: ye hamara `brute.py` hai. Par aisi dor socho jahan oonchai kabhi nahi badhti. Tab kisi patang ko kabhi oonchi patang nahi milti, aur har chaal dor ke ant tak jaati hai: `(n - 1) + (n - 2) + ... ≈ n^2 / 2` steps. `n = 6 · 10^4` ke liye ye `1.8 · 10^9` link steps hai.

Ye number jitna dikhta hai usse bhi bura hai. Links memory me idhar-udhar koodte hain, kyunki dor par patang numbers bikhre hue hain, to har step ek cache miss hai. Hamare anti tests par is chaal ka C++ version das second se zyada leta hai. Hamare anti tests theek aisi dor hain: oonchai jo sirf girti hai, ya saari barabar hai.

**Seekh: linked list par ek baar chalna sasta hai aur `n` baar mehenga. Ek baar chalo, jo dekha use rakho, aur sab kuch usi se jawab do.**

### Optimal

Hum dono tools jodte hain: row paane ke liye **linked list par ek chaal**, aur har patang ka jawab dene ke liye **monotonic stack ke saath ek pass**.

#### Step 1: row

```python
kites = []
k = head
while k != 0:
    kites.append(k)
    k = nxt[k]
```

Is loop ke baad `kites[pos]` dor ki position `pos` wali patang hai, aur `len(kites) = n`. Ye linked list chapters ka traversal hai, `next` ke liye array pool ke saath.

#### Step 2: stack

Positions par baayen se daayen chalo. Stack un patangon ki **positions** rakhta hai jo abhi ruki hain.

```python
for pos in range(n):
    cur = h[kites[pos]]
    while stack and h[kites[stack[-1]]] < cur:
        low = stack.pop()
        gap[kites[low]] = pos - low
    stack.append(pos)
```

- Pop ki shart **strictly** neechi hai: `< cur`. Barabar oonchai wali patang oonchi nahi, to wo kisi ko jawab nahi deti; wo bhi stack par rukti hai.
- Jawab `gap[kites[low]]` par likha jaata hai: popped position ka **patang number**. Yahin dono kram milte hain.
- Doori `pos - low` links ki ginti hai, kyunki padosi positions ek link door hain.
- Aakhir me stack par bachi patangon ko kabhi jawab nahi milta, aur unka `gap` 0 rehta hai.

Oonchai ki jagah positions kyun rakhein? Kyunki hume oonchai (tulna ke liye), position (doori ke liye) aur patang number (jawab rakhne ke liye) teeno chahiye. Position baaki do `kites[pos]` aur `h[...]` se de deti hai.

#### Index 0 se haath se chalao

Pehla sample chalate hain. `kites = [3, 1, 6, 2, 5, 4]` aur us kram me oonchai `5, 2, 4, 4, 7, 1` hai. Stack neeche se upar `position(height)` ki tarah likha hai.

```text
pos 0, kite 3, height 5: stack empty, push                     stack [0(5)]
pos 1, kite 1, height 2: 5 < 2? no, push                       stack [0(5), 1(2)]
pos 2, kite 6, height 4: 2 < 4, pop 1: kite 1 gets 2 - 1 = 1
                         5 < 4? no, push                       stack [0(5), 2(4)]
pos 3, kite 2, height 4: 4 < 4? no (equal), push               stack [0(5), 2(4), 3(4)]
pos 4, kite 5, height 7: 4 < 7, pop 3: kite 2 gets 4 - 3 = 1
                         4 < 7, pop 2: kite 6 gets 4 - 2 = 2
                         5 < 7, pop 0: kite 3 gets 4 - 0 = 4
                         push                                  stack [4(7)]
pos 5, kite 4, height 1: 7 < 1? no, push                       stack [4(7), 5(1)]
end: kites 5 and 4 stay at 0
```

Patang number ke hisaab se: patang 1 → 1, patang 2 → 1, patang 3 → 4, patang 4 → 0, patang 5 → 0, patang 6 → 2. Output `1 1 4 0 0 2` hai, jaisa expected tha. Position 3 dekho: oonchai 4 ki doosri patang ne pehli ko pop nahi kiya. Dono ruki, aur patang 5 ne dono ko jawab diya.

#### Doosre sample par haath se

`head = 5`, `next = [0, 1, 2, 3, 4]` (patang 1 → 0, patang 2 → 1, ..., patang 5 → 4), number ke hisaab se oonchai `6 2 2 9 1`.

```text
walk: 5 -> 4 -> 3 -> 2 -> 1 -> 0          kites [5, 4, 3, 2, 1], heights 1 9 2 2 6
pos 0 (kite 5, 1): push                    stack [0(1)]
pos 1 (kite 4, 9): pop 0: kite 5 gets 1;   push   stack [1(9)]
pos 2 (kite 3, 2): push                    stack [1(9), 2(2)]
pos 3 (kite 2, 2): equal, push             stack [1(9), 2(2), 3(2)]
pos 4 (kite 1, 6): pop 3: kite 2 gets 1; pop 2: kite 3 gets 2; 9 > 6 stops; push
end: kites 4 and 1 stay at 0
```

Number ke hisaab se: `0 1 2 0 1`. Yahan asli kaam links ki chaal ne kiya: uske bina row patang 1, 2, 3, 4, 5 oonchai `6 2 2 9 1` ke saath padhi jaati, aur patang 1 ko 0 ki jagah 3 milta.

#### Barabar patangon ka run

Barabar oonchai wahi jagah hai jahan ye samasya sabse aksar galat hoti hai, to unke run wala hamara edge test trace karte hain. `head = 6`, `next = [4, 1, 5, 0, 2, 3]`, number ke hisaab se oonchai `2 9 2 1 2 2`.

```text
walk: 6 -> 3 -> 5 -> 2 -> 1 -> 4 -> 0      kites [6, 3, 5, 2, 1, 4], heights 2 2 2 9 2 1
pos 0 (kite 6, 2): push                    stack [0(2)]
pos 1 (kite 3, 2): equal, push             stack [0(2), 1(2)]
pos 2 (kite 5, 2): equal, push             stack [0(2), 1(2), 2(2)]
pos 3 (kite 2, 9): pop 2: kite 5 gets 1; pop 1: kite 3 gets 2; pop 0: kite 6 gets 3; push
pos 4 (kite 1, 2): push                    stack [3(9), 4(2)]
pos 5 (kite 4, 1): push                    stack [3(9), 4(2), 5(1)]
```

Number ke hisaab se: patang 1 → 0, patang 2 → 0, patang 3 → 2, patang 4 → 0, patang 5 → 1, patang 6 → 3. Teeno barabar patang saath ruki, aur ek oonchi patang ne sabko jawab diya, har ek ko uski apni doori ke saath. `<=` ke saath oonchai 2 ki doosri patang pehli ko 1 ke saath jawab de deti, aur uske baad sab khisak jaata.

#### Rukti patang kabhi upar kyun nahi jaati

Chalo Observation 3 saabit karte hain, kyunki poora stack idea usi par tika hai. Do patang lo jo kisi pal dono ruki hain, ek purani position `a` par aur ek nayi position `b > a` par. Agar nayi wali strictly oonchi hoti, to jab wo position `b` par aayi, purani wali ruki thi aur neechi thi, to purani ko usi waqt jawab mil jaata aur wo pop ho jaati. Aisa nahi hua. To nayi rukti patang purani se **oonchi nahi** hai: stack par oonchai neeche se upar kabhi nahi badhti.

Isse do cheezein muft milti hain. Pehli, jab nayi patang aati hai, jinka jawab wo deti hai wo sab top par hain, ek ke baad ek, aur pehli patang jo neechi nahi popping rok deti hai: uske neeche sab kam se kam utni oonchi hain. Doosri, stack ko kabhi khojna nahi padta, sirf pop karna.

#### Har patang se chaal asal me itni dheemi kyun hai

Kaagaz par `1.8 · 10^9` array steps aur `1.8 · 10^9` link steps ek hi ginti hain. Asal me link steps bahut dheeme hain. Bikhri hui dor me `next[k]` array me kisi random jagah ki taraf ishaara karta hai, to processor agla address andaaza nahi laga sakta, aur har step memory ka intezaar karta hai. Array par baayen se daayen chalna iska ulta hai: agla address pata hai, aur hardware use pehle se le aata hai.

To list ko row banana do kaaranon se achha hai. Isse stack use ho paata hai, aur uske baad ka har step memory par kram se chalta hai. Saadi linked list beech me badlaav ke liye achha structure hai, aur baar-baar chalne ke liye kamzor.

#### Kya recursion stack ki jagah le sakta hai?

Koi ek recursive function likh sakta hai jo list par chalta hai aur apne baad ke nodes ke jawab use karke har node ke liye "agli oonchi patang" lautata hai. Wo chalta hai, par recursion dor jitni gehri hai: `6 · 10^4` frames. Ye kai judges par default C++ stack ki seema ke paas hai aur default Java aur Python seemaon se bahut aage, jaisa recursion chapters ne chetaaya tha. Explicit stack wahi kaam ek array se karta hai jo hamare kaabu me hai. **Jab gehraai input ki lambai ho, to explicit stack chuno.**

#### Tests kaise bane

Generator pehle dor par oonchai chunta hai (random, badhti, girti, sapaat, barabar values ke runs, zigzag), aur phir dor par patang numbers: bikhre hue, number ke kram me, ya ulte. Bikhre numbers un solutions ko pakadte hain jo links nazarandaaz karte hain ya dor ke kram me print karte hain. Kram wali dor pakka karti hai ki jo solution links sahi padhta hai wo aasaan case bhi sahi kare. Girti aur sapaat oonchai, `6 · 10^4` patang, har patang ki chaal ko har baar ant tak le jaati hain; wahi anti tests hain.

#### Dono kram, saath-saath

Ye pehla sample hai, dono kram ek table me. Kaam upar se neeche row-dar-row hota hai; output aakhri column ko patang number se sort karke padhta hai.

```text
position  kite  height  gap (links)
0         3     5       4
1         1     2       1
2         6     4       2
3         2     4       1
4         5     7       0
5         4     1       0
by kite number: 1 -> 1, 2 -> 1, 3 -> 4, 4 -> 0, 5 -> 0, 6 -> 2   =>   1 1 4 0 0 2
```

Gap column upar se neeche padhne par `4 1 2 1 0 0` milta hai, jo "dor ke kram me print" wali galti print karti hai. Wahi numbers, galat jagahon par.

#### Kya input sach me ek dor hai?

Hamara validator check karta hai ki links `head` se shuru hon, har patang par theek ek baar jaayein aur `0` par khatam hon. Ye jaanna layak hai kaise, kyunki jab bhi list array ki tarah mile, yahi check kaam aata hai. `head` se chalo, har patang ko dekhi hui mark karo, aur `0` par ruko. Agar koi pehle se marked patang mile, to links me loop hai. Agar `n` se kam patang dekh kar `0` par ruko, to kuch patang dor par nahi hain. Dono check milkar `O(n)` hain. Is samasya me input ek dor hone ka vaada hai, to references check nahi karte; par jab tum apne tests likho, aisa validator generator ki galtiyan judge ki galtiyan banne se pehle pakad leta hai.

#### Dekhne layak galat mod

**Galat mod 1: barabar ko oonchi ginna.** Pop me `<=` likhne se barabar oonchai wali patang rukti patang ko jawab de deti hai. Pehle sample me patang 2 (oonchai 4) patang 6 (oonchai 4) ko 1 ke saath jawab de deti. **Seekh: statement se "strictly" tulna me copy karo; "next greater" ke liye pop me `<` hai, "next greater or equal" ke liye `<=`.**

**Galat mod 2: dor ke kram me print.** Stack apne aap position ke hisaab se jawab deta hai. `gapAt[0], gapAt[1], ...` print karne se pehle sample me patang 3, 1, 6, ... ke jawab milte hain, patang 1, 2, 3, ... ke nahi. **Seekh: jab kaam ka kram aur print ka kram alag ho, to jawab us key ke neeche rakho jo output maangta hai.**

**Galat mod 3: links nazarandaaz karna.** Patang `k + 1` ko patang `k` ke baad ki patang maanna galat row padhta hai. Ye tab pass hota hai jab patang sanyog se number ke kram me bandhi hon, isiliye hamare tests unhe random, ulte aur seedhe kram me baandhte hain. **Seekh: array me rakhi list bhi list hai; uska kram links hain, array nahi.**

**Galat mod 4: har patang se aage chalna.** Sahi aur `O(n^2)`, upar se cache misses. **Seekh: stack ek chaal ko saari patangon me baant deta hai.**

#### Stack pass `O(n)` kyun hai?

Links ki chaal `n` steps hai. Stack pass me har position ek baar push aur zyada se zyada ek baar pop hoti hai, to `while` loop poore pass me kul zyada se zyada `n` baar chalta hai. Ye revision lesson ka **cost check** hai: `for` ke andar `while` jo phir bhi linear hai. To poora solution `O(n)` hai.

#### Signals sunna

- "Ek ke baad ek bandhi", "patang `k` ke theek baad wali patang", "aakhri ke liye `0`": arrays me rakhi **linked list**. Pehla tool: head se **traversal**.
- "Aage ki pehli jo oonchi ho": **next greater element**. Doosra tool: **monotonic stack**.
- "Strictly oonchi": pop me tulna.
- "Patang `1` se `n` ke liye print": jawab id ke hisaab se rakhe.

Lesson ki table me ye do signals alag rows me hain, ek linked lists ke liye aur ek monotonic stacks ke liye. Revision samasya me wo saath aate hain, aur tools ka kram maayne rakhta hai: pehle list ki chaal, kyunki stack ko dor par positions chahiye.

Kya queue chal sakti thi? Nahi. Jab oonchi patang aati hai, wo pehle **sabse nayi** rukti patangon ko jawab deti hai, jo uske theek pehle hain, aur pehli neechi-nahi patang par rukti hai. Sabse purani rukti patang sabse oonchi hai aur sabse aakhir me jawab paati hai. Sabse naya pehle, ye stack ka kram hai.

> **Note:** Dono steps ulte bhi kiye ja sakte hain: row par **daayen** se chalo aur un patangon ka stack rakho jo apne baayen kisi ke liye "agli oonchi" ho sakti hain. Har wo patang pop karo jo maujooda se oonchi nahi; jo top bachta hai (agar hai) wahi jawab hai. Us version ko row ulti chahiye, jo singly linked list muft me nahi deti, to yahan baayen-se-daayen version swaabhaavik hai. Dono `O(n)` hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya chaal `head` se shuru hokar `0` par rukti hai, theek `n` patang deti hai? Haan.
- Kya stack positions rakhta hai, oonchai nahi? Haan.
- Kya pop ki shart strictly neechi hai, `h[...] < cur`? Haan.
- Kya jawab `pos - low` hai, patang number `kites[low]` par rakha? Haan.
- Kya stack par bachi patang 0 rakhti hain? Haan, `gap` 0 se shuru hota hai.
- Kya jawab patang `1` se `n` ke liye, usi kram me print hote hain? Haan.

[[code-tabs]]

Saare references `next` aur `h` ko 1-based arrays rakhte hain, index 0 khaali, taaki patang `k` bas `next[k]` aur `h[k]` ho, aur `0` ka matlab "koi agli patang nahi" ho sake. C++ aur Java stack ko `top` index wali positions ki array rakhte hain. JavaScript reference stack ke liye saadi array use karta hai, aur Python list; ant par `append` aur `pop` dono me `O(1)` hain, to wo asli stacks hain.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Links ki chaal ke baad patang dor ke kram me aati hain. Har ek stack par rukti hai; oonchi patang neechi rukti patangon ko pop karti hai aur har ek ko links me uski doori deti hai.

[[visual:kite-dry-run]]

### Time complexity kya hai?

Links ki chaal `O(n)` hai, aur stack pass `O(n)` hai, kyunki har position zyada se zyada ek baar push aur pop hoti hai. To Time complexity `O(n)` hai. Har patang se chaal `O(n^2)` hai.

### Space complexity kya hai?

`O(n)`: patangon ki row, stack aur jawab.

### Dilchasp observations

- Linked list ko array banane me ek chaal aur `O(n)` memory lagti hai, aur phir koi bhi array tool chalta hai. Jab list nahi badalti, to aam taur par yahi sahi pehli chaal hai.
- Stack positions rakhta hai, jo sab kuch saath laati hain: oonchai, patang number aur doori.
- Barabar oonchai stack par saath rukti hai. Stack non-increasing hai, strictly decreasing nahi, aur "strictly oonchi" ko theek yahi chahiye.
- Position ke hisaab se jawab aur number ke hisaab se jawab wahi numbers hain alag kram me. Unhe alag rakhna is samasya ka aadha hai.
- Dor ki aakhri patang ko hamesha 0 milta hai, aur har us patang ko bhi jo apni position se ant tak sabse oonchi hai. Theek wahi aakhir me stack par bachi patang hain: lesson ke worked example ke "leaders".

### Aam galtiyan

- Pop me `<` ki jagah `<=`.
- Patang number ki jagah position ke hisaab se jawab print karna.
- Patang ko number ke kram me padhna aur `next` nazarandaaz karna.
- Links ki jagah patang number ginna, jaise oonchi patang ka number print karna.
- Har patang se aage chalna.
- Row bana kar bhi patang number ko position ki tarah use karna, to `pos - low` patang numbers ka antar ban jaata hai.

### Hamare tests kaunse edge cases check karte hain

Ek patang; dono kram me do patang; number ke kram me, ulte kram me aur bikhre kram me bandhi patang; badhti, girti, barabar rehti, zigzag, ya barabar values ke runs me aati oonchai; sabse lamba mumkin gap, `n - 1`; girti ya barabar oonchai wali `6 · 10^4` patangon ki dor, jahan har patang se chaal ka samay khatam ho jaata hai.

### Interview follow-ups

- "Doori ki jagah oonchi patang ka number print karo." `pos - low` ki jagah `kites[pos]` rakho.
- "Haath ki taraf dekho: har patang se **pehle** ki pehli oonchi patang." Usi tarah ka pass, par `<=` se pop karo aur pops ke baad bacha top padho: wahi aane wali patang se pehle ki sabse paas strictly oonchi patang hai (previous greater element).
- "Dor ek loop hai: aakhri patang ke baad pehli aati hai." Row par do baar chalo, jaise circular next-greater samasyaon me, aur positions sirf pehle round me push karo.
- "Din me dor se patang kaati jaati hain, aur har kaat ke baad hum phir poochhte hain." Tab row badalti hai; doubly linked list aur sawaalon ke liye alag structure (ya ulte kram me offline jawab, patang wapas jodte hue) chahiye.
- "Har patang ke liye ye bhi print karo ki wo apne peeche (haath ki taraf) lagaatar kitni patangon se oonchi udti hai." Ye stack chapter ka stock span hai. Usi pass me, pops ke baad aur push se pehle, aane wali patang theek `pos - top - 1` patangon se oonchi hai jo uske aur naye top ke beech hain, ya stack khaali ho to apne se pehle ki saari `pos` patangon se.
- "Kai kite trains wahi arrays share karti hain, har ek ka apna `head`." Har train ko uske apne head se chalo aur uski row par wahi pass chalao; har patang ab bhi ek baar chali, push aur pop hoti hai, to kul `O(n)` rehta hai.

**Reflection: is samasya ne revision ke do ideas jode. Linked list par ek chaal ne patangon ki chain ko row banaya, aur monotonic stack ne ek pass me har patang ke liye "mere baad pehli strictly oonchi patang" ka jawab diya, har jawab patang ke apne number ke neeche likhte hue.**
