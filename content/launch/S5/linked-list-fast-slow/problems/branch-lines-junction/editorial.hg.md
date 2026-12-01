## Samasya

**Do linked lists stations `a` aur `b` se shuru hoti hain. Har station `i` ka ek code `val[i]` aur agla station `nxt[i]` hai, aur `0` end hai. Agar dono lists stations share karti hain (Y shakal), to pehle shared station ka number print karo; warna `-1` print karo. Station numbers compare karo, codes kabhi nahi, aur sirf kuch variables use karo.**

```text
Input                        Output
2                            1
8 3 6                        -1
12 40 25 12 33 25 18 33
5 8 7 0 0 1 1 4
3 2 3
7 7 7
0 1 0
```

Jodi 1 me goods train `3 → 7 → 1 → 5` chalti hai aur passenger train `6 → 1 → 5`. Station 1 dono lines par pehla station hai. Jodi 2 me lines `2 → 1` aur `3` kuch share nahi karti, to jawab `-1` hai, jabki har station ka code 7 hai.

## Samasya samjho

Turant code par mat koodo. Is samasya me ek shabd ka jaal hai ("wahi station") aur ek shakal ka jaal (alag lambai ki lines), aur pointers ke baare me sochne se pehle hum dono saaf karna chahte hain.

> **Note:** "Kya do lists ek node share karti hain?" aur "kya unme ek hi value hai?" alag sawaal hain. Interviewers pehla poochhte hain aur dekhte hain ki kahin tum doosre ka jawab to nahi de rahe.

Chalo statement ko uske **key hisson** me todte hain:

- Har line arrays me rakhi ek **linked list** hai: station `i` ki value `val[i]` aur arrow `nxt[i]` hai; `0` null hai.
- Do lines ek common station par pahunch gayi, to **uske baad sab common hai**, kyunki har station ka ek hi arrow hai. To do lines **Y** jaisi dikhti hain: do bhujaayein jo ek tail me judti hain. Ya do alag lines jaisi, **I I**.
- Hume **pehla** common station chahiye, wo jagah jahan bhujaayein judti hain.
- "Wahi station" matlab wahi **number**. Codes dohra sakte hain, aur barabar codes ka koi matlab nahi.
- Lines kabhi loop nahi karti.
- Lakshya hai **`O(1)` extra memory**.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain:

```cpp
int firstCommon(const vector<int>& nxt, int a, int b) {
    // two pointers, one per line
    // move them so that they reach the junction at the same moment
    // return the junction, or -1
}
```

Beech wala comment hi poori samasya hai. Agar dono bhujaayein barabar lambi hoti, to pointers ko saath chalana kaafi hota. Aksar wo barabar nahi hoti.

### Input ke baare me sawaal

- Kya `a` aur `b` ek hi station ho sakte hain? **Haan.** Tab jawab `a` hai.
- Kya `b` `a` ki line par ho sakta hai? **Haan.** Tab `b` khud pehla common station hai.
- Kya bhujaon ki lambai bahut alag ho sakti hai? **Haan**, ek 0 stations ki aur doosri hazaaron ki ho sakti hai.
- Kya hume codes `val` chahiye? **Nahi.** Hum unhe padhte hain aur chhod dete hain. Wo hume lalchane ke liye hain.
- Kitna bada? **`n` ka jod `5 · 10^4` tak.**

### Lines ke baare me sawaal

- Kya line ek station ki ho sakti hai? **Haan**: agar `nxt[a] = 0`, to line A sirf station `a` hai.
- Kya lines X ki tarah kaat kar phir alag ho sakti hain? **Nahi.** Station ka ek arrow hai, to common station ke baad dono trains end tak ek hi track lete hain. Sirf Y aur "kabhi nahi milna" sambhav hain.
- Kya dono lines ke bahar ke stations kisi line me point kar sakte hain? **Haan**, aur isse farak nahi padta: hum sirf `a` aur `b` se arrows follow karte hain.

### Output ke baare me sawaal

- Junction hai: **uska station number**.
- Junction nahi: **`-1`**.
- Agar lines sirf aakhri station share karein, to kya wo junction hai? **Haan**: wo common station hai, aur pehla hai.

