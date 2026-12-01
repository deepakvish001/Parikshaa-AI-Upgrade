## Samasya

**Students ek line me khade hain, heights `h[1..n]`, aage se peeche tak. Har round me har woh student jo apne theek aage wale student se strictly chhota hai, sab ek saath bahar jaate hain, aur line jud jaati hai. Un rounds ki ginti print karo jinme koi bahar jaata hai. Ek line me `10^5` students ho sakte hain.**

```text
Input              Output
1                  2
7
6 2 3 9 4 4 1
```

Round 1 me 2, pehla 4 aur 1 hat-te hain. Round 2 me 3 aur doosra 4 hat-te hain. Line `6 9` saaf hai, to jawab 2 hai.

## Samasya samjho

Seedhe code par mat koodo. Pehle ek system se samasya samjhoge to baad me galtiyan kam hongi.

> **Note:** Interview me code likhne se pehle sawaal poochho. "Rounds" wali problem me do sawaal sabse zaroori hain: "ek round ke andar kiski tulna kisse hoti hai?" aur "kitne rounds ho sakte hain?". Pehla sahi jawab tay karta hai; doosra tay karta hai ki seedha khel khelna kaafi tez hai ya nahi.

Statement ko uske **key hisson** me todte hain:

- Student tab bahar jaata hai jab woh **current** line me apne **theek aage** wale se **strictly chhota** ho. Aage ka sabse lamba nahi, shuru ka padosi nahi: is round ki shuruaat ka padosi.
- Ek round me jinhe bahar jaana hai, sab **ek hi pal me** jaate hain. Round ke beech koi aadhi badli hui line nahi dekhta.
- **Barabar heights ruk jaati hain.** 4 ke peeche 4 theek hai.
- Sabse aage wala student kabhi bahar nahi jaata: uske aage koi nahi.
- Hum woh rounds ginte hain jo **kam se kam ek student hataate hain**. Aakhri round jo kisi ko nahi hataata, gina nahi jaata.

"Ek hi pal" wala niyam hi aasaani se galat hota hai. `10 3 1 4` me round 1, 3 ko 10 se, 1 ko 3 se aur 4 ko 1 se milata hai. To 3 aur 1 saath me bahar jaate hain, aur 4 ruk jaata hai, bhale hi 3 aur 1 ke jaane ke baad 4, 10 ke peeche khada hoga. Woh tulna round 2 ka intezaar karti hai.

Koi logic likhne se pehle, function ka dhaancha likhte hain jise hum bharenge:

```python
def rounds_to_settle(h):
    # h: heights from the front to the back
    # return: the number of rounds that remove somebody
    ...
```

Andar kya hoga abhi nahi pata. Par itna pata hai ki input ek list hai aur output ek number, aur hamein stack ka shak hai, kyunki "mere aage sabse paas wala lamba student kaun hai?" ek previous-greater sawaal hai.

### Input ke baare me sawaal

- Students ki kitni lines? **`10^4` tak**, par saari lines milakar **zyada se zyada `10^5`** students.
- Kya ek line me ek hi student ho sakta hai? **Haan.** Jawab 0 hai.
- Heights kya hain? **1 se `10^6` tak ke integers.** Zero nahi, negative nahi. Sirf unka kram maayne rakhta hai, unka size kabhi nahi.
- Kya heights dohra sakti hain? **Haan**, aur barabar heights ka niyam maayne rakhta hai: barabar matlab ruko.
- Kya line kisi tarah sorted hai? **Nahi.**

> **Note:** Sawaal chhote hain, par har jawab hal badal sakta hai. "Kya heights dohra sakti hain?" hamare loop ki ek tulna tay karta hai: `<=` ya `<`. Wahi ek character galat hona is problem ka sabse aam bug hai.

### Tareeke ke baare me sawaal

- Kya hum seedha khel khel sakte hain? **Sahi hai, par pehle rounds gin lo.** Agar ek round sirf ek student hataye, to `10^5` students ki line ko `99999` rounds chahiye, aur har round poori line par chalta hai.
- Kya round ke andar students ka kram maayne rakhta hai? **Nahi.** Har koi us line se tulna karta hai jo round ki shuruaat me thi, to hum unhe kisi bhi kram me jaanch sakte hain. Yahi rounds ko "parallel" banata hai.
- Kya hamein jaanna hai ki kaun bahar gaya, ya sirf kitne rounds? **Sirf rounds ki ginti.** Ye ek mazboot ishaara hai: shayad hum har student ka round lines banaye bina nikaal sakte hain.

