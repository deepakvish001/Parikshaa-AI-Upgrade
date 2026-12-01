## Samasya

**Ek bus route stops ki chain hai, `nxt[i]` stop `i` ke baad ka stop hai, aur `0` route khatam karta hai. Stop `s` se shuru karke loop ka pehla stop (entry) aur loop ka wo stop jo wapas uski taraf point karta hai (closer) dhoondho, ya loop na ho to `-1` print karo. Sirf kuch variables use karo.**

```text
Input              Output
2                  1 4
7 2                -1
7 5 1 1 1 0 4
3 3
2 0 1
```

Route 1 aise chalta hai: `2 → 5 → 1 → 7 → 4 → 1 → 7 → …`. Loop `1 → 7 → 4` hai, usme entry stop 1 par hoti hai, aur stop 4 use band karta hai. Route 2 `3 → 1 → 2` chal kar ruk jaata hai, to jawab `-1` hai.

## Samasya samjho

Turant code par mat koodo. Loop wali samasya me do-teen jagah aisi hoti hain jahan chhoti si chook galat stop de deti hai, isliye pehle statement aaram se padhte hain.

> **Note:** Interview me kisi bhi linked-list samasya ka pehla sawaal hai "kya list me loop ho sakta hai?" Yahan jawab haan hai, aur loop dhoondhna hi poora kaam hai.

Chalo statement ko uske **key hisson** me todte hain:

- Route ek **linked list** hai jo array me rakhi hai: node `i` ka arrow `nxt[i]` hai, aur `0` null hai.
- Hum **`s`** se shuru karte hain, stop 1 se nahi. Jin stops tak bus kabhi nahi pahunchti, wo maayne nahi rakhte, chahe unka apna loop ho.
- **Entry** loop ka wo pehla stop hai jahan bus pahunchti hai. Ye wo stop **nahi** hai jahan koi chaalak pointer sanyog se aa jaata hai.
- **Closer** **loop par** wo stop hai jiska arrow entry ki taraf hai. Loop ke bahar ke stops bhi entry ki taraf point kar sakte hain; wo nahi gine jaate.
- Loop ho to do numbers print karte hain, aur khatam hone wale route ke liye `-1`.
- Lakshya hai **O(1) extra memory**: kuch variables, size `n` ka marks array nahi.

Koi logic likhne se pehle, chalo us cheez ka dhaancha likh lete hain jise hum bharenge:

```cpp
int loopEntry(const vector<int>& nxt, int s) {
    // phase 1: is there a loop at all?
    // phase 2: where does it start?
}

int loopCloser(const vector<int>& nxt, int entry) {
    // walk round the loop once
}
```

Har line abhi nahi pata. Par kaam ko humne pehle hi baant diya: "kya loop hai", "wo kahan shuru hota hai" aur "kaunsa arrow use band karta hai".

### Input ke baare me sawaal

- Kya `s` khud loop par ho sakta hai? **Haan.** Tab entry `s` hai.
- Kya koi stop khud ki taraf point kar sakta hai? **Haan.** Tab wo stop lambai 1 ka loop hai, aur wahi entry hai aur wahi closer.
- Kya kai stops ek hi stop ki taraf point kar sakte hain? **Haan.** Unme se sirf ek loop par hai aur use band karta hai.
- Kitne stops? Ek route me **`10^5` tak**, aur saare routes milakar bhi `10^5` tak.

### Route ke baare me sawaal

- Kya har route me loop hai? **Nahi.** Kuch `nxt = 0` wale stop par khatam hote hain.
- Kya route sirf ek stop ka ho sakta hai? **Haan**: `n = 1` aur `nxt[1] = 0` turant khatam, aur `nxt[1] = 1` ek stop ka loop hai.
- Hisson ko naam kaise dein? Loop se pehle ke stops ki ginti ko hum **tail length `mu`** kehte hain, aur loop ke stops ki ginti ko **loop length `lam`**. Upar ke route 1 me `mu = 2` (stops 2 aur 5) aur `lam = 3` (stops 1, 7 aur 4) hai.

