## Samasya

**Coaches ka rake ek chain hai: `h` engine ke paas hai aur `next[i]` coach `i` ke peeche juda hai (`0` = door wala sira). `q` orders ek ke baad ek poore karo; har order abhi ke rake ki positions `l` se `r` tak ke coaches ulte karta hai. Aakhri rake print karo.**

```text
Input                 Output
6 2 3                 6 2 3 1 5 4
6 5 1 0 4 2
2 4
1 3
```

Rake `3 1 6 2 5 4` hai. Pehla order positions 2 se 4, yani coaches `1 6 2`, ulte karta hai, aur rake `3 2 6 1 5 4` ban jaata hai. Doosra order positions 1 se 3, ab coaches `3 2 6`, ulte karta hai, aur rake `6 2 3 1 5 4` ban jaata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ek order bilkul march-past samasya hai: chain ki positions `l` se `r` tak ulti karo. Yahan naya hai ek chain par **kai** orders, aur wo sawaal jo har interviewer aage poochhega: "is sab ki keemat kitni hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Rake `h` se **links ki ek chain** hai. Coach numbers sirf naam hain.
- Order **positions** bolta hai, engine wale sire se gini hui, `1` se shuru.
- Orders **ek ke baad ek** hote hain. Order 2 ki positions us rake ki hain jo order 1 ne chhoda.
- Engine ke paas wala coach **badal sakta hai**: `l = 1` aur `r > 1` wala koi bhi order use badalta hai.
- Rake lamba ho sakta hai (`5 · 10^4` coaches), aur orders kai ho sakte hain (`3 · 10^4`).
- Saare orders ka **`r` ka jod** zyada se zyada `2 · 10^6` hai. Ye number hamare kaam ka budget hai, aur ye sanyog nahi ki ye `r` ka jod hai aur `r − l + 1` ka jod nahi. Hum dekhenge kyun.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int flipStretch(vector<int>& nxt, int n, int head, int l, int r) {
    // reverse positions l..r of the chain that starts at head
    // return the new head
}

// main: read the rake; for each order, head = flipStretch(nxt, n, head, l, r); print the rake
```

Ek call me kya jaata hai: links, size, abhi ka head, aur do positions. Bahar kya aata hai: naya head. Links `nxt` ke andar badalte hain, aur `main` ko lautaya hua head agle order me le jaana hai.

### Input ke baare me sawaal

- Kya order me `l = r` ho sakta hai? **Haan.** Ye kuch nahi badalta.
- Kya order me `l = 1` ho sakta hai? **Haan.** Tab head badalta hai.
- Kya order me `r = n` ho sakta hai? **Haan.** Tab hisse ke baad kuch nahi.
- Kya do orders overlap kar sakte hain? **Haan.** Har ek abhi ke rake par chalta hai.
- Ek hissa kitna lamba ho sakta hai? **`n` tak**, poora rake.
- Kul me kya bandha hai? **`r` ka jod, zyada se zyada `2 · 10^6`.**

### Output ke baare me sawaal

- Kya print karna hai? **Saare `n` coach numbers**, ek baar, aakhri order ke baad.
- Kya har order ke baad print karna hai? **Nahi.** Sirf aakhir me.
- Kya do outputs sahi ho sakte hain? **Nahi.**

> **Note:** "Sirf aakhir me print" speed ke liye maayne rakhta hai. Har order ke baad poora rake print karna har order par `O(n)` lagata, jo theek wahi keemat hai jisse hum bachna chahte hain.

### Kya store karein

Rake jaisa aaya waisa rehta hai: array pool `nxt`, `null` ke liye `0` aur dummy ke liye ek khaali slot `n + 1`. Ek order ke liye hum march-past samasya ke chaar naam use karte hain:

- `before`: position `l` se theek pehle wala coach (`l = 1` par dummy);
- `first`: position `l` wala coach, jo hisse me aakhri ban jaata hai;
- `prev`, `cur`: reversal ki jodi; loop ke baad `prev` ulte hisse ki shuruaat hai aur `cur` uske baad wala coach.

Aur ek naam jo orders ke paar jeeta hai: `head`, jise `main` har call ke baad update karta hai.

### Positions hilti hain

Hal karne se pehle ek aur baat. Position coach nahi hai. Ek order ke baad coaches ki positions badalti hain, aur agle order ke `l` aur `r` un coaches ki taraf ishaara karte hain jo ab wahan khade hain. Sample 1 me shuru me coach 1 position 2 par hai. Pehla order positions 2 se 4 ulte karta hai, aur coach 1 position 4 par chala jaata hai. Doosra order positions 1 se 3 ulte karta hai, aur coach 1, position 4 par, usme bilkul nahi hai, halaanki shuru me wo us range ke andar tha. To hum saare orders pehle padh kar sirf asli rake se har coach ki aakhri jagah nahi nikaal sakte. Orders ko **kram se**, abhi ke rake par karna hai. Isiliye har order ko abhi ke head se chal kar shuru karna hai: walk hi wo tareeka hai jisse chain jawab deti hai "abhi position `l` par kaunsa coach hai?"

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
rake 1 2 3 4 5, orders (1, 5), (2, 3), (4, 4)   ->  5 3 4 2 1
```

