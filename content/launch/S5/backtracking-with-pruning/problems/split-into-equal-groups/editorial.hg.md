## Samasya

**`n ≤ 14` mithai ke dibbon ko `k ≤ 6` barabar total wajan wale groups me baanto, har dibba poora ek group me. `YES` aur ek tay search kram me pehli grouping print karo, ya `NO`. Backtracking `place(p, ...)` likho aur function `splitGroups(w, k)` jo usse pehle ke checks chalata hai.**

```text
Input           Output
6 2             YES
2 9 5 3 5 2     1 1 2 2 2 1
```

Total 26 hai, to har group ka wajan 13 hona chahiye. Group 1 ko dibbe 2, 9 aur 2 milte hain (13 gram). Group 2 ko 5, 3 aur 5 milte hain (13 gram).

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me aisi samasya ka pehla sawaal hai "tumhe ek jawab chahiye, saare jawab, ya sirf haan ya naa?" Yahan hume ek jawab chahiye, aur statement ye bhi batata hai ki **kaun sa**. Isi se tay hota hai ki search ka kram kaisa hona chahiye.

Chalo statement ko uske **key hisson** me todte hain:

- Har dibba **poora** jaata hai, **theek ek** group me.
- **Theek `k`** groups hain, aur sabka wajan **barabar** hai.
- Agar aisa split hai, to hum unme se **ek** print karte hain: ek tay kram me pehla.
- Kram ye hai: dibbe **sabse bhaari pehle**, barabar wajan input kram me; groups **`1, 2, ..., k`** kram me try.
- Groups dibbon ke **input kram** me print hote hain.
- Agar koi split nahi hai, to hum **`NO`** print karte hain.

Koi logic likhne se pehle, chalo un do functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
bool place(int p, const vector<int>& order, const vector<int>& w, int k, int target, vector<int>& sums, vector<int>& group) {
    // base case: p == n, every box has a group
    // for each group j: skip if it has no room, skip extra empty groups
    // choose (put the box in j), explore (place p + 1), unchoose
}

vector<int> splitGroups(const vector<int>& w, int k) {
    // checks before the search: total % k, the heaviest box
    // sort the boxes heaviest first, then call place(0, ...)
}
```

Har line abhi nahi pata. Par plan pata hai: kuch saste checks jo turant `NO` keh sakte hain, aur phir lesson ka **choose, explore, unchoose** template.

### Input ke baare me sawaal

- Kitne dibbe? **Zyada se zyada 14.**
- Kitne groups? **2 se 6 tak.**
- Kya dibbe groups se kam ho sakte hain? **Haan.** Tab kisi rishtedaar ko kuch nahi milta, to jawab `NO` hai.
- Ek dibba kitna bhaari hai? **1 se 10^4 gram tak.** Koi dibba 0 ka nahi.
- Kya totals `int` me aate hain? **Haan**, zyada se zyada `14 · 10^4 = 140000`.
- Kya wajan sorted hain? **Nahi.** Hum khud sort karte hain.

### Output ke baare me sawaal

- Kya kai groupings chal sakti hain? **Haan**, aur statement ek chunta hai: sabse-bhaari-pehle line ke saath group numbers ki sabse chhoti list.
- Kya group ka naam maayne rakhta hai? Parivaar ke liye **Nahi**, judge ke liye **Haan**: naam 1 aur 2 badal do to split wahi rehta hai par printout alag ho jaata hai. Isliye kram ko theek waise hi follow karna hai.

Chalo ye niyam ek chhote case par dekhte hain jisme do alag splits hain: `w = 4 3 2 1 2` aur `k = 2`, to har group ka wajan 6 hona chahiye. Line hai dibba 1 (4), dibba 2 (3), dibba 3 (2), dibba 5 (2), dibba 4 (1). Do splits hain: `4 + 2` dono me se kisi bhi 2 wale dibbe ke saath, aur `3 + 2 + 1` doosre ke saath.

```text
split A:  box 3 with box 1   ->  along the line: 1 2 1 2 2
split B:  box 5 with box 1   ->  along the line: 1 2 2 1 2
```

Dono lists `1 2` se shuru hoti hain. Teesri jagah par A me 1 hai aur B me 2, to A chhoti hai aur A print hoti hai. Input kram me wo `1 2 1 2 2` hai. A ke groups ka naam badlo to `2 1 2 1 1` milta hai, jo 2 se shuru hota hai, to wo kabhi print nahi hota.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
w = 2 9 5 3 5 2, k = 2   ->  YES, 1 1 2 2 2 1
```

