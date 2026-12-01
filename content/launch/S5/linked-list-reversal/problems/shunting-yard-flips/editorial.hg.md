## Samasya

**Coaches ka rake aage wale coach `h` se ek chain hai (`next[i]` = `i` ke peeche wala coach, `0` = koi nahi). Har move `l r p` jagah `l` se `r` tak ke coaches kaat-ta hai, us piece ko palat-ta hai, aur use bache rake ke `p`-ve coach ke baad jodta hai (`p = 0`: bilkul aage). Saare moves relink karke karo aur aakhri rake print karo.**

```text
Input                 Output
1                     5 4 3 2 6 1
6 2 4
6 5 0 1 3 2
2 4 3
1 2 0
```

Rake `4 1 6 2 5 3` hai. Move `2 4 3` `1 6 2` kaat-ta hai, `4 5 3` bachta hai; piece `2 6 1` ban kar wapas aata hai aur `4 5 3` ke teesre coach ke baad jaata hai: `4 5 3 2 6 1`. Move `1 2 0` `4 5` kaat-ta hai, `3 2 6 1` bachta hai; piece `5 4` ban kar wapas aata hai aur aage jaata hai: `5 4 3 2 6 1`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me aise move ke liye pehla sawaal hai: "`p` kis rake me gina jaata hai, kaat se pehle wale me ya baad wale me?" Dono matlab alag jawab dete hain, aur unme se ek me ek bura case hai jahan `p` piece ke andar gir jaata hai. Yahan statement ise tay kar deta hai: `p` kaat ke **baad** wale rake me gina jaata hai. Jaise hum dekhenge, ye chunaav code ko bhi saral bana deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Rake **links ki ek chain** hai: pehle `h`, phir `next` ke baad `next`.
- Ek move ke **teen steps** ek tay kram me hain: jagah `l..r` kaato, piece palto, use jagah `p` ke baad jodo.
- Jagah `l` aur `r` move se **pehle** wale rake me gini jaati hain.
- Jagah `p` kaat ke **baad bache** rake me gini jaati hai, jisme `n − (r − l + 1)` coaches hain. To `p` kabhi piece ke andar point nahi kar sakta.
- `p = 0` ka matlab "bilkul aage"; `p = n − (r − l + 1)` ka matlab "bilkul peeche".
- **Aage wala coach do tarah badal sakta hai**: jab `l = 1` (aage wala coach kat jaata hai) aur jab `p = 0` (piece aage aa jaata hai). Ye zaroori hai.
- Moves **ek ke baad ek** hote hain; har move wo rake dekhta hai jo pichhle move ne chhoda.
- Hume **relink** karna hai, array me copy nahi.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
void shunt(vector<int>& nxt, int l, int r, int p) {
    // nxt[0] is the front coach (slot 0 is a dummy in front of the rake)
    // 1. cut places l..r out and turn the piece around
    // 2. close the gap in the rake
    // 3. couple the piece after place p of the rake that is left
}
```

Function kuch nahi lautata. Slot `0` ka dummy hamesha abhi ke aage wale coach ki taraf point karta hai, to bulane wala rake `nxt[0]` se padhta hai, aage ke saath kuch bhi hua ho.

Ye ginna madad karta hai ki asli yard kya karega. Piece kaatne ka matlab use do jagah se alag karna: jagah `l` ke aage aur jagah `r` ke peeche. Use wapas jodne ka matlab do naye jod: piece ke naye pehle coach ke aage aur uske naye aakhri coach ke peeche. Aur khaali jagah band karna ek aur jod hai. List ki bhasha me ye "do links toote, teen links bane" hai, plus piece palatna, jo list me uske `len − 1` andar ke arrows ghumana hai (loop piece ka aakhri arrow bhi likhta hai, jise jodna overwrite kar deta hai). Ye tasveer dimaag me rakhne se pata rehta hai ki kitne writes ki ummeed karni hai.

### Input ke baare me sawaal

- Kya piece ek coach ka ho sakta hai (`l = r`)? **Haan.** Tab palatna kuch nahi badalta, aur move bas ek coach hilata hai.
- Kya piece poora rake ho sakta hai (`l = 1`, `r = n`)? **Haan.** Tab bacha rake khaali hai, `p` `0` hona chahiye, aur move poora rake palat-ta hai.
- Kya `p = l − 1` ho sakta hai? **Haan.** Tab piece wahin wapas jaata hai jahan se aaya, to move piece ko wahin palat-ta hai.
- Kya `p` `l − 1` se bada ho sakta hai? **Haan.** Tab piece peeche ki taraf jaata hai.
- Kya `p` piece ke andar point kar sakta hai? **Nahi.** `p` kaat ke baad bache rake ke coaches ginta hai, aur piece usme nahi.
- Kitna bada? **`n` aur `q` `2000` tak, aur saare rakes par unke jod har ek zyada se zyada `2000`.**

### Output ke baare me sawaal

- Kya print karna hai? **Saare `n` coach numbers** saare moves ke baad, aage se peeche.
- Kya koi coach kho ya dohra sakta hai? **Nahi.** Har move saare `n` coaches rakhta hai.
- Kya do jawab sahi ho sakte hain? **Nahi.** Har move poori tarah tay hai.

> **Note:** Chhoti limits ek ishaara hain. `n · q` zyada se zyada `4 · 10^6` hai, to ek move `O(n)` le sakta hai: rake par kuch walks. Jo use nahi lena chahiye wo `O(n^2)` hai, jo tab milta hai jab tum list ko array ki tarah lete ho aur "jagah `i` wala coach" baar baar laate ho.

### Kya store karein

Input ek **array pool** hai: coach `i` node `i` hai, `nxt[i]` uska arrow hai, aur `0` `null` hai. Asli nodes ke saath har coach ek `Node` hai jiska ek `next` pointer hai, aur steps wahi hain.

Slot `0` kabhi coach nahi hota, to wo rake ke aage juda ek **dummy** coach ban jaata hai: `nxt[0] = h`. Hum ise pehle move se pehle ek baar set karte hain, aur har move ise sahi rakhta hai. Dummy ke saath "jagah 1 se pehle wala coach" hota hai (wo dummy hai), aur "jagah 0 ke baad" ka matlab bhi "dummy ke baad" hai. Aage ke dono case aam case ban jaate hain.

Ek move ke andar hume ye naam chahiye:

- `a`: piece se theek **pehle** wala coach (`l = 1` ho to dummy);
- `first`: palatne se pehle piece ka pehla coach; palatne ke baad wo piece ka **aakhri** coach hai;
- `prev`, `cur`, `after`: piece palatne wale teen pointers;
- `b`: bache rake ka wo coach **jiske baad** piece juda jaata hai (`p = 0` ho to dummy).

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
rake 1 2 3 4 5, move 2 4 1      ->  1 4 3 2 5
```