**Kyun ye example?** Ye sample 2 hai. Pehla order sab kuch ulta karta hai, to head 1 se 5 ban jaata hai. Doosra order phir `5 4 3 2 1` par chalta hai, asli rake par nahi. Teesra order ek coach hai aur use kuch nahi badalna chahiye.

```text
rake 5 3 1 6 2 4, orders (1, 2), (1, 3), (1, 4), (1, 5), (1, 6)   ->  4 6 3 5 1 2
```

**Kyun ye example?** Har order position 1 se shuru hota hai, to head paanch baar badalta hai. Jo program naya head rakhna bhool jaata hai wo doosre order par hi galat ho jaata hai. Aage padhne se pehle haath se karke dekho: `5 3 1 6 2 4` banta hai `3 5 1 6 2 4`, phir `1 5 3 6 2 4`, phir `6 3 5 1 2 4`, phir `2 1 5 3 6 4`, phir `4 6 3 5 1 2`.

```text
rake 3 1 6 2 5 4, orders (2, 4), (1, 3)   ->  6 2 3 1 5 4
```

**Kyun ye example?** Ye sample 1 hai. Pehle order ke pehle ek coach hai aur uske baad coaches hain, to dono stitches maayne rakhte hain; doosra order head se shuru hota hai. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Ek order apne aap me poora hai: use abhi ki chain aur abhi ka head chahiye, aur wo nayi chain aur naya head banata hai.
- Chain par ek order ki keemat ke do hisse hain: position `l` tak **chalna** (`l − 1` steps) aur `r − l + 1` arrows **ghumana**. Dono milkar lagbhag `r` steps.
- Position `r` ke baad ke coaches ko wo order kabhi nahi chhoota, sivaay us ek coach ke jis par `cur` utarta hai.

### Brute force

**Idea 1: har order ke liye rake dobara banao.** Poori chain par chal kar ek list banao, list me `l` se `r` tak ka slice ulta karo, aur list se saare `n` links wapas likho.

```python
order = []
cur = head
while cur != 0:
    order.append(cur)
    cur = nxt[cur]
order[l - 1:r] = order[l - 1:r][::-1]
for a, b in zip(order, order[1:]):
    nxt[a] = b
nxt[order[-1]] = 0
head = order[0]
```

Ye sahi hai. Par har order `O(n)` leta hai: rake par do poore pass, tab bhi jab order aage ke sirf do coaches ulte karta hai. `n = 5 · 10^4` aur `q = 3 · 10^4` ke saath ye `1.5 · 10^9` steps hain. Python me ye kai minute hain. Ye pehla dheema idea hai, aur hamare tests me iske liye bana ek input hai: sabse lamba rake aur sabse zyada orders, har order engine ke paas ek se teen coaches ulte karta hua.

**Idea 2: coaches ko jodi-jodi swap karo, har ek ko chal kar dhoondh kar.** Positions `l` se `r` ulti karne ke liye, `l` wale coach ko `r` wale se swap karo, phir `l + 1` ko `r − 1` se, aur aise hi, jab tak dono beech me na milein. Chain me "position `p` wala coach" dhoondhne ka koi seedha tareeka nahi, to har swap head se dono positions tak chalta hai. Ek swap `r` steps tak leta hai, aur `(r − l + 1) / 2` swaps hain. `5 · 10^4` coaches ka poora rake ulta karne wala ek order lagbhag `2.5 · 10^4 × 5 · 10^4 ≈ 10^9` steps leta hai. Aise chaalis orders, jinhe budget allow karta hai, `4 · 10^10` hain. C++ bhi ise ek second me nahi kar sakta. Ye doosra dheema idea hai, aur ye tab milta hai jab tum list ko array ki tarah treat karte ho.

