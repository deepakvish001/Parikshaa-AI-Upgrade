## Samasya

**Vans ek seedhi sadak par positions `p_i` par khadi hain aur ek tanker `x` par khada hai. Vans ko doori `|p_i - x|` ke kram me lagao, aur barabar doori par van number ke kram me. Is kram ki `k`-vi van ka number aur pehli `k` vans ki kul doori print karo.**

```text
Input          Output
5 3 10         3 6
4 13 7 16 10
```

Dooriyan 6, 3, 3, 6 aur 0 hain. Calls ka kram hai van 5, van 2, van 3, van 1, van 4. Teesri van, van 3 hai, aur pehli teen 0 + 3 + 3 = 6 metres chalti hain.

## Samasya samjho

Seedhe code par mat koodo. Ye revision ki samasya hai, to module ke do ideas iske andar chhupe hain. Statement vans aur dooriyon ki baat karta hai, sorting ya selecting ki nahi. Hamara pehla kaam ye dekhna hai ki asal me kya poochha gaya hai.

> **Note:** Sawaal ek baar aur padho aur jo print hota hai use underline karo: **ek** van number aur **ek** total. Koi saari `n` vans ka poora kram nahi maang raha. Jab samasya ko sorted kram ki sirf ek position chahiye, to is module ka selecting tool kaafi ho sakta hai, aur wo poore sort se kam kaam karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- `n` **vans** hain. Van `i` `p_i` par khadi hai. Positions **negative** ho sakti hain (control room ke west me).
- Tanker `x` par khada hai. Van `i` ki **doori** `|p_i - x|` hai.
- Calls ka kram: **kam doori pehle**, aur barabar doori par **chhota van number pehle**. Ye kram tay hai aur isme koi barabari nahi bachti.
- Hume is kram ki **`k`-vi** van chahiye (1 se ginti), aur pehli `k` vans ki **dooriyon ka jod**.

Koi logic likhne se pehle, us function ki shakal likhte hain jise hum bharenge:

```cpp
pair<int, long long> callVans(const vector<long long>& p, long long x, int k) {
    // return {number of the k-th van called, total distance of the k called vans}
}
```

Abhi body nahi pata. Par input, output aur unke types pata hain.

### Input ke baare me sawaal

- Kya do vans ek hi jagah khadi ho sakti hain? **Haan.** Tab unki doori barabar hai, aur van number faisla karta hai.
- Kya koi van theek tanker par khadi ho sakti hai? **Haan.** Uski doori 0 hai, to wo pehle bulai jaati hai (jab tak chhote number wali koi van bhi doori 0 par na ho).
- Kya **alag** jagah khadi do vans ki doori barabar ho sakti hai? **Haan**: ek tanker ke east me aur ek west me, jaise `x = 10` ke aas-paas positions 7 aur 13.
- Kya `k` 1 ho sakta hai? Kya `k` `n` ho sakta hai? Dono ke liye **Haan**.
- Kya positions kisi kram me di gayi hain? **Nahi**, koi kram nahi.

### Numbers ke baare me sawaal

- Ek doori kitni badi ho sakti hai? **`10^9 - (-10^9) = 2 · 10^9`.** Ye `2^31 - 1 = 2147483647` se thoda hi kam hai, to ye `int` me aa jaati hai, par lagbhag bina jagah ke. Isse jo bhi banate hain, jod ya gunaa, wo nahi aata.
- Total kitna bada ho sakta hai? **`10^5 · 2 · 10^9 = 2 · 10^14`.** Phir se 64 bits.
- Kya total 0 ho sakta hai? **Haan**, jab `k` sabse paas wali saari vans tanker par hi khadi hon.

### Output ke baare me sawaal

- Ek line par do numbers? **Haan**: pehle van number, phir total.
- Kya van number 1 se shuru hota hai? **Haan**, vans `1` se `n` tak numbered hain.

