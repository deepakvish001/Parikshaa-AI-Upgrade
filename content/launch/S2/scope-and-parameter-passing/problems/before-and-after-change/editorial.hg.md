## Samasya

**`n` points ki ek line par `q` badlaav hote hain: "positions `l..r` me `x` jodo". Function `addRange` ko caller ka array badalna hai; doosre function `minAndMax` ko do jawab wapas dene hain. Aakhri line print karo, phir uski sabse chhoti aur sabse badi value.**

```text
Input              Output
5 2                8 0 5 -4 -2
3 -1 4 0 2         -4 8
1 3 5
2 5 -4
```

Badlaav `1 3 5` positions 1, 2 aur 3 ko `5` points deta hai: `8 4 9 0 2`. Badlaav `2 5 -4` positions 2 se 5 tak, **position 5 samet**, `4` points kaat-ta hai: `8 0 5 -4 -2`. Sabse chhota `-4` aur sabse bada `8` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Positions 0-based hain ya 1-based?" aur "Kya `r` shaamil hai?" poochhne me paanch second lagte hain, aur yahi is samasya ki har loop seema tay karte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` shuruaati points ki **ek line** `a` milti hai.
- Hume **`q` badlaav** milte hain. Har badlaav me teen numbers `l r x` hain: `l` se `r` tak ki **har** position, **dono siron samet**, ko `x` milta hai.
- Positions **1-based** hain: pehla student position `1` hai. Hamare arrays 0-based hain, isliye position `p` index `p - 1` me rehti hai.
- Badlaav **negative** (penalty) ya `0` ho sakta hai.
- **Saare** badlaavon ke baad hum **do lines** print karte hain: poori line, phir sabse chhoti aur sabse badi value.
- **Do functions** hain, aur har ek is chapter ka ek idea practise karta hai:
  - `addRange` **caller ka array usi jagah badalta** hai aur kuch nahi lautata;
  - `minAndMax` ek call se **do jawab lautata** hai, aur array ko sirf padhta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
void addRange(vector<long long>& a, int l, int r, long long x) {
    // add x to positions l..r of the caller's vector
}

void minAndMax(const vector<long long>& a, long long& lo, long long& hi) {
    // write the smallest value into lo and the biggest into hi
}
```

Teen alag parameter shakalein dekho:

- `addRange` me `vector<long long>& a`: ek **reference**. Function `main` ke apne vector par kaam karta hai, isliye uske badlaav call ke baad bhi rehte hain.
- `minAndMax` me `const vector<long long>& a`: ek reference jo **badla nahi ja sakta**. Copy nahi, aur galti bhi nahi.
- `long long& lo, long long& hi`: do jawabon ke liye do **reference parameters**.

Java me shakalein hain `static void addRange(long[] a, int l, int r, long x)` aur `static long[] minAndMax(long[] a)`. Java array parameter **reference** ki copy hai, isliye `a[i] += x` caller ke dabbon tak pahunchta hai. Do jawab ek chhote array `{lo, hi}` me wapas aate hain.

Andar ka code abhi nahi pata. Par ye pata hai ki har function ko kya milta hai, wo kya badalta hai aur kya wapas deta hai.

### Line ke baare me sawaal

- Kam se kam kitne students? **1.** Tab sabse chhota aur sabse bada ek hi number hai.
- Kya points negative ho sakte hain? **Haan**, shuru me bhi aur penalties ke baad bhi.
- Kya points zero ho sakte hain? **Haan**.
- Points kitne bade ho sakte hain? **`10^9` tak ki shuruaat, plus `10^9` tak ke `2000` tak badlaav.** Ye lagbhag `2·10^12` hai, 2^31 − 1 se bahut aage. To `long long` (C++) aur `long` (Java), array ke liye, `x` ke liye, aur `lo` aur `hi` ke liye.

### Badlaavon ke baare me sawaal

- Kya hamesha `l ≤ r`? **Haan**.
- Kya `l` aur `r` barabar ho sakte hain? **Haan**. Tab theek **ek** student badalta hai.
- Kya `x` `0` ho sakta hai? **Haan**. Kuch nahi badalta, par code tootna nahi chahiye.
- Kya ek bhi badlaav na ho, aisa ho sakta hai? **Haan**, `q` `0` ho sakta hai. Tab hum shuruaati line print karte hain.
- Kya badlaav overlap karte hain? **Haan**, ek student kai badlaavon me ho sakta hai, aur sab jud jaate hain.

> **Note:** Yahan har jawab ek shabd ka hai, par har ek ek bug maarta hai. "`l` `r` ke barabar ho sakta hai" loop ki seema jaanchta hai. "`q` `0` ho sakta hai" jaanchta hai ki code badlaav ki ummeed na kare. "Overlap" batata hai ki badlaavon ke beech kuch bhi reset nahi karna.

### Output ke baare me sawaal

- Line 1: `n` numbers, single spaces.
- Line 2: sabse chhoti value, ek space, sabse badi value. Kai students ki ek hi value ho to bhi wo ek baar print hoti hai.
- Kya jawab hamesha hota hai? **Haan**, line kabhi khaali nahi hoti.

Ab basic samajh hai. Chalo hal ki taraf chalte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1 1
-7
1 1 3            ->  -4 / -4 -4
```

