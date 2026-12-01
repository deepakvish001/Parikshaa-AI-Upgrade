## Samasya

**`n` acts `1, 2, ..., n` ke order me shuru hote hain. `m` moves me se har ek act `a` se act `b` tak ka block (abhi ke order me paas-paas) leta hai aur use, andar se bina badle, act `c` ke theek baad rakhta hai, ya `c = 0` ho to sabse aage. Aakhri order print karo. Har move O(1) hona chahiye.**

```text
Input      Output
8 6        7 5 4 6 8 1 2 3
3 5 7
1 2 8
4 4 0
8 2 6
7 5 0
3 3 2
```

`3 5 7` `1 2 3 4 5 6 7 8` ko `1 2 6 7 3 4 5 8` bana deta hai. Paanch aur moves ke baad order `7 5 4 6 8 1 2 3` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan jo sawaal maayne rakhte hain: "block uske sire wale acts se diya hai ya positions se?", "`c = 0` ka matlab kya hai?" aur "kya `c` block ke andar ho sakta hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Running order **acts ki ek line** hai jo badalti rehti hai.
- Move block ko uske **pehle aur aakhri act**, `a` aur `b`, se naam deta hai, positions se nahi. Block **abhi ke** order me `a` se `b` tak sab kuch hai.
- Block apna **andar ka order** rakhta hai aur **act `c` ke theek baad** jaata hai.
- `c = 0` ka matlab **sabse aage** hai.
- `c` kabhi block ke andar nahi hota, to move hamesha samajh me aata hai.
- Hum order **ek baar** print karte hain, aakhir me.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
void moveBlock(int a, int b, int c) {
    // cut the block a..b out of the order
    // put it back right after c (0 = the front)
}
```

Do hisse: kaato, phir jodo. Har ek O(1) hona chahiye, to koi bhi hissa block par chal nahi sakta ya kuch dhoondh nahi sakta.

### Input ke baare me sawaal

- Kya `a = b` ho sakta hai? **Haan**: ek act ka block.
- Kya block poora show ho sakta hai? **Haan**, aur tab `c` 0 hona chahiye.
- Kya move kuch na badle, aisa ho sakta hai? **Haan**, jaise jab `c` `a` ke theek pehle wala act ho. Wo phir bhi sahi move hai.
- Kitne acts aur moves? **10^5 acts aur 4 · 10^4 moves tak.**
- Kya block sizes ki koi seema hai? **Haan**: saare blocks ki kul lambai zyada se zyada `2 · 10^6` hai. Ye sirf input checker ko tez rakhta hai; hamara solution kabhi block par nahi chalta.

### Move ke baare me sawaal

- `c` act number hai ya position? **Act number.** "Act 6 ke baad", act 6 abhi jahan bhi ho.
- "`c` ke baad" block nikaalne se **pehle** ke order par hai ya **baad** ke? Ek hi baat hai: `c` block me nahi hai, to kaatne ke baad uska daayan padosi saaf tay hai.
- Kya block ulta hota hai? **Nahi.** Wo apna andar ka order rakhta hai.

### Output ke baare me sawaal

- Ek line? **Haan**, saare `n` acts spaces se alag.
- Kya har act theek ek baar print hota hai? **Haan**: moves kabhi acts jodte ya hatate nahi.

> **Note:** Block ko positions ki jagah uske sire wale acts se naam dena hi linked list ko bilkul sahi fit banata hai. Array me hume pehle **dhoondhna** padta ki `a`, `b` aur `c` abhi kahan hain. List me hum unhe bas **pakad** lete hain: act `k` node `k` hai.

Story list me itni achhi kyun baithti hai? Rehearsal stage par koi nahi kehta "positions 3 se 5 khiskao". Wo kehte hain "dance group ko, Bharatanatyam se folk song tak, drama ke baad le jao". Acts ke naam hain, aur show ek chain hai: har act ko sirf ye jaanna hai ki uske pehle kya aata hai aur uske baad kya. Ye school ke shabdon me kahi gayi doubly linked list hai.

Chalo kaam ko ek baar apne shabdon me kehte hain: **"list se nodes ki ek line kaato aur use doosre node ke baad chipkao, bahut baar."**

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
order: 1 2 3 4 5 6       move 2 3 5
cut 2..3:    1 4 5 6     (block: 2 3)
after 5:     1 4 5 2 3 6
```

