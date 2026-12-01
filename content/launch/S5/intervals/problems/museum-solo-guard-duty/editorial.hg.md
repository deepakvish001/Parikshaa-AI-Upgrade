## Samasya

**`n` shifts me se har `g l r` guard `g` ko `[l, r)` ke dauraan room me rakhti hai; guard ki apni shifts kabhi overlap nahi karti par chhoo sakti hain. Solo duty wo samay hai jab room me theek ek guard ho. Kul solo samay, sabse zyada solo samay wala guard (tie par sabse chhota number, koi na ho to `-1 0`) aur uska samay, aur wo sabse lamba bina toota stretch jisme ek hi guard akela ho, print karo. `3 · 10^4` tak shifts, times `10^6` tak, guard numbers `10^5` tak.**

```text
Input        Output
4            24 1 14 10
1 0 10
2 5 20
1 20 30
3 25 26
```

Guard 1 0 se 5 tak akela hai. 5 se 10 tak guards 1 aur 2 overlap karte hain. Guard 2 10 se 20 tak akela hai, 10 ka stretch. Minute 20 par guard 2 jaata hai aur guard 1 wapas aata hai: guard 1 20 se 25 tak akela hai, phir guard 3 ek minute ke liye judta hai, phir guard 1 26 se 30 tak phir akela hai. Kul `5 + 10 + 5 + 4 = 24` hai. Guard 1 ke paas `5 + 5 + 4 = 14` hain, guard 2 ke paas 10, to guard 1 best hai. Sabse lamba bina toota stretch guard 2 ke 10 minutes hain.

## Samasya samjho

Seedhe code par mat koodo. "Theek ek" lesson ke "ek saath kitne" se chhota badlaav lagta hai, par ye do naye sawaal laata hai: wo ek **kaun** hai, aur ek guard ka akela samay kab **chalta rehta** hai aur kab **toot-ta** hai.

> **Note:** Interview me "theek ek interval se cover samay" wali kisi bhi samasya me pehle chaar cheezen poochho: "kya kul chahiye, maalik chahiye, ya sabse lamba tukda?", "agar ek hi insaan ke do intervals chhooein to kya wo ek tukda hai?", "agar koi kabhi akela na ho to?" aur "kya ek insaan ke intervals ek doosre ko overlap kar sakte hain?". Yahan: teeno, haan, best guard ke liye `-1 0` print karo, aur nahi.

Statement ko uske **key parts** me todte hain:

- Shift **half-open** hai, `[l, r)`: guard minute `l` par wahan hai aur us pal jaa chuka jab minute `r` shuru hota hai.
- **Solo duty** wo samay hai jab room me **theek ek guard** ho. Zero guards ya do ya zyada nahi ginte.
- Guard ki apni shifts **kabhi overlap nahi** karti, to kisi bhi pal duty par shifts ki ginti duty par guards ki ginti ke barabar hai.
- **Teen jawab**: kul, best guard uske samay ke saath, aur sabse lamba solo stretch.
- Best guard ke tie par **sabse chhota number** jeet-ta hai. Bilkul solo samay na ho to best guard **`-1`** hai samay **`0`** ke saath.
- Solo stretch us minute `x` ke paar **chalta rehta** hai jahan wahi guard ek shift khatam karke agli shuru kare; wo **toot-ta** hai jab bhi koi aur akela ho, ya koi na ho, ya doosra guard jude.

Koi bhi logic likhne se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def solo_duty(shifts):
    # shifts: list of (g, l, r); guard g is in the room during [l, r)
    #         one guard's shifts never overlap (they may touch)
    # return: (total, best_guard, best, longest)
    #   total:      minutes with exactly one guard in the room
    #   best_guard: guard with the most such minutes, smallest number on a tie, -1 if none
    #   best:       that guard's solo minutes (0 if none)
    #   longest:    the longest unbroken stretch of one and the same guard alone
    ...
