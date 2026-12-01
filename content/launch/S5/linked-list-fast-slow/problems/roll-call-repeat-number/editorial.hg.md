## Samasya

**`n + 1` parchiyan `a[1] … a[n + 1]` hain, har ek par `1` se `n` tak ka roll number. Theek ek roll number ek se zyada baar aata hai (shayad kai baar). Use array badle bina aur sirf kuch extra variables se dhoondho.**

```text
Input          Output
2              5
5              1
2 5 1 5 4 3
1
1 1
```

Dabba 1 me roll number 5 parchi 2 aur 4 par hai. Dabba 2 me ek student aur do parchiyan hain, dono par 1.

## Samasya samjho

Turant code par mat koodo. Ye samasya array samasya jaisi dikhti hai aur asal me bhes badle linked-list samasya hai. Bhes pehchaanna hi poora hunar hai.

> **Note:** Jab kisi array me aise numbers hon jo usi array ke valid **indices** bhi hain, to tum use graph ki tarah padh sakte ho: har index us index ki taraf point karta hai jo usme rakha hai. Ise jeb me rakho; ye kai "duplicate dhoondho" aur "cycle dhoondho" paheliyon ko un problems me badal deta hai jo tum pehle se jaante ho.

Chalo statement ko uske **key hisson** me todte hain:

- **`n + 1` parchiyan** hain aur sirf **`n` sambhav numbers**, to pigeonhole principle se kam se kam ek number dohrata hai. Statement wada karta hai ki **theek ek** number dohrata hai.
- Dohraya number **kai** baar aa sakta hai, aur tab kuch doosre numbers **gayab** hote hain.
- Hume array **badalna** nahi hai: na wahin sort karna, na usme marks likhna.
- Sirf **`O(1)` extra memory**: size `n` ka koi `seen` array nahi.
- Judge sirf jawab check kar sakta hai, do niyam nahi. Wahi is abhyas ka maqsad hain.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain:

```cpp
int findRepeat(const vector<int>& a, int n) {
    // read a as arrows i -> a[i]
    // find where the chain from some start enters its loop
    // that slip number is the repeated roll number
}
```

Signature ka `const` C++ me likha "mat badlo" niyam hai.

### Input ke baare me sawaal

- Kya dohraya number do se zyada baar aa sakta hai? **Haan.** Doosre sample me 2 chaar parchiyon par hai.
- Kya kuch roll numbers gayab ho sakte hain? **Haan**, theek tab jab dohraya number teen ya zyada baar aaye.
- Kya parchi par uski apni position ho sakti hai, jaise `a[1] = 1`? **Haan.** Ye parchi 1 se khud tak ka arrow hai.
- Kya kisi parchi par `n + 1` ho sakta hai? **Nahi.** Numbers `1 … n` hain. Yahi baat shuruaat ki chaabi hai.
- Kitna bada? **`n` ka jod `10^5` tak.**

### Arrows ke baare me sawaal

- Ek parchi se kitne arrows nikalte hain? **Theek ek**, parchi `a[i]` tak.
- Ek parchi me kitne arrows aa sakte hain? **Kitne bhi.** Parchi `x` ko har us parchi se ek arrow milta hai jis par `x` likha hai. To dohraye number ko do ya zyada milte hain, gayab numbers ko ek bhi nahi, aur baaki ko theek ek.
- Kya koi "null" hai? **Nahi.** Har value ek asli parchi number hai, to walk kabhi khatam nahi hota. Is chapter ki pehle ki linked lists se yahi ek bada fark hai.

### Output ke baare me sawaal

- Har dabbe ka ek number, dohrayi hui value. Wo hamesha hai aur hamesha ek hi hai.
- Kya hum ye print karte hain ki wo kitni baar ya kahan aata hai? **Nahi**, sirf value.

### Do niyam kyun maayne rakhte hain

Judge sirf tumhara output dekhta hai, to `seen` array ya sort pass ho jaata hai. Phir statement zor kyun deta hai? Kyunki asli programs me array aksar chhoone ya copy karne ke liye tumhara nahi hota. Wo doosre code ke saath shared ho sakta hai jo original kram ki ummeed karta hai; wo memory me map ki gayi badi read-only file ho sakti hai, jahan doosri copy nahi samaati; ya kai threads use ek saath padh rahe ho sakte hain. "Duplicate dhoondho, read-only, `O(1)` space" theek inhi haalaton ka interview roop hai. Hum yahan niyam imaandaari se maante hain taaki zaroorat padne par tareeka taiyaar ho.