**Kyun ye example?** Ye pehla sample hai. Isme ek greedy idea ke liye jaal hai: har dibbe ko pehle aise group me daalo jisme jagah ho. Wo 3 ko 9 ke paas rakhta hai (12 gram), aur phir 2 wale dono dibbe kahin fit nahi hote. Search ko ek aisi choice **undo** karni padti hai jo theek lag rahi thi.

```text
w = 5 4 3 2 2 2, k = 3   ->  NO
```

**Kyun ye example?** Ye doosra sample hai. Total 18 3 ka multiple hai, aur koi dibba 6 se bhaari nahi, to dono quick checks paas ho jaate hain. Jawab phir bhi `NO` hai: 5 wale dibbe ko 6 tak pahunchne ke liye 1 ka dibba chahiye. Ye sirf search pata kar sakti hai.

```text
w = 5 4 2, k = 2   ->  NO
```

**Kyun ye example?** Total 11 odd hai. Koi split ho hi nahi sakta, aur arithmetic ki ek line ye saabit karti hai. Par jo search target ko neeche 5 tak round kar de, wo ek group ko 5 wale dibbe se bhar kar galti se maan sakti hai ki kaam ho gaya. Ye jaal hum neeche phir milenge.

Haath se chalane ke liye hum pehla sample lenge: isme ek galat mod hai, ek undo hai, aur ek khush ant hai.

Kuch observations:

- Har group ka wajan **`target = total / k`** hona chahiye. Agar `k` total ko divide nahi karta, to bina search ke jawab `NO` hai.
- `target` se bhaari dibba kisi group me fit nahi hota: turant `NO`.
- Agar har dibba rakh diya gaya aur koi group kabhi `target` ke paar nahi gaya, to har group ka wajan **theek** `target` hai. Groups milkar `total = k · target` banate hain, aur koi `target` se upar nahi, to koi usse neeche bhi nahi ho sakta. Isliye base case ko koi extra check nahi chahiye.
- Split ke liye group ke naam maayne nahi rakhte. Sabse bade prune ki chaabi yahi hai.

### Brute force

Sabse seedha idea: har dibbe ko har possible tareeke se group number do, aur har tareeke ko ant me test karo.

```python
from itertools import product

for labels in product(range(1, k + 1), repeat=n):
    sums = [0] * (k + 1)
    for p in range(n):
        sums[labels[p]] += w[order[p]]
    if all(s == sums[1] for s in sums[1:]):
        print("YES", labels)
        break
```

`product` label lists ko dictionary order me deta hai, to pehli sahi list theek wahi jawab hai jo statement maangta hai. Ye sahi hai, aur yahi hamara `brute.py` hai.

Bade inputs ke liye ye bekaar bhi hai. `k^n` label lists hain. `n = 14` aur `k = 6` ke liye ye `6^14 ≈ 7.8 · 10^10` hain, aur har ek me 14 additions lagte hain. `NO` jawab ke liye loop ko sabko dekhna padta hai. C++ bhi ye ek second me nahi kar sakta.

### Optimal

Hum search ko chaar steps me banayenge, aur har step ke baad calls ginenge. Ginti asli runs se aayi hai.

**Step 1: rules har step par check karo, sirf ant me nahi.** Poori list bana kar test karne ki jagah, hum dibbe ek-ek karke rakhte hain. Dibbe ko group `j` me daalne se pehle poochhte hain: kya group `j` me abhi jagah hai? Agar `sums[j] + x > target`, to use chhod do. Jo group bahut bhaari hai wo bhaari hi rahega, kyunki wajan positive hain. To us choice ke neeche ka poora subtree prune ho jaata hai.