```

Andar kya hoga ye abhi nahi pata. Par input, output aur size pata hai.

### Input ke baare me sawaal

- Kitni shifts? **1 se `3 · 10^4` tak.**
- Kaunse times? **0 se `10^6` tak**, `l < r` ke saath.
- Kaunse guard numbers? **1 se `10^5` tak**, aur sab use nahi hote.
- Kya ek guard ki do shifts overlap kar sakti hain? **Nahi.** Chhoo sakti hain.
- Kya do alag guards ki shift bilkul ek jaisi ho sakti hai? **Haan.** Tab uske dauraan koi akela nahi hota.
- Kya shifts sorted hain? **Nahi.**

### Tareeke ke baare me sawaal

- Kya har minute dekh sakte hain? **Sahi, par thoda dheema**: `10^6` minutes, aur har ek ke liye jaanna hai ki kaun wahan hai.
- Kya sirf un times ko dekh sakte hain jahan kuch hota hai? **Haan.** Do padosi starts ya ends ke beech room ke guards ka set nahi badalta. Aise har stretch ko hum **tukda** kahenge.
- Har tukde ke liye kya duty par guards ki poori list chahiye? **Nahi.** Sirf ye jaanna hai ki theek ek hai ya nahi, aur agar hai to kaun.

### Output ke baare me sawaal

- Kul kitna bada ho sakta hai? **Zyada se zyada `10^6`**, poora din. Ye `int` me aata hai.
- Ek guard ka samay ya sabse lamba stretch kitna? Wo bhi zyada se zyada `10^6`.
- Kya hamesha best guard hota hai? **Nahi.** Agar do guards hamesha saath kaam karein, ya room par kabhi sirf ek ki nazar na ho, to koi solo samay nahi, aur best guard `-1` hai.
- Kya sabse lamba stretch kabhi kul se bada hota hai? **Nahi.** Wo kul ka ek tukda hai. Bilkul solo samay na ho to wo 0 hai.

### Kaam ke order ke baare me sawaal

- Agar tukdon par baayen se daayen chalein, kya teeno jawab chalte-chalte update ho sakte hain? **Haan.** Kul aur har guard ka samay bas judte hain. Sabse lambe stretch ko ek aur number chahiye: abhi ke stretch ki lambai, aur wo kiska hai.
- Abhi ka stretch kab khatam hota hai? **Pehle aise tukde par jo usi guard ke liye solo nahi**: non-solo tukda, ya kisi aur guard ka solo tukda.
- Kya zero lambai ke tukde kabhi aate hain? **Nahi, agar ek hi minute ke saare events saath sambhaale jaayein.** "Wahi guard chalta rehta hai" niyam ki yahi chaabi nikalti hai.

### Kahani ko numbers me badlo

Pehle sample ko time line par banate hain. Har row ek shift hai; neeche ki row batati hai ki room me kitne guards hain, aur jab ek ho to kaun:

```text
minute     0    5    10   15   20   25   30
g1 [0,10)  [---------)
g2 [5,20)       [--------------)
g1 [20,30)                     [---------)
g3 [25,26)                          [)
on duty    1(g1) 2   1(g2)          1(g1) 2 1(g1)
```

Baayen se padhte hue: `[0, 5)` guard 1 akela, `[5, 10)` do guards, `[10, 20)` guard 2 akela, `[20, 25)` guard 1 akela, `[25, 26)` do guards, `[26, 30)` guard 1 akela. Minute 20 dekho: guard 2 usi pal jaata hai jab guard 1 aata hai. Agar hum un do events ke "beech" room dekhte, to koi nahi ya dono dikhte, is par tika ki pehle kaunsa event sambhaala. Par kisi asli pal me na koi nahi hai na dono; 20 se har pal guard 1 akela hai. Isiliye ek minute ke saare events dekhne se pehle saath lagaane chahiye.

Minute 25 se 26 bhi dekho. Guard 3 ek minute ke liye aata hai. Us minute room me do guards hain, to wo solo nahi, aur wo guard 1 ki dopahar ko do stretches me kaat deta hai, `[20, 25)` aur `[26, 30)`. Guard 1 ke kul me dono judte hain, 5 aur 4, par sabse lamba stretch unhe saath nahi le sakta. Aise chhote daure hi "guard ka kul solo samay" aur "sabse lamba stretch" ko alag numbers banate hain, aur hamare tests me ye bahut hain.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek kisi galat idea ko todne ke liye chuna gaya hai.

```text
shifts 2 [0,5), 2 [5,9), 7 [9,14), 4 [16,18), 7 [18,22)   ->  20 2 9 9
```

**Kyun ye example?** Ye doosra sample hai. Guard 2 do chhooti shifts karta hai, to guard 2 0 se 9 tak bina toote akela hai: 9 ka ek stretch. Minute 9 par guard 2 guard 7 ko duty saunpta hai: naya stretch shuru hota hai. Guards 2 aur 7 dono ke 9 solo minutes bante hain, aur chhota number, 2, print hota hai. Jo solution minute 5 par stretch todta hai wo sabse lamba stretch 5 print karta hai; jo tie par bada number rakhta hai wo guard 7 print karta hai.

```text
shifts 1 [0,10), 2 [5,20), 3 [8,12)   ->  13 2 8 8
```

**Kyun ye example?** Minute 10 par guard 1 jaata hai, par guard 3 guard 2 ke baad aaya tha. 12 se 20 tak guard 2 akela hai. Jo solution "sabse baad me aane wala guard" yaad rakhta hai wo minute 12 ke baad guard 3 ko akela samajhta hai, jabki guard 3 bhi jaa chuka. Akela guard is se dhoondhna hai ki abhi kaun wahan hai, aane ke order se nahi.

```text
shifts 3 [0,5), 4 [0,5)   ->  0 -1 0 0
```

**Kyun ye example?** Do guards hamesha saath. Bilkul solo samay nahi. Best guard `-1` print hona chahiye, guard 0 ya guard 3 nahi.

```text
shifts 5 [0,4), 6 [4,10)   ->  10 6 6 6
```

**Kyun ye example?** Do alag guards theek samay par duty saunpte hain. Har ek poore samay akela hai, par stretch minute 4 par toot-ta hai: sabse lamba stretch guard 6 ke 6 minutes hain, 10 nahi.

```text
shifts 8 [0,100), 9 [40,60)   ->  80 8 80 40
```

**Kyun ye example?** Guard 8 do baar akela hai, `[0, 40)` aur `[60, 100)`, beech me guard 9 ke saath. Guard 8 ka kul 80 hai, par sabse lamba bina toota stretch sirf 40. Guard ka kul aur sabse lamba stretch alag sawaal hain.

Jo dikha, use likh lete hain:

- Do padosi event times ke beech room ke guards nahi badalte. Din **tukdon** me bant jaata hai.
- Har tukde me do numbers chahiye: room me **kitne** guards hain, aur agar ek hai to **kaun**.
- "Kitne" lesson ka sweep hai: har start par `+1`, har end par `−1`, ek running sum.
- "Kaun" ek doosre running number se mil sakta hai: room ke guards ke **numbers ka jod**. Guard `g` aaye to `g` jodo, guard `g` jaaye to `g` ghataao. Jab room me theek ek guard ho, ye jod usi guard ka number hai.

Aakhri point ek chhoti chaal hai jo achhi tarah samajhne laayak hai. Hum room me kaun hai iski list nahi rakhte. Hum sirf do numbers rakhte hain, `count` aur `idsum`. Jab `count = 1`, room ke guards ke set me ek sadasya hai, aur ek-sadasya set ka jod wahi sadasya hai. Jab `count` 2 ya zyada hai, `idsum` koi bematlab number hai, par tab hum use kabhi use nahi karte. Ye isliye chalta hai kyunki guard ki apni shifts kabhi overlap nahi karti: ek hi guard kabhi ek saath do baar nahi gina jaata. (Agar wo overlap kar sakti, to `count` guards nahi shifts ginta, aur dono numbers ko zyada dhyaan chahiye hota.)

Teeno jawab tab tukdon par ek walk se aate hain:

- **kul**: `count = 1` wale har tukde ki lambai jodo;
- **har guard**: wo lambai `solo[idsum]` me jodo;
- **sabse lamba**: `run_g` (abhi ke stretch ka guard) aur `run_len` rakho. Usi guard ka solo tukda stretch badhata hai; doosre guard ka solo tukda naya shuru karta hai; non-solo tukda use khatam karta hai.

Ek chhote tark se pakka karte hain ki jod sach me sahi guard batata hai. Kisi time `t` tak ke events lagne ke baad `count` ab tak ke aane minus jaane ki ginti hai, aur `idsum` aane walon ke numbers ka jod minus jaane walon ke numbers ka jod hai. Jo bhi guard jaa chuka wo ek baar andar aur ek baar bahar gina gaya, to wo guards dono numbers me kat jaate hain. Jo bachta hai wo theek `t` ke baad room ke guards hain: `count` kitne, aur `idsum` unke numbers ka jod. Jab wo ginti 1 ho, ek number ka jod wahi number hai.

Aur stretch ka niyam? Do padosi tukde ek end point share karte hain, to wo time me peeth se peeth hain, bina gap. Agar dono usi guard ke saath solo hain, to wo guard pehle tukde ke end aur doosre ki shuruaat me akela tha, to stretch nahi toota. Agar doosra tukda kisi aur guard ke saath solo hai, to pehla guard usme akela nahi, to pehle guard ka stretch khatam hua. Agar doosra tukda solo nahi, to kisi ka stretch usme se nahi chalta. Code yahi teen cases sambhaalta hai, aur koi aur nahi hai.

### Brute force

Pehla sahi idea din ko har start aur end par kaat-ta hai aur har tukde ke liye har shift se poochhta hai ki kya wo tukda cover karti hai:

```python
def solo_duty(shifts):
    xs = sorted(set(x for g, l, r in shifts for x in (l, r)))
    solo = {}
    total = longest = run_len = 0
    run_g = None
    for j in range(len(xs) - 1):
        a, b = xs[j], xs[j + 1]                     # one piece [a, b)
        on = set(g for g, l, r in shifts if l <= a and b <= r)
        if len(on) == 1:
            (w,) = on
            total += b - a
            solo[w] = solo.get(w, 0) + b - a
            run_len = run_len + (b - a) if run_g == w else b - a
            run_g = w
            longest = max(longest, run_len)
        else:
            run_g, run_len = None, 0
    if total == 0:
        return 0, -1, 0, 0
    best = max(solo.values())
    return total, min(w for w in solo if solo[w] == best), best, longest