**Kyun ye example?** Ye basic case hai: block daayen khisakta hai, do doosre acts ke beech. Block ka andar ka order `2 3` wahi rehta hai.

```text
order: 1 2 3 4 5 6       move 4 6 0
cut 4..6:    1 2 3       (block: 4 5 6)
front:       4 5 6 1 2 3
```

**Kyun ye example?** Ye `c = 0`, sabse aage, use karta hai, aur block ek **suffix** hai: kaatne ke baad uske baad kuch nahi. List ke dono sire shaamil hain.

```text
order: 1 2 3 4 5 6       move 3 4 2
cut 3..4:    1 2 5 6
after 2:     1 2 3 4 5 6  (no change)
```

**Kyun ye example?** `c` `a` ke theek pehle wala act hai, to block bilkul wahin wapas jaata hai jahan tha. Sahi move ko ise bina koi arrow tode sambhaalna chahiye.

Haath se chalane ke liye hum pehla sample lenge: isme daayen, ant par, aur sabse aage jaane wale moves hain, aur ek block jo us act se shuru hota hai jise pichhla move uske bagal me chhod gaya.

Kuch observations:

- Move block ke **andar** ka order kabhi nahi badalta, to block ke sadasyon ke beech ke arrows jaise hain waise reh sakte hain.
- Sirf chaar acts ko naye padosi milte hain: `a` se pehle wala act, `b` ke baad wala act, act `c`, aur jo act `c` ke baad tha. Saath me block ke kinaron par khud `a` aur `b`.
- To move ek **constant** number of arrow badlaav hai, block kitna bhi lamba ho.
- "`a` se pehle wala act" O(1) me dhoondhne ke liye har act ko ek `prev` arrow chahiye. List **doubly** linked honi chahiye.

### Brute force

Sabse seedha idea acts ki ek Python list hai, abhi ke order me:

```python
i = order.index(a)
j = order.index(b, i)
block = order[i:j + 1]
del order[i:j + 1]
k = 0 if c == 0 else order.index(c) + 1
order[k:k] = block
```

Ye sahi aur chhota hai. Par `index` list scan karta hai, aur slicing kaatne ki jagah aur daalne ki jagah ke baad ka har act khiskaati hai. Har move `n` steps tak leta hai; `10^5` acts aur `4 · 10^4` moves ke saath ye lagbhag `4 · 10^9` element steps hai. Python ke list methods ke andar ke tez C code me bhi ye bahut dheema hai.

### Har act ki position kyun na rakhein?

Ek lalchaata beech ka idea: array **aur** ek array `where[k]`, act `k` ki position, rakho, taaki `a`, `b` aur `c` dhoondhna O(1) ho. Dhoondhna chala gaya, par move nahi: block kaat kar dobara daalne ke baad purani aur nayi jagah ke beech ka har act khisakta hai, aur uska `where` badalta hai. Chhote block ka lambi doori ka move phir bhi `n` tak positions update karta hai. Kharcha asli me kabhi dhoondhna tha hi nahi; wo **khiskaana** tha, aur array beech ka sab khiskaaye bina block nahi hila sakta.

Linked list me koi positions hi nahi. "Act 6 kahan hai?" ka jawab koi number nahi, bas "act 5 aur act 7 ke beech". Move ko theek aisa hi jawab chahiye, aur use taaza rakhna kuch nahi leta.

### Optimal

Chalo act `k` ko ek **doubly linked list** ka node `k` banate hain: `nxt[k]` uske baad wala act hai, `prv[k]` uske pehle wala. Do sentinels jodo: node `0` **HEAD** hai, pehle act se pehle, aur node `n + 1` **TAIL** hai, aakhri act ke baad.

HEAD ke liye node 0 kyun? Kyunki statement "sabse aage" ke liye `c = 0` use karta hai, aur "HEAD ke theek baad" **hi** sabse aage hai. Is choice ke saath `c = 0` koi special case hai hi nahi.

Move ke do hisse hain.

**Block kaato.** `before = prv[a]` aur `after = nxt[b]` lo. Unhe ek doosre se jodo:

```python
nxt[before] = after
prv[after] = before
```

Ab list block ko chhod deti hai. Block khud nahi chhua gaya: `a`, uske sadasya aur `b` andar ek doosre ki taraf point karte hain, aur `prv[a]`, `nxt[b]` apni purani (ab baasi) values rakhte hain. Unhe hum aage overwrite karte hain.

