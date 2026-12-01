## Samasya

**Announcements gaps `g[i]` (pichhle ke baad ke seconds) aur loudness `v[i]` ke saath aate hain. Announcement `i` time `t[i] = g[1] + ... + g[i]` par hota hai. Har `i` ke liye, `j ≤ i` aur `t[i] − t[j] ≤ w` wala sabse bada `v[j]` print karo. `10^5` announcements tak ho sakte hain, aur `w` `10^7` jitna bada ho sakta hai.**

```text
Input                       Output
7 4                         60
0 1 2 2 0 4 6               90
60 90 50 70 40 45 30        90
                            90
                            90
                            70
                            30
```

Times 0, 1, 3, 5, 5, 9 aur 15 hain. Time 1 wala 90 time 5 tak screen par rehta hai, jab wo theek 4 seconds purana hai. Time 15 par pehle ka har announcement 4 seconds se zyada purana hai, to sirf 30 khud bachta hai. Time 3 wala 50 kabhi screen par aata hi nahi: uske paas hamesha koi tez announcement hota hai.

## Samasya samjho

Seedhe code par mat koodo. Window problems me zyadatar bugs is dhundhle khayal se aate hain ki window me kaun hai, to pehle ise ekdum saaf karte hain.

> **Note:** Interview me hamesha poochho "window items ki ginti hai ya time ka hissa?" aur "kya kinara shaamil hai?". Pichhle 4 items ki window aur pichhle 4 seconds ki window kagaz par ek jaisi dikhti hain par alag code maangti hain.

Statement ko uske **key parts** me todte hain:

- Input **gaps** deta hai, times nahi. Announcement `i` ka time gaps ka **running sum** hai.
- Gaps **0** ho sakte hain: kai announcements ek hi second share kar sakte hain.
- Announcement `i` ki window **time** ka ek hissa hai: `t[i] − w` se `t[i]` tak, **dono kinare shaamil**.
- Announcement `i` hamesha apni window me hai, to jawab kabhi khaali nahi.
- Hum **har announcement ke liye ek number** print karte hain: uski window me sabse badi loudness.

Koi bhi logic likhne se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def loudest_recent(g, v, w):
    # g[i]: seconds since the previous announcement (the first: since time 0)
    # v[i]: loudness of announcement i
    # return: a list; item i is the largest v[j] with j <= i and t[i] - t[j] <= w
    ...
```

### Input ke baare me sawaal

- Kitne announcements? **1 se `10^5` tak.**
- Gaps kitne bade? **0 se 50 seconds tak.** To saare times `5 · 10^6` se neeche rehte hain, aur kabhi neeche nahi jaate.
- `w` kitna bada? **0 se `10^7` tak.** `w = 0` par sirf wahi second ginta hai; bahut bade `w` par har pichhla announcement ginta hai.
- Kitni loudness? **1 se 120 decibels tak.** Values bahut dohrati hain.

### Tareeke ke baare me sawaal

- Kya har announcement ke liye uski window ke har announcement ko peeche mud kar dekh sakte hain? **Sahi hai, par dheema.** Jab `w` sab kuch dhak le, to ye `1 + 2 + ... + n` hai, `n = 10^5` par lagbhag `5 · 10^9` baar dekhna.
- Kya windows sirf aage khisakti hain? **Haan.** Times kabhi neeche nahi jaate, to `t[i] − w` bhi kabhi neeche nahi jaata. Ek baar koi announcement kisi `i` ki window se nikal gaya, to wo har baad wali window se bhi bahar hai. Yahi gun deque ko kaam karne deta hai.
- Kya window ka size fixed hai? **Nahi.** Usme utne announcements hain jitne `w` seconds me aate hain: ek shaant ghante ke baad koi extra nahi, ek busy minute me sainkdon.

### Output ke baare me sawaal

- Kitne numbers? **`n`, har line par ek.**
- Kya range? **1 se 120.** Kahin overflow nahi: times bhi 32 bits me aaraam se aa jaate hain, par C++, Java aur C me hum unhe phir bhi 64-bit integers me rakhte hain, jiski koi keemat nahi.

### Gaps se times tak

Monitor gaps rakhta hai kyunki wo chhote numbers hain, par statement ka har niyam times ki baat karta hai. To sabse pehla step ek **prefix sum** hai: `t[0] = g[0]`, aur `t[i] = t[i − 1] + g[i]`. Pehle sample ke liye:

```text
g:  0  1  2  2  0  4  6
t:  0  1  3  5  5  9  15
```

Ab se hum sirf `t` use karte hain. `t` ke baare me do baatein baad me kaam aati hain. Pehli, `t` **kabhi ghatta nahi**, kyunki koi gap negative nahi. Doosri, `t` me barabar padosi (yahan do 5) ek hi second ke announcements hain; unka fark 0 hai, to wo hamesha ek doosre ki window me hain.

Seedhe times kyun nahi maange? Loggers me ye ek asli design choice hai: gaps rakhne me chhote aur bhejne me aasaan hote hain. Hamare liye ye code ki ek extra line aur off-by-one ka ek extra mauka hai, isliye dhyaan se dekhna chahiye. Ek jaldi ka check: aakhri time saare gaps ke jod ke barabar hona chahiye. Pehle sample ke liye `0 + 1 + 2 + 2 + 0 + 4 + 6 = 15`, aur sach me `t[6] = 15`.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
w = 0, gaps 1 1, loudness 5 9
times 1, 2
answers: 5 (alone), 9 (alone)
```

