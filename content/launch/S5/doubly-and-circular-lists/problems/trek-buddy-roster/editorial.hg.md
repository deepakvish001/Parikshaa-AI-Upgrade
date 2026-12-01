## Samasya

**`n` cards ki ek chain card `h` se shuru hoti hai; har card ki ek value, ek `next` arrow aur ek `buddy` arrow hai. Cards `n + 1` se `2n` tak ek deep copy banao, list ke kram me numbered, jiska har arrow copy me hi point kare. Phir `q` operations chalao jo dono rosters ke cards padhte aur badalte hain, aur har jawab print karo.**

```text
Input          Output
4 3            8
12 7 30 18     12
4 0 1 2        5
2 3 0 1        8
8              99
bud 6          4
setval 1 99
val 6
setbud 2 4
bud 8
nxt 7
val 1
bud 2
```

Chain `3 → 1 → 4 → 2` hai, to copies isi kram me `5, 6, 7, 8` hain. Card 1 ka buddy card 2 hai, to copy 6 ka buddy copy 8 hai. Cards 1 aur 2 ke baad ke badlaav copies 6 aur 8 ko nahi chhoote.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal hai: "copy ke baad kya ek roster ka badlaav kabhi doosre me dikh sakta hai?" Jawab hai **kabhi nahi**, aur ye ek shabd poora design tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Original roster card `h` se ek **singly linked chain** hai, aur har card par ek doosra arrow, **buddy**, jo **kahin bhi** point kar sakta hai: aage, peeche, khud par, ya kahin nahi.
- Copy me **naye cards** hain, ids `n + 1` se `2n`, **chain me jagah** ke hisaab se numbered, purani ids se nahi.
- Copy ka har arrow, `next` aur `buddy`, **copy ke** ek card par point karna chahiye.
- Copy ke baad operations **akele cards** padhte aur badalte hain. Card `x` ka badlaav sirf card `x` badalta hai.
- Hum har `val`, `bud` aur `nxt` ki ek line print karte hain.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
void copyRoster(int n, int head, vector<int>& val, vector<int>& nxt, vector<int>& bud) {
    // fill cards n+1..2n: the k-th card of the chain becomes n + 1 + k
    // every arrow of a copy is translated into the copy
}
```

Is function ke baad operations saade array reads aur writes hain.

### Input ke baare me sawaal

- Kya har card chain me hai? **Haan.** `h` se chain saare `n` cards par ek baar jaati hai.
- Kya buddy `0` ho sakta hai? **Haan**: koi buddy nahi. Tab copy ka bhi koi buddy nahi.
- Kya card khud apna buddy ho sakta hai? **Haan.** Tab uski copy khud apni buddy hai.
- Kya buddy chain me peeche point kar sakta hai? **Haan**, kahin bhi.
- Kitna bada? **2.5 · 10^4 cards aur 2 · 10^4 operations tak.**

### Copy ke baare me sawaal

- Kaun sa purana card card `n + 1` banta hai? **Head `h`**, chain ka pehla card.
- Aakhri card ki copy ka `next` kya hai? **0**, original jaisa.
- Agar card `p` ka buddy card `b` hai, to copy ka buddy kya hai? **`b` ki copy**, kabhi khud `b` nahi.

### Operations ke baare me sawaal

- Kya operation original roster ko chhoo sakta hai? **Haan**: `x` `1` se `2n` tak hai.
- Kya `setbud` copy card ko original card se jod sakta hai? **Haan**: `y` `0` se `2n` tak koi bhi id hai. Ye copy ke baad ka edit hai, aur hum bas use store karte hain.
- Kya original par `setval` uski copy badalta hai? **Nahi.** Kabhi nahi.

### Output ke baare me sawaal

- Kitni lines? **Har `val`, `bud` ya `nxt` ki ek**, kram se; `setval` aur `setbud` kuch print nahi karte.
- "Koi buddy nahi" ya "koi next nahi" ke liye kya print karte hain? **0.**
- Jo ids print karte hain wo purani hain ya nayi? **Jo card abhi rakhta hai**: copy ka buddy copy id hai, jab tak `setbud` ne use na badla ho.

Ek rozmarra ki tasveer madad karti hai. Shallow copy **naamon** ki ek doosri list hai jo unhi students ki taraf point karti hai: agar koi student tent badalta hai, to dono lists dikhati hain. Deep copy **naye students** ki ek doosri class hai, har purane ke liye ek, jo ek doosre ko usi tarah jaante hain jaise purane jaante the: kaun kiske baad khada hai, kaun kiska buddy hai. Doosri class banne ke baad wo apni zindagi jeeti hai.

Chalo kaam ko ek baar apne shabdon me kehte hain: **"bilkul naye cards ka ek doosra roster banao jo pehle jaisa hi dikhe, phir saare `2n` cards ko alag-alag dibbe maano."**

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
chain: 1 -> 2 -> 3        buddy: 1->3, 2->1, 3->0
copies: 4 (of 1), 5 (of 2), 6 (of 3)
copy arrows: 4->5->6       buddy: 4->6, 5->4, 6->0
```

