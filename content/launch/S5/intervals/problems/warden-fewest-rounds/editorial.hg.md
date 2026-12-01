## Samasya

**Har student closed interval `[l, r]` ke dauraan study hall me hai. Minute `x` par ek round har us student ko sign karta hai jiske liye `l ≤ x ≤ r`. Kam se kam kitne rounds har student ko sign karte hain, ye print karo.**

```text
Input        Output
2            3
5            2
2 6
1 3
8 10
5 9
4 4
3
1 5
2 3
4 6
```

Pehli shaam minute 3, 4 aur 9 ke rounds sabko sign karte hain: minute 3 `1 3` aur `2 6` ko pakadta hai, minute 4 `4 4` ko, minute 9 `5 9` aur `8 10` ko. Do rounds kaafi nahi, kyunki `1 3`, `4 4` aur `8 10` me jode-jode koi minute common nahi. Doosri shaam 3 aur 6 ke rounds kaafi hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Is samasya me poochho: "jo student theek round wale minute par aata hai, kya uska sign hota hai?" Statement kehta hai haan: dono ends shaamil hain. Wahi ek jawab tumhare code me `<` ya `<=` tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har student ek **closed** interval `[l, r]` hai: minute `l` aur minute `r` dono ginte hain.
- Ek **round** ek minute `x` hai. Ye `x` par maujood **har** student ko sign karta hai.
- Rounds ke minute hum chunte hain; hume **kam se kam rounds** chahiye.
- Har student ka **kam se kam ek baar** sign hona chahiye. Do baar sign hona theek hai.
- Har shaam ke liye hum **ek number** print karte hain: ginti, minute nahi.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def fewest_rounds(students):
    # students: a list of (l, r), in any order; both ends included
    # return: the fewest minutes x such that every student has l <= x <= r for some x
    ...
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki ye ek shaam leta hai aur ek ginti lautata hai.

### Input ke baare me sawaal

- Kya kisi shaam koi student na ho, aisa ho sakta hai? **Nahi**, `n ≥ 1`.
- Kya `l` `r` ke barabar ho sakta hai? **Haan**, student sirf ek minute ruk sakta hai.
- Kya students sorted hain? **Nahi.**
- Kya do students ka rukna bilkul same ho sakta hai? **Haan.**
- Minute kitne bade hain? **1 se `10^9` tak.**
- Kitne students? **Saari shaamon me milakar `3 · 10^4` tak.**

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Nahi**, kam se kam ek student hai.
- Kya jawab `n` ho sakta hai? **Haan**, jab koi do rukne ek minute share nahi karte.
- Kya jawab unique hai? **Ginti** unique hai; rounds ke minute nahi, isliye hum sirf ginti print karte hain.

> **Note:** "Kam se kam" shabd par dhyaan do. Jo problem saare sambhav chunaavon me sabse chhoti ginti maangta hai, wo lagta hai ki chunaavon par search maangta hai. Search likhne se pehle hamesha poochho ki kya koi simple niyam har kadam par sabse achha chunaav karta hai. Yahi **greedy** tareeke ka idea hai.

Ab hume input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
1 student:  3 7          ->  1
```

**Kyun ye example?** Ye sabse chhota case hai. 3 se 7 tak ka koi bhi minute chalta hai, to ek round kaafi hai.

```text
2 students:  1 3 | 3 5    ->  1
```

**Kyun ye example?** Dono rukne theek ek minute, minute 3, share karte hain, kyunki dono ends shaamil hain. Minute 3 par ek round dono ko sign karta hai. Jo code ends ko open maanta hai wo 2 jawab dega.

```text
3 students:  1 10 | 2 3 | 8 9    ->  2
```

**Kyun ye example?** Ek lamba rukna dono chhote rukno ko dhakta hai, par chhote rukno me koi minute common nahi. Lamba rukna kuch tay nahi karta; **chhote** rukne karte hain. Jo bhi tareeka lambe rukne ko minute chunne dega, wo yahan galat hoga.

Haath se chalane ke liye hum pehla sample lenge: usme ek minute ka rukna hai, chain me overlap karne wale rukne hain, aur teen aise rukne hain jinhe alag rounds chahiye.

Kuch observations:

- Ek round ko hamesha **right** ki taraf, kisi rukne ke end tak, khiska sakte hain bina koi signed student khoye, jab tak wo apne sign kiye students me sabse chhote `r` ko paar na kare.
- To hum maan sakte hain ki har round kisi student ke `r` par hota hai.
- Jo student **sabse pehle jaata hai** wo sabse zaroori hai: agar uske `r` se pehle koi nahi gaya, to wo chhoot jaayega.

### Brute force

Chalo index 0 se shuru karke dheemi soch se sochte hain. Upar wale observation se, ek aisa best jawab hai jisme har round kisi student ke `l` ya `r` par hai. To zyada se zyada `2n` kaam ke minute hain. Hum 1 minute ke saare sets aazma sakte hain, phir 2 minute ke saare sets, aur aage, aur jo pehla set sabko sign kare wahan ruk jaayein.

Pehli shaam ke kaam ke minute `1, 2, 3, 4, 5, 6, 8, 9, 10` hain. Koi ek minute saare 5 students ko sign nahi karta. Koi jodi bhi nahi: `1 3` ko 1 se 3 tak ka minute chahiye, `4 4` ko minute 4, aur `8 10` ko 8 se 10 tak ka minute, aur ye teen ranges nahi milti. Set `{3, 4, 9}` chalta hai, to jawab 3 hai.

```python
cand = sorted(set(all l and all r))
for k in 1, 2, 3, ...:
    for each set of k minutes from cand:
        if every student has some minute in the set inside [l, r]:
            return k
