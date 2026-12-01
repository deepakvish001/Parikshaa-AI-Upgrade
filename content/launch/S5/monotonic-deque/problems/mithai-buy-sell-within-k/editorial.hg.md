## Samasya

**Khoye ke daam `p[1..n]` aur kharab hone ki limit `k` di gayi hai. Ek khareed ka din `i` aur ek bechne ka din `j` chuno jahan `1 ≤ j − i ≤ k`. Sabse bada profit `p[j] − p[i]` print karo. Profit negative ho sakta hai, kyunki trade zaroori hai. `t` seasons hain, aur saare seasons ke din milkar zyada se zyada `10^5` hain.**

```text
Input              Output
1                  5
7 2
1 6 4 7 5 8 3
```

Din 1 par 1 me khareedo aur din 2 par 6 me becho: profit 5. Bahut sasta din 1 mehenge din 6 (daam 8) ke saath nahi jud sakta, kyunki khoya 5 din rukega aur `k` sirf 2 hai.

## Samasya samjho

Seedhe code par mat koodo. Sahi niyam samajhne me laga ek minute baad ki debugging ka ek ghanta bachata hai.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Khareedo phir becho" wali samasyaon me hamesha teen cheezen poochho: "kya trade karna zaroori hai?", "kya ek hi din khareed aur bech sakte hain?" aur "dono din kitne door ho sakte hain?". Har jawab code me alag jagah badlaav laata hai.

Statement ko uske **key parts** me todte hain:

- Hum **do din** chunte hain, ek khareed ka din `i` aur ek bechne ka din `j`.
- Bechne ka din khareed ke din ke **strictly baad** aata hai: `j − i ≥ 1`.
- Bechne ka din khareed ke **zyada se zyada `k` din** baad aata hai: `j − i ≤ k`.
- Trade **zaroori** hai. Agar har allowed jodi me paisa doobta hai, to bhi hum sabse achhi jodi print karte hain, ek negative number.
- Har season (test case) **alag** hai.

Koi bhi logic likhne se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def best_trade(p, k):
    # p: prices of the days, from day 1 to day n (index 0 to n - 1 in code)
    # k: the khoya must be sold at most k days after it was bought
    # return: the largest p[j] - p[i] over all 1 <= j - i <= k
    ...
