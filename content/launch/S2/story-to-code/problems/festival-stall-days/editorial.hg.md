## Samasya

**Ek stall `n` din chalta hai, aur har din ka ek cost aur ek kamaai hai. Din ka profit kamaai minus cost hai. Total profit print karo (ye negative ho sakta hai), sabse achha din (sabse bada profit, tie par pehla), aur lagatar un dinon ki sabse lambi run jinka profit 0 se bada ho.**

```text
Input                                 Output
8                                     330 4 5
100 200 150 300 100 100 250 50
180 150 150 420 160 130 300 90
```

Profits `80 -50 0 120 60 30 50 40` hain. Inka jod 330 hai. Day 4 ka profit sabse bada hai, 120. Day 3 me sirf kharcha nikla, isliye wo profit day nahi, aur sabse lambi run days 4 se 8 hai: 5 din.

## Samasya samjho

Turant code par mat koodo. Ye story ek saath teen sawaal poochhti hai, aur har ek ka apna chhota jaal hai. Lesson wali aadat lagao: **input**, **output** aur **rules** nikaalo, aur baaki sab ko sajawat samjho.

> **Note:** Interview me jab problem kai sawaal poochhe, to unhe number do aur ek-ek karke hal karo. Teen chhote sahi functions likhna aur jaanchna ek bade loop se aasan hai jo sab kuch karta ho.

Chalo statement ko uske **key hisson** me todte hain:

- **Input:** `n`, phir `n` costs ki ek line, phir `n` kamaaiyon ki ek line. Din `i` ka cost `c_i` aur kamaai `e_i` hai.
- **Output:** ek line par **teen numbers**: total profit, sabse achhe din ka **number**, aur sabse lambi run.
- **Rule 1:** din ka profit `earning − cost` hai. Ye **negative** (dheema din) ya **theek 0** (jis din sirf kharcha nikla) ho sakta hai.
- **Rule 2:** total saare profits ka jod hai, aur ye **negative ho sakta hai**.
- **Rule 3:** sabse achhe din ka profit **sabse bada** hai. Tie par, aisa **pehla** din. Din 1 se gine jaate hain.
- **Rule 4:** run matlab **lagatar** din jinka profit **0 se bada** ho. Profit 0 wala din profit day **nahi** hai: wo run tod deta hai.

Asha, Jaipur aur chaat sajawat hain. Zaroori shabd hain "negative ho sakta hai", "unme se pehla", "lagatar" aur "0 se bada".

Koi logic likhne se pehle, chalo code ka dhaancha likhte hain jise hum bharenge:

```cpp
vector<long long> buildProfit(const vector<long long>& cost, const vector<long long>& earn) {
    // box i = earn[i] - cost[i]
}

long long totalProfit(const vector<long long>& profit) { /* sum */ }
int bestDayIndex(const vector<long long>& profit)      { /* first index of the largest */ }
int longestRun(const vector<long long>& profit)        { /* most days in a row with profit > 0 */ }
```

Andar ka code abhi nahi pata. Par ye pata hai ki plan ki do parten hain: pehle do arrays ko profits ke ek array me badlo, phir us ek array ke baare me teen sawaal poochho. Lesson ka "rules nikaalo" aise hi code banta hai: har rule ko apna chhota function milta hai.

### Dinon ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**. Tab wahi din sabse achha din hai, aur run 1 ya 0 hai.
- Kya har din nuksaan ho sakta hai? **Haan**. Tab total negative hai, sabse achha din sabse chhota nuksaan hai, aur run 0 hai.
- Kya har din profit ho sakta hai? **Haan**. Tab run saare `n` din hai, aur wo aakhri din par khatam hoti hai.

### Paise ke baare me sawaal

- Kya cost ya kamaai 0 ho sakti hai? **Haan**. Dono 0 se 10^9 tak jaate hain.
- Ek profit kitna bada ho sakta hai? **-10^9 se 10^9 tak**. Ye `int` me aa jaata hai.
- Total kitna bada ho sakta hai? `3·10^4 × 10^9 = 3·10^13`, dono taraf. Ye `int` me **nahi** aata. Hum `long long` (C++) ya `long` (Java) lete hain.

> **Note:** "Ek din `int` me aa jaata hai" hi jaal hai. Lesson ka rule hai dekho ki tum **kya jodte ho**, ek input number nahi. Yahan 10^9 ke sirf 3 achhe din bhi `3·10^9` dete hain, jo `int` ki lagbhag 2.1·10^9 wali limit se zyada hai.