### Output ke baare me sawaal

- Bina loop wale route ke liye kya print karein? **Sirf `-1`**, apni line par ek number.
- Loop ke liye kis kram me? **Pehle entry, phir closer.**
- Ek stop ke loop ke liye? **Wahi number do baar**, jaise `1 1`.

> **Note:** Code se pehle kaagaz par `mu` aur `lam` likhna har loop samasya ki sabse achhi aadat hai. Is chapter ka lagbhag har proof aur har off-by-one check inhi do numbers ke baare me ek vaakya hai.

Chalo time ke budget ke liye constraints bhi padhte hain. `n` ka jod `10^5` hai, to har route par `O(n)` ya `O(n log n)` tareeka theek hai, aur `O(n^2)` tareeka ek lambe route par lagbhag `5 · 10^9` steps hai: har language me bahut dheema. To hume linear tareeka chahiye, aur "kuch variables" wala niyam aisa tareeka maangta hai jisme marks ka array na lage.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
s = 1, nxt = [1]          route: 1 → 1 → 1 …         answer: 1 1
```

**Kyun ye example?** Sabse chhota loop. Entry aur closer ek hi stop hain, aur `mu = 0`, `lam = 1`. Jo code maan leta hai ki closer alag stop hai, wo yahan toot jaata hai.

```text
s = 3, nxt = [3, 4, 2, 3] route: 3 → 2 → 4 → 3 …     answer: 3 4
```

**Kyun ye example?** Shuruaat loop par hai (`mu = 0`). Stop 1 bhi stop 3 ki taraf point karta hai, par stop 1 route par hai hi nahi. Ye example aage do galat ideas pakdega.

```text
s = 2, nxt = [7, 5, 1, 1, 1, 0, 4]
route: 2 → 5 → 1 → 7 → 4 → 1 …                       answer: 1 4
```

**Kyun ye example?** 2 stops ki asli tail, 3 ka loop, aur teen stops (3, 4 aur 5) jo sab entry 1 ki taraf point karte hain. Sirf stop 4 loop par hai. Isi ko hum haath se chalayenge.

Kuch observations:

- **Observation 1.** Bus ek baar loop me ghus gayi to kabhi bahar nahi nikalti, kyunki har stop ka theek ek arrow hai. To route `mu` stops ki ek **tail** hai jiske baad `lam` stops ka ek **loop** hai, Greek akshar rho (`ρ`) jaisi shakal.
- **Observation 2.** Entry hi akela stop hai jiski taraf route se **do** arrows aate hain: ek tail se (ya koi nahi agar `mu = 0`) aur ek closer se.
- **Observation 3.** Bus jis stop par **doosri** baar sabse pehle pahunchti hai, wahi entry hai, aur us doosri visit se theek pehle ka stop closer hai.

Ye raha route 1 usi shakal me. Tail neeche latakti hai, aur loop upar baitha hai:

```text
        7
      ↗   ↘
    1  ←   4        loop: 1 → 7 → 4 → 1   (lam = 3)
    ↑
    5                tail: 2 → 5           (mu = 2)
    ↑
    2  (start s)

    3 → 1   (stop 3 points at 1, but the bus never visits stop 3)
    6 → 0   (stop 6 is off the route too)
```

Is samasya ka har sawaal isi tasveer ka sawaal hai: tail loop se kahan milti hai (entry), aur loop ka kaunsa arrow wapas uski taraf aata hai (closer).

### Brute force

Observation 3 seedha tareeka deta hai. `s` se chalo, har stop ko ek `seen` array me mark karo, aur pichhla stop yaad rakho. Jab pehli baar kisi marked stop par utro, wahi entry hai, aur pichhla stop closer hai. Agar pehle `0` aa gaya, to loop nahi hai.

```python
seen = [False] * (n + 1)
prev, cur = 0, s
while cur != 0 and not seen[cur]:
    seen[cur] = True
    prev, cur = cur, nxt[cur]