```

Andar kya hoga ye abhi nahi pata. Par input, output aur size pata hai.

### Input ke baare me sawaal

- Ek season me kitne din? **2 se `10^5` tak.** To kam se kam ek allowed jodi hamesha hoti hai: din 1 aur din 2.
- `k` kitna bada? **1 se `n − 1` tak.** `k = n − 1` par asal me koi limit nahi; `k = 1` par sirf padosi ginte hain.
- Daam kya hain? **1 se `10^5` tak ke poore numbers.** Na zero, na negative.
- Kya daam dohra sakte hain? **Haan.** Kai dinon ka daam same ho sakta hai.
- Kitne seasons? **`10^4` tak**, par saare din milkar zyada se zyada `10^5`.

### Tareeke ke baare me sawaal

- Kya har jodi try kar sakte hain? **Sahi hai, par dheema.** `n = 10^5` aur `k = 5 · 10^4` par lagbhag `3.75 · 10^9` allowed jodiyan hain.
- Kya daam sort kar sakte hain? **Nahi.** Dinon ka order hi poori baat hai: khareed ka din bechne ke din se pehle aana chahiye.
- Kya jawab dene wale din bhi chahiye? **Nahi**, sirf profit.

### Output ke baare me sawaal

- Kya jawab negative ho sakta hai? **Haan.** Agar daam sirf girte hain, to har trade me ghaata hai.
- Kya jawab 0 ho sakta hai? **Haan**, jaise jab saare daam barabar hon.
- Kitna bada ho sakta hai? `1 − 10^5 = -99999` aur `10^5 − 1 = 99999` ke beech. 32-bit `int` kaafi hai. Is chapter ki un gini-chuni samasyaon me se ek jahan overflow jaal nahi hai.

Ab niyam pata hain. Hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Examples me din 1 se gine jaate hain, statement ki tarah.

```text
p = 5 9, k = 1
only pair: buy day 1, sell day 2 -> 9 - 5 = 4
answer 4
```

**Kyun ye example?** Sabse chhota input. Theek ek jodi hai, to jawab tay hai.

```text
p = 9 7 4 2, k = 1
pairs: 7 - 9 = -2,  4 - 7 = -3,  2 - 4 = -2
answer -2
```

**Kyun ye example?** Har jodi me ghaata hai. Jawab sabse chhota ghaata -2 hai, 0 nahi. Jo solution apna jawab 0 se shuru karta hai wo yahan 0 print karta hai aur galat hai.

```text
p = 1 5 9 3
k = 1:  5 - 1 = 4,  9 - 5 = 4,  3 - 9 = -6            answer 4
k = 2:  also 9 - 1 = 8 and 3 - 5 = -2                answer 8
```

**Kyun ye example?** Wahi daam alag `k` ke liye alag jawab dete hain. Sasta din 1 din 3 ki madad tabhi karta hai jab khoya 2 din ruk sake. Window ka off-by-one theek yahin dikhta hai.

```text
p = 1 6 4 7 5 8 3, k = 2
sell day 2: buy days 1        cheapest 1  -> 6 - 1 = 5
sell day 3: buy days 1..2     cheapest 1  -> 4 - 1 = 3
sell day 4: buy days 2..3     cheapest 4  -> 7 - 4 = 3
sell day 5: buy days 3..4     cheapest 4  -> 5 - 4 = 1
sell day 6: buy days 4..5     cheapest 5  -> 8 - 5 = 3
sell day 7: buy days 5..6     cheapest 5  -> 3 - 5 = -2
answer 5
```

**Kyun ye example?** Ye pehla sample hai. Bechne ke din ke hisaab se likhne par pattern turant dikhta hai: har bechne ke din ke liye hume sirf **sabse sasta** allowed khareed ka din chahiye.

Jo dikha use likh lete hain:

- Fixed bechne ke din `j` ke liye profit `p[j] − p[i]` tab sabse bada hai jab `p[i]` **sabse chhota** ho.
- `j` ke allowed khareed ke din uske **theek pehle ke `k` din** hain: `j − k .. j − 1` (din 1 par kate hue).
- Jab `j` ek din daayen khisakta hai, khareed ke dinon ka block bhi ek din khisakta hai: ek din daayen judta hai, ek din baayen se nikal sakta hai.
- To "har `j` ke liye sabse sasta khareed ka din" wala sawaal ek **sliding window minimum** hai.

### Brute force

Har bechne ka din `j` try karo, aur har ek ke liye usse pehle ke `k` khareed ke din scan karo.

```python
def best_trade(p, k):
    best = None
    for j in range(1, len(p)):
        for i in range(max(0, j - k), j):
            if best is None or p[j] - p[i] > best:
                best = p[j] - p[i]
    return best