```python
def place(p):
    if p == n:
        return True
    x = w[order[p]]
    for j in range(k):
        if sums[j] + x > target:
            continue
        sums[j] += x
        group[order[p]] = j + 1
        if place(p + 1):
            return True
        sums[j] -= x
    return False
```

Ye choose, explore, unchoose template hai. Line `sums[j] -= x` unchoose hai. Ye state ko theek waisa wapas kar deti hai jaisa tha, taaki agla group `j + 1` saaf state par try ho.

**Step 2: search se pehle ke do checks.** Agar `total % k != 0`, to `NO` print karo. Agar sabse bhaari dibba `target` se upar hai, to `NO` print karo. Har check dibbon par ek pass leta hai. Har ek poori search bacha sakta hai: input `14 6` par, jisme wajan 1 ke chaudah dibbe hain, total 14 6 ka multiple nahi, aur hum ek bhi call ke bina jawab de dete hain.

**Step 3: sabse bhaari pehle.** Dibbon ka kram jawab `YES` ya `NO` nahi badalta, par kaam bahut badalta hai. Bhaari dibbe ke liye kam groups me jagah hoti hai, to wo jaldi fail hota hai, tree ki jad ke paas, jahan ek cut sabse zyada hataata hai. Halke dibbe lachile hain aur ant me khaali jagah bharte hain. Hamare ek YES test par, 14 dibbe aur `k = 4`, search itni calls karti hai:

| dibbon ka kram | calls |
|---|---|
| sabse bhaari pehle | 68 |
| input kram | 237076 |
| sabse halka pehle | 1244815 |

Statement waise bhi sabse bhaari pehle tay karta hai, kyunki print hone wala jawab kram par nirbhar hai. Ab hum ye bhi jaante hain ki ye achhi choice kyun hai.

**Step 4: symmetry.** Bilkul pehle dibbe ko dekho. Har group khaali hai, to "dibba 1 group 1 me" aur "dibba 1 group 3 me" ek hi split hain, bas naam alag. Agar pehla fail hota hai, to doosra bhi usi wajah se fail hota hai. Tree me gehre bhi yahi sach hai: jab bhi do groups dono khaali hon, dibbe ko kisi me bhi daalne se do subtrees milte hain jo ek doosre ki copy hain, bas un do groups ke naam badle hue.

Ye raha doosre sample, `5 4 3 2 2 2` aur `k = 3`, ke tree ka upar wala hissa, rule ke bina:

```text
place(0): box 5 can go to group 1, 2 or 3 (all empty)
  5 in group 1  ->  4 can go to group 2 or 3 (both empty)
                      4 in group 2  ->  3 can go to group 3 only
                      4 in group 3  ->  3 can go to group 2 only
  5 in group 2  ->  the same tree again, with the names 1 and 2 swapped
  5 in group 3  ->  the same tree again, with the names 1 and 3 swapped
```

Akela pehla dibba tree ki teen copies banata hai, aur doosra dibba har ek ki do copies. Ye ek search ki `3 · 2 = 6 = 3!` copies hain, aur jab jawab `NO` ho to har copy ant tak chali jaati hai.

To ek dibbe ke liye hum **sirf pehla khaali group** try karte hain. Loop me ek flag ye karta hai:

```python
empty_tried = False
for j in range(k):
    if sums[j] + x > target:
        continue
    if sums[j] == 0:
        if empty_tried:
            continue
        empty_tried = True
    # choose, explore, unchoose as before
```

Ye kitna bachata hai? `NO` jawab par search ko poora tree dekhna padta hai, aur rule ke bina wo har copy dekhti hai. Hamare do anti tests ki ginti ye hai, lagbhag barabar dibbe jahan jawab `NO` hai:

| test | symmetry ke bina calls | symmetry ke saath calls |
|---|---|---|
| 950 ke paas 14 dibbe, k = 6 | 21295783 | 29751 |
| 700 se 1000 tak 14 dibbe, k = 4 | 1107697 | 46173 |