**Idea 3: order ka alag array rakho.** Chain par ek baar chal kar list `order` banao, phir har order list par `order[l − 1:r] = reversed(…)` ki tarah karo, aur aakhir me list print karo. Ye sach me tez hai: har order slice ke liye `O(r − l + 1)` leta hai, aur position `l` tak pahunchna muft hai, kyunki array me `O(1)` indexing hai. Ise hum apna **checker** rakhte hain. Par ye chain ko bilkul nahi badalta; `nxt` ke links waise hi rehte hain, aur jawab ek doosri copy me rehta hai. Jab kaam hai "rake par orders poore karo", to rake chain hai, aur chain badalni chahiye.

Ab complexity ki jaanch. Chain par khud hum kam se kam kya kar sakte hain?

- Position `l` tak pahunchne ke liye singly linked chain ko head se `l − 1` steps chalna padta hai. Koi shortcut nahi.
- Hissa ulta karne ke liye uske `r − l + 1` arrows me se har ek ko ek baar ghumna hai.
- To ek order lagbhag `r` steps leta hai, aur saare orders lagbhag **`r` ka jod**, plus padhne aur print karne ke liye `n`.

Ab constraint samajh aata hai. Statement `r` ka jod baandhta hai, jo theek chalne plus ghumane ki keemat hai. Agar wo sirf lambaiyon `r − l + 1` ka jod baandhta, to input me `l = r = n` wale `3 · 10^4` orders ho sakte the, har ek ki lambai 1, aur har ek phir bhi `5 · 10^4` coaches chalta: phir se `1.5 · 10^9` steps. Saadi chain par walk hi keemat hai, aur constraint usi ka bhugtaan karta hai.

### Optimal

Har order seedha chain par karo, march-past samasya ke sub-range reversal se, aur orders ke beech head rakho.

Ek order ke liye:

1. `nxt[dummy] = head`, jahan `dummy = n + 1`.
2. `before = dummy`, phir `l − 1` steps: `before = nxt[before]`. Phir `first = nxt[before]`.
3. `prev = 0`, `cur = first`; phir `after = nxt[cur]; nxt[cur] = prev; prev = cur; cur = after` ke `r − l + 1` rounds.
4. Stitch: `nxt[before] = prev` aur `nxt[first] = cur`.
5. `nxt[dummy]` lautao.

`main` me har call hai `head = flipStretch(nxt, n, head, l, r)`. Yahi ek assignment is samasya aur march-past samasya ka poora fark hai, aur yahi sabse aam bug hai.

```python
def flip_stretch(nxt, n, head, l, r):
    dummy = n + 1
    nxt[dummy] = head
    before = dummy
    for _ in range(l - 1):
        before = nxt[before]
    first = nxt[before]
    prev = 0
    cur = first
    for _ in range(r - l + 1):
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    nxt[before] = prev
    nxt[first] = cur
    return nxt[dummy]
```

Har order ke liye wahi dummy slot dobara use karna surakshit kyun hai? Kyunki har call ki pehli line `nxt[dummy] = head` phir se set karti hai. Pichle order ke baad dummy jahan bhi point karta tha, ab wo abhi ke head ki taraf point karta hai. Dummy kabhi print hue rake ka hissa nahi hota, kyunki print `head` se shuru hota hai, dummy se nahi.

Chalo sample 1 haath se chalate hain. `next[1..6] = 6 5 1 0 4 2`, `head = 3`, aur dummy `7` hai.

**Order 1: `l = 2`, `r = 4`.** `nxt[7] = 3`. Walk 1 step leti hai: `before = 3`. Phir `first = nxt[3] = 1`.

```text
round  cur  after = nxt[cur]  nxt[cur] = prev  prev  cur
1      1    6                 nxt[1] = 0       1     6
2      6    2                 nxt[6] = 1       6     2
3      2    5                 nxt[2] = 6       2     5
```