### Output ke baare me sawaal

- Sabse chhota jawab kya hai? **0**, jab heights aage se peeche kabhi nahi girti.
- Sabse bada jawab kya hai? Har gina gaya round kam se kam ek student hataata hai, aur aage wala kabhi nahi jaata, to zyada se zyada **`n − 1`** rounds hain. `10^5` students ke liye ye `99999` hai, jo `int` me aaraam se aata hai.
- Students ki har line ke liye ek number, input ke kram me.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
h = 3 1
round 1: 1 < 3, out               line 3
round 2: nothing                  answer 1
```

**Kyun ye example?** Ye sabse chhoti line hai jisme kuch hota hai: ek student, ek round.

```text
h = 5 3 3 3 3
round 1: first 3 < 5 out; the other 3s stand behind equal 3s    line 5 3 3 3
round 2: first 3 out                                            line 5 3 3
round 3: first 3 out                                            line 5 3
round 4: 3 out                                                  line 5
answer 4
```

**Kyun ye example?** Isme barabar heights ka niyam kaam karta dikhta hai. Barabar students saath me nahi jaate; woh **har round me ek** jaate hain, kyunki har ek ko uske aage wala barabar student bachata hai jab tak woh khud na chala jaaye.

```text
h = 10 1 2 3 4
round 1: 1 < 10 out (2 > 1, 3 > 2, 4 > 3 stay)    line 10 2 3 4
round 2: 2 out                                      line 10 3 4
round 3: 3 out                                      line 10 4
round 4: 4 out                                      line 10
answer 4
```

**Kyun ye example?** Khel khelne ke liye ye sabse buri shakal hai: ek lamba student aur uske peeche badhti hui line. Har round sirf ek student hataata hai, to `n` students ki line ko `n − 1` rounds chahiye.

```text
h = 6 2 3 9 4 4 1
round 1: 2 < 6, first 4 < 9, 1 < 4 out; 3 > 2 and 4 = 4 stay    line 6 3 9 4
round 2: 3 < 6, 4 < 9 out                                        line 6 9
answer 2
```

**Kyun ye example?** Ye pehla sample hai aur sab kuch milata hai: kai students ek saath jaate hain, ek student ko aage wale ka intezaar karna padta hai (3, 2 ka intezaar karta hai), aur ek barabar jodi (do 4).

Jo dikha use likh lete hain:

- Jis student ke **aage koi strictly lamba nahi**, woh kabhi bahar nahi jaata. Uske aage jo bhi khada ho, kabhi lamba nahi hota.
- Jis student ke aage kahin ek strictly lamba student hai, woh kisi round me **zaroor** bahar jaata hai. Kyun, ye aage dekhenge.
- Ek round me kai students, line me door-door, ek saath bahar ja sakte hain. To rounds **parallel** chalte hain: jawab intezaar ki sabse lambi chain ke baare me hai, kitne students jaate hain uske baare me nahi.
- Poori line ka jawab kisi bhi student ka sabse bada round number hai.

### Brute force

Statement ek khel batata hai, to sabse seedha hal use khelna hai. Har round me line par ek baar chalo, aage wale student ko aur har us student ko rakho jo (current line me) theek aage wale se chhota nahi hai, aur agli line banao. Jab koi round sabko rakh le, ruk jao.

```python
def rounds_to_settle(h):
    rounds = 0
    while True:
        keep = [h[0]] + [h[i] for i in range(1, len(h)) if not h[i] < h[i - 1]]
        if len(keep) == len(h):
            return rounds
        h = keep
        rounds += 1