```

Ye sahi hai, aur hamara `brute.py` theek yahi karta hai. Ye jodne ka niyam muft me sahi sambhaalta hai: tukdon ki lambai kabhi zero nahi, kyunki `xs` me koi time dohraaya nahi, to guard ki chhooti shifts ek hi akele guard wale do padosi tukde deti hain, aur stretch chalta rehta hai.

Par har tukda har shift dekhta hai. `2n − 1 ≈ 6 · 10^4` tak tukde aur `3 · 10^4` shifts hain: lagbhag `1.8 · 10^9` checks. Python me bahut dheema aur har language me dheema.

Kya barbaad ho raha hai? Ek tukde se agle tak sirf wo shifts badalti hain jo boundary par shuru ya khatam hoti hain. Baaki sab shifts "kya tum ye tukda cover karti ho?" ka wahi jawab deti hain jo pehle. Brute force phir bhi unse dobara poochhta hai.

Kya iski jagah time par difference array ke saath minute-minute chal sakte hain? `10^6` tak ke times ke saath `10^6 + 1` counts ka array har minute par room me **kitne** guards hain ke liye theek hai. Par wo **kaun** nahi batata. Hum guard numbers ka ek doosra difference array rakh sakte hain, wahi jod wali chaal time par bichhi, aur phir har minute padh sakte hain. Ye `O(n + T)` hai jahan `T = 10^6`, aur ye chalta hai. Par ye das lakh minutes chalta hai chahe sirf teen shifts hon, aur agar times `10^9` tak badhein to nahi chalta. Event sweep wahi kaam sirf un times par jaakar karta hai jahan kuch hota hai.

### Optimal

Har shift ko do **events** me badlo: `(l, +g)` aur `(r, −g)`. Events ko time se sort karo. Unpar chalo, `count` aur `idsum` rakhte hue, aur wahan shuru hone wale tukde ko dekhne se pehle **ek hi time ke saare events saath** sambhaalo:

```text
events = for each shift (g, l, r): (l, +g) and (r, -g); sort by time
count = 0, idsum = 0, total = 0, longest = 0, run_g = -1, run_len = 0
i = 0
while i < number of events:
    t = time of event i
    while event i has time t:            # apply EVERY event at time t
        count += 1 if it is an arrival else -1
        idsum += its signed guard number
        i += 1
    if no events are left: stop
    length = time of event i - t          # the piece [t, next time)
    if count == 1:
        who = idsum
        total += length; solo[who] += length
        if run_g == who: run_len += length
        else:            run_g = who; run_len = length
        longest = max(longest, run_len)
    else:
        run_g = -1; run_len = 0
