## Samasya

**Sadak par stops `0` se `L` tak hain; stretch `s` stop `s` se stop `s + 1` tak hai. `n` groups me se har ek me `c` passengers hain jo stop `a` se stop `b` tak jaate hain, to wo stretches `a` se `b − 1` par hain; stop par log doosron ke chadhne se pehle utarte hain. Ek stretch par sabse bada load, us load wala pehla stretch, aur kitne stretches par wo hai, print karo. `4 · 10^4` tak groups, `10^5` stops, har group me `10^5` tak passengers.**

```text
Input        Output
4 10         7 5 1
3 0 4
2 2 6
4 4 9
1 5 10
```

Stretches 0 se 9 par load `3 3 5 5 6 7 5 5 5 1` hain. Stretch 4 par 3 ka group utar chuka hai (wo stop 4 par utra) aur 4 ka group chadh gaya, to load `2 + 4 = 6` hai. Stretch 5 par akela passenger chadhta hai: 7, sabse bada load. Ye sirf ek stretch par hota hai, stretch 5.

## Samasya samjho

Seedhe code par mat koodo. "Stop" aur "stretch" shabd aasaani se ulajh jaate hain, aur is samasya ka har off-by-one inhe ulajhaane se aata hai.

> **Note:** Interview me "route par load" wali kisi bhi samasya me pehle teen cheezen poochho: "stop par kya log doosron ke chadhne se pehle utarte hain?", "load stops par chahiye ya stops ke beech ki sadak par?" aur "load kitna bada ho sakta hai?". Yahan: haan, sadak par, aur `2^31` se aage.

Statement ko uske **key parts** me todte hain:

- Stops points `0, 1, ..., L` hain. **Stretches** unke beech ki sadak ke tukde hain, `0` se `L − 1`.
- Group `c a b` stretches **`a, a + 1, ..., b − 1`** par chalta hai. Ye half-open range `[a, b)` hai.
- **Utarna pehle aata hai**: jo group stop `x` par jaata hai wo stretch `x` par nahi hai, chahe koi doosra group `x` par chadhe.
- Stretch ka **load** us par saare groups ke `c` ka jod hai.
- Hum teen numbers print karte hain: **sabse bada load**, uske saath **pehla** stretch, aur uske saath stretches ki **ginti**.
- Load **`2^31` se bada** ho sakta hai.

Koi bhi logic likhne se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def peak_load(groups, L):
    # groups: list of (c, a, b): c passengers ride on stretches a .. b - 1
    # L: stops are 0 .. L, stretches are 0 .. L - 1
    # return: (best, first, times)
    #   best:  the largest load on one stretch
    #   first: the smallest stretch index with that load
    #   times: how many stretches have exactly that load
    ...
