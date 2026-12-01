## Samasya

**`n` stops ek ring par hain, aur stop `i` `a_i` rupaye kamata hai (shayad negative). Lagaatar `1` se `k` stops ka ek hissa chuno, clockwise, jo stop `n` se stop `1` me bhi ja sakta hai. Aisa hissa jo sabse bada total kama sake wo print karo.**

```text
Input          Output
6 3            7
3 -5 2 2 -4 4
```

Sabse achha hissa stop 6 aur phir stop 1 hai: 4 + 3 = 7. Ye list ka ant paar karta hai, jo allowed hai kyunki sadak ek ring hai.

## Samasya samjho

Ye revision ki samasya hai. Ye chai ke thele aur ring road ki baat karti hai, prefix sums ya deques ki nahi. Koi code likhne se pehle dheere padhte hain aur andar chhupe ideas dhoondhte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Stops ek **ring** banate hain: stop `n` ke baad stop `1` aata hai.
- Hissa **lagaatar** stops ka run hai, clockwise, **bina gap** ke.
- Uski lambai **kam se kam 1** aur **zyada se zyada `k`** hai, aur `k ≤ n`, to koi stop do baar use nahi hota.
- Kamaai **negative** ho sakti hai. Ek stop jodne se total chhota ho sakta hai.
- Hum **ek number** print karte hain: sabse bada total.

Koi logic likhne se pehle, us function ki shakal likhte hain jise hum bharenge:

```cpp
long long bestStretch(const vector<int>& a, int k) {
    // return the biggest total of 1..k stops in a row around the ring
}
```

Abhi body nahi pata. Par input, output aur unke types pata hain.

### Input ke baare me sawaal

- Kya `k` 1 ho sakta hai? **Haan.** Tab jawab sabse achha akela stop hai.
- Kya `k` `n` ho sakta hai? **Haan.** Tab poori ring bhi allowed hai.
- Kya har kamaai negative ho sakti hai? **Haan.** Raju phir bhi ek stop par kaam karta hai.
- Kya kamaai 0 ho sakti hai? **Haan.**
- Kya stop 1 Raju ke liye khaas hai? **Nahi.** Wahan se bas diary shuru hoti hai. Hissa kahin se bhi shuru ho sakta hai, aur list ghumaane se jawab nahi badalta.

### Numbers ke baare me sawaal

- Total kitna bada ho sakta hai? **`10^5` stops guna `10^5` rupaye `= 10^{10}`.** Ye 32-bit `int` me nahi aata.
- Prefix sums kitne bade hote hain? Double line par lagbhag **`2 · 10^{10}`**, aur `-2 · 10^{10}` tak neeche. Phir se 64 bits.
- Kya jawab negative ho sakta hai? **Haan**, jab har stop par nuksaan ho.

### Output ke baare me sawaal

- Ek number? **Haan**, sabse achha total. Hissa khud kabhi print nahi karte.

> **Note:** Numbers me do chupchaap jaal hain. Pehla, "kam se kam ek stop" ka matlab hai ki jawab 0 se shuru **nahi** hona chahiye, warna poori negative ring 0 print karegi, jo khaali hisse ki kamaai hai. Use minus infinity se, ya pehle asli total se shuru karo. Doosra, har jod, prefix sums samet, 64-bit hona chahiye.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Yahan teen ideas ek saath fit honge. Chalo ek-ek karke dhoondhte hain.

**Observation 1: ring ko kaat kar khola ja sakta hai.** Jo hissa ghoomta hai, jaise stop 6 phir stop 1, wo pareshaan karta hai kyunki wo list ke ant se bahar chala jaata hai. List do baar likho, ek copy ke baad doosri: `3 -5 2 2 -4 4 3 -5 2 2 -4 4`. Ab "stop 6 phir stop 1" is lambi line ki positions 5 aur 6 par ek seedha hissa hai. Ring ka har hissa jisme zyada se zyada `k ≤ n` stops hon, lambi line ka ek seedha hissa hai jo pehli copy me shuru hota hai.

**Observation 2: hisse ka jod do prefix sums ka antar hai.** Maan lo `P[j]` lambi line ke pehle `j` numbers ka jod hai, `P[0] = 0` ke saath. Position `s` se position `j - 1` tak ka hissa `P[j] - P[s]` kamata hai. Uski lambai `j - s` hai.

