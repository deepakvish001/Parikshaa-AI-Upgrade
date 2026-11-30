## Samasya

**Har player ek record hai: ek naam aur `k` scores ki list, jahan `k` har player ke liye alag hai. Sabse achhe average wala player print karo aur wo average point ke baad theek 2 digits ke saath, round half up. Jo averages fraction ki tarah barabar hon wo tie hain, aur pehla player jeetta hai. `totalOf`, `bestPlayer` aur `avgHundredths` likho.**

```text
Input                  Output
5                      Bhumi 80.50
Anmol 3 70 80 90
Bhumi 2 85 76
Charu 4 81 80 80 81
Daksh 1 80
Esha 2 90 70
```

Averages hain `240 / 3 = 80`, `161 / 2 = 80.5`, `322 / 4 = 80.5`, `80 / 1 = 80` aur `160 / 2 = 80`. Bhumi aur Charu bilkul `80.5` par tie hain, aur Bhumi pehle aati hai.

## Samasya samjho

Turant code par mat koodo. Pehle problem ko ek system se samjho, to baad me galtiyan kam hoti hain.

> **Note:** Interview me code likhne se pehle sawaal poochho. Yahan teen sawaal code tay karte hain: total kitna bada hai, tie kya maana jaata hai, aur theek kaise round karna hai?

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **players** milte hain. Har player **ek record** hai jisme do fields hain: ek `name` aur `scores` ki list.
- Players ke **scores ki ginti alag-alag** hai. Isliye hum totals ki tulna nahi kar sakte; hume **averages** ki tulna karni hai, `total / k`.
- Average ek **fraction** hai. Do averages tab tie hain jab wo **fraction ki tarah barabar** hon: `161 / 2` aur `322 / 4` ek hi number hain, `80.5`. Ye zaroori hai: tie ko bilkul exact pakadna hai.
- Best par tie ho, to jo player **pehle** aata hai wo jeetta hai.
- Average point ke baad **theek 2 digits** ke saath print hota hai, **round half up**: `0.125` banta hai `0.13`.

Seedhe totals ki tulna kyun nahi? Kyunki players ne barabar matches nahi khele. Sample me sabse bada total Anmol ka hai, `240`, par uske liye use `3` matches lage. Bhumi ke sirf `161` hain, bas `2` matches se, aur wo behtar raftaar hai. Total zyada khelne ka inaam deta hai; average behtar khelne ka. Statement average maangta hai, isliye har tulna me total aur ginti dono aane chahiye.

Koi logic likhne se pehle, code ka dhaancha likh lete hain jise hum bharenge:

```cpp
struct Player {
    string name;
    vector<int> scores;
};

long long totalOf(const Player& p);
int bestPlayer(const vector<Player>& players);
long long avgHundredths(const Player& p);
```

Body abhi nahi pata. Par har function ka ek saaf kaam hai. `totalOf` jodta hai. `bestPlayer` wahi topper loop hai, "behtar" kehne ke ek naye tareeke ke saath. `avgHundredths` ek player ke average ko hundredths ke ek poore number me badalta hai, jaise `80.50` ke liye `8050`, taaki `main` use bina kisi floating point ke print kar sake.

### List ke baare me sawaal

- Kya list khaali ho sakti hai? **Nahi**. Kam se kam `1` player hota hai.
- Kitne players? **1000 tak.**
- Kul kitne scores? **10^5 tak**, players me baante hue.
- Kya list kisi tarah sorted hai? **Nahi**.

### Fields ke baare me sawaal

- Kya kisi player ke zero scores ho sakte hain? **Nahi**. `k ≥ 1`, isliye hum kabhi `0` se bhaag nahi dete.
- Kya score `0` ho sakta hai? **Haan**. Scores `0` se `10^6` tak hain.
- Total kitna bada ho sakta hai? **10^5 × 10^6 = 10^11 tak**. Ye `2^31 - 1` se bahut upar hai, isliye total C++ me `long long` aur Java me `long` hona chahiye. Ek score phir bhi `int` me samaata hai.
- Kya naam dohra sakta hai? **Haan**, farak nahi padta: vijeta ka jo bhi naam hai wahi print karte hain.

> **Note:** Type chunne se pehle sabse badi ginti ko sabse badi value se guna karo. Ek player ke paas lagbhag saare `10^5` scores ho sakte hain, har ek `10^6` tak.

### Output ke baare me sawaal