**Kyun ye example?** Ye sabse chhota case hai: ek student aur `l = r` wala ek badlaav. Ye jaanchta hai ki ek-position badlaav chalta hai aur `lo` aur `hi` dono wahi value hain.

```text
4 2
1 2 3 4
4 4 10
1 1 -10          ->  -9 2 3 14 / -9 14
```

**Kyun ye example?** Har badlaav line ke sirf **ek sire** ko chhoota hai: position `4`, aakhri, aur position `1`, pehli. Jo loop `r` ko chhod de, ya ek dabba der se shuru ho, wo yahan kuch nahi badalta.

```text
3 3
10 20 30
1 3 1000000000
2 3 1000000000
3 3 1000000000   ->  1000000010 2000000020 3000000030 / 1000000010 3000000030
```

**Kyun ye example?** Har value positive hai aur aakhri wali 2^31 − 1 se aage jaati hai. Ye do galtiyan pakadta hai: `long long` ki jagah `int`, aur minimum ko `0` se shuru karna (wo `0` print karega, jo line me hai hi nahi).

```text
5 2
3 -1 4 0 2
1 3 5
2 5 -4           ->  8 0 5 -4 -2 / -4 8
```

**Kyun ye example?** Do overlap karte badlaav, ek positive aur ek negative, ek range jo aakhri position par khatam hoti hai, aur nateeje me negative aur zero values. Ye itna chhota hai ki dimaag me follow ho sake, isliye haath se chalane ke liye yahi lenge.

Kuch observations:

- Badlaav sirf positions `l` se `r` ko chhoota hai. Baaki line waisi hi rehti hai.
- Badlaav **jud jaate** hain. Aakhri line ke liye badlaavon ka kram maayne nahi rakhta, kyunki jod ko kram se fark nahi padta.
- Sabse chhoti aur sabse badi value aakhri badlaav ke **baad** hi pata chal sakti hai, isliye `minAndMax` ek baar, aakhir me, chalta hai.
- `n ≤ 2000` aur `q ≤ 2000` ke saath, har badlaav par har position chhoona bhi zyada se zyada `2000 × 2000 = 4·10^6` kadam hai. Ye tez hai.

### Brute force

Sabse seedha idea: har badlaav ke liye ek **nayi** line banao. Saari `n` positions par chalo; agar position `l..r` ke andar hai, to purani value plus `x` likho, warna purani value. Aakhir me built-in `min` aur `max` use karo.

```python
for each change (l, r, x):
    a = [a[i] + x if l <= i + 1 <= r else a[i] for i in range(n)]
print(min(a), max(a))
```