Stitches: `nxt[3] = 2` aur `nxt[1] = 5`. Hum `nxt[7] = 3` lautate hain; head nahi badla. Rake ab `3 → 2 → 6 → 1 → 5 → 4` hai.

**Order 2: `l = 1`, `r = 3`.** `nxt[7] = 3`. Walk 0 steps leti hai: `before = 7`, yani dummy. Phir `first = 3`.

```text
round  cur  after = nxt[cur]  nxt[cur] = prev  prev  cur
1      3    2                 nxt[3] = 0       3     2
2      2    6                 nxt[2] = 3       2     6
3      6    1                 nxt[6] = 2       6     1
```

Stitches: `nxt[7] = 6` aur `nxt[3] = 1`. Hum `nxt[7] = 6` lautate hain, naya head. 6 se walk `6 → 2 → 3 → 1 → 5 → 4` hai, aur hum `6 2 3 1 5 4` print karte hain. Ye mel khaata hai.

Do cheezein dekho. Order 2 me `nxt[2]` `6` padha gaya, jo wo value hai jo order 1 ne likhi thi. Doosra order sach me us rake par chalta hai jo pehle order ne chhoda. Aur kul kaam order 1 ke liye `1 + 3` steps aur order 2 ke liye `0 + 3` tha: `7` steps, jo theek `r₁ + r₂ = 4 + 3` hai. Keemat ka formula sirf ek seema nahi; is example par ye asli ginti hai.

Ab sample 2 jaldi se. Rake `1 2 3 4 5` hai. Order `(1, 5)` paancho arrows ghumata hai aur dummy ko 5 se aur coach 1 ko 0 se silta hai: head ab 5 hai, aur rake `5 4 3 2 1` hai. Order `(2, 3)` ek step chal kar `before = 5` tak jaata hai, coaches 4 aur 3 ghumata hai, aur `5 → 3` aur `4 → 2` silta hai: `5 3 4 2 1`. Order `(4, 4)` teen steps chal kar `before = 4` tak jaata hai, coach 2 ka ek arrow 0 ki taraf ghumata hai, aur phir stitches `4 → 2` aur `2 → 1` likhte hain, theek wahi arrows jo wahan the. Hum `5 3 4 2 1` print karte hain.

Chalo apne do speed tests par kaam bhi ginte hain, taaki budget kaam karta dikhe. Engine ke paas `3 · 10^4` chhote orders wale test par har order me `r ≤ 5` hai, to poora run zyada se zyada `1.5 · 10^5` arrows chalta aur ghumata hai; rebuild idea in me se har order ke liye `5 · 10^4` coaches copy karta hai. Chaalis orders wale test par, jahan har order poora rake ulta karta hai, har order me `r = 5 · 10^4` hai, to poora run `2 · 10^6` steps hai, theek budget; jodi-jodi wala idea in me se har order ke liye lagbhag `10^9` steps chalta hai. Wahi inputs, wahi jawab, aur kaam me lagbhag hazaar guna ka fark. Yahi fark, koi constant factor nahi, TLE ko pass se alag karta hai.

> **Note:** Jab `l = 1`, head badalta hai, aur jab `l > 1` nahi badalta. Tumhe kabhi jaanchna nahi padta ki tum kis case me ho: dono me `nxt[dummy]` sahi hai. Har baar ise lautao aur har baar assign karo.

Poora program sahi kyun hai? Har order ke baad ye vaakya sach hai: **`head` engine ke paas wala coach hai, aur `head` se `nxt` follow karne par rake theek waisa milta hai jaisa ab tak ke orders use chhodte.** Pehle order se pehle ye sach hai (ye input hai). Agar ye kisi order se pehle sach hai, to call theek usi rake ki positions `l` se `r` ulti karti hai (ye march-past ka saboot hai) aur uska naya head lautati hai, jise `main` store karta hai. To order ke baad bhi ye sach hai. Aakhri order ke baad `head` se print karna jawab print karta hai.

Ab kuch galat mod jo dekhne layak hain.