**Observation 3: tay ant ke liye, hume ek window me sabse chhota prefix sum chahiye.** Ant `j` tay karo. Lambai 1 aur `k` ke beech honi chahiye, to `s` `j - k` aur `j - 1` ke beech hona chahiye. `P[j] - P[s]` ko jitna ho sake bada banane ke liye us range me **sabse chhota** `P[s]` chahiye. Jab `j` ek kadam daayen jaata hai, `s` ki range bhi ek kadam daayen jaati hai. Ye **sliding window minimum** hai, monotonic deque ka kaam.

Speed dhoondhne se pehle teen examples dekhte hain.

```text
n = 6, k = 3, a = 3 -5 2 2 -4 4   ->  7
```

**Kyun ye example?** Ye hamara pehla sample hai. Sabse achha hissa ghoom kar jaata hai: stop 6 phir stop 1, 4 + 3 = 7. List ke andar sabse achha sirf 2 + 2 = 4 hai. Jo solution ring bhool jaata hai wo 4 print karta hai.

```text
n = 4, k = 2, a = -3 -1 -4 -2   ->  -1
```

**Kyun ye example?** Ye hamara doosra sample hai. Har stop par nuksaan hai. Raju ko kam se kam ek stop par kaam karna hai, to jawab sabse kam bura stop, -1, hai. Jo solution apna jawab 0 se shuru karta hai wo 0 print karta hai, jo khaali hissa kamata.

```text
n = 4, k = 2, a = 1 1 1 1   ->  2
```

**Kyun ye example?** Yahan lamba behtar hai, to limit `k` sach me kaatti hai. Sabse achha theek 2 stops hai: 2. Ek zyada chaudi window 3 stops andar aane deti hai aur 3 print karti hai. Ye hamare edge tests me se ek hai.

### Brute force

Pehla idea har shuruaat aur har lambai try karna hai:

```python
best = None
for start in range(n):
    total = 0
    for length in range(1, k + 1):
        total += a[(start + length - 1) % n]
        if best is None or total > best:
            best = total
```

Ye sahi hai, aur ye hamara `brute.py` hai. `% n` ring ko sambhal leta hai. Ek-ek stop jodne se har step `O(1)` rehta hai, par `n · k` steps hain. `n = 10^5` aur `k = 5 · 10^4` ke liye ye `5 · 10^9` hai, ek second ke liye bahut zyada. Hamare anti tests me theek aise sizes hain.

Do aur ideas lubhate hain, aur dono fail hote hain:

- **Kadane's algorithm** kisi bhi lambai ka sabse achha hissa `O(n)` me dhoondhta hai, aur rings ke liye ek jaani-maani trick hai: sabse achha ghoomta hissa total minus sabse bura andar ka hissa hai. Par dono me se koi hissa `k` stops ki limit nahi maanta. Chhote positive numbers ka lamba run dono ko tod deta hai.
- **Theek `k` stops ki seedhi sliding window** tez hai, par sabse achha hissa `k` se chhota ho sakta hai, jaise jab kisi achhe stop ke bagal wale negative hon.

**Seekh: negative numbers ke saath "zyada se zyada `k`" ko mumkin shuruaaton par window chahiye, na ek tay window aur na bina limit ka hissa.**

### Optimal

Hum teeno observations jodte hain: ring ko double karo, prefix sums lo, aur monotonic deque se prefix sums ka sliding window minimum rakho.

#### Line kitni lambi honi chahiye?

Hissa `0` se `n - 1` tak ki kisi position `s` se shuru hota hai (har stop ki ek shuruaat) aur usme zyada se zyada `k` stops hain. To wo position `n - 1 + k` se pehle khatam hota hai. Hume double line ke sirf pehle `m = n + k - 1` numbers chahiye, aur ant `j` `1` se `m` tak. Doosri copy ki extra shuruaatein nuksaan nahi karti: position `n + t` se shuru hone wala hissa `t` se shuru hone wale jaisa hi hai, to wo kabhi aisa total nahi deta jo allowed na ho.

#### Deque

Deque **shuruaati positions** `s` rakhta hai, sabse purani aage aur sabse nayi peeche, aur unke prefix sums aage se peeche **badhte** hain. To front me hamesha rakhi hui shuruaaton me sabse chhota prefix sum hota hai. Har ant `j` ke liye:

1. **Ek nayi shuruaat mumkin hoti hai:** `s = j - 1`. Use peeche jodne se pehle, `P[back] >= P[j - 1]` wali har back entry pop karo. Wo shuruaatein purani **aur** chhoti nahi hain, to har aane wale ant ke liye `j - 1` kam se kam utna achha hai, aur wo window me zyada der rahega. Wo dobara kabhi best nahi ban sakti.
2. **Ek purani shuruaat bahut door ho jaati hai:** agar front `j - k` se purana hai, to usse `j - 1` tak ke hisse me `k` se zyada stops honge. Use hatao.
3. **Yahan khatam hone wala sabse achha hissa** `P[j] - P[front]` kamata hai. Use ab tak ke best se milao.

```python
for j in range(1, m + 1):
    while window and pre[window[-1]] >= pre[j - 1]:
        window.pop()
    window.append(j - 1)
    while window[0] < j - k:
        window.popleft()
    gain = pre[j] - pre[window[0]]
    if best is None or gain > best:
        best = gain
```

Do chhoti baatein dekhne layak hain. Nayi shuruaat `j - 1` front padhne se **pehle** push hoti hai, to ek stop ka hissa (`j - 1` se `j - 1`) hamesha mumkin hai, aur padhte waqt window kabhi khaali nahi hoti. Aur `best` "abhi kuch nahi" se shuru hota hai, 0 se nahi, to nuksaan wali ring sabse kam bura stop deti hai.

#### Index 0 se haath se chalao

Pehla sample chalate hain. Double line, index 0 se, `3 -5 2 2 -4 4 3 -5` hai (`m = 6 + 3 - 1 = 8` numbers), aur prefix sums ye hain:

```text
index:  0   1   2   3   4   5   6   7   8
P:      0   3  -2   0   2  -2   2   5   0
```

Ab ant `j = 1..8`, `k = 3` ke saath. Deque aage se peeche likha hai, shuruaati positions ki tarah.

```text
j = 1: add start 0                       deque [0]       gain P1 - P0 = 3 - 0 = 3      best 3
j = 2: add start 1 (P=3 > 0)             deque [0, 1]    gain P2 - P0 = -2 - 0 = -2    best 3
j = 3: add start 2 (P=-2): pop 1, pop 0  deque [2]       gain P3 - P2 = 0 + 2 = 2      best 3
j = 4: add start 3 (P=0)                 deque [2, 3]    gain P4 - P2 = 2 + 2 = 4      best 4
j = 5: add start 4 (P=2)                 deque [2, 3, 4] gain P5 - P2 = -2 + 2 = 0     best 4
j = 6: add start 5 (P=-2): pop 4, 3, 2   deque [5]       gain P6 - P5 = 2 + 2 = 4      best 4
j = 7: add start 6 (P=2)                 deque [5, 6]    gain P7 - P5 = 5 + 2 = 7      best 7
j = 8: add start 7 (P=5)                 deque [5, 6, 7] gain P8 - P5 = 0 + 2 = 2      best 7
```

Jawab 7 hai, jaisa expected tha. Wo `j = 7` par shuruaat 5 ke saath aaya: lambi line ki positions 5 aur 6, jo stop 6 aur stop 1 hain. `j = 6` par shuruaat 2 pop hui jabki uska prefix sum shuruaat 5 jitna (`-2`) tha: nayi utni hi achhi hai aur zyada der jeeti hai, to pop me `>=` sahi hai.

Is run me koi shuruaat kabhi zyada purani nahi hui, kyunki ek chhota prefix sum hamesha samay par aaya aur purani shuruaaton ko peeche se bahar kar diya. Teesra example front drop dikhata hai.

#### Front drop ke saath haath se

`a = 1 1 1 1`, `k = 2`, to `m = 5`, line `1 1 1 1 1` hai, aur `P = 0 1 2 3 4 5`.

```text
j = 1: deque [0]                    gain 1 - 0 = 1   best 1
j = 2: deque [0, 1]                 gain 2 - 0 = 2   best 2
j = 3: deque [0, 1, 2], 0 < 3 - 2: drop 0, deque [1, 2]   gain 3 - 1 = 2   best 2
j = 4: deque [1, 2, 3], drop 1      gain 4 - 2 = 2   best 2
j = 5: deque [2, 3, 4], drop 2      gain 5 - 3 = 2   best 2
```

Prefix sums sirf badhte hain, to peeche se kabhi kuch pop nahi hota, aur window ki limit hi har hisse ko 2 stops par rakhti hai. Drop ke bina jawab 5 tak badh jaata, poori ring aur usse bhi zyada.

#### Doosre sample par haath se