```

Ye **`O(n · k)`** hai. `n = 10^5` aur `k = 5 · 10^4` par lagbhag `3.75 · 10^9` steps: har language me bahut dheema. Hamare anti tests theek aise hi bane hain. Brute force phir bhi kaam ka hai: chhota hai aur saaf sahi hai, to chhote inputs par fast solution check karne ke liye use karte hain.

Dhyaan do ki `best` "abhi kuch nahi" (`None`) se shuru hota hai, 0 se nahi. Is par neeche wapas aayenge.

`O(n · k)` se tez kya ho sakta hai? Aam dibbe dekhte hain:

- **Sorting** ke saath `O(n log n)`: sorting dinon ka order tod deti hai, aur order hi tay karta hai ki kaunsi jodiyan allowed hain. Seedhe kaam ka nahi.
- Pichhle `k` daamon ki **heap** ke saath `O(n log n)`: ho sakta hai. Har din push karo, aur jab upar wala sabse sasta din `j − k` se purana ho, use pop karo aur phir dekho. Ye chalta hai, par heap aur ek extra `log` chahiye.
- Saare pichhle dinon ke **running minimum** ke saath `O(n)`: ye bina time limit wala classic "sasta khareedo, mehenga becho" hai. Yahan fail hota hai, kyunki poore season ka sabse sasta din bahut purana ho sakta hai.
- **Monotonic deque** ke saath `O(n)`: lesson ka sliding window minimum. Har din ek baar aata hai aur ek baar jaata hai.

> **Note:** Running minimum se bachna hai. Pehle sample me wo din 1 (daam 1) ko din 6 (daam 8) ke saath jodkar 7 print karega. Khoya 5 din rukega, to ye jodi allowed nahi. Jab bhi samasya "`k` ke andar" kahe, khud se poochho: kaunsi purani values bhoolni hain, aur kab?

**Galat mod.** Pehli koshish aksar ye hoti hai: pichhle `k` daamon ka minimum ek variable `low` me rakho. Naya din aaye to `low = min(low, new price)`. Jab koi din window se nikle... use `low` se hatana hoga. Agar nikalne wala din hi minimum tha, to naya minimum kya hai? Ek variable doosra sabse chhota yaad nahi rakhta, na teesra. Window phir se scan karni padegi, aur hum wapas `O(n · k)` par hain. **Seekh: ek akela "ab tak ka best" bhool nahi sakta. Jab purani values nikalni hon, kuch candidates ko order me rakhna padta hai, taaki best ke nikalte hi agla best taiyaar ho.**

### Optimal

Kaun se candidates rakhne hain? Window ke do khareed ke din `x < y` dekho jahan `p[x] ≥ p[y]`. Din `y` **naya** hai (window me zyada der rehta hai) aur **mehenga nahi**. Har aane wala bechne ka din jo `x` use kar sakta hai, `y` bhi use kar sakta hai, aur `y` kam se kam utna hi sasta hai. To `x` dobara kabhi sabse sasta choice nahi banega. Use hamesha ke liye phenk sakte hain.

Aise saare bekaar din phenkne ke baad, jo din bachte hain unke daam purane se naye tak **badhte** hain. Sabse purana bacha din sabse sasta hai. Ye bilkul lesson wala deque hai:

- deque **dinon ke indices** rakhta hai, sabse purana front par, sabse naya back par;
- unke daam front se back tak **badhte** hain;
- **front** sabse sasta allowed khareed ka din hai.

Har bechne ke din `j` ke liye (doosre din se), is order me:

1. **Din `j − 1` jodo** ek sambhav khareed ke din ki tarah. Use back par push karne se pehle, back se har wo din pop karo jiska daam `≥ p[j − 1]` hai: wo din purane hain aur saste nahi, to bekaar.
2. **Bahut purane din hatao.** Jab tak front ka index `< j − k` hai, front se pop karo. Tab khareeda khoya din `j` se pehle kharab ho jaayega.
3. **`j` ka jawab padho.** Front sabse sasti khareed hai, to din `j` par khatam hone wala best trade `p[j] − p[front]` hai.
4. Poora best update karo.

Step `j` ki shuruaat me din `j − 1` kyun judta hai, din `j` kyun nahi? Kyunki khareed ka din bechne ke din se **strictly pehle** hona chahiye. Agar din `j` khud push kar diya, to front din `j` ho sakta hai, aur "trade" ek hi din khareed aur bech kar profit 0 dega. Girte daamon wale season me ye ghaate ki jagah 0 print karega.

Ye raha pehla sample, `p = 1 6 4 7 5 8 3` aur `k = 2`, indices 0 se (kahani ka din `d` code me index `d − 1` hai). Deque front se back tak indices me likha hai, daam brackets me.

```text
j  push j-1   pop back       too old (< j-k)   deque after        buy  profit  best
1  0 (1)      -              -                 0(1)               1    5       5
2  1 (6)      -              -                 0(1) 1(6)          1    3       5
3  2 (4)      1 (6)          -                 0(1) 2(4)  -> pop 0 (0 < 1)
                                               2(4)               4    3       5