**Kyun ye example?** `w = 0` aur alag times par har window me theek ek announcement hai. Ye check karta hai ki `w = 0` ke saath "`t[i] − t[j] ≤ w`" announcement ko khud rakhta hai.

```text
w = 5, gaps 0 5 5 5 5 5, loudness 60 50 40 30 20 10
times 0 5 10 15 20 25
answers: 60 60 50 40 30 20
```

**Kyun ye example?** Har gap theek `w` hai. To har announcement abhi bhi apne theek pehle wale ko dekhta hai, jo theek `w` seconds purana hai, aur usse purana kuch nahi. Agar `≤` ki jagah `<` se test karo, to doosre se aage ka har jawab badal jaata hai.

```text
w = 3, gaps 0 0 0 0 10 0, loudness 100 90 80 70 1 2
times 0 0 0 0 10 10
answers: 100 100 100 100 1 2
```

**Kyun ye example?** 10 seconds ke gap ke baad time 0 ke chaaron announcements **ek hi step me** window se nikalte hain. Jo code har step me zyada se zyada ek purana item hatata hai (jaise fixed ginti wali window me) wo abhi bhi 90 dikhayega.

```text
w = 4, times 0 1 3 5 5 9 15, loudness 60 90 50 70 40 45 30
answers: 60 90 90 90 90 70 30
```

**Kyun ye example?** Ye pehla sample hai aur isme teeno asar hain: window ka kinara (time 5 se dekha time 1), tez wale ke peeche chhupi value (50 kabhi nahi dikhta), aur do purane items ka ek saath nikalna (time 15 par).

Jo dikha use likh lete hain:

- Jaise `i` badhta hai, window `[t[i] − w, t[i]]` sirf **aage khisakti** hai. Items back par judte hain (sabse naya) aur front se nikalte hain (sabse purane).
- Jo item kisi naye item se **purana aur kam ya barabar tez** hai, wo dobara kabhi jawab nahi banega: naya wala window me zyada der rehta hai aur kam se kam utna tez hai.
- Nikalna **time** se tay hota hai, to ek step me nikalne wale items ki ginti 0 se lekar sab tak kuch bhi ho sakti hai.

### Brute force

Har announcement ke liye pichhle announcements par peeche chalo jab tak wo window me hain, aur sabse tez lo.

```python
def loudest_recent(g, v, w):
    t, now = [], 0
    for x in g:
        now += x
        t.append(now)
    res = []
    for i in range(len(v)):
        best = 0
        j = i
        while j >= 0 and t[i] - t[j] <= w:
            best = max(best, v[j])
            j -= 1
        res.append(best)
    return res
```

Ye **`O(n · m)`** hai, jahan `m` ek window ke announcements ki ginti hai. Jab `w` bada ho aur har announcement window me rahe, `m` `n` tak badhta hai, aur `n = 10^5` par lagbhag `n^2 / 2 = 5 · 10^9` steps hote hain. Hamare anti tests theek yahi karte hain. Kyunki times kabhi neeche nahi jaate, peeche ki walk pehle bahut purane announcement par ruk sakti hai: usse pehle ka sab aur bhi purana hai.

Kya tez ho sakta hai? Aam dibbe dekhte hain:

- **Sorting**: hume announcements ke order me jawab dena hai; loudness se sort karna windows ko mila dega.
- `(loudness, time)` ki **heap**: har announcement push karo; top padhne se pehle, jab tak wo bahut purana hai, pop karo. Sahi hai aur `O(n log n)`. Jo bahut purane items top par nahi wo heap ke andar rehte hain, par isse nuksaan nahi, kyunki top par pahunchte hi pop ho jaate hain.
- Ek **monotonic deque**: sirf wo items order me rakho jo abhi bhi jawab ban sakte hain. Har item ek baar aata aur ek baar jaata hai: `O(n)`.

> **Note:** Heap aur deque dono yahan isliye chalte hain kyunki window sirf aage khisakti hai. Agar baayan kinara peeche kood sakta (jaise times sorted na hote), to phenka hua item dobara chahiye ho sakta tha, aur koi bhi trick surakshit nahi hoti.

**Galat mod.** Lesson ka window maximum har step me front se **ek** item hatata hai: "agar front index `i − k` hai, use pop karo". Ise copy karke "agar front bahut purana hai, use pop karo" likhna lalchaata hai. Upar ka teesra example try karo: time 10 par deque me 100, 90, 80, 70 ke indices hain (sab time 0 par, girti loudness) aur phir naya 1. Ek `if` 100 hatata hai, aur front ab 90 hai, jo bhi 10 seconds purana hai. Screen 1 ki jagah 90 dikhayegi. **Seekh: fixed ginti wali window me har step theek ek item nikalta hai, to `if` kaafi hai; time wali window me kitne bhi nikal sakte hain, to front check `while` hona chahiye.**

### Optimal

Hum announcements ke **indices** ka ek deque rakhte hain, in niyamon ke saath:

- indices time ke order me: sabse purana front par, sabse naya back par;
- unki loudness front se back tak **girti** hai (strictly, agar barabar values pop karein);
- **front** window ke andar abhi bhi maujood sabse tez announcement hai.

Har announcement `i` ke liye teen steps:

1. **Back se pop** karo har index `j` jiske liye `v[j] ≤ v[i]`. Aisa announcement `i` se purana hai aur tez nahi, to `i` use dhak leta hai: jab tak `j` kisi window me hai, `i` bhi usme hai, aur `v[i] ≥ v[j]`.
2. **`i` push** karo back par.
3. **Front se pop karo jab tak** `t[i] − t[front] > w`. Wo announcements `w` seconds se zyada purane hain.

Tab `v[front]` `i` ka jawab hai.

Step 3 step 2 ke baad kyun aata hai, aur kya deque khaali ho sakta hai? Kyunki `t[i] − t[i] = 0 ≤ w`, index `i` khud kabhi front se pop nahi hota. To step 3 ke baad bhi deque me kam se kam `i` hai, aur front padhna hamesha surakshit hai.

`≥ w` kyun nahi, `> w` kyun? Statement kehta hai ki theek `w` seconds pehle ka announcement abhi bhi ginta hai: `t[i] − t[j] ≤ w` use rakhta hai. To hum use sirf tab hatate hain jab fark `w` se **strictly** bada ho.

Back par pop surakshit kyun hai jabki front time se tay karta hai? Back pop `j` ko `i` ki wajah se hatata hai. Baad me window ka baayan kinara aage khisakta hai; `j` `i` se purana hai (ya usi second ka, chhote index ke saath), to `j` window se `i` se **pehle ya saath** nikalta hai. Jab tak `j` window me hota, `i` bhi wahan hai aur kam se kam utna tez. To `j` ko jaldi hatane se koi jawab nahi badalta.

Pehla sample chalate hain. Times: `0 1 3 5 5 9 15`, `w = 4`. Deque front se back tak `index(loudness)` me likha hai.

```text
i  t   v    pop back        push   pop front (t[i]-t[f] > 4)   deque           answer
0  0   60   -               0      -                           0(60)           60
1  1   90   0 (60)          1      -                           1(90)           90
2  3   50   -               2      -                           1(90) 2(50)     90
3  5   70   2 (50)          3      -  (5-1 = 4, stays)         1(90) 3(70)     90
4  5   40   -               4      -                           1(90) 3(70) 4(40)  90
5  9   45   4 (40)          5      1 (9-1 = 8)                 3(70) 5(45)     70
6  15  30   -               6      3 (15-5 = 10), 5 (15-9 = 6) 6(30)           30
```

Jawab `60 90 90 90 90 70 30` hain, expected output. Row 3 dekho: fark `5 − 1 = 4` `w` ke barabar hai, to index 1 rehta hai aur 90 abhi bhi dikhta hai. Row 6 dekho: do indices ek hi step me front se nikalte hain.