**Use `c` ke baad jodo.** `rest = nxt[c]` lo, wo act jo ab `c` ke theek baad hai. Block ko `c` aur `rest` ke beech rakho:

```python
nxt[c] = a
prv[a] = c
nxt[b] = rest
prv[rest] = b
```

Kul chhe writes, har move ke liye wahi chhe.

> **Note:** `rest = nxt[c]` kaatne ke **baad** padho. Agar `c` `a` ke theek pehle wala act tha, to kaatne se pehle `nxt[c]` khud `a` tha; kaatne ke baad wo `after` hai. Sahi pal par padhna hi "koi badlaav nahi" wale move ko chalata hai.

Ye raha Python me poora move:

```python
def move_block(a, b, c):
    before = prv[a]
    after = nxt[b]
    nxt[before] = after
    prv[after] = before
    rest = nxt[c]
    nxt[c] = a
    prv[a] = c
    nxt[b] = rest
    prv[rest] = b
```

Aakhir me `nxt[0]` se TAIL tak chalo aur har act print karo.

Chalo pehla sample haath se chalate hain, `n = 8` ke saath (HEAD = 0, TAIL = 9). Hum har move ke baad order aur badle hue chaar bahar ke acts dikhate hain.

```text
move     before  after  c  rest  order after the move
3 5 7    2       6      7  8     1 2 6 7 3 4 5 8
1 2 8    0       6      8  9     6 7 3 4 5 8 1 2
4 4 0    3       5      0  6     4 6 7 3 5 8 1 2
8 2 6    5       9      6  7     4 6 8 1 2 7 3 5
7 5 0    2       9      0  4     7 3 5 4 6 8 1 2
3 3 2    7       5      2  9     7 5 4 6 8 1 2 3
```

Teen rows ko dhyaan se dekhte hain.

- **Move `1 2 8`.** `before` HEAD (0) hai: block sabse aage hai. Kaatne ke baad HEAD 6 ki taraf point karta hai. `c = 8` aakhri act hai, to `rest` TAIL (9) hai: block ant par jaata hai. Dono sentinels ne apna kaam kiya, aur koi `if` nahi chahiye tha.
- **Move `4 4 0`.** Ek act ka block, `a = b = 4`. `c = 0` use HEAD ke theek baad rakhta hai, to `rest` 6 hai, purana pehla act.
- **Move `8 2 6`.** Block `8 1 2` hai, aakhri teen acts. `after` TAIL hai. Wo 6 aur 7 ke beech jaata hai.

Print hua order `7 5 4 6 8 1 2 3` hai, expected jaisa hi.

Chalo doosra sample bhi chalate hain, jahan do moves kuch nahi badalte:

```text
move     before  after  c  rest  order after the move
1 3 0    0       4      0  4     1 2 3
2 2 1    1       3      1  3     1 2 3
1 1 3    0       2      3  4     2 3 1
```

Move `1 3 0` me kaatna HEAD ko TAIL se jodta hai (list thodi der ke liye khaali hai), aur jodna poore block ko HEAD ke baad wapas rakhta hai. Move `2 2 1` me kaatna 1 ko 3 se jodta hai, aur `rest = nxt[1]` ab 3 hai, to 2 wapas 1 aur 3 ke beech jaata hai. Dono moves har arrow ko jaisa tha waisa chhod dete hain. Output `2 3 1` milta hai.

### Ek move ki tasveer

Ye rahe `1 2 3 4 5 6` par move `2 3 5` ke arrows, "x aur y ek doosre ki taraf point karte hain" ke liye `x <-> y` likh kar. Sirf `*` wale links naye hain.

```text
before:  HEAD <-> 1 <-> 2 <-> 3 <-> 4 <-> 5 <-> 6 <-> TAIL
cut:     HEAD <-> 1 <-*-> 4 <-> 5 <-> 6 <-> TAIL       block: 2 <-> 3
splice:  HEAD <-> 1 <-> 4 <-> 5 <-*-> 2 <-> 3 <-*-> 6 <-> TAIL
```

Teen naye links, har ek ke do arrows: chhe writes. Block ke andar ka link `2 <-> 3` kabhi nahi chhua gaya.

### Block ke andar ke arrows kyun reh sakte hain

Khud ko yakeen dilana chahiye ki sirf chhe arrows chhoona kaafi hai. Har act ke do arrows hain. Move ke baad kin acts ka padosi alag hai?