**Kyun ye example?** Yahan `p = l − 1`: bacha rake `1 5` hai, aur uske pehle coach ke baad jodna piece ko wahin wapas rakhta hai jahan wo tha. Move classic "jagah `l` se jagah `r` tak ke coaches ulte karo" hai.

```text
rake 1 2 3 4 5 6, move 1 3 2    ->  4 5 3 2 1 6
```

**Kyun ye example?** Aage wala coach `1` kat jaata hai (`l = 1`), aur piece aur peeche juda jaata hai (`p = 2`). Naya aage wala coach `4` hai, jo na piece me tha aur na pehle aage tha. Jo solution aage wale coach ko sirf `p = 0` par badalta hai wo ise galat karta hai.

```text
rake 4 1 6 2 5 3, move 2 4 3    ->  4 5 3 2 6 1
```

**Kyun ye example?** Ye sample 1 ka pehla move hai. Piece peeche ki taraf jaata hai. Purane rake me jagah `3` coach `6` hai, jo piece ke **andar** hai; bache rake me jagah `3` coach `3` hai. `p` ko galat rake me ginna piece ko khud ke andar daal deta hai. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Har move un steps se bana hai jo hum pehle se jaante hain: kisi jagah tak chalna, chain ka ek hissa ulta karna, ek hissa unlink karna, ek chain ko kisi node ke baad daalna.
- Kaat ke baad bacha rake dummy se ek **aam chain** hai. Usme jagah `p` bas dummy se `p` steps door hai. `l`, `r` ya piece ki lambai ke saath koi hisaab nahi chahiye.
- Palatne ke baad piece bhi ek **aam chain** hai: uske naye pehle coach `prev` se uske naye aakhri coach `first` tak, jo `0` ki taraf point karta hai. Use kahin bhi jodne ke liye hume uske do sire chahiye, aur dono hamare paas hain.
- To move do alag hisson me bant jaata hai: **kaato aur palto**, phir **jodo**. Poora idea yahi bantwara hai.

### Brute force

Pehla idea, agar tum rake ko array maano, ye hai ki **jagahon ka naya kram** nikaalo aur phir har coach lao. Bacha rake purani jagahein `1 … l−1` aur `r+1 … n` hai, kram me; uska `j`-va coach purani jagah `j` hai agar `j < l` aur warna purani jagah `j + len`, jahan `len = r − l + 1`. Naya rake hai: bache rake ke pehle `p` coaches, phir purani jagahein `r, r−1, …, l`, phir bache rake ka baaki.

```cpp
int coachAt(const vector<int>& nxt, int place) {
    int cur = nxt[0];
    for (int i = 1; i < place; i++) cur = nxt[cur];
    return cur;
}
```