Doosre sample me `w = 0` hai. Times `3 3 3 8 8` hain.

```text
i  t  v     deque after the three steps   answer
0  3  50    0(50)                         50
1  3  100   1(100)                        100
2  3  70    1(100) 2(70)                  100
3  8  60    3(60)          (1 and 2 left: 8 - 3 = 5 > 0)   60
4  8  60    4(60)          (3 popped at the back: 60 <= 60) 60
```

Row 4 me back pop `≤` use karta hai, to purana 60 naye se badal jaata hai. Dono tarah jawab 60 hai.

Ab upar ka burst example, `w = 3`, times `0 0 0 0 10 10`, loudness `100 90 80 70 1 2`, kyunki yahi `if` wale version ko todta hai:

```text
i  t   v    pop back     deque before the front check     pop front                deque      answer
0  0   100  -            0(100)                           -                        0(100)     100
1  0   90   -            0(100) 1(90)                     -                        same       100
2  0   80   -            0(100) 1(90) 2(80)               -                        same       100
3  0   70   -            0(100) 1(90) 2(80) 3(70)         -                        same       100
4  10  1    -            0 1 2 3 4(1)                     0, 1, 2, 3 (10 > 3)      4(1)       1
5  10  2    4 (1)        5(2)                             -                        5(2)       2
```

Row 4 me front check ek step me chaar indices pop karta hai. `if` ke saath sirf index 0 nikalta aur screen 90 dikhati.

**Doosra galat mod.** Ek aur shortcut jo pehle sample par theek dikhta hai: "window me lagbhag `w / (average gap)` announcements hain, to lesson ki window utne items ke saath lo". Ya aur bhi seedha, "`w` announcements ki ginti hai". `w = 2`, gaps `0 10 0 0 0`, loudness `120 1 2 3 4` try karo. Time me, time 0 wala 120 baaki sab se 10 seconds purana hai, to doosre announcement se wo bahar hai: jawab `120 1 2 3 4` hain. Items ginne par doosra announcement ek item peeche 120 dekhta hai aur 120 print karta hai. **Seekh: input tay karta hai ki "pichhle `w`" ka matlab kya hai. Yahan 0 ke gaps aur 50 ke gaps window ke items ki ginti ko bahut badal dete hain, to sirf times hi tay kar sakte hain.**

**Front window ka sabse tez announcement kyun hai?** Har deque problem ki tarah, ye likhna madad karta hai ki announcement `i` ke teen steps ke baad deque kya vaada nibhaata hai:

1. Deque ka har index `i` ki window ke andar hai.
2. Loudness front se back tak strictly girti hai.
3. Window ka har announcement jo deque me **nahi** hai, use back par kisi naye announcement ne pop kiya jo kam se kam utna tez hai, aur wo naya announcement abhi bhi window me hai.

Hissa 3 isliye tikta hai kyunki jisne `j` ko pop kiya wo `j` se naya hai, to wo window se `j` se pehle nahi nikalta. Agar pop karne wala khud baad me pop hua, to uska pop karne wala aur naya aur aur tez hai, aur aise hi aage: hamesha ek chain hai jo deque me abhi maujood kisi index par khatam hoti hai, jo `j` jitna tez hai. To window ka sabse tez announcement ya to deque me hai ya usme kisi index se dhaka hai, aur deque ke andar front sabse tez hai. Isiliye `v[front]` padhna kaafi hai.

**Heap version, tulna ke liye.** `(−v[i], t[i])` ko min-heap me push karo (ya `(v[i], t[i])` ko max-heap me). Top padhne se pehle, jab tak `t[i] − top time > w`, use pop karo. Tab top window me abhi maujood sabse tez announcement hai. Jo purane announcements top par nahi wo heap me pade rehte hain, jo theek hai: top par pahunchne se pehle wo jawab nahi ban sakte, aur tab pop ho jaate hain. Ye `O(n log n)` hai, aur exam me achha backup agar deque yaad na aaye. Deque tez hai aur kam memory leta hai, kyunki dhake hue announcements ko turant phenk deta hai, top tak dhoe bina.

**Kitne steps?** Har index ek baar push hota hai. Har index zyada se zyada ek baar pop hota hai, back se ya front se. Prefix sum ek pass hai. To sab kuch **`O(n)`** hai, `n = 10^5` par kuch laakh saral steps.

Pseudocode:

```text
t = running sums of g
deque = empty
for i = 0 .. n - 1:
    while deque not empty and v[back] <= v[i]: pop back
    push i at the back
    while t[i] - t[front] > w: pop front
    answer[i] = v[front]
```

## Code likho

Likhne se pehle kuch sanity checks:

- Kya `t[i]` `g[0..i]` ka sum hai, `g[i]` **samet**? Haan. Pehla gap time 0 se ginta hai, to `t[0] = g[0]`, 0 nahi.
- Kya front check `while` hai, `if` nahi? Haan.
- Kya front check `> w` use karta hai? Haan; theek `w` seconds purana announcement rehta hai.
- Kya `i` front check se **pehle** push hota hai? Haan. Tab padhte waqt deque kabhi khaali nahi hota.
- Kya back pop loudness compare karta hai, aur front pop times? Haan. Inhe mila dena aam galti hai: back ka sawaal "kaun abhi jeet sakta hai", front ka "kaun abhi allowed hai".

C++, Java, C aur JavaScript me hum lesson ki tarah **`head` aur `tail` wala `int[]` deque** use karte hain. C reference poora output ek buffer me banata hai aur ek `fwrite` se likhta hai, kyunki `10^5` alag `printf` calls zaroorat se dheemi hain. Python jawab ek list me jodta hai aur ek baar join karta hai. Java isi wajah se `StringBuilder` use karta hai, aur C++ ek `string` me jodta hai. `10^5` lines ke output par har line ke baad flush ke saath print karna (jaise C++ me `endl`) poore algorithm se zyada time le sakta hai, isliye lambe output wali har problem me ye aadat rakhni chahiye.

[[code-tabs]]

> **Note:** Yahan times `5 · 10^6` se neeche rehte hain, to 32-bit integers unhe rakh lete. Phir bhi hum C++, Java aur C me unhe 64-bit variables me rakhte hain. Agar koi follow-up bade gaps ya zyada announcements allow kare, to code pehle se surakshit hai, aur `10^7` tak ka `w` 64-bit fark se compare hota hai.

## Jaancho aur seekho

Pehla sample dekhte hain: har announcement ke liye uska time, abhi bhi allowed sabse purana time, aur deque ke front ki loudness.

[[visual:loudest-recent-dry-run]]

### Time complexity kya hai?

Gaps ka running sum ek pass hai. Main loop me har index ek baar push aur zyada se zyada ek baar pop hota hai, to kul Time complexity **`O(n)`** hai, bhale hi ek step kai indices pop kare. Yahi lesson ka **amortized** tark hai: ek akela step mehenga ho sakta hai, par saare steps ka kul zyada se zyada `2n` pops hai.

```text
method               n = 10^5, w covers everything
look back            about 5 * 10^9 steps
heap                 about 1.7 * 10^6 steps
monotonic deque      about 3 * 10^5 steps
```

### Space complexity kya hai?

`O(n)`: times, jawab aur deque. Deque zyada se zyada ek window ke announcements rakhta hai. Ye tab sabse bada hota hai jab loudness girti rahe aur `w` bada ho, kyunki tab back se kuch pop nahi hota.

### Dilchasp baatein

- Deque ko farak nahi padta ki window items me gini hai ya seconds me. Sirf front test badalta hai: items ke liye `front ≤ i − k`, seconds ke liye `t[i] − t[front] > w`. Back test dono me same hai.
- `w = 0` par samasya "ab tak usi second ka sabse tez announcement" ban jaati hai. Tab har baar second badalne par deque front se khaali ho jaata hai.
- Jab har gap 0 ho, saare announcements ek time share karte hain, aur jawab ek running maximum hai.
- Jab `w` kam se kam kul time jitna ho, front se kabhi kuch nahi nikalta, aur jawab phir running maximum hai. Tab deque "daayen se dekhe record todne wale" rakhta hai: har wo announcement jo apne baad ke sab se tez hai.
- Ek dheema announcement **kabhi** nahi dikhta agar usi second me ya thodi der baad koi tez aa jaaye: pehle sample me time 3 wala 50 kabhi screen par nahi aata.
- Deque ka size platform ke baare me kuch asli batata hai: ye un announcements ki ginti hai jo abhi bhi screen par sabse tez ban sakte hain. Girti loudness wale busy platform par ye lamba hai; jab ek bahut tez announcement aata hai, ye turant ek ho jaata hai.
- Jawab random tarah se upar-neeche nahi hote: wo sirf tab girte hain jab front baayen kinare se nikle, aur sirf tab badhte hain jab naya tez announcement aaye.

