## Samasya

**Har quiz round ke liye hume `n` final scores milte hain, jo negative ho sakte hain aur dohra sakte hain. Function `secondHighest(a)` ko wo sabse bada score lautana hai jo top score se strictly chhota ho, do variables ke saath ek hi walk me, ya ek khaas value jisse program `NONE` print kare jab har score ek jaisa ho.**

```text
Input                        Output
1                            87
7
52 87 87 -14 70 91 66
```

Top score `91` hai. Usse strictly neeche ka sabse bada score `87` hai. Ye do baar aata hai, par barabar scores ek hi value gine jaate hain, isliye jawab `87` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi. Ye problem "maximum dhoondho, bas ek jagah neeche" jaisi lagti hai, aur yahi ehsaas logon ko jaldbaazi karwata hai. Teen chhoti baatein tay karti hain ki hal sahi hai ya nahi, aur hum kuch bhi type karne se pehle teeno dhoondhna chahte hain.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Second largest" ke liye hamesha wahi teen sawaal hote hain: dohraav ka kya, negative values ka kya, aur agar doosra koi ho hi nahi to kya?

Chalo statement ko uske **key hisson** me todte hain:

- Input me **kai test cases** hain. Har ek ek round hai jiska apna `n` aur apne scores hain.
- Ek round ke liye hume **ek value lautani hai**: runner-up score.
- Runner-up **doosra sabse bada alag score** hai. Ye zaroori hai: agar top score do baar aaye, to doosri copy jawab **nahi** hai. `75 75 60` ke liye jawab `60` hai, `75` nahi.
- Scores **negative** ho sakte hain. Poora round 0 se neeche khatam ho sakta hai.
- Agar **har score ek jaisa** hai, to **koi jawab nahi**, aur program `NONE` print karta hai. Isme ek hi team wala round bhi aata hai.
- Hume ye **ek walk** me **do variables** ke saath karna chahiye. Yahi is chapter ka pattern hai, aur CF-style judge bhi saaf hal ke roop me yahi ummeed karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long secondHighest(const vector<long long>& a) {
    long long first = LLONG_MIN;   // the largest so far
    long long second = LLONG_MIN;  // the largest strictly below first
    // one walk: update first and second
    return second;                 // still LLONG_MIN means "none"
}
```

Update ke niyam abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek round ke scores), bahar kya aata hai (ek number, ya signal ke roop me `LLONG_MIN`), aur walk ke dauraan kaunsi do cheezein yaad rakhni hain.

### Rounds ke baare me sawaal

- Kitne rounds? **10^4 tak.**
- Kul kitne scores? **10^5 tak**, saare rounds milakar.
- Kya round khaali ho sakta hai? **Nahi**. Kam se kam 1 team.
- Kya round me sirf 1 team ho sakti hai? **Haan**. Tab jawab `NONE` hai.

### Scores ke baare me sawaal

- Kya score negative ho sakta hai? **Haan**, `-10^9` tak.
- Kya score 0 ho sakta hai? **Haan**.
- Kya scores dohra sakte hain? **Haan**, top score bhi.
- Kya scores sorted hain? **Nahi**.
- Kya values `int` me aati hain? **Haan**, par hum `long long` / `long` lete hain, kyunki hume ek "abhi kuch nahi" value chahiye jo har asli score se chhoti ho, aur `LLONG_MIN` iska seedha chunaav hai.

> **Note:** Upar ka har "haan" ek jaal hai jise hamara koi test jaanchta hai. Negative scores 0 se shuruaat ko todte hain. Dohraav `>=` ko todta hai. Ek team wala round har us code ko todta hai jo maan leta hai ki doosri value hogi hi.

### Output ke baare me sawaal

- Har round ki ek line: ek number, ya capital letters me shabd `NONE`.
- Kya jawab negative ho sakta hai? **Haan**. `-5 -9 -5 -7 -20` ke liye ye `-7` hai.
- Kya jawab sabse chhota allowed score, `-10^9`, ho sakta hai? **Haan**. `-1000000000 -999999999` ke liye ye `-1000000000` hai. Isliye hamara "none" signal aisi value nahi ho sakta jo asli jawab ban sake. `-10^9` bura signal hota; `LLONG_MIN` safe hai kyunki koi score itna chhota nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
52 87 87 -14 70 91 66   ->  87
```

**Kyun ye example?** Isme sab kuch ek saath hai: top score `87` dohraata hai, ek value `70` kuch der runner-up banti hai, aur phir naya top `91` der se aakar `87` ko neeche dhakel deta hai. Har case dikhane ke liye kaafi lamba, aur dimaag me rakhne ke liye kaafi chhota.