> **Note:** C++ aur Java me, `int` `d` ke saath `long key = d * 131072 + i;` ek classic jaal hai. Right side pehle `int` me calculate hoti hai aur ghoom jaati hai, aur sirf ghooma hua value `long` me copy hota hai. Gunaa karne se **pehle** `d` ko `long` banao (ya `(long) d * 131072` likho).

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Calls ke kram ke do niyam hain, pehle doori aur phir van number. Har step par do niyamon se compare karna jhanjhat hai. Ek saaf tareeka hai dono niyamon ko **ek number**, ek **key**, me badalna, taaki chhoti key ka matlab hamesha "pehle bulai gayi" ho.

Van numbers zyada se zyada `10^5` hain, jo `2^17 = 131072` se kam hai. To hum index (`i = van number - 1`) ko doori ke neeche chipka sakte hain:

```text
key(i) = |p_i - x| * 131072 + i
```

Agar do vans ki dooriyan alag hain, to doori wala hissa faisla karta hai, kyunki index wala hissa hamesha 131072 se kam hai aur doori ka ek poora step nahi bana sakta. Agar dooriyan barabar hain, to index wala hissa faisla karta hai. To keys ko compare karna theek calls ka kram hai, aur **saari keys alag hain**. Key se hum dono hisse wapas paate hain: doori `key // 131072` hai aur index `key % 131072`.

Pehle sample ke liye:

```text
van   position   distance   key
1     4          6          6 * 131072 + 0 = 786432
2     13         3          3 * 131072 + 1 = 393217
3     7          3          3 * 131072 + 2 = 393218
4     16         6          6 * 131072 + 3 = 786435
5     10         0          0 * 131072 + 4 = 4
```

Sort karne par keys `4, 393217, 393218, 786432, 786435` hain: vans 5, 2, 3, 1, 4. Teesri key `393218` hai, van `2 + 1 = 3`.

Sabse badi key lagbhag `2 · 10^9 · 131072 ≈ 2.6 · 10^14` hai, `2^63` se bahut neeche, to ye 64 bits me aa jaati hai. Ye JavaScript number me bhi bilkul sahi aati hai, jo `2^53 ≈ 9 · 10^15` se neeche exact hai.

Speed dhoondhne se pehle teen examples dekhte hain.

```text
n = 2, k = 1, x = 0, p = [-3, 3]   ->  1 3
```

**Kyun ye example?** Ye sabse chhoti barabari hai. Dono vans 3 m door hain, ek-ek har taraf. Niyam kehta hai chhota number jeetta hai, to van 1 pehle hai. Jo solution position se barabari todta hai, wo bhi yahan van 1 chunta hai (wo -3 par hai), to ye example akela us galti ko nahi pakad sakta. Pehla sample pakad sakta hai: wahan van 3 ki position chhoti hai par van 2 ka number chhota hai.

```text
n = 3, k = 3, x = -1000000000, p = [1000000000, -1000000000, 0]   ->  1 3000000000
```

**Kyun ye example?** Isme sabse badi doori, `2 · 10^9`, aur `3 · 10^9` ka total hai, jo `2^31 - 1` paar karta hai. Keys bhi use paar karti hain. Ye hamara doosra sample hai, aur yahi test 32-bit arithmetic ko pakadta hai.

```text
n = 4, k = 2, x = 5, p = [5, 5, 5, 5]   ->  2 0
```

**Kyun ye example?** Har doori 0 hai, to sirf van numbers faisla karte hain, aur jawab seedha van `k` hai. Total 0 hai. Ye jaanchta hai ki barabari todna lagaya gaya, aur zero total `0` hi print hota hai.

Kuch observations:

- **Observation 1:** key ke saath samasya hai "`n` alag numbers me se `k`-va sabse chhota dhoondho". Kahani gayab.
- **Observation 2:** `k` bulai gayi vans theek wo vans hain jinki key `k`-vi key se **zyada se zyada** barabar hai. To `k`-vi key pata chalte hi, ek aur pass total de deta hai.
- **Observation 3:** hume pehli `k` vans ke andar ka kram, ya baaki ka kram, kabhi nahi chahiye. Sirf `k`-vi chahiye.

### Brute force

Pehla idea sort karna hai. Keys sort karo, index `k - 1` wali lo, aur pehli `k` keys ki dooriyan jodo.

```python
keys = sorted(abs(p[i] - x) * SHIFT + i for i in range(n))
kth = keys[k - 1]
total = sum(v // SHIFT for v in keys[:k])
```

Ye sahi hai, aur `O(n log n)` ke saath `n = 10^5` ke liye kaafi tez hai. Ye hamara `brute.py` hai. Ye zaroorat se zyada kaam karta hai: jab hume ek position chahiye, ye saari `n` vans ko kram me lagata hai.

Kuch aur dheeme ideas hain jo learners sach me likhte hain, aur wo dekhne layak hain:

- **"Bachi hui sabse paas wali dhoondho" ke `k` rounds.** Har round saari vans scan karke abhi tak na li gayi sabse chhoti key dhoondhta hai. Ye `O(n · k)` hai. `n = 10^5` aur `k = 5 · 10^4` ke liye ye `5 · 10^9` steps hain, bahut dheema.
- **Har van ka rank ginna.** Har van ke liye gino ki kitni vans ki key chhoti hai; rank `k - 1` wali van jawab hai. Ye `O(n^2)` hai, `10^10` steps.

**Seekh: jab sawaal "`k`-va" ho, to ya sort karo (`n log n`) ya select karo (average `n`). Jo bhi har van ke liye saari vans ek baar scan karta hai, wo bahut dheema hai.**

### Optimal

Quick sort chapter ka quickselect bina sab kuch sort kiye `k`-va sabse chhota dhoondhta hai. Ek **pivot** key chuno. Keys ko pivot se **chhoti** aur pivot se **badi** me baanto. (Saari keys alag hain, to pivot ke alawa koi key pivot ke barabar nahi.) Maano `smaller` chhoti keys ki ginti hai. Tab:

- agar `k ≤ smaller`, to `k`-vi key chhoti keys me hai, aur unme `k`-vi hai;
- agar `k = smaller + 1`, to pivot khud `k`-vi key hai;
- warna wo badi keys me hai, aur unme `(k - smaller - 1)`-vi hai.

```python
def select_kth(keys, k):
    pivot = keys[rng.randrange(len(keys))]
    low = [v for v in keys if v < pivot]
    smaller = len(low)
    if k <= smaller:
        return select_kth(low, k)
    if k == smaller + 1:
        return pivot
    high = [v for v in keys if v > pivot]
    return select_kth(high, k - smaller - 1)
```

Leap of faith se ispar bharosa karo. **Vaada:** `select_kth(keys, k)` `keys` me `k`-va sabse chhota lautata hai, `1 ≤ k ≤ len(keys)` ke liye. Pivot `keys` ko `low` (saari chhoti), pivot, aur `high` (saari badi) me baantta hai. Sorted kram me `low` positions `1..smaller` bharta hai, pivot position `smaller + 1` par baithta hai, aur `high` baaki bharta hai. To teeno cases me sawaal us list ko saunpa jaata hai jahan jawab sach me hai, sahi `k` ke saath. Har call ek pakki chhoti list par kaam karti hai, to recursion khatam hoti hai. Recursion ka base doosra case hai: pivot hi jawab hai. Lambai 1 ki list hamesha wahin khatam hoti hai, kyunki tab `smaller = 0` aur `k = 1`.

Quick sort ke ulat, quickselect sirf **ek** taraf recurse karta hai. Uski speed yahin se aati hai.