Ab time ka budget: `10^5` parchiyan. `O(n)` ya `O(n log n)` theek hai. Har jodi parchiyon ko compare karna ek bade dabbe par lagbhag `5 · 10^9` comparisons hai: bahut dheema.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 1, slips: 1 1                          answer: 1
```

**Kyun ye example?** Sabse chhota dabba. Do parchiyan, ek number. Har tareeke ko `n = 1` sambhalna chahiye.

```text
n = 4, slips: 2 2 2 2 1                    answer: 2
```

**Kyun ye example?** Dohraya number chaar parchiyon par hai aur 3, 4 gayab hain. Jo tricks "har number ek baar, ek number do baar" maanti hain wo yahan toot jaati hain.

```text
n = 3, slips: 1 3 3 2                      answer: 3
```

**Kyun ye example?** Parchi 1 par 1 hai, to parchi 1 khud ki taraf point karti hai: ek parchi ka loop jiska dohraye number se koi lena-dena nahi. Jo tareeka parchi 1 se chalna shuru karta hai wo us loop me phans jaata hai.

Kuch observations:

- **Observation 1.** Har parchi `i` se parchi `a[i]` tak arrow banao. Har parchi se **theek ek** arrow nikalta hai, ek `next` wale node ki tarah. To kisi bhi parchi se arrows par chalna linked list par chalna hai.
- **Observation 2.** Walk kabhi khatam nahi hota (koi `0` nahi, har arrow asli parchi par utarta hai), aur sirf `n + 1` parchiyan hain. To walk ko koi parchi dohraani hi padegi, aur tab se wo loop karta hai: is chapter ki rho shakal `ρ`, ek tail aur ek loop.
- **Observation 3.** **Ek hi** number wali do parchiyan **ek hi** parchi ki taraf point karti hain. To dohraya number wahi ek parchi hai jisme **do ya zyada arrows aate hain**. Baaki har number me zyada se zyada ek arrow aata hai.
- **Observation 4.** Kisi parchi par `n + 1` nahi, to **parchi `n + 1` me koi arrow nahi aata**. Wahan se shuru hua walk kabhi wapas wahan nahi aa sakta: parchi `n + 1` tail par hai, kabhi loop par nahi.

Chalo pehle sample ka dabba 1 banate hain, `a[1..6] = 2 5 1 5 4 3`:

```text
slip:    1  2  3  4  5  6
a[slip]: 2  5  1  5  4  3

walk from slip 6:  6 → 3 → 1 → 2 → 5 → 4 → 5 → 4 → …
tail: 6, 3, 1, 2   (mu = 4)        loop: 5 → 4 → 5   (lam = 2)

arrows into slip 5: from slip 2 (a[2] = 5) and from slip 4 (a[4] = 5)
```

Loop me ghusna parchi 5 par hota hai, aur parchi 5 me do arrows aate hain: ek tail se (parchi 2) aur ek loop se (parchi 4). Dono par number 5 hai. Ye sanyog nahi hai.

**Mukhya daava.** Walk parchi `n + 1` se shuru karo. Maan lo `e` loop ki pehli parchi hai. Tab `e` dohraya roll number hai.

**Proof.** Walk `e` par do baar pahunchta hai: ek baar tail se, kisi parchi `p` se, aur ek baar loop ghoom kar, kisi parchi `q` se (loop ki aakhri parchi). Kyunki parchi `n + 1` kabhi loop par nahi (Observation 4), tail me kam se kam ek parchi hai, to `p` maujood hai, aur `p` tail par hai jabki `q` loop par: `p ≠ q`. Dono `e` ki taraf point karti hain, to `a[p] = a[q] = e`. Do alag parchiyon par `e` hai, to `e` dohrata hai. Sirf ek number dohrata hai, to `e` hi jawab hai.

To samasya theek `ring-road-loop-entry` ki "loop kahan shuru hota hai" hai, list `i → a[i]` par, head `n + 1` ke saath.

### Brute force

Ticks ka ek `seen` array rakho. Parchiyan padho; jo number pehle se ticked mile wahi jawab hai.

```python
seen = [False] * (n + 1)
for x in a[1..n+1]:
    if seen[x]:
        return x
    seen[x] = True
