## Samasya

**Ek sadak par `n` ghar hain: ghar `i` jagah `x[i]` par, `w[i]` logon ke saath. Ek ghar wali jagah `p` chuno jo kul paidal doori `w[1] · |x[1] − p| + ... + w[n] · |x[n] − p|` ko sabse kam kare, aisi sabse chhoti `p` aur total print karo. `n` `4 · 10^4` tak ho sakta hai.**

```text
Input          Output
5              7 31
2 3
9 1
4 2
15 1
7 4
```

Point 7 par paidal doori `3 · 5 + 1 · 2 + 2 · 3 + 1 · 8 + 4 · 0 = 31` hai, aur koi doosri ghar wali jagah isse behtar nahi.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhenge, to baad me galtiyan kam hongi.

> **Note:** "Kul doori sabse kam karo" wali samasyayen aksar aisi lagti hain jaise saare points par khoj chahiye. Khoj se pehle poochho ki point thoda khiskane par total ka kya hota hai. Yahan wahi sawaal poora jawab de deta hai.

Statement ko uske **key hisson** me todte hain:

- Point **kisi ghar ki jagah** hi hona chahiye.
- Har ghar **`w[i]` baar** ginta hai: har insaan chalta hai.
- Kharcha **dooriyon ka jod** hai, sabse badi doori nahi aur doori ka square bhi nahi.
- Barabari par **sabse chhoti** jagah print karo.
- **Do** numbers print karo: jagah aur total.

Koi bhi logic se pehle, un functions ka dhaancha likhte hain jinhe hum bharenge:

```cpp
long long weightedMedian(vector<long long> xs, vector<long long> ws) {
    // return the smallest position p with 2 * (people at positions <= p) >= W
}

long long totalWalk(const vector<long long>& xs, const vector<long long>& ws, long long p) {
    // return the sum of w * |x - p|
}
```

Abhi har line nahi pata. Par pehle function ka comment hi wo niyam bata deta hai jo hum prove karenge: sabse achha point wahan hai jahan us tak ya usse pehle ke log pehli baar sabke aadhe tak pahunchte hain.

### Input ke baare me sawaal

- Kya ghar jagah ke kram me diye gaye hain? **Nahi.** Kisi bhi kram me.
- Kya do ghar ek jagah share kar sakte hain? **Haan.**
- Kya kisi ghar me 0 log ho sakte hain? **Nahi**, `w ≥ 1`.
- Jagah kitni badi? **`10^9` tak.**
- Kul kitne log? `4 · 10^4 · 10^5 = 4 · 10^9` tak: **`2^31` se aage**.

### Tareeke ke baare me sawaal

- Kya har ghar try karna padega? **Nahi**, aur hum prove karenge kyun.
- Kya sabse achha point theek dooriyon par nirbhar hai, ya sirf kram par? Hairaani ki baat, **sirf kram aur wazan par**. Dooriyan total ke liye maayne rakhti hain, chunaav ke liye nahi.
- Kya sorting chahiye? Sorting chalti hai (`O(n log n)`). Weighted quickselect point ko expected `O(n)` me dhoondh leta hai, aur wahi is chapter ka auzaar hai.

### Output ke baare me sawaal

- Total kitna bada ho sakta hai? Ek term zyada se zyada `10^5 · 10^9 = 10^14` hai. Poora total zyada se zyada `2 · 10^18` hai (neeche prove karte hain). Iske liye **64 bits** chahiye; ye aa jaata hai, kyunki signed 64-bit integer lagbhag `9.2 · 10^18` tak jaata hai.
- Ek ghar ho to? `p` uski jagah hai aur total **0**.