answer = -1 if cur == 0 else (cur, prev)
```

Ye sahi hai, aur `O(n)` time hai. Iski keemat hai **`seen` array**: `n + 1` extra marks. `10^5` stops ke saath ye bahut chhota hai, aur judge ki memory limit 256 MB hai, to ye solution yahan ke har test me pass hota hai. Is baat me imaandaar raho. Agla tareeka seekhne ki wajah judge nahi hai; wajah hai interview ka sawaal "ab ise `O(1)` extra memory me karo", aur wo kai jagah (aisi list jise tum badal nahi sakte, numbers ka sequence jisme mark karne ko array hi nahi, ek bahut bada function) jahan marks rakhne ki jagah hi nahi hoti.

Agar array mana kar dein par brute ka idea rakhein? Tab har naye stop ke liye "kya ye pehle dekha?" ye `s` se dobara chal kar check karna padega:

```python
k = 0
while cur != 0:
    walk k steps from s, compare each stop with cur
    if found: cur is the entry
    prev, cur, k = cur, nxt[cur], k + 1
```

Memory `O(1)` hai, par step `k` par check `k` moves leta hai. `10^5` stops ke route ke liye ye lagbhag `10^5 · 10^5 / 2 = 5 · 10^9` moves hain. Ye bahut dheema hai; hamare `anti` tests me aise routes hain, aur ye idea **TLE** paata hai.

To hume dono chahiye: `O(n)` time **aur** `O(1)` memory. Alag-alag speed ke do pointers yahi dete hain.

### Optimal

Tareeke ke teen phase hain. Hum ek-ek karke lenge, har ek ki wajah ke saath.

**Phase 1: kya loop hai?** Do pointers `s` par rakho. Har round me `slow` 1 stop chalta hai aur `fast` 2 stops.

- Agar loop nahi hai, to `fast` pehle end tak pahunchta hai. Har round se pehle hum check karte hain ki `fast` dono moves kar sakta hai: agar `nxt[fast]` `0` hai, ya `nxt[nxt[fast]]` `0` hai, to route do stops ke andar khatam hota hai, aur hum `-1` lautate hain.
- Agar loop hai, to `fast` pehle usme ghusta hai aur chakkar lagata rehta hai. `mu` rounds ke baad `slow` bhi loop par khada hota hai. Uske baad loop ko ek gol track samjho. Har round me `fast` `slow` par theek 1 stop badhata hai. To gap (track par `fast` `slow` se kitna peeche hai) har round 1 ghatta hai, aur zyada se zyada `lam − 1` aur rounds me 0 ho jaata hai: dono ek hi stop par khade hain.

> **Note:** "Kya fast bina us par utre slow ke upar se kood sakta hai?" ye classic shak hai. Nahi kood sakta: gap har round theek 1 ghatta hai, to wo ..., 3, 2, 1, 0 jaata hai aur 0 zaroor aata hai. Wo kabhi 1 se −1 nahi jaata.

**Phase 2: loop kahan shuru hota hai?** Yahi sundar hissa hai. Maan lo wo `m` rounds ke baad mile, ek aise stop par jo entry se `k` steps aage hai (loop par ginte hue, `0 ≤ k < lam`). Ab:

- `slow` `m` stops chala: `mu` entry tak, phir `k` aur. To `m = mu + k` (shayad poore chakkar bhi, jo neeche kuch nahi badalte).
- `fast` `2m` stops chala aur usi stop par khada hai. `s` se do walks jo loop ke ek hi stop par khatam hon, unme poore chakkaron ka hi fark hota hai: `2m − m = m` `lam` ka multiple hai.

To `mu + k` `lam` ka multiple hai. Ise aise padho: **milne ki jagah se `mu` stops aur chalo to theek entry par pahunchoge**, kyunki tum entry se `k` aage ho, aur `k + mu` poore chakkar hain.

Yahi trick deta hai. `slow` ko wapas `s` par rakho, `fast` ko milne wale stop par chhod do, aur **dono ko har baar 1 stop** chalao. `mu` moves ke baad `slow` tail chal kar entry par khada hai, aur `fast` loop par `mu` stops chal kar bhi entry par khada hai. Wo wahan milte hain, aur usse pehle kahin nahi: `mu` moves se pehle `slow` abhi tail par hai aur `fast` loop par.

Agar `mu = 0` ho, yani shuruaat loop par ho, to? Tab `m = k` plus poore chakkar, aur `m` `lam` ka multiple hai, to `k = 0`: wo **khud `s` par** mile. Phase 2 `slow` ko `s` par reset karta hai, turant `slow == fast` paata hai, zero moves karta hai aur `s` lautata hai. Formula is case ko bina kisi special code ke sambhal leta hai.

**Phase 3: closer.** Ab hume entry `e` pata hai. `e` se loop par tab tak chalo jab tak agla stop phir se `e` na ho:

```python
cur = entry
while nxt[cur] != entry:
    cur = nxt[cur]