Chalo aakhri example par chalate hain, index 0 se shuru karke. Pehla badlaav `1 3 5` hai:

- index 0 (position 1): andar, `3 + 5 = 8`.
- index 1 (position 2): andar, `-1 + 5 = 4`.
- index 2 (position 3): andar, `4 + 5 = 9`.
- index 3 (position 4): bahar, `0`.
- index 4 (position 5): bahar, `2`.

Nayi line: `8 4 9 0 2`. Doosra badlaav `2 5 -4` deta hai `8 0 5 -4 -2`. Phir `min` `-4` hai aur `max` `8`. Sahi.

Iski keemat kya hai? Har badlaav **saari** `n` positions par chalta hai aur ek poori nayi list banata hai, to ye `O(n·q)` time hai aur `n` values ki taaza list `q` baar banata hai. Hamari limits ke liye ye abhi bhi tez hai. Par ye wo nahi karta jo samasya maangti hai: ye **caller ka array kabhi nahi badalta**; bas use nayi lists se badalta rehta hai. Aur ye un positions ko bhi jaanchta hai jo range ke andar ho hi nahi sakti.

### Optimal

Chalo theek utna kaam karte hain jitna badlaav ko chahiye, aur wo bhi **caller ke dabbon me**.

Badlaav `l r x` positions `l..r` ko chhoota hai. Wo indexes `l - 1` se `r - 1` hain. To loop ye hai:

```python
def add_range(a, l, r, x):
    for i in range(l - 1, r):
        a[i] += x
```

Python me `range(l - 1, r)` `r` se **pehle** ruk jaata hai, isliye jo aakhri index wo deta hai wo `r - 1` hai. Wahi theek position `r` hai. C++ aur Java me hum wahi seemaayein `<=` se likhte hain: `for (int i = l - 1; i <= r - 1; i++)`.

Chalo `n = 5` ke saath badlaav `2 5 -4` par seemaayein jaanchte hain, pehle chhue jaane wale index se shuru karke:

- `l - 1 = 1`, `r - 1 = 4`. To `i` `1, 2, 3, 4` leta hai: chaar students.
- Position 2 se position 5 tak bhi chaar students hain: `5 - 2 + 1 = 4`. Ginti milti hai.

> **Note:** Kisi bhi range loop ko jaanchne ka jaldi tareeka: loop kitne kadam leta hai gino aur `r - l + 1` se milao. Agar loop `r - l` kadam leta hai, to ek sira chhoot gaya.

Ab doosra function. Sabse chhoti aur sabse badi value dhoondhne ke liye hum line par ek baar chalte hain aur do chalte hue jawab rakhte hain. Asli sawaal ye hai ki **wo shuru kahan se hon**. Unhe aisi value se shuru hona chahiye jo **sach me line me ho**, isliye dono ko `a[0]` se shuru karte hain:

```python
def min_and_max(a):
    lo = a[0]
    hi = a[0]
    for v in a:
        if v < lo:
            lo = v
        if v > hi:
            hi = v
    return lo, hi
```

Chalo poora plan aakhri example par haath se chalate hain. Shuruaat: `3 -1 4 0 2`.

- Badlaav `1 3 5`: `i = 0`: `a[0] = 8`. `i = 1`: `a[1] = 4`. `i = 2`: `a[2] = 9`. Line: `8 4 9 0 2`.
- Badlaav `2 5 -4`: `i = 1`: `a[1] = 0`. `i = 2`: `a[2] = 5`. `i = 3`: `a[3] = -4`. `i = 4`: `a[4] = -2`. Line: `8 0 5 -4 -2`.
- `min_and_max`: shuru `lo = hi = 8`. `0`: `lo = 0`. `5`: kuch nahi. `-4`: `lo = -4`. `-2`: kuch nahi. To `lo = -4`, `hi = 8`.