C++, Java, C aur JavaScript references yahi split **in place** karte hain, quick sort chapter ke Lomuto partition se: ek random key ko aakhir me swap karo, har chhoti key ko aage le aao, pivot ko unke theek baad rakho, aur array ke ek hisse par recurse karo.

`select_kth` ke baad, Observation 2 baaki de deta hai:

```python
van = kth % SHIFT + 1
total = sum(v // SHIFT for v in keys if v <= kth)
```

#### Index 0 se haath se chalao

Pehla sample chalate hain: `p = [4, 13, 7, 16, 10]`, `x = 10`, `k = 3`.

Pehle keys, index 0 se:

```text
i = 0: d = |4 - 10| = 6,   key = 786432
i = 1: d = |13 - 10| = 3,  key = 393217
i = 2: d = |7 - 10| = 3,   key = 393218
i = 3: d = |16 - 10| = 6,  key = 786435
i = 4: d = |10 - 10| = 0,  key = 4
```

Ab `select_kth` ke frames. Hamare references fixed seed wala random generator use karte hain, to run har baar same hota hai. Is sample par Python reference turant pivot `393218` chunta hai:

```text
select_kth([786432, 393217, 393218, 786435, 4], k=3)
  pivot 393218 (van 3, 3 m)
  low = [393217, 4], smaller = 2
  k = 3 = smaller + 1  ->  return 393218
```

To `kth = 393218`: van `393218 % 131072 + 1 = 2 + 1 = 3`. `393218` tak ki keys `393217`, `393218` aur `4` hain, dooriyan 3, 3 aur 0: total 6 hai. Output `3 6` hai, jaisa expected.

Agar pivot key `786432` (van 1) hoti to? Tab `low = [393217, 393218, 4]`, `smaller = 3`, aur `k = 3 ≤ 3`, to call `k = 3` ke saath `low` me jaati hai. Us chhoti list me `4` jaisa pivot `smaller = 0` deta hai, aur call `k = 3 - 0 - 1 = 2` ke saath `high = [393217, 393218]` me jaati hai. Wahan pivot `393217` `smaller = 0` deta hai, aur phir hum `k = 1` ke saath right jaate hain, list `[393218]` tak, jo `393218` lautati hai. Lamba raasta, wahi jawab. Ye leap of faith ka kaam hai: har call apna vaada nibhaati hai, chahe jo pivot mile.

#### Doosre sample par haath se chalao

`p = [1000000000, -1000000000, 0]`, `x = -1000000000`, `k = 3`.

```text
i = 0: d = 2000000000, key = 2000000000 * 131072 + 0 = 262144000000000
i = 1: d = 0,          key = 1
i = 2: d = 1000000000, key = 1000000000 * 131072 + 2 = 131072000000002
```

`k = n = 3` ke saath jawab sabse badi key hai, `262144000000000`: van 1. Har key usse chhoti ya barabar hai, to total `2000000000 + 0 + 1000000000 = 3000000000` hai. Yahan do values `2^31 - 1` paar karti hain: vans 1 aur 3 ki keys, aur total.

#### Galat raaste jo dekhne layak hain

**Galat raasta 1: position se barabari.** "Sabse paas pehle, aur barabari par jo zyada west me ho" sahi lagta hai, aur `(distance, position)` se sort karne par yahi milta hai. Par statement van **number** kehta hai. Pehle sample me position 7 wali van 3 aur position 13 wali van 2 dono 3 m door hain; position se van 3 pehle aati hai aur jawab van 2 ban jaata hai. **Seekh: barabari todna kram ka hissa hai. Use key me daalo, theek jaisa likha hai.**

**Galat raasta 2: `k` ko 0 se ginna.** Sort ke baad `keys[k]` `(k + 1)`-vi van hai. Samples ise pakadte hain, aur `k = n` par ye list ke aakhir se aage bhi padhta hai. **Seekh: statement ka "k-va" 1 se ginta hai; array 0 se. Ek baar, ek jagah badlo.**