```

`O(n)` time, `a` ko kabhi nahi badalta, aur har test pass karta hai: 256 MB limit ke liye `10^5` ticks kuch nahi. Par ye memory ka niyam todta hai. Ek aur saral idea, sorting, dohraye number ko do barabar padosiyon ki tarah dhoondhta hai, par **wahin** sort karna array badalta hai, aur **copy** sort karne ko phir `O(n)` memory chahiye.

Agar dono niyam rakhein aur bas compare karein? Har parchi ke liye har baad wali parchi dekho aur wahi number check karo. Ye `O(1)` memory hai aur kuch nahi badalta, par `O(n^2)` hai. Jab do copies aakhri do parchiyan hon, to loop lagbhag end tak chalta hai: `n = 10^5` ke liye lagbhag `5 · 10^9` comparisons. **TLE.**

Sum wali trick itni baar sahi kyun dikhti hai? Agar parchiyan theek `1 … n` hain plus `d` ki ek extra copy, to `sum(a) = n(n + 1)/2 + d`, aur ghatane se `d` milta hai. Jaise hi `d` teen baar aaye, ek number `m` gayab hona hi chahiye, aur sum `n(n + 1)/2 + 2d − m` ban jaata hai: ab `d` nahi. Trick ek alag, aasan samasya ka jawab deti hai.

Ek chaalak beech ka raasta bhi jaanne layak hai. Gino ki kitni parchiyan `≤ mid` hain. Agar `mid` se zyada hain, to dohraya number `1..mid` me hai (phir pigeonhole), warna `mid + 1..n` me. `mid` par binary search `O(n log n)` time aur `O(1)` memory me, array badle bina, jawab deti hai. Yahan ye sahi aur kaafi tez jawab hai. Floyd behtar karta hai: `O(n)`.

Chalo ginti wala idea `2 2 2 2 1` (`n = 4`) par dekhte hain:

```text
lo = 1, hi = 4
mid = 2: slips <= 2 are 2, 2, 2, 2, 1  -> 5 slips > 2, so the repeat is in 1..2
mid = 1: slips <= 1 are 1              -> 1 slip, not > 1, so the repeat is in 2..2
answer 2
```

"`mid` se zyada parchiyan `≤ mid` hain" kyun saabit karta hai ki dohraya number `1..mid` me hai? Un parchiyon par sirf `mid` alag sambhav values hain, to unme se do ko ek value share karni hi padegi. Har round range aadhi karta hai aur saari `n + 1` parchiyan ek baar padhta hai: kul `O(n log n)`.

### Optimal

List `i → a[i]` par Floyd ka tareeka chalao, parchi `n + 1` se shuru karke. Ek step chalna matlab `x = a[x]`; do steps matlab `x = a[a[x]]`.

**Phase 1.** `slow = fast = n + 1`. Dohrao: `slow = a[slow]`, `fast = a[a[fast]]`, jab tak `slow == fast` na ho. Kyunki walk hamesha loop me ghusta hai (Observation 2), wo hamesha milte hain, aur "list ka end" check karne ko kuch nahi: arrow hamesha hai.

**Phase 2.** `slow` ko wapas `n + 1` par rakho, `fast` ko milne wali parchi par rehne do, aur dono ko ek-ek step chalao jab tak barabar na hon. Ring-road problem ka proof shabdashah lagta hai: milne wali parchi entry se `k` steps aage hai, `mu + k` poore chakkar hain, to `mu` steps baad dono entry par khade hain.

**Jawab.** Wo parchi number lautao jahan wo milte hain, `slow`. `a[slow]` nahi: entry wo parchi hai jiski **taraf** do baar point kiya jaata hai, aur uska apna number dohraya roll number hai.

Chalo ise dabba 1 par chalate hain: `n = 5`, `a[1..6] = 2 5 1 5 4 3`.

```text
Phase 1        slow   fast
start            6      6
round 1          3      1      slow = a[6] = 3,  fast = a[a[6]] = a[3] = 1
round 2          1      5      slow = a[3] = 1,  fast = a[a[1]] = a[2] = 5
round 3          2      5      slow = a[1] = 2,  fast = a[a[5]] = a[4] = 5
round 4          5      5      slow = a[2] = 5,  fast = a[a[5]] = 5   -> meet at slip 5