```

Ye zyada se zyada `lam − 1` stops chalta hai aur poore samay loop par rehta hai, to ye kabhi tail ka stop ya route ke bahar ka stop nahi chun sakta. Ek stop ke loop me `nxt[e] == e` turant hai aur closer `e` hai.

Chalo poori daleel ko dooriyon ki ek table me rakhte hain, `s` se chale stops me gin kar:

```text
pointer          walked     where it stands
slow, phase 1    m          entry + k   (m = mu + k + some laps)
fast, phase 1    2m         entry + k   (the same stop)
difference       m          whole laps, so m = multiple of lam
slow, phase 2    mu more    entry       (end of the tail)
fast, phase 2    mu more    entry + k + mu = entry + (whole laps) = entry
```

Har line proof ka ek vaakya hai. Agar ye table yaad se dobara bana sakte ho, to kisi bhi interview me algorithm dobara bana loge.

Chalo pehle sample ke route 1 par teeno phase haath se chalate hain: `s = 2`, `nxt[1..7] = 7 5 1 1 1 0 4`. Yahan `mu = 2`, `lam = 3`.

```text
Phase 1        slow   fast   check before the round
start            2      2
round 1          5      1    nxt[2] = 5, nxt[5] = 1, both non-zero
round 2          1      4    nxt[1] = 7, nxt[7] = 4
round 3          7      7    nxt[4] = 1, nxt[1] = 7   -> they meet at 7

Phase 2        slow   fast
reset            2      7
move 1           5      4
move 2           1      1    -> entry = 1

Phase 3        cur    nxt[cur]
                 1      7
                 7      4
                 4      1    -> nxt[4] == entry, closer = 4
```

Proof ko is par jaancho: wo `m = 3` rounds ke baad mile; 3 `lam = 3` ka multiple hai. Milne wala stop 7 entry se `k = 1` step aage hai. `mu + k = 2 + 1 = 3`, ek poora chakkar. Phase 2 ne theek `mu = 2` moves liye.

Ab wo case jo zyadatar haath se bani tricks ko todta hai: doosre sample ka route 2, `s = 3`, `nxt[1..4] = 3 4 2 3`, to route `3 → 2 → 4 → 3` hai, `mu = 0` aur `lam = 3` ke saath.

```text
Phase 1        slow   fast
start            3      3
round 1          2      4
round 2          4      2
round 3          3      3    -> they meet at 3, the start itself

Phase 2        slow   fast
reset            3      3    -> already equal: entry = 3, zero moves

Phase 3        cur    nxt[cur]
                 3      2
                 2      4
                 4      3    -> closer = 4