```

Andar kya hoga ye abhi nahi pata. Par input, output aur size pata hai.

### Input ke baare me sawaal

- Kitne groups? **1 se `4 · 10^4` tak.**
- Kitne stops? **`L + 1`, jahan `L` 1 se `10^5` tak.**
- Group kitna bada? **1 se `10^5` passengers.**
- Kya hamesha `a < b`? **Haan.** Har group kam se kam ek stretch chalta hai.
- Kya groups sorted hain? **Nahi.** Wo booking ke order me hain, jo yahan maayne nahi rakhta.

### Tareeke ke baare me sawaal

- Kya har group ko uske har stretch par jod sakte hain? **Sahi hai, par dheema.** Ek group saare `10^5` stretches chal sakta hai, to ye `4 · 10^4 · 10^5 = 4 · 10^9` tak jodna hai.
- Kya har stretch ka load saare groups scan karke nikaal sakte hain? **Wahi keemat**, `L · n`.
- Kya koi cheez ek stretch se agle tak **thoda hi** badalti hai? **Haan**: load. Stretch `s − 1` se stretch `s` par jaate hue sirf wo groups fark daalte hain jo stop `s` par chadhte ya utarte hain.

### Output ke baare me sawaal

- Load kitna bada ho sakta hai? `10^5` passengers ke `4 · 10^4` groups sab ek stretch par hon to `4 · 10^9`. Ye `2^31 − 1 = 2147483647` se aage hai, to ise **64 bits** chahiye.
- Kya sabse bada load kabhi 0 hota hai? **Nahi.** Kam se kam ek group hai, aur wo kam se kam ek stretch chalta hai.
- Kya `times` 1 se bada ho sakta hai? **Haan.** Wahi sabse bada load baad ke stretches par wapas aa sakta hai, aur wo sab gine jaate hain.

### Kaam ke order ke baare me sawaal

- Kya bookings ek doosre par tiki hain? **Nahi.** Har group chalta hai chahe doosre chalein ya nahi; load bas ek jod hai.
- To kya saare groups pehle likh kar load baad me padh sakte hain? **Haan.** Beech me koi sawaal nahi poochha jaata, jo theek wahi sthiti hai jiske liye difference array bana hai.
- Stretches kis order me padhte hain? **Baayen se daayen**, stretch 0 se stretch `L − 1` tak, kyunki har load pichhle se banta hai.

### Kahani ko numbers me badlo

Pehle sample ko ek table ki tarah likhte hain: har group ki ek row, har us stretch par nishaan jis par wo chalta hai.

```text
stretch      0  1  2  3  4  5  6  7  8  9
3 0 4        3  3  3  3
2 2 6              2  2  2  2
4 4 9                    4  4  4  4  4
1 5 10                      1  1  1  1  1
load         3  3  5  5  6  7  5  5  5  1
```

Har column ka jod us stretch ka load hai. Column 4 dekho: group `3 0 4` ka wahan nishaan nahi, kyunki wo stop 4 par utra, jo stretch 4 ki shuruaat hai. Group `4 4 9` wahan shuru hota hai. Load wali row ko baayen se daayen bhi dekho: wo sirf wahan badalti hai jahan koi row shuru ya khatam hoti hai. Tez tareeka isi baat par bana hai.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek kisi galat idea ko todne ke liye chuna gaya hai.

```text
L = 6, groups 5 0 3, 5 3 6, 2 1 5   ->  7 1 4
```

**Kyun ye example?** Ye doosra sample hai. Stop 3 par 5 ka ek group utarta hai aur 5 ka doosra chadhta hai. Kyunki utarna pehle aata hai, stretch 3 par load `5 + 2 = 7` hai, 12 nahi. Load `5 7 7 7 7 5` hain: sabse bada load 7 pehli baar stretch 1 par aata hai aur 4 baar aata hai. Jo solution purane group ko stretch 3 par rakhta hai wo `12 3 1` print karta hai.

```text
L = 1, groups 9 0 1                  ->  9 0 1
```

**Kyun ye example?** Sabse chhota route: ek stretch, ek group. Stretch 0 sabse bade load wala pehla bhi hai aur akela bhi. Difference array me 2 cells hain, stop 0 par `+9` aur stop 1 par `−9`, aur loop sirf pehla padhta hai.

```text
L = 5, groups 4 0 2, 4 3 5           ->  4 0 4
```

**Kyun ye example?** Load `4 4 0 4 4` hain. Sabse bada load ek gap ke baad wapas aata hai. Uske saath pehla stretch 0 hai, 3 nahi, aur wo 4 baar aata hai. Jo solution sabse bade load wala **aakhri** stretch yaad rakhta hai wo 3 print karta hai, aur jo load wapas aane par ginti reset karta hai wo 2 print karta hai.

```text
40000 groups of 100000, all riding stretch 50000   ->  load 4000000000
```

**Kyun ye example?** Load `2^31` se aage hai. 32-bit arithmetic me ye ghoom kar negative number ban jaata hai.

```text
L = 4, groups 2 0 4, 3 1 3           ->  5 1 2
```

**Kyun ye example?** Ek group poori sadak chalta hai, stop 0 se aakhri stop `L` tak. Uska minus cell `L` me jaata hai, aakhri stretch ke aage wala extra cell. Sirf `L` cells wale array ka solution uske bahar likhta hai.

Jo dikha, use likh lete hain:

- Stretch `s` ka load `a ≤ s < b` wale groups ke `c` ka jod hai.
- Stretch `s − 1` se stretch `s` tak, jo groups **stop `s` par chadhte** hain wo apna `c` jodte hain, aur jo **stop `s` par utarte** hain wo apna ghataate hain. Koi aur kuch nahi badalta.
- To agar har stop ke liye wahan ka kul badlaav likh lein, to stretch `s` ka load stops `0, 1, ..., s` ke badlaavon ka **running sum** hai.

Badlaavon ki is list ko **difference array** kehte hain:

```text
diff[x] = (total c of groups that get on at x) - (total c of groups that get off at x)
load[s] = diff[0] + diff[1] + ... + diff[s]
```

Group index `b` par kyun utarta hai, `b + 1` par kyun nahi? Kyunki `a ≤ s < b` wala group `s = a, ..., b − 1` ke liye gina jaana chahiye aur `s = b` ke liye nahi. `a` par `c` jodne se wo `a` se ginna shuru hota hai; `b` par `c` ghataane se wo `b` se ginna band hota hai. Yahi theek niyam hai "log doosron ke chadhne se pehle utarte hain": stop `b` par minus running sum me usi samay aata hai jab `b` par koi plus, aur stretch `b` dono dekhta hai.

Khud ko yakeen dilaate hain ki running sum sach me load hai, kadam-kadam. Stretch 0 se pehle jeep me koi nahi, aur `diff[0]` theek stop 0 par chadhne wale groups ka kul hai, to ek kadam ke baad running sum stretch 0 ka load hai. Ab maano kadam `s − 1` ke baad running sum stretch `s − 1` ka load hai. Stretch `s` ke groups stretch `s − 1` ke groups hain, minus jo stop `s` par utre, plus jo stop `s` par chadhe. Ye purana load plus `diff[s]` hai, jo running sum jodta hai. To isi kadam se baar-baar, har running sum sahi load hai. "Agar ek ke liye sach hai, to agle ke liye bhi" wale is tark ko **induction** kehte hain, aur ye us loop par bharosa karne ka standard tareeka hai jo har jawab pichhle se banata hai.

### Brute force

Pehla sahi idea kahani ko seedha maanta hai: har group ko uske har stretch par rakho.

```python
def peak_load(groups, L):
    load = [0] * L
    for c, a, b in groups:
        for s in range(a, b):          # every stretch this group rides
            load[s] += c
    best = max(load)
    return best, load.index(best), load.count(best)