**Kyun ye example?** Ye sabse simple shakal hai: chain index ke kram me hai, to card `i` ki copy `n + i` hai. Har arrow bas "3 jodo" hai. Yahi wo case hai jahan galat idea sahi dikhta hai.

```text
chain: 3 -> 1 -> 2        buddy: 1->2, 2->3, 3->0
copies: 4 (of 3), 5 (of 1), 6 (of 2)
copy arrows: 4->5->6       buddy: 5->6, 6->4, 4->0
```

**Kyun ye example?** Ab chain index ke kram me **nahi** hai. Card 1 ki copy 5 hai, 4 nahi. "`n` jodo" galat hai; hume purane card se copy ka asli map chahiye.

```text
chain: 1 -> 2              buddy: 1->2, 2->1
after the copy:            setval 1 50; val 3 ?
deep copy:   val 3 is the old value of card 1
shallow:     val 3 is 50, because 3 and 1 are the same card
```

**Kyun ye example?** Ye dikhata hai ki "deep" ka matlab kya hai. Jo copy original ke saath cards share karti hai wo baad ka har badlaav dekhti hai. Copy ke baad ke operations theek isi ko pakadne ke liye hain.

Haath se chalane ke liye hum pehla sample lenge: iski chain index ke kram se bahar hai, isme bina buddy ka ek card hai, aur ye copy ke baad dono rosters badalta hai.

Kuch observations:

- Copy ke `next` arrows aasaan hain: list ke kram me copy `n + 1 + k` ke baad `n + 2 + k` aata hai, aakhri ke sivaay.
- Copy ke buddy arrows mushkil hissa hain. Card `p` ka buddy `b` chain me **kahin bhi** ho sakta hai, aur hume **`b` ki copy** chahiye.
- "`b` ki copy kahan hai?" **ek card ki chain me jagah** ka sawaal hai. Agar har card ki jagah pata ho, to har buddy O(1) hai.
- Copy ke baad rosters bas arrays me `2n` alag cards hain.

### Brute force

Sabse seedha idea: chain par chalo, aur buddy `b` wale har card `p` ke liye head se chal kar `b` ki jagah dhoondho jab tak `b` na mile:

```python
def place_of(target):
    p, k = head, 0
    while p != target:
        p = nxt[p]
        k += 1
    return k

bud[copy] = n + 1 + place_of(bud[p]) if bud[p] != 0 else 0
```

Ye sahi hai. Par har `place_of` call poori chain chal sakti hai. Door buddies wale `2.5 · 10^4` cards ke saath ye lagbhag `n² / 2 ≈ 3 · 10^8` steps hai, Python me bahut dheema aur har jagah dheema.

### Optimal

Extra arrow wali list copy karne ka lesson ka pehla tareeka **purane node se naye node ka map** hai, ek pass me bana aur doosre me use hua. Yahan map ek array `new_id` hai, kyunki purane cards `1..n` numbered hain:

- **Pass 1:** `h` se chain chalo. `k`-ve card `p` (`k = 0` se shuru) ko `new_id[p] = n + 1 + k` milta hai. `new_id[0] = 0` bhi rakho, taaki "koi nahi" "koi nahi" par map ho.
- **Pass 2:** chain phir chalo. Copy `c = new_id[p]` wale har card `p` ke liye:
  - `val[c] = val[p]`
  - `nxt[c] = new_id[nxt[p]]`
  - `bud[c] = new_id[bud[p]]`

Bas yahi poori copy hai. Translation `new_id[...]` sawaal "is card ki copy kahan hai?" ka O(1) jawab hai.

Do passes kyun? Pass 2 me card `p` ka buddy aisa card ho sakta hai jo chain me **baad me** aata hai. Agar hum sab ek pass me karne ki koshish karte, to uski copy ki abhi tak koi id nahi hoti. Pass 1 har card ko copy id de deta hai, pass 2 ko kisi ki bhi zaroorat padne se pehle.

> **Note:** `new_id[0] = 0` ek chhoti trick ka bada asar hai. Ye `nxt[c] = new_id[nxt[p]]` aur `bud[c] = new_id[bud[p]]` ko bina `if` ke "koi next nahi" aur "koi buddy nahi" sambhaalne deta hai. Asli nodes wale version me yahi trick `map[null] = null` hai.

Ye rahi Python me copy:

```python
p, k = head, 0
while p != 0:
    new_id[p] = n + 1 + k
    p = nxt[p]
    k += 1
p = head
while p != 0:
    c = new_id[p]
    val[c] = val[p]
    nxt[c] = new_id[nxt[p]]
    bud[c] = new_id[bud[p]]
    p = nxt[p]
```

Copy ke baad ke operations har ek ek array read ya write hain.

Chalo pehla sample haath se chalate hain. `n = 4`, `h = 3`, values `12, 7, 30, 18`, next `4, 0, 1, 2`, buddies `2, 3, 0, 1` (cards 1 se 4 ke liye).

Pass 1 `3 → 1 → 4 → 2` chalta hai:

```text
k   card p   new_id[p]
0   3        5
1   1        6
2   4        7
3   2        8
```

Pass 2 copies bharta hai:

```text
card p   copy c   val[c]   nxt[c] = new_id[nxt[p]]   bud[c] = new_id[bud[p]]
3        5        30       new_id[1] = 6             new_id[0] = 0
1        6        12       new_id[4] = 7             new_id[2] = 8
4        7        18       new_id[2] = 8             new_id[1] = 6
2        8        7        new_id[0] = 0             new_id[3] = 5
```

Ab operations:

```text
op            reads / writes               print
bud 6         bud[6] = 8                    8
setval 1 99   val[1] = 99
val 6         val[6] = 12 (not 99)          12
setbud 2 4    bud[2] = 4
bud 8         bud[8] = 5 (not 4)            5
nxt 7         nxt[7] = 8                    8
val 1         val[1] = 99                   99
bud 2         bud[2] = 4                    4
```

Output `8, 12, 5, 8, 99, 4` milta hai. `val 6` aur `bud 8` dekho: dono ek copy ko uske original ke badalne ke theek baad padhte hain, aur dono purana data dikhate hain. "Deep" yahi vaada karta hai.

Chalo doosra sample bhi chalate hain. `n = 2`, `h = 2`, chain `2 → 1`, to `new_id[2] = 3` aur `new_id[1] = 4`. Card 2 (value 9, buddy 1) copy 3 banta hai, buddy `new_id[1] = 4` aur next `new_id[1] = 4` ke saath. Card 1 (value 4, buddy 2) copy 4 banta hai, buddy `new_id[2] = 3` aur next 0 ke saath.