```text
-5 -9 -5 -7 -20         ->  -7
```

**Kyun ye example?** Har score negative hai, aur top `-5` dohraata hai. 0 se koi bhi shuruaat yahan fail hoti hai, aur wo code bhi jo doosre `-5` ko runner-up gine.

```text
42 42 42                ->  NONE
```

**Kyun ye example?** Har score barabar hai. Koi runner-up nahi, aur code ko ye pehchanna chahiye, `42` ya `0` print nahi karna.

```text
90 50 80 70             ->  80
```

**Kyun ye example?** Top score pehle aata hai. Runner-up `80` uske baad aata hai aur pehle ke ummeedwaar `50` se upar hai. Jo code `second` sirf naye top par badalta hai, wo `80` chhod deta hai.

Haath se chalane ke liye hum pehla example lenge. Sirf yahi ek walk me teeno update cases dikhata hai.

Kuch observations:

- Jawab top score par nirbhar hai, isliye top score bhi dhoondhna padega. Runner-up jaanne ke liye pata hona chahiye ki wo kiske peeche hai.
- Jawab array me kahin bhi ho sakta hai, top score se pehle ya baad. Isliye har box dekhna padega: `O(n)` se behtar nahi ho sakta.
- Top score ke dohraav ko **nazarandaaz** karna hai, doosri value nahi ginna.
- "Koi jawab nahi" theek tab hota hai jab saare scores barabar hon.

### Brute force

Sabse seedha pehla idea do walk leta hai. Ek baar chalkar top score `top` dhoondho. Phir dobara chalo aur wo sabse bada score dhoondho jo `top` se **strictly neeche** ho. Agar doosre walk me kuch nahi mila, to har score barabar tha, isliye jawab `NONE` hai.

```python
top = a[0]
for x in a:
    if x > top:
        top = x
best_below = None
for x in a:
    if x < top and (best_below is None or x > best_below):
        best_below = x
```

Chalo ise `52 87 87 -14 70 91 66` par jaanchte hain. Pehla walk `top = 91` deta hai. Doosra walk `91` ko chhodta hai aur baaki me sabse bada rakhta hai: `52`, phir `87`, phir dobara `87` (koi badlav nahi), `-14` (chhota), `70` (`87` se chhota), `66` (chhota). To `best_below = 87`. Sahi.

Ye achha hal hai. Ye `O(n)` hai aur har kadam samjhana aasan hai. `x < top` wala test top ke dohraav ko muft me sambhal leta hai, aur `None` "koi jawab nahi" wala case. Iski sirf ek keemat hai: ye array do baar padhta hai, aur doosre walk se pehle poora array store chahiye. Agar scores ek-ek karke aate aur rakhe na jaate, to ye bilkul kaam nahi karta.

Ek aur idea jiski taraf log jaate hain: "scores sort karo aur aakhir se doosra lo". Ye do wajah se galat raasta hai. Pehli, sorting ki zaroorat nahi: `O(n)` ke sawaal ke liye ye `O(n log n)` leta hai, aur ye is course ke agle stage me aata hai. Doosri, aur zyada zaroori, dohraav ke saath "aakhir se doosra" **galat** hai: sort karne par `52 87 87 -14 70 91 66` ban jaata hai `-14 52 66 70 87 87 91`, aur yahan aakhir se doosra `87` sirf kismat se hai. `75 75 60` ko sort karo to `60 75 75` banta hai, aur aakhir se doosra `75` hai, jo galat hai. **Seekh: yahan "second largest" ka matlab "doosri sabse badi alag value" hai, aur position par chalne wale har shortcut ko dohraav chhodne honge.**

To sawaal ye ban jaata hai: kya hum brute force ki sahi-pan rakh kar, ye **ek** walk me kar sakte hain?

### Optimal

Chalo sochte hain ki kuch boxes dekhne ke baad hume kya yaad rakhna hai. Agar hum ab tak ka sabse bada, `first`, aur usse strictly neeche ki sabse badi value, `second`, yaad rakhein, to kya agla value `x` aane par dono ko hamesha update kar sakte hain? Chalo har mumkin `x` aazmaate hain:

1. **`x > first`.** `x` naya top hai. Purane top ka kya hota hai? Wo gayab nahi hota: ab wo naye top se strictly neeche ki sabse badi value hai. To `second = first`, phir `first = x`. Kram zaroori hai. Agar pehle `first = x` likho, to purani value kho jaati hai.
2. **`x == first`.** Top ka dohraav. Barabar scores ek value gine jaate hain, isliye kuch nahi badalta.
3. **`x < first` aur `x > second`.** `x` top nahi hai, par maujooda runner-up ko harata hai. To `second = x`.
4. **`x <= second`.** Kaam ka hone ke liye bahut chhota. Kuch nahi badalta.