`a = -3 -1 -4 -2`, `k = 2`: line `-3 -1 -4 -2 -3` hai, `P = 0 -3 -4 -8 -10 -13`. Prefix sums sirf girte hain, to har nayi shuruaat apne se pehle wali ko pop karti hai, aur deque me hamesha sirf sabse nayi shuruaat rehti hai. Har gain ek akela stop hai: -3, -1, -4, -2, -3. Sabse achha -1 hai. Girte prefix sums ke saath sabse achha hissa hamesha ek stop lamba hota hai, jo kahani se milta hai: jab har stop par nuksaan ho, to jitne kam ho sake utne stops karo.

#### Back pop jawab kabhi kyun nahi phenkta

Back pop shuruaaton ko hamesha ke liye hatata hai, to hume pakka hona chahiye ki unme se koi baad me kabhi best shuruaat nahi ban sakti. Ek shuruaat `t` lo jo nayi shuruaat `j - 1` aane par pop hoti hai. Tab `t < j - 1` aur `P[t] >= P[j - 1]`.

- Har baad wale ant `j'` ke liye, shuruaat `j - 1` window me tab bhi hai jab `t` hai, kyunki `j - 1` nayi hai: window purani shuruaatein pehle hatati hai.
- Aur us ant ke liye, `P[j'] - P[j - 1] >= P[j'] - P[t]`, kyunki `P[j - 1]` bada nahi hai.

To har us ant ke liye jahan `t` abhi bhi allowed hai, `j - 1` `t` jitna kam se kam achha hai, aur wo zyada der allowed rehta hai. `t` ko phenkne se kuch nahi jaata. Ye monotonic stack wala hi tark hai, "nayi aur behtar cheez purani ko chhupa deti hai": purani cheez dobara kabhi jawab nahi ban sakti, to wo turant ja sakti hai.

Front drop aur saral hai: `j - k` se purani shuruaat ant `j` ke liye bahut door hai, aur ant sirf daayen jaate hain, to wo har baad wale ant ke liye bhi bahut door hai.

#### Ghoomne ke saath ek chhoti ring haath se

`n = 5`, `k = 2`, `a = 5 -1 -1 -1 5` lo. Sabse achha hissa stop 5 phir stop 1 hai, 5 + 5 = 10, aur wo ghoomta hai. Chalo check karte hain ki method use dhoondhta hai. Line me `m = 5 + 2 - 1 = 6` numbers hain, `5 -1 -1 -1 5 5`, aur prefix sums ye hain:

```text
index:  0   1   2   3   4   5   6
P:      0   5   4   3   2   7  12
```

`j = 6` par allowed shuruaatein `4` aur `5` hain (`j - k = 4`). Unke prefix sums `2` aur `7` hain, to deque ka front shuruaat 4 hai, aur gain `P6 - P4 = 12 - 2 = 10` hai. Line ki positions 4 aur 5 stop 5 aur stop 1 hain. Har doosra ant zyada se zyada 5 deta hai. Jawab 10 hai. Double hisse ke bina line index 5 par ruk jaati aur sabse achha 5 hota.

#### Double kyun karna, sirf `% n` me kyun na sochna?

Hum `% n` use karte hain: double line kamaai ki doosri array ki tarah kabhi store nahi hoti, sirf prefix sums banate waqt `a[i % n]` se padhi jaati hai. Zaroori ye hai ki **prefix sums** ring se lambi line par chalein. Tab ghoomta hissa bhi `s < j` ke saath ek antar `P[j] - P[s]` hai, aur window ka saara logic bina kisi khaas case ke chalta hai. Ghoomne ko window logic ke andar sambhalna (jaise "agar shuruaat ant ke baad hai, to ring ka total jodo") mumkin hai, par har extra case off-by-one ki nayi jagah hai. Pehle ring ko kaat kar kholna mushkil hisse, deque, ko bilkul waisa hi rakhta hai jaisa wo apne chapter me tha.

#### Jab lamba bura ho

Limit `k` ek upari seema hai, nishaana nahi. `n = k = 6` aur `a = 2 -3 2 -3 2 -3` lo. Do ya zyada stops ke har hisse me ek `2` ke bagal me ek `-3` hai, to wo zyada se zyada `2 - 3 + 2 = 1` kamata hai. Sabse achha ek akela stop hai: 2. Method ise bina kisi khaas dhyaan ke dhoondhta hai: `2` ke theek baad wale ant par, sabse nayi shuruaat (khud wo `2`) ka prefix sum allowed shuruaaton me sabse chhota hai, kyunki har pichhli jodi `2 -3` ne prefix sum ko 1 neeche dhakela. To deque ka front wahi sabse nayi shuruaat hai, aur gain akela stop hai. Jo solution hamesha theek `k` stops leta hai wo `-3` print karta hai; jo poori ring leta hai wo bhi `-3`. Ye hamare edge tests me se ek hai.