- Block ke andar act `x` (na `a`, na `b`) ke baayen aur daayen padosi pehle jaise hain, kyunki block apna order rakhta hai. Uske arrows ab bhi sahi hain.
- `a` apna daayan padosi rakhta hai (block ke andar, ya `a = b` ho to khud `b`) par use naya baayan padosi, `c`, milta hai. To sirf `prv[a]` badalta hai.
- `b` apna baayan padosi rakhta hai par use naya daayan padosi, `rest`, milta hai. To sirf `nxt[b]` badalta hai.
- `before` aur `after` ek doosre ke padosi bante hain: `nxt[before]` aur `prv[after]` badalte hain.
- `c` ke daayen `a` aata hai, aur `rest` ke baayen `b`: `nxt[c]` aur `prv[rest]` badalte hain.

Har doosra act apne dono padosi rakhta hai. To theek yahi chhe arrows badalte hain, aur yahi chhe hum likhte hain. Yahi poora proof hai.

Ek special case dekhne layak hai: agar `c` `before` ho, `a` ke theek pehle wala act? Tab kaatne ke baad `rest = nxt[c]` `after` hai, aur jodna block ko wapas `before` aur `after` ke beech rakhta hai, jahan wo tha. Chhe writes chhe arrows ko unki purani values par lauta dete hain. Aur agar `c` `after` ho? Tab block ek act daayen khisakta hai, aur `rest` `after` ke baad wala act hai. Dono cases unhi chhe lines se nikalte hain; koi `if` nahi chahiye.

### Asli nodes, aur `std::list::splice`

Asli node objects ke saath move wahi chhe assignments hain, `prev` aur `next` fields par. "Node `a`" O(1) me dhoondhne ke liye tum pointers ka ek array `node[k]` rakhte ho, shuru me ek baar bhara hua; moves kabhi nodes banate ya mitaate nahi, to pointers poore run me sahi rehte hain.

C++ me ye move pehle se bana hua hai. Agar `order` ek `std::list<int>` hai aur `it[k]` act `k` ka iterator hai, to

```cpp
order.splice(std::next(it[c]), order, it[a], std::next(it[b]));
```

range `[a, b]` ko `c` ke baad wale element se theek pehle, yaani `c` ke theek baad, O(1) me le jaata hai. (`c = 0` ke liye position ke roop me `order.begin()` use karo.) Khiskaaye gaye elements ke iterators **sahi rehte hain**: splice nodes ko dobara jodta hai, unhe copy nahi karta. Lesson ise iterator stability kehta hai, aur isi wajah se `it[k]` ek baar bhar kar hamesha bharosa kiya ja sakta hai. Ek chetaavni: `splice` ka ye roop sirf ek hi list ke andar O(1) hai; do alag lists **ke beech** range le jaana kai library versions me O(lambai) leta hai, kyunki size dobara ginna padta hai.

Java ki `LinkedList` me koi splice nahi. Wahan range hata kar wapas jodna O(lambai) leta hai, aur value se node dhoondhna O(n). Isiliye Java me (aur Python me, aur C me) solution arrays se apni list banata hai, jaise hamara.

### Galat mod

Ek galat mod jo dekhna chahiye: ek `prev` gaayab wala splice.

```cpp
nxt[c] = a;
prv[a] = c;
nxt[b] = rest;
// forgot: prv[rest] = b;
```

Ye us tarah ka bug hai jo chhupta hai. Print hua order sirf `next` arrows follow karta hai, aur wo sab sahi hain, to ek move sahi print hota hai. Par `prv[rest]` ab bhi `c` kehta hai. Agar baad ka move apna block `rest` se shuru kare, to wo `before = prv[rest] = c` padhta hai, jo galat hai, aur list ko galat jagah kaatta hai: acts kho jaate hain ya dohraate hain. 7 acts par moves `2 3 5`, `4 4 6`, `6 7 0`, `1 5 0` wala edge test lo. Pehla move `prv[6] = 5` chhod deta hai, halaanki ab act 6 se pehle act 3 baitha hai. Teesra move apna block act 6 se shuru karta hai, 3 ki jagah `before = 5` padhta hai, aur 5 ko seedhe TAIL se jod deta hai: acts 2 aur 3 list se gir jaate hain. Galat program `1 5 6 4 7 2 3` ki jagah `1 5` print karta hai. **Seekh: doubly list me har link do arrows hai; unhe jodon me likho, aur gino ki tumne even number likhe.**