Chalo is chapter ke baaki problems ki tarah hisson ko naam dete hain. Line A ke junction se pehle apne **`p`** stations hain, line B ke apne **`q`**, aur shared tail me **`c`** stations. Agar lines kabhi nahi milti, to `c = 0`. Jodi 1 me: `p = 2` (stations 3 aur 7), `q = 1` (station 6) aur `c = 2` (stations 1 aur 5). To line A me `p + c = 4` stations hain aur line B me `q + c = 3`.

Ye rahi jodi 1 Y ki shakal me:

```text
  line A:   3 → 7 ↘
                    1 → 5 → end        shared tail: c = 2
  line B:       6 ↗

  arm of A: p = 2 (3, 7)     arm of B: q = 1 (6)
  off both lines: 2 → 8 → 4 → end  (never reached from a or b)
```

Junction wahan hai jahan bhujaayein tail se milti hain. Stations 2, 8 aur 4 table me hain par kisi line par nahi, to wo kabhi maayne nahi rakhte.

> **Note:** Lambaiyon ko naam dene se "bhujaayein alag hain" ek aisa vaakya ban jaata hai jisse hisaab ho sake: bhujaon me `p − q` ka fark hai. Neeche ka har tareeka us fark ko mitane ka tareeka hai.

Ab time ka budget. `5 · 10^4` stations ke saath `O(n)` turant hai. A ke har station ko B ke har station se milane wala tareeka `2.5 · 10^4 · 2.5 · 10^4 ≈ 6 · 10^8` steps tak hai, bahut dheema.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
A: 3 → 7 → 1 → 5        B: 6 → 1 → 5          answer: 1   (p = 2, q = 1, c = 2)
```

**Kyun ye example?** Bhujaon ki lambai alag hai, to saath shuru hone wale do pointers taal se bahar hain: jab A ka pointer 7 par hai, B ka pehle se 1 par hai. Isme shuruaat me hi ek hi code wale do stations bhi hain (3 aur 6, code 25).

```text
A: 4 → 3 → 2 → 1        B: 2 → 1              answer: 2   (p = 2, q = 0, c = 2)
```

**Kyun ye example?** `b` line A par hai, to line B ki apni koi bhuja nahi (`q = 0`). Jawab khud `b` hai. "Wo station jiske baad wo sahmat hain" dhoondhne wale tareeke ise chhod sakte hain.

```text
A: 1 → 2 → 3 → 5        B: 4 → 5              answer: 5   (p = 3, q = 1, c = 1)
```

**Kyun ye example?** Lines sirf aakhri station share karti hain. Ye dikhata hai ki "wo ek hi station par khatam hoti hain" **kya** judti hain ka test hai, aur aakhri station jawab sirf tab hai jab `c = 1`.

Kuch observations:

- **Observation 1.** Do lines tabhi aur sirf tabhi judti hain jab wo ek hi aakhri station par khatam hon. (Ek baar judi to end tak judi rehti hain.) Ye **kya** batata hai, **kahan** nahi.
- **Observation 2.** Agar bhujaayein barabar hoti (`p = q`), to saath chalte do pointers ek hi step par junction par utarte.
- **Observation 3.** Junction se pehle har pointer ko A ke liye `p` aur B ke liye `q` stations chalne hain. Unhe saath pahunchane ke liye fark `p − q` poora karna hoga.

### Brute force

Seedha tareeka marks use karta hai. Line A par chalo aur har station ko array `onA` me mark karo. Phir `b` se line B par chalo; pehla marked station junction hai. Agar B pehle `0` par pahunche, to junction nahi.

```python
onA = [False] * (n + 1)
cur = a
while cur != 0:
    onA[cur] = True
    cur = nxt[cur]
cur = b
while cur != 0 and not onA[cur]:
    cur = nxt[cur]