```text
op            reads / writes               print
bud 3         bud[3] = 4                    4
nxt 4         nxt[4] = 0                    0
setbud 3 0    bud[3] = 0
bud 3         bud[3] = 0                    0
bud 2         bud[2] = 1 (not 0)            1
setval 4 50   val[4] = 50
val 1         val[1] = 4 (not 50)           4
val 4         val[4] = 50                   50
```

Output `4, 0, 0, 1, 4, 50` milta hai. Is baar edits **copy** par hain, aur original unhe nahi dekhta.

### Ek pass ya do?

Kya hum ek hi walk me copy kar sakte hain? Hash map aur asli nodes ke saath, haan: jab aisa buddy mile jiski copy abhi nahi bani, to wahin uski copy banao aur map me rakho; jab walk baad me us card tak pahunchti hai, use apni copy pehle se bani milti hai. Ye ek jaana-maana one-pass variant hai.

Yahan ye utni aasaani se nahi chalta, kyunki copies ki **numbering** chain me jagah par nirbhar hai, aur chain me aage wale buddy ki jagah abhi pata nahi. Hume bina id ki copy banakar baad me id theek karni padti, jo doosre pass se zyada code hai. Do passes imaandaar choice hain: pehla shakal seekhta hai (har card ki jagah), doosra use use karta hai.

### Ek aur haath ka run

Chalo ek chhota roster lete hain jisme ek card khud apna buddy hai aur do cards ka buddy ek hi hai: `n = 3`, `h = 2`, chain `2 → 3 → 1`, buddies `1 → 1`, `2 → 2`, `3 → 2`.

```text
pass 1:  new_id[2] = 4, new_id[3] = 5, new_id[1] = 6
pass 2:  copy 4 (of 2): buddy new_id[2] = 4    (its own buddy)
         copy 5 (of 3): buddy new_id[2] = 4    (shares a buddy with copy 4)
         copy 6 (of 1): buddy new_id[1] = 6    (its own buddy)
```

To `bud 4`, `bud 5`, `bud 6` `4, 4, 6` print karte hain. Khud-buddy ya shared buddy ke liye koi special case nahi chahiye tha: map bas har purani id ko uski nayi id par bhejta hai.

### Doosra tareeka: weaving

Lesson ne extra arrow wali list ko map ke **bina** copy karne ka tareeka bhi dikhaya tha: har copy ko uske original ke theek baad bun do (`A → A' → B → B' → ...`), har copy ka extra arrow `A'.extra = A.extra.next` set karo, aur phir dono lists ko alag karo. Ye O(n) ki jagah O(1) extra space leta hai.

Is samasya me hamare paas arrays aur copies ki numbering ka niyam hai, to map simple choice hai: `new_id` `n` integers leta hai, aur hamare arrays pehle se `3n` lete hain. Asli nodes aur bina numbering niyam ke, jab interviewer O(1) extra space maange, to weaving classic jawab hai. Dono O(n) me chalte hain.

Ye raha pehle sample par weaving ka trace, card 3 ki copy ko `3'` likh kar, aur aise hi. Step 1 har copy ko uske original ke theek baad jodta hai:

```text
3 -> 3' -> 1 -> 1' -> 4 -> 4' -> 2 -> 2' -> 0
```

Step 2 bune hue chain se copies ke buddies set karta hai: `p` ke buddy ki copy "`p` ke buddy ke theek baad wala card" hai.

```text
3' : buddy of 3 is 0          -> 0
1' : buddy of 1 is 2, 2.next  -> 2'
4' : buddy of 4 is 1, 1.next  -> 1'
2' : buddy of 2 is 3, 3.next  -> 3'
```

Step 3 alag karta hai: har original ko uska purana `next` wapas milta hai (`3 → 1 → 4 → 2`), aur copies ko `3' → 1' → 4' → 2'`. Hamari numbering me `3', 1', 4', 2'` `5, 6, 7, 8` hain, aur buddies `0, 8, 6, 5` map wale tareeke ke pass 2 se bilkul milte hain. Trick isliye kaam karti hai ki jab tak lists buni hain, kisi bhi card ki copy hamesha **uske ek step baad** hai: buni hui chain khud map hai.