> **Note:** 64-bit seema khud check karo, har baar. Ye raha chhota proof. Maano `a` sabse baayan ghar hai aur `b` sabse daayan. Har insaan ke liye `a` tak ki doori plus `b` tak ki doori theek `b − a` hai. To `total(a) + total(b) = W · (b − a) ≤ 4 · 10^9 · 10^9`, aur dono me se chhota us ka zyada se zyada aadha hai, `2 · 10^18`. Sabse achha total usse zyada nahi. JavaScript me Number sirf `2^53 ≈ 9 · 10^15` tak theek hai, isliye wahan total ko `BigInt` chahiye.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
houses (x w): 1 1, 2 1, 3 1, 100 10      ->  100 294
```

**Kyun ye example?** 100 wale ghar me 13 me se 10 log hain. Beech wala ghar, 2, un 10 logon me se har ek ko 98 metre chalaata: `1 + 0 + 1 + 980 = 982`. Point ko 100 par le jaana teen chhote gharon ko mehenga padta hai, par bade parivaar ka usse zyada bachata hai. **Wazan point ko kheenchte hain.**

```text
houses (x w): 0 5, 10 5                   ->  0 50
```

**Kyun ye example?** Dono sire 50 dete hain, aur beech ka koi bhi point bhi deta, agar ijaazat hoti. Statement sabse chhoti jagah maangta hai, 0. Jo solution bada sira chune, wo `10 50` print karta hai: sahi total, galat jagah.

```text
houses (x w): 4 1, 4 1, 6 1, 6 1          ->  4 4
```

**Kyun ye example?** Do ghar jagah 4 share karte hain aur do jagah 6. Baayen wali jagah par theek aadhe log hain, to 4 aur 6 total 4 ke saath barabar hain, aur hum 4 print karte hain. Share ki hui jagahon ko saath me ginna padta hai.

Pehle sample ko apna main example lete hain. Gharon ko jagah se sort karo aur logon ki chalti ginti rakho, index 0 se shuru karke:

```text
index:      0    1    2    3    4
position:   2    4    7    9   15
people:     3    2    4    1    1      W = 11
running:    3    5    9   10   11
2 * running >= 11 ?  no  no  yes  yes  yes
```

Pehli jagah jahan chalti ginti ka dugna `W` tak pahunchta hai wo 7 hai. Ab pakka karne ke liye har jagah haath se check karo:

```text
p = 2:  0 + 2*2 + 4*5 + 1*7 + 1*13 = 44
p = 4:  3*2 + 0 + 4*3 + 1*5 + 1*11 = 34
p = 7:  3*5 + 2*3 + 0 + 1*2 + 1*8  = 31
p = 9:  3*7 + 2*5 + 4*2 + 0 + 1*6  = 45
p = 15: 3*13 + 2*11 + 4*8 + 1*6 + 0 = 99
```

Totals neeche jaate hain, 7 par 31 tak pahunchte hain, aur phir upar jaate hain. Ye shape kismat nahi; yahi is samasya ki key baat hai.

Kuch observations:

- **Total pehle girta hai, phir badhta hai.** Koi aur local gaddha nahi.
- **Minimum wahan hai jahan logon ki chalti ginti aadhe ko paar karti hai.** 4 par 11 me se sirf 5 log point tak ya usse pehle hain, 7 par 11 me se 9.
- **Gharon ke beech ke faasle tay nahi karte ki kaunsa point sabse achha hai.** Ghar 15 ko 1000 par le jao: totals badal jaate hain, par 7 hi sabse achha rehta hai.

### Brute force

Pehla idea statement ke peeche chalta hai: har ghar wali jagah try karo aur paidal doori jodo.

```python
best = None
for p in xs:
    total = sum(w * abs(x - p) for x, w in zip(xs, ws))
    if best is None or (total, p) < best:
        best = (total, p)