Hum `8 0 5 -4 -2` aur `-4 8` print karte hain. Sahi.

Chalo recap karte hain ki ye kyun chalta hai:

1. `addRange` **caller ka array** badalta hai, isliye har badlaav ka asar agle badlaav aur `minAndMax` ke liye bana rehta hai.
2. Loop index `l - 1` se index `r - 1` **tak, use mila kar**, chalta hai.
3. `minAndMax` `a[0]` se shuru hota hai aur ek saath **do jawab** deta hai.
4. Jo kuch bhi badh sakta hai, wo 64-bit hai.

Ek galat raasta jo dekhna chahiye: C++ me pehli koshish aksar `&` ke bina `void addRange(vector<long long> a, int l, int r, long long x)` likhti hai. Loop perfect hai, aur function ke andar points sach me badalte hain. Par `a`, `main` ke vector ki **poori copy** hai. Call khatam hote hi copy phenk di jaati hai. Saare `q` badlaavon ke baad bhi `main` ke paas shuruaati points hain, aur program unhe aise print karta hai jaise kisi judge ne ek shabd na kaha ho. **Seekh: "array badalne wala" `void` function tabhi chalta hai jab use array reference se mile. Khud se poochho: ye loop kiske dabbon me likh raha hai?**

Doosra galat raasta: `lo` aur `hi` ko `0` se shuru karna, kyunki "`0` ek neutral shuruaat hai". Teesre example me har value positive hai, isliye `v < 0` kabhi true nahi hota aur `lo` `0` hi rehta hai. Program sabse chhoti value `0` print karta hai, par line me kisi ke `0` points nahi hain. **Seekh: chalte hue minimum ya maximum ko ek asli element se shuru karo. `0` baaki values jaisi hi ek value hai, neutral nahi.**

Kya koi tez tareeka hai? In limits ke liye zaroorat nahi: sabse bura case `4·10^6` simple jod hai. Agar `n` aur `q` `10^5` hote, to har badlaav ki har position chhoone me `10^10` kadam lag sakte the, aur hume ek smart idea chahiye hota jo har badlaav ko `O(1)` me likh le aur line ko aakhir me ek baar banaaye. Us idea ko **difference array** kehte hain, aur wo course me aage aata hai. Aaj baat functions ki shakal ki hai, aur seedha loop sahi auzaar hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya C++ me `addRange` array **reference se** leta hai (`vector<long long>&`)? Haan.
- Kya loop `l - 1` se shuru hota hai aur `r - 1` ko **shaamil** karta hai? Haan: C++ aur Java me `i <= r - 1`, Python me `range(l - 1, r)`.
- Kya `minAndMax` `const vector<long long>&` leta hai, kyunki wo sirf padhta hai? Haan.
- Kya `lo` aur `hi` `a[0]` se shuru hote hain? Haan.
- Kya points, `x`, `lo` aur `hi` 64-bit hain? Haan.
- Kya `q = 0` chalta hai? Haan: badlaav wala loop nahi chalta, aur `minAndMax` phir bhi shuruaati line dekhta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

> **Note:** Jab koi function array badalta hai aur aakhri jawab galat ho, to debug karte waqt har call ke baad poora array print karo. Turant dikh jaayega ki badlaav hua ya nahi, caller tak pahuncha ya nahi, aur kaunsa dabba chhoot gaya.

## Jaancho aur seekho

Chalo pehle sample par caller ki line dekhte hain: har wo dabba jise badlaav chhoota hai, aur phir `minAndMax` ke do jawab.

[[visual:range-change-dry-run]]

### Time complexity kya hai?

Badlaav `l r x` ki keemat `r - l + 1` kadam hai, zyada se zyada `n`. To saare badlaav milkar zyada se zyada `O(n·q)` lete hain, jo hamari limits ke liye `4·10^6` hai. `minAndMax` ek pass jodta hai, `O(n)`. Print karna `O(n)` hai. Sabse bure case me time complexity `O(n·q)` hai.