Phase 2        slow   fast
reset            6      5
move 1           3      4
move 2           1      5
move 3           2      4
move 4           5      5      -> they meet at slip 5: the answer is 5
```

Yahan `mu = 4` aur phase 2 ne theek 4 moves liye. Pointers phase 1 me parchi 5 par mile, jo sanyog se entry bhi hai; phir bhi phase 2 poore `mu` steps chalta hai, aur `fast` 2 ke loop ka do chakkar lagata hai.

Dabba 2: `n = 1`, `a[1..2] = 1 1`. Parchi 2 se shuru karo. Phase 1: `slow = a[2] = 1`, `fast = a[a[2]] = a[1] = 1`: wo turant parchi 1 par milte hain. Phase 2: `slow = 2`, ek move `slow = 1` deta hai, `fast = a[1] = 1`. Jawab 1.

Ab jaal wala example, doosre sample ka dabba 2: `n = 3`, `a[1..4] = 1 3 3 2`.

```text
walk from slip 4:  4 → 2 → 3 → 3 → …     tail 4, 2; loop 3 → 3; entry 3   (correct)
walk from slip 1:  1 → 1 → 1 → …         no tail; loop 1 → 1; entry 1   (wrong)
```

Parchi 4 se, entry 3 me do arrows aate hain, parchi 2 se aur khud parchi 3 se, aur sach me `a[2] = a[3] = 3`. Parchi 1 se walk kabhi ek parchi ke loop se bahar nahi nikalta, to "entry" parchi 1 hai, jisme sirf ek arrow aata hai (uska apna). Proof ko asli tail chahiye thi, aur loop ke andar ki shuruaat ki koi tail nahi.

**Kaunsi shuruaatein surakshit hain?** Koi bhi parchi jo **loop par nahi** hai chalti hai: usse walk ki kam se kam ek parchi ki tail hoti hai, to entry me ek tail arrow aur ek loop arrow aata hai, aur proof chal jaata hai. Parchi `n + 1` bas wo ek parchi hai jiske baare me hum bina dekhe **pakka** keh sakte hain, kyunki usme koi arrow aata hi nahi.

**Wahi samasya, 0-indexed.** 0-indexed roop parchiyan `a[0 … n]` me rakhta hai values `1 … n` ke saath. Tab index 0 wo parchi hai jiski taraf koi point nahi karta, aur walk 0 se shuru hota hai. Hamara 1-indexed version theek usi wajah se `n + 1` se shuru hota hai. Agar tum wajah yaad rakho ("wahan shuru karo jahan koi arrow nahi aata"), to galat shuruaat kabhi copy nahi karoge.

Ek aur run, us dabbe par jahan dohraya number chaar parchiyon par hai: `n = 4`, `a[1..5] = 2 2 2 2 1`.

```text
Phase 1        slow   fast
start            5      5
round 1          1      2      slow = a[5] = 1,  fast = a[a[5]] = a[1] = 2
round 2          2      2      slow = a[1] = 2,  fast = a[a[2]] = 2   -> meet at slip 2

