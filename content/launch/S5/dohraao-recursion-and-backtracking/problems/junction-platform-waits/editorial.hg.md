## Samasya

**Arrival minutes ki do sorted lists ek platform share karti hain. Trains arrival ke kram me jaati hain, tie par main line pehle, aur har train platform ko `a` ya `b` minute rakhti hai. Print karo ki kitni trains intezaar karti hain aur kul intezaar kitna hai.**

```text
Input      Output
3 2 3 2    4 11
1 4 9
2 4
```

Kram hai main 1, branch 2, main 4, branch 4, main 9. Wo 1, 4, 6, 9 aur 11 par andar aati hain. Intezaar 0, 2, 2, 5 aur 2 hain: chaar trains intezaar karti hain, kul 11 minute.

## Samasya samjho

Turant code par mat koodo. Ye revision ki samasya hai, to pehle poochho ki kaun se tools chahiye. Do lists, **dono pehle se sorted**, ko **ek kram** banna hai. Ye merge sort ka **merge step** hai. Phir hum us kram par ek baar chalte hain aur saath-saath **ginte** hain. To plan ke do hisse hain: merge, phir simulate.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan teen sawaal sab kuch tay karte hain: "tie par pehle kaun?", "jo train theek tab aaye jab platform khaali ho, kya wo intezaar me gini jaati hai?" aur "total kitna bada ho sakta hai?"

Chalo statement ko uske **key hisson** me todte hain:

- **Ek hi platform** hai. Ek baar me ek hi train use karti hai.
- Trains **arrival ke kram** me jaati hain, jo pehle aaye wo pehle.
- **Ek hi minute** par **main line pehle** jaati hai. Ek line ke andar list ka kram rehta hai.
- Main-line train ko **`a` minute**, branch-line train ko **`b` minute** chahiye. Ye alag ho sakte hain.
- Train **intezaar** karti hai jab wo platform khaali hone se pehle aati hai. **Theek** khaali hone wale minute par aana intezaar **nahi** hai.
- Hum **do numbers** print karte hain: kitni trains ne intezaar kiya, aur intezaar ka jod.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
pair<long long, long long> platformWaits(mainTimes, branchTimes, a, b) {
    // i points into mainTimes, j into branchTimes
    // while a train is left: take the earlier front train (main on a tie)
    //     it moves in at max(arrival, freeAt); count its wait
    //     the platform is busy until moveIn + its time
    // return {waited, total}
}
```

Har line abhi nahi pata. Par ye pata hai ki function dono lists par ek baar chalta hai aur teen chalte numbers rakhta hai: platform kab khaali hai, kitno ne intezaar kiya, aur total.

### Input ke baare me sawaal

- Kya koi list khaali ho sakti hai? **Haan.** `n = 0` ya `m = 0` chalega, par dono nahi.
- Kya lists sorted hain? **Haan**, sabse pehle wala pehle. Ek list ke andar barabar minutes chalte hain.
- Kya `a` aur `b` alag ho sakte hain? **Haan.** Isiliye tie ka niyam maayne rakhta hai.
- Kitni trains? **Har line par `5 · 10^4` tak**, to kul `10^5` tak.
- Minutes kitne bade hain? **`10^6` tak.** Platform times **`10^4` tak** hain.

### Output ke baare me sawaal

- Ginti kitni badi hai? **Zyada se zyada `10^5`.**
- Total kitna bada hai? Agar saari `10^5` trains ek hi minute me aayein aur har ek ko `10^4` minute chahiye, to `k`-vi train lagbhag `k · 10^4` intezaar karti hai. Jod lagbhag `10^4 · (10^5)^2 / 2 = 5 · 10^13` hai. Iske liye **64 bits** chahiye.

> **Note:** Har ek intezaar `int` me aa jaata hai: zyada se zyada lagbhag `10^9`. Bahut se intezaaron ka **jod** nahi aata. Hamesha poochho ki totals kitne bade hote hain, sirf items nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a = 3, b = 2, main 1 4 9, branch 2 4   ->  4 11
```

**Kyun ye example?** Ye pehla sample hai, aur isme ek tie hai: ek main-line aur ek branch-line train dono minute 4 par. Main train pehle jaati hai aur 2 intezaar karti hai; branch train 5. Agar branch train pehle jaati, to wo 2 intezaar karti aur main train 4: total 10 hota, 11 nahi. To tie ka niyam jawab badalta hai.

```text
a = 5, b = 1, main 10 10, branch 3 4 10 12   ->  3 24
```

**Kyun ye example?** Ye doosra sample hai. 3 wali branch train platform ko 4 tak rakhti hai, aur agli branch train **theek** 4 par aati hai. Wo turant andar jaati hai aur intezaar **nahi** karti. Baad me teen trains minute 10 ki do main trains ke peeche line lagati hain.

