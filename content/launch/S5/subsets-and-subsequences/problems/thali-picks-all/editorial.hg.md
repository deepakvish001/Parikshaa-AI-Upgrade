## Samasya

**Har thali (`n` dishes ka har subset) us kram me print karo jisme har dish par, use skip karne wali saari thaliyan use take karne wali saari thaliyon se pehle aati hain. Har line me dishes ki ginti aur phir unke daam. Phir print karo ki kitni thaliyon ka daam `B` se zyada nahi hai.**

```text
Input        Output
2 150        0
100 60       1 60
             1 100
             2 100 60
             3
```

Do dishes se chaar thaliyan banti hain. Dono skip karne se khaali thali milti hai, line `0`. Phir aata hai `[60]` (dish 0 skip, dish 1 take), phir `[100]` (dish 0 take, dish 1 skip), phir dono. Total 0, 60, 100 aur 160 hain, aur inme se teen 150 se zyada nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse kaam ka sawaal hai: "kya khaali chunaav bhi ek sahi jawab hai?" Bahut se learners bina soche use chhod dete hain. Is samasya me wo output ki sabse pehli line hai, aur hamesha ginti me aata hai.

Chalo statement ko uske **key hisson** me todte hain:

- **`n` dishes** hain, number `0` se. Har ek ka ek **daam** hai.
- Ek **thali ek subset hai**: har dish ya andar hai ya bahar. Kul **`2^n`** thaliyan hain.
- **Kram tay hai**: pehle dish `0` ka faisla; har dish par **skip wali taraf take wali taraf se pehle**. Ye zaroori hai: sahi list alag kram me ho to yahan galat jawab hai.
- Har line me **pehle ginti**, phir daam **index ke kram me** (sorted nahi).
- **Khaali thali** asli thali hai: wo `0` ke roop me print hoti hai aur uska total `0` hamesha budget me aata hai.
- Aakhri line hai **un thaliyon ki ginti jinka total `B` se zyada nahi**: "zyada nahi" matlab `total <= B`, to `B` ke barabar total bhi ginti me hai.
- `listThalis` **recursive** hona chahiye, aur wo **ek shared list** `cur` use karta hai jise wo badalta hai aur theek karta hai (backtracking).

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int listThalis(const vector<int>& prices, int i, vector<int>& cur, int total, int budget, string& lines) {
    // base case: i == n, cur is one thali: print it, return 1 if it fits
    // skip dish i, then take dish i (push, call, pop)
    // return the number of fitting thalis below this call
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (agli dish ka index `i` jiska faisla karna hai, ab tak li gayi dishes, unka total) aur bahar kya aata hai (judi hui lines, aur ek ginti).

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab 2 thaliyan hain: khaali aur wo ek dish.
- `n` kitna bada hai? **Zyada se zyada 12.** To zyada se zyada 4096 thaliyan.
- Kya do daam barabar ho sakte hain? **Haan.** Wo phir bhi do alag dishes hain.
- Kya `B` 0 ho sakta hai? **Haan.** Tab sirf khaali thali budget me aati hai.
- Kya koi daam 0 ho sakta hai? **Nahi**, daam 1 se 1000 tak hain.
- Kya total overflow ho sakta hai? **Nahi.** Sabse bada total 12 × 1000 = 12000 hai, 2^31 se bahut neeche.

> **Note:** "Kya `B` 0 ho sakta hai?" jaise chhote sawaal bekaar lagte hain, par ek test ka faisla karte hain. `B = 0` par jawab theek 1 hai, khaali thali, aur jo solution use bhool gaya wo 0 print karta hai.

### Output ke baare me sawaal

- Kitni lines? **`2^n + 1`**: har thali ki ek aur ginti ki ek.
- Kya kram apni marzi ka hai? **Nahi.** Ye skip-phir-take kram hai.
- Kya ek line ke daam sorted hain? **Nahi.** Wo **index ke kram** me hain, input ke kram me.
- Output kitna bada hai? Zyada se zyada 4097 lines, har ek lagbhag 60 characters tak: 250 KB se kam.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
n = 1, price 5, B = 5
0
1 5
2
```

**Kyun ye example?** Ye sabse chhota case hai. Ek dish matlab ek faisla jiske do jawab: skip (khaali thali) ya take. Dono budget me hain, kyunki `5 <= 5`.

```text
n = 2, prices 100 60, B = 150
0              skip 0, skip 1
1 60           skip 0, take 1
1 100          take 0, skip 1
2 100 60       take 0, take 1
3
```

**Kyun ye example?** Ye pehla sample hai. Ye dikhata hai ki **baad wali** dish sabse tez badalti hai: pehli do lines dono dish 0 skip karti hain aur sirf dish 1 par alag hain. Isme ek thali budget se upar bhi hai.

```text
n = 3, prices 40 70 30, B = 100
0              skip skip skip     total 0
1 30           skip skip take     total 30
1 70           skip take skip     total 70
2 70 30        skip take take     total 100   equal to B: counts
1 40           take skip skip     total 40
2 40 30        take skip take     total 70
2 40 70        take take skip     total 110
3 40 70 30     take take take     total 140
6
```

**Kyun ye example?** Ye doosra sample hai. Isme ek total theek `B` ke barabar hai, to ye `<=` aur `<` ka farq jaanchta hai. Ye kram ka pattern bhi dikhata hai: "skip" ko 0 aur "take" ko 1 padho, to aath rows 000, 001, 010, 011, 100, 101, 110, 111 hain, yaani 0 se 7 tak ke numbers binary me, jisme dish 0 **sabse baayan** (sabse ooncha) bit hai.

Haath se chalaane aur dry run ke liye hum pehla sample (2 dishes) lenge: usme har tarah ka step hai aur wo itna chhota hai ki dimaag me rahe.

Kuch observations:

- Har thali **`n` haan/na faislon** ki list hai, to `2 × 2 × ... × 2 = 2^n` thaliyan hain.
- Kram **faislon** ka kram hai: dish 0 ka faisla pehle aadhe ke liye ek baar (skip) aur doosre aadhe ke liye ek baar (take) hota hai. Har aadhe ke andar dish 1 use phir baant deti hai, aur aise hi aage.
- To dishes `i .. n − 1` ki list hai: dishes `i + 1 .. n − 1` ki list dish `i` ke **bina**, aur uske baad wahi list dish `i` ke **saath**. Ye ek recursion hai.
- Output me khud `2^n` lines hain. Koi tareeka unhe likhne se tez nahi ho sakta.

### Brute force

Doosre example ka binary pattern ek bina recursion ka loop deta hai. `m` ko `0` se `2^n − 1` tak gino. `m` ke bit `n − 1 − i` ko dish `i` ka faisla maano (1 = take). Kyunki dish 0 **sabse ooncha** bit hai, upar ginne se aakhri dish sabse tez badalti hai, jo theek hamara kram hai.

Chalo pehle sample par haath se chalaate hain, `m = 0` se:

```text
m = 0 = 00   dish 0: bit 1 is 0, skip   dish 1: bit 0 is 0, skip   []          total 0    fits
m = 1 = 01   dish 0: skip               dish 1: take               [60]        total 60   fits
m = 2 = 10   dish 0: take               dish 1: skip               [100]       total 100  fits
m = 3 = 11   dish 0: take               dish 1: take               [100, 60]   total 160  over
count = 3
```

```python
for m in range(1 << n):
    chosen = [prices[i] for i in range(n) if (m >> (n - 1 - i)) & 1]
    print(len(chosen), *chosen)
    if sum(chosen) <= budget:
        count += 1
```

Ye hamara `brute.py` hai. Ye sahi hai aur kaafi tez bhi: `2^n` masks, har ek me `n` bits, `O(2^n · n)`. Par samasya recursion maangti hai, aur usse bhi zaroori, bitmask loop is chapter ki agli samasyaon (jaldi rukna, duplicates skip karna, pruning) tak nahi badh sakta. Recursion badh sakta hai. To chalo wahi list recursive tareeke se banate hain.

### Optimal

Pichhle chapter ka **leap of faith** lagao. Hum ek vaada karte hain:

> `listThalis(i, cur, total)` sahi kram me har wo thali print karta hai jo `cur` ki dishes se shuru hoti hai aur dishes `i` se `n − 1` tak ka faisla karti hai, aur lautata hai ki unme se kitni budget me aati hain.

Is vaade ke saath function chhota hai:

- **Base case:** `i == n`. Faisla karne ko kuch nahi bacha, to `cur` ek poori thali hai. `len(cur)` aur `cur` ke daam print karo. `1` lautao agar `total <= budget`, warna `0`.
- **Recursive case:** pehle **skip** wali taraf, `listThalis(i + 1, cur, total)`. Phir **take** wali taraf: `prices[i]` ko `cur` par push karo, `listThalis(i + 1, cur, total + prices[i])` call karo, aur use phir **pop** karo. `skip + take` lautao.

```python
def list_thalis(prices, i, cur, total, budget, lines):
    if i == len(prices):
        lines.append(" ".join([str(len(cur))] + [str(x) for x in cur]))
        return 1 if total <= budget else 0
    skip = list_thalis(prices, i + 1, cur, total, budget, lines)
    cur.append(prices[i])
    take = list_thalis(prices, i + 1, cur, total + prices[i], budget, lines)
    cur.pop()
    return skip + take
```

Kram sahi kyun hai? Vaade se, skip call baaki dishes ki saari thaliyan dish `i` ke bina, kram me, print karti hai. Uske lautne ke baad hi hum dish `i` push karte hain aur uske saath wali thaliyan print karte hain. To dish `i` par har skip thali har take thali se pehle aati hai, jo statement ka niyam hai.

Ginti sahi kyun hai? Har thali theek ek raaste ki leaf hai. Leaf 1 ya 0 lautati hai, aur har node apne do bachchon ki ginti jodta hai. To sabse upar ki call budget me aane wali leaves ki ginti lautati hai.

Chhoti calls par bharosa kyun kar sakte hain? Dekho kitna faisla bacha hai. Index `i` wali call me `n − i` dishes bachi hain, aur uski dono calls me `n − i − 1`. `n − i` levels ke baad hum `i == n` par pahunchte hain, base case, jo pakka sahi hai: ek poori thali, ek baar print. Agar vaada `i + 1` ke liye sach hai, to upar ki do lines use `i` ke liye sach banati hain. Ye induction hai, upar se padha hua.

#### Doosre sample par kram jaancho

Chalo vaade ko teen dishes 40, 70 aur 30 par aazmaate hain. Call `f(1, [], 0)` ka vaada hai ki wo dishes 1 aur 2 ki chaar thaliyan, aage kuch nahi, print karegi: `0`, `1 30`, `1 70`, `2 70 30`. Call `f(1, [40], 40)` ka vaada wahi chaar, har ek ke aage 40: `1 40`, `2 40 30`, `2 40 70`, `3 40 70 30`. Sabse upar ki call bas pehla block aur phir doosra block print karti hai. Ye theek expected output hai, aur ginti 4 (total 0, 30, 70, 100) jama 2 (total 40, 70), yaani 6. Ispar bharosa karne ke liye hume ek bhi call ko leaves tak follow nahi karna pada.

#### Pehle sample ka recursion tree

Har node ek call `f(i, cur, total)` hai. Baayan bachcha dish `i` skip karta hai, daayan use leta hai.

```text
                         f(0, [], 0)
                  skip 100 /     \ take 100
                f(1, [], 0)       f(1, [100], 100)
          skip 60 /    \ take 60    skip 60 /    \ take 60
     f(2, [], 0)  f(2, [60], 60)  f(2, [100], 100)  f(2, [100, 60], 160)
     prints 0     prints 1 60     prints 1 100      prints 2 100 60
     returns 1    returns 1       returns 1         returns 0
```

Leaves, **baayein se daayein** padho to, theek output ki chaar lines hain. Tree me faislon ke 2 levels, 4 leaves aur kul 7 calls hain. `n` dishes ke liye isme `2^n` leaves aur `2^(n+1) − 1` calls hain, aur ye `n + 1` calls gehra hai.

#### Stack frames, kadam dar kadam

Yahi run waise jaise call stack use dekhta hai. Har line ek ghatna hai; indentation gehraai hai. `cur` par nazar rakho: ye **ek hi** list hai, badli aur theek ki hui.

```text
f(0, cur=[], total=0)       skip dish 0: call f(1)
  f(1, cur=[], total=0)       skip dish 1: call f(2)
    f(2, cur=[], 0)             leaf: print "0", returns 1
  f(1)                        skip = 1; push 60, cur=[60]; call f(2)
    f(2, cur=[60], 60)          leaf: print "1 60", returns 1
  f(1)                        take = 1; pop, cur=[]; returns 1 + 1 = 2
f(0)                        skip = 2; push 100, cur=[100]; call f(1)
  f(1, cur=[100], total=100)  skip dish 1: call f(2)
    f(2, cur=[100], 100)        leaf: print "1 100", returns 1
  f(1)                        skip = 1; push 60, cur=[100, 60]; call f(2)
    f(2, cur=[100, 60], 160)    leaf: print "2 100 60", 160 > 150, returns 0
  f(1)                        take = 0; pop, cur=[100]; returns 1 + 0 = 1
f(0)                        take = 1; pop, cur=[]; returns 2 + 1 = 3
```

Aakhri line `3` print karti hai. Sabse gehre point par stack par 3 frames hain. Har push ka wapas jaate waqt theek ek pop hai, to jab `f(0)` lautta hai, `cur` phir khaali hai, theek waisa jaisa caller ne diya tha.

> **Note:** `total` argument ke roop me **by value** jaata hai, to wo khud theek ho jaata hai: skip call aur take call dono ko apna number milta hai. `cur` **shared** hai (C++ me by reference, Java aur Python me wahi object), to use pop se hume khud theek karna padta hai. Wahi pop **backtracking** shabd ka matlab hai.

#### Ek galat raasta jo dekhne laayak hai

Is chapter ke lesson ne do calls ulte kram me likhi thi: pehle take, phir skip. Subsets list karne ka ye bhi theek tareeka hai, aur bahut log ise yaad se likhte hain:

```python
cur.append(prices[i])
take = list_thalis(prices, i + 1, cur, total + prices[i], budget, lines)
cur.pop()
skip = list_thalis(prices, i + 1, cur, total, budget, lines)
```

Pehle sample par ye `2 100 60`, `1 100`, `1 60`, `0` print karta hai: wahi chaar thaliyan, wahi ginti 3, par **ulte** kram me. Judge lines ko bilkul milaata hai, to ye galat jawab hai. **Seekh: do recursive calls ka kram hi output ka kram hai. Statement ka kram padho aur jo taraf pehle aati hai uski call upar rakho.**

Doosra galat raasta pop bhoolna hai. Take call lautti hai, par `prices[i]` abhi bhi `cur` ke andar hai. Caller me wapas, agli thali us list par banti hai jisme pehle se ek extra dish hai. Pehle sample me `[60]` ke baad list `[60]` hi rehti hai, to agli leaf `1 100` ki jagah `2 60 100` print karti hai, aur baad ki lines lambi hoti jaati hain. **Seekh: ek push, ek pop, usi frame me.**

Teesra galat raasta ye kehna hai ki "bina dish ki thali thali nahi hai" aur `cur` khaali ho to jaldi laut jaana. Tab pehli line gaayab ho jaati hai aur har ginti ek kam aati hai. `B = 0` par program `1` ki jagah `0` print karta hai.

## Code likho

Agar examples aur plan taiyaar hain, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case `i == n` hai (saari dishes ka faisla ho gaya), `i == n − 1` nahi? Haan.
- Kya base case **pehle ginti**, phir daam print karta hai? Haan.
- Kya **skip** call **take** call se pehle hai? Haan.
- Kya ek push ke liye theek ek pop hai, take call ke baad? Haan. Java me ye `cur.remove(cur.size() - 1)` hai, index se: `cur.remove(Integer.valueOf(x))` pehli barabar value hatata, jo do daam barabar hone par galat hai.
- Kya take call `total + prices[i]` bhejti hai jabki `total` khud waisa hi rehta hai? Haan.
- Kya test `total <= budget` hai, taaki `B` ke barabar total ginti me aaye? Haan.
- Kya khaali thali print aur gini jaati hai? Haan: wo bas sabse baayin leaf hai.
- Kya output ek string ya list me banakar ek baar print hota hai? Haan: kuch languages me 4097 alag prints dheeme hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain, daam 100 aur 60, budget 150. Frames dikhate hain ki take steps `cur` par dish push karte hain, leaves ek line print karke 1 ya 0 lautati hain, aur ginti jud kar upar 3 tak aati hai.

[[visual:thali-dry-run]]

### Time complexity kya hai?

Recursion tree me `2^(n+1) − 1` calls hain. Andar wali call apne do bachchon ke alawa constant kaam karti hai. Leaf `n` numbers tak ki ek line banati hai. To time `O(2^n · n)` hai. Time complexity isse bahut behtar nahi ho sakti, kyunki output me khud `2^n` lines hain, har ek me `n` numbers tak. `n = 12` ke liye ye 4096 leaves hain: bahut chhota.

### Space complexity kya hai?

Call stack me zyada se zyada `n + 1` frames hain, aur `cur` me zyada se zyada `n` daam, to search khud `O(n)` leti hai. Jama kiya output `O(2^n · n)` hai, jo hume waise bhi banana hai.

### Dilchasp observations

- Skip-phir-take kram **binary me ginti** hai jisme dish 0 sabse ooncha bit hai. Bitmask loop aur recursion ek hi list ke do roop hain.
- Lesson ka take-phir-skip kram wahi list **ulti** hai: `2^n − 1` se 0 tak neeche ginti.
- Aadhi thaliyon me dish 0 hai aur aadhi me nahi. Aam taur par har dish theek `2^(n−1)` thaliyon me hai.
- Har line leaf par banti hai, par faisle andar ke nodes par hote hain. Leaf bas wo padhti hai jo raasta `cur` me chhod gaya.

### Aam galtiyan

- Pehle take, phir skip: sahi thaliyan ulte kram me.
- Khaali thali chhodna: pehli line gaayab aur har ginti ek kam.
- Pop bhoolna: shared list me purani dishes reh jaati hain aur lines badhti hain.
- `<=` ki jagah `<`: theek `B` wali thali gini nahi jaati.
- Ek line ke daam sort karna: statement index ka kram maangta hai.
- Java me, daam dohraaye jaane par index ki jagah value se remove karna.

### Hamare tests kaunse edge cases jaanchte hain

`n = 1` jisme budget dish se neeche, barabar aur upar hai; `B = 0`; `B` poori thali ke barabar; `B` sabse sasti dish se neeche; barabar daam (lines jo ek jaisi dikhti hain par alag thaliyan hain); girte daam (index ka kram sorted kram nahi hai); `B` ke barabar wali thali; aur `n = 12`, sabse lamba output, 4097 lines.

### Interview follow-ups

- "Sirf budget wali thaliyan gino, list nahi." Wahi recursion bina `cur` ke, ya bade `n` ke liye meet-in-the-middle idea, jo tum is chapter me aage dekhoge.
- "Sirf budget wali thaliyan print karo." Leaf par tabhi print karo jab `total <= B`. Agar daam positive hain to jaise hi `total > B` ho, branch rok bhi sakte ho: ye **pruning** hai.
- "Take-phir-skip kram me print karo." Do calls ki jagah badal do.
- "Bina recursion ke karo." Brute force wala bitmask loop lo.
- "Line number `k` par kaunsi thali hai?" `k − 1` ko `n` bits me binary me likho: baayein se bit dar bit, 0 matlab skip aur 1 matlab take. Koi list nahi chahiye, to ye `n = 60` ke liye bhi chalta hai.

**Reflection ek naye idea ko purane se jodta hai: pichhle chapter me do calls wala recursion ek poora binary tree banata tha; yahan us tree ka har level ek dish hai, har raasta ek thali hai, aur do calls ka kram leaves ka kram tay karta hai.**
