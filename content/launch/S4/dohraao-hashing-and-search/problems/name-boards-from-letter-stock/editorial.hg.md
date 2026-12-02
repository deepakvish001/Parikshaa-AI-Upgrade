## Samasya

**Ek naam `s`, har letter `a` se `z` ke wooden pieces ki ginti, aur `w` blank pieces diye hain jo har ek koi bhi 1 letter ban sakte hain. Un boards ki sabse badi ginti print karo jin par poora naam ho.**

```
Input:
amar
60 0 0 0 4 0 0 0 0 0 3 0 27 0 0 0 0 25 0 0 0 0 0 0 0 0
5

Output:
28
```

`amar` ke ek board ko 2 `a`, 1 `m` aur 1 `r` chahiye. 28 boards ke liye ye 56 `a`, 28 `m` aur 28 `r` hain. Stock me 60 `a`, 27 `m` aur 25 `r` hain, to 1 `m` aur 3 `r` kam padte hain: 4 letters, aur 5 blanks unhe dhak lete hain. 29 boards ke liye 2 `m` aur 4 `r` kam padte hain, 6 letters, 5 blanks se zyada. To 28 sabse zyada hai.

## Samasya samjho

Turant code par mat koodo. Ye revision ka problem hai, to koi chapter title tool nahi batata. Hum statement dheere padhte hain aur tathya ikattha karte hain.

- **Ek board naam ki 1 poori copy hai.** Agar naam me koi letter do baar hai, to har board uske 2 pieces use karta hai.
- **Stock ginti ke roop me diya hai, har letter ki 1.** Hum pieces ko ek-ek karke kabhi nahi dekhte.
- **Blank koi bhi letter ban sakta hai, par sirf ek baar.** Taraashne ke baad wo baaki pieces ki tarah use hota hai. To `w` blanks saare letters ka 1 saajha pool hain.
- **Jo letters naam me nahi hain wo madad nahi karte.** Sample 1 ke 4 `e` aur 3 `k` almaari me hi rehte hain.
- **Hum 1 number print karte hain:** sabse zyada poore boards. Aadha board nahi ginta.

Hal ka dhaancha, hal jaane se pehle:

```
read s, the 26 counts and w -> count each letter of s -> find the largest x that works -> print x
```

> **Note:** Timed round me sabse pehle ye pakka karo ki kya saajha hai. Yahan blanks saare letters ke beech saajhe hain. Kai galat jawab isse aate hain ki saajhe budget ko aise maana jaaye jaise har letter ka apna ho.

### Input ke sawaal

- Naam kitna lamba hai? **1 se 2 · 10^5 letters tak,** saare lowercase.
- Ek ginti kitni badi? **0 se 10^12 tak.** Ye `int` se bahut upar hai, to counts shuru se 64-bit hain.
- Kitne blanks? **0 se 10^12 tak.**
- Kya naam ko chahiye kisi letter ki ginti 0 ho sakti hai? **Haan.** Tab us letter ka har piece blanks se aana chahiye.
- Kya naam me letters ka kram maayne rakhta hai? **Nahi.** Sirf ye ki har letter kitni baar aata hai.

### Output ke sawaal

- Kya print karna hai? **1 integer, boards ki ginti.**
- Kya ye 0 ho sakta hai? **Haan,** jab 1 board bhi poora na ho sake.
- Ye kitna bada ho sakta hai? 1 letter ka naam, us letter ke `10^12` pieces aur `10^12` blanks `2 · 10^12` boards dete hain. **Jawab ko 64 bits chahiye,** aur ye `10^9` se bahut bada ho sakta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

**Example 1:** Sample 1, `amar`, `a = 60`, `m = 27`, `r = 25`, `w = 5` → `28`.

**Kyun ye example?** Isme ek repeat letter hai (`a` do baar), 2 letters jo alag raftaar se kam padte hain, aur stock me aise letters jo naam use nahi karta. Blanks 1 aur board ke liye bas thode kam hain, to ye theek seema ko jaanchta hai.

**Example 2:** Sample 2, `om`, har ginti 0, `w = 7` → `3`.

**Kyun ye example?** Har piece blanks se aata hai. Har board 2 blanks use karta hai, to 7 blanks 3 boards banate hain aur 1 blank bach jaata hai. Ye "stock bilkul nahi" wala kona hai.

**Example 3:** Sample 3, `kk`, `k = 999999999999`, `w = 1` → `500000000000`.

