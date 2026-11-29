## Samasya

**Har lab `0`s aur `1`s ka ek grid hai jisme har row kuch `0`s ke baad kuch `1`s hai. Sabse zyada `1`s wali row ka bench number (1 se ginte hue) lautao, tie par aisi pehli row, ya `-1` agar grid me ek bhi `1` nahi hai.**

```text
Input          Output
1              2
4 5
0 0 0 1 1
0 1 1 1 1
0 0 1 1 1
0 1 1 1 1
```

Benches me `2`, `4`, `3` aur `4` chalu sockets hain. Bench 2 aur 4 me sabse zyada barabar hain, aur bench 2 pehle aati hai, isliye jawab `2` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi. Ye samasya "sabse bada row sum dhoondho" jaisi lagti hai, aur hai bhi, par isme teen chhote niyam aur ek tohfa chhupa hai. Niyam tay karte hain ki jawab sahi hai ya nahi. Tohfa tay karta hai ki hum kitne tez ho sakte hain.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Kisi bhi "sabse bada kaunsa" wale sawaal me wahi teen sawaal aate hain: tie par kya hota hai, agar koi bhi layak na ho to kya, aur jawab kaise numbered hain?

Chalo statement ko uske **key hisson** me todte hain:

- Input me **kai labs** hain (`t` test cases). Har lab apna alag grid hai, apne `n` aur `m` ke saath.
- Har lab ek `n × m` grid hai jisme **sirf `0` aur `1`** hain.
- Har row **sorted** hai: pehle uske saare `0`, phir saare `1`. Yahi tohfa hai.
- Hum **1 se gina hua bench number** lautate hain, index `i` nahi. Ye zaroori hai: code ki row `i`, bench `i + 1` hai.
- Tie par hum **pehli** bench lautate hain, sabse chhota number.
- Agar grid me **ek bhi `1` nahi** hai, to hum **`-1`** lautate hain. `0` nahi, aur `1` bhi nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int rowWithMostOnes(const vector<vector<int>>& g) {
    int best = -1;   // "no bench yet"
    // look at the rows, update best
    return best;     // a bench number 1..n, or -1
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek lab), bahar kya aata hai (ek number), aur ki `-1` ek natural shuruaat hai, kyunki kuch na milne par yahi jawab hai.

### Labs ke baare me sawaal

- Kitni labs? **10^4 tak.**
- Kul kitne cells? **Zyada se zyada 3·10^5**, saari labs milakar. To har cell padhna theek hai.
- Kya `n` ya `m` 1 ho sakta hai? **Haan**. Lab ek akeli bench ho sakti hai, ya har bench par ek hi socket ho sakta hai.

### Cells ke baare me sawaal

- Kaunsi values? **Sirf `0` aur `1`.**
- Kya rows sorted hain? **Haan**: `0`s phir `1`s. To `0 1 0 1` jaisi row kabhi nahi aati.
- Kya row poori `0`s ho sakti hai? **Haan**. Poori `1`s? **Haan**.
- Kya poora grid `0`s ho sakta hai? **Haan**, aur tab jawab `-1` hai.

### Output ke baare me sawaal

- Har lab ke liye ek line, input ke kram me.
- Jawab `1` aur `n` ke beech hai, ya theek `-1`.
- Tie par sabse chhota bench number.

> **Note:** Upar ka har jawab ek jaal hai jise hamara koi test jaanchta hai. Tie `>=` wale code ko todta hai. Saare zero wali lab `best` ko `0` se shuru karne wale code ko todti hai. Aur `+ 1` bhoolne se saare jawab ek kam aate hain.