#### Dekhne layak galat mod

**Galat mod 1: ring bhoolna.** Deque ko sirf `n` numbers par chalaane se har ghoomta hissa chhoot jaata hai. Pehla sample 4 deta hai. **Seekh: "aakhri ke baad pehla aata hai" ka matlab array ko double karna (ya har jagah `% n`) hai.**

**Galat mod 2: khaali hissa.** `best` ko 0 se shuru karna un samasyaon ki aadat hai jahan kuch na lena allowed hai. Yahan nahi hai, aur doosra sample 0 print karta hai. **Seekh: "kam se kam ek" ko jawab ki shuruaati value ke niyam ki tarah padho.**

**Galat mod 3: `int` prefix sums.** Deque prefix sums ki tulna karta hai, aur double line par wo `2 · 10^{10}` tak jaate hain. `int` me wo ghoom jaate hain, deque ka kram toot jaata hai, aur ghataana bhi overflow hota hai. **Seekh: sirf jawab nahi, helper arrays ke size bhi maayne rakhte hain.**

**Galat mod 4: ek zyada chaudi window.** Front ko sirf tab hatana jab wo `j - k - 1` se purana ho, `k + 1` stops allow karta hai. `k = 2` ke saath `1 1 1 1` par ye 3 print karta hai. **Seekh: window ki seemayein aise case par check karo jahan sirf limit hi hisse ko rokti hai.**

**Galat mod 5: har shuruaat.** Sahi, aur `O(n · k)`. **Seekh: jab har ant ka kaam pichhle ant ke kaam se overlap kare, to ek sliding structure use baant sakta hai.**

#### Ye `O(n + k)` kyun hai?

`m = n + k - 1` shuruaaton me se har ek deque me ek baar aati hai aur zyada se zyada ek baar jaati hai, peeche se (pop) ya aage se (drop). Kisi bhi `while` loop ka har chakkar ek shuruaat hatata hai. To loops kul milakar zyada se zyada `2m` baar chalte hain, aur poora pass `O(n + k)` hai, jo `k ≤ n` hone se `O(n)` hai. Ye phir revision lesson ka cost check hai: `for` ke andar `while` tab linear hai jab har item zyada se zyada ek baar hate.

#### Signals sunna

- "Stop `n` ke baad stop `1` aata hai": ek **ring**. Array double karo.
- "Lagaatar stops", "hisse ka total": **prefix sums** har hisse ko ek antar bana dete hain.
- Chalte ant ke liye "zyada se zyada `k`": ek **sliding window**. Hume uska minimum chahiye, aur window ek-ek kadam chalti hai: ek **monotonic deque**.
- "Negative ho sakta hai" aur "kam se kam ek": jawab ki shuruaati value maayne rakhti hai.

Deque kyun, stack kyun nahi? Window apni **sabse purani** shuruaatein aage se khoti hai aur nayi peeche jodti hai. Stack sirf ek sire par kaam kar sakta hai; queue peeche se pop nahi kar sakti. Deque dono karta hai.

> **Note:** `(P[s], s)` ka ek min-heap bhi chalta: har shuruaat push karo, aur jab tak top `j - k` se purana ho, use pop karo. Ye `O(n log n)` hai aur pass hota hai. Deque chhota aur linear hai, aur uska kram (prefix sums aage se peeche badhte) theek monotonic deque chapter ki window-maximum samasyaon ka kram hai, ulta kiya hua.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya prefix sums 64-bit hain, `i % n` se liye `m = n + k - 1` numbers par? Haan.
- Kya nayi shuruaat `j - 1` front padhne se pehle push hoti hai, taaki ek stop ka hissa hamesha ho? Haan.
- Kya back pop `>=` use karta hai, taaki do barabar prefix sums me nayi wali rahe? Haan.
- Kya front tab tak hataya jaata hai jab tak wo `j - k` se purana ho, taaki hisse me zyada se zyada `k` stops hon? Haan.
- Kya `best` har mumkin total se neeche shuru hota hai, 0 par nahi? Haan.
- `n = k = 1` ke liye, line me ek number hai, `j = 1` wahi number deta hai, aur wo negative ho tab bhi print hota hai? Haan.

[[code-tabs]]