```text
a = 2, b = 2, main (empty), branch 1 1 1   ->  2 6
```

**Kyun ye example?** Ek list khaali hai. Teeno trains saath aati hain. Pehli 1 par andar jaati hai, doosri 3 par (2 intezaar), teesri 5 par (4 intezaar). Jo merge **ek** list khatam hote hi ruk jaata hai, wo yahan kisi ko serve nahi karta.

Kuch observations:

- Serve hone ka kram theek do lists ka **merged kram** hai, tie main line ko. Aur kuch ise tay nahi karta.
- Train **`max(arrival, freeAt)`** par andar jaati hai, jahan `freeAt` wo minute hai jab platform khaali hota hai. Uska intezaar ye minus uska arrival hai.
- Train andar jaane ke baad platform **`moveIn + its time`** tak busy hai.
- Hume kabhi peeche nahi dekhna padta. Har train ko sirf pichhli train ka `freeAt` chahiye. To ek pass kaafi hai.

### Brute force

Sabse seedha idea: saari trains ko line ke tag ke saath ek list me daalo, use sort karo, aur simulate karo.

```python
trains = [(t, 0) for t in main_times] + [(t, 1) for t in branch_times]
trains.sort()
free = waited = total = 0
for arrive, line in trains:
    start = max(arrive, free)
    if start > arrive:
        waited += 1
        total += start - arrive
    free = start + (a if line == 0 else b)
```

Main line ka tag 0 hone se sort tie par main train ko pehle rakhta hai, kyunki Python tuples ko item by item milata hai. Ye sahi hai, aur testing ke liye achha judge hai. Par ye jo mila uski **kadar nahi karta**: dono lists pehle se sorted hain, aur hum unhe `O((n + m) log(n + m))` time me tuples ki ek extra list ke saath phir sort karte hain.

### Optimal

Chalo sort ki jagah **merge** karte hain. Ek pointer `i` main list ke aage rakho aur ek pointer `j` branch list ke aage. Har kadam par agli aane wali train do aage wali trains me se ek hai:

- Agar branch list khatam (`j == m`), to **main** train lo.
- Warna agar main list khatam nahi aur `mainTimes[i] <= branchTimes[j]`, to **main** train lo. `<=` hi tie ka niyam hai: barabar minutes main line ko.
- Warna **branch** train lo.

Phir use serve karo:

- `start = max(arrive, freeAt)`, `wait = start − arrive`.
- Agar `wait > 0`: ek aur train ne intezaar kiya, aur `wait` total me jodo.
- `freeAt = start + dur`, jahan `dur` `a` ya `b` hai.

```python
while i < n or j < m:
    if j == m or (i < n and main_times[i] <= branch_times[j]):
        arrive, dur = main_times[i], a
        i += 1
    else:
        arrive, dur = branch_times[j], b
        j += 1
    start = max(arrive, free)
    wait = start - arrive
    if wait > 0:
        waited += 1
        total += wait
    free = start + dur
```

Merged kram sahi kyun hai? Dono lists sorted hain, to sabse pehli bachi hui train hamesha do me se kisi ek list ke aage hoti hai. Dono aage wali trains ko milane se wo mil jaati hai. Yahi wajah hai ki merge sort ka merge step kaam karta hai.

Loop ki condition dekho: `i < n or j < m`. Ye tab tak chalta hai jab tak **kisi bhi** list me trains hain. Andar ke checks `j == m` aur `i < n` pakka karte hain ki hum kabhi list ke end ke paar nahi padhte. Ye ek loop bachi hui trains bhi sambhaalta hai, to bhoolne ke liye koi alag "baaki copy karo" loop nahi hai.

Ab pehle sample ka hand run karte hain. `a = 3`, `b = 2`, main `1 4 9`, branch `2 4`. Hum pointers, li gayi train, aur platform likhte hain:

```text
i  j  take          arrive  start  wait  freeAt  waited  total
0  0  main (1<=2)   1       1      0     4       0       0
1  0  branch (4>2)  2       4      2     6       1       2
1  1  main (4<=4)   4       6      2     9       2       4
2  1  branch (9>4)  4       9      5     11      3       9
2  2  main (j==m)   9       11     2     14      4       11
```

Teesri row tie hai: `4 <= 4`, to main train pehle jaati hai. Aakhri row bachi hui train hai: branch list khaali hai, to main train bina milaaye li jaati hai. Jawab `4 11` hai.

Aur doosra sample, `a = 5`, `b = 1`, main `10 10`, branch `3 4 10 12`:

```text
i  j  take            arrive  start  wait  freeAt  waited  total
0  0  branch (10>3)   3       3      0     4       0       0
0  1  branch (10>4)   4       4      0     5       0       0
0  2  main (10<=10)   10      10     0     15      0       0
1  2  main (10<=10)   10      15     5     20      1       5
2  2  branch (i==n)   10      20     10    21      2       15
2  3  branch (i==n)   12      21     9     22      3       24
```

Row 2 "theek khaali" wala case hai: platform 4 par khaali hai aur train 4 par aati hai. `start = 4`, `wait = 0`, to wo gini nahi jaati. Jawab `3 24` hai.

Do aur plans dimaag me aate hain, aur dono buray hain. Pehla hai **minute by minute simulate** karna: har minute dekho kaun aaya aur platform khaali hai ya nahi. Par aakhri train lagbhag minute `10^6 + 10^5 · 10^4` ke paas andar ja sakti hai, lagbhag `10^9`. Ek arab minutes par loop bahut dheema hai, aur unme se lagbhag saare minute khaali hain. Hamara loop seedha ek train se agli par koodta hai, to khaali minutes ki koi keemat nahi.

Doosra hai merge ko **recursion** se likhna, jaise chapter 5 ne pehli baar dikhaya: "chhota aage wala lo, phir baaki ko merge karo". Sochne ka ye achha tareeka hai, aur leap of faith ise sahi saabit karta hai. Par har train ek frame jodti hai, aur `10^5` trains ke saath ye `10^5` frames hain: Java ke default stack ke liye bahut gehra aur C++ me seema ke paas. Loop wahi kaam bina kisi stack ke karta hai. **Jab recursion sirf ek call kare aur uske lautne ke baad kuch na kare, to use loop bana do.**

> **Note:** Merge har train ko ek baar dekhta hai aur uske liye `O(1)` kaam karta hai. To poora jawab `O(n + m)` ka hai, utna jitna sirf input padhne me lagta hai. Input padhne se behtar tum nahi kar sakte.

Ab galat mod. Chaar hain, aur har ek aisi galti hai jo learners sach me karte hain.

**Galat mod 1: tie galat taraf.** Koi `mainTimes[i] < branchTimes[j]` likhta hai. Tab tie par branch train pehle jaati hai. Jab `a == b`, kisi ko pata nahi chalta: intezaar trains ke beech adal-badal jaate hain, par jod wahi rehta hai. Jab `a != b`, jawab badal jaata hai, jaise pehle sample me: 11 ki jagah 10. **Seekh: merge ka tie niyam ek akshar hai, `<=` ya `<`. Padho kaun si taraf jeetti hai, aur alag platform times ke saath ek tie jaancho.**

**Galat mod 2: total 32 bits me.** Har intezaar `int` me aata hai, to `int total` surakshit lagta hai. Par rush hour me `10^5` trains lagbhag `5 · 10^13` tak jud jaati hain, aur `int` ghoom jaata hai. **Seekh: jod ka type sabse bade jod se tay hota hai, sabse bade item se nahi.**

**Galat mod 3: bachi hui trains nahi.** Kitaabi merge me ek loop `while (i < n && j < m)` hota hai aur phir do aur loops jo baaki copy karte hain. Koi pehla loop likhta hai aur baaki do bhool jaata hai. Ek line khatam hone ke baad ki har train kabhi serve nahi hoti, aur uska intezaar kho jaata hai. Khaali list ke saath to koi serve hi nahi hota. **Seekh: merge ke baad poochho "agar ek list khaali ho to?" aur "agar ek list pehle khatam ho to?". `||` wala ek loop is samasya se bachata hai.**

**Galat mod 4: "khaali hote hi aana" ko intezaar ginna.** Koi train ko intezaar me ginta hai jab `arrive <= freeAt`. Par jo train theek `freeAt` par aati hai wo turant andar jaati hai, 0 intezaar ke saath. Total sahi rehta hai, kyunki 0 judta hai, par ginti zyada ho jaati hai. Doosra sample ise pakadta hai: ye 3 ki jagah 4 print karega. **Seekh: us value se gino jo tumne asal me nikaali (`wait > 0`), kisi alag comparison se nahi jo usse asahmat ho sakta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya tie **main line** ko jaata hai? Haan, `mainTimes[i] <= branchTimes[j]`.
- Kya loop tab tak chalta hai jab tak **kisi bhi** list me trains hain? Haan, `i < n || j < m`.
- Kya pointers padhne se **pehle** jaanche jaate hain? Haan, `j == m` aur `i < n` pehle aate hain.
- Kya intezaar sirf tab gina jaata hai jab wo **0 se zyada** ho? Haan.
- Kya total **64-bit** hai? Haan, `long long` / `long`.
- Kya hum kuch sort karte hain? **Nahi.** Lists pehle se sorted hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain. Dekho har train kis list se aati hai, aur `freeAt` baad ki trains ko kaise peeche dhakelta hai.