**Galat raasta 3: `int` arithmetic.** Doori `int` me aa jaati hai, to ye maanna aasaan hai ki baaki bhi aayega. Par `int` `d` ke saath `d * 131072` `16384` ya usse zyada ke kisi bhi `d` par ghoom jaata hai, aur ghoomi hui keys bekaar kram me hoti hain, to door wali van paas lag sakti hai. Doosre sample ka total, `3 · 10^9` metres, bhi nahi aata. **Seekh: overflow aksar crash nahi karta; wo chupchaap ek yakeen-layak galat number deta hai.**

**Galat raasta 4: fixed pivot.** Quick sort chapter ne iske baare me chetaya tha. Agar quickselect hamesha aakhri key ko pivot leta hai, aur keys sorted aati hain, to pivot hamesha sabse badi key hai: har round sirf ek key hatata hai. `10^5` sorted keys me sabse chhoti dhoondhne ke liye ye lagbhag `n^2 / 2 = 5 · 10^9` comparisons karta hai. Sorted input bilkul bhi durlabh nahi: yahan ye tab hota hai jab vans tanker se door jaati ek line me khadi hon. Hamare anti tests theek yahi hain. **Seekh: pivot random chuno (ya ek baar shuffle karo), taaki koi tay input tumhare liye bura na ho.**

#### Average me ye tez kyun hai?

Random pivot ke saath, sorted kram me pivot ki position kahin bhi hone ki barabar sambhavna hai. Aadhe samay wo beech ke aadhe me girta hai, aur tab jo hissa hum rakhte hain usme zyada se zyada `3/4` keys hoti hain. To average me har do rounds list ko uski lambai ke zyada se zyada `3/4` tak chhota karte hain. Ek round ka kaam uski list ki lambai hai, to kul kaam zyada se zyada lagbhag

```text
2 * (n + 3n/4 + 9n/16 + ...) = 2 * 4n = 8n
```

hai, jo `O(n)` hai. Asli constant chhota hai (`k` ke hisaab se lagbhag `2n` se `3.4n` comparisons), par baat ye hai ki ye linear hai, na `n log n` na `n^2`. Recursion ki gehraai average me `O(log n)` hai, `10^5` keys ke liye lagbhag 40 frames, to stack ki koi chinta nahi.

#### 131072 kyun, 100000 kyun nahi?

Sabse bade index se bada koi bhi multiplier chalta hai, kyunki index wala hissa kabhi doori wale hisse ke ek step tak nahi pahunchna chahiye. Index `i` `99999` tak jaata hai, to `100000` bhi chalta. Humne `2^17 = 131072` liya kyunki tab `key // SHIFT` aur `key % SHIFT` sirf bit shifts aur masks hain, jo kuch languages tez calculate karti hain, aur kyunki ise jaanchna aasaan hai: `10^5 < 2^17`. Jo tootega wo `1000` jaisa multiplier hai: tab doori 3 par index 1500 wali van ko `3 * 1000 + 1500 = 4500` milta hai, jo doori 4 wali van ki key se bada hai, aur kram galat ho jaata hai.

#### Key quickselect ki bhi madad kyun karti hai

Alag keys banane ki ek doosri, chupi hui wajah hai. Maano hum quickselect sirf **dooriyon** par chalate. Kai vans ek doori share kar sakti hain; hamare anti tests me 10^5 vans sirf lagbhag 200 dooriyan share karti hain. Barabar values ke saath "chhoti / pivot / badi" ka split saaf teen-taraf ka cut nahi rehta: pivot ke barabar values ko kahin to jaana hai. Do-taraf ka Lomuto split un sab ko ek taraf daal deta hai, aur agar array barabar values se bhara ho, to har round sirf pivot hatata hai. Ye phir se `n^2` wala bartaav hai, is baar bure pivot ki jagah duplicates ki wajah se. Quick sort chapter ne ise teen-taraf ke split (chhoti, barabar, badi) se theek kiya tha.