**Kyun ye example?** Jawab bahut bada hai, `5 · 10^11`. Akela stock `999999999999 / 2 = 499999999999` boards deta hai aur 1 `k` bachta hai. Wo `k` aur 1 blank milkar 1 aur board banate hain, aur blanks theek khatam ho jaate hain. Jo check chahta hai ki kami `w` se strictly kam ho, wo us aakhri board ko mana kar deta hai.

**Example 4:** `aab`, `a = 5`, `b = 1`, `w = 3` → `3`.

**Kyun ye example?** 3 boards ke liye 6 `a` aur 3 `b` chahiye: 1 `a` aur 2 `b` kam hain, yaani 3 blanks, theek `w`. 4 boards ke liye 3 `a` aur 3 `b` kam hain, 6 blanks. To jawab 3 hai, aur phir se budget aakhri blank tak use hota hai.

Chalo 0 boards se shuru karke Example 1 ko dheere wale tareeke se, har baar 1 board banakar hal karte hain. Naam ko har board par `a: 2, m: 1, r: 1` chahiye.

- Boards 1 se 25 sirf stock use karte hain: unke baad `a = 10`, `m = 2`, `r = 0` bachte hain, aur abhi bhi 5 blanks.
- Board 26: `a` stock se (8 bache), `m` stock se (1 bacha), `r` ek blank se (4 blanks bache).
- Board 27: `a` (6 bache), `m` (0 bache), `r` ek blank se (3 bache).
- Board 28: `a` (4 bache), `m` ek blank se (2 bache), `r` ek blank se (1 bacha).
- Board 29 ko blanks se 1 `m` aur 1 `r` chahiye, par sirf 1 blank bacha hai. Ruko.

To 28 boards. Yahi shabdon me brute force hai. Dhyaan do ki kabhi fark nahi pada ki kis board ne kaunsa blank liya: `x` boards ke baad use hue blanks theek utne hain jitne letters stock me `x` boards ke liye kam padte hain.

Ye sach kyun hai? 1 letter dekho, maano `r`. `x` boards ko kul `x` pieces `r` ke chahiye. Stock jitne hain utne deta hai, `x` tak, aur har kam pada `r` ek taraasha hua blank hona chahiye. Fark nahi padta ki blanks board 26 par gaye ya board 28 par; taraashe gaye `r` ki ginti dono tarah `max(0, x - 25)` hai. Yahi har letter ke liye sach hai, aur letters kabhi ek hi stock piece ke liye nahi ladte. To use hue blanks sirf `x` par nirbhar hain, boards ke kram par nahi. **Isi se formula mumkin hai: "kya `x` boards ban sakte hain?" ka jawab hum bina kuch banaye nikaal sakte hain.**

### Clues padho

Ye revision chapter hai, to batate hain ki kaunsa shabd kis tool ki taraf ishaara karta hai.

- **"har board par poora naam"** aur stock **har letter ka**: hume jaanna hoga ki naam me har letter kitni baar aata hai. Ye **frequency count** hai, 26 counters, hashing chapters ka counting idea. Ek baar gin liya to naam ko khud phenka ja sakta hai.
- **"boards ki sabse badi ginti"**: hum ek poore number `x` ki sabse achhi value maang rahe hain. Jab sawaal "sabse bada `x` jo chalta hai" ho, turant poochho: **agar `x` boards chalte hain, kya `x - 1` boards bhi chalte hain?** Yahan haan: 1 board hatao aur uske pieces wapas do. To `x` badhne par "chalta hai" true, true, ..., true, false, false, ... hai. Ye shakal **binary search on the answer** ka signal hai.
- **"`10^12` tak ki counts"**: jawab lagbhag `10^12` ho sakta hai, to `x = 1, 2, 3, ...` aazmana bekaar hai. Binary search ko sirf lagbhag 45 checks chahiye.
- **"blank koi bhi letter ban sakta hai"**: fixed `x` ka check ek jod hai. Har letter ki kami `max(0, need[c] · x - have[c])` hai. Inhe jodo aur `w` se milaao.

To plan ye hai: letters gino, phir binary search se sabse bada `x` dhoondho jiski kul kami zyada se zyada `w` ho.