```

Jodi `(total, p)` ko compare karne se chhota total rehta hai, aur barabari par chhoti jagah. Ye sahi aur seedha hai. Par ye `n` gharon ke `n` pass karta hai: `4 · 10^4` gharon ke liye `1.6 · 10^9` steps. Python me ye kai minute hai; C++ me bhi ek second se zyada.

Ise chhote tests ke referee ki tarah rakho.

Isse behtar kya hoga? Complexity ke dabbe:

- **`O(n log n)`**: jagah se sort karo, phir chalti ginti ke saath ek pass. Ye chalta hai, aur hum dekhenge kyun.
- **Expected `O(n)`**: quickselect, agar hum bata sakein ki pivot ki kaunsi side jawab rakhti hai. Wazan ke saath, hum bata sakte hain.

### Optimal

**Step 1: weighted median sabse achha kyun hai.** Alag-alag jagahon ko sort karo: `q1 < q2 < ... < qm`. Maano `L(j)` jagah `≤ qj` par rehne wale log hain, aur `W` sab log. Point ko `qj` se agli jagah `q(j+1)` par khiskao, `d = q(j+1) − qj` metre ka kadam. `qj` tak ya usse pehle ka har insaan ab `d` metre **zyada** chalta hai: ye `L(j)` log hain. `q(j+1)` par ya usse aage ka har insaan `d` metre **kam** chalta hai: ye `W − L(j)` log hain. To

```text
total(q(j+1)) - total(qj) = d * (L(j) - (W - L(j))) = d * (2 * L(j) - W)
```

Nishan padho:

- jab tak `2 · L(j) < W`, kadam total **ghatata** hai: daayen chalte raho;
- jab `2 · L(j) = W`, kadam **kuch nahi** badalta: `qj` aur `q(j+1)` barabar hain;
- jaise hi `2 · L(j) > W`, aage ka har kadam total **badhata** hai, kyunki `L` sirf badhta hai.

To total girta hai, shayad ek kadam ke liye sapaat rehta hai, phir badhta hai. Sabse chhoti behtareen jagah wo **pehli** `qj` hai jiske liye `2 · L(j) ≥ W`. Yahi **weighted median** hai. Niyam ne dooriyon `d` ko kabhi use nahi kiya, sirf unka nishan, isiliye gharon ke beech ke faasle maayne nahi rakhte.

> **Note:** Yahi tark sadak ke kisi bhi point ke liye chalta hai, sirf ghar wali jagahon ke liye nahi: do gharon ke beech total ek seedhi rekha hai, to poori sadak ka sabse achha point bhi kisi ghar par hai. Statement ki pabandi ka koi kharcha nahi.

**Step 2: sorted solution.** Gharon ko jagah se sort karo, chalti ginti ke saath chalo, pehli jagah par ruko jahan `2 · running ≥ W`. Share ki hui jagahon me dhyaan: test se pehle ek jagah ke saare ghar jodo, ya har jagah ke aakhri ghar par hi test karo. Niyam "pehla ghar jahan `2 · running ≥ W`" ke saath ye dono tarah chalta hai, kyunki us jagah ke saare gharon ki jagah ek hi hai. Ye `O(n log n)` hai, aur pass hota hai.

Share ki hui jagahon wale example `4 1, 4 1, 6 1, 6 1`, `W = 4` par, sort ke baad:

```text
house:      (4,1)  (4,1)  (6,1)  (6,1)
running:      1      2      3      4
2 * running >= 4 ?  no    yes    yes    yes
```

Aadhe tak pahunchne wala pehla ghar 4 par doosra ghar hai, to jawab 4 hai. Jagah 4 ke pehle ghar par test "no" kehta hai, par isse farak nahi padta: agle ghar ki jagah wahi hai aur wo "yes" kehta hai. 4 par total `1 · 2 + 1 · 2 = 4` hai, 6 jitna hi, aur 4 chhota hai.

**Step 3: weighted quickselect.** Hume ghar kram me nahi chahiye. Hume ek jagah chahiye, aur partition bata sakta hai ki wo pivot ki kis side hai. `acc` rakho: un saare gharon ke log jo **baayen** phenke ja chuke hain (wo sab hisse me bache har ghar se neeche hain). Hisse me se ek random jagah `v` chuno aur hisse ko jagah ke hisaab se teen tarah baanto. `wLess` (`v` se neeche ke log) aur `wEqual` (`v` par ke log) jodo. Phir:

```text
if 2 * (acc + wLess) >= W:            the answer is below v: keep the smaller part
elif 2 * (acc + wLess + wEqual) >= W: the answer is v
else:                                 acc += wLess + wEqual; keep the bigger part
```

Ye sahi kyun hai? `acc + wLess` poore gaon me `v` se **neeche** ki jagahon ke logon ki theek ginti hai, aur `acc + wLess + wEqual` `v` tak ya neeche ke logon ki. Agar pehla hi aadhe tak pahunch jaaye, to `v` se neeche ki koi jagah bhi aadhe tak pahunchti hai (`v` se neeche ki sabse badi jagah tak ya usse pehle theek `acc + wLess` log hain), to jawab `v` se neeche hai. Agar sirf doosra aadhe tak pahunche, to `v` hi wo pehli jagah hai jo pahunchti hai: jawab. Warna `v` bhi bahut pehle hai, aur jawab usse upar hai. Har case me jawab rakhe hisse ke andar rehta hai, aur `acc` us hisse se neeche ke logon ke barabar rehta hai.

Pseudocode:

```text
weightedMedian(xs, ws):
    W = sum of ws;  acc = 0;  lo = 0, hi = n - 1
    loop:
        v = xs[random index in lo..hi]
        three-way split of lo..hi by position (move xs and ws together)
        wLess = people in lo..lt-1;  wEqual = people in lt..gt
        if 2 * (acc + wLess) >= W:            hi = lt - 1
        elif 2 * (acc + wLess + wEqual) >= W: return v
        else:                                 acc += wLess + wEqual;  lo = gt + 1