```

Ye sahi hai, aur bahut chhote tests ke liye achha checker hai. Par `2n` me se `k` minute ke sets ki ginti visfot ki tarah badhti hai. 30 students aur jawab 10 ke saath ye pehle hi lagbhag `3 · 10^13` sets hain. Hume kahin zyada samajhdaar tareeka chahiye.

Kaunse tez dabbe ka nishana le sakte hain?

- `O(n log n)`: **sorting**, aur phir ek pass.
- `O(n)`: ek pass, par students unsorted aate hain, to shayad sort chahiye hi.

Chalo aisa niyam dhoondhte hain jisse ek pass har round tay kar de.

### Optimal

Us student ko dekho jo **sabse pehle jaata hai**, jiska `r` sabse chhota hai. Koi round use sign karega, to kisi minute `x ≤ r` par ek round hota hai. Pehla round kahan ho?

Use **jitna ho sake utna der se** rakho: khud minute `r` par. Kisi pehle wale minute `x < r` par round un students ko sign karta hai jo `x` par maujood hain; unme se har ek `r` par bhi maujood hai, kyunki wo sab `x` tak aa chuke the (to `l ≤ x < r`) aur koi `r` se pehle nahi jaata (ye sabse chhota end hai). To round ko `r` par khiskaane se koi nahi chhootta aur `x` aur `r` ke beech aane wale aur students bhi pakde ja sakte hain. Ye **exchange argument** hai: kisi bhi best jawab ko aisa banaya ja sakta hai jisme pehla round sabse chhote end par ho, aur wo phir bhi best jawab rahe.

Ab `l ≤ r` wala har student us round se sign ho gaya. Unhe bhool jaao, aur bache students ke saath wahi niyam dohraao. Code me ye ek hi pass ban jaata hai:

1. Students ko `r` se sort karo.
2. `last` rakho, sabse naye round ka minute (shuru me 0: abhi koi round nahi).
3. Har student ke liye: agar `l ≤ last`, to wo sabse naye round par maujood tha, to sign ho gaya. Warna uske `r` par naya round karo: `last = r`, aur gino.

Sirf **sabse naye** round ko jaanchna kaafi kyun hai? Jis student ko hum dekhte hain uska `r ≥ last` hai, kyunki hum `r` ke order me chalte hain. Agar wo kisi pehle wale round, minute `x < last`, par maujood tha, to `l ≤ x < last`, to `l ≤ last` bhi sahi hai, aur kyunki `last ≤ r`, wo `last` par bhi maujood hai. To "kisi round par maujood" aur "sabse naye round par maujood" ek hi baat hai.

Chalo index 0 se haath se chalaate hain. `r` se sort karne par pehli shaam `1 3 | 4 4 | 2 6 | 5 9 | 8 10` hai:

```text
student   test (l <= last?)   action              last  rounds
1 3       1 <= 0? no          round at 3          3     1
4 4       4 <= 3? no          round at 4          4     2
2 6       2 <= 4? yes         seen at minute 4    4     2
5 9       5 <= 4? no          round at 9          9     3
8 10      8 <= 9? yes         seen at minute 9    9     3
```

Teen rounds: 3, 4 aur 9 par. Teesri row dekho. Student `2 6` minute 3 aur 4 dono par maujood tha. Hum sirf sabse naya round, minute 4, jaanchte hain, aur wo kaafi hai.

Doosri shaam, `r` se sort karne par, `2 3 | 1 5 | 4 6` hai:

```text
student   test (l <= last?)   action              last  rounds
2 3       2 <= 0? no          round at 3          3     1
1 5       1 <= 3? yes         seen at minute 3    3     1
4 6       4 <= 3? no          round at 6          6     2
```

Do rounds.

```python
def fewest_rounds(students):
    students.sort(key=lambda s: s[1])
    last = 0
    rounds = 0
    for l, r in students:
        if l <= last:
            continue
        last = r
        rounds += 1
    return rounds