Chalo jo mila uska recap karte hain:

1. Naya top **purane top ko neeche** `second` me dhakelta hai. Yahi kadam log bhoolte hain.
2. Top ka dohraav **kuch nahi** badalta. Isi liye strict comparisons chahiye.
3. `second` aur `first` ke beech ki value naya `second` banti hai. Yahi case is problem ko "maximum track karo" se zyada banata hai.

Walk se pehle `first` aur `second` kya hon? Unhe har asli score se haarna chahiye, taaki pehla asli score `first` ban jaaye. Scores `-10^9` tak neeche ja sakte hain, isliye 0 safe nahi. Hum sabse chhoti 64-bit value lete hain: C++ me `LLONG_MIN`, Java me `Long.MIN_VALUE`. Python me hum `-(10**18)` jaisa constant lete hain, jo har score se chhota hai.

Wahi shuruaat hume "koi jawab nahi" wali jaanch bhi muft me deti hai. Agar walk ke baad bhi `second` me shuruaati value hai, to koi value kabhi top se strictly neeche nahi thi, yaani har score barabar tha. Tab hum shuruaati value hi lautate hain, aur harness `NONE` print karta hai.

Pseudocode me:

```text
first = second = SMALLEST
for each x in a:
    if x > first:            second = first; first = x
    else if x < first and x > second:  second = x
if second == SMALLEST: return "none"
return second
```

Python me:

```python
def second_highest(a):
    first = LOW
    second = LOW
    for i in range(len(a)):
        x = a[i]
        if x > first:
            second = first
            first = x
        elif x < first and x > second:
            second = x
    if second == LOW:
        return None
    return second
```

Chalo `52 87 87 -14 70 91 66` par haath se chalate hain, index 0 se. Shuruaati value ko hum `LOW` likhte hain.

- `i = 0`, `x = 52`: `52 > LOW`, to `second = LOW`, `first = 52`.
- `i = 1`, `x = 87`: `87 > 52`, to `second = 52`, `first = 87`. Purana top neeche gaya.
- `i = 2`, `x = 87`: `87 > 87`? Nahi. `87 < 87`? Nahi. Kuch nahi badalta. Dohraav nazarandaaz hua.
- `i = 3`, `x = -14`: `87` se upar nahi, aur `-14 > 52`? Nahi. Kuch nahi badalta.
- `i = 4`, `x = 70`: `87` se upar nahi, par `70 < 87` aur `70 > 52`, to `second = 70`.
- `i = 5`, `x = 91`: `91 > 87`, to `second = 87`, `first = 91`. Purana top phir neeche gaya, aur `70` ki jagah le li.
- `i = 6`, `x = 66`: `91` se upar nahi, aur `66 > 87`? Nahi. Kuch nahi badalta.

Aakhir me `first = 91` aur `second = 87`. `second` `LOW` nahi hai, to hum `87` lautate hain. Sahi.

Ab galat raaston ko ek-ek karke dekhte hain, kyunki har ek pehla sample pass karta hai aur kahin aur fail hota hai.

**Galat raasta 1: `second` 0 se shuru.** Koi `first = a[0]; second = 0;` likhta hai aur box 1 se chalta hai. `-5 -9 -5 -7 -20` par koi score 0 se upar nahi, to `second` `0` hi rehta hai aur hum `0` print karte hain, jo kisi ka score tha hi nahi. `42 42 42` par bhi hum `NONE` ki jagah `0` print karte hain, kyunki 0 ek "asli jaisi" value hai jo chhupa deti hai ki kuch mila hi nahi. **Seekh: shuruaati value har mumkin input se chhoti honi chahiye, aur aisi jise baad me pehchana ja sake.**

**Galat raasta 2: `x >= first` naye top wala raasta leta hai.** Ye bekhatar lagta hai, kyunki "top ke barabar bhi top hi hai". Par `75 75 60` par doosra `75` `second = first` chalata hai, to `second` `75` ban jaata hai, aur hum `75` print karte hain. **Seekh: barabar wale case me kuch mat karo. Strict `>` dohraav ko `second` se bahar rakhta hai.**