Doosra galat mod `c = 0` ko "show ka ant" padhta hai. Code chalta hai, har arrow sahi milta hai, aur jab bhi block sabse aage jaata hai jawab galat hota hai. Pehle sample par `4 4 0` act 4 ko ant par bhej deta. **Seekh: jab koi value "kuch nahi" ya "shuruaat" ka matlab rakhe, to statement padho; wo hamesha "ant" jaisa nahi hota.**

Teesra galat mod block ko `c` se **pehle** rakhta hai. Agar tum "`c` ke baad daalo" ki jagah "`c` par daalo" socho to ye natural galti hai. `c > 0` wala har move ek act pehle pahunchta hai. Doosre sample par `1 1 3` `2 3 1` ki jagah `2 1 3` deta.

Chautha array wala brute force hai: sahi, par har move `O(n)`.

### Chhe writes ka kram

Kya chhe writes kisi bhi kram me ho sakte hain? Lagbhag. Niyam hai: **jo chahiye use overwrite karne se pehle padh lo.**

- `before = prv[a]` aur `after = nxt[b]` ko `prv[a]` aur `nxt[b]` likhne se pehle padhna hai.
- `rest = nxt[c]` ko kaatne ke **baad** (upar ka note dekho) aur `nxt[c]` likhne se pehle padhna hai.

Hamara kram, pehle kaatna aur phir beech me `rest` padh kar jodna, dono ko poora karta hai. Doosra kram bhi chal sakta hai, par "koi badlaav nahi" wale cases me galat hona aasaan hai, jahan `c` `before` hai aur kaatne se pehle `rest` `a` hai.

### Wo niyam jo sach rehna chahiye

Har move ke baad list ab bhi ek saaf chain honi chahiye: HEAD se `next` chalna saare `n` acts se guzar kar TAIL tak pahunchta hai, aur TAIL se `prev` chalna wahi acts ulte kram me dikhata hai. Chhote tests par splice debug karne ka sasta tareeka har move ke baad theek yahi jaanchna hai: dono taraf chalo, milao, aur `n` acts gino. "Bhoola hua `prev`" bug ise usi move ke theek baad fail karta hai jo use banata hai, print hue order ke galat hone se bahut pehle.

### Tests har galti ko kaise pakadte hain

Anti tests me `10^5` acts aur `4 · 10^4` moves hain, to array me dhoondhna arabon steps leta hai. "Chain" style ke tests agla block us act se shuru karte hain jise pichhla move apne block ke theek baad chhod gaya, jo theek wahi act hai jiska `prev` laaparwah splice bhoolta hai; isse gaayab-`prev` bug kismat se nahi, turant dikhta hai. Bahut se moves `c = 0` use karte hain, jo "0 matlab ant" pakadta hai, aur lagbhag har move me `c > 0` hai, jo "`c` se pehle" pakadta hai. Jin tests me `c` `a` ke theek pehle wala act hai wo "koi badlaav nahi" move jaanchte hain, aur jo tests blocks ko ant par bhejte hain wo jaanchte hain ki TAIL sentinel sahi use hua.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya HEAD node 0 aur TAIL node `n + 1` hai, taaki `c = 0` matlab "HEAD ke baad"? Haan.
- Kya shuru ki state `0 → 1 → 2 → ... → n → n + 1` ko dono taraf jodti hai? Haan.
- Kya hum kaatne se pehle `before` aur `after`, aur uske baad `rest` padhte hain? Haan.
- Kya hum saare chhe arrows likhte hain: `nxt[before]`, `prv[after]`, `nxt[c]`, `prv[a]`, `nxt[b]`, `prv[rest]`? Haan.
- Kya aakhri walk `nxt[0]` se shuru hokar TAIL par rukti hai? Haan.
- Kya arrays me `n + 2` nodes ki jagah hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha. Paanchon versions shuru ki state ek loop se banate hain, `prv[k] = k - 1` aur `nxt[k] = k + 1`, aur phir `nxt[TAIL] = -1` theek karte hain; `prv[HEAD]` ki value kabhi padhi nahi jaati.

## Jaancho aur seekho

Chalo pehle sample par code ko move dar move dekhte hain: har frame wo do acts dikhata hai jinhe kaatna jodta hai aur wo do acts jinke beech block juda.

[[visual:acts-dry-run]]

### Time complexity kya hai?