```

> **Note:** Test `l <= last` hai kyunki ends **closed** hain. Jo student minute 3 par aata hai wo minute 3 par hall me hai, to minute 3 ka round use sign karta hai. Agar rukne half-open `[l, r)` hote, to student ko round se strictly pehle aana padta, aur round khud `r - 1` par hota. Kisi doosre problem se greedy copy karne se pehle hamesha dobara padho ki kaunse ends ginte hain.

Ab kuch galat raaste dekhte hain, kyunki har ek wo galti hai jo seekhne wale sach me karte hain.

**Galat raasta 1: `r` nahi, `l` se sort.** Start se sort karna merge wali aadat hai. Ise teesre example, `1 10 | 2 3 | 8 9`, par aazmao. `l` se sort karne par pehla student `1 10` hai, to pehla round minute 10 par jaata hai. Phir `2 3` me `2 <= 10` hai aur use dekha hua maan liya jaata hai, par minute 10 par wo student kab ka ja chuka. Code 1 jawab deta hai; sach 2 hai. **Seekh: jo student sabse pehle jaata hai wo deadline tay karta hai, to end se sort karo.**

**Galat raasta 2: `l <= last` ki jagah `l < last`.** Example `1 3 | 3 5` par ye pehle student ke liye 3 par round karta hai aur phir sochta hai ki `3 < 3` galat hai, to doosre student ko naya round chahiye. Jawab 2 ho jaata hai, par minute 3 par ek round dono ko sign karta hai. **Seekh: closed ends me "theek round par aaya" ko maujood gina jaata hai.**

**Galat raasta 3: overlap karne wale rukno ke groups gino.** Ye kareeb lagta hai: "jo students overlap karte hain wo round share kar sakte hain". Par overlap chain wali property nahi hai. Pehli shaam me `1 3`, `2 6`, `5 9` aur `8 10` overlaps ki ek chain banate hain, aur `4 4` bhi usme jud jaata hai, to ye tareeka 1 jawab deta hai. Koi ek minute `1 3` aur `8 10` dono ke andar nahi hai. **Seekh: "har padosi agle se overlap karta hai" "sab ek minute share karte hain" se kamzor baat hai.**

**Galat raasta 4: round ko pehle rukne ke beech me rakho.** Kuch seekhne wale "surakshit" rehne ke liye `(l + r) / 2` chunte hain. Ye surakshit nahi; jaldi hai. `r` se pehle ka har minute sirf un students ko kho sakta hai jo baad me aate. **Seekh: greedy-by-end problems me sabse accha pal wo sabse der wala pal hai jo abhi bhi chalta hai.**

Ye dekhne ka ek doosra, bahut chhota tareeka bhi hai ki greedy ko haraaya nahi ja sakta. Un students ko dekho jinhone round **shuru** kiya: pehli shaam me `1 3`, `4 4` aur `5 9`. Har ek pichhle round ke baad aaya, to inme se koi do ek minute share nahi karte: `1 3` 3 par khatam hota hai, `4 4` 4 par shuru hota hai, aur `5 9` minute 4 ke baad shuru hota hai. Jo students koi minute share nahi karte, unhe ek hi round kabhi sign nahi kar sakta. To **kisi bhi** plan ko aise har student ke liye kam se kam ek round chahiye, jo 3 hai. Greedy theek 3 use karta hai. Jo ginti pahunch me bhi hai aur lower bound bhi, wahi minimum hai.

Ye do-tarfa jaanch, "maine `k` wala plan dhoondha, aur maine `k` aise students dhoondhe jo `k` ko zaroori banate hain", har minimum problem ke liye achhi aadat hai. Ye "mujhe lagta hai optimal hai" ko "ye optimal hai" me badal deti hai.

Chalo jo mila uska recap karte hain:

1. Jo student sabse pehle jaata hai use kisi round se sign hona hai; uske liye sabse achhi jagah uska `r` hai.
2. `r` se sort; sirf sabse naya round `last` rakho; `l <= last` wala student pehle se sign hai.
3. Exchange argument dikhata hai ki ye greedy optimal hai, aur `O(n log n)` sort ke baad pass `O(n)` hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum `r`, yaani end, se sort karte hain? **Haan.**
- Kya test closed ends ke liye `l <= last` hai? **Haan.**
- Kya `last` har `l` se neeche shuru hota hai? **Haan**, 0 par, aur har `l` kam se kam 1 hai.
- Kya hum `last = r` (student ka end) set karke round ginte hain? **Haan.**
- Kya `r` me tie ka dhyaan chahiye? **Nahi**: same `r` wale students me pehla `r` par round karta hai, aur baaki ke `l ≤ r = last` hain, to wo sign ho jaate hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte hue dekhte hain. Har frame `r` ke order me ek student hai: ya to wo sabse naye round par hall me tha, ya uske `r` par naya round hota hai.

[[visual:warden-dry-run]]

### Time complexity kya hai?

Sort `O(n log n)` leta hai aur pass `O(n)` hai. To Time complexity har shaam ke liye `O(n log n)` hai, poore input par `O(N log N)`, jahan kul `N ≤ 3 · 10^4` students hain.

### Space complexity kya hai?

List ke alawa do variables: `O(1)` extra space (plus jo sort andar use karta hai).

### Dilchasp observations

- Jawab **aise rukno ki sabse badi ginti** bhi hai jo jode-jode alag (disjoint) hain. Greedy dono ek saath dhoondhta hai: round shuru karne wala har student pichhle round shuru karne wale se disjoint hai. To greedy khud saabit karta hai ki uska jawab sabse accha hai.
- Wahi pass, end se wahi sort ke saath, "ek insaan bina clash ke kitne talks attend kar sakta hai" ka jawab deta hai, jo classic interval scheduling sawaal hai. Sirf test aur kahani badalte hain.
- Start se sort merge ke liye sahi hai aur yahan galat. Kis end se sort karna hai, ye is par nirbhar hai ki agla kadam **kaun tay karta hai**: merge me agla start tay karta hai, yahan agla end.
- Brute force ko is baat ki zaroorat thi ki rounds endpoints par baith sakte hain. Greedy uska ek tez roop use karta hai: rounds **right** endpoints par baith sakte hain.

### Aam galtiyan

- `l` se sort: lamba jaldi wala rukna round ko bahut der se rakhta hai.
- `l < last`: jo student theek round wale minute par aata hai use apna ek extra round mil jaata hai.
- Rounds ki jagah overlaps ki chains ginna.
- `last` ko aisi value se shuru karna jiske barabar koi `l` ho sakta hai (jaise 1): pehla student pehle se signed lagega.
- Rukne ke end ki jagah beech me round rakhna.

### Hamare tests kaunse edge cases jaanchte hain

Ek student; ek minute ke rukne (`l = r`); aise rukne jo theek ek end minute share karte hain; lambe rukne jinke andar chhote rukne hain (jahan start se sort fail hota hai); overlaps ki chains jinhe kai rounds chahiye; bilkul kinaron ke rukne, minute 1 aur minute `10^9`; aur ek shaam me `3 · 10^4` students.

> **Note:** Greedy tareeke tab tak andaaze lagte hain jab tak tum unhe saabit na karo. Exchange argument standard proof hai: koi bhi best jawab lo, uske pehle chunaav ko wahan khiskaao jahan greedy rakhta, aur dikhao ki kuch nahi tootta. Ise zor se bolne ka abhyaas karo; interviewers aksar poochhte hain "ye greedy kyun chalta hai?".

### Interview follow-ups

- "Rounds ke minute bhi print karo." Round karte waqt har `last = r` ko ek list me jodo.
- "Rukne half-open `[l, r)` hain." Student ko pakadne wala sabse der wala minute `r - 1` hai, to `last = r - 1` set karo aur test `l <= last` rakho.
- "Har round zyada se zyada `c` students sign kar sakta hai." Ab greedy kaafi nahi; wo mushkil samasya hai.
- "Warden hall par sirf di gayi list ke minutes par aa sakte hain." Tab `r` par round mumkin na ho; sabse der wala allowed minute lo jo zyada se zyada `r` aur kam se kam `l` ho, allowed minutes ki sorted list me binary search se. Agar koi nahi, to wo student sign nahi ho sakta.
- Is chapter ke related problems: `cricket-nets-fewest-cancels` (end se wahi sort, par ab sabse zyada sessions rakhne hain), `mess-stove-total-minutes` (merge, jahan start se sort sahi hai) aur `badminton-both-free-slots` (do saaf lists, common time).

**Reflection nayi seekh ko purane idea se jodta hai: ye wahi "sabse zaroori pehle" wala greedy hai jo tumne deadlines ke saath dekha; yahan deadline wo minute hai jab student jaata hai, aur exchange argument chunaav ko saabit karta hai.**