- Ek line: naam, ek space, average.
- Average me point ke baad hamesha theek 2 digits: `80.50`, `80.5` nahi; `0.05`, `0.5` nahi.
- Rounding **half up** hai: theek beech wala upar jaata hai. `0.125` hai `0.13`, `999999.995` hai `1000000.00`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
P 1 7, Q 2 7 8   ->  Q 7.50
```

**Kyun ye example?** Q ka average `7.5`, P ke `7` se bada hai. Par integer division se `15 / 2 = 7`, dono barabar dikhte hain, aur pehla player, P, reh jaata. Ye dikhata hai ki averages ki tulna **exact** honi chahiye.

```text
R 2 3 4, S 1 3, T 4 4 3 4 3   ->  R 3.50
```

**Kyun ye example?** R ka `7 / 2` hai aur T ka `14 / 4`: dono bilkul `3.5` hain, alag `k` ke saath. Ye sachcha tie hai, isliye pehla, R, jeetta hai.

```text
Farid 9 1 0 0 0 0 0 0 0 0, Gita 8 1 0 0 0 0 0 0 0, Hari 2 0 0   ->  Gita 0.13
```

**Kyun ye example?** Gita ka average `1 / 8 = 0.125` hai, `0.12` aur `0.13` ke theek beech. Ye rounding ka niyam check karta hai.

```text
Anmol 80, Bhumi 80.5, Charu 80.5, Daksh 80, Esha 80   ->  Bhumi 80.50
```

**Kyun ye example?** Ye pehla sample hai. Isme ek strict sudhaar hai (Anmol par Bhumi), alag `k` ke saath ek exact tie hai (Charu), aur best se thode neeche do averages hain. Integer division se paanchon `80` dikhte hain. Haath se chalane ke liye hum isi ko lenge.

Kuch observations:

- Hume **har** player ka **har** score dekhna hai, isliye hum `O(S)` se tez nahi ho sakte, jahan `S` scores ki kul ginti hai.
- Averages ki tulna **fractions** ki tulna hai. Poore numbers ka bhaag point ke baad ka hissa phenk deta hai; `double` ka bhaag ek aisi value deta hai jo round ho chuki ho sakti hai.
- Vijeta ek **running best** hai: ab tak ke best player ka index rakho, aur sirf strictly behtar par badlo.

Ye kitna tez hona chahiye? Kul zyada se zyada `10^5` scores hain aur zyada se zyada `1000` players. Jo bhi plan har score ko tay ginti me baar padhta hai, wo lagbhag `10^5` kadam hai, jo turant hai. Isliye yahan speed mushkil hissa nahi hai; **exactness** hai. Asli kaam hai bina kuch khoye tulna aur rounding karna. Ye ek kaam ka badlav hai: constraints batate hain ki chunauti sahi hone ki hai, samay ki nahi.

### Brute force

Sabse seedha idea hai har average ko point wale number ki tarah nikalna aur unki tulna karna. Python me hum averages ko exact fractions ki tarah bhi rakh sakte hain:

```python
from fractions import Fraction
avgs = [Fraction(sum(p.scores), len(p.scores)) for p in players]
top = max(avgs)
b = avgs.index(top)
```

Ye sahi hai: `Fraction` exact hai, barabar fractions barabar compare hote hain, aur `index` pehla lautata hai. Hamara `brute.py` jawab isi tarah check karta hai. Par C++ aur Java me fraction type pehle se nahi hota. Aur iska seedha badal, `double`, apne jaal laata hai.

Chalo `double` aazmate hain aur dekhte hain kya galat hota hai. Pehli koshish aksar aisi dikhti hai:

```cpp
double a = (double)totalOf(players[i]) / players[i].scores.size();
double b = (double)totalOf(players[best]) / players[best].scores.size();
if (a >= b) best = i;
```

Pehle sample par Charu ka `322 / 4` aur Bhumi ka `161 / 2` dono doubles me bilkul `80.5` hain, isliye `>=` `best` ko Charu par le jaata hai. **Lekin ye galat jawab hai!** Tie pehle player ka hai. `>=` ko `>` karne se ye example theek ho jaata hai. Phir bhi ab har tulna is par nirbhar hai ki ek bhaag kaise round hua, aur doosre numbers ke liye do alag fractions itne paas aa sakte hain ki hume gehra sochna pade ki wo alag rehte hain ya nahi. **Seekh: jab inputs poore numbers hon, to poori tulna ko poore numbers me rakhne ki koshish karo.**

### Optimal

Chalo tulna se bhaag hata dete hain. Player `i` jiska total `cur` aur `k` scores hain, aur ab tak ka best jiska total `bestTotal` aur `bk` scores hain:

```text
cur / k  >  bestTotal / bk
```

`k` aur `bk` dono positive hain, isliye hum dono taraf `k · bk` se guna kar sakte hain bina `>` ki disha badle:

```text
cur * bk  >  bestTotal * k
```

Ab koi bhaag nahi hai. Kya ye surakshit hai? `cur` zyada se zyada `10^11` hai aur `bk` zyada se zyada `10^5`, isliye product zyada se zyada `10^16` hai, `long long` ki seema lagbhag `9.2·10^18` se kaafi neeche. Barabar fractions se **bilkul** barabar products aate hain: `161 × 4 = 644 = 322 × 2`. Isliye strict `>` ke saath tie kabhi `best` ko nahi hilata, aur pehla player rehta hai.

> **Note:** Cross-multiply karne se `>` ki disha sirf isliye bachti hai kyunki dono ginti positive hain. Agar koi denominator negative ho sakta, to inequality ulat jaati. Dono taraf guna karne se pehle hamesha sign check karo.

```python
def best_player(players):
    best = 0
    best_total = total_of(players[0])
    for i in range(1, len(players)):
        cur = total_of(players[i])
        k = len(players[i].scores)
        bk = len(players[best].scores)
        if cur * bk > best_total * k:
            best = i
            best_total = cur
    return best