answer = cur if cur != 0 else -1
```

Ye `O(p + q + c)` time hai aur sahi hai. Isme `n + 1` marks lagte hain; hamari limits me ye kuch nahi, to ye har test pass karta hai. Ye tumhare tez code ka achha checker bhi hai. Aage badhne ki wajah interview ka version hai, "ab extra array ke bina", aur wo asli cases jahan nodes kisi aur ke hain aur tum un par marks nahi laga sakte.

Array ke bina brute ka idea ban jaata hai: A ke har station ke liye poori B par chalo aur dekho wo usme hai ya nahi. Ye `O(lenA · lenB)` hai. Hamare `anti` tests me lagbhag `2.5 · 10^4` stations ki do bhujaayein hain, jo `6 · 10^8` steps se zyada hai, aur ye idea **TLE** paata hai.

### Optimal

**Pehla idea: lambai se line-up karo.** Ek-ek walk me `lenA = p + c` aur `lenB = q + c` gino. Fark `lenA − lenB` `p − q` ke barabar hai, kyunki shared hissa kat jaata hai. Lambi line wale pointer ko utna aage badhao. Ab dono pointers junction se barabar stations door hain, to unhe barabar hone tak saath chalao. Agar wo saath `0` par pahunchein, to junction nahi.

Ye chalta hai, `O(1)` memory aur `O(lenA + lenB)` time leta hai. Isme teen loops (do ginti, ek walk) aur fark ke saath dhyan chahiye. Ek chhota tareeka hai jo bina gine wahi kaam karta hai.

Chalo jodi 1 par lambai wala idea chalate hain taaki switch wale idea ke saath milane ko kuch ho:

```text
count A: 3, 7, 1, 5          lenA = 4
count B: 6, 1, 5             lenB = 3
difference 4 − 3 = 1: move the A pointer 1 station ahead: pa = 7, pb = 6
together:  (7, 6) → (1, 1)   equal: the junction is 1
```

Fark `lenA − lenB = 1` theek `p − q = 2 − 1` hai. Aage ki shuruaat ke baad dono pointers junction se ek station door hain, aur saath me ek step dono ko us par utaar deta hai.

`onA` array ki jagah station numbers ka set? Ye wahi idea hai alag dabbe ke saath: `O(lenA)` extra memory, bas hashing ke saath. Ye bhi "kuch variables" ka lakshya poora nahi karta.

**Doosra idea: line badlo.** `pa` ko line A par chalne do, aur jab wo end se gire, to `b` se aage chalo. `pb` ko line B par chalne do, aur jab wo gire, to `a` se aage. Jab `pa == pb` ho, ruko.

```python
pa, pb = a, b
while pa != pb:
    pa = nxt[pa] if pa != 0 else b
    pb = nxt[pb] if pb != 0 else a