**Kami kaise badhti hai?** Chalo Sample 1 ke liye likhte hain. 25 boards tak kuch kam nahi: `short(x) = 0`. `r` ke pieces sabse pehle, 25 boards par, khatam hote hain, to wahan se har extra board kami me 1 jodta hai: `short(26) = 1`, `short(27) = 2`. `m` ke pieces 27 boards par khatam hote hain, to uske baad har board 2 jodta hai (1 `m` aur 1 `r`): `short(28) = 4`, `short(29) = 6`. `a` ke pieces 30 boards par khatam hote, aur tab se har board 4 jodta, naam ki poori lambai. To kami kuch der 0 rehti hai aur phir chadhti hai, tez aur tez, aur kabhi neeche nahi aati. `w = 5` ke saath line ke barabar ya neeche aakhri `x` 28 hai. Binary search ko ye tasveer nahi chahiye, sirf ye tathya ki curve kabhi neeche nahi aata, par tasveer samjhaati hai ki wo kyun nahi aata.

Observations:

- **Check monotone hai.** `x` badhne par har letter ki kami sirf badh sakti hai, to total bhi sirf badh sakta hai. Ek baar `w` paar kiya, to upar hi rehta hai.
- **Ek seedhi upper bound hai.** Har board `L` pieces use karta hai (`L` naam ki lambai hai), aur kul `have[a] + ... + have[z] + w` pieces hain. To `x ≤ (all pieces) / L`. Sample 1 me ye `(60 + 4 + 3 + 27 + 25 + 5) / 4 = 124 / 4 = 31` hai.
- **Lower bound 0 hai,** aur 0 boards hamesha chalte hain, kyunki unhe kuch nahi chahiye.
- **Overflow kaabu me hai.** Us bound tak kisi bhi `x` ke liye `need[c] · x ≤ L · x ≤` saare pieces, jo zyada se zyada `27 · 10^12` hain. 26 kamiyon ka jod `10^15` se neeche rehta hai. Sab 64 bits me aata hai.

**Pehle ek galat raasta.** Har letter ko alag sambhaalne ka man karta hai: "letter `c` `(have[c] + w) / need[c]` boards deta hai, to jawab inme sabse chhota hai". Sample 1 par: `a` deta hai `(60 + 5) / 2 = 32`, `m` deta hai `(27 + 5) / 1 = 32`, `r` deta hai `(25 + 5) / 1 = 30`. Sabse chhota 30 hai. **Lekin ye galat jawab hai!** Jawab 28 hai. Formula `m` ko saare 5 blanks aur `r` ko bhi saare 5 blanks ek saath use karne deta hai, kul 10 blanks. **Seekh: jab budget saajha ho, check ko jodna chahiye ki sab usme se kitna lete hain, har ek ko akele nahi jaanchna.**

**Ek doosra galat raasta.** Koi pehle ke problem se range `0 .. 10^9` wala binary search copy kar leta hai. Sample 3 par jawab `5 · 10^11` hai, to search wahan kabhi nahi pahunchta aur `10^9` print karta hai. **Lekin ye galat jawab hai!** **Seekh: binary search ki bounds isi problem ki limits se lo. Yahan upper bound (all pieces) / L hai, koi number nahi jo kahin aur chala tha.**

### Brute force

Haath wale run ki tarah har baar 1 board banao.

```
boards = 0
loop:
    lack = sum over letters of max(0, need[c] - have[c])
    if lack > w: stop
    w -= lack
    for every letter: have[c] = max(0, have[c] - need[c])
    boards += 1
print boards
```

Ye sahi hai: har round 1 board ke letters stock se aur kam pade letters blanks se leta hai, aur pehle aise board par rukta hai jo poora na ho sake. Ye har board par lagbhag 26 steps karta hai.

Ye kitna dheema hai? Jawab `2 · 10^12` boards ho sakta hai. `10^9` seedhe steps per second par bhi `26 · 2 · 10^12` steps me 14 ghante se zyada lagenge. Is loop ka hamara C++ version bade jawab wale har test par time se bahar jaata hai, Sample 3 samet. Ek chhoti trick, "pehle `min(have[c] / need[c])` boards jinhe koi blank nahi chahiye ek saath bana lo", sirf tab tak madad karti hai jab tak blanks use hona shuru na ho, aur `w = 10^12` ke saath abhi bhi `10^12` tak rounds bachte hain. Hamara `brute.py` ye trick use karta hai aur kam blanks wale tests ke liye theek hai.

Barbaadi kahan hai? Hume boards ko 1 ke baad 1 jaanne ki zaroorat nahi. Hume bas "kya `x` boards ban sakte hain?" ka haan ya na chahiye, aur uska formula hai.

### Optimal

**Step 1: gino.** `need[c]` = naam me letter `c` kitni baar aata hai. Naam par 1 pass.

**Step 2: check.** Ek number `x` ke liye:

```
short(x) = sum over c of max(0, need[c] * x - have[c])
x boards can be made  <=>  short(x) <= w
```

**Step 3: `short(x) ≤ w` wala sabse bada `x` binary search se dhoondho.** Hum closed template use karte hain: `lo = 0`, `hi = (all pieces) / L`, aur ek answer variable.

```
lo = 0, hi = (have[a] + ... + have[z] + w) / L, ans = 0
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if short(mid) <= w: ans = mid, lo = mid + 1   # mid works: try more
    else:               hi = mid - 1              # mid is too many
print ans
```

Jab `mid` chalta hai, wo ek candidate hai, to hum use `ans` me rakhte hain aur daayein kuch bada dhoondhte hain. Jab wo fail hota hai, har bada number bhi fail hota hai, to hum baayein dekhte hain. Loop `lo > hi` par khatam hota hai, aur `ans` me wo aakhri value hai jo chali, yaani sabse badi.

Chalo Sample 1 chalaate hain. `need: a = 2, m = 1, r = 1`, `have: a = 60, m = 27, r = 25`, `w = 5`, `hi = 31`.

| `lo` | `hi` | `mid` | `a`, `m`, `r` ki kami | `short(mid)` | chalta hai? |
|---|---|---|---|---|---|
| 0 | 31 | 15 | 0, 0, 0 | 0 | haan, `ans = 15` |
| 16 | 31 | 23 | 0, 0, 0 | 0 | haan, `ans = 23` |
| 24 | 31 | 27 | 0, 0, 2 | 2 | haan, `ans = 27` |
| 28 | 31 | 29 | 0, 2, 4 | 6 | nahi |
| 28 | 28 | 28 | 0, 1, 3 | 4 | haan, `ans = 28` |

Aakhri row ke baad `lo = 29 > hi = 28`, aur hum 28 print karte hain. 28 rounds ki jagah 5 checks; `10^12` ke paas wale jawab par `10^12` rounds ki jagah lagbhag 45 checks.

Sample 2 bhi chhota hai. `need: m = 1, o = 1`, har ginti 0 hai, `w = 7`, to `hi = 7 / 2 = 3`. Search `mid = 1` (kami 2, chalta hai, `ans = 1`), `mid = 2` (kami 4, chalta hai, `ans = 2`) aur `mid = 3` (kami 6, chalta hai, `ans = 3`) jaanchta hai. Phir `lo = 4 > hi = 3`, aur hum 3 print karte hain. Yahan upper bound khud jawab hai, jo jaanchta hai ki search `hi` ko shaamil karta hai.

Aur Sample 3: `need[k] = 2`, `have[k] = 999999999999`, `w = 1`. `x = 500000000000` ke liye stock me `10^12 - 999999999999 = 1` piece kam hai, aur `1 ≤ 1`: chalta hai. 1 aur board ke liye stock me 3 pieces kam hain: fail. To jawab `500000000000` hai, aur test `short ≤ w` me `≤` hona chahiye.

> **Note:** Closed template ke 3 hisse aapas me milne chahiye: `while (lo <= hi)`, `lo = mid + 1` aur `hi = mid - 1`, aur ek answer variable jo sirf tab set ho jab `mid` chale. Ise doosre template ke `hi = mid` se mat milaao, warna loop hamesha chal sakta hai.

**C++.**

```cpp
long long total = w;
for (long long x : have) total += x;
long long lo = 0, hi = total / L, ans = 0;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    long long shortBy = 0;
    for (int c = 0; c < 26; c++)
        if (need[c] * mid > have[c]) shortBy += need[c] * mid - have[c];
    if (shortBy <= w) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
```

`need` ek `vector<long long>` hai, to `need[c] * mid` 64 bits me nikalta hai. Agar `need` `int` hota aur `mid` `long long`, C++ phir bhi convert kar deta, par check ke har number ko 64-bit rakhna zyada saaf hai.

**Java.**

```java
long total = w;
for (long x : have) total += x;
long lo = 0, hi = total / L, ans = 0;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    long shortBy = 0;
    for (int c = 0; c < 26; c++)
        if (need[c] * mid > have[c]) shortBy += need[c] * mid - have[c];
    if (shortBy <= w) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
```

Counts `nextLong()` se padhe jaate hain. `999999999999` par `Integer.parseInt` exception phenkta hai, to yahan `int` sirf galat jawab nahi, crash hai.