```

Dhyaan do ki hum `best_total` ko `best` ke saath rakhte hain. Pehla version aksar loop ke andar `total_of(players[best])` bulata hai. Usse jawab sahi aata hai, par agar best player ke `99000` scores hain aur wo aage ke `999` players tak best rehta hai, to hum wo `99000` scores `999` baar jodte hain: lagbhag `10^8` jod, Python me bahut dheema. Best total rakhne me ek variable lagta hai aur poora function `O(S)` ban jaata hai.

Ab rounding. Hume average guna `100`, round half up chahiye:

```text
h = floor(100 * total / k + 1/2)
```

Ise ek hi denominator, `2k`, par rakho:

```text
100 * total / k + 1/2  =  (200 * total + k) / (2 * k)
```

Isliye `h = (200 * total + k) / (2 * k)` **integer** division ke saath, jo non-negative numbers ke liye floor karta hai. Chalo apne examples par check karte hain:

- `1 / 8`: `(200 + 8) / 16 = 208 / 16 = 13`. Print `0.13`. Sahi: half upar jaata hai.
- `2 / 3`: `(400 + 3) / 6 = 403 / 6 = 67`. Print `0.67`.
- `161 / 2`: `(32200 + 2) / 4 = 32202 / 4 = 8050`. Print `80.50`.
- `199999999 / 200`, jo `999999.995` hai: `(39999999800 + 200) / 400 = 100000000`. Print `1000000.00`. Rounding poore hisse me carry hoti hai, aur formula bina kisi alag case ke ise sambhal leta hai.

`h` print karne ke liye poora hissa `h / 100` hai aur do digits `h % 100` hain, `10` se kam ho to aage `0` lagakar: `13` print hota hai `0.13`, `5` print hota hai `0.05`.

Padding kyun? Agar hum `h % 100` ko waise hi print karte, to `5` `0.5` ban kar aata, jo pachaas hundredths padha jaata hai, das guna zyada. Output me point ke baad hamesha do digits dikhne chahiye, isliye `10` se kam value ke aage `0` lagta hai.

```python
def avg_hundredths(p):
    k = len(p.scores)
    return (200 * total_of(p) + k) // (2 * k)