best guard = smallest g with the largest solo[g] > 0, or -1 if every solo[g] is 0
```

Ek hi time ke saare events pehle kyun lagne chahiye? Kyunki tabhi har `length` positive hai, aur hum jo bhi tukda dekhte hain wo samay ka asli stretch hai. Doosre sample me minute 5 socho: guard 2 jaata hai (`[0, 5)` ka end) aur guard 2 aata hai (`[5, 9)` ki shuruaat). Saath sambhaalne par `count` 1 rehta hai aur `idsum` 2, aur tukda `[5, 9)` guard 2 ke stretch ko 9 tak badhata hai. Ek-ek sambhaalne par code pehle event ke baad room dekhta, lambai 0 ke tukde ke liye `count = 0` dekhta, aur stretch tod deta. Sabse lambe stretch ka jawab 9 ki jagah 5 hota, jabki kisi asli pal me room khaali nahi tha. Zero lambai ka tukda samay ka tukda nahi; use stretch todne dena bug hai.

Iska matlab ye bhi hai ki ek time ke **andar** events ka order maayne nahi rakhta: minute `t` ke saare aane-jaane tukda `[t, next)` padhne se pehle lagte hain. Lesson ka end-before-start niyam **peaks** ke liye chahiye tha, kyunki wahan code har event ke baad running sum padhta tha. Yahan hum har time par ek baar padhte hain, to time ke andar kisi niyam ki zaroorat hi nahi.

Best guard "sabse badon me sabse chhota number" kyun chuna jaata hai? Hum guard numbers 1 se upar scan karte hain aur sirf tab update karte hain jab `solo[g]` ab tak ke best se **sakhti se** bada ho. Sabse badi value tak pahunchne wala pehla guard use rakhta hai, aur wo sabse chhota number hai. Best ko `−1` aur samay 0 se shuru karna, aur sirf positive samay par update karna, bilkul solo samay na hone par `−1 0` chhodta hai.

Ise pehle sample par haath se chalate hain, index 0 se. Sorted events ye hain:

```text
time   0    5    10   20         25   26   30
event  +1   +2   -1   -2, +1     +3   -3   -1
```

```text
time  apply        count  idsum  piece      length  solo?     who  total  run (who, len)  longest
0     +1           1      1      [0, 5)     5       yes       1    5      (1, 5)          5
5     +2           2      3      [5, 10)    5       no        -    5      (-, 0)          5
10    -1           1      2      [10, 20)   10      yes       2    15     (2, 10)         10
20    -2, +1       1      1      [20, 25)   5       yes       1    20     (1, 5)          10
25    +3           2      4      [25, 26)   1       no        -    20     (-, 0)          10
26    -3           1      1      [26, 30)   4       yes       1    24     (1, 4)          10
30    -1           0      0      (no more events)
```

Time 20 par tukda padhne se pehle dono events lagte hain: `count` `1 → 0 → 1` jaata hai, par hum sirf aakhri 1 dekhte hain, aur `idsum` `2 → 0 → 1`, to akela guard 1 hai. Stretch ka maalik guard 2 se guard 1 badalta hai, to wo phir lambai 5 se shuru hota hai. Time 26 par guard 3 jaata hai aur guard 1 phir akela hai, par stretch naya hai: do-guard wale minute `[25, 26)` ne use toda.

Har guard ke samay `solo[1] = 5 + 5 + 4 = 14` aur `solo[2] = 10` hain. Best guard 14 ke saath 1 hai. Output `24 1 14 10`, jaisa umeed thi.

Ab doosra sample:

```text
time  apply        count  idsum  piece      length  solo?  who  run (who, len)  longest
0     +2           1      2      [0, 5)     5       yes    2    (2, 5)          5
5     -2, +2       1      2      [5, 9)     4       yes    2    (2, 9)          9
9     -2, +7       1      7      [9, 14)    5       yes    7    (7, 5)          9
14    -7           0      0      [14, 16)   2       no     -    (-, 0)          9
16    +4           1      4      [16, 18)   2       yes    4    (4, 2)          9
18    -4, +7       1      7      [18, 22)   4       yes    7    (7, 4)          9
22    -7           0      0      (no more events)
```

Time 5 par guard 2 ki do shifts chhooti hain: stretch chalta rehta hai aur 9 tak badhta hai. Time 9 par room me ek guard rehta hai, par guard 2 se 7 badalta hai, to naya stretch shuru hota hai. Kul `solo[2] = 9`, `solo[4] = 2`, `solo[7] = 5 + 4 = 9` hain. Guards 2 aur 7 9 par tie karte hain, aur guard 2 jeet-ta hai. Kul `9 + 5 + 2 + 4 = 20` hai. Output `20 2 9 9`.

Ek aur run, guard 8 aur guard 9 wale example par, kyunki ye dono "sabse lamba" ideas ko alag karta hai:

```text
time  apply   count  idsum  piece        length  solo?  who  run (who, len)  longest  solo[8]
0     +8      1      8      [0, 40)      40      yes    8    (8, 40)         40       40
40    +9      2      17     [40, 60)     20      no     -    (-, 0)          40       40
60    -9      1      8      [60, 100)    40      yes    8    (8, 40)         40       80
100   -8      0      0      (no more events)
```

Guard 8 80 solo minutes ikatthe karta hai, par 40 ke do stretches me, kyunki beech me guard 9 ka daura run reset karta hai. Output `80 8 80 40`. Jo solution "kyunki wahi guard wapas aata hai" non-solo tukde ke paar run chalata rehta hai wo sabse lamba stretch 80 print karta hai, jo galat hai: bees minute guard 8 akela nahi tha.

Ek **galat mod** dekhne laayak hai: jod wali chaal ki jagah "jo guard sabse baad me aaya" yaad rakhna aur `count` 1 par girne par use akela kehna swabhaavik lagta hai. Ye tab sahi hai jab guards aane ke ulte order me jaayein, stack ki pletton ki tarah, aur warna galat. Doosre "Kyun ye example?" me guard 3 sabse baad me aata hai aur sabse pehle jaata bhi hai, to minute 12 par akela guard guard 2 hai, ek purana aane wala. Seekh: jo akela number sirf sabse naya event yaad rakhta hai wo kisi ke jaane ke baad nahi jaan sakta ki kaun bacha; jo number har aane **aur** har jaane par badalta hai, jaise jod, wo jaan sakta hai.

Wahi galat mod `1 [0,10)`, `2 [5,20)`, `3 [8,12)` wale example par trace kiya:

```text
time  apply   count  last arrived  idsum  piece      right lone guard  wrong lone guard
0     +1      1      1             1      [0, 5)     1                 1
5     +2      2      2             3      [5, 8)     -                 -
8     +3      3      3             6      [8, 10)    -                 -
10    -1      2      3             5      [10, 12)   -                 -
12    -3      1      3             2      [12, 20)   2                 3  (wrong)
20    -2      0      3             0
```

Time 12 par `count` 1 hai aur `idsum` 2: guard 2 akela hai. "Sabse baad me aaya" abhi bhi 3 kehta hai, ek guard jo abhi ghar gaya. Galat code guard 3 ko us samay ke aath solo minutes deta hai jab wo building me bhi nahi tha.

Doosra galat mod jod me hi hai. Room me `3 · 10^4` guards ke saath, har ek ka number `10^5` tak, `idsum` `3 · 10^9` tak pahunch sakta hai, `2^31` se aage. C++ aur C me `2^31 − 1` paar karne wala signed `int` undefined behaviour hai: zyada tar machines par wo ghoom jaata hai aur, ajeeb baat, room ek guard tak khaali hone par sahi value par laut aata hai, par language iska vaada nahi karti, aur optimizing compiler maan sakta hai ki aisa kabhi hota hi nahi. `idsum` 64 bits me rakho. Java me `int` paribhasha se ghoomta hai, par `long` zyada saaf hai, to wahan bhi `long` lete hain.

Teesra galat mod is baare me hai ki stretch kya todta hai. Jab bhi koi **shift** khatam ho tab stretch khatam karna lalchata hai, kyunki event wahin hai. Par shift ka khatam hona guard ka jaana nahi hai: wahi guard usi minute agli shift shuru kar sakta hai. Stretch sirf tab khatam hona chahiye jab **akela guard badle** ya room **solo na rahe**. Events ko time se group karna aur `who` ko `run_g` se milaana hi tod ko theek sahi jagahon par rakhta hai, aur kahin nahi.

Akela guard dhoondhne ka ek aur tareeka hai: room ke guards ka **set** rakho (hash set, ya har guard ka counter), aur jab uska size 1 ho, uska akela sadasya padho. Hash set ke saath ye har event par `O(1)` hai, to utna hi tez; bas zyada memory aur zyada code chahiye. Teesra tareeka jod ki jagah XOR hai: har guard number ko andar-bahar XOR karo; ek guard bache to XOR wahi guard hai. Dono jod wali wajah se chalte hain: har aana ek jaane se ulat jaata hai, aur jo bachta hai wo theek batata hai ki kaun abhi bhi hai.

## Code likho

Agar examples aur pseudocode taiyaar hain, to code chhota hai. Likhne se pehle kuch sanity checks:

- Kya wahan shuru hone wala tukda padhne se pehle **ek time ke saare events** lagte hain? Haan. Zero lambai ka koi tukda kabhi nahi dekha jaata.
- Kya akela guard **`idsum`** hai, sirf `count == 1` hone par padha? Haan.
- Kya C++, C aur Java me `idsum` **64-bit** number hai? Haan.
- Kya **usi** guard ka solo tukda stretch badhata hai, aur **doosre** guard ka solo tukda naya shuru karta hai? Haan.
- Kya **non-solo** tukda (zero guards ya do ya zyada) stretch reset karta hai? Haan.
- Kya best guard numbers ko **upar** ki taraf **strict** `>` ke saath scan karke milta hai, `−1` aur 0 se shuru? Haan.
- Kya loop events khatam hone par rukta hai, aakhri event ke baad koi tukda padhe bina? Haan.

Har guard ke samay `10^5 + 1` size ke array me rehte hain, guard number se indexed. C++ me hum `(time, signed guard)` ka `vector<pair<int, int>>` sort karte hain. Java me objects sort karne se bachne ke liye har event ek `long` me pack hota hai: upar ke bits me time aur neeche ke 20 bits me `g + 2^19`, to `long` array sort karna time se sort karta hai, aur unpack karna signed guard wapas deta hai. C chhote struct par `qsort` use karta hai, aur JavaScript time par compare function se jodiyon ke arrays sort karta hai.

Java packing kyun chalti hai? Time zyada se zyada `10^6` hai, jise 20 bits chahiye, aur `g + 2^19` `2^19 − 10^5` aur `2^19 + 10^5` ke beech hai, jo positive aur `2^20` se chhota hai. To `time · 2^20 + (g + 2^19)` time ko upar ke bits me aur signed guard number ko, positive banane ke liye khiskaa kar, neeche ke 20 bits me rakhta hai. Do packed values compare karna pehle times compare karta hai, aur barabar times par hi guard hisse, jo sort ko bas chahiye. Unpack karne ke liye `>> 20` time deta hai, aur `(value & (2^20 − 1)) − 2^19` signed guard wapas deta hai. Do chhote numbers ko ek `long` me pack karna objects banaye bina jodiyan jaldi sort karne ki aam Java chaal hai.

[[code-tabs]]

> **Note:** Hamare code me ek hi time ke events ka order maayne nahi rakhta, kyunki dekhne se pehle wo sab lag jaate hain. Agar tumhara sweep **har** event ke baad running state padhta hai, to order maayne rakhta hai, aur tum lesson ke tie niyamon par wapas ho. Time se group karna ties ko sawaal hi na rehne dene ka sabse aasaan tareeka hai.

`main` hissa `n` aur phir `n` shifts padhta hai, function ek baar call karta hai, aur chaar numbers ek line me print karta hai. Chaaron numbers ek hi walk se aate hain; shifts par koi doosra pass nahi, sirf end me guard numbers par scan.

## Jaancho aur seekho

Pehla sample dekhte hain: samay ka har tukda, solo ya nahi, aur stretch ka badhna aur tootna.

[[visual:solo-guard-dry-run]]

### Time complexity kya hai?

Events banana `O(n)` hai, unhe sort karna `O(n log n)`, aur walk `O(n)`: har event ek baar lagta hai aur har tukda ek baar padha jaata hai. Guard numbers par aakhri scan `O(G)` hai jahan `G = 10^5`. Time complexity **`O(n log n + G)`** hai.

```text
method                                n = 3 * 10^4 shifts
check every shift for every piece     about 1.8 * 10^9 checks
sort events + one sweep               about 10^6 steps
```

### Space complexity kya hai?

`O(n + G)`: events, aur har mumkin guard number ka ek counter.

### Jawab haath se kaise jaanchein

Shifts ko bars ki tarah banao aur time line ke neeche har tukde ke liye guards ki ginti likho aur, jab ek ho, guard ka number, jaisa pehli tasveer me. Kul ek-guard wale tukdon ki lambaiyon ka jod hai. Best guard ke liye har guard ke solo tukde jodo. Sabse lambe stretch ke liye ek hi guard wale padosi solo tukde jodo, aur sabse lambi judi run lo. Do jaldi wale checks ko koi drawing nahi chahiye. Kul kabhi saari shifts ke union ki lambai (kam se kam ek guard wala samay) se zyada nahi ho sakta. Aur sabse lamba stretch kabhi best guard ke samay se zyada nahi ho sakta, kyunki stretch ek guard ka hai aur us guard ke solo samay ka hissa hai. Agar tumhara output koi bhi seema todta hai, to bug tukde padhne me hai, aakhri scan me nahi.

### Dilchasp baatein

- Jod wali chaal har us group operation ke liye chalti hai jahan har value "ulti" ho sake: ghataav ke saath jod, XOR ke saath XOR. Ye `max` ke saath nahi chalti, kyunki jaana maximum ko ulat nahi sakta. Chaal kyun chalti hai ye jaanna batata hai ki wo theek kab chalna band karti hai.
- Agar ek guard ki shifts overlap kar sakti, to `count` shifts ginta, aur do overlap wali shifts wala ek guard do guards jaisa dikhta. Ilaaj hota har guard ka counter aur positive counter wale guards ki ginti. Statement ka vaada saade version ko sahi rakhta hai.
- Kul solo samay ko aise bhi likh sakte hain: "kam se kam ek guard wala samay" minus "kam se kam do guards wala samay". Dono sweeps hain; lesson ka peak jaisa sweep har ek ko ek pass me deta hai.
- Koi guard sabse lambe stretch ke bina bhi best guard ho sakta hai, jaise guard 8 wale example me, jiske 80 minutes 40 ke do stretches me aate hain.
- Sabse lamba stretch kabhi us pal ko paar nahi kar sakta jab doosra guard maujood ho, ek minute ke liye bhi nahi: ek minute ki sangat use tod deti hai, jaise pehle sample me guard 3 karta hai.
- Jawab is par nahi tika ki shifts kaise list hain, sirf times aur guards par. Input lines ko phenta karna output kabhi nahi badalta.
- Walk ko kabhi nahi jaanna ki guard kis **shift** par hai, sirf kaunsa **guard**. Isiliye ek guard ki do chhooti shifts sweep ko bilkul ek lambi shift jaisi dikhti hain: ek hi minute ka jaana aur aana `count` aur `idsum` dono me kat jaate hain.
- Khaali tukde (room me koi nahi) aur bheed wale tukde (do ya zyada) ek hi tarah sambhaale jaate hain: koi solo nahi, dono stretch todte hain. Samasya kabhi unme fark nahi poochhti, to code bhi nahi karta.
- Guard numbers par aakhri scan chhote input ke liye bhi `10^5` steps leta hai. Yahan ye theek hai; `10^9` tak ke guard numbers ke saath hum array ki jagah dictionary lete aur sirf uski keys scan karte.

### Aam galtiyan

- **Har** event ke baad room padhna, jisse ek hi minute ka handover zero-lambai tukda banata hai jo stretch todta hai.
- Sabse baad me aaye guard ko akela guard maanna. Ye sirf tab chalta hai jab guards aane ke ulte order me jaayein, jo asli duty rosters lagbhag kabhi nahi karte.
- `idsum` ko 32-bit signed `int` me rakhna.
- Best guard `>=` se chunna, jisse tie bade number ko jaata hai. Doosra sample, jahan guards 2 aur 7 9 minute par tie karte hain, ise turant pakadta hai.
- Best guard ko 0 se shuru karna, jisse bina solo samay wala din `-1` ki jagah guard 0 print karta hai, ek guard number jo register me hai hi nahi.
- Jab bhi koi **shift** khatam ho tab stretch todna, us samay ki jagah jab akela **guard** badle ya room solo na rahe.
- Do **alag** guards ke solo tukdon ko ek stretch me jodna kyunki dono ka `count == 1` hai.
- Har tukde ke liye har shift check karna: sahi, par `O(n^2)`.
- Non-solo tukde ke paar stretch zinda rakhna kyunki baad me wahi guard phir akela hai: ek minute ki sangat use todni chahiye.
- `count` 0 ya 2 hone par `idsum` ko akela guard padhna: tab number bematlab hai, aur us number ka guard shayad hai bhi nahi.

Kitna pakka ho sakte hain? Ek **stress test**: hazaaron random din jinme 12 se 60 minute ke din par 2 se 5 guards ki 10 tak shifts, kai theek samay ke handovers ke saath, har tukde ke liye har shift check karne wale brute force se milaao. Zero-lambai-tukda bug aur sabse-baad-me-aaya bug pehle kuch darjan dinon me fail hote hain; tie bug ko aise din chahiye jahan do guards ka samay barabar ho, jo kam guards ke saath aam hai.

### Hamare tests kaunse edge cases check karte hain

Ek shift; do guards hamesha saath, to koi kabhi akela nahi; alag guards ke beech theek samay ke handovers; ek guard jiski apni shifts chhooti hain, to stretch chalta rehta hai; ek guard jo jaata hai jabki purana guard rukta hai; best guard ke liye tie; ek chhota daura jo lamba solo stretch do me kaat-ta hai; gaps jab koi nahi; 0 aur `10^6` par times; `10^5` tak guard numbers; lambi relay me `3 · 10^4` shifts, jahan har tukde ke liye har shift check karna bahut dheema hai.

### Interview follow-ups

- "Har guard ka solo samay print karo." Array `solo` me pehle se hai; non-zero entries guard number ke order me print karo.
- "Best guard kul ki jagah **sabse lambe stretch** se do." `longest` ke saath uska maalik guard yaad rakho; tie par interviewer se tay karo ki sabse pehla stretch jeete ya sabse chhota guard number, aur us hisaab se `>` ya `>=` se compare karo.
- "Theek **do** guards wale samay ka bhugtaan dono ko karo." Jod aur guard numbers ke vargon ka jod dono rakho; do guards `a` aur `b` ke saath `a + b` aur `a^2 + b^2` `a` aur `b` dete hain. Ya duty par kaun hai iska set rakho. Sweep wahi rehta hai.
- "Ek hi guard ki shifts overlap kar sakti hain." Har guard ka counter rakho; guard tab room me aata hai jab counter 0 se 1 ho aur tab jaata hai jab wapas 0 ho. Sirf ye badlaav `count` aur `idsum` me daalo.
- "**Zyada se zyada ek** guard wala sabse lamba samay dhoondho, khaali samay samet." Solo test ko `count <= 1` me badlo, aur interviewer se tay karo ki khaali stretch aur solo stretch jud sakte hain ya nahi.
- "Shifts din me live aati hain, aur office har ek ke baad ab tak ke kul chahta hai." Agar shifts start time ke order me aayein, to sweep saath-saath chal sakta hai; warna har nayi shift beete tukde badalti hai, aur counts wale tukdon ka ordered map chahiye.
- "Times `10^18` tak jaate hain." Sirf types badalte hain: times aur lambaiyon ko 64 bits chahiye, aur sorting wahi rehti hai.
- "Allowance har solo stretch par milta hai, par sirf kam se kam `k` minute ke stretches par." Jab stretch khatam ho (ya walk khatam ho), uski lambai check karo aur lamba ho to uske maalik ko do. Stretch ka logic pehle se jaanta hai ki har stretch kab khatam hota hai.
- "Din ke kis minute sabse zyada guards the?" Ye unhi events par lesson ka peak sweep hai; usi walk me ek aur running maximum jawab deta hai.

**Reflection naye idea ko purane se jodta hai: lesson ka sweep ginta hai ki kitne intervals khule hain; "theek ek" poochhna "kaunsa?" ka sawaal jodta hai, aur ek doosra running number, duty par guard numbers ka jod, iska jawab muft me deta hai, bas shart ye hai ki ek hi pal ke saare events room padhne se pehle lagein, taaki handover kabhi aisa pal na banaye jo tha hi nahi.**