```

Hamara `brute.py` yahi kaam doosri taraf se karta hai: har stretch ke liye `a ≤ s < b` wale har group ko jodta hai. Dono sahi hain. Dono `n · L` tak lete hain, jo `4 · 10^9` steps hai jab har group poori sadak chalta hai. Ye C++ aur Java me bhi kai seconds hai, limit se bahut zyada.

Kya barbaad ho raha hai? Ek group socho jo stop 10 se stop 90000 tak chalta hai. Brute force uska `c` 89990 cells me ek-ek karke likhta hai. Par stretch 10 aur stretch 89999 ke beech wo group kabhi kuch **badalta** nahi: load `c` se badhta hai jab wo chadhta hai, aur `c` se ghatta hai jab wo utarta hai. Beech me sab wahi `+c` dohraaya gaya hai. Hume sirf wo do jagah yaad rakhni hain jahan wo badalta hai.

Kya brute force ko groups chaalaaki se chhod kar bachaya ja sakta hai? Jaise, groups sort karke sirf un stretches par jaana jahan kuch hota hai? Ye sahi soch hai, aur ye seedhe neeche wale tareeke tak le jaati hai: load sirf un stretches par badal sakta hai jo kisi `a` ya kisi `b` par shuru hote hain. Do aise stops ke beech sab ka load pichhle stretch jaisa hai. Jaise hi ye likh lo, difference array tumhare paas hai.

### Optimal

Har group ke do badlaav difference array me likho, phir ek running sum lo:

```text
diff = [0] * (L + 1)                 # index L is needed: a group may get off at stop L
for each group (c, a, b):
    diff[a] += c
    diff[b] -= c
load = 0, best = -1, first = -1, times = 0
for s in 0 .. L - 1:
    load += diff[s]                  # the load of stretch s
    if load > best:  best = load, first = s, times = 1
    elif load == best: times += 1
```

Do baarikiyaan check karne laayak hain. Array me **`L + 1`** cells hain, kyunki `b` `L` ho sakta hai, aakhri stop. Par stretches ka loop **`L − 1`** par rukta hai: stretch `L` hai hi nahi, aur index `L` ka badlaav load ko bas wapas 0 par laata. Aur `best` `−1` se shuru hota hai, to pehla stretch hamesha pehla best banta hai, `times = 1` ke saath.

Ise pehle sample par haath se chalate hain, index 0 se. Pehle badlaav:

```text
group 3 0 4:   diff[0] += 3, diff[4] -= 3
group 2 2 6:   diff[2] += 2, diff[6] -= 2
group 4 4 9:   diff[4] += 4, diff[9] -= 4
group 1 5 10:  diff[5] += 1, diff[10] -= 1