### Output ke baare me sawaal

- Sabse achha din **din ke number** ki tarah print hota hai, yaani `index + 1`.
- Agar kisi din profit nahi, to run 0 hai, "koi jawab nahi" nahi.
- Total jaisa hai waisa print hota hai, negative ho to minus sign ke saath.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Lesson ki sabse achhi aadat: **pehle ek chhota example haath se hal karo.** Chalo har din ke neeche uska profit likhte hain.

```text
day:     1    2    3    4    5    6    7    8
cost:  100  200  150  300  100  100  250   50
earn:  180  150  150  420  160  130  300   90
profit: 80  -50    0  120   60   30   50   40
```

**Kyun ye example?** Isme ek nuksaan, ek barabari wala din, ek saaf sabse achha din, aur ek lambi run hai jo bilkul aakhri din par khatam hoti hai. Har rule lagta hai, aur numbers itne gol hain ki dimaag me jod sako.

Total: `80 − 50 + 0 + 120 + 60 + 30 + 50 + 40 = 330`. Sabse achha din: day 4 par 120. Runs: akela day 1 (lambai 1), phir day 2 nuksaan, day 3 par 0, phir days 4 se 8 (lambai 5). Jawab `330 4 5` hai.

```text
cost:  10 10 10 10
earn:   5  7  7  3
profit: -5 -3 -3 -7
```

**Kyun ye example?** Har din nuksaan hai. Total `-18` hai. Sabse bada profit `-3` hai, days 2 aur 3 ka barabar, aur pehla day 2 hai. Koi din 0 se upar nahi, isliye run 0 hai. Ye ek saath negatives, tie aur khaali run jaanchta hai.

```text
cost:  5 5 5 5 5 5
earn:  6 6 5 6 6 6
profit: 1 1 0 1 1 1
```

**Kyun ye example?** Barabari wala day 3 do runs ke beech baitha hai. Agar wo profit day ginta, to run 6 hoti; sahi jawab 3 hai. Aur lambi run aakhri din par khatam hoti hai, jo neeche wala doosra jaal pakadti hai.

Haath se chalane ke liye hum pehla example lenge, kyunki usme har tarah ka din hai.

Kuch observations:

- Profit array milte hi teeno sawaal **alag-alag** hain. Har ek array par ek walk hai.
- Total ek **chalta jod** hai. Ye 0 se shuru hota hai, aur ye tab bhi sahi hai jab saare profits negative hon: kisi din ka jod na ho to wo 0 hai.
- Sabse achha din wahi kaam hai jo "kuch numbers me sabse bada": ab tak ke best ka index rakho, aur sirf **strictly** badi value par hilo, taaki barabar dinon me pehla rahe.
- Run ek **reset hone wala counter** hai. Profit day par 1 badhta hai aur kisi bhi aur din wapas 0 ho jaata hai. Jawab wo sabse badi value hai jahan tak ye counter kabhi pahunche.

### Brute force

Run ke liye sabse seedha idea: har din ko start maan kar aazmao, aur tab tak aage chalo jab tak profit 0 se upar rahe. Sabse lambi walk ki lambai jawab hai.

```python
longest = 0
for s in range(n):
    e = s
    while e < n and profit[e] > 0:
        e += 1
    longest = max(longest, e - s)
```

Sabse achhe din ke liye seedha idea bhi utna hi simple hai: sabse achha din wo pehla din `i` hai jise koi doosra din na hara sake, to har `i` ke liye har `j` jaancho.

Dono sahi hain aur un par bharosa aasan hai, isiliye hamara `brute.py` unhe checker ki tarah use karta hai. Par dono `O(n^2)` ho sakte hain. Jab har din profit ho, to day 1 se walk `n` steps leti hai, day 2 se `n − 1`, aur aise hi: lagbhag `n^2 / 2` steps. `n = 3·10^4` par ye `4.5·10^8` hai, Python me bahut dheema, aur ye har jagah kaam dohrata hai: day 5 wali walk day 4 wali walk ka lagbhag sab kuch dohrati hai.

### Optimal