Ab hume input aur output samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
0 0 0 1 1
0 1 1 1 1
0 0 1 1 1
0 1 1 1 1      ->  2
```

**Kyun ye example?** Isme alag-alag counts hain (`2`, `4`, `3`, `4`), sabse bada count do baar aata hai, aur best row na pehli hai na aakhri. Ye dimaag me rakhne layak chhota hai aur isme tie ke niyam ka har case hai.

```text
0 0 0
0 0 0          ->  -1
```

**Kyun ye example?** Isme ek bhi `1` nahi hai. Jo code `best` ko `0` se, ya bench `1` se shuru karta hai, wo aisi bench print karta hai jisme kuch nahi hai.

```text
0 0 1
0 0 1
1 1 1          ->  3
```

**Kyun ye example?** Jeetne wali row bilkul aakhri hai. Jo code jaldi ruk jaata hai, ya galti se `n - 1` tak loop karta hai, wo ise chhod deta hai.

```text
1 1
1 1
1 1            ->  1
```

**Kyun ye example?** Har row poori bhari hai aur har row tie karti hai. Jawab pehli bench hai, `1`.

Haath se chalane ke liye hum pehla example lenge. Isme tie hai, beech me jeetne wali row hai, aur rows badhti-ghatti hain.

Kuch observations:

- Ek row me `1`s ki ginti uska **row sum** hai, kyunki har cell `0` ya `1` hai. To seedha idea lesson wala row sum pattern hai.
- Kyunki row sorted hai, uske `1`s daayein sire par ek block hain. Agar pehla `1` column `p` par hai, to row me `m - p` ones hain.
- To **"zyada `1`s" ka matlab hai "block aur baayein se shuru hota hai"**. Rows ko milana yahi milana hai ki unke `1`s kahan se shuru hote hain.
- Hume har cell waise bhi padhna hai, kyunki input saare deta hai. Par padhne ke baad ki **khoj** `n · m` se bahut chhoti ho sakti hai.

### Brute force

Sabse natural pehla idea: har row ke liye uske `1`s gino. Ab tak ki best row aur uska count rakho. Sirf **strictly bada** count best ko badalta hai, taaki tie par pehli row bachi rahe.

```python
def row_with_most_ones(g):
    best = -1
    best_count = 0
    for i in range(len(g)):
        ones = 0
        for x in g[i]:
            ones += x
        if ones > best_count:
            best = i + 1
            best_count = ones
    return best
```

Chalo pehle example par haath se chalate hain, row 0 se shuru karke:

- `i = 0`: `ones = 2`. Kya `2 > 0`? Haan. `best = 1`, `best_count = 2`.
- `i = 1`: `ones = 4`. Kya `4 > 2`? Haan. `best = 2`, `best_count = 4`.
- `i = 2`: `ones = 3`. Kya `3 > 4`? Nahi.
- `i = 3`: `ones = 4`. Kya `4 > 4`? Nahi. Tie bench 2 ko bachata hai.

Hum `2` lautate hain. Sahi. Dekho shuruaati values hamare liye kya karti hain. `best_count = 0` ka matlab hai ki bina `1` wali row kabhi best nahi ban sakti, kyunki `0 > 0` jhooth hai. Aur agar koi row kabhi nahi jeeti, to `best` abhi bhi `-1` hai, jo theek "koi `1` nahi" wala jawab hai. Ek shuruaati value do niyam sambhalti hai.

Ye kitna tez hai? Har lab `n · m` kadam leti hai, aur `n · m` ka jod zyada se zyada `3·10^5` hai. Ye bahut chhota hai. **Ye hal poori tarah accepted hai.** Contest me pehle yahi likhna chahiye.

Par ye tohfe ka bilkul use nahi karta. Agar rows sorted na hoti, tab bhi ye wahi jawab deta. Jab koi problem tumhe ek property de aur tum uska use na karo, to interviewer lagbhag hamesha poochhega: "kya tum is baat ka use kar sakte ho ki rows sorted hain?"

### Optimal

Chalo tohfe ka use karte hain. Ab tak ki best row ke baare me socho, aur maano uske `1`s column `j` se shuru hote hain. To usme `m - j` ones hain, aur uske cells `j`, `j + 1`, ..., `m - 1` sab `1` hain.

Ab ek nayi row `i` aati hai. Ye best ko kab hara sakti hai? Sirf tab jab isme `m - j` se **zyada** ones hon. Iska matlab hai ki iska `1`s ka block **`j` ke baayein** se shuru hona chahiye. Aur kyunki row sorted hai, ye theek tab hota hai jab column `j - 1` par iska cell `1` ho.

To nayi row ke liye hum ek cell dekhte hain, `g[i][j - 1]`:

1. **Ye `0` hai.** To row ka block `j` par ya baad me shuru hota hai. Isme zyada se zyada `m - j` ones hain: barabar ya kam. Ye best ko hara nahi sakti, aur barabar par pehli row ko bachna hai. Hum row ko **ek** nazar ke baad chhod dete hain.
2. **Ye `1` hai.** To row me zyada ones hain. Theek kitne, ye baayein chalkar pata karte hain: jab tak `j` ke baayein ka cell `1` hai, `j` ko ek kadam baayein le jao. Jab rukte hain, row ke `1`s `j` se shuru hote hain. Ye row naya best hai.

Chalo jo mila uska recap karte hain:

1. Row tabhi jeet sakti hai jab current `j` ke theek baayein `1` ho.
2. Agar jeete, to `j` **baayein** jaata hai, kabhi daayein nahi.
3. Tie kabhi `j` ko nahi hilata, isliye pehli row muft me best bani rehti hai.

Shuru me koi best row nahi hai. Hum maan sakte hain ki best row me zero ones hain, yaani `j = m`: "block" aakhri column ke baad shuru hota hai. Phir koi bhi `1` wali pehli row me `g[i][m - 1] = 1` hoga aur wo jeetegi.

Pseudocode me:

```text
j = m, best = -1
for each row i:
    if j > 0 and g[i][j - 1] == 1:
        while j > 0 and g[i][j - 1] == 1:
            j = j - 1
        best = i + 1