C, Java aur JavaScript references deque ko ek array aur `head` aur `tail` index ki tarah rakhte hain. Har shuruaat tail par ek baar likhi jaati hai; head sirf aage badhta hai. Ye queue chapter ka circular-buffer idea hai, bina circle ke, kyunki zyada se zyada `m` shuruaatein hi kabhi aati hain.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Double line ke har ant ke liye deque sabse achhi shuruaat deta hai, aur hum gain dekhte hain aur har wo baar jab wo ab tak ke best ko peeche chhodta hai: 3, phir 4, phir 7.

[[visual:chai-dry-run]]

### Time complexity kya hai?

Prefix sums banana `O(n + k)` hai, aur deque pass `O(n + k)` hai kyunki har shuruaat zyada se zyada ek baar push aur ek baar hatti hai. To Time complexity `O(n + k)` hai, jo `O(n)` hai. Brute force `O(n · k)` hai.

### Space complexity kya hai?

Prefix sums aur deque ke liye `O(n + k)`.

### Dilchasp observations

- Double karna ring ko line bana deta hai, aur limit `k ≤ n` pakka karti hai ki koi hissa khud se kabhi na mile.
- List ghumaane se jawab nahi badalta. Ye ek sasta self-test hai: ek random chhoti ring ghumao aur check karo ki program wahi number print karta hai.
- Prefix sums "`j` par khatam hone wala sabse achha hissa" ko "ek window me sabse chhota prefix sum" bana dete hain, jo akele values ka sawaal hai.
- Yahan deque **minimum** rakhta hai, to uski values aage se peeche badhti hain. Window maximum ke liye wo girti. Code ek tulna ke alawa wahi hai.
- Jab prefix sums sirf girte hain (har stop negative), deque ek shuruaat rakhta hai, aur har hissa ek stop ka hai. Jab wo sirf badhte hain (har stop positive), peeche se kabhi pop nahi hota aur sirf window ki limit kaam karti hai. Hamare tests me dono hain.

### Aam galtiyan

- Wrap bhoolna, ya array double karke ant ko `n` par rok dena.
- Jawab 0 se shuru karna.
- `int` prefix sums.
- Window me off-by-one: `k + 1` stops, ya `k - 1`.
- Nayi shuruaat push karne se pehle front padhna, to deque khaali ho sakta hai.
- Har shuruaat try karna.

### Hamare tests kaunse edge cases check karte hain

Ek stop, kamaata ya ganwaata; `k = 1` aur `k = n`; saare stops negative; saare barabar; aakhri stop se pehle tak ghoomne wala sabse achha hissa; aisa case jahan `k + 1` stops behtar hote; badalte signs wali poori ring, jahan sabse achha ek stop hai; `10^{10}` ke paas totals wali `10^5` stops ki rings; aur bada `k`, jahan har shuruaat try karne ka samay khatam ho jaata hai.

### Interview follow-ups

- "Ye bhi print karo ki sabse achha hissa kahan shuru hota hai aur kitna lamba hai." Jab bhi `best` sudhre, deque ke front se shuruaat rakh lo; lambai `j - front` hai.
- "Kam se kam `L` stops aur zyada se zyada `k`." Tab step `j` par jodne wali nayi shuruaat `j - L` hai, `j - 1` nahi; baaki wahi.
- "Lambai ki koi limit nahi, par ring abhi bhi hai." Tab `k = n`, aur wahi code chalta hai. Kadane trick (total minus sabse bura andar ka hissa) bhi chalti hai, agar tum poore negative case ko sambhalo.
- "Har stop zyada se zyada ek baar, par Raju do alag hisse kar sakta hai." Iske liye window idea ke upar line par ek chhoti DP chahiye; ye achhi agli exercise hai.
- "Do thele ek hi stop se ulti dishaon me chalte hain." Tab clockwise aur anticlockwise dono hisse ring ke runs hain; ulti list par bhi wahi pass chalao, aur kahani jaisa maange waise jodo.
- "Kamaai har shaam badalti hai, aur sawaal har shaam poochha jaata hai." Tab prefix sums bhi badalte hain; sums aur sabse achhe prefix aur suffix rakhne wala segment tree har badlaav par `O(log n)` me har shaam ka jawab deta hai.

**Reflection: is samasya ne revision ke teen tools jode. Double karne ne ring ko kaat kar khola, prefix sums ne har hisse ko ek antar banaya, aur monotonic deque ne shuruaaton ki sliding window ka sabse chhota prefix sum rakha, to har ant ka jawab amortized `O(1)` me mila.**