Brute force ki barbaadi hi idea deti hai. Jab hum day 4 se chalte hain aur phir day 5 se, to ek hi baat do baar seekhte hain. Iske bajaye, chalo **ek baar** chalte hain, baayen se daayen, aur ek number rakhte hain: `run`, lagatar profit dinon ki ginti jo **aaj khatam hoti** hai.

- Agar aaj profit 0 se bada hai, to kal khatam hui run ek din lambi ho jaati hai: `run = run + 1`.
- Warna run toot gayi: `run = 0`.

Sabse lambi run wo sabse badi value hai jo `run` kabhi leta hai. To har din, `run` update karne ke baad, hum `longest` update karte hain:

```python
def longest_run(profit):
    longest = 0
    run = 0
    for i in range(len(profit)):
        if profit[i] > 0:
            run += 1
        else:
            run = 0
        longest = run if run > longest else longest
    return longest
```

Total aur sabse achha din, dono ek-ek walk hain:

```python
def total_profit(profit):
    total = 0
    for x in profit:
        total += x
    return total

def best_day_index(profit):
    best = 0
    for i in range(1, len(profit)):
        if profit[i] > profit[best]:
            best = i
    return best
```

Chalo `longest_run` ko pehle example par index 0 se shuru karke haath se chalate hain. `run = 0`, `longest = 0`.

- `i = 0`, profit 80: `80 > 0`, to `run = 1`. `longest = 1`.
- `i = 1`, profit -50: 0 se upar nahi, to `run = 0`. `longest` 1 hi rehta hai.
- `i = 2`, profit 0: `0 > 0`? **Nahi**, to `run = 0`. `longest` 1 hi rehta hai.
- `i = 3`, profit 120: `run = 1`. `longest` 1 hi rehta hai.
- `i = 4`, profit 60: `run = 2`. `longest = 2`.
- `i = 5`, profit 30: `run = 3`. `longest = 3`.
- `i = 6`, profit 50: `run = 4`. `longest = 4`.
- `i = 7`, profit 40: `run = 5`. `longest = 5`.

Loop khatam hota hai aur hum 5 lautate hain. Total 330 aur sabse achhe din `3 + 1 = 4` ke saath, output `330 4 5` hai.

> **Note:** Aakhri step dekho. Run bilkul aakhri din 5 tak pahunchi, aur `longest` ko **usi din**, loop ke andar, iska pata chala. Isiliye hum `longest` har din update karte hain, sirf run tootne par nahi.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar `longest` sirf tab update karte hain jab run **khatam** ho: "nuksaan wale din `run` ko `longest` se milao, phir reset karo". Ye natural lagta hai, kyunki tabhi run poori hoti hai. Par aakhri run kabhi nuksaan wale din se nahi milti; wo array ke end se milti hai. Pehle example par ye code run 1 print karta hai, kyunki 5 wali run loop rukne tak khuli rehti hai. **Seekh: jab tum kisi cheez ko ek event par band karte ho, to poochho ki agar wo event kabhi aaye hi nahi to kya hoga. Ya to loop ke baad ek baar aur jaancho, ya har step par update karo.** Humne har step par update chuna, to bhoolne ko kuch bachta hi nahi.

Doosra galat raasta: `if profit[i] >= 0`. Ye "nuksaan nahi" jaisa padhta hai. Pehle example par ye day 3 ko run me jod deta hai aur 5 ki jagah 6 print karta hai, aur teesre example par 3 ki jagah 6 print karta hai. **Seekh: comparison statement se shabd-dar-shabd utaaro. "0 se bada" matlab `> 0`.**

Teesra: `int total`. Har profit `int` me aa jaata hai, to ye surakshit lagta hai, aur har chhota test pass hota hai. Phir `10^9` profit ke teen din `3·10^9` dete hain, `int` ghoom jaata hai, aur "total" negative nikalta hai. **Seekh: type jod ke liye chuno, ek value ke liye nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya profit `earn[i] − cost[i]` hai, isi kram me? Profit wo hai jo kamaate ho minus jo kharch karte ho.
- Kya C++ aur Java me `total` 64-bit hai? Haan, `long long` / `long`.
- Kya `bestDayIndex` index 0 se shuru hota hai aur sirf `>` par hilta hai? Haan, to barabar dinon me pehla jeetta hai.
- Kya run ka test `> 0` use karta hai, taaki profit 0 wala din use reset kare? Haan.
- Kya `longest` loop ke andar, har din update hota hai? Haan, to aakhri run gini jaati hai.
- Kya hum sabse achhe din ke liye `index + 1` print karte hain? Haan.