```

Dhyan do ki tulna `h[i] < h[i - 1]` **purani** list `h` use karti hai, `keep` nahi. Yahi "sab ek hi pal me" wala niyam hai: round ka har student us line se tulna karta hai jo round ki shuruaat me thi.

Har round `O(n)` ka hai. Kitne rounds? `10 1 2 3 4` jaisi lines me `n − 1`. To brute force worst case me **`O(n^2)`** hai: `10^5` students ke liye lagbhag `10^10 / 2` kadam. Bahut dheema. Hamare anti tests ki shakal bilkul yahi hai.

Brute force phir bhi kaam ka hai. Ye chhota hai aur saaf sahi hai, to chhoti lines par tez hal ko jaanchne ke liye hum ise use karte hain.

Isse tez kya ho sakta hai? Aam dabbe dekhte hain:

- `O(n log n)`: sorting, ya heap. Sorting line ka kram tod deti hai, aur yahan kram hi sab kuch hai, to sorting madad nahi karti.
- `O(n)` set ya dictionary ke saath: hum value se kuch dhoondhte hi nahi, to ye bhi madad nahi karte.
- `O(n)` **stack** ke saath: aage se peeche tak ek walk, jisme har student ek baar push aur ek baar pop hota hai. Ye dabba "aage sabse paas ka lamba (ya chhota) student" wali problems par baithta hai, aur hamara niyam theek aage wale student ke baare me hi hai.

> **Note:** Abhi tay mat karo kaunsa observation kaam aayega; sab likh lo. Yahan kaam ka doosra hai: student sirf aage ke kisi strictly lambe student ki wajah se jaata hai. Stack wahi auzaar hai jo us student ko dhoondhta hai.

### Optimal

Hamein har student ka round seedha chahiye, khel khele bina. Ise `round(x)` kahte hain, aur jo student kabhi nahi jaata uske liye `round(x) = 0`.

Ek student `x` lo jiske aage kahin ek strictly lamba student hai. Maan lo `p`, `x` ke aage aisa **sabse paas** wala student hai. `p` aur `x` ke strictly beech ka har student **`x` se lamba nahi hai**, kyunki `p` sabse paas wala strictly lamba hai.

**Daawa:** `round(x) = 1 + max(round(y) for y between p and x)`, aur kuch na ho to max 0.

`6 2 3 9 4 4 1` par jaanchte hain. 3 ke liye `p = 6`, beech me sirf 2 hai jiska round 1 hai, to `round(3) = 2`. Doosre 4 ke liye `p = 9`, beech me pehla 4 round 1 ke saath, to 2. 1 ke liye `p` doosra 4 hai, beech me kuch nahi, to 1. 9 ke aage koi lamba nahi: 0. Sabse bada 2 hai. Sahi.

Daawa sach kyun hai? Do hisse.

**`x` round `m + 1` se pehle nahi jaata**, jahan `m` woh max hai. Har round `j ≤ m` ki shuruaat me `p` aur `x` ke beech ka kam se kam ek student abhi line me hai (jiska round `m` hai woh round `m` me hi jaata hai). `x` ke theek aage wala sabse paas khada student hai, to woh inhi beech walon me se ek hai, aur woh `x` se lamba nahi. To `x` ruk jaata hai.

**`x` round `m + 1` me jaata hai.** Us round ki shuruaat me `p` aur `x` ke beech sab ja chuke hain. Maan lo `y` ab `x` ke theek aage wala student hai. Agar `y = p`, to `y` lamba hai aur `x` jaata hai. Agar `p` pehle hi ja chuka hai, to jab `p` gaya tha, `p` ke theek aage wala `p` se lamba tha, yaani `x` se lamba. Agar woh bhi ja chuka hai, to uske theek aage wala aur bhi lamba tha, aur aise hi aage. Is chain ko aage ki taraf follow karo: ye sirf kisi khade student par khatam ho sakti hai, aur iski har height `x` se badi hai. Woh student khaali jagah ke aage pehla khada student hai, yaani `y`. To `y`, `x` se lamba hai, aur `x` jaata hai.

> **Note:** "Students parallel me jaate hain" isi wajah se formula **max** use karta hai, **sum** ya **count** nahi. Jab kisi problem me rounds hon jinme kai cheezein ek saath hoti hain, un cheezon par max dhoondho jinka intezaar karna hai.

**Galat raasta.** Pehla andaaza jo bahut log lagaate hain: "`x`, `p` aur `x` ke beech ke har student ka intezaar karta hai, to `round(x)` unke beech ke students ki ginti plus 1 hai". `10 1 2 3 4` par ye chal jaata hai: 4 ke liye beech me teen students, round 4. **Lekin `10 3 1 4` par ye galat hai.** 4 ke liye `p = 10`, beech me do students (3 aur 1), to andaaza round 3 kehta hai. Khel khelo: round 1 me 3 aur 1 saath hat-te hain, round 2 me 4. Jawab 2 hai. Beech ke students parallel me jaate hain, ek ke baad ek nahi. **Seekh: parallel process me intezaar ka samay sabse lambi chain hai, jin cheezon ka intezaar hai unki ginti nahi.**

Ab aage se peeche tak har `x` ke liye do cheezein chahiye: aage ka sabse paas strictly lamba student `p`, aur `p` aur `x` ke beech ke students me sabse bada round. `p` dhoondhna is chapter ka "previous greater" sawaal hai, aur stack uska jawab deta hai. Hairaani ki baat ye hai ki wahi stack max bhi deta hai.

Aage se chalo. Students ka ek stack rakho, har ek ke saath uska round. Naye student `x` ke liye:

1. `r = 0` se shuru karo.
2. Jab tak stack ka top **`x` se lamba nahi** (height `≤ x`), `r = max(r, round of top)` lo aur use pop karo.
3. Agar ab stack khaali hai, aage koi lamba nahi: `round(x) = 0`. Warna top `p` hai, aur `round(x) = r + 1`.
4. `x` ko uske round ke saath push karo.

Stack par heights neeche se upar strictly girti hain, kyunki har push se pehle jo lamba nahi sab pop ho jaata hai.

**Pop hue** students ka max, `p` aur `x` ke beech ke **saare** students ke max ke barabar kyun hai? Beech ke kuch students pehle hi pop ho chuke the, kisi baad wale student `z` (jo abhi bhi `p` aur `x` ke beech hai) ke dwara jo chhota nahi tha. Us `z` ke aage `p` ek lamba student hai, to `round(z) = 1 + max(...)` usne jinhe pop kiya un sabke round se **bada** hai. Aur `z` khud ya to abhi stack par hai, ya kisi aur bade round wale ne use pop kiya. To `p` aur `x` ke beech sabse bade round wala student hamesha stack par hota hai jab `x` aata hai, aur hamara loop use dekh leta hai.

Ye raha `6 2 3 9 4 4 1` par walk. Stack neeche se upar `height(round)` ki tarah likha hai.

```text
x   popped (rounds)     r   stack empty?   round(x)   stack after
6   -                   0   yes            0          6(0)
2   -                   0   no, top 6      1          6(0) 2(1)
3   2(1)                1   no, top 6      2          6(0) 3(2)
9   3(2), 6(0)          2   yes            0          9(0)
4   -                   0   no, top 9      1          9(0) 4(1)
4   4(1)                1   no, top 9      2          9(0) 4(2)
1   -                   0   no, top 4      1          9(0) 4(2) 1(1)
largest round = 2
```

Doosre 4 ko dekho. Woh pehle 4 ko pop karta hai kyunki `4 <= 4`: aage ka barabar student `x` ko rokta nahi, sirf `x` ko intezaar karata hai. Agar hum sirf strictly chhote students pop karte, to pehla 4 top par rehta, loop use `p` maan leta, aur doosre 4 ko round `0 + 1 = 1` milta. Par asli khel me woh round 2 me jaata hai. **Tulna `<=` hi honi chahiye.**

9 ko bhi dekho. Woh sab pop kar deta hai, stack khaali ho jaata hai, aur uska round 0 hai, `2 + 1` nahi. Jis student ke aage koi lamba nahi woh kabhi nahi jaata, chahe usne kitne bhi students pop kiye hon.

Chalo un do chhote examples ko bhi chalaate hain jinhone dikkat di thi, taaki stack ke andar barabar wala niyam aur parallel wala niyam dikhe.

```text
h = 5 3 3 3 3
x   popped (rounds)   r   round(x)   stack after
5   -                 0   0          5(0)
3   -                 0   1          5(0) 3(1)
3   3(1)              1   2          5(0) 3(2)
3   3(2)              2   3          5(0) 3(3)
3   3(3)              3   4          5(0) 3(4)
largest round = 4