**Galat mod 1: har order par sab kuch dobara banana.** Ye Idea 1 hai. Ye sahi hai, aur samples par turant chalta hai, to laga ki kaam ho gaya. `5 · 10^4` coaches aur `3 · 10^4` chhote orders wale hamare test par ye `1.5 · 10^9` steps karta hai aur **TLE** paata hai. **Seekh: loop likhne se pehle guna karo: ek step ki keemat × steps ki ginti. Agar jawab lagbhag `10^8` se upar hai, to barbaadi dhoondho. Yahan wo un coaches ko copy karna hai jinhe order chhoota hi nahi.**

**Galat mod 2: list ko array ki tarah index karna.** Ye Idea 2 hai. Head se chalne wala function `coachAt(p)` maasoom lagta hai, par hisse par loop ke andar bulane par ye `O(r)` ko `O(r^2)` bana deta hai. Chaalis orders wale hamare test par, jahan har order poora rake ulta karta hai, ye **TLE** paata hai. **Seekh: linked list par loop ke andar walk ek chhupa hua nested loop hai. Ek baar chalo, phir apni jagah yaad rakho.**

**Galat mod 3: naya head phenk dena.** Ek learner `head =` ke bina `flipStretch(nxt, n, head, l, r);` likhta hai. Function khud sahi hai, aur pehla order bhi. Par `l = 1` wale order ke baad purana head rake ke beech me kahin hai. Agla order galat coach se positions ginta hai, aur aakhri print beech se shuru hota hai. Sample 1 par ye `3 1 5 4` print karta hai. **Seekh: jab function naya head lautaye, to use assign karo. Badla hua head wahi ek value hai jo caller khud nahi dekh sakta.**

**Galat mod 4: ek round kam.** Loop `r − l` baar chalta hai. Position `r` wala coach kabhi nahi ghumta, `prev` ek coach pehle ruk jaata hai, aur stitches rake ko kaat dete hain. Sample 1 par ye `6 3 1 2 5 4` print karta hai. **Seekh: position `l` se position `r` tak nodes ki ginti `r − l + 1` hai. Ise `l = r` par jaancho: ek node, ek round.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har call walk se pehle `nxt[dummy] = head` set karti hai? Haan.
- Kya walk `l − 1` steps leti hai, aur loop `r − l + 1` rounds? Haan.
- Kya doosre stitch ke liye `first` loop se pehle save hai? Haan.
- Kya har call `nxt[dummy]` lautati hai? Haan.
- Kya `main` har baar lautaya hua head assign karta hai? Haan.
- Kya array `n + 2` lamba hai, taaki dummy fit ho? Haan.
- Kya hum ek baar, aakhir me, `head` se print karte hain? Haan.
- Kya input tez padha jaata hai? Ek ya kai lines me `9 · 10^4` tak numbers hain, to Java me fast reader aur Python me `sys.stdin.buffer` use karo.

[[code-tabs]]

Function wahi hai jo march-past samasya me tha. Naya hissa `main` me ek line hai, aur keemat ke baare me sochna.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain. Har frame ek ghumaya hua arrow hai; stitch frames dikhate hain ki har order apna hissa kahan wapas baandhta hai, aur doosre order ka stitch head ko hilata hai.

[[visual:shunting-dry-run]]

### Time complexity kya hai?

Ek order `l − 1` walk steps, `r − l + 1` rounds, aur do stitches leta hai: `O(r)`. Saare orders milkar `O(sum of r)` lete hain, zyada se zyada `2 · 10^6`. Rake padhna aur print karna `O(n)` lete hain. To Time complexity `O(n + sum of r)` hai, lagbhag `2 · 10^6` saral steps. Do dheeme ideas `O(n · q)` (lagbhag `1.5 · 10^9`) aur `O(sum of (r − l) · r)` (hamare tests par `4 · 10^10` tak) the.

### Space complexity kya hai?

`nxt` array input hai. Uske upar hum kuch naam aur ek khaali slot rakhte hain: `O(1)` extra space. Rebuild idea aur checker dono ko `n` coaches ki extra list chahiye thi.

### Dilchasp observations