`coachAt` ke saath move `n` coaches ki list naye kram me banata hai aur unhe ek ke baad ek relink karta hai. Ye sahi hai, aur kai log aise moves ke baare me pehle aise hi sochte hain. Par `coachAt` har baar aage se chalta hai. `n` coaches ke liye ye `1 + 2 + … + n` hai, har move par lagbhag `n^2 / 2` steps: `2000` coaches ke liye `2 · 10^6`, aur `2000` moves ke liye `4 · 10^9`. Bahut dheema.

Hamara **checker** rake ko Python list ki tarah rakhta hai aur slices use karta hai: `piece = order[l-1:r][::-1]`, `rest = order[:l-1] + order[r:]`, `order = rest[:p] + piece + rest[p:]`. Ye har move par `O(n)` hai, kaafi tez, par ye array hai, linked list nahi, aur koi link nahi badalta.

Ye raha complexity check. Kya isse behtar ho sakta hai?

- Ek move seemaon par sirf kuch links badalta hai, plus piece ke andar ke `len` links. Par singly linked list me jagah `l` aur `p` **dhoondhne** ke liye untak chalna padta hai: worst case me `O(n)`. To har move par `O(n)` natural lakshya hai, aur kul `O(n · q) ≤ 4 · 10^6` bahut chhota hai.
- Brute force isliye dheema hai kyunki wo har jagah tak alag se chalta hai. Agar hum jagah `l − 1` tak ek baar chalein, piece ek pass me palatein, aur jagah `p` tak ek baar chalein, to move `O(n)` leta hai.

### Optimal

Hum move do hisson me karte hain. Har hissa lists ko ek saaf haalat me chhodta hai jis par agla hissa bharosa kar sake.

**Hissa 1: kaato aur palto.**

Dummy se `l − 1` steps chal kar `a` par pahuncho, jo piece se theek pehle wala coach hai. `first = nxt[a]` lo. Ab `first` se shuru karke `len = r − l + 1` arrows ghumao, `prev = 0` ke saath:

```python
a = walk(nxt, 0, l - 1)
first = nxt[a]
prev = 0
cur = first
for _ in range(r - l + 1):
    after = nxt[cur]
    nxt[cur] = prev
    prev = cur
    cur = after
nxt[a] = cur
```

Jab loop khatam hota hai:

- `prev` purani jagah-`r` wala coach hai, ab piece ka **aage**;
- `first` purani jagah-`l` wala coach hai, ab piece ka **peeche**, aur `nxt[first] = 0` (use pehle round me `prev = 0` mila);
- `cur` wo coach hai jo piece ke theek **baad** khada tha (purani jagah `r + 1`), ya `0` agar `r = n`.

Phir `nxt[a] = cur` khaali jagah band karta hai: piece se pehle wala coach seedha uske baad wale se juda jaata hai. Ye raha sample 1 ka pehla move bana hua:

```text
before:   [0] -> 4 -> 1 -> 6 -> 2 -> 5 -> 3 -> 0
                a   first        cur
turned:   piece: 2 -> 6 -> 1 -> 0          (prev = 2, first = 1)
gap shut: [0] -> 4 -> 5 -> 3 -> 0          (nxt[4] = 5)
```

**Hissa 2: jodo.**

Bacha rake dummy se ek aam chain hai, `n − len` coaches ki. Dummy se `p` steps chal kar `b` par pahuncho. Phir piece ko `b` aur uske baad wale coach ke beech do writes se jodo, is kram me:

```python
b = walk(nxt, 0, p)
nxt[first] = nxt[b]
nxt[b] = prev
```

Pehla write piece ke peeche wale coach ko us taraf point karata hai jo `b` ke baad tha (shayad `0`). Doosra `b` ko piece ke aage wale coach ki taraf point karata hai. Kram maayne rakhta hai: pehla write `nxt[b]` **padhta** hai, aur doosra write use **overwrite** karta hai. Unhe badlo to `nxt[first]` nayi value padhta hai, `prev`, piece ka khud ka aage: piece ek loop ban jaata hai, aur `b` ke baad ka sab kho jaata hai.

```text
rake left: [0] -> 4 -> 5 -> 3 -> 0      p = 3, so b = 3
paste:     [0] -> 4 -> 5 -> 3 -> 2 -> 6 -> 1 -> 0
                            b    prev      first (nxt[first] = old nxt[3] = 0)
```

Ye raha poora move:

```python
def shunt(nxt, l, r, p):
    a = walk(nxt, 0, l - 1)
    first = nxt[a]
    prev = 0
    cur = first
    for _ in range(r - l + 1):
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    nxt[a] = cur
    b = walk(nxt, 0, p)
    nxt[first] = nxt[b]
    nxt[b] = prev
```

`walk(nxt, start, steps)` bas `start` se `steps` links follow karta hai.

### Har case sahi kyun hai