h = 10 3 1 4
x   popped (rounds)   r   round(x)   stack after
10  -                 0   0          10(0)
3   -                 0   1          10(0) 3(1)
1   -                 0   1          10(0) 3(1) 1(1)
4   1(1), 3(1)        1   2          10(0) 4(2)
largest round = 2
```

Pehle walk me har 3 apne aage wale 3 ko pop karta hai aur ek round jodta hai: barabar students ek queue banate hain, har round me ek jaata hai. Doosre walk me 4 do students pop karta hai, 1 aur 3, dono round 1 ke saath. Loop unke rounds ka **max**, 1, rakhta hai, unki ginti, 2, nahi. To `round(4) = 2`, jo khel bhi deta hai. Upar wala galat andaaza 3 kehta.

Ek aur case dekhne layak hai: `p` khud `x` se pehle ja sakta hai. `10 3 1 2` me 2 ke aage sabse paas lamba student 3 hai, aur 3 round 1 me jaata hai, to round 1 ke baad 2 sach me 10 ke peeche khada hota hai. Hamare daawe ko farak nahi padta: woh kehta hai 2 apne aur 3 ke beech ke students ka intezaar karta hai, aur phir jaata hai. `p` abhi bhi hai ya aage ka koi aur lamba student uski jagah aa gaya, isse round nahi badalta, jaisa chain wale tark ne dikhaya.

Pseudocode:

```text
best = 0
stack = empty                       # pairs (height, round), heights strictly falling
for x in h, front to back:
    r = 0
    while stack not empty and top.height <= x:
        r = max(r, top.round)
        pop
    if stack empty: r = 0 else: r = r + 1
    push (x, r)
    best = max(best, r)