totalWalk(xs, ws, p):
    return the sum of w * |x - p|   (64-bit)
```

Chalo main example par haath se chalate hain, `W = 11`. Pivots random hain; ye neeche wale dry run ka run hai:

```text
part: 2 9 4 15 7 (people 3 1 2 1 4), acc = 0
round 1: pivot 15. below 15: 3+1+2+4 = 10 people, at 15: 1
         2 * (0 + 10) = 20 >= 11: the answer is below 15. keep 2 9 4 7
round 2: pivot 7. below 7: 3+2 = 5, at 7: 4
         2 * (0 + 5) = 10 < 11, but 2 * (0 + 5 + 4) = 18 >= 11: the answer is 7
total: 3*5 + 1*2 + 2*3 + 1*8 + 4*0 = 31
```

Ab doosra sample ek bad-kismat pehle pivot ke saath, taaki `acc` kaam karta dikhe. Ghar `1 1, 2 1, 3 1, 100 10`, `W = 13`:

```text
round 1: pivot 2. below: 1 person, at 2: 1
         2 * (0 + 1) = 2 < 13; 2 * (0 + 1 + 1) = 4 < 13: the answer is above 2
         acc = 2, keep 3 100
round 2: pivot 3. below (in the part): 0, at 3: 1
         2 * (2 + 0) = 4 < 13; 2 * (2 + 0 + 1) = 6 < 13: above 3
         acc = 3, keep 100
round 3: pivot 100. below: 0, at 100: 10
         2 * (3 + 0) = 6 < 13; 2 * (3 + 0 + 10) = 26 >= 13: the answer is 100