**Galat raasta 3: `second` sirf naya top aane par badlo.** Is version me sirf pehla case hai. `90 50 80 70` par `90` `first` banta hai aur uske baad kuch bhi `90` se upar nahi, to box 0 ke baad `second` kabhi nahi badalta aur hum `NONE` print karte hain. `52 87 87 -14 70 91 66` par ye sanyog se `87` print karta hai, isi liye sample ise nahi pakadta. **Seekh: teen cases hain, aur beech wala, `second < x < first`, hi wajah hai ki is problem ko do variables chahiye.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `first` aur `second` dono sabse chhoti 64-bit value se shuru hote hain, 0 se nahi aur `a[0]` se nahi? Haan.
- Naye top wale case me kya hum `first = x` se **pehle** `second = first` karte hain? Haan.
- Kya naye top ka test strict hai, `x > first`? Haan, taaki top ke dohraav aage gir jaayein.
- Kya beech wala case `x < first` aur `x > second` dono jaanchta hai? Haan.
- Walk ke baad, agar `second` kabhi nahi hila, kya hum shuruaati value lautate hain taaki harness `NONE` print kare? Haan.
- Kya function har test case ke liye ek baar bulaya jaata hai, har baar naye `first` aur `second` ke saath? Haan, wo local variables hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam `x` ke cases ki list banane aur shuruaati value chunne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par kadam-kadam dekhte hain: kaunsa box padha jaata hai, aur `first` aur `second` kab badalte hain.

[[visual:second-highest-dry-run]]

### Time complexity kya hai?

Har round ek walk hai, har box par zyada se zyada do comparisons, isliye ek round `O(n)` ka hai. Saare test cases par Time complexity `O(sum of n)` hai, zyada se zyada `10^5` kadam. Do walk wala brute force bhi `O(n)` hai; fayda ye hai ki do ki jagah ek pass, aur array rakhne ki zaroorat nahi.

### Space complexity kya hai?

`O(1)` extra: do variables, round kitna bhi bada ho.

### Dilchasp observations

- Poora hal ek naye value `x` ke cases ki list hai. Pehle cases likhna, aur code baad me, isi ne ise sahi banana aasan kiya.
- Shuruaati value do kaam karti hai: har asli score se haarti hai, aur aakhir me "kuch nahi mila" ka nishaan banti hai. Ye tabhi chalta hai jab wo kabhi asli score na ho sake.
- Strict comparisons hi code me "alag" ka roop hain. Yahan har `>` kisi wajah se strict hai.
- Yahi pattern do sabse chhoti values dhoondhta hai (har comparison ulat do), ya naam ke saath top do students (values ki jagah indexes rakho).
- Brute force aur optimal har input par ek hi jawab dete hain. Ek seedha, saaf sahi version paas rakhna chalaak version ko test karne ka achha tareeka hai, aur hamara `brute.py` theek yahi karta hai.

### Aam galtiyan

- `second` ko 0 se shuru karna, jo tab fail hota hai jab har score negative ho aur `NONE` wale case ko chhupa deta hai.
- `x >= first` lena, jo top ke dohraav ko runner-up gin leta hai.
- `second` sirf naye top par badalna, jo top ke baad aane wale runner-up ko chhod deta hai.
- `first = x; second = first;` isi kram me likhna, jo nayi value dono me copy kar deta hai.
- "None" value ke liye `-1000000000` lena. Wo ek asli score hai, aur asli jawab bhi.
- `NONE` ki jagah `none` ya `None` print karna. Checker text ko bilkul hubahu milata hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek team, do barabar teams, dono kram me do teams, saare scores negative, saare zero, jawab se pehle top kai baar dohraya hua, top ke baad jawab, badhte aur ghatte rounds, sabse bade aur sabse chhote scores `10^9` aur `-10^9`, theek `-10^9` ka jawab, aise rounds jahan har line `NONE` ho, `10000` chhote rounds, aur `100000` scores ka ek round.

### Interview follow-ups

- "Doosri sabse kam alag price dhoondho." Har comparison ulat do aur dono ko sabse badi value se shuru karo. Hamare chapter me ye `second-lowest-price` hai.
- "Do sabse bade scores ka jod dhoondho, jahan dono barabar ho sakte hain." Ab dohraav **ginte** hain, isliye beech wala case `x < first` hissa hata kar `x > second` ban jaata hai. Wo `top-two-sum` hai.
- "Teesra sabse bada alag score dhoondho." Ek teesra variable aur ek aur case jodo. General `k` ke liye aage ka chapter heap use karta hai.
- "Ye bhi batao ki kitni teams ka top score hai." Ek counter rakho jo naye top par reset ho aur barabar par badhe. Wo `max-and-its-count` hai.

**Reflection se seekh purane idea se judti hai: doosra sabse bada running maximum hi hai ek aur variable ke saath, aur naye variable ko bas teen dhyan se likhe cases chahiye.**