Anupaat lagbhag 716 aur 24 hain. Ye `6! = 720` aur `4! = 24` ke kareeb hain: `k` groups ko naam dene ke tareekon ki ginti. Rule theek yahi kaam hataata hai. Python me 2 · 10^7 calls 3 second se bahut zyada leti hain; 3 · 10^4 calls kuch milliseconds.

> **Note:** `YES` jawab par symmetry rule aksar kam bachata hai, kyunki search pehle jawab par ruk jaati hai. `NO` jawab par ye sabse zyada bachata hai, kyunki search ko jaldi kuch nahi rokta. Backtracking solution ko hamesha un inputs par test karo jinka jawab `NO` hai.

**Kya symmetry rule print hone wala jawab badalta hai?** Nahi, aur iski wajah ye hai. Search groups ko `1, 2, ..., k` kram me try karti hai aur pehli poori placement par lautti hai. To wo wahi placement dhoondhti hai jiski group numbers ki list dictionary order me sabse chhoti hai, **jab tak har skip sirf aise subtrees hataaye jinme koi jawab nahi.** Jagah wala check sirf aise subtrees hataata hai. Symmetry rule ek khaali group `j'` ko tabhi chhodta hai jab ek pehle wala khaali group `j` try ho chuka ho. Agar `j` wale try ko jawab mil jaata, to hum pehle hi laut chuke hote. To wo fail hua, aur `j'` wala subtree uski naam-badli copy hai, to wo bhi fail hota hai. Kuch achha kabhi nahi chhoota.

Isi se statement ki baat bhi samajh aati hai: sabse bhaari dibba hamesha group 1 me hota hai. Pehle dibbe ke paas chunne ke liye sirf khaali groups hain, aur rule use sirf group 1 try karne deta hai.

Chalo pehle sample par search haath se chalaate hain. Total 26 hai, `target = 13`. Sabse-bhaari-pehle line dibbe 2, 3, 5, 4, 1, 6 hain (input numbers me), wajan 9, 5, 5, 3, 2, 2 ke saath.

```text
place(0)  box 2 (9):  group 1 is the first empty group      sums = [9, 0]
  place(1)  box 3 (5):  group 1 has 14 > 13, skip; group 2   sums = [9, 5]
    place(2)  box 5 (5):  group 1 skip; group 2 has room     sums = [9, 10]
      place(3)  box 4 (3):  group 1 has room (12)            sums = [12, 10]
        place(4)  box 1 (2):  group 1 skip; group 2 (12)     sums = [12, 12]
          place(5)  box 6 (2):  14 > 13 in both groups, return False
        place(4)  undo box 1                                 sums = [12, 10]
        place(4)  no group left, return False
      place(3)  undo box 4                                   sums = [9, 10]
      place(3)  box 4 (3):  group 2 has room (13)            sums = [9, 13]
        place(4)  box 1 (2):  group 1 has room (11)          sums = [11, 13]
          place(5)  box 6 (2):  group 1 has room (13)        sums = [13, 13]
            place(6)  base case: every box has a group, return True
```

Search 9 calls karti hai. Har dibbe ka group input kram me padho: dibba 1 group 1 me, dibba 2 1 me, dibba 3 2 me, dibba 4 2 me, dibba 5 2 me, dibba 6 1 me. Ye `1 1 2 2 2 1` hai.

Sabse gehre point par stack, neeche se upar, `place(0)` se `place(6)` tak hai: saat frames. Har frame ek cheez yaad rakhta hai, wo group `j` jis par uska loop hai, taaki return ke baad wo theek apna dibba undo karke agla group try kar sake.

Chalo galat mod wale hisse ke stack frames step by step likhte hain, kyunki undo yahin maayne rakhta hai:

1. `place(3)` dibba 4 (wajan 3) par hai. Uska loop group 1 par hai. Wo 3 jodta hai: `sums = [12, 10]`, aur `place(4)` ko bulata hai.
2. `place(4)` dibba 1 (wajan 2) par hai. Group 1 me jagah nahi (14). Group 2 me jagah hai: `sums = [12, 12]`. Wo `place(5)` ko bulata hai.
3. `place(5)` dibba 6 (wajan 2) par hai. Dono groups 14 tak pahunchenge. Uska loop khatam hota hai, aur wo `False` lautata hai. Uska frame chala gaya.
4. `place(4)` ko `False` milta hai. Wo **apna** dibba undo karta hai: `sums = [12, 10]`. Uske loop me koi group nahi bacha, to wo bhi `False` lautata hai.
5. `place(3)` ko `False` milta hai. Wo apna dibba undo karta hai: `sums = [9, 10]`, theek wahi state jisse usne shuru kiya tha. Uska loop group 2 par badhta hai.

Har frame ne theek utna undo kiya jitna usne kiya tha, na zyada na kam. Isi liye jab `place(3)` group 2 try karta hai to state saaf hai.

Ab doosra sample, `5 4 3 2 2 2`, `k = 3` aur `target = 6` ke saath:

```text
place(0)  5 -> group 1                     sums = [5, 0, 0]
  place(1)  4 -> group 2 (group 1: 9 > 6)  sums = [5, 4, 0]
    place(2)  3 -> group 3                 sums = [5, 4, 3]
      place(3)  2 -> group 2               sums = [5, 6, 3]
        place(4)  2 -> group 3             sums = [5, 6, 5]
          place(5)  2 fits nowhere, return False
        place(4)  undo, nothing else fits, return False
      place(3)  2 -> group 3               sums = [5, 4, 5]
        place(4)  2 -> group 2             sums = [5, 6, 5]
          ...
```

Symmetry rule ke saath poori search 8 calls hai. Iske bina, 4 aur 3 wale dibbe baaki khaali groups bhi try karte hain, aur search ko 40 calls chahiye. Har call ek hi wajah se fail hoti hai: 5 wale dibbe ke saath kabhi 1 nahi jud sakta.

Ab teen galat mod dekhte hain, kyunki har ek asli galti hai.

**Galat mod 1: undo nahi.** Maan lo hum `sums[j] += x` aur recursive call likhte hain, par uske baad `sums[j] -= x` bhool jaate hain. Pehle sample par, dibba 1 group 2 me fail hone ke baad, group 2 apne 2 gram rakhe rehta hai. Wo jitna hai usse bhara dikhta hai, aur baad wali sahi placement chhoot jaati hai: program `NO` print karta hai. **Seekh: "choose" me kiya har badlaav "unchoose" me ulta hona chahiye, usi frame me, agli choice se pehle.**

**Galat mod 2: ek mazboot prune, tooti yaaddasht ke saath.** Ek jaana-maana mazboot rule kehta hai: ek dibbe ke liye, agar do groups ka wajan barabar hai, to doosre ko try karna pehle ki copy hai. To is dibbe ke liye try ho chuke wajan ki list rakho aur dohraav chhodo. Ye rule sahi hai, aur isme hamara khaali-group rule shaamil hai (khaali groups sab 0 ke hain). Par ek learner ne "tried" marks ek global table `triedSum[p][s]` me rakhe aur use kabhi saaf nahi kiya. Search pehli baar step `p` par pahunchti hai to marks sahi hain. Jab wo kisi aur branch se step `p` par wapas aati hai, purane marks wahin hote hain, aur achhe groups chhoot jaate hain. Asli `YES` inputs par ye `NO` print karta hai. Jaise, `6 9 2 5 7 6 7 3` aur `k = 3` par ye `NO` print karta hai, par `9 + 6`, `7 + 6 + 2` aur `7 + 5 + 3` sabka wajan 15 hai. **Seekh: "tried" choices ka set ek call ka hota hai. Use call ke andar banao, ya call khatam hone par saaf karo.**