- Wahi order do baar khud ko undo karta hai. Hamare edge tests ise use karte hain: jawab shuru wala rake hona chahiye.
- `l = r` wala order `l` steps chalta hai aur kuch nahi badalta. Chain par ye muft nahi.
- Keemat is par nirbhar hai ki hissa kahan hai, sirf is par nahi ki wo kitna lamba hai. Door wale sire par chhota hissa lagbhag utna hi leta hai jitna poora rake ulta karna, kyunki walk haavi hai.
- Array copy position `l` tak `O(1)` me pahunchti hai par use `r − l + 1` items hilane padte hain; chain ko `l − 1` steps chalna padta hai par phir wo sirf arrows ghumati hai. Yahan dono `r` se bandhe hain, to barabar hain. Doosre kaamon me, jaise ek hissa kaat kar kahin aur le jaana, chain saaf jeetti hai: teen stitches, koi copy nahi.
- Agar pata hota ki saare orders position 1 se shuru hote hain, to bilkul walk nahi hoti, aur keemat lambaiyon ka jod hoti. Ye pichle chapter ka "pehle `k` ulte karo" kaam hai, dohraaya hua. Walk tabhi aati hai jab hisse rake me gehre se shuru hon.
- Output kabhi is par nirbhar nahi ki coaches kaise numbered the, sirf chain par. Hamare tests shuffled rakes use karte hain taaki jo program chupke se `1, 2, …, n` maan leta hai wo fail ho.
- Dummy slot har order ke liye dobara use hota hai. Har call ki shuruaat me `nxt[dummy] = head` set karna hi ise surakshit banata hai.

### Aam galtiyan

- `main` me lautaya hua head assign na karna.
- Order loop ke andar poora rake dobara banana ya print karna.
- "Position `p` wala coach" helper likhna aur use reversal ke andar bulana.
- Reversal `r − l` baar chalana.
- Doosra stitch bhoolna, jo position `r` ke baad sab kho deta hai.
- Orders ko abhi ke rake ki jagah asli rake par karna.
- Input dheere padhna; hazaaron lines ke saath Java me `Scanner` ya Python me `input()` dheema hissa ban sakte hain.

### Brute force ke saath testing

Array-copy checker stress test ka swabhavik saathi hai: wahi orders, wahi jawab, koi saajha code nahi. Chhote rakes use karo, shuffled, har tarah ke kai orders ke saath: aage, peeche, ek coach, poora rake, overlapping. Speed ke liye anti tests use karo: engine ke paas `3 · 10^4` chhote orders ke saath sabse lamba rake (ye rebuild idea todta hai), aur chaalis orders jo har ek poora rake ulta karte hain (ye jodi-jodi wala idea todta hai). Sahi hal dono ko Python me bhi kuch sau milliseconds me khatam karta hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek coach, ek aur do baar ulte do coaches, ek order me poora rake, sirf ek-coach orders, aise orders jo sab ek sire ko chhoote hain, paanch orders jo sab position 1 se shuru hote hain, khud ko undo karne ke liye dohraaya order, aise orders jo sab `n` par khatam hote hain, overlapping aur nested hisse, beech me ek hissa, `3 · 10^4` mixed orders ke saath sabse bada rake, engine ke paas `3 · 10^4` chhote orders, chaalis poori lambai wale orders, `3 · 10^4` orders jo sab position 1 se shuru hote hain, aur `5 · 10^4` coaches ke seedhe rake ka ek poora ghumaav.

### Interview follow-ups

- "Agar `r` ka jod bandha na ho to?" Tab saadi chain bahut dheemi hai, kyunki `l` tak walk har baar lambi ho sakti hai. Maanak jawab position se keyed ek balanced tree hai jisme lazy "reversed" flag ho (implicit treap ya splay tree), jo har order `O(log n)` me karta hai. Ye is chapter se bahut aage hai, par batao ki tum jaante ho ki walk hi rukawat hai.
- "Agar orders positions ki jagah coaches ke naam dein to?" Tab shuruaat dhoondhne ke liye chalna nahi padta, par phir bhi jaanna padta hai ki do naamit coaches me kaun pehle aata hai, aur reversal khud wahi hai.
- "Har order ke baad rake print karo." Tab sirf output hi `O(n · q)` hai, aur koi trick nahi bachati. Poochho ki kya har baar poora rake sach me chahiye.

**Reflection: ek chain par kai reversals bas ek reversal dohraaya hua hai, to ek ko sahi karo, jo head wo lautaye use rakho, aur keemat imaandaari se gino: chain par position `l` tak pahunchna `l` steps leta hai, aur constraint usi ka bhugtaan kar raha hai.**