Code me koi `if` nahi. Ye kismat nahi; do hisson ka yahi maksad hai. Chalo saabit karte hain ki dono hisse **har** case me sahi hain, aur phir dekhte hain ki move purane rake ke hisaab se kya karta hai.

**Daava 1: hissa 1 ke baad dummy purane rake tak le jaata hai bina piece ke, kram me, `0` par khatam; aur piece `prev` se `first` tak ek alag chain hai, ulte kram me, `0` par khatam.**

Move se pehle dummy se rake `[0], c1, c2, …, cn, 0` hai, jahan `ci` jagah `i` par khada coach hai.

- Dummy se `l − 1` steps ki walk `a = c(l−1)` par rukti hai, ya `l = 1` hone par khud dummy par. Dono me `nxt[a] = cl`, to `first = cl`. Walk kabhi `c(l−1)` se aage nahi jaati, kyunki `l − 1 ≤ n − 1`.
- Palatne wala loop teen-pointer reversal hai jo theek `len` rounds chalta hai. Round `i` (1 se ginte hue) se pehle coaches `cl … c(l+i−2)` `prev` se wapas `cl` tak ek chain banate hain, jo `0` ki taraf point karta hai, aur `cur = c(l+i−1)`. `len` rounds ke baad `prev = cr`, chain `cr → c(r−1) → … → cl → 0` palta piece hai, aur `cur = c(r+1)`, ya `r = n` par `0`. Kyunki loop theek `len` baar chalta hai, wo kabhi `cr` se aage nahi padhta, to piece ke bahar ke coaches ko kabhi nahi chhoota.
- Write `nxt[a] = cur` ek link badalta hai. Coaches `c1 … c(l−1)` pehle ki tarah ek doosre se jude hain, `a` ab `c(r+1)` se juda hai, aur `c(r+1) … cn` pehle ki tarah jude hain. To dummy `c1 … c(l−1), c(r+1) … cn, 0` tak le jaata hai.

Edge cases bina badlaav ke fit hote hain:

- `l = 1`: `a` dummy hai, aur `nxt[0] = cur` `c(r+1)` ko naya aage wala banata hai. Aage wala badal gaya, aur koi `if` nahi chahiye tha.
- `r = n`: `cur = 0`, to `nxt[a] = 0` rake ko `a` par khatam karta hai.
- `l = 1` aur `r = n`: bacha rake khaali hai, `nxt[0] = 0`.
- `l = r`: ek round, `nxt[cl] = 0`, `prev = first = cl`. Piece ek coach ka hai.

**Daava 2: `0` se `n − len` tak har `p` ke liye, hissa 2 poora piece bache rake ke `p`-ve coach ke theek baad rakhta hai, aur baaki sab rakhta hai.**

Bache rake ko `d1, d2, …, dm` kaho, jahan `m = n − len`.

- Dummy se `p` steps ki walk `b = dp` par rukti hai, ya `p = 0` hone par dummy par. Kyunki `p ≤ m`, walk kabhi `dm` se aage nahi jaati.
- Writes se pehle `nxt[b]` `d(p+1)` hai, ya `p = m` par `0`. Pehla write `nxt[first] = d(p+1)` set karta hai: piece ka peeche ab `d(p+1)` tak le jaata hai. Doosra write `nxt[b] = prev` set karta hai: `b` ab piece ke aage tak le jaata hai.
- Dummy se rake ab `d1 … dp, cr, c(r−1), …, cl, d(p+1) … dm, 0` hai. Theek yahi move hai.

Edge cases phir se bina badlaav ke fit hote hain: `p = 0` dummy ke baad jodta hai, to piece ka aage naya aage wala coach ban jaata hai; `p = m` aakhri coach ke baad jodta hai, aur `nxt[first]` `0` ban jaata hai; `m = 0` (poora rake hi piece tha) `p = 0` par majboor karta hai, aur piece dummy ke baad juda jaata hai, `0` par khatam.

**Move purane rake ke saath kya karta hai.** `p` ki teen kismon ko purani jagahon ke hisaab se dekhna madad karta hai, kyunki log yard ko aksar aise hi sochte hain:

```text
p < l - 1:  c1 .. cp | cr .. cl | c(p+1) .. c(l-1) | c(r+1) .. cn      piece moves forward
p = l - 1:  c1 .. c(l-1) | cr .. cl | c(r+1) .. cn                     piece turned in place
p >= l:     c1 .. c(l-1) | c(r+1) .. c(p+len) | cr .. cl | c(p+len+1) .. cn   piece moves back
```