4  3 (7)      -              -                 2(4) 3(7)          4    1       5
5  4 (5)      3 (7)          2 (2 < 3)         4(5)               5    3       5
6  5 (8)      -              -                 4(5) 5(8)          5    -2      5
```

Jawab 5 hai. Row `j = 3` dekho: sasta index 0 front se nikalta hai kyunki wo bahut purana hai, aur usi waqt index 1 back se nikla kyunki index 2 sasta hai. Deque **dono siron** par kaam karta hai, aur yahan dono sire ek hi step me kaam karte dikhte hain.

Row `j = 5` dekho: index 0 ke baad index 2 (daam 4) ab tak ke saare dinon me sabse sasta hai, par `j = 5` ke liye wo bahut purana hai (`2 < 5 − 2 = 3`), to nikal jaata hai. Sabse sasta **allowed** din index 4 hai, daam 5 ke saath.

Ab doosra sample haath se check karte hain, kyunki usme jaal hain.

- Season 1: `9 7 4 2` aur `k = 1`. Har step me theek ek allowed khareed ka din hai, pichhla din. Profits -2, -3 aur -2 hain. Best **-2** hai. Agar `best` 0 se shuru kiya hota, to 0 print hota.
- Season 2: `4 4 4 4 4` aur `k = 3`. Jab hum ek din push karte hain, back ka daam same hai, `4 ≥ 4`, to wo pop hota hai: deque me hamesha bas sabse naya din rehta hai. Har profit 0 hai. Jawab **0** hai.
- Season 3: `3 10` aur `k = 1`: ek jodi, **7**.

`≥` par pop kyun, sirf `>` par kyun nahi? Yahan dono sahi hain. `≥` ke saath same daam wala purana din pop hota hai aur naya rehta hai; deque chhota rehta hai. `>` ke saath dono rehte hain, aur front purana wala hai; wo pehle window se nikalta hai, aur phir same daam wala naya din jagah leta hai. Dono tarah front ka daam sabse sasta allowed daam hai. Hum `≥` lete hain kyunki isme kam elements rehte hain.

**Front hamesha sabse sasta allowed din kyun hai?** Saaf likhte hain ki bechne ke din `j` ke step 2 ke baad deque kya vaada karta hai, aur check karte hain ki har step vaada nibhaata hai. Vaade ke teen hisse hain:

1. Deque ka har index `j` ke liye allowed khareed ka din hai: wo `j − k .. j − 1` me hai.
2. Daam front se back tak strictly badhte hain.
3. Har allowed khareed ka din jo deque me **nahi** hai, uska deque me ek naya din hai jo mehenga nahi.

Hissa 3 sabse zaroori hai: jo din humne phenka uska hamesha ek "replacement" hai jo naya hai aur kam se kam utna sasta, isliye use phenkne se minimum kabhi nahi khoya. Ab steps. Back se pop ek din `x` ko sirf isliye hatata hai kyunki naya din `j − 1` naya hai aur `p[j − 1] ≤ p[x]`; wo naya din hi replacement hai, to hissa 3 tikta hai. Pops ke baad deque ka har bacha daam `< p[j − 1]` hai, to `j − 1` ko back par push karna hissa 2 rakhta hai. Front se pop sirf `j − k` se purane din hatata hai, jo ab allowed nahi, to hissa 1 tikta hai, aur wo hisse 3 ke liye bhi maayne nahi rakhte. Replacement hamesha apne replace kiye din se naya hai, isliye replacement kabhi us din se pehle window se nahi nikalta. Teeno hisson ke saath, sabse sasta allowed din ya to deque me hai ya uska barabar sasta replacement usme hai, aur deque ke andar front ka daam sabse chhota hai. To front ka daam sabse sasta allowed daam hai.

Is tarah ke tark, "har step ke baad kya sach rehta hai", ko **invariant** kehte hain. Har deque problem ke liye ise likhna faayde ka hai, kyunki code chhota hai aur galtiyan steps ke order me chhupti hain, syntax me nahi.

**Doosra galat mod.** Kuch learners running minimum ko aise theek karte hain: "saare pichhle dinon ka minimum rakho, aur agar uska din bahut purana ho, to minimum ko din `j − 1` ke daam par reset kar do". `p = 1 3 2 9` aur `k = 2` try karo. Bechne ke din 4 (daam 9) par poora minimum din 1 hai, bahut purana, to reset din 3 deta hai daam 2 ke saath: profit 7. Ye sanyog se sahi hai. Ab `p = 1 2 5 9` aur `k = 2` try karo: bechne ke din 4 par reset phir din 3 leta hai, daam 5, profit 4. Par din 2 (daam 2) bhi allowed hai aur 7 deta hai. Reset sabse naye din par kood gaya aur beech ka ek sasta allowed din chhod diya. **Seekh: jab best value nikalti hai, agla best window me kahin bhi ho sakta hai. Sirf wo structure jo candidates ko order me rakhta hai use turant de sakta hai.**

**Kitne steps?** Har din ek baar push hota hai. Har din zyada se zyada ek baar pop hota hai, ya to back se (bekaar) ya front se (bahut purana). To `n` dinon ke season ka kul kaam lagbhag `2n` push aur pop plus `n` reads hai: **`O(n)`**. Saare seasons par `O(10^5)`.

Pseudocode:

```text
for each season:
    deque = empty
    best = none
    for j = 1 .. n - 1:
        while deque not empty and p[back] >= p[j - 1]: pop back
        push j - 1 at the back
        while front < j - k: pop front
        profit = p[j] - p[front]
        best = profit if best is none, else max(best, profit)
    print best