stop      0   1   2   3   4   5   6   7   8   9   10
diff      +3  0   +2  0   +1  +1  -2  0   0   -4  -1
```

Stop 4 par do cheezen hoti hain: `−3` (ek group utarta hai) aur `+4` (ek group chadhta hai). Wo ek cell me `+1` ban jaati hain. Difference array ko dono ke order se fark nahi padta; sirf unka jod running total me jaata hai, aur stretch 4 dono dekhta hai.

```text
stretch s   diff[s]   load   best   first   times
0           +3        3      3      0       1
1           0         3      3      0       2
2           +2        5      5      2       1
3           0         5      5      2       2
4           +1        6      6      4       1
5           +1        7      7      5       1
6           -2        5      7      5       1
7           0         5      7      5       1
8           0         5      7      5       1
9           -4        1      7      5       1
```

Jawab `7 5 1` hai, jaisa umeed thi. Dekho kaise `times` 2 tak badhta hai jab load 3 par tika hai, aur phir har naye, bade load par 1 par reset hota hai. Sirf aakhri sabse bade load ki ginti bachti hai.

Ab doosra sample, `L = 6`:

```text
stop      0   1   2   3   4   5   6
diff      +5  +2  0   0   0   -2  -5

stretch s   load   best   first   times
0           5      5      0       1
1           7      7      1       1
2           7      7      1       2
3           7      7      1       3
4           7      7      1       4
5           5      7      1       4
```

Stop 3 par `−5` aur `+5` kat kar `0` ho jaate hain: jeep ek group khoti hai aur utne hi size ka doosra paati hai. Load 7 rehta hai. Jawab `7 1 4` hai.

Ek **galat mod** dekhne laayak hai: jo group ko "stop `a` se stop `b` tak, dono shaamil" sochta hai wo `diff[b + 1] -= c` likhta hai. Tab group stretch `b` par bhi gina jaata hai, utarne ke baad ke pehle stretch par, aur jis stop par ek group utarta hai aur doosra chadhta hai, wahan dono saath gine jaate hain. Doosre sample me isse stretch 3 par load 12 aata hai. Seekh: difference array likhne se pehle tay karo ki interval kaunse cells cover karta hai, aur minus **pehle us cell par** rakho jise wo cover nahi karta.

Ek **sort wala** tareeka bhi hai jise `L` size ka array nahi chahiye: har group ke liye event `(a, +c)` aur event `(b, −c)` banao, events ko stop se sort karo, aur unpar chalo, ek stop ke saare events saath lagakar hi us stop se shuru hone wale stretch ka load dekho. Ye `O(n log n)` leta hai aur tab bhi kaam karta hai jab stops `10^9` tak jaayein. Yahan `L ≤ 10^5`, to array aasaan hai aur utna hi tez. Agar sort use karo, to lesson ka tie niyam yaad rakho: ek hi stop par minus events load padhne se pehle lagne chahiye, warna laaparwaah "pehle plus, padho, phir minus" jaane wale aur aane wale group ko saath gin leta hai.

## Code likho

Agar examples aur pseudocode taiyaar hain, to code chhota hai. Likhne se pehle kuch sanity checks:

- Kya difference array ka size **`L + 1`** hai? Haan. `b = L` ke liye cell chahiye.
- Kya minus **`b`** par hai, `b + 1` par nahi? Haan. Group stretch `b` par nahi hai.
- Kya stretches ka loop **`L − 1`** par rukta hai? Haan. Stretch `L` hai hi nahi.
- Kya `diff`, `load` aur `best` **64-bit** hain? Haan: C++ aur C me `long long`, Java me `long`. Ek cell me bhi `4 · 10^9` aa sakta hai, jab har group ek hi stop par chadhe.
- Kya `first` sirf **strict `>`** par update hota hai, aur `times` `==` par? Haan. Strict pehla stretch rakhta hai; barabari dohraav ginti hai.

JavaScript me hum badlaavon ke liye `Float64Array` lete hain: har value `2^53` se chhota poora number hai, to double use bilkul sahi rakhta hai. C me difference array `10^5 + 5` cells ka static array hai, jo `peak_load` ki shuruaat me saaf hota hai taaki function dobara call karna surakshit rahe.

Java me groups teen parallel `int` arrays ki tarah aate hain, aur nateeja 3 lambai ke `long[]` me wapas jaata hai, kyunki Java me tuples nahi; C++ reference `tuple` lautata hai aur use `auto [best, first, times]` se kholta hai.

[[code-tabs]]

> **Note:** Difference array "poori range me `c` jodo" ko do single updates me badal deta hai, aur prefix sum updates ko wapas values me badalta hai. Ye sahi tool hai jab saare range updates pehle aayein aur saare sawaal baad me. Agar sawaal aur updates mile-jule hote, to Fenwick tree ya segment tree chahiye hota.

`main` hissa `n` aur `L`, phir `n` lines `c a b` padhta hai, function ek baar call karta hai aur teen numbers ek line me, spaces se alag, print karta hai.

## Jaancho aur seekho

Pehla sample dekhte hain: har stretch par running load.

[[visual:hill-jeep-dry-run]]

### Time complexity kya hai?

Difference array bharna `O(n)` leta hai: har group ke do updates. Running sum `O(L)` leta hai. Time complexity **`O(n + L)`** hai, sabse bade input ke liye lagbhag `1.4 · 10^5` steps.

```text
method                                n = 4 * 10^4, L = 10^5
add every group stretch by stretch    up to 4 * 10^9 additions
difference array + prefix sum         about 1.4 * 10^5 steps
```

### Space complexity kya hai?

Difference array ke liye `O(L)`. Hume kabhi saare stretches ke load ek saath nahi chahiye: running sum ek baar me ek load deta hai, aur sirf `best`, `first` aur `times` rakhe jaate hain.

### Jawab haath se kaise jaanchein

Jo stretch tumne `first` print kiya use lo aur `a ≤ first < b` wale groups ko haath se jodo. Jod `best` ke barabar hona chahiye. Phir usse ek pehle wala stretch check karo: uska load chhota hona chahiye, ya usse pehle koi stretch nahi. `times` ke liye upar wale table tareeke se wo stretches list karo jahan load `best` ke barabar hai; unki ginti milni chahiye. Ek jaldi wala sanity check jise table nahi chahiye: `best` sabse bade akele group se kabhi chhota nahi ho sakta, aur saare groups ke jod se kabhi bada nahi. Agar tumhara jawab koi bhi seema todta hai, to bug array me hai, comparison me nahi.

### Dilchasp baatein

- Difference array saare `L + 1` stops par jod kar 0 deta hai: jo bhi passenger chadhta hai wo utarta bhi hai. Agar tumhara array 0 nahi deta, to koi minus galat jagah gaya ya kho gaya.
- Aakhri stretch, `L − 1`, ka load un groups ka kul hai jo stop `L` tak jaate hain. Ye index `L` ke aakhri badlaav se pehle ka running sum hai.
- Ek hi `a` wale do groups ek cell share karte hain, aur `x` par utarne wala aur `x` par chadhne wala group bhi. Array totals rakhta hai, groups nahi, aur isiliye tareeke ko kabhi fark nahi padta ki stretch par kitne groups hain.
- Yahi idea ulta bhi chalta hai: load diye hon to badlaav `load[s] − load[s − 1]` hain. Prefix sum aur difference ek doosre ko ulat dete hain, jaise guna aur bhaag.
- Jawab bookings ke order par nahi tika. Updates ka koi bhi order wahi array deta hai, kyunki jodne ko order se fark nahi padta.
- `times` stretches ginta hai, alag runs nahi. Example `4 4 0 4 4` me sabse bada load 4 do alag runs me aata hai, aur `times` 4 hai.
- Sabse bade load wala pehla stretch hamesha wo stretch hai jahan koi group chadhta hai, stop `first` par. Load sirf plus wale stop par badh sakta hai, to naya record hamesha theek wahan banta hai jahan koi group chadhta hai. Ye jawab ka ek aur jaldi check deta hai: kisi group ka `a = first` hona chahiye.
- Tareeka kabhi akele passenger ko nahi dekhta, sirf groups ko. `10^5` logon ka group utna hi kharcha karta hai jitna 1 ka.

### Aam galtiyan

- `b` ki jagah `b + 1` par ghataana, jisse group utarne ke baad wale stretch par bhi jeep me rehta hai.
- Array ka size `L` rakhna, jisse aakhri stop tak jaane wale group par `diff[L]` range ke bahar hai.
- Loop ko `s = L` tak chalana aur us stretch ka load padhna jo hai hi nahi.
- Load ko 32-bit `int` me rakhna: wo `2147483647` ke paar ghoom jaata hai.
- `first` ko `>=` par update karna: tab wo pehle ki jagah sabse bade load wala aakhri stretch batata hai.
- Jab bhi load phir `best` ke barabar ho tab `times` ko 1 par reset karna, 1 jodne ki jagah. Tab ginti 1 kehti hai chahe peak kai stretches chale.
- Har group ko uske har stretch par jodna: sahi, par `O(n · L)`.

Kitna pakka ho sakte hain? Ek **stress test**: hazaaron random routes jinme `L` 12 tak aur 8 tak groups, jinme kai kuch hi stops par chadhte-utarte hain, group-dar-group jodne wale brute force se milaao. `b + 1` wala bug aur tie wala bug kuch darjan routes me fail hote hain.

### Hamare tests kaunse edge cases check karte hain

Ek stretch aur ek group; ek group jo wahan utarta hai jahan utne hi size ka doosra chadhta hai; gap ke baad wapas aane wala sabse bada load; sabse pehle aur sabse aakhri stretch par sabse bada load; groups jo sab poori sadak chalte hain; lagbhag `10^5` passengers ke `4 · 10^4` groups beech wale stretch par bheed me, jahan load `2^31` paar karta hai; groups jo ek hi stops par handover karte hain taaki sabse bada load kai stretches par aaye; `10^5` stops jinme har group lagbhag sab chalta hai, jahan stretch-dar-stretch jodna bahut dheema hai.

### Interview follow-ups

- "Jeep me `C` seats hain; kaunsi bookings mana karni hongi?" Ab bookings ka order maayne rakhta hai. Unhe booking order me lo, loads ko range add aur range max wale segment tree me rakho, aur booking mana karo agar use jodne se uske stretches par maximum `C` se upar chala jaaye.
- "Har stretch ka load print karo." Running sum pehle hi har ek nikaalta hai; sirf best rakhne ki jagah unhe print karo.
- "Kul kitne passengers `k` se zyada stretches safar karte hain?" Isme difference array chahiye hi nahi: groups par `b − a > k` ka seedha filter hai, `c` jodte hue. Tool kab nahi chahiye ye jaanna bhi tool jaanne ka hissa hai.
- "Stops `10^9` tak jaate hain." Array ki jagah event sort use karo, ya bookings me aane wale stops ko indices `0 .. 2n − 1` me compress karke un par array use karo.
- "Bookings tab aati hain jab jeep chal chuki hai." Tab jeep ke peeche ke load maayne nahi rakhte, aur har booking sirf aage ke stretches badalti hai. Difference array par Fenwick tree kitne bhi updates ke baad "stretch `s` par load" `O(log L)` me deta hai.
- "Stretches ki sabse lambi run dhoondho jahan load zyada se zyada `C` rahe." Difference array se load nikaalo, phir load `≤ C` wale stretches ka sabse lamba block scan karo, ek counter ke saath ek pass.
- "Din me kai trips hain, har ek ki apni bookings; har trip ka jawab do." Ek hi difference array dobara use karo, par sirf wo cells saaf karo jo trip ne chhooye, ya har trip par poora array saaf karo agar saare `L` values ka jod chhota ho. `10^4` trips me se har ek ke liye `10^5` cells saaf karna akele `10^9` steps lega.
- "Route par do jeeps chalti hain; groups ko unme aise baanto ki bada peak jitna ho sake chhota ho." Ye bahut kathin samasya hai, scheduling ke kareeb. Ye kaho, chhote inputs ke liye saare bantwaare try karna sujhaao, aur kisi tez sahi tareeke ka vaada mat karo.

**Reflection naye idea ko purane se jodta hai: lesson ka sweep start par `+1` aur end par `−1` rakh kar running sum padhta hai; difference array wahi sweep hai jo ek array me bichha hai, 1 ki jagah group ke vazan ke saath, aur "chadhne se pehle utro" wala niyam bas ye seedhi baat ban jaata hai ki minus khud cell `b` me jaata hai.**