**Galat mod 3: bina shart ka shortcut.** Ek aur speed-up kehta hai: jab `k − 1` groups bhar jaayein, to bache dibbe aakhri group banayenge hi, to ruko aur sabko wahan daal do. Ye tabhi sach hai jab total theek `k · target` ho. Jo learner `total % k` check bhi chhod de, wo target ko neeche round karta hai. `5 4 2` aur `k = 2` par target 5 ban jaata hai, 5 wala dibba group 1 bhar deta hai, aur shortcut `4 + 2 = 6` ko group 2 me daal deta hai. Ye `YES` print karta hai. **Seekh: shortcut ek chhota theorem hai. Likho wo kya maan kar chalta hai, aur pakka karo ki code use check karta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum `NO` dete hain jab `k` total ko divide nahi karta, divide karne se **pehle**? Haan.
- Kya hum `NO` dete hain jab koi dibba `target` se bhaari ho? Haan.
- Kya sort **stable** hai, taaki barabar wajan input kram rakhein? Haan: Python me `sorted`, C++ me `stable_sort`, Java me `Integer` objects ka sort, JavaScript me stable `Array.prototype.sort`, aur C me insertion sort.
- Kya hum groups `1..k` kram me try karte hain aur pehli poori placement par lautte hain? Haan.
- Kya har `sums[j] += x` ke saath fail branch ke baad uska `sums[j] -= x` hai? Haan.
- Kya hum groups **input** kram me print karte hain, line kram me nahi? Haan: hum group ko `group[box]` par rakhte hain, dibbe ka input index.
- Kya depth surakshit hai? Zyada se zyada 15 frames.

[[code-tabs]]

Dekho code kitna chhota hai. Har prune ek ya do lines ka hai; asli soch ye saabit karne me thi ki har ek surakshit hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: choices neeche jaati hain, ek choice fail hokar undo hoti hai, aur doosri koshish base case tak pahunchti hai.

[[visual:equal-groups-dry-run]]

### Time complexity kya hai?

Time complexity worst case me exponential hai, har backtracking search ki tarah: pruning ke bina `k^n` placements tak. Chaaron prunes ke saath yahan asli numbers chhote hain. `n = 14` ke liye hume mile sabse mushkil inputs ko lagbhag 5 · 10^4 calls chahiye, aur har call zyada se zyada 6 groups par loop karti hai. Ye kuch laakh saade steps hain, har language me tez. Search se pehle ke checks aur sort `O(n log n)` hain. Hum maapi hui ginti dete hain, formula nahi, kyunki koi seedha formula nahi batata ki pruning kitna hataati hai: ye wajan par nirbhar hai. Backtracking me ye aam baat hai. Ise parakhne ka imaandaar tareeka hai sabse mushkil inputs par calls ginna jo tum bana sako, aur hamare anti tests wahi inputs hain.

### Space complexity kya hai?

`O(n + k)`: arrays `order`, `group` aur `sums`, aur stack par zyada se zyada 15 frames.

### Dilchasp observations

- Base case ko "kya saare groups barabar hain?" test nahi chahiye. "Koi group `target` ke paar nahi gaya" aur "wajan milkar `k · target` hain" pehle hi har group ko theek `target` hone par majboor karte hain.
- Check "`target` se bhaari dibba" asal me jagah wala check hai, bas jaldi kiya hua. Iske bina bhi search fail hoti, kyunki us dibbe ko jagah wala koi group nahi milta. Par wo usse pehle ke saare bhaari dibbe rakhne ke baad hi fail hoti, shayad kai baar. Search se pehle ek pass turant jawab deta hai.
- Barabar wajan wale dibbe bhi ek doosre ki copies hain, to jab kai dibbon ka wajan ek ho tab search abhi bhi kuch kaam dohraati hai. Hamara rule groups ke beech ki copies hataata hai, dibbon ke beech ki nahi. Neeche ke follow-ups iska ilaaj dikhate hain.
- Jo pruning **pehla** jawab bachaaye, wo us pruning se mazboot vaada hai jo **koi** jawab bachaaye. Hamare do rules pehla jawab bachate hain kyunki har ek sirf bina jawab wale subtrees chhodta hai.
- Sabse bhaari pehle sort `YES` inputs ki sabse zyada madad karta hai (237076 ki jagah 68 calls). Symmetry rule `NO` inputs ki sabse zyada madad karta hai (21295783 ki jagah 29751 calls). Achhe tests ko dono tarah chahiye.
- Sirf 14 dibbe kyun? `n = 16` par sabse mushkil inputs (16 lagbhag barabar dibbe `k = 5` ke saath) pruned search ko bhi lagbhag 4 · 10^6 calls tak le jaate hain, Python ke liye bahut dheema. Ek alag idea, dibbon ke sets par dynamic programming, us size ko sambhalta hai; wo tum stage S7 me miloge.