Jab `p < l`, bache rake ka `p`-va coach purani jagah `p` hai, kyunki jagah `l` se pehle kuch nahi hila. Jab `p ≥ l`, wo purani jagah `p + len` hai, kyunki piece ke `len` coaches uske aage se nikaale gaye. Case `p = l − 1` seema hai: `b = a`, aur kyunki `nxt[a]` abhi `cur` set hua tha, jodna `nxt[first] = cur` aur `nxt[a] = prev` likhta hai. Ye theek jagah `l..r` ke classic in-place reversal ke do jod hain. To "sublist ulti karo" is move ka khaas case `p = l − 1` hai.

**"p piece ke andar" wala case kyun nahi.** Agar `p` purane rake me gina jaata, to `l ≤ p ≤ r − 1` wali value hume piece ko uske khud ke coach ke baad jodne ko kehti. Ye bematlab hai, aur jo code ye koshish karta hai wo loop banata hai. `p` ko bache rake me ginna is case ko samasya se hata deta hai, aur `b` dhoondhne se **pehle** kaatna ise code se hata deta hai: jab hum `b` tak chalte hain, piece us chain me hai hi nahi jis par hum chalte hain, to `b` uska coach nahi ho sakta. Jo code pehle jagah dhoondhta hai aur baad me kaat-ta hai use `p` ko purani jagah (`p` ya `p + len`) me badalna padta hai aur wo badlaav sahi karna padta hai; do-hisson wale kram ko koi badlaav nahi chahiye.

Ye rahi teeno kismein saath saath, hamare tests ke ek rake `7 3 1 5 2 6 4` par, har move asli rake par kiya hua:

```text
move    piece    turned   rake left       b (p-th of rake left)   result
5 6 1   2 6      6 2      7 3 1 5 4       7                       7 6 2 3 1 5 4
3 5 2   1 5 2    2 5 1    7 3 6 4         3                       7 3 2 5 1 6 4
2 3 4   3 1      1 3      7 5 2 6 4       6                       7 5 2 6 1 3 4
```

Pehle move me `p = 1 < l − 1 = 4`: piece aage jaata hai, aur `b = 7` purani jagah 1 hai. Doosre me `p = 2 = l − 1`: `b = 3` wo coach hai jo piece se theek pehle khada tha, to piece wahin palat-ta hai. Teesre me `p = 4 ≥ l = 2`: `b = 6`, jo purani jagah `p + len = 6` tha. Code ne teeno moves me wahi chaar kaam kiye; sirf do walks alag coaches par ruki.

Teesra move wahi jagah bhi hai jahan kaat-se-pehle-jagah wali galti dikhti hai. **Purane** rake me chaar steps ginna coach `5` tak pahunchta hai, purani jagah 4, aur uske baad jodna `7 5 1 3 2 6 4` deta hai: piece do jagah (`len` jagah) jaldi utarta hai. Agar `p` 2 ya 3 hota, to purani jagah khud piece ka ek coach hoti.

Chalo sample 1 haath se chalate hain. `next[1..6] = 6 5 0 1 3 2`, `head = 4`, to rake `4 1 6 2 5 3` hai, aur `nxt[0] = 4`.

Move 1: `l = 2`, `r = 4`, `p = 3`, `len = 3`.

```text
a = walk 1 step from 0 = 4          first = nxt[4] = 1
round  cur  after  turn          prev  cur
1      1    6      nxt[1] = 0    1     6
2      6    2      nxt[6] = 1    6     2
3      2    5      nxt[2] = 6    2     5
cut:   nxt[4] = 5                  rake left 4 5 3, piece 2 6 1
b = walk 3 steps from 0 = 3        nxt[1] = nxt[3] = 0, nxt[3] = 2
```

Rake `4 5 3 2 6 1` hai.

Move 2: `l = 1`, `r = 2`, `p = 0`, `len = 2`.

```text
a = walk 0 steps from 0 = 0        first = nxt[0] = 4
round  cur  after  turn          prev  cur
1      4    5      nxt[4] = 0    4     5
2      5    3      nxt[5] = 4    5     3
cut:   nxt[0] = 3                  rake left 3 2 6 1, piece 5 4
b = walk 0 steps from 0 = 0        nxt[4] = nxt[0] = 3, nxt[0] = 5
```

`nxt[0] = 5` se walk `5 → 4 → 3 → 2 → 6 → 1 → 0` hai. Hum `5 4 3 2 6 1` print karte hain. Match karta hai. Move 2 me aage ke dono case ek saath hue (`l = 1` aur `p = 0`), aur dummy ne dono sambhale.

Ab sample 2 ka pehla rake, `1 2 3 4 5`, teen moves ke saath:

- `2 4 1`: `a = 1`, piece `2 3 4` palat kar `4 3 2` banta hai, kaat `nxt[1] = 5` set karti hai, aur `b = 1 = a` (in-place case): `nxt[2] = 5`, `nxt[1] = 4`. Rake `1 4 3 2 5` hai.
- `5 5 0`: `a` chautha coach `2` hai; piece akela coach `5` hai; kaat `nxt[2] = 0` set karti hai; `b` dummy hai: `nxt[5] = nxt[0] = 1`, `nxt[0] = 5`. Rake `5 1 4 3 2` hai.
- `1 2 3`: `a` dummy hai; piece `5 1` palat kar `1 5` banta hai; kaat `nxt[0] = 4` set karti hai, `4 3 2` bachta hai; `b` `2` hai, teesra coach: `nxt[5] = nxt[2] = 0`, `nxt[2] = 1`. Rake `4 3 2 1 5` hai.

Hum `4 3 2 1 5` print karte hain. Doosre rake me ek coach hai, aur uska move `1 1 0` use kaat-ta hai, palat-ta hai, aur dummy ke baad wapas jodta hai: `1`. Teesra rake, `3 1 4 2`, move `1 4 0` paata hai: poora rake piece hai, bacha rake khaali hai, aur piece dummy ke baad juda jaata hai: `2 4 1 3`.

Dono walks dummy se kyun shuru hoti hain, aage wale coach se ya pichhle move ke ant se kyun nahi? Kyunki dummy wo ek coach hai jiski jagah kabhi nahi badalti: wo hamesha jagah 0 hai. Aage wala coach har move me badal sakta hai, aur "pichhla move kahan khatam hua" ka agle move ke liye koi matlab nahi, jiske `l` aur `p` aage se gine jaate hain. Dummy se shuru karne ka matlab ye bhi hai ki `0` steps ki walk ka matlab hai: wo dummy par rehti hai, jo theek "jagah 1 se pehle" hai. Aage wale coach se shuru hone wali walk ko `a` ke liye `l − 2` steps chahiye, aur `l = 1` ke liye special case, kyunki aage wale coach se pehle koi coach nahi. Ek tay shuruaat, ek formula, koi case nahi.

> **Note:** Har move me theek `len + 3` links likhe jaate hain: `len` piece ke andar, ek khaali jagah band karne ke liye, aur do jodne ke liye. Baaki sab padhna hai. Agar tumhara code isse zyada links likhta hai, to shayad koi write kisi doosre ko undo kar raha hai.

Ab kuch galat raaste jo dekhne layak hain.

**Galat raasta 1: kaat se pehle jagah dhoondhna.** Jagah `l` tak waise bhi chalte hue, jagah `p` tak pehle chalna kaam ka lagta hai. Par tab `p` purane rake me gina jaata hai. Sample 1 ke move 1 par, `4 1 6 2 5 3` me dummy se teen steps coach `6` tak pahunchte hain, jo piece ke **andar** hai. Kaat aur palat ke baad, "`6` ke baad jodo" `nxt[1] = nxt[6]` likhta hai, jo khud `1` hai, aur `nxt[6] = 2`: piece ek taraf ek chhota loop ban jaata hai, aur rake `4 5 3` padha jaata hai. `p < l` par purani aur nayi jagah ek hoti hain, to sirf chhote `p` wale tests pass hote hain. **Seekh: jab koi structure operation ke beech badalta hai, to tay karo ki har index kis version ki baat karta hai, aur wo badlaav pehle karo jo ek case hata de, phir gino.**

**Galat raasta 2: koi dummy nahi.** Dummy ke bina aage wala coach ek variable `head` me rehta hai, aur do `if` chahiye: ek `l = 1` ke liye (aage wala coach kat gaya, to `head` ko `cur` banna hai) aur ek `p = 0` ke liye (piece aage aaya, to `head` ko `prev` banna hai). Doosra likhna aur pehla bhoolna bahut aam hai. Tab `l = 1` aur `p > 0` wale move ke baad `head` abhi bhi purane aage wale coach ka naam hai, jo ab piece ka **peeche** hai aur `0` ki taraf point karta hai. Usse rake padhna piece ke peeche se shuru hota hai aur uske aage ke coaches chhoot jaate hain, aur baad ke moves galat chain par chalte hain. `1 2 3 4 5 6` par move `1 3 2` ka sahi jawab `4 5 3 2 1 6` hai. **Seekh: aage ka har special case bug ki jagah hai; dummy sab hata deta hai.**

**Galat raasta 3: `r − l + 1` ki jagah `r − l`.** Jagah `l` se `r` tak `r − l + 1` coaches hain. Jo loop `r − l` baar chalta hai wo coach `r` ko rake me peeche chhod deta hai. `l = r` par wo kuch bhi nahi kaat-ta: `prev` `0` rehta hai, aur jodna `nxt[b] = 0` likhta hai, rake ko chhota kaat deta hai. Sample 1 par output `4 2 5 6 1 3` hai. **Seekh: loop ki seema likhne se pehle do-coach example par range ke coaches gino.**