```

**Kyun ye example?** Round 1 ke baad hisse me sirf `3` aur `100` hain, par niyam ko abhi bhi pata hona chahiye ki 2 log aur baayen rehte hain. `acc` ke bina round 2 `2 · 0` aur `2 · 1` ko 13 se milaata aur kabhi sahi faisla nahi kar paata. **`acc` hi rakhe hisse ko apne baayen padosi bhoolne deta hai, unka wazan khoye bina.**

Aur ek barabari, `0 5, 10 5`, `W = 10`: pivot 10 ke saath, usse neeche 5 log hain aur `2 · 5 = 10 ≥ 10`, to hum baayan hissa rakhte hain; phir pivot 0: neeche 0, us par 5, `2 · 5 = 10 ≥ 10`: jawab 0 hai. Pehle pivot 0 ho to bhi wahi: turant mil gaya. `≥` barabari ko **chhoti** jagah ki taraf bhejta hai.

Ye main example ke round 1 ka in-place version hai, jaise C++ aur Java code karta hai. Jagahen aur log **saath** chalte hain: do jagahon ka har swap unke logon ko bhi swap karta hai.

```text
start: lt = 0, i = 0, gt = 4     xs 2 9 4 15 7   ws 3 1 2 1 4   v = 15
xs[0] = 2  < 15: lt = 1, i = 1
xs[1] = 9  < 15: lt = 2, i = 2
xs[2] = 4  < 15: lt = 3, i = 3
xs[3] = 15 == 15: i = 4
xs[4] = 7  < 15: swap with xs[3]; lt = 4, i = 5   xs 2 9 4 7 15   ws 3 1 2 4 1
i > gt: below 15 is 0..3 (3+1+2+4 = 10 people), 15 is 4..4 (1 person)
```

**Ye tez kyun hai?** Wahi wajah jo seedhe quickselect ki. Random pivot 1/2 sambhavna se jagahon ke beech wale aadhe me girta hai, aur tab rakhe hisse me zyada se zyada 3/4 ghar hote hain. Wazan ise nahi badalte: pivot jagah se chuna jaata hai, aur hissa gharon se sikudta hai. Expected kaam: `n` ka chhota multiple, `4 · 10^4` gharon ke liye lagbhag `10^5` steps, plus total ke liye ek pass.

Ab galat mod.

Pehla aur sabse aam: **wazan anadekha karo** aur jagahon ka seedha median lo. Doosre sample par wo 2 hai, total 294 ki jagah 982. Seedha median tabhi jawab hai jab har ghar me utne hi log hon. **Seekh: 10 logon wala ghar ek jagah par 10 log hai; log gino, ghar nahi.**

Doosra: **median ki jagah average**. Learner ko yaad hai "sabse achha milne ka point average hai". Ek-ek insaan wale paanch ghar lo, jagah `0, 1, 2, 3, 100` par. Average `106 / 5 = 21.2` hai, aur uske sabse paas ka ghar 3 hai, total `3 + 2 + 1 + 0 + 97 = 103` ke saath. Median ghar 2 hai, total `2 + 1 + 0 + 1 + 98 = 102` ke saath. Ek door ka ghar average ko bahut door kheench leta hai, par median ko zyada se zyada ek ghar khiskata hai. Average dooriyon ke **squares** ka jod sabse kam karta hai. Seedhi dooriyon ke jod ke liye median hai. **Seekh: median `|x − p|` ko sabse kam karta hai, mean `(x − p)^2` ko.**

Teesra: **`≥` ki jagah `>`**. Code wahan rukta hai jahan `2 · running > W`. `0 5, 10 5` par chalti ginti 0 par theek 5 pahunchti hai, jo aadhe se zyada nahi, to code aage badhta hai aur 10 par rukta hai. Total 50 sahi hai, jagah galat. **Seekh: sapaat hisse par, "pehli baar aadhe tak pahunchna" baayan sira hai; "pehli baar aadha paar karna" daayan sira. Padho ki statement kaunsa maangta hai.**

Chautha: **32-bit sums**. Java me `int` ke saath, `10^5` logon wale `4 · 10^4` gharon ka `W` `4 · 10^9` hai, jo ghoom kar negative number ban jaata hai; tab `2 · cum ≥ W` bilkul pehle ghar par hi sach hai. Aur ek term `10^5 · 10^9 = 10^14` akele hi overflow karta hai. Test `0 100000, 1000000000 100000` par sahi total `10^14` hai, aur `int` `276447232` print karta hai.

Paanchva: **har ghar try karo**. Ye brute force hai, sahi aur `O(n^2)`: `4 · 10^4` gharon ke liye `1.6 · 10^9` steps.

Chhatha wo hai jiske baare me ye chapter hai: **fixed pivot**. Agar weighted quickselect hamesha hisse ka aakhri ghar pivot leta hai, to jis test me ghar badhti jagah ke kram me aate hain wo har pivot ko sabse badi jagah bana deta hai. Agar weighted median baayen ke paas hai, to har round ek ghar hatata hai: `O(n^2)`. Aur two-way split ko wahi dikkat hoti hai jab kai ghar ek jagah share karein. Hamare tests me badhte aur ghatte kram ki jagahen aur ek hi jagah par saare ghar hain. Random pivot, three-way split: dono phir se chahiye.

Ise ek chhote case par gino. Ek-ek insaan wale chhah ghar jagah `1 2 3 4 5 6` par, isi kram me diye gaye, `W = 6`, aur pivot hamesha hisse ka **aakhri** ghar:

```text
round 1: pivot 6. below: 5 people, 2 * 5 >= 6: keep 1..5     6 houses looked at
round 2: pivot 5. below: 4, 2 * 4 >= 6: keep 1..4            5 houses
round 3: pivot 4. below: 3, 2 * 3 >= 6: keep 1..3            4 houses
round 4: pivot 3. below: 2, 2 * 2 < 6; with 3: 2 * 3 >= 6: found 3    3 houses
looked at: 6 + 5 + 4 + 3 = 18
```

Har round ne ek ghar hataya. Badhte kram ke `4 · 10^4` gharon ke liye ye lagbhag `n^2 / 2 · 3 / 4 = 6 · 10^8` steps hai, sorted solution ka lagbhag hazaar guna aur random wale ka hazaaron guna.

Loop hamesha khatam kyun hota hai? Har round ya to lautata hai ya kam se kam pivot ka gharon ka block phenk deta hai, jo kabhi khaali nahi hota. Aur jawab kabhi phenka nahi jaata, jaisa upar dikhaya, to jab hissa kaafi chhota ho jaata hai to jawab ka apna block mil jaata hai.

Kitna stack? Bilkul nahi: loop sirf `lo`, `hi` aur `acc` khiskata hai. Upar ke bad-kismat pivots ke saath doosre sample par loop ki poori state ye hai:

```text
round   pivot   lo..hi   acc before   wLess   wEqual   decision
1       2       0..3     0            1       1        above: acc = 2, lo moves
2       3       2..3     2            0       1        above: acc = 3, lo moves
3       100     3..3     3            0       10       found: 100
```

## Code likho

Agar proof aur pseudocode ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `W` 64-bit jod hai? Haan.
- Kya har swap me jagahen aur log **saath** chalte hain? Haan.
- Kya pivot `lo..hi` se ek random jagah hai? Haan.
- Teeno test `acc + wLess` aur `acc + wLess + wEqual` use karte hain, `≥` ke saath. Haan.
- Bada hissa rakhne par kya hum `wLess + wEqual` ko `acc` me jodte hain? Haan; chhota hissa rakhne par `acc` wahi rehta hai.
- Kya total 64-bit jod hai (JavaScript me `BigInt`)? Haan.
- `weightedMedian` ek copy par kaam karta hai (ya baad me kram maayne nahi rakhta). Total gharon ke kram par nirbhar nahi, to bade hue arrays bhi sahi total dete hain.

[[code-tabs]]

Python reference rakhe hisse ke liye comprehensions se nayi lists banata hai, is chapter ki baaki samasyaon ki tarah, aur fixed seed use karta hai taaki dry run har baar ek jaisa rahe. C++, Java aur C me split in place hai; JavaScript total `BigInt` se nikaalta hai.

> **Note:** C++ me tum jodiyon `(x, w)` par `nth_element` bhi call kar sakte ho, par wo `k`-va ghar dhoondhta hai, wo ghar nahi jahan **wazan** aadha paar karta hai. Tumhe phir bhi hisson par ek loop chahiye hoga. Weighted version khud likhna hi maksad hai: quickselect har us niyam ke liye chalta hai jo pivot milne par bata de ki jawab kis side hai.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: weighted quickselect ke do rounds, phir ghar dar ghar judti paidal doori.

[[visual:weighted-median-dry-run]]

### Time complexity kya hai?

Weighted quickselect expected **`O(n)`** time leta hai: har round hisse me linear hai, aur hissa average me kam se kam har doosre round me 3/4 tak sikudta hai. Kul paidal doori ek aur `O(n)` pass hai. To time complexity expected **`O(n)`** hai, sorting ke `O(n log n)` aur har ghar try karne ke `O(n^2)` ke saamne.

```text
n          try every house       sort + running count      weighted quickselect
1000       10^6                  about 10^4                about 4 * 10^3
40000      1.6 * 10^9            about 6 * 10^5            about 1.6 * 10^5
```

### Space complexity kya hai?

Jagahon aur logon ki copy ke liye `O(n)`. Recursion nahi, to `O(1)` stack.

### Dilchasp observations

- Sabse achha point sirf gharon ke **kram** aur har ek ke **logon** par nirbhar hai, dooriyon par kabhi nahi. Door wale ghar ko aur door dhakelo: point wahi rehta hai.
- Point ke function ke roop me total **convex** hai: girta hai, ek hisse ke liye sapaat reh sakta hai, phir badhta hai. Isiliye ek paar karne wala point, "pehli baar chalti ginti aadhe tak pahunche", kaafi hai.
- Barabari par do padosi jagahon ke beech ka poora hissa behtareen hai. Statement ki "sabse chhoti jagah" uska baayan sira chunti hai, jo theek `≥` deta hai.
- Seedha median wahi weighted median hai jisme saare wazan 1 hon. `k`-va sabse chhota weighted median ka rishtedaar hai: "pehli jagah jahan chalti ginti `k` tak pahunche".
- Quickselect ko pivot se sirf ek cheez chahiye: ye batane ka tareeka ki jawab kis side hai. Yahan wo logon ki ginti ka `W / 2` se milaan hai. Kai samasyayen is pattern me fit hoti hain.
- Dono 64-bit jaal alag hain: `W` lagbhag `2 · 10^9` logon par 32 bits se overflow hota hai, aur ek akela term lagbhag `2 · 10^9` person-metres par.

### Aam galtiyan

- Wazan ke bina jagahon ka median lena.
- Weighted average lena: wo squared dooriyan sabse kam karta hai.
- `≥` ki jagah `>`: barabari ka bada sira.
- `W`, chalti ginti ya total 32 bits me.
- Partition me jagahen swap karna par log nahi.
- Bada hissa rakhne par `acc` bhoolna: tab ginti sirf hisse ko batati hai.
- Fixed pivot ya two-way split: sorted jagahon par ya ek jagah par kai gharon par `O(n^2)`.

Kisi bhi print kiye point `p` ko haath se check karne ka ek tez tareeka bhi hai: `p` se strictly neeche ke log aur `p` tak ya neeche ke log gino. Point theek tab sahi hai jab

```text
2 * (people below p) < W <= 2 * (people at or below p)
```

Pehle sample ke liye, `p = 7`: 5 log neeche, 9 us tak ya neeche, aur `10 < 11 ≤ 18`. Barabari `0 5, 10 5` aur `p = 0` ke liye: 0 neeche, 5 us tak ya neeche, aur `0 < 10 ≤ 10`. Point 10 baayen hisse me fail hota hai, `10 < 10` galat hai, aur theek isiliye wo sabse chhota nahi.

Fast solution par bharosa karne se pehle, use kai chhote random gaonon par brute force se milao, chhoti jagah ranges ke saath (taaki ghar jagahen share karein) aur "tie" shape ke saath (baayen theek aadhe log). Ye **stress test** `>` wala bug aur bhoola hua `acc` ek saath pakad leta hai.

### Edge cases jo hamare tests check karte hain

Ek ghar, do barabar parivaar (barabari), do ghar jahan bada parivaar jeetta hai, sabse badi jagah aur sabse bada parivaar, ek hi jagah par saare ghar, barabari ke saath share ki hui jagahen, jagah 0 par bada parivaar, jagah ke kram me nahi diya input, jagahen 0 aur `10^9`, aur `4 · 10^4` ghar jo random hain, sirf 5 jagahon par hain, do barabar aadhon me bante hain (barabari), badhte aur ghatte kram me hain, ek jagah par hain, jisme ek parivaar baaki sab se bada hai, aur aadhe 0 par aur aadhe `10^9` par sabse bade parivaaron ke saath, jahan total `2 · 10^18` tak pahunchta hai.

### Interview follow-ups

- "Ghar ek grid par hain, aur log galiyon me chalte hain (`|dx| + |dy|`)?" Dono dishayen azaad hain: `x` jagahon ka weighted median lo aur, alag se, `y` jagahon ka.
- "Point sadak par kahin bhi ho sakta hai?" Wahi jawab: do gharon ke beech total ek seedhi rekha hai, to ghar wali jagah hamesha behtareen me se ek hoti hai.
- "Do ration points, aur har insaan paas wale tak chalta hai?" Tab ghar ek baayen aur ek daayen group me bant jaate hain, har ek apne weighted median se. Sorted gharon par prefix sums ke saath har bantwara point try karo: `O(n log n)`. `k` points ke liye ye dynamic programming ki samasya ban jaati hai.
- "Log aate-jaate rehte hain, aur panchayat har badlaav ke baad sabse achha point poochhti hai?" Logon ki ginti jagahon par ek Fenwick tree me rakho aur wo point binary search karo jahan prefix aadhe tak pahunche: har sawaal par `O(log^2 n)` ya `O(log n)`. Wo baad ka chapter hai.
- "Kuch ghar khaali hain, `w = 0`?" Kuch nahi tootta. Khaali ghar chalti ginti me 0 jodta hai, to wo kabhi aadhe tak pahunchne wali pehli jagah nahi ho sakta: usse pehle wali jagah ki ginti wahi thi aur wo fail hui thi. Ek hi khaas case hai: jis gaon me har ghar khaali ho; tab har point ka kharcha 0 hai, aur sabse chhoti jagah jawab hai. Hamari constraints `w ≥ 1` kehti hain, to yahan ye nahi ho sakta, par interview me kehne layak hai.
- "Total ki jagah sabse badi paidal doori sabse kam karni ho?" Tab sabse achha point wo ghar hai jo dono siron ke gharon ke beech ke sabse paas ho, aur wazan bilkul maayne nahi rakhte.

**Seekh: kadam wale tark ne dikhaya ki total tab tak girta hai jab tak point ke peeche aadhe se kam log hain aur uske baad badhta hai, to jawab weighted median hai. Quickselect use expected linear time me dhoondh leta hai jaise hi hum kisi bhi pivot ke liye bata sakein ki jawab kis side hai: `acc` aur `W / 2` se do milaan theek yahi karte hain.**