```

Chalo pehle sample par `bestPlayer` haath se chalate hain, index `0` se shuru karke:

- `best = 0`: Anmol, `bestTotal = 240`, `bk = 3`.
- `i = 1`: Bhumi, `cur = 161`, `k = 2`. Kya `161 × 3 = 483 > 240 × 2 = 480`? Haan. `best = 1`, `bestTotal = 161`.
- `i = 2`: Charu, `cur = 322`, `k = 4`, ab `bk = 2`. Kya `322 × 2 = 644 > 161 × 4 = 644`? Nahi, barabar hain: tie. `best` `1` hi rehta hai.
- `i = 3`: Daksh, `cur = 80`, `k = 1`. Kya `80 × 2 = 160 > 161 × 1 = 161`? Nahi.
- `i = 4`: Esha, `cur = 160`, `k = 2`. Kya `160 × 2 = 320 > 161 × 2 = 322`? Nahi.
- `bestPlayer` `1` lautata hai. `avgHundredths` `8050` deta hai, aur hum `Bhumi 80.50` print karte hain.

Do aur galat raaste dekhne laayak hain.

**Galat raasta: integer division.** Do integers ke saath `total / k` likhne se pehle sample me har player ka `80` aata hai, isliye loop kabhi nahi hilta aur Anmol print karta hai. **Seekh: integer division ek floor hai, aur floor theek wahi farak chhupa deta hai jo hum dhoondh rahe hain.**

**Galat raasta: float rounding.** `avg = total / k` ko float me nikal kar `round(avg * 100)` print karna theek lagta hai. Par Python ka `round` theek half ko **even** padosi ki taraf bhejta hai, isliye `12.5` `12` ban jaata hai aur `0.125` `0.12` print hota hai. Usse bura, `29 / 200 * 100` double me `14.499999999999998` hai, isliye round-half-up function ke saath bhi `0.145` `0.14` print hota hai. **Seekh: jab niyam bilkul "half up" kahe, to use poore numbers se nikalo.**

Chalo recap karte hain:

1. Totals 64 bits me, kyunki ek total `10^11` tak ja sakta hai.
2. `a / k` ki tulna `b / m` se `a * m` banaam `b * k` ki tarah karo: exact, koi bhaag nahi, tie pakda jaata hai.
3. `(200 * total + k) / (2 * k)` se round karo aur hundredths ko do digits ke saath print karo.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har total `long long` / `long` hai, aur kya products bhi usi type me nikalte hain? Haan: C++ me `cur * bk`, jahan `cur` ek `long long` hai, `long long` me hi hota hai.
- Kya tulna strict `>` hai, taaki tie par pehla player rahe? Haan.
- Kya hum `bestTotal` ko `best` ke saath hi update karte hain? Haan, warna agli tulna purane player ka total use karegi.
- Kya rounding `(200 * total + k) / (2 * k)` hai, `100 * total / k` nahi? Haan.
- Kya print cents ko do digits tak pad karta hai, taaki `5` `05` print ho? Haan.
- JavaScript me ek product `2^53` ke paar ja sakta hai, isliye tulna `BigInt` use karti hai. Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte hue dekhte hain: har player ka total aur ginti, do products, `best` ka badlav, aur print hui line.

[[visual:best-average-dry-run]]

### Time complexity kya hai?

`bestPlayer` me `totalOf` har player ke liye ek baar bulaya jaata hai, isliye sab milkar har score ko ek baar chhoote hain: `O(S)`, jahan `S ≤ 10^5` scores ki kul ginti hai. Har tulna `O(1)` hai. `avgHundredths` ek player ke scores ek baar aur jodta hai. Time complexity `O(S)` hai, aur input padhna bhi `O(S)` hai.

### Space complexity kya hai?

Records saare scores rakhte hain, `O(S)`. Functions ko sirf `O(1)` extra chahiye: ek index, ek total, do ginti.

### Dilchasp observations

- Cross-multiply karna fraction ki tulna ko poore numbers ki tulna me badal deta hai, jab tak denominators positive hon aur products samaayein.
- Exact tulna tie ka niyam aasan banati hai: barabar fractions se barabar products aate hain, aur baaki kaam strict `>` karta hai.
- Rounding ka formula wahi trick hai jo `a / b` ko nazdeeki poore number tak `(2a + b) / (2b)` se round karti hai, yahan `a = 100 · total` ke saath.
- Hundredths ko ek integer rakhne ka matlab hai ki decimal point sirf print karte waqt aata hai.

### Aam galtiyan

- Averages ka integer division, jisse paas-paas ke averages barabar dikhte hain.
- `double` averages ki `>=` se tulna, jisse tie walon me aakhri jeet jaata hai.
- `int` total, jo `10^6` ke lagbhag `2148` scores hote hi `2^31 - 1` ke paar ulat jaata hai.
- Floats se rounding, jo `0.125` jaise theek half aur `0.145` jaise lagbhag-half ko tod deti hai.
- `80.50` aur `0.05` ki jagah `80.5` ya `0.5` print karna.
- Loop ke andar best player ke liye `totalOf` bulana, jo code ko `O(n · S)` bana sakta hai.

### Edge cases jo hamare tests check karte hain

Ek player, har average `0`, `7.5` banaam `7`, alag `k` ke saath barabar fractions ka tie, `0.125`, `2 / 3`, `0.145`, `999999.995` ka `1000000.00` tak carry, ek player jiska total `2^31 - 1` ke paar jaata hai, `99000` scores ke saath `1000` players, aur bahut se averages jo sirf point ke baad alag hain.

### Interview follow-ups

- "Average 3 digits ke saath print karo." `2000 * total + k` ko `2 * k` se bhaag do aur teen digits tak pad karo; check karo ki products ab bhi samaate hain.
- "Har player ka sabse kam score chhod do." Jodte waqt minimum rakho, use ghatao, aur `k - 1` use karo, aur poochho ki `k = 1` par kya hota hai.
- "Saare players ko average se rank karo." Wahi cross-multiplied test ek sort ki tulna ki tarah use karo, jo tum agle stage me dekhoge.
- "Scores negative ho sakte hain." Tulna phir bhi chalti hai, kyunki ginti positive rehti hai. Par negative number ka integer division C++ aur Java me `0` ki taraf round hota hai aur Python me minus infinity ki taraf, isliye negative totals ke liye rounding formula ko extra dhyaan chahiye.

**Reflection naye idea ko purane se jodta hai: sabse achha average dhoondhna wahi topper loop hai jo hamesha tha, aur naya bas "behtar" ka matlab hai, jo `cur * bk > bestTotal * k` ki tarah likha gaya taaki saara kaam poore numbers karein.**