**Galat raasta 4: jodne ke writes galat kram me.** `nxt[b] = prev` pehle aur `nxt[first] = nxt[b]` baad me `nxt[first] = prev` banata hai: piece ka peeche piece ke aage ki taraf point karta hai, aur `b` ke baad wale coaches kho jaate hain. **Seekh: jab do writes ek cell baant-te hain, to purani value padhne wala pehle jaata hai.**

**Galat raasta 5: list ko array ki tarah lena.** `coachAt(i)` brute force sahi hai par har move par `O(n^2)`. `2000` coaches aur `2000` moves par ise arbon steps chahiye. **Seekh: linked list me kisi jagah tak ek baar chalo aur saara kaam wahin karo; jagahein ek ek karke kabhi mat lao.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `nxt[0]` pehle move se pehle ek baar `h` par set hota hai? Haan.
- Kya `a` tak ki walk dummy se `l − 1` steps leti hai? Haan.
- Kya palatne wala loop theek `r − l + 1` baar chalta hai, `prev` `0` se shuru? Haan.
- Kya khaali jagah `b` tak ki walk se **pehle** `nxt[a] = cur` se band hoti hai? Haan.
- Kya `b` tak ki walk dummy se bache rake me `p` steps leti hai? Haan.
- Kya jodna pehle `nxt[first] = nxt[b]` aur doosra `nxt[b] = prev` hai? Haan.
- Kya hum `nxt[0]` se print karte hain, purane `h` se nahi? Haan.

Walk ek chhota helper hai (`walk`, `walkFrom` ya `walk_from`) taaki dono walks ek jaisi padhein. C++ me iska naam `next` ya `advance` nahi, jo `std` pehle se use karta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: piece ke har ghumaye arrow ke liye ek frame, ek jab khaali jagah band hoti hai, aur ek jab piece juda jaata hai.

[[visual:yard-dry-run]]

### Time complexity kya hai?

Ek move `a` tak `l − 1` steps chalta hai, `r − l + 1` arrows ghumata hai, aur `b` tak `p` steps chalta hai. Kyunki `l − 1 + (r − l + 1) ≤ n` aur `p ≤ n`, ek move zyada se zyada lagbhag `2n` steps leta hai: `O(n)`. Saare moves milkar `O(n · q)` lete hain, zyada se zyada lagbhag `2 · 2000 · 2000 = 8 · 10^6` saral steps, plus padhne aur print karne ke liye `O(n)`. To Time complexity `O(n · q)` hai. Brute force `O(n^2 · q)` tha.

### Space complexity kya hai?

Har move me kuch coach numbers (`a`, `first`, `prev`, `cur`, `after`, `b`): `O(1)` extra space. Dummy slot `0` use karta hai, jo pehle se tha. Slicing checker har move par `n` coaches ki nayi lists banata hai.

### Dilchasp observations

- "Jagah `l..r` ulti karo" `p = l − 1` wala move hai. "Jagah `l..r` ko bina palte doosri jagah le jao" bina palatne wale loop ke wahi code hota, khaali jagah `nxt[a] = nxt[c_r]` se band karte hue; uske liye piece ka aakhri coach chahiye, jo yahan palatne wala loop muft me de deta hai.
- Kaat aur jod ek doosre se alag hain: jo bhi code ek chain kaat kar nikaalta hai (aur uske do sire deta hai) use kisi bhi chain daalne wale code ke saath joda ja sakta hai. Move ko "kaato, phir jodo" ki tarah dekhna hi har case ko apne aap hal kar gaya.
- Har move rake ko dummy se `n` coaches ki ek akeli chain rakhta hai. Debug ke liye ye accha **assertion** hai: har move ke baad `nxt[0]` se chalo aur gino; agar `0` se pehle `n` coaches nahi ginte, to pichhle move ne kuch toda.
- Dummy kabhi nahi hilta aur kabhi nahi kat-ta: `l ≥ 1` ka matlab hai ki `a` tak ki walk dummy se shuru hoti hai aur piece uske baad shuru hota hai.
- Bahut badi limits ke liye (maan lo `n, q` `2 · 10^5` tak), har move par `O(n)` bahut dheema hai, aur rake ko jagah se keyed ek balanced tree (implicit treap) me lazy "ulta" flag ke saath rakha jaata hai. Kaat, palat aur jod har ek `O(log n)` ban jaate hain. Do-hisson wala idea bilkul wahi rehta hai: piece ko alag karo, palto, bache hisse ki jagah `p` par wapas milao.
- Asli nodes ke saath move aise padhta hai: `a = walk(&dummy, l - 1); first = a->next;` reversal loop; `a->next = cur; b = walk(&dummy, p); first->next = b->next; b->next = prev;`.