### Galat mod

Ek galat mod jo dekhna chahiye: "buddy arrow ko jaisa hai waisa copy karo".

```java
bud[copy] = bud[p];  // still an old id
```

Copy ki values aur `next` arrows sahi hain, par har buddy **original** roster me point karta hai. Pehle sample par `bud 6` 8 ki jagah 2 (ek original card) print karta hai. **Seekh: deep copy me har arrow translate hona chahiye, sirf wo nahi jo translate karne me aasaan hain.**

Doosra galat mod: "card `i` ki copy card `n + i` hai".

```cpp
nxt[n + i] = nxt[i] ? n + nxt[i] : 0;
bud[n + i] = bud[i] ? n + bud[i] : 0;
```

Ye asli deep copy hai: har arrow copy me point karta hai, aur copy kuch share nahi karti. Par statement copies ko **list ke kram me** number karta hai, aur yahan wo index ke kram me numbered hain. Jab bhi chain `1, 2, ..., n` nahi hai, ids galat hain. Pehle sample par `bud 6` card 2 ki copy padhta hai, jiska buddy `n + 3 = 7` hai, aur 8 ki jagah 7 print karta hai. **Seekh: padho ki output cheezon ko kaise naam deta hai; galat naamon ke neeche sahi structure bhi galat numbers print karta hai.**

Teesra galat mod shallow copy hai:

```python
alias[n + 1 + k] = p   # copy id n+1+k is just another name for card p
```

Ab `val 6` khud card 1 padhta hai, `bud 6` card 1 ka buddy lautata hai, ek **original** id, aur `setval 1 99` card 6 se dikhta hai. Pehle sample par sabse pehla jawab, `bud 6`, pehle se galat hai (8 ki jagah 2). **Seekh: jo copy nodes share karti hai wo copy nahi; ek taraf badal kar doosri taraf padh kar jaancho.**

Ye raha ki teen galat copies pehle sample par kya print karti hain, sahi jawabon ke bagal me:

```text
op        right   untranslated buddy   index order   shallow
bud 6     8       2                    7             2
val 6     12      12                   7             99
bud 8     5       3                    5             4
nxt 7     8       8                    5             2
val 1     99      99                   99            99
bud 2     4       4                    4             4
```

Har galat copy aakhri do lines sahi deti hai: wo sirf original padhti hain. Har ek us line par fail hoti hai jo **copy** padhti hai, aur har ek apne tareeke se. Sirf shallow copy `val 6` ke liye `99` dikhati hai: card 1 ka badlaav copy me risa.

Chautha dheema brute force hai: sahi, par buddies ke liye `O(n²)` walk.

### Shallow copy galti se likhna itna aasaan kyun hai

Zyaadatar languages me **nodes ke container** ko copy karna references copy karta hai, nodes nahi. Python me `copy = cards[:]` ya `list(cards)` ek nayi list deta hai jisme **wahi** card objects hain. Java me `Arrays.copyOf(cards, n)` aur `cards.clone()` objects ke array ke liye yahi karte hain. C++ me `vector<Node*>` copy karna pointers copy karta hai. Ye sab "copy" jaise dikhte hain, bina error chalte hain, aur pehle badlaav tak sahi values print karte hain. Isiliye ye samasya copy ke **baad** cards badalti hai: shallow copy original par `setval` ke baad copy par `val` jhel nahi sakti.

Is samasya ke array roop me yahi galti aise dikhti hai: "copy id `n + 1 + k` card `p` ka bas doosra naam hai". Arrays me copy ke liye kabhi nayi entries nahi banti, to alag rakhne ko kuch hai hi nahi.

### Copy ke baad jo niyam sach rehne chahiye

Do baatein sahi deep copy batati hain, aur dono chhote cases par jaanchna aasaan hai:

1. **Wahi shakal.** Copy `c` wale har original card `p` ke liye: `val[c] = val[p]`, `nxt[c] = new_id[nxt[p]]` aur `bud[c] = new_id[bud[p]]`. Copy me arrows follow karna original jaisa hi pattern deta hai, har id translate hokar.
2. **Kuch share nahi.** Copy card ka har arrow copy card ya 0 par point karta hai, aur copy cards arrays me nayi entries hain.

Baat 1 wahi hai jo pass 2 likhta hai. Baat 2 baat 1 se nikalti hai, kyunki `new_id` sirf copy ids (ya 0) lautata hai. Apne code ka ek jaldi test: copy ke baad `n + 1` se `next` se copy chalo aur jaancho ki tumhe `n + 1, n + 2, ..., 2n` dikhe, aur jo bhi buddy mile wo 0 ho ya `n + 1` aur `2n` ke beech.

### Map ka har lookup O(1) kyun hai

Kuch learners node se copy ka hash map (`unordered_map`, `HashMap`, `dict`) use karte hain. Ye textbook roop hai, aur chalta hai: har lookup average me O(1) hai. Yahan purane cards `1..n` numbered hain, to purani id se indexed saada array bina hashing ke wahi kaam karta hai. Jab bhi tumhare "nodes" chhote integers hon, array sabse tez map hai jo tumhare paas ho sakta hai.

### Tests har galti ko kaise pakadte hain

Har galat idea ke liye tests bane hain. Index ke kram wali lists "`i` ki copy `n + i` hai" idea ko sahi dikhati hain, isliye zyaadatar tests random kram use karte hain, jahan wo turant fail hota hai. Chain me door point karne wale buddies har buddy ke liye walk wale idea ko `2.5 · 10^4` cards par lagbhag `n² / 2` steps ka bana dete hain. Original badal kar copy padhne wale operations (aur ulta) shallow copies pakadte hain. Aur jin tests me har card ka buddy hai, khud card wale buddies samet, wo buddy ids ko bina translate chhodne wali copies pakadte hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya pass 1 copies ko **chain me jagah** se number karta hai, head ke liye `n + 1` se shuru? Haan.
- Kya `new_id[0] = 0` hai, taaki "koi nahi" "koi nahi" rahe? Haan.
- Kya pass 2 **dono** arrows, `next` aur `buddy`, translate karta hai? Haan.
- Kya arrays `2n + 1` cards ke liye kaafi bade hain? Haan.
- Copy ke baad kya har operation theek ek card chhoota hai? Haan.
- Kya hum sirf `val`, `bud` aur `nxt` ke liye print karte hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha. Do loops lagbhag ek jaise dikhte hain; fark bas itna hai ki pehla map likhta hai aur doosra use padhta hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: pass 1 list ke kram me copy ids baantta hai, aur pass 2 har copy bharta hai, uske arrows `new_id` se translate karke.

[[visual:buddy-dry-run]]

### Time complexity kya hai?

Pass 1 aur pass 2 har ek chain ko ek baar chalte hain: `O(n)`. Har operation ek array access hai: `O(1)`. Time complexity `O(n + q)` hai, lagbhag `7 · 10^4` steps, har buddy ke liye walk wale brute force ke `O(n² + q)` ke muqable, lagbhag `3 · 10^8` steps. Samay me ye kuch milliseconds banaam Python me ek minute se kaafi zyada hai.

Copy ke baad har operation array me ek read ya write hai, to `2 · 10^4` operations bhi copy ke saamne kuch nahi. Asli nodes wale version me operations ko card `x` ko uski id se dhoondhne ka tareeka chahiye, `2n + 1` node pointers ka array, jo phir se har lookup O(1) hai.

### Space complexity kya hai?

Copy ko khud `n` naye cards chahiye, aur map `new_id` ko `n + 1` integers: `O(n)` extra. Weaving map se bachata, par `n` naye cards se nahi, jo khud jawab hain.

### Dilchasp observations