### Prunes ko humne kaise jaancha

Prune ek daava hai: "is subtree me koi jawab nahi". Galat daava crash nahi karta; wo chupchaap jawab kho deta hai. Isliye humne search ko `brute.py` ke saath kai chhote random inputs par test kiya, jahan `k^n` brute force ke liye kaafi chhota hai. Dono ko theek ek jaisi line print karni chahiye, `YES` aur `NO` dono ke liye. Humne har prune ko on aur off karke, unhi inputs par, calls bhi gini. Upar ki tables unhi runs se aayi hain. Agar kisi prune ne kabhi jawab ko brute force se alag kar diya, to wo bug hoga, chahe usne kitna bhi time bachaaya ho.

Ek doosra, shaant check bhi hai: har test groups print karta hai, aur judge unhe theek-theek milata hai. Jo search sahi split dhoondhe par **pehla** nahi, wo fail hoti hai. Ye us prune ko pakad leta hai jo achhe subtrees chhodta hai jab koi aur jawab abhi bhi maujood ho.

### Aam galtiyan

- `total % k` check nahi, saath me aisa shortcut jo use maan kar chale: galat `YES`.
- Fail branch ke baad undo nahi: groups jitne hain usse bhare dikhte hain, to asli splits chhoot jaate hain.
- Calls ke beech share hone wali "tried" table jo kabhi saaf nahi hoti: achhi branches chhoot jaati hain.
- Symmetry rule nahi: sahi, par `NO` jawab par `k!` guna dheema.
- Unstable sort, ya sabse halka pehle sort: search alag pehli grouping dhoondhti hai, aur printout alag hota hai.
- Groups ko input kram ki jagah sorted line ke saath print karna.

### Hamare tests kin edge cases ko jaanchte hain

Do rishtedaaron ke saath ek dibba; dibbon se zyada rishtedaar; odd total; target ke theek barabar dibba; target se bhaari dibba; saare dibbe barabar (`YES` aur `NO` dono roop); ek case jahan bade dibbon ko greedy tareeke se saath rakhna fail hota hai; `k = 6` jisme saare chhah group numbers print hote hain; 14 lagbhag barabar dibbe `k = 4, 5, 6` ke saath aur jawab `NO` (jahan symmetry ke bina search time out hoti hai); 14 dibbon ke planted `YES` cases; aur gayab `% k` check ka jaal `5 4 2`.

### Interview follow-ups

- "Sirf YES ya NO batao, par `n = 20` ke liye." Galat mod 2 wala mazboot rule sahi tareeke se lagao, saath me use hue dibbon ke set par memo. Ye bitmasks par dynamic programming ban jaata hai.
- "Har grouping print karo, naam badalne tak." Jaldi wala `return True` hatao, har poori placement record karo, aur symmetry rule rakho: theek wahi naam-badli copies hataata hai.
- "Dibbe sirf kuch wajan me aate hain, har ek ke kai." Tab kai dibbe bhi copies hain. Barabar dibbon ka group banao aur chuno ki har tarah ke kitne dibbe ek group me jaayenge, unhe ek-ek karke rakhne ki jagah. Ye wahi symmetry idea hai, groups ki jagah dibbon par lagaya hua.
- "Agla group shuru karne se pehle ek group poora bharo." Ye ek aur sahi search kram hai. Ye alag pehla jawab deta hai, to statement ka kram bhi badalna padega.

**Seekh: yahan sabse mazboot prune wajan ka koi rule nahi, naamon ke baare me ek sach hai. Jab kai choices naam badalne tak ek jaisi hon, to har tarah ki ek try karo, aur saabit karo ki pehla jawab nahi badalta.**