Aakhir me ek baat ki ye chapter ke baaki hisse se kaise judta hai. Yahan ki har samasya naye kram me wahi kuch moves rahi hai: `prev`, `cur` aur `after` se arrows ghumao; jis hisse par kaam kar rahe ho usse **pehle** ek coach rakho, taaki use wapas jod sako; hisse ke do sire rakho, taaki use kahin bhi latka sako; aur aage ek dummy rakho, taaki aage wala khaas na ho. k-group samasyaon me hissa ek group tha, aur uski jagah tay thi. Reorder samasya me do hisse the, saath bune hue. Yahan hissa koi bhi range hai, aur wo safar karta hai. Agar tum ek move ki chaar seemayein (`a`, `cur`, `b` aur `b` ke baad wala coach) bana sako aur bata sako ki har ek pehle aur baad me kise point karta hai, to tum inme se koi bhi operation likh sakte ho.

### Aam galtiyan

- `p` ko kaat se pehle wale rake me ginna.
- Aage ko `if`s se sambhalna aur `l = 1` ke saath `p > 0` wala case bhoolna.
- `r − l + 1` ki jagah `r − l` coaches palatna.
- `nxt[first] = nxt[b]` se pehle `nxt[b] = prev` likhna.
- Khaali jagah band karna bhoolna (`nxt[a] = cur`), to `b` tak ki walk piece me chali jaati hai.
- `nxt[0]` ki jagah purane `h` se print karna.
- Har coach ko aage se walk karke lana.
- `a` tak `l − 1` ki jagah `l` steps chalna, jo piece se pehle wale coach ki jagah piece ke pehle coach par rukta hai.
- Sirf `p = l − 1` wale moves test karna, jo saada sublist reversal hai aur piece kahan jaata hai us baare me har bug chhupa deta hai.

### Brute force se milaan

Slicing checker stress test ka natural saathi hai: har move par teen slices, galat hona namumkin. 1 se 10 coaches ke rakes lo jinme har ek me 10 tak moves hon, aur pakka karo ki har kism ka move aksar aaye: `l = 1`, `r = n`, `l = r`, poora rake, `p = 0`, `p = n − len`, `p = l − 1`, `p < l − 1` aur `p ≥ l`. Upar ka har galat raasta inme se sirf kuch par dikhta hai: kaat-se-pehle-jagah wale bug ko `p ≥ l` chahiye, head wale bug ko `l = 1` ke saath `p > 0`, aur ek kam wala sabse saaf `l = r` par dikhta hai. Speed ke liye `2000` coaches aur `2000` lambe moves wala ek rake `O(n^2)` move ka time khatam kar deta hai.

Jab stress test fail ho, to dono programs se **har** move ke baad rake print karo aur pehla move dhoondho jahan wo alag hon. Phir us ek move ko uski chaar seemaon (`a`, `cur`, `b`, `nxt[b]`) ke saath kagaz par banao aur apna code drawing par chalao. Kyunki har move apne se pehle walon se alag hai (rake diya ho to), ek fail hota move hi kaafi hai.

### Hamare tests kaun se edge cases check karte hain

Ek coach; do coaches ek doosre ke peeche hilaaye gaye aur poore palte gaye; poora rake do baar palta; aage ka piece bilkul peeche joda gaya; peeche ka piece bilkul aage joda gaya; ek hi rake par piece aage jaata, wahin palat-ta, aur peeche jaata hua; akele coaches peeche, aage, aur apni hi jagah par; `p > 0` ke saath `l = 1`; beech se ek coach aage; har kism ke move ke saath teen chhote rakes; lambe aur chhote pieces wala nau-coach rake; `500` bahut chhote rakes; aur `2000` coaches ke rakes `2000` lambe, aage-bhaari, peeche-bhaari, ek-coach aur in-place moves ke saath.

### Interview follow-ups

- "Piece mat palto, bas hilao." Khaali jagah piece ke aakhri coach se band karo (use dhoondhne ke liye `first` se `len − 1` steps aur chalo), aur uska pehla coach `b` ke baad jodo.
- "Piece ko palat kar sirf tab jodo jab `p` odd ho." Kaat ke baad use sirf zaroorat par palto; kaat aur jod nahi badalte.
- "Moves ke beech `q` sawaal 'jagah `i` par kaun sa coach hai' ka jawab do." Har sawaal par ek walk `O(n)` hai; badi limits ke liye implicit treap ise `O(log n)` me jawab deta hai.
- "Move ko undo karne layak banao." `l`, `r`, `p` yaad rakho; ulta move ab jagah `p + 1 … p + len` par khade `len` coaches kaat-ta hai, unhe palat-ta hai, aur jagah `l − 1` ke baad jodta hai.

**Seekh: jo move kaat-ta, palat-ta aur jodta hai wo tab tak cases ka jaal lagta hai jab tak use sahi kram me na karo: pehle kaato aur palto, taaki bacha rake ek aam chain ho, phir us chain me jagah tak chalo aur piece ko do writes se jodo; aage ka dummy aakhri do cases ko aam bana deta hai.**