Hamari keys saari alag hain, to ye samasya kabhi aati hi nahi: pivot hi akeli key hai jo khud ke barabar hai. Aur barabari todna muft me milta hai, kyunki wo pehle se key ke andar hai. Ek idea ne do samasyaen hal kar di.

Ise mehsoos karne ke liye ek chhota case lo. `x = 0` aur positions `[2, -2, 2, -2, 0]` lo. Dooriyan `2, 2, 2, 2, 0` hain. `k = 3` ke saath calls ka kram hai van 5 (0 m), phir vans 1, 2, 3, 4 (sab 2 m, number ke kram me). Teesri van, van 2 hai. Keys ke roop me:

```text
van 1: 2 * 131072 + 0 = 262144
van 2: 2 * 131072 + 1 = 262145
van 3: 2 * 131072 + 2 = 262146
van 4: 2 * 131072 + 3 = 262147
van 5: 0 * 131072 + 4 = 4
```

Sorted: `4, 262144, 262145, 262146, 262147`. Teesri key `262145` hai, van 2, aur total `0 + 2 + 2 = 4` hai. Agar hum dooriyon par select karte, to pata chalta ki teesri doori 2 hai, par ye nahi ki 2 doori wali chaar vans me se **kaunsi** teesri call hai. Key dono sawaalon ka jawab ek saath deti hai.

#### Kitni gehri, kitni tez, kitni memory?

Keys banana ek pass hai, `O(n)`. Quickselect average me `O(n)` hai. Total ke liye aakhri pass `O(n)` hai. `10^5` vans par ye har language me kuch million steps hain. Python reference har call me lists copy karta hai (`low` aur `high`), jiski memory current list ke anupaat me hai, ek samay par zyada se zyada lagbhag `n` numbers. In-place references do arrays rakhte hain: keys aur ek working copy jise quickselect ulat-pulat kar sakta hai.

> **Note:** References asli `keys` array ko nahi chhoote aur quickselect ek copy par chalate hain. Aakhri pass phir keys ko input ke kram me padhta hai. Yahan sahi hone ke liye iski zaroorat nahi (jod ko kram se fark nahi padta), par ye achhi aadat hai: jo function tumhara data ulat-pulat karta hai, use aisi copy do jiski tumhe dobara zaroorat nahi.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya key 64 bits me calculate hoti hai, gunaa se **pehle** doori ko bada karke? Haan.
- Kya key `distance * 131072 + index` hai, 0 se shuru index ke saath? Haan.
- Kya pivot random chuna jaata hai? Haan, fixed seed ke saath taaki runs dohraaye ja sakein.
- Kya har call sirf **ek** taraf jaati hai, right jaane par `k` ko `smaller + 1` se khiskaate hue? Haan.
- Kya van number `key % 131072 + 1` hai? Haan.
- Kya total `k`-vi key se **zyada se zyada** barabar keys par jod hai, 64 bits me? Haan.
- `n = 1` ke liye akeli key pivot hai, `smaller = 0` aur `k = 1`. Kya ye turant lautata hai? Haan.

C++ ki standard library me `nth_element` hai, jo quickselect hi hai. Wo bhi sahi hota. References selection haath se likhte hain, kyunki is revision ka maqsad recursion dekhna hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: do niyamon ke liye ek key, aur split ki ek taraf.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain. Pehle har van ko uski key milti hai, phir quickselect ek pivot chunta hai, chhoti keys ginta hai, aur dekhta hai ki pivot hi teesri key hai.

[[visual:vans-dry-run]]

### Time complexity kya hai?

Keys banana aur aakhri total `O(n)` hain. Random pivot wala quickselect average me `O(n)` aur sabse badkismat case me `O(n^2)` hai, jise random pivot behad kam sambhav bana deta hai. To Time complexity average me `O(n)` hai. Sorting `O(n log n)` hoti; upar ke dheeme ideas `O(n · k)` aur `O(n^2)` hain.