[[visual:junction-platform-dry-run]]

### Time complexity kya hai?

Loop ka har chakkar ek train serve karta hai aur ek pointer aage badhata hai, to theek `n + m` chakkar hain, har ek `O(1)` kaam. Time complexity `O(n + m)` hai, lagbhag `10^5` steps. Sort wala brute force `O((n + m) log(n + m))` hai.

### Space complexity kya hai?

Do input lists ke alawa hum kuch hi numbers rakhte hain: do pointers, `freeAt`, ginti aur total. Ye `O(1)` extra space hai. Brute force ek teesri list banata hai, `O(n + m)`.

### Dilchasp observations

- Yahan merge kabhi merged list nahi banata. Wo har train ko chune jaate hi **use** kar leta hai. Bahut si merge samasyaein aisi hain: tumhe items ko sorted kram me sirf dekhna hai, wo kram rakhna nahi.
- Jab `a == b`, tie ka niyam dono jawabon me se koi nahi badalta. Andar jaane ke minutes ka set wahi rehta hai, sirf unme trains adal-badal jaati hain. Hamare tests hamesha `a != b` ke saath bhi tie karte hain, to galat tie niyam pakda jaata hai.
- Train **theek tab** intezaar karti hai jab wo `freeAt` se pehle aati hai. To intezaar karne wali trains wo hain jo busy daur me aati hain, aur busy daur tab khatam hota hai jab pehli baar koi train `freeAt` par ya uske baad aaye.
- Jawab sirf merged kram aur do platform times par nirbhar hai. Agar har minute ko ek hi raashi se khisakao, to dono numbers waise hi rehte hain. Hand run ke liye ye ek tez sanity check hai: sample ko minute 0 se shuru karne ke liye khisakao aur tumhe phir se `4 11` milna chahiye.
- Yahi code `k` lines ke liye bhi chalta hai: `k` aage wali trains milao aur sabse pehli lo, tie par sabse chhota line number jeete. Bade `k` ke liye heap use karoge, jo k-way merge hai.

### Khud kaise test karein

Sort wale brute force ko judge banao aur bahut se chhote random cases par milao: har line par 10 trains tak, minutes 20 tak, taaki ties aur lines aksar banein. Unme se zyaadatar me `a != b` rakho, warna tie ka bug chhup jaata hai. Khaali list wale cases jodo, aur aise cases jahan trains theek `freeAt` par aayein. 32-bit total ke liye ek bada case banao jahan saari trains ek hi minute me aayein.

### Aam galtiyan

- Merge me `<=` ki jagah `<`, to tie branch line jeetti hai.
- Total ke liye `int`.
- `&&` wala merge loop aur bachi hui trains ke loops nahi.
- Theek `freeAt` par aane wali train ko intezaar me ginna.
- Phir se sort karna, ya khaali list ke end ke paar padhna.

### Hamare tests kaun se edge cases jaanchte hain

Kul ek train; khaali main line aur khaali branch line; `a != b` ke saath lines ke beech ties; ek line ke andar ties; trains jo theek platform khaali hone par aati hain; lambe gap jahan koi intezaar nahi karta (jawab `0 0`); rush jahan har train ek hi minute me aati hai aur total `2^31` paar karta hai; aur har line par `5 · 10^4` trains.

### Interview follow-ups

- "Har train ke andar jaane ka minute print karo." Wahi loop rakho aur merged kram me har train ka `start` likho.
- "Do platforms hain." Tab train wo platform leti hai jo pehle khaali ho. Dono `freeAt` values rakho aur chhoti wali use karo; bahut se platforms ke liye unhe heap me rakho.
- "Lists sorted nahi hain." Pehle har list sort karo, phir merge. Ya saari trains ek saath sort karo, jo brute force hai.
- "Sabse lamba intezaar kis train ne kiya?" Ab tak dekha sabse bada `wait` rakho, aur uski train ki line aur jagah. Agar do trains barabar intezaar karein, to tay karo kaun si batani hai, aur code se pehle interviewer ko bata do.
- "Trains der se bhi niklein jab platform ek goods train ke saath share ho jo ek fixed minute par aati hai." Goods train ko ek item wali teesri sorted list maano. Merge ko parwaah nahi ki item kahan se aaya, sirf ye ki kab aaya.

**Seekh: jab do lists pehle se sorted hon, to unhe dobara sort karne ki jagah do pointers se merge karo, aur tie ka niyam soch-samajh kar tay karo. Phir ek pass ko wo kuch chalte numbers uthane do jo chahiye, aur totals ko sabse bade jod ke hisaab se rakho, sabse bade item ke hisaab se nahi.**