Phase 2        slow   fast
reset            5      2
move 1           1      2
move 2           2      2      -> the answer is 2
```

Walk hai `5 → 1 → 2 → 2 → …`: tail `5, 1`, loop `2 → 2`. Parchiyan 3 aur 4 kabhi nahi dekhi jaati, jabki un par bhi 2 hai. Tareeke ko har copy dekhne ki zaroorat nahi; ek hi parchi me ek tail arrow aur ek loop arrow kaafi hain.

Ab galat mod. Har ek asli bug hai, aur har ek hamare tests pakadte hain.

**Galat mod 1: sum formula.** "Parchiyan `1 … n` plus ek extra hain, to jawab `sum(a) − n(n + 1)/2` hai." Ye sirf tab sahi hai jab dohraya number theek do baar aaye aur baaki har number ek baar. Doosre sample me `2 2 2 2 1` ka sum 9 hai, aur `9 − 10 = −1`. XOR trick ka bhi yahi haal hai. **Seekh: wada theek-theek padho. "Theek ek number dohrata hai" ka matlab "ek number do baar aur baaki ek baar" nahi.**

**Galat mod 2: parchi 1 se shuru karna.** 0-indexed roop me, values `1 … n` aur size `n + 1` ke array ke saath, walk index 0 se shuru hota hai, jiski taraf koi value point nahi karti. Us code ko 1-indexed array me "1 se shuru karo" ki tarah copy karna sab badal deta hai: parchi 1 ki taraf point **kiya ja sakta** hai, aur wo aise loop par bhi baith sakti hai jiska dohraye number se koi lena-dena nahi. Doosre sample ke dabba 2 me `a[1] = 1`, to parchi 1 se walk `1 → 1 → 1 …` hai: entry parchi 1 hai, aur code 3 ki jagah 1 print karta hai. **Seekh: shuruaat aisi parchi honi chahiye jisme koi arrow na aaye; yahi asli tail ki guarantee deta hai aur proof chalata hai. Yahan wo `n + 1` hai.**

**Galat mod 3: `a[slow]` lautana.** Phase 2 ke baad `slow` **khud** entry parchi hai, aur uska number jawab hai. `a[slow]` entry parchi par likha number hai, jo bas loop ki agli parchi hai. Dabba 1 me ye `a[5] = 4` print karta hai. **Seekh: "index as pointer" problems me saaf rakho ki node kya hai (index) aur arrow kya hai (value).**

> **Note:** In teeno bugs ki jad ek hai: har ek **model** gadbad karta hai. Sum trick parchiyon ko "poora set plus ek" maanti hai, start-at-1 bug shuruaat galat maanta hai, aur `a[slow]` nodes ko arrows se mila deta hai. Jab koi chaalak trick fail ho, to model par wapas jao aur use ek vaakya me bolo.

> **Note:** Samajh ki achhi jaanch hai bina notes ke samjhana ki shuruaat `n + 1` kyun hai aur 1 kyun nahi. Agar samjha sakte ho, to idea tumhara hai; agar sirf code dohra sakte ho, to kal `1 3 3 2` ke arrows phir banao. Practice ko dinon me failana use aaj kai baar dohrane se kahin zyada tikaau banata hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya walk **parchi `n + 1`** se shuru hota hai? Haan, aur array me index `n + 1` ki jagah hai.
- Kya phase 1 me koi null check nahi? Sahi: har parchi ka arrow hai, aur walk hamesha loop karta hai.
- Kya milne ka test moves ke baad hai? Haan. Dono barabar shuru hote hain, to pehle test karne se turant ruk jaata.
- Kya phase 2 sirf `slow` ko `n + 1` par reset karta hai, aur dono ko ek-ek chalata hai? Haan.
- Kya hum `slow`, yani parchi number, lautate hain? Haan.
- Kya array bina badle rehta hai? Haan: hum sirf `a` padhte hain.
- Kya `n = 1` chalta hai? Haan: walk `2 → 1 → 1` hai, aur jawab 1.

C++ me hum `const vector<int>&` dete hain, Java me array sirf padha jaata hai, aur C me parameter `const int *` hai. Isse "mat badlo" niyam code me dikhta hai, chahe judge use na dekh sake. Python me `const` nahi hai, to anushasan tumhara hai: function sirf `a[...]` padhta hai, usme kabhi assign nahi karta.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain. `a` array par pointers dekho: phase 1 me `fast` ek baar me do arrows koodta hai, aur phase 2 me dono pointers ek-ek arrow chalte hain aur saath me parchi 5 par utarte hain.

[[visual:roll-call-dry-run]]

### Time complexity kya hai?

Parchi `n + 1` se list me zyada se zyada `n + 1` alag parchiyan hain, to `mu + lam ≤ n + 1`. Phase 1 zyada se zyada `mu + lam` rounds leta hai aur phase 2 `mu` moves. Time complexity har dabbe par `O(n)` aur kul `O(sum of n)` hai, kuch laakh array reads.

Chaaron tareekon ko kharche ki ek table par milao: tick array `O(n)` time aur `O(n)` memory; copy sort karna `O(n log n)` aur `O(n)`; binary search se ginti `O(n log n)` aur `O(1)`; Floyd `O(n)` aur `O(1)`. Sirf Floyd dono me sabse achha hai, aur sirf Floyd ko linked-list nazariya chahiye.

### Space complexity kya hai?

Do variables: `O(1)` extra space, aur array kabhi likha nahi jaata. Brute force `O(n)` ticks use karta hai, copy sort karna `O(n)`, aur ginti wali binary search `O(1)` par `O(n log n)` time.

### Dilchasp observations

- Input me koi pointer, koi node aur koi `next` nahi, phir bhi ye linked-list samasya hai. Array **hi** list hai.
- Gayab numbers bilkul maayne nahi rakhte; tareeka unhe kabhi nahi dhoondhta.
- `n + 1` se walk shayad kuch hi parchiyan dekhe, jaise `2 2 2 2 1` wale dabbe me. Chalne ka samay walk ki lambai se bandha hai, `n` se nahi, haalaanki sabse bure case me walk har parchi se guzarta hai.
- Jo parchiyan `n + 1` se walk par nahi hain (jaise doosre sample ke dabba 2 me parchi 1), unke apne loops ho sakte hain. Hum unhe kabhi nahi dekhte, aur isiliye shuruaat maayne rakhti hai.
- Array ko arrows ki tarah padhna kahani par nirbhar nahi: `1 … n` me `n + 1` numbers ki koi bhi list ki yahi shakal hai, to tareeka constraints ke har input par chalta hai, sirf "achhe" inputs par nahi.
- Jawab ek **do arrows wala node** hai, aur Floyd ka phase 2 theek wahi node dhoondhta hai jahan tail loop se milti hai. Functional graph me ye dono ideas ek hi cheez hain.

### Aam galtiyan

- Sum ya XOR formula use karna, jo theek do copies aur koi gayab number na hone ka maanta hai.
- 1-indexed array me walk parchi 1 se shuru karna.
- `slow` ki jagah `a[slow]` lautana.
- Array ko wahin sort karna: jawab sahi aata hai, par niyam tootta hai, aur asli code me ye aisa data badalta hai jo doosron ko chahiye ho sakta hai.
- 1-indexed setup me array ka size `n + 2` ki jagah `n + 1` rakhna, jisse parchi `n + 1` bahar chali jaati hai.
- List problems se `while fast != 0 …` jaisa null check jodna: yahan null nahi hai, aur 1-indexed array me `a[0]` parchi nahi hai.

### Haath se jawab kaise jaanchein

Parchiyan unki positions ke saath likho, parchi `n + 1` se arrows banao, aur us pehli parchi par ruko jahan do baar pahuncho. Us parchi ka number do parchiyon par hona chahiye; line me seedha check karo. Chhah-saat parchiyon ke dabbe ke liye ek minute lagta hai, aur ye tumhara jawab aur model ki samajh dono jaanchta hai.

### Ek input me kai dabbe

10,000 tak dabbe ho sakte hain. Har dabbe ka array size `n + 2` ka banao (index 0 khaali, phir `1 … n + 1`) aur usme theek `n + 1` numbers padho; aadat se `n` numbers padhna har agle dabbe ko khiska deta hai. Dabbon ke beech aur kuch aage nahi jaata, kyunki tareeka apne do variables ke bahar koi state nahi rakhta.

### Edge cases jo hamare tests check karte hain

Sabse chhota dabba `n = 1`; dabbe jahan har parchi par ek hi number hai; kai parchiyon par dohraya number aur kai gayab numbers; parchi 1 par 1, ya parchi 1 aur `j` ek doosre ki taraf, alag dohraye number ke saath (start-at-1 jaal); aisa walk jo band hone se pehle har parchi se guzarta hai; aakhri do parchiyon par copies (pair check ka sabse dheema case); sabse chhota aur sabse bada jawab; aur ek input me 10,000 tak dabbe.

### Tests aise kyun dikhte hain

Teen ya zyada copies wale dabbe sum aur XOR tricks ko asli solutions se alag karte hain, kyunki theek do copies aur kuch gayab na hone par wo tricks sanyog se sahi hoti hain. "Parchi 1 apne loop par" wale dabbe start-at-1 bug ke liye hain. Lagbhag har dabba `a[slow]` ko pakadta hai, kyunki entry ka arrow doosri parchi ki taraf jaata hai jab tak loop ek parchi ka na ho. Aur aakhri me copies wale bade dabbe pair check se arabon comparisons karwate hain.

### Interview follow-ups

- "Saabit karo ki dohrav hai hi." Pigeonhole: `n + 1` parchiyan, `n` values.
- "Linked-list idea ke bina `O(n log n)` aur `O(1)` memory me karo." Upar bataayi ginti wali binary search.
- "Agar do alag numbers dohra sakein to?" Mukhya daava toot jaata hai: loop entry **ek** dohraya number hai, par kaunsa ye shuruaat par nirbhar hai, aur is tareeke se sab nahi milte. Poochho kya hash set allowed hai.
- "Array ki jagah function par wahi idea?" `x → f(x)` par Floyd: dekho `token-machine-repeat`.
- "Gayab numbers ki list bhi do." Iske liye jaanna padega ki kaunse numbers aate hain; `O(1)` memory aur read-only array ke saath ye har checked number ke liye `O(n)` hai, to poochho ki kya tick array aakhir allowed hai.
- "Tail aur loop bhi naapo." Usi list par `parikrama-path-lengths` ke steps use karo.

**Reflection ek naye idea ko purane se jodta hai: jis array ki values valid indices hain wo bhes badli linked list hai, aur dohrayi hui value bas wo node hai jahan tail loop se milti hai, to is chapter ka ring-road tareeka use do pointers se aur bina extra memory ke dhoondh leta hai.**