List banana `O(n)` hai. Har move chhe reads aur chhe writes hai: `O(1)`, block ki lambai kuch bhi ho. Aakhri walk `O(n)` hai. Time complexity `O(n + m)` hai, lagbhag `1.4 · 10^5` steps, array ke `O(n · m)` ke muqable, lagbhag `4 · 10^9`. Asal me list version C++ me kuch milliseconds aur Python me ek second se kaafi kam me khatam hota hai; uska zyaadatar time input padhne me jaata hai.

### Space complexity kya hai?

`n + 2` size ke do arrays: `O(n)`.

### Dilchasp observations

- Move ka kharcha block ki lambai par nirbhar nahi. `10^5` acts ka block ek act ke block jitna tez khisakta hai.
- C++ me `std::list::splice` theek yahi karta hai: wo nodes ki ek range ko ek jagah se doosri jagah O(1) me le jaata hai (jab range usi list me ho). Java ki `LinkedList` me aisa koi method nahi, jo ek wajah hai ki log apni lists likhte hain.
- Agar block **positions** se diya hota ("positions 3 se 5 khiskao"), to list ko nodes dhoondhne ke liye chalna padta, aur tez rehne ke liye samasya ko alag structure (rope ya implicit treap) chahiye hota.
- ids `0` aur `n + 1` wale sentinels arrays ko bilkul input numbering jaisa dikhate hain: act `k` index `k` hai.
- Move ko usi block ke ek aur move se undo kiya ja sakta hai. Ye achha self-test hai: ek random move lagao, use undo karo, aur jaancho ki arrays bilkul pehle jaise hain.

### Aam galtiyan

- Chhe writes me se ek bhoolna, aksar ek `prev`.
- Kaatne se pehle `rest = nxt[c]` padhna, jo "koi badlaav nahi" move tod deta hai.
- `c = 0` ko ant, ya "koi move nahi", samajhna.
- Block ko `c` se pehle rakhna.
- TAIL se `prev` follow karne wale loop se print karna par sirf `next` sahi banana, ya ulta.
- Array me `a`, `b` ya `c` dhoondhna: sahi, par bahut dheema.
- Arrays ko sentinels ke bina shuru karna, taaki `prv[1]` ya `nxt[n]` `-1` ho aur sire par pehla move index `-1` par likhe.
- "Surakshit rehne ke liye" har move me block par `a` se `b` tak chalna: sahi, par ye O(1) move ko O(lambai) bana deta hai, jise hamari kul lambai ki seema sanyog se allow karti hai, aur interviewer dhyaan dega.

### Edge cases jo hamare tests jaanchte hain

Ek act, do acts dono tarah swap, poora show ek block, kuch na badalne wale moves, bilkul ant par bheje gaye blocks, us act se shuru hone wala block jise pichhla move apne block ke baad chhod gaya, aage bheje gaye suffixes, idhar-udhar koodte akele acts, aur `10^5` acts par `4 · 10^4` moves.

### Interview follow-ups

- "Block ko khiskaate waqt ulta bhi karo." Tab block ke andar ka har arrow badalta hai: O(lambai). Har block par "reversed" flag ke saath aalsi ho sakte ho, par uske liye alag structure chahiye.
- "Aakhri move undo karo." Har move ka `(a, b, before)` rakho; undo block `a..b` ko wapas `before` ke baad le jaata hai. Ab bhi O(1).
- "Moves ke beech 'position k par kaun sa act hai?' batao." List ko chalna padta hai; aise bahut sawaalon ke liye sizes wala balanced tree (order-statistics tree ya implicit treap) use karo.
- "Block ko ek list se doosri me le jao (do stages)." Wahi chhe writes; bas `c` aur `rest` doosri list me rehte hain.
- "Har move ke baad order print karo." Ye har move `O(n)` hai, kul `O(n · m)`, moves kaise bhi hon; yahan output khud bahut bada hoga. Interviewer se achha ulta sawaal hai "kya tumhe poora order chahiye, ya sirf kuch positions?"
- "Jaancho ki har move sahi hai (`a` `b` se pehle, `c` block ke bahar)." Iske liye `a` se `b` tak walk chahiye, O(block ki lambai); hamara input checker theek yahi karta hai, isiliye blocks ki kul lambai seemit hai.

**Reflection: jab block apna andar ka order rakhta hai, to doubly list use O(1) me khiska sakti hai, sirf uske do kinaron aur nayi jagah ke arrows dobara likh kar; har link ko arrows ke jode ki tarah likho, aur har arrow ko overwrite karne se pehle padho.**