[[code-tabs]]

Dekho har function kitna chhota hai. Asli kaam sochne me tha: profits ka ek array, teen chhoti walks, aur code se pehle teeno jaal pakadna.

## Jaancho aur seekho

Chalo pehle sample par `longestRun` ko din-dar-din chalte dekhte hain: profit, current run, aur ab tak ki sabse lambi run.

[[visual:stall-run-dry-run]]

### Time complexity kya hai?

`buildProfit` ek pass hai, aur `totalProfit`, `bestDayIndex` aur `longestRun` bhi. `n` steps ke chaar pass `O(n)` hain. Time complexity `O(n)` hai, aur isse behtar nahi ho sakta, kyunki har din padhna hi padega.

### Space complexity kya hai?

Profit array ke liye `O(n)`, do input arrays ke upar. Teeno sawaal har ek `O(1)` extra lete hain. Hum profit array chhod kar har walk ke andar `earn[i] − cost[i]` nikaal sakte the, par extra array har function ko lagbhag ek idea tak rakhta hai.

### Dilchasp observations

- Brute force har start se chala aur khud ko dohraya. Optimal walk **jo pehle se pata hai** use rakhti hai, aaj khatam hone wali run, aur use ek din badhati hai. "Prefix ka jawab saath le chalo aur badhao" wala ye idea baar-baar wapas aata hai, aage prefix sums aur dynamic programming ki tarah.
- Har step par `longest` update karne se bugs ki ek poori kism hat jaati hai: "loop ke baad" wala koi case bhoolne ko bachta hi nahi.
- Total 0 se shuru hua, aur ye saare nuksaan wale dinon ke liye bhi sahi hai. Sabse achha din **index 0** se shuru hua, ek asli din, profit 0 se nahi, kyunki profits negative ho sakte hain. Do alag shuruaati values, har ek kisi wajah se chuni gayi.
- Barabari wale din do baar maayne rakhte hain: wo run me nahi judte, aur jab baaki har din nuksaan ho to wo phir bhi sabse achha din ho sakte hain.
- Story ko chaar chhote functions me todne se har jaal theek ek jagah rehta hai: sign `buildProfit` me, type `totalProfit` me, tie `bestDayIndex` me, reset aur aakhri run `longestRun` me.

### Aam galtiyan

- Profit 0 wale din ko run me ginna (`>= 0`).
- Run ko sirf tootne par jaanchna, jisse aakhri din tak pahunchi run chhoot jaati hai.
- Total ko `int` me rakhna.
- Sabse achhe din ko index 0 ki jagah "profit 0" se shuru karna, jisse poore nuksaan wale mela ka koi sabse achha din hi nahi bachta.
- Sabse achhe din ke liye `>=` lagana, jo barabar dinon me aakhri batata hai.
- Sabse achhe din ka number ki jagah index print karna.

### Edge cases jo hamare tests jaanchte hain

Barabari wala ek din; har din profit; har din nuksaan; har din barabari; do runs ke beech profit 0 wala din; beech me aur aakhir me sabse lambi run; lambai 1 ki runs; sabse achhe din ke ties; `3·10^9` aur `−3·10^9` ke totals; aur bade values ke saath 30,000 din.

### Interview follow-ups

- "Kya tum ye bhi print kar sakte ho ki sabse lambi run kahan shuru hoti hai?" Wo din yaad rakho jab `run` 1 bana, aur jab bhi `longest` badle use copy kar lo.
- "Lagatar dinon ki kisi bhi run ka sabse achha total kya hai, sirf sabse lambi nahi?" Ye maximum subarray sum hai. Wahi saath-le-chalo-aur-badhao idea kaam karta hai: aaj khatam hone wala sabse achha sum rakho.
- "Kya teeno ek hi loop me kar sakte ho?" Haan, teeno walks ek doosre par tiki nahi, to ek loop total, best index aur run teeno saath update kar sakta hai. Inhe alag rakhna saafi ke liye choice hai, speed ke liye nahi.

**Reflection naye idea ko purane se jodta hai: pichhle chapters ka chalta total aur "ab tak sabse bada" ek naye dost se milte hain, reset hone wala counter, aur use har step par update karna hi aakhri run ko phisalne se rokta hai.**