### Aam galtiyan

- Front par `while` ki jagah `if`. Lambe gap ke baad kai items bahut purane hote hain.
- Theek `w` seconds purane item ko hata dena (`> w` ki jagah `≥ w`).
- `w` ko announcements ki ginti samajhna aur times ki jagah indices compare karna.
- Running sum bhool kar gaps ko hi times maan lena.
- Running sum aise shuru karna ki `t[0] = 0` ho, jo har time ko `g[0]` se khiska deta hai. Ye yahan nuksaan nahi karta (saare times barabar khiskte hain, aur sirf fark maayne rakhte hain), par ye uljhi soch ka nishaan hai; doosri samasyaon me asli time maayne rakhta hai.
- `i` push karne se **pehle** front padhna: deque khaali ho sakta hai, aur `i` khud sabse tez ho sakta hai.
- Har announcement ke liye poori window par peeche chalna: sahi, par jab `w` bada ho tab `O(n^2)`.

Bade tests se pehle, kisi bhi output par do jaldi ke checks zyadatar galtiyan pakad lete hain:

- Line `i` **kam se kam** `v[i]` hai, kyunki announcement khud hamesha apni window me hai. Agar koi line chhoti hai, to front `i` push karne se pehle padha gaya, ya galat array padha gaya.
- Agar koi line `v[i]` se **badi** hai, to wo tez announcement sach me `w` seconds ke andar hona chahiye. Aisi ek line chuno aur time ka fark haath se check karo; ye ginti wala `w` aur front ka `if` pakadta hai.

Kitna pakka ho sakte hain? Brute force ke saath ek **stress test**: hazaaron random inputs jinme 12 tak announcements, gaps 0 se 3 tak (to bahut se ek second share karein, aur bahut se fark `w` ke barabar hon), loudness 1 se 3 tak (bahut ties) aur `w` 0 se 6 tak. `≥` bug aur `if` bug pehle kuch darjan tests me dikh jaate hain.

### Hamare tests kaunse edge cases check karte hain

Ek announcement; alag aur barabar times ke saath `w = 0`; sabse bada `w` aur sabse bade gaps; gaps jo theek `w` hain; burst ke baad lamba gap, taaki chaar ya zyada items ek saath niklein; sab ek hi second me; sab barabar tez; lambe time me faile kam announcements (time maayne rakhta hai, ginti nahi); girti loudness, taaki deque sab kuch rakhe jab tak wo bahut purana na ho; `10^5` announcements jinhe `w` poora dhakta hai, jahan peeche dekhne me time khatam ho jaata hai.

### Interview follow-ups

- "Sabse tez ki jagah sabse dheema dikhao." Back test ko `v[back] ≥ v[i]` me palto; front test wahi rehta hai.
- "Dono dikhao, aur jab sabse tez − sabse dheema > 30 ho to alarm." Do deques saath rakho, ek max ke liye aur ek min ke liye; dono same front test use karte hain.
- "Monitor ko kisi bhi order me 'times `x` aur `y` ke beech sabse tez' queries ka jawab dena hai." Window ab sirf aage nahi khisakti, to deque lagu nahi hota. Announcements par sparse table ya segment tree use karo, aur index range ke liye times par binary search karo.
- "Pichhle `w` seconds ki average loudness." Deque ki zaroorat nahi: running sum aur two pointers, kyunki item nikalne par sum ko "ghataya" ja sakta hai, max ko nahi.
- "Announcements kuch seconds aage-peeche aa sakte hain." Tab times sorted nahi, aur front test toot jaata hai. Poochho ki announcement kitni der se aa sakta hai; jaani hui deri ki seema ke saath chhote batches buffer karke pehle sort kar sakte ho.
- "Agar har announcement ka `w` alag ho to?" Agar `i` badhne par `t[i] − w[i]` kabhi neeche nahi jaata, to wahi deque chalta hai. Agar wo peeche ja sakta hai, to pehle pop hua item dobara chahiye ho sakta hai, aur range-maximum structure chahiye.

**Reflection naye idea ko purane se jodta hai: lesson ka window maximum har step me theek ek item hatata tha kyunki uski window items ginti thi, aur wahi deque time ki window ke liye bhi chalta hai jaise hi front check `while` ban jaaye, kyunki badla sirf ye hai ki ek saath kitne items bahut purane ho sakte hain.**