```

Milna theek `lam = 3` rounds ke baad hua, `s` par, jaisa algebra ne kaha tha. Stop 1 bhi stop 3 ki taraf point karta hai, par phase 3 stop 1 ko kabhi nahi dekhta, kyunki wo sirf loop par chalta hai.

**Speed 2 kyun, 3 kyun nahi?** Speeds 1 aur 2 ke saath gap har round theek 1 badalta hai, to use 0 se guzarna hi padta hai. Speeds 1 aur 3 ke saath gap har round 2 badalta hai. 4 stops ke loop par 1 ke gap se, gap 1, 3, 1, 3, … chalta hai aur kabhi 0 nahi hota: pointers hamesha ghoomte rehte hain aur kabhi nahi milte. Jahan mil bhi jaayein, wahan bhi phase 2 ka equation "`2m` `lam` ka multiple hai" ban jaata hai, jo ab "milne ki jagah se `mu` chalo" nahi kehta. Speeds 1 aur 2 sabse saral jodi hai jisme dono phase sahi bhi hain aur prove karna bhi aasan hai.

**Ek aur idea jo hum chhodte hain: input badal kar mark karna.** Kuch learners memory bachane ke liye list me hi mark likh dete hain, jaise kisi stop se guzarte waqt `nxt[cur] = -nxt[cur]` kar dena, aur end me use wapas theek karna. Ye `O(1)` extra memory hai, par ye aisa data badalta hai jo hamara nahi hai. Asli code me list program ke doosre hisson ke saath shared ho sakti hai, ya read-only ho sakti hai, ya usi waqt koi doosra thread use padh raha ho sakta hai. Interviewers "main list badal dunga" ko ek alag, kamzor jawab maante hain. Floyd sirf padhta hai.

Ab teen galat mod jo asli learners lete hain. Har ek kuch sikhata hai.

**Galat mod 1: "wo mil gaye, to wahi entry hai".** Route 1 par wo stop 7 par milte hain, par entry 1 hai. Milne ki jagah wahi hai jahan gap 0 hua, jo `mu` aur `lam` par nirbhar hai; wo sirf sanyog se entry hoti hai (jaise jab `mu = 0`). **Seekh: phase 1 batata hai "kya loop hai?", ye nahi ki "kahan".**

**Galat mod 2: phase 2 me hi closer le lo.** "Loop hatao" ki ek mashhoor trick dono pointers ko tab tak chalati hai jab tak `nxt[slow] != nxt[fast]`, taaki wo ek step pehle ruk jaaye: `nxt[slow]` entry hai aur `fast` closer.

```python
slow = s
while nxt[slow] != nxt[fast]:
    slow, fast = nxt[slow], nxt[fast]