### Space complexity kya hai?

Keys aur working copy ke liye `O(n)`. Recursion average me `O(log n)` frames gehri hai.

### Dilchasp observations

- Ek **composite key** "A se compare karo, phir B se" ko ek number me badal deti hai. Ye tab chalti hai jab B ki ek jaani hui seema ho: A ko B ki sabse badi value se bade kisi number se guna karo.
- `k` sabse chhoti keys theek `k`-vi key tak ki keys hain. Ek element select karna ek poora set bhi bata deta hai.
- In-place quickselect `k` sabse chhoti keys ko array ke aage chhod deta hai, kisi kram me. Yahan hume iski zaroorat nahi thi, par ye muft ka tohfa hai: pehli `k` cells bulai gayi vans hain.
- Asli duniya me yahi samasya naye tankers ke liye baar-baar poochhi jaati. Vans ke ek tay set par kai sawaalon ke saath ek baar sort karna (ya koi behtar structure) faayda deta hai. Ek sawaal ke saath select karna kaafi hai.

### Aam galtiyan

- Position se barabari todna, ya bilkul na todna.
- `k` ko 0 se ginna.
- Key ke liye `int` (jab doori khud aa jaaye tab bhi) ya total ke liye.
- Sorted input par fixed pivot (pehli ya aakhri key).
- Dono taraf recurse karna, jo quickselect ko wapas quick sort bana deta hai.
- Key ke index wale hisse ke liye bahut chhota multiplier.

### Hamare tests kaunse edge cases jaanchte hain

Ek van; tanker par hi khadi van; ulti taraf barabar khadi do vans; ek hi point par saari vans (sirf numbers faisla karte hain); `k = 1` aur `k = n`; `2 · 10^9` ki dooriyan aur `6 · 10^9` ke totals; doori ke kram me pehle se khadi vans, jisme tanker se door jaati ek line me `10^5` vans bhi; aur `x` ke aas-paas chhoti range me kai barabariyan.

### Interview follow-ups

- "Saari `k` bulai gayi vans ke numbers call ke kram me print karo." `k`-vi key select karo, usse chhoti ya barabar keys rakho, aur sirf un `k` keys ko sort karo: `O(n + k log k)`.
- "Kai tankers, har ek ka ek sawaal, wahi vans." Vans ko ek baar position se sort karo; har tanker ke liye sabse paas wali `k` us kram me `x` ke aas-paas ek window banati hain, jise two pointers bada kar sakte hain. Ye har sawaal ke liye `O(log n + k)` hai.
- "Agar positions ek-ek karke aayein aur hume hamesha ab tak ki `k` sabse paas wali pata honi chahiye?" `k` sabse achhi keys ke saath size `k` ka ek max-heap rakho; har nayi van ko top se compare karo. Har van ke liye `O(log k)`.
- "Agar barabari todna bada van number ho to?" `distance * 131072 + (131071 - i)` use karo, ya index wale hisse ko kisi bhi aur tareeke se palto jo uska kram ulta kar de. Baaki code nahi badalta, aur yahi poore kram ko ek key me rakhne ki khoobi hai.
- "Agar koi van mana kar sake, aur mana karne wali vans chhodni hon to?" Keys banane se pehle unhe hata do. Selection tab bachi hui vans par chalta hai, aur `k` unki ginti se zyada nahi hona chahiye; ye jaancho aur output me batao.
- "Sabse bure case me bhi `O(n)` ki guarantee do." Median-of-medians pivot ye deta hai, bade constant par. Practice me random pivot use hota hai.

**Reflection: is samasya ne module ke do tools jode. Ek composite key ne do niyam wale kram ko seedhe numbers me badla, aur quickselect, ek recursion jo apne split ki sirf ek taraf rakhti hai, ne baaki ko sort kiye bina unme se `k`-va chun liya.**