```

Jab hum front padhte hain to deque kabhi khaali nahi hota: humne abhi `j − 1` push kiya hai, aur `k ≥ 1` hone se `j − 1 ≥ j − k`, to index `j − 1` kabhi bahut purana nahi hota.

## Code likho

Agar examples aur pseudocode ho gaye, to code chhota hai. Likhne se pehle kuch sanity checks:

- Kya bechne ke dinon ka loop **doosre** din se shuru hota hai (0 se indices me `j = 1`)? Haan; din 1 kabhi bechne ka din nahi ho sakta.
- Kya khareed ka din front check se **pehle** push hota hai, aur wo din `j − 1` hai, `j` nahi? Haan.
- Kya "bahut purana" test `front < j − k` hai, taaki index `j − k` khud rahe? Haan: `j − (j − k) = k`, jo allowed hai.
- Kya `best` "abhi koi trade nahi" se shuru hota hai, 0 se nahi? Haan. C++, Java aur C me hum ise sabse chhote `int` se shuru karte hain; pehla asli profit use hamesha badal deta hai.
- Kya deque **har season ke liye khaali** hota hai? Haan. `bestTrade` ki har call apna deque banati hai. Ek global deque jo kabhi clear nahi hota, pichhle season ke indices rakh leta hai.

C++, Java, C aur JavaScript me hum lesson ki tarah **`head` aur `tail` wala `int[]` deque** use karte hain: `dq[head .. tail − 1]` deque hai. Back par push `dq[tail++] = i` hai, back se pop `tail--` hai, front se pop `head++` hai. Har index zyada se zyada ek baar push hota hai, to size `n` ka array kaafi hai aur kuch bhi khiskaana nahi padta. Python me hum `collections.deque` lete hain, jo dono siron par `O(1)` me pop karta hai.

[[code-tabs]]

> **Note:** C me reference saare seasons ke liye size `10^5 + 5` ka ek buffer rakhta hai aur use `best_trade` ko deta hai. Ye sirf isliye surakshit hai kyunki har call me `head` aur `tail` 0 se shuru hote hain. Memory dobara use karna theek hai; purana saamaan dobara use karna hi bug hai.

## Jaancho aur seekho

Pehla sample dekhte hain: har bechne ke din ke liye deque ka front, profit aur ab tak ka best.

[[visual:khoya-trade-dry-run]]

### Time complexity kya hai?

`n` dinon ke ek season me har index ek baar push aur zyada se zyada ek baar pop hota hai, to Time complexity **`O(n)`** hai. Saare seasons par ye dinon ki kul ginti me linear hai, lagbhag `10^5` saral steps.

```text
method              n = 10^5, k = 5 * 10^4
scan the window     about 3.75 * 10^9 steps
heap of prices      about 1.7 * 10^6 steps
monotonic deque     about 3 * 10^5 steps
```

### Space complexity kya hai?

Worst case me deque ke liye `O(n)`: jab daam roz badhte hain, back se kuch pop nahi hota, aur deque `k` din tak rakhta hai.

### Dilchasp baatein

- Limit `k` ke bina (ya `k = n − 1` ke saath) deque zaroorat se zyada hai: saare pichhle dinon me sabse sasta ek running minimum hai. Window hi hume purane din bhoolne par majboor karti hai, aur bhoolna hi deque ka kaam hai.
- Deque me kabhi `k` se zyada indices nahi hote, kyunki `j − k` se purana kuch bhi front se nikal jaata hai.
- Best trade hamesha poore season ka sabse sasta din use nahi karta. Pehle sample me din 5 ka daam 5 hai aur din 1 ka 1, par din 1 sirf din 2 aur 3 ke kaam ka hai.
- Wahi structure "har khareed ke din ke baad `k` dinon me sabse mehenga bechne ka din" ka jawab bhi deta hai: daayen se girte daamon wale deque ke saath chalo. Dono nazariye ek hi jawab dete hain.
- Agar hume dinon ki jodi bhi chahiye, to `best` sudharne par profit ke saath front index bhi rakh lete.
- Sirf badhte daam deque ke size ke liye worst case hain (back se kuch pop nahi hota), aur sirf girte daam best case (deque me hamesha ek din). Time me dono `O(n)` hi hain; sirf use hui memory badalti hai.
- Kisi bhi output par ek jaldi ka sanity check: jawab kabhi sabse achhe padosi trade, `max(p[j] − p[j − 1])`, se chhota nahi ho sakta, kyunki har `k ≥ 1` ke liye har padosi jodi allowed hai.
- Har bechne ke din ka jawab ek alag chhota sawaal hai ("pichhle `k` me sabse sasta"), aur aakhri jawab unka max hai. Kai window problems ka yahi shape hai: har position par ek window query, phir positions par ek max ya sum.

### Aam galtiyan

- `best` ko 0 se shuru karna. Girte daamon wale season ko negative number print karna chahiye.
- `k + 1` dinon ki window lena (sirf `front < j − k − 1` par pop karna). Khoya ek din zyada ruk jaayega.
- Front padhne se pehle din `j` push karna. Tab ek hi din khareed aur bechne dono ka din ban sakta hai.
- Saare seasons ke liye ek deque rakhna aur use kabhi clear na karna. Pichhle season ke indices naye season ke khareed ke din ki tarah padhe jaate hain.
- Back se pop karte waqt `while` ki jagah `if`: ek push ek saath kai purane dinon ko bekaar bana sakta hai.
- Saare pichhle dinon ka running minimum: sirf `k = n − 1` par sahi.
- Har bechne ke din ke liye poori window scan karna: sahi, par `O(n · k)`.

Kitna pakka ho sakte hain? Ek **stress test**: hazaaron random seasons jinme `n` 12 tak, daam 1 se 5 tak (bahut saare barabar daam paane ke liye) aur har `k` 1 se `n − 1` tak, deque ka jawab brute force se milao. `k + 1` bug aur "0 se shuru" bug kuch hi seasons me dikh jaate hain.

### Hamare tests kaunse edge cases check karte hain

Do din jinme fayda, nuksaan aur koi badlaav nahi; sabse bada fayda aur nuksaan (99999 aur -99999); sirf girte daam, time limit ke saath aur bina; `k = 1`; ek sasta pehla din jo sirf agle `k` dinon ke kaam aata hai; saare barabar daam; wahi daam `k = 1` aur `k = 2` ke saath; ek file me kai seasons; ek sasta din jo aakhir me window se nikalta hai; `10^5` din aur `10^5` ke paas `k`, jahan window scan karne me time khatam ho jaata hai.

### Interview follow-ups

- "Dono din bhi print karo." Best profit sudharne par front index rakho; tie par tay karo ki sabse pehli ya sabse aakhri jodi chahiye, aur usi hisaab se `>` ya `≥` par update karo.
- "Khoye ko **kam se kam** `s` din aur zyada se zyada `k` din rukna hai." Tab `j` ke khareed ke din `j − k .. j − s` hain. Step `j` par din `j − 1` ki jagah din `j − s` push karo; baaki sab wahi.
- "Wo do trade tak kar sakte hain jo overlap na karein." Har din ke liye usse pehle ya usi din khatam hone wala best trade (hamare roz ke profits ka prefix maximum) aur usi din ya baad shuru hone wala best trade (daayen se ulti walk) nikalo, phir har split point par dono jodo.
- "Daam ek-ek karke live aate hain, aur har din ke baad ab tak ka best trade print karna hai." Hamara loop pehle se online chalta hai: wo sirf din `j` tak dekhta hai.
- "Har kilo bechna hai, par wo kai dinon par kitna bhi khareed sakte hain." Tab ye alag samasya hai (profits ka sum, max nahi), aur window quantities bhi rakhegi. Code se pehle poochho.
- "Agar `k` roz badle to?" Agar har bechne ke din `j` ka apna sabse purana allowed khareed ka din `L[j]` hai, aur `j` badhne par `L[j]` kabhi peeche nahi jaata, to wahi deque chalta hai: jab tak front `< L[j]` hai, pop karo. Agar `L[j]` peeche kood sakta hai, to deque toot jaata hai, aur range-minimum structure chahiye.

**Reflection naye idea ko purane se jodta hai: bina limit ka "sasta khareedo, mehenga becho" ek running minimum rakhta hai, par jaise hi purane din bhoolne padte hain, ek number kaafi nahi rehta, aur badhte daamon wala deque theek wahi din rakhta hai jo abhi bhi sabse saste ban sakte hain.**