return best
```

Is walk ka ek naam hai: **staircase walk**. Agar pointer ka raasta draw karo, to wo ek-ek row neeche aur kadamon me baayein jaata hai, jaise upar-daayein kone se seedhiyan utar rahe ho.

Python me:

```python
def row_with_most_ones(g):
    n = len(g)
    m = len(g[0])
    j = m
    best = -1
    for i in range(n):
        if j > 0 and g[i][j - 1] == 1:
            while j > 0 and g[i][j - 1] == 1:
                j -= 1
            best = i + 1
    return best
```

Chalo pehle example par haath se chalate hain, row 0 se shuru karke. Yahan `m = 5` hai, to `j = 5`.

- `i = 0`, row `0 0 0 1 1`: `g[0][4] = 1`, to row jeet sakti hai. Baayein chalo: `g[0][4] = 1`, `j = 4`. `g[0][3] = 1`, `j = 3`. `g[0][2] = 0`, ruko. `best = 1`. Is row me `5 - 3 = 2` ones hain.
- `i = 1`, row `0 1 1 1 1`: `g[1][2] = 1`, to row jeet sakti hai. Baayein chalo: `j = 2`, phir `g[1][1] = 1`, `j = 1`. `g[1][0] = 0`, ruko. `best = 2`, `5 - 1 = 4` ones ke saath.
- `i = 2`, row `0 0 1 1 1`: `g[2][0] = 0`. Ek nazar ke baad chhodo. Is row me zyada se zyada 4 ones hain.
- `i = 3`, row `0 1 1 1 1`: `g[3][0] = 0`. Chhodo. Isme theek 4 ones hain, ek tie, aur tie bench 2 ko bachata hai.

Hum `2` lautate hain. Sahi, aur khoj me humne sirf 8 cells dekhe, 20 nahi.

Walk kitne kadam leta hai? Andar ke `while` ka har kadam `j` ko ek baayein le jaata hai, aur `j` `m` se shuru hota hai aur kabhi `0` se neeche nahi jaata. To **poore grid** me andar ka loop zyada se zyada `m` baar chalta hai. Bahar ka loop `n` baar chalta hai, har baar ek nazar ke saath. Milakar: `n · m` ki jagah **zyada se zyada `n + m` kadam**.

Ab galat raaston ko ek-ek karke dekhte hain. Inme se har ek pehla sample pass kar leta hai, ya lagbhag kar leta hai, aur kahin aur fail hota hai.

**Galat raasta 1: `>` ki jagah `>=`.** Brute force me koi `if ones >= best_count` likhta hai kyunki "barabar bhi to sabse zyada hai". Pehle example par row 3 me `4` ones hain, `4 >= 4` sach hai, aur `best` `4` ban jaata hai. Hum `2` ki jagah `4` print karte hain. **Seekh: jab kram me chal rahe ho aur pehla jeetne wala chahiye, to sirf strictly bade par hi badlo.**

**Galat raasta 2: `best` `0` se shuru.** Counter ko 0 se shuru karna natural lagta hai. Phir saare zero wali lab par koi row nahi jeetti, `best` `0` reh jaata hai, aur hum `0` print karte hain, aisi bench jo hai hi nahi. **Seekh: shuruaati value hi "kuch nahi mila" wala jawab bhi hai, isliye use theek wahi value rakho jo statement maangta hai.**

**Galat raasta 3: `i + 1` ki jagah `i` lautana.** Code rows ko 0 se ginta hai aur log benches ko 1 se. Pehle example par hum `2` ki jagah `1` print karte. **Seekh: jawab store karte waqt hi, ek jagah par, statement ki numbering me badlo.**

**Galat raasta 4 (staircase ke liye): har row ke liye `j` ko wapas `m` par le jaana.** Agar har row ke liye `j` restart karo, to walk ab bhi sahi hai, par phir se brute force ban jaata hai: har row saare `m` columns chal sakti hai. Saari tezi `j` ko row se row tak **bachaakar rakhne** se aati hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `best` `-1` se shuru hota hai? Haan, isliye saare zero wali lab `-1` lautati hai.
- Kya `j` `m` se shuru hota hai, aakhri column ke baad? Haan, isliye `1` wali pehli row jeet sakti hai.
- `g[i][j - 1]` padhne se pehle kya hum `j > 0` jaanchte hain? Haan, `if` aur `while` dono me. Iske bina poori bhari row column `-1` padh legi.
- Kya `j` rows ke beech bacha rehta hai, kabhi reset nahi hota? Haan.
- Kya hum `i + 1`, yaani bench number, store karte hain? Haan.
- Kya tie `best` ko chhod deta hai? Haan: tied row me `g[i][j - 1] = 0` hota hai.
- Kya function har lab ke liye ek baar, naye `j` aur `best` ke saath bulaya jaata hai? Haan, ye local variables hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sorted rows ka use karne me tha.

## Jaancho aur seekho

Chalo staircase walk ko pehle sample par kadam-kadam dekhte hain: har baar jab `j` baayein jaata hai, aur har baar jab koi bench best banti hai.

[[visual:most-ones-dry-run]]

### Time complexity kya hai?

Ek lab padhna `O(n · m)` hai, aur input zyada se zyada `3·10^5` cells hai, to padhna hi sabse bada kharcha hai. Padhne ke baad brute force ko `O(n · m)` aur kadam chahiye, aur staircase walk ko sirf `O(n + m)`. To khoj ki Time complexity har lab ke liye `O(n + m)` hai, aur poora program padhne ki wajah se `O(sum of n · m)` hai.

Yahan dono kaafi tez hain. Staircase tab maayne rakhta hai jab grid pehle se memory me ho aur us par bahut se sawaal poochhe jaayein, ya interview me, jahan baat sorted rows ka use karne ki hai.

### Space complexity kya hai?

Khoj ke liye `O(1)` extra: `j` aur `best`. Grid khud `O(n · m)` leta hai.

### Dilchasp observations

- Sorted rows ne "`1`s gino" ko "block kahan shuru hota hai" me badal diya. Input ki ek property ne hamara sawaal hi badal diya.
- Staircase me tie ke liye koi khaas code nahi chahiye. Tied row me bas `j - 1` par `0` hota hai.
- Ek shuruaati value, `best = -1`, "koi `1` nahi" aur "abhi tak koi jeeta nahi" dono ek saath sambhalti hai, bilkul second-highest problems ki "none" value jaisi.
- Pointer `j` sirf ek disha me chalta hai. Yahi ek baat poora saboot hai ki walk `O(n + m)` hai. Ye "pointer kabhi wapas nahi jaata" wala tark tumhe two pointers aur sliding windows me phir milega.
- Dono hal har input par ek hi jawab dete hain, aur hamare tests dono chalate hain. Ek seedha, saaf-saaf sahi version chalaak version ko test karne ka sabse accha auzaar hai.

### Aam galtiyan

- `>=` lagana aur aakhri tied bench pa lena.
- `best` ko `0` se shuru karna aur saare zero wali lab ke liye `0` print karna.
- Bench number `i + 1` ki jagah index `i` print karna.
- Pehle `j > 0` jaanche bina `g[i][j - 1]` padhna, jo row bhari hone par row ke bahar padhta hai.
- Har row ke liye `j` ko `m` par reset karna, jo staircase ki tezi phenk deta hai.
- Ye bhoolna ki har lab alag hai: har test case ke liye `best` aur `j` naye shuru hone chahiye.

### Edge cases jo hamare tests jaanchte hain

Ek chalu aur ek kharab akela socket, ek bench, ek column, saare zero wali labs, saare one wali labs jahan har bench tie karti hai, aakhri row me jeetne wali, aakhir me tie, bahut si chhoti labs (`10^4`), lagbhag `3·10^5` cells ki ek badi lab, aur aisi labs jahan sirf aakhri row best hai.

### Interview follow-ups

- "Agar rows ulti sorted hon, pehle `1`s?" Upar-baayein kone se chalo, aur jab tak cell `1` hai pointer ko daayein le jao.
- "Kya har row ka pehla `1` chalne se tez dhoondh sakte ho?" Haan: har row par binary search `O(n log m)` deta hai. Binary search is course me aage aata hai.
- "Agar columns bhi sorted hon?" Tab staircase walk kone se shuru karke grid me koi bhi value dhoondh leta hai. Ye aage ke chapter ka ek classic search problem hai.
- "Count bhi lautao." Aakhir me best row me `m - j` ones hain, to koi extra kaam nahi chahiye.

**Reflection se seekh purane idea se judti hai: brute force pichhle problems ka row sum aur running maximum hai, aur staircase walk wo hai jo tab hota hai jab hum sorted rows ko batane dete hain ki kaunse cells dekhne layak hain.**