**Ye sahi kyun hai?** Check bilkul theek hai: `x` boards ke baad letter `c` ke stock ne `min(have[c], need[c] · x)` pieces diye hain, aur baaki, `max(0, need[c] · x - have[c])`, blanks se aane chahiye. Alag letters ek piece share nahi kar sakte, to chahiye blanks jod hain. Check monotone hai, to achhe `x` ka set kisi `X` ke liye `0, 1, ..., X` hai, aur upper bound kabhi `X` se neeche nahi, kyunki `X` boards `X · L` pieces use karte hain. `0 .. hi` par closed binary search true-phir-false sequence ki aakhri achhi value dhoondh leta hai.

**Kya koi seedha formula hai?** Haan, zyada dhyaan ke saath. Zaroori letters ko `have[c] / need[c]` se sort karo, yaani har letter akele kitne boards bana sakta. 2 padosi values ke beech kami seedhi line me badhti hai, to tum letters ko kram me chal kar sahi tukde me 1 division hal kar sakte ho. Ye O(26 log 26) hai, par tukdon me off-by-one aasani se ho jaata hai. Sirf 26 letters ke saath binary search lagbhag `45 · 26` steps leta hai, to practice me utna hi tez hai aur timed round me kahin zyada surakshit.

**Complexity ke dabbe.** Brute force O(answer · 26) hai, bekaar. Naam ginna O(L) hai aur isse bacha nahi ja sakta, kyunki use padhna padega. Search O(26 · log(answer)) jodta hai, lagbhag 1,200 steps. To kul O(L + 26 log(answer)).

## Code likho

Pehle sanity checks:

- Kya counts, `w`, `lo`, `hi`, `mid`, `ans` aur kami sab 64-bit hain?
- Kya upper bound `(all pieces) / L` hai, fixed `10^9` nahi?
- Kya test `shortBy <= w` hai, `<=` ke saath?
- Kya `need[c] = 0` wale letters apne aap chhoot jaate hain? Haan: `0 · mid > have[c]` kabhi sach nahi.
- Kya `ans` sirf tab set hota hai jab `mid` chale, aur kya wo 0 se shuru hota hai?

**Upper bound ke baare me.** Koi bhi bound jo kabhi asli jawab se neeche na ho, chalta hai. `(all pieces) / L` sabse seedha surakshit bound hai. Ek aur achha hai `min over needed letters of have[c] / need[c] + w`, kyunki har blank zyada se zyada 1 board jod sakta hai. Dono `need[c] · mid` ko 64 bits ke liye chhota rakhte hain. Bahut bada bound, jaise `4 · 10^18`, khatarnaak hai: `need[c] = 2 · 10^5` ke saath `need[c] · mid` `long long` ko bhi overflow kar deta, aur check bekaar jawab deta. To bound sirf speed ke liye nahi hai; yahi products ko surakshit bhi rakhta hai.

**Naam ke baare me.** Isme `2 · 10^5` letters ho sakte hain. Ise 1 token ki tarah padho aur ek baar gino. Search me kuch bhi ise dobara nahi dekhta.

**Brute force se jaancho.** Chhote naamon (3 alag letters se 6 letters tak), 30 tak ki counts aur 30 tak `w` wala stress test brute force ko pal me chala deta hai, aur kuch hi koshishon me har-letter-blank wali galti pakad leta hai, kyunki 2 kam pade letters aam hain. Strict `<` test ke liye aisa case chahiye jahan blanks theek poore use hon; random chhote tests bhi ise aksar chhoo lete hain, aur hidden tests me jaan boojh kar kai hain. `10^9` wale bound ke liye bahut bada jawab chahiye, jo random chhote tests me kabhi nahi hota, isliye hidden tests me 1 se 5 letters ke naam hain jinki counts `10^12` ke paas hain.

[[code-tabs]]

5 programs ek hi search hain. Python, C++, Java aur C letters ko 26 ke array me ginte hain aur closed binary search chalaate hain. JavaScript counts aur kami ke liye `BigInt` use karta hai: plain number sirf lagbhag `9 · 10^15` tak theek hai, aur jabki hamare jod usse neeche rehte hain, `BigInt` ise saabit karne ki zaroorat hata deta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum search range ko sikudte, har `mid` par kami, aur jawab ko dekhte hain.

[[visual:name-boards-dry-run]]

Checks 15, 23, 27, 29 aur 28 boards aazmaate hain. Sirf 29 ko 5 se zyada blanks chahiye, to aakhri achhi value, 28, print hoti hai.