```

Ye kyun chalta hai? Steps gino. `0` (end) par kadam rakhna ek step hai, aur `0` se doosre start par jaana ek aur.

- `pa` ko line A chal kar `0` par utarne me `p + c` steps lagte hain. Ek aur step use `b` **par** rakhta hai. `b` se B ki bhuja chal kar junction par khade hone me `q` steps. Kul `p + c + 1 + q`.
- `pb` usi ginti se `q + c + 1 + p` steps baad junction par pahunchta hai.

Kul **barabar** hain. To dono pointers theek `p + q + c + 1` steps baad, ek hi pal me, junction par khade hote hain.

Kya wo pehle, kisi galat station par mil sakte hain? Maan lo wo kisi step par ek hi station `X` par khade hain. Agar `X` bhuja A ka `i`-va station hai (0 se ginte hue), to `pa` us par sirf step `i` par hota hai, apne pehle pass me, aur `pb` sirf step `q + c + 1 + i` par, apne doosre pass me. Ye steps alag hain, to wo `X` par kabhi saath nahi hote. Bhuja B ke liye bhi yahi sach hai. To `X` shared tail par hona chahiye, aur jo do pointers ek hi step par tail ke ek station par khade hain, wo kuch steps pehle junction par bhi saath khade the. To pehli baar `pa == pb` junction hi hai. (Jab `p = q` ho to ye pehle pass me, sirf `p` steps baad hota hai.)

Aur agar lines kabhi nahi milti (`c = 0`)? Tab `pa` ko line B se girne me `p + 1 + q` steps lagte hain, aur `pb` ko line A se girne me `q + 1 + p`. Phir barabar: dono ek hi step par `0` hain, `pa == pb == 0`, aur loop rukta hai. Hum `-1` lautate hain. Loop kabhi hamesha nahi chal sakta.

Ise dekhne ka ek aur tareeka: do lines ko jod kar do lambe walks banao. Walk 1 hai "line A, phir end, phir line B". Walk 2 hai "line B, phir end, phir line A". Dono walks ki kul lambai barabar hai, `lenA + lenB + 1` steps, aur dono ek hi tukde par **khatam** hote hain: shared tail. Barabar lambai ke do walks jo ek hi tukde par khatam hon, us tukde me ek hi step par ghuste hain. Wahi ghusne ki jagah junction hai.

> **Note:** Switch trick "line-up karo" wala idea hi hai, bas ginti andar chhupi hai: har pointer dono bhujaayein chalta hai, to har ek kul `p + q` bhuja stations chalta hai, aur fark `p − q` apne aap kat jaata hai.

Chalo pehle sample ki jodi 1 par ise haath se chalate hain: `a = 3`, `b = 6`, `nxt[1..8] = 5 8 7 0 0 1 1 4`. To line A `3 → 7 → 1 → 5` hai aur line B `6 → 1 → 5`.

```text
step   pa    pb    note
start   3     6
1       7     1
2       1     5
3       5     0    pb fell off line B
4       0     3    pa fell off line A; pb jumped to a = 3
5       6     7    pa jumped to b = 6
6       1     1    equal: the junction is station 1
```

Chhah steps, aur `p + q + c + 1 = 2 + 1 + 2 + 1 = 6`. Jodi 2: `a = 2`, `b = 3`, `nxt[1..3] = 0 1 0`, to line A `2 → 1` hai aur line B `3`.

```text
step   pa    pb
start   2     3
1       1     0
2       0     2
3       3     1
4       0     0    both at the end together: -1
```

Chaar steps, aur `p + 1 + q = 2 + 1 + 1 = 4`.

Ek aur haath ka run, us case ke liye jahan ek start doosri line par hai: `A: 4 → 3 → 2 → 1`, `B: 2 → 1`, to `p = 2`, `q = 0`, `c = 2`.

```text
step   pa    pb
start   4     2
1       3     1
2       2     0
3       1     4
4       0     3
5       2     2    equal: the answer is b = 2 itself
```

Paanch steps, aur `p + q + c + 1 = 2 + 0 + 2 + 1 = 5`. Dhyan do ki step 2 par pointers station 2 aur end "par" the, ek step ke fark par; dono ke dono bhujaayein chal lene ke baad hi wo line-up hote hain.

**Kaunsa tareeka use karein?** Dono `O(lenA + lenB)` time aur `O(1)` memory hain, to koi bhi poora jawab hai. Lambai wala tareeka pehli baar dekhne wale ko samjhana aasan hai, kyunki code ki har line ek vaakya se milti hai: gino, aage ki shuruaat do, saath chalo. Switch wala tareeka teen lines ka hai aur isme galat hone layak koi hisaab nahi, par tumhe ise prove kar paana chahiye, kyunki ye jaadu jaisa dikhta hai. Interview me achha plan hai pehle lambai wala tareeka batao, phir kaho "yahi idea bina gine likha ja sakta hai" aur switch dikhao. Isse dikhta hai ki tum samajhte ho trick kyun chalti hai, sirf ye nahi ki chalti hai.

Ab galat mod, har ek asli code ka asli bug.

**Galat mod 1: codes compare karna.** Switch loop me `while pa != pb` ki jagah `while val[pa] != val[pb]` likho. Jodi 1 par ye turant ruk jaata hai: stations 3 aur 6 dono ka code 25 hai, aur ye 3 print karta hai. Jodi 2 par har code 7 hai, to ye phir turant rukta hai. **Seekh: node ki pehchaan uska address hai (yahan, uska number), uske andar ka data nahi. Do `Rampur` stations do stations hain.**

**Galat mod 2: starts se saath chalna.** "Dono lines par ek-ek station chalo jab tak pointers barabar na hon." Jodi 1 par: `(3, 6)`, `(7, 1)`, `(1, 5)`, `(5, 0)`. Wo junction se alag-alag pal me guzarte hain, aur loop `-1` ke saath khatam hota hai. Ye sirf tab chalta hai jab `p = q`. **Seekh: saath chalte do pointers apni doori banaye rakhte hain. Agar shuru me doori galat hai, to galat hi rahegi; pehle use theek karna padega.**

**Galat mod 3: aakhri common station.** Observation 1 kehta hai ki lines judti hain agar wo ek hi station par khatam hon. Kuch solutions phir wahi aakhri station print kar dete hain. Jodi 1 par ye 1 ki jagah 5 print karta hai. Ye sirf tab sahi hai jab shared hissa ek station lamba ho, jaise teesre example me. **Seekh: "kya" ka test "kahan" ka jawab nahi hai.**

> **Note:** Teeno galat mod kuch tests pass karte hain. Yahi unhe khatarnak banata hai: aasan cases par wo sahi dikhte hain. Test karte waqt wo cases banao jo ideas ko alag karein: alag stations par barabar codes, alag lambai ki bhujaayein, aur ek station se lambi shared tail.

> **Note:** Aisi tricks ke liye ek kaam ki padhai ki aadat: editorial band karo aur step counts `p + c + 1 + q` aur `q + c + 1 + p` yaad se likho, phir unse code dobara banao. Code nahi, wajah yaad karna hi tumhe bure din par bhi code dobara banane deta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum **station numbers** (`pa != pb`) compare karte hain, codes kabhi nahi? Haan.
- Jab `pa` `0` ho, kya agla step **`b`** (doosri line ka start) par jaata hai, wapas `a` par nahi? Haan. Wapas `a` par jaane se bhujaayein hamesha taal se bahar rehti hain.
- Kya `0` **par** kadam rakhna ek step gina jaata hai? Haan: `0` aaye tab bhi hum `pa = nxt[pa]` likhte hain, aur sirf agla step koodta hai. Aakhri station se seedha `b` par koodna (`0` wala step chhod kar) "koi junction nahi" wala case tod deta hai: pointers kabhi saath `0` nahi hote aur loop kabhi khatam nahi hota.
- Kya `a == b` sambhla hai? Loop nahi chalta, aur hum `a` lautate hain.
- Loop ke baad `pa == 0` matlab junction nahi: `-1` print karo.
- Kya hum `val` line padhte hain jabki use chhod dete hain? Haan, warna arrows galat jagah se padhe jaayenge.

Input dono lists ko ek array pool me deta hai: kai stations, do starts. Judges linked lists aise hi dete hain. Chaho to asli nodes banao (`struct Station { int code; Station* next; }`) aur wahi loop `pa = pa ? pa->next : headB` se chalao. C++ me do pointers compare karna (ya Java me `==` se do references) addresses compare karta hai, bilkul hamare station numbers ki tarah.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain. Wo pal dekho jab har pointer apni line se girta hai aur doosre start par koodta hai; uske baad wo taal me hain.

[[visual:junction-dry-run]]

### Time complexity kya hai?

Har pointer zyada se zyada `p + c + 1 + q + c + 1` steps chalta hai: apni line, kood, aur doosri line. To loop zyada se zyada `lenA + lenB + 2` baar chalta hai. Time complexity har jodi par `O(lenA + lenB)` hai, aur poore input par `O(sum of n)`.

### Space complexity kya hai?

Do pointers: `O(1)` extra space. Brute force `n + 1` marks ka array use karta hai, aur lambai-fark wala tareeka do counters. Judge par teeno memory me aaram se aate hain; fark tab maayne rakhta hai jab lists bahut badi hon, doosre code ke saath shared hon, ya mark karne ke liye tumhari na hon, aur interviewers `O(1)` maangte waqt yahi sthiti soch rahe hote hain.

### Dilchasp observations

- Switch tareeke ko lambaiyon ki zaroorat nahi, par ye lambai wale tareeke jaisa hi hisaab karta hai: `p + c + 1 + q = q + c + 1 + p`.
- Jab `p = q`, switch loop kabhi switch nahi karta: dono pointers pehle pass me, `p` steps baad, junction par pahunchte hain, bilkul "saath chalo" wale idea ki tarah. Switch sirf tab maayne rakhta hai jab bhujaayein alag hon.
- `0` wala step zaroori hai. Bina junction wale case me ye ek shared "aakhri station" ka kaam karta hai, taaki dono pointers wahan barabar ho sakein.
- Nodes ki values is samasya me kabhi maayne nahi rakhti. Kai linked-list problems me values sirf label hoti hain, aur dhaancha arrows hain.
- Jawab sirf `a` aur `b` se nikle arrows par nirbhar hai. Koi code badlo, ya kisi line par na hone wale station ka arrow badlo, jawab kabhi nahi badalta.
- Agar lines loop kar sakti, to ye tareeka nahi rukta. Tab pehle `ring-road-loop-entry` ka Floyd use karke har line ka loop dhoondho, aur unhe compare karo.

### Aam galtiyan

- Nodes ki jagah values (`val[pa] == val[pb]`) compare karna.
- Dono lines ko unke starts se bina line-up kiye chalana.
- Aakhri common station print karna.
- Aakhri station se seedha doosre start par koodna, jo `0` wala step chhod deta hai aur bina junction wale case ko hamesha chalata rehta hai.
- Doosre ki jagah apne start (`pa` ke liye `a`) par koodna, jo fark kabhi theek nahi karta.
- `a == b` wala case bhoolna, ya wo case jahan ek start doosri line par hai.

### Apna jawab haath se kaise jaanchein

Chhote test ke liye dono lines poori likho. Phir line B ka wo pehla station dhoondho jo line A me bhi hai. Paribhasha se wahi jawab hai, aur ek minute lagta hai. Phir `p`, `q`, `c` gino, aur jaancho ki tumhare switch loop ko theek `p + q + c + 1` steps lagte hain (ya junction na ho to `p + q + 1`). Agar step count galat hai, to tumhara `0` step sambhalna galat hai.

### Input surakshit tareeke se padhna

Har jodi ki teen lines hain, aur beech wali, codes, jawab me kabhi use nahi hoti. Phir bhi wo input ka hissa hai, to use padho aur phenk do; galti se chhod diya to aage ka har number khisak jaata hai, aur phir jo "arrows" tum padhte ho wo codes hote hain. C aur C++ me ek dummy variable me reads ka saada loop kaafi hai; Python me read position ko `n` numbers aage badhao. Ye bhi dhyan do ki ek input me 10,000 tak jodiyan ho sakti hain, to har jodi ke liye `5 · 10^4` size ka kuch mat banao: sirf utna allocate karo jitna jodi ko chahiye.

### Edge cases jo hamare tests check karte hain

Dono starts ka shared ek station; ek hi code wali do alag ek-station lines; ek start jo doosre me jaa milta hai; bahut alag bhuja lambai wali lines; sirf aakhri station par judne wali lines; dono starts se barabar doori par barabar codes wale kai stations (taaki codes compare karna jaldi ruk jaaye); kabhi na milne wali lines, tab bhi jab har code barabar ho; hazaaron chhoti jodiyan; aur `2.5 · 10^4` stations ki do bhujaayein, jahan har jodi compare karna bahut dheema hai.

### Tests aise kyun dikhte hain

"Twin" tests dono lines par ek hi position wale stations ko ek hi code dete hain, to value comparison junction na hone wale station par pehle hi step par ruk jaata hai. Bahut alag bhuja lambai wale tests "saath chalo" idea ko sahi wale se alag karte hain, kyunki `p = q` par dono ek hi jawab dete hain. Lambi shared tails "aakhri station" jawab ko pakadti hain. Aur do lambi bhujaon wale bade tests pair-check idea se crore steps karwate hain.

### Interview follow-ups

- "Kya tum lambaiyon se kar sakte ho?" Haan: dono lambaiyan gino, lambi wali ko fark jitna aage badhao, phir saath chalo. Wahi time, wahi memory.
- "Agar lists me loops ho sakte hain to?" Pehle Floyd se har loop pakdo (`ring-road-loop-entry`); do loop wali lists ek node tabhi share karti hain jab wo loop share karein.
- "Agar lists badal sakte ho to?" Ek trick ek list ko reverse karke lambaiyan dobara naapti hai; ye chalti hai, par data badalti hai, aur switch trick ko koi badlaav nahi chahiye. Agla chapter reversal par hai.
- "`a`, `b` aur `c` se teen trains: teeno lines par pehla station?" `j = firstCommon(a, b)` dhoondho; `j` se line theek A aur B ki shared tail hai. Phir `firstCommon(j, c)` teeno par pehla station hai (ya `-1` agar koi bhi call `-1` de).
- "Shared hissa kitna lamba hai?" Loop ke baad junction se end tak chalo aur gino: wahi `c` hai. Phir zaroorat ho to `p = lenA − c` aur `q = lenB − c`.
- "List ke doosre aadhe ko pehle aadhe se compare karo." Yahan bhi compare se pehle do pointers ko taal me laana padta hai; `mirror-coach-colours` ye ek middle pointer se karta hai.

**Reflection ek naye idea ko purane se jodta hai: Floyd ne do pointers ko alag speed dekar milaya; yahan unki speed ek hai, to hum unhe barabar kul doori dete hain, aur barabar lambai ke do walks jo ek hi raaste par khatam hon, us raaste par ek hi pal me kadam rakhte hain.**