- Copy ke `next` arrows bahut simple nikalte hain: `n + 1 → n + 2 → ... → 2n → 0`. Sirf buddies ko map chahiye. Jis samasya me copies index se numbered hon, wahan ulta hota.
- Jo card khud apna buddy hai (`bud[p] = p`) use koi special code nahi chahiye: `new_id[p]` uski apni copy hai.
- Ek hi buddy wale do cards copy me bhi ek hi buddy rakhte hain: map barabar inputs ko barabar outputs par bhejta hai.
- Original roster copy se kabhi nahi badalta. Dono passes sirf original cards padhte hain aur sirf copy cards likhte hain.
- `new_id` ki har entry ek baar likhi jaati hai, pass 1 me, aur card ki apni copy ke liye ek baar padhi jaati hai, aur us card ki taraf point karne wale har arrow ke liye ek baar aur.
- Copy ke baad `setbud` copy card ko original card se jod sakta hai. Ye allowed hai: ye **edit** hai, copy ka hissa nahi. Deep-copy ka niyam sirf copy karne ke pal par lagta hai.

### Aam galtiyan

- Buddy ids jaisi ki taisi copy karna, to copy ke buddies original me point karte hain.
- Copies ko chain me jagah ki jagah index se number karna.
- Original ke saath cards share karne wali shallow copy banana.
- Pehle pass me buddies set karne ki koshish, jab baad ke cards ki copy ids abhi nahi bani.
- Pass 2 ko chain ki jagah index se chalana (`for p in 1..n`): arrows ke liye ye bhi chalta hai, kyunki `new_id` poora hai, par phir copies ko bhi index se number kar dena aasaan ho jaata hai.
- `new_id[0] = 0` bhoolna, to "koi buddy nahi" ek random id, ya range ke bahar ka read, ban jaata hai.
- Arrays ko `2n + 1` ki jagah `n` cards ke liye banana.
- `setval` aur `setbud` ko kam numbers ke saath padhna: unme teen words hain, queries me do.
- Copy banakar operations sirf copy par, ya sirf original par lagana: `x` kisi bhi roster ka naam le sakta hai.

### Edge cases jo hamare tests jaanchte hain

Buddy ke saath aur bina ek card, ek card jo khud apna buddy hai, do cards jo ek doosre ke buddy hain, har buddy head hona, index ke kram me aur ulte index ke kram me chains, koi buddy nahi, har card khud apna buddy, copy ke baad saare originals badalna, copies badal kar originals padhna, aur chain me door buddies wale `2.5 · 10^4` cards.

### Interview follow-ups

- "Ise O(1) extra space me karo." Copies ko original chain me buno, buddies `buddy.next` se set karo, phir alag karo. Arrays ke saath original ka "next" kuch der ke liye uski copy ki taraf point karta hai.
- "List circular hai." Dono passes me "head par wapas aane tak" rukne ke niyam se chalo; copy bhi circular hai: aakhri copy ka `next` `n + 1` hai.
- "List doubly linked hai: `prev` bhi copy karo." Pass 2 me ek aur line: `prv[c] = new_id[prv[p]]`.
- "Roster ka sirf card `x` se aage ka hissa copy karo." Dono passes `h` ki jagah `x` se shuru karo; `x` se pehle point karne wale buddies ki koi copy nahi, to samasya ko batana hoga ki wo kya bante hain (aksar 0).
- "List nahi, poora graph copy karo." Wahi map, walk ki jagah BFS ya DFS se bhara: node se pehli baar milne par uski copy banao, aur har edge ko map se translate karo.
- "Deep copy ko kaise test karoge?" Copy banao, phir har original card badlo (values aur buddies) aur jaancho ki copy ab bhi badlaav se pehle liye snapshot se milti hai. Phir roles badal kar yahi karo. 0 aur khud wale buddies samet random buddies wale chhote random rosters kuch darjan koshishon me upar ka har bug dhoondh lete hain.

**Reflection: deep copy ek translation hai; pehle shabdkosh "purana node → naya node" banao, aur phir har arrow, chahe kitna bhi ajeeb ho, use dekh kar copy hota hai.**