**Time complexity:** naam ginne ke liye O(L), aur search ke liye O(26 · log(hi)). `hi` `2.7 · 10^13` tak hone par search zyada se zyada lagbhag 45 checks karta hai, har ek 26 letters ka.

**Space complexity:** naam ke alawa O(1): 26 numbers ke 2 arrays.

Dilchasp observations:

- **"Sabse bada `x` jo chale" aur "kam hamesha chalta hai" ka matlab binary search on the answer.** Problem ki jaan check me hai.
- **Saajha budget jod ki tarah jaancha jaata hai.** Blanks jo bhi letters kam hon unhe jaate hain, to check `w` se milaane se pehle saari kamiyaan jodta hai.
- **Bounds problem se aati hain.** Har board `L` pieces use karta hai, jo hamesha surakshit upper bound deta hai aur products ko 64 bits me rakhta hai.
- **Pehle ginna input ko sikod deta hai.** `2 · 10^5` letters ka naam 26 numbers ban jaata hai, aur search naam ko dobara kabhi nahi chhoota.

Humne kaise test kiya:

- Brute force ne har chhota test jaancha, har baar 1 board banakar.
- Jin tests me boards blanks ko theek poora use karte hain, jaise Example 4 aur Sample 3, wo strict `<` test pakadte hain.
- 2 ya zyada kam pade letters wale naam har letter ko saare blanks dene ki galti pakadte hain.
- 1 se 5 letters ke naam jinki counts `10^12` ke paas hain, `10^12` ke paas jawab dete hain, jo `10^9` par ruke search ko pakadte hain aur har baar 1 board banana bahut dheema kar dete hain.
- Aise stock jinme naam ka koi letter nahi, to sirf blanks madad karte hain, aur bina blanks wale stock.
- `2 · 10^5` letters ka naam jaanchta hai ki ginti ek hi baar hoti hai.
- Sabse bada jawab, `2 · 10^12`, 1 letter ke naam se aata hai jiske `10^12` pieces aur `10^12` blanks hain.

Aam galtiyan:

- Har letter ko akele saare `w` blanks use karne dena.
- Sirf `10^9` tak search karna.
- `short ≤ w` ki jagah `short < w` jaanchna.
- Counts ko `int` me padhna.
- Templates milaana, jaise `while (lo <= hi)` ke saath `hi = mid`, jo hamesha chal sakta hai.

Test kiye gaye edge cases: 1 letter ka naam; stock nahi aur sirf blanks; blanks nahi; aisa stock jisse kuch madad nahi; repeat letters; alphabet ka har letter ek baar; saare blanks ka theek use; aur 0 se `2 · 10^12` tak ke jawab.

Is chapter ke related problems: `cube-tower-height` (overflow-safe check ke saath ek poore number par binary search), `least-frequent-badge` (map se ginna) aur `kth-free-locker` (answer ki jagah sorted array par binary search).

Interview follow-ups:

- **Agar blank ke paise lagte hain aur theek `b` boards tak pahunchna hai?** Chahiye blanks `short(b)` hain, to cost uska price se guna hai. Koi search nahi chahiye.
- **Agar har board par alag naam ho?** Tab boards 1 pattern ki copies nahi rehte, aur check ek single number me monotone nahi rehta. Ye matching ya flow ka sawaal ban jaata hai.
- **Agar blank sirf vowel ban sake?** 2 budgets rakho: vowel ki kami vowel blanks se zyada nahi honi chahiye, aur consonant ki kami 0 honi chahiye, ya consonant blanks alag gino. Search wahi rehta hai.
- **Agar `q` schools har ek apne blanks ki ginti ke saath poochhein?** Counts nahi badalte, to ek baar gino aur har school ke liye 1 search chalao: O(L + q · 26 · log(hi)). Kami ki tukdon wali tasveer se tum har school ko 26 break points par binary search se bhi jawab de sakte ho.
- **Agar naam me capital letters aur digits bhi hon?** 62 ka array ya character se ginti ka hash map use karo. Search nahi badalta.

**Revision card:** naam ke 26 letters gino; `x` boards tab chalte hain jab judi hui kami `max(0, need[c] · x - have[c])` zyada se zyada `w` ho; `0 .. (all pieces) / L` par answer variable ke saath closed binary search; sab kuch 64-bit; blanks saajhe hain.

**Jab sawaal "sabse zyada copies jo ban sakein" ho aur kam copies hamesha fit hon, unhe ek-ek karke banana band karo: `x` copies ke liye haan ya na ka check likho aur sabse bada `x` binary search se dhoondho.**