entry, closer = nxt[slow], fast
```

Jab `mu > 0` ho to ye chalta hai, kyunki `slow` tail ke aakhri stop par rukta hai aur `fast` closer par. Par jab `mu = 0` ho, humne dikhaya ki wo `s` par milte hain, to loop shuru hone se pehle hi `slow == fast` hai, condition turant false hai, aur ye `nxt[s]` aur `s` print karta hai. Doosre sample ke route `3 → 2 → 4 → 3` par ye `3 4` ki jagah `2 3` print karta hai. **Seekh: jo trick "ek pehle rukti hai", uske liye doori 0 ho to "pehle" hota hi nahi. `mu = 0` wala case jaan-boojh kar test karo.**

**Galat mod 3: array me dhoondh kar closer nikaalo.** "Closer wo stop hai jiska `nxt[i] == entry`, to `i = 1 … n` scan karo." Route 1 par stops 3, 4 aur 5 sab 1 ki taraf point karte hain, aur scan pehle 3 paata hai. Stop 3 route par hai hi nahi, aur stop 5 tail ka aakhri stop hai. **Seekh: "entry ki taraf point karta hai" kaafi nahi; closer loop par hona chahiye, to use loop par chal kar dhoondho.**

> **Note:** Jo galtiyan tum khud karke sudhaarte ho, wo sirf padhe hue niyamon se kahin zyada der yaad rehti hain. Code dekhne se pehle har galat mod ko samples par haath se chala kar dekho; wahi chhoti si mehnat sahi version ko dimaag me bithati hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya phase 1 chalne se pehle **dono** `nxt[fast]` aur `nxt[nxt[fast]]` check karta hai? Haan. Sirf `nxt[fast]` check karne se `fast` `0` par utar sakta hai, aur phir `nxt[0]` ko stop ki tarah padha jaata hai.
- Kya milne ka test moves ke **baad** hai? Haan. Shuru me `slow == fast == s` hai, aur pehle test karne se har route par loop report hoga.
- Kya phase 2 sirf `slow` ko reset karta hai, aur **dono ko har baar 1 stop** chalata hai? Haan. Phase 2 me `fast` ko 2 chalane se proof toot jaata hai.
- Kya closer wala walk entry se shuru hokar loop par hi rehta hai? Haan.
- Kya khud ki taraf point karne wala stop sambhla hai? Phase 1 ek round baad milta hai, phase 2 use lautata hai, closer wala loop turant rukta hai: `e e`.
- Kya hum route ke bahar ke stops ke bhi saare `n` numbers padhte hain? Haan, warna agla route galat jagah se padha jaayega.

Input list ko array ki tarah deta hai, aur hamare functions wahi array lete hain. Judges saada text padhte hain, to linked list hamesha numbers ki tarah aati hai; array `nxt` **hi** list hai, aur stop numbers addresses ka kaam karte hain. C++ me tum `struct Node { int id; Node* next; }` objects bana kar wahi code `slow = slow->next` se chala sakte ho; Java me `slow = slow.next`. Array wala version wahi algorithm hai, bas `x->next` ki jagah `nxt[x]`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain. Dekho phase 1 me `slow` aur `fast` ke beech ka gap kaise band hota hai, aur phase 2 dono pointers ko ek hi pal me stop 1 par kaise laata hai.

[[visual:ring-road-dry-run]]

### Time complexity kya hai?

Phase 1 zyada se zyada `mu + lam` rounds chalta hai: `mu` rounds jab tak `slow` loop par na aaye, phir gap band karne ke liye `lam` se kam rounds. Har round `O(1)` hai. Phase 2 `mu` rounds chalta hai, aur phase 3 zyada se zyada `lam` steps. `mu + lam ≤ n` ke saath, Time complexity har route par `O(n)` aur kul `O(sum of n)` hai, zyada se zyada lagbhag `3 · 10^5` pointer moves.

### Space complexity kya hai?

Input array ke alawa sirf `slow`, `fast` aur `cur`: `O(1)` extra space. Brute force ko marks ke liye `O(n)` chahiye.

### Dilchasp observations

- Phase 1 ko kabhi `mu` ya `lam` jaanne ki zaroorat nahi; phase 2 ko kabhi `k` jaanne ki zaroorat nahi. Proof unhe use karta hai, code nahi.
- Phase 2 ko `mu = 0` ke liye koi special case nahi chahiye: algebra pehle hi milne ki jagah `s` par rakh deta hai.
- Wahi teen phase kisi bhi "agla" niyam par chalte hain, sirf arrays par nahi. Agar har value agli value tay kare, jaise `x → f(x)`, to sequence ki bhi ek tail aur ek loop hota hai. Is chapter ke aage ke problems theek yahi use karte hain.
- `seen` array wala brute force tab bilkul theek hai jab memory muft ho. Tool constraint dekh kar chuno, fashion dekh kar nahi.
- Phase 1 ke rounds hamesha `lam` ka multiple hote hain aur zyada se zyada `mu + lam`. To phase 1 akela hi loop length ka ek multiple bata deta hai, aur phase 3 theek lambai batata hai.
- Dono jawab stop ke **numbers** hain, route par positions kabhi nahi. Stop 4 closer hai, chahe wo route ka 5th stop ho ya 50th.

### Aam galtiyan

- Milne ki jagah ko entry lauta dena.
- Pehle move se pehle `slow == fast` check karna, jo har route ki shuruaat me loop report karta hai.
- Sirf `nxt[fast] != 0` check karna, to `fast` `0` par kadam rakh kar `nxt[0]` padh sakta hai.
- Closer paane ke liye phase 2 ko "ek pehle" rokna; ye tab fail hota hai jab route loop par shuru ho.
- Array me `nxt[i] == entry` scan karke closer dhoondhna.
- Jin stops tak pahunch nahi, unke links padhna bhool jaana, jisse agle route ka input khisak jaata hai.

### Apna version kaise test karo

Submit karne se pehle brute force se milao. Ek chhota program likho jo teen numbers se route banaye: tail length `mu`, loop length `lam`, aur route ke bahar ke extra stops ki ginti. Stop numbers ko shuffle karo, brute force aur apna Floyd code dono chalao, aur milao. `mu = 0`, `lam = 1`, `lam = n` ke saath `mu = 0`, aur "koi loop nahi" jaan-boojh kar try karo, kyunki bugs inhi chaar shakalon me rehte hain. Agar dono programs kuch hazaar random chhote routes par sahmat hain, to tez wale par un bade routes par bharosa kar sakte ho jinhe koi haath ka run check nahi kar sakta.

### Edge cases jo hamare tests check karte hain

Ek stop self-loop ke saath aur bina; do stops jo ek doosre ki taraf point karte hain; loop par shuru hone wale routes (`mu = 0`) lambe loops ke saath; lambi tails ke end me self-loops; route ke bahar ke stops jo entry ki taraf point karte hain aur jinke number closer se chhote hain; aise loops jahan bus kabhi nahi pahunchti; even aur odd lambai ke routes jo depot par khatam hote hain; 10,000 chhote routes; aur `10^5` stops ka ek route, jahan har stop ke liye shuruaat se dobara chalna bahut dheema hai.

### Tests aise kyun dikhte hain

Upar ke har galat idea ke liye ek test nishana lagata hai. Loop par shuru hone wale routes "ek pehle ruko" trick ko pakadte hain. Do ya zyada stops ki tail wale routes "milne ki jagah hi entry hai" ko pakadte hain, kyunki tab pointers entry se door milte hain. Chhote number wale stops jo entry ki taraf point karte hain, tail se ya route ke bahar se, closer ke array scan ko pakadte hain. Aur ek route jo saare `10^5` stops se guzarta hai, dobara-chalne wale idea ko pakadta hai, jo sahi hai par arabon moves maangta hai. Jo solution in sab me pass hota hai, usne har wo shakal sambhal li jo route le sakta hai: koi loop nahi, shuru me loop, tail ke baad loop, aur ek stop ka loop.

### Interview follow-ups

- "Loop hata do." `nxt[closer] = 0` kar do. Closer tumhare paas pehle se hai.
- "Loop length bhi lautao." Phase 3 ke steps gino aur 1 jodo. Is chapter ka agla problem, `parikrama-path-lengths`, seedha `mu` aur `lam` maangta hai.
- "Kya tum ye kar sakte ho agar ek node do baar padhna mana ho?" Koi bhi tareeka kuch stops se ek se zyada baar guzre bina entry nahi dhoondh sakta, to poochho asli seema kya hai: aksar wo memory hoti hai, aur Floyd `O(1)` use karta hai.
- "Do lists jo jud sakti hain: wo kahan milti hain?" Barabar chalne ki doori wala wahi idea; dekho `branch-lines-junction`.
- "Ek number game jahan har number agla tay karta hai." `x → f(x)` par Floyd; dekho `token-machine-repeat`.

**Reflection ek naye idea ko purane se jodta hai: brute force ka `seen` array beete hue ko yaad rakhta hai, jabki alag speed ke do pointers loop ko hi memory bana dete hain, aur doori ka equation `mu + k = whole laps` batata hai ki kahan dekhna hai.**