return best
```

Har student ek baar push aur zyada se zyada ek baar pop hota hai, to poora walk **`O(n)`** hai, heights chahe jaisi hon.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har naye student ke liye `r` 0 par reset hota hai? Haan, loop ke shuru me.
- Kya pop loop `<=` use karta hai, taaki barabar heights pop hon? Haan.
- Kya loop pop **karne se pehle** pop hone wale ka round max me leta hai? Haan, pehle round padho, phir pop.
- Loop ke baad, kya khaali stack round 0 banta hai, `r + 1` nahi? Haan.
- Kya jawab saare students ka sabse bada round hai, 0 se shuru? Haan.
- Kya students ki lines ke beech stack saaf hota hai? Haan: hamare code me `roundsToSettle` ki har call naya stack banati hai.
- Kya har line ke liye hum `n` aur phir theek `n` heights padhte hain? Haan.

Hum pairs ke stack ki jagah do parallel arrays rakhte hain, heights ke liye `st_h` aur rounds ke liye `st_r`. Idea wahi hai, aur Java aur C me iska matlab hai `top` index ke saath saade `int[]` arrays, jaise lesson me.

[[code-tabs]]

Code chhota hai: ek loop, ek andar ka loop. Asli kaam daawe me tha, aur is baat me ki stack sahi max kyun rakhta hai.

> **Note:** C++ aur Java me stack ko kabhi `n` se zyada cells nahi chahiye, to hum use ek baar `int[n]` bana kar `top` index chala sakte hain. Isse list badhani nahi padti, aur yahi lesson ka "int[] stack with top" hai.

## Jaancho aur seekho

Pehle sample par code ko chalta dekho: har pop, ab tak ke max round ke saath, aur har student ko mila round.

[[visual:step-out-rounds-dry-run]]

### Time complexity kya hai?

Har student ek baar push aur zyada se zyada ek baar pop hota hai. Andar ka `while` loop ek student ke liye kai baar chal sakta hai, par poori line par kul milakar zyada se zyada `n` baar chalta hai. To Time complexity har line ke liye **`O(n)`** hai aur poore input ke liye `O(10^5)`.

```text
method                    one line of 10^5 students
play the rounds           up to about 5 * 10^9 steps (ramp line)
stack of rounds           about 2 * 10^5 steps
```

### Space complexity kya hai?

`O(n)`: stack har student ko rakh sakta hai, jaise girti line `9 8 7 6 ...` me jahan koi kabhi pop nahi hota.

### Dilchasp observations

- Jawab sirf heights ke kram par nirbhar hai, unki values par nahi. `6 2 3 9` aur `60 20 30 90` same rounds dete hain.
- Girti line `9 8 7 ...` **ek** round me khatam hoti hai: aage wale ke alawa har koi apne padosi se strictly chhota hai. Badhti line **zero** rounds me khatam hoti hai. Sabse dheemi lines hain ek lamba student aur uske peeche lambi badhti line, ya ek lambe student ke peeche barabar heights ki lambi line.
- Stack ek pass me do jawab deta hai: sabse paas ka strictly lamba student `p` (pop ke baad top) aur sabse lamba intezaar (pop hue rounds ka max). Har stack entry ke saath ek extra number rakhna monotonic stack se zyada kaam lene ka aam tareeka hai.
- Stack jin students ko pop karta hai woh "khatam" nahi hote: woh apne round me hi jaate hain. Stack unhe sirf isliye bhool jaata hai kyunki ek baad wala, chhota nahi, student ab unke aur peeche walon ke beech khada hai. Peeche wale ko us baad wale student ka kam se kam utna hi intezaar karna padega.
- Daawe ka saboot ek chain use karta hai: jo student gaya woh us waqt aage wale se chhota tha, jo apne aage wale se chhota tha, aur aise hi. Yahi chain batati hai ki aage wala student aur har "prefix maximum" student kabhi kyun nahi jaata.

### Aam galtiyan

- Sirf strictly chhote students pop karna (`<=` ki jagah `<`). Tab barabar students lambe `p` jaise dikhte hain, aur `5 3 3 3 3` jaisi line 4 ki jagah 1 print karti hai.
- Hamesha `r + 1` lena, stack khaali hone par bhi. Tab jis student ke aage koi lamba nahi use bhi round mil jaata hai, aur `1 2` jaisi badhti line 0 ki jagah 1 print karti hai.
- `p` aur `x` ke beech ke students ginna, unke rounds ka max lene ki jagah. `10 3 1 4` 2 ki jagah 3 print karta hai.
- Simulate karte waqt usi round ke andar hatane ke baad wali line se tulna karna. `10 3 1 4` me ye 4 ko bhi round 1 me hata dega, kyunki 3 aur 1 ke jaane ke baad woh 10 ke peeche khada hai.
- Rounds khelna: sahi, par ramp line par `O(n^2)`, lagbhag `5 · 10^9` kadam.
- Students ki har line ke liye naya stack shuru karna bhool jaana.

Kitna bharosa kar sakte hain? Daawe ka saboot hai, par code me phir bhi chook ho sakti hai. Ek sasta **stress test** use pakadta hai: 10 tak students ki hazaaron random lines banao, heights 1 se 3 tak (chhoti heights se bahut barabar values aati hain), har ek par brute force aur stack chalao, aur milao. Heights 1 se 3 tak zaroori hain: badi random heights me barabar values lagbhag kabhi nahi aati, aur `<` wala bug bach jaata. Hamare `random_small` tests isi tarah bane hain.

### Hamare tests kaunse edge cases jaanchte hain

Ek student, do students dono kram me, saari heights barabar, badhti aur girti lines, lambe student ke peeche barabar heights ki line (har round me ek), do barabar lambe students aur unke peeche badhti lines, barabar lambe students ke beech chhote students, ek student jo kai doosron ka intezaar karta hai, heights 1 aur `10^6`, `10^4` chhoti lines, aur `10^5` students ki lines jahan rounds khelne ko `99999` rounds chahiye aur time khatam ho jaata hai.

### Interview follow-ups

- "Har student kis round me jaata hai, print karo." Stack har student ka `round(x)` pehle se nikaalta hai; sirf max rakhne ki jagah use ek array me rakh lo.
- "Agar student tab jaaye jab woh aage wale se **chhota ya barabar** ho?" Tab barabar heights bhi jaati hain, to sirf strictly chhote students pop karo (`<`), aur barabar wala example `5 3 3 3 3` 1 round me khatam hota hai.
- "Agar students tab jaayein jab woh aage wale se strictly **lambe** hon?" Har tulna ulti kar do: stack heights strictly badhti rakhta hai, aur sabse paas ka strictly chhota student `p` ka kaam karta hai.
- "Sabse aakhir me kaun sa student jaata hai?" Koi bhi student jiska round jawab ke barabar hai. Kai students ye share kar sakte hain: `6 2 3 9 4 4 1` me 3 aur doosra 4 dono round 2 me jaate hain. Agar pehla chahiye to `best` ke saath index bhi rakho.
- "Aakhir me kitne students bachte hain?" Theek woh students jinka round 0 hai: jinke aage koi strictly lamba nahi. Ye "prefix maximum" students (barabar walon ko milakar) ki ginti hai, jo bina stack ke bhi ek pass me milti hai.
- "Khel ke baad warden peeche ek naya student jodta hai, baar-baar. Har naye student ke baad jawab do." Stack walk pehle se aage se peeche ek-ek student par chalta hai, to har naya student usi loop ka ek aur kadam hai: jawab chalta hua `best` hai. Naya student aage walon ke round kabhi nahi badalta, kyunki niyam sirf aage dekhta hai.

**Reflection naye idea ko purane se jodta hai: lesson ke previous greater element ne har student ka aage sabse paas lamba padosi dhoondha, aur har stack entry par ek extra number, round, rakhne se rounds ka dheema khel ek pass ban gaya, kyunki `p` aur `x` ke beech ke students parallel me jaate hain aur sirf unka sabse lamba intezaar maayne rakhta hai.**