### Space complexity kya hai?

`O(1)` extra. Line usi jagah badalti hai, aur `minAndMax` do variables rakhta hai. Iske ulat brute force har badlaav par nayi list banata tha.

### Dilchasp observations

- Do functions is chapter me data ki do dishaayein dikhate hain. `addRange` badlaav caller ke array ke **andar** bhejta hai; `minAndMax` do jawab caller ko **bahar** bhejta hai.
- `minAndMax` me `const` sajaavat nahi hai. Ye likhta hai ki function sirf padhta hai, aur compiler ise laagu karta hai.
- Badlaav commute karte hain: unka kram aakhri line nahi badalta. Isi se baad wali difference arrays ki "abhi likho, aakhir me banao" trick mumkin hoti hai.
- 1-based positions aur 0-based indexes ke beech badlaav **ek** jagah hota hai, loop ki seemaon me. Us badlaav ko ek jagah rakhne se bugs bhi ek jagah rehte hain.
- Python lists yahan Java arrays jaisi hain. `add_range` ke andar `a[i] += x` caller ki list badalta hai, par `a = [...]` sirf local naam ko nayi list ki taraf karta. Brute force `a = [...]` isliye likh paaya kyunki wo main code me chala, kisi function ke andar nahi.

### Aam galtiyan

- `addRange` me `&` ke bina `vector<long long> a`. Badlaav gayab ho jaate hain.
- `i < r - 1` (ya `range(l - 1, r - 1)`). Position `r` chhoot jaati hai, aur `l == r` wala badlaav kuch nahi karta.
- `l - 1` ki jagah index `l` se shuru karna. Position `l` chhoot jaati hai, aur `r = n` par loop aakhir se aage ja sakta hai.
- `minAndMax` me `lo = hi = 0`. Jab har value positive ho, ya har value negative, tab galat.
- Points ke liye `int`. Kuch bade badlaav overflow kar dete hain.
- Java me `addRange` ke andar naya array banakar `a` ko dena. Caller ke paas purana array rehta hai.
- `q` `0` hone par bhi badlaav ke teen numbers padhna. Tab koi badlaav line nahi hoti, isliye padhne wala loop theek `q` baar chalna chahiye.

### Edge cases jo hamare tests jaanchte hain

Ek student, ek bhi badlaav nahi, `0` points ke badlaav, pehle aur aakhri index par ek-position badlaav, poori line dhakne wale badlaav, hamesha `n` par khatam hone wali ranges, sab-positive aur sab-negative lines, aisi lines jahan sabse chhota aur sabse bada barabar ho jaate hain, dono dishaon me 2^31 − 1 se bahut aage ki values, aur `2000` students par `2000` badlaav.

### Related problems

- `add-bonus-in-place`: poore array par ek badlaav, usi jagah.
- `min-and-max-together`: `minAndMax` function akele.
- `split-total-in-two`: do jawab wala ek aur function, jahan chalta hua sum dohraaye kaam ki jagah leta hai.

### Interview follow-ups

- "Ab `n` aur `q` `10^5` hain." Sabse bure case me seedha loop bahut dheema hai. Har badlaav ko uske do siron par likho aur line ko aakhir me ek baar banao: difference-array idea.
- "Ye bhi print karo ki **kis** student ke sabse kam points hain." `lo` ke saath index bhi rakho, aur tay karo ki tie par kya karna hai (jaise, pehla wala).
- "**Har** badlaav ke baad `minAndMax` ka jawab do." Har baar bulane ki keemat har badlaav par `O(n)` hai, jo yahan theek hai aur bade inputs ke liye bahut dheema; tez structures bahut baad me aate hain.

**Reflection naye idea ko purane se jodta hai: `addRange` array par wahi jaana-pehchana loop hai, aur nayi cheez sirf wo `&` hai jo tay karta hai ki loop kiske dabbon me likhta hai.**
