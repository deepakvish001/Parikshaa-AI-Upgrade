## Samasya

**Ruler ka pattern hai `R(1) = [1]` aur `R(k) = R(k - 1), k, R(k - 1)`. Har sawaal `(k, p)` ke liye `R(k)` ki position `p` wala mark print karo, use banaye bina.**

```text
Input    Output
3        1
3 5      4
4 8      2
4 10
```

`R(3) = 1 2 1 3 1 2 1`, to position 5 par 1 hai. Position 8 `R(4)` ka beech hai, to wahan 4 hai. `R(4)` ki position 10 uski `R(3)` wali right copy me padti hai, wahan position 2 par, jahan 2 hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan teen sawaal sab kuch tay karte hain: "positions 0 se gini jaati hain ya 1 se?", "`R(k)` kitna lamba hai?" aur "`p` kitna bada ho sakta hai?"

Chalo statement ko uske **key hisson** me todte hain:

- `R(k)` **teen tukdon** se bana hai: `R(k - 1)` ki ek copy, ek mark `k`, aur `R(k - 1)` ki ek aur copy.
- Positions **1 se** gini jaati hain. Position 1 pehla mark hai.
- `R(k)` ki lambai **`2^k - 1`** hai, to beech wala mark `k` position **`2^(k - 1)`** par hai.
- `k` **60** tak jaata hai, to `R(k)` me `10^18` se zyada marks ho sakte hain. **Hum ise bana nahi sakte.**
- Hume **`10^4` sawaal** tak milte hain, har ek ka apna `k`.

"1 se" itna zaroori kyun hai? Positions 1 se hon to `R(k)` ka beech theek `2^(k - 1)` hai, do ki ek saaf power. Agar tum ruler ko aise array me rakho jo index 0 se shuru hota hai, to beech index `2^(k - 1) - 1` par baithta hai. Dono ko mila dena off-by-one bugs ki sabse purani wajah hai, to ek chuno aur usi par tike raho. Hum har jagah positions 1 se rakhte hain, aur sirf tab badalte hain jab brute force apni list padhta hai.

Chalo use karne se pehle lambai wali baat ko leap of faith se jaanch lete hain. `R(1)` me `1 = 2^1 - 1` mark hai. Agar `R(k - 1)` me `2^(k - 1) - 1` marks hain, to `R(k)` me unme se do aur ek: `2 · (2^(k - 1) - 1) + 1 = 2^k - 1`. Left copy positions `1` se `2^(k - 1) - 1` tak bharti hai, to agli position, `2^(k - 1)`, beech hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int markAt(int k, long long p) {
    // middle = 2^(k - 1)
    // p is the middle: the answer is k
    // p is left of the middle: look inside the left copy of R(k - 1)
    // p is right of the middle: look inside the right copy of R(k - 1)
}
```

Har line abhi nahi pata. Par ye pata hai ki function ek ruler ka size aur ek position leta hai, aur 1 se `k` ke beech ek chhota number lautata hai.

### Input ke baare me sawaal

- Kya `k` 1 ho sakta hai? **Haan.** Tab `p` 1 hi hoga, aur jawab 1 hai.
- `k` kitna bada hai? **60 tak.**
- `p` kitna bada hai? **`2^60 - 1` tak**, jo `1152921504606846975` hai. Iske liye **64 bits** chahiye.
- Kya `p` hamesha `R(k)` ke andar hai? **Haan**, `1 ≤ p ≤ 2^k - 1`.
- Kitne sawaal? **`10^4` tak.**

### Output ke baare me sawaal

- Jawab kitna bada hai? **1 aur `k` ke beech**, to zyada se zyada 60. Jawab ke liye `int` kaafi hai.
- Ye position hai ya height? **Height.** Hum mark khud print karte hain, wo kahan hai ye nahi.

> **Note:** Jawab chhota hai par position bahut badi hai. Jaal raaste me nikaali gayi beech ki values me hai, khaas kar `2^(k - 1)` me. Hamesha poochho ki tumhare code ki har value kitni badi hoti hai, sirf input aur output nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Ye raha `R(4)` apni positions ke saath:

```text
position  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15
mark      1  2  1  3  1  2  1  4  1  2  1  3  1  2  1
          '------ R(3) -------'  ^  '------ R(3) -------'
                               middle
```

```text
k = 1, p = 1   ->  R(1) = [1]   ->  1
```

**Kyun ye example?** Ye sabse chhota ruler hai. Iski akeli position, 1, iska beech bhi hai, kyunki `2^(1 - 1) = 1`. To "p beech hai" pehle se hi `k = 1` ko dhak leta hai, aur shaayad alag base case ki zaroorat nahi.

```text
k = 4, p = 6   ->  6 < 8, so the left copy of R(3), position 6   ->  2
```

**Kyun ye example?** Ye beech ke left me hai. Left copy `R(4)` ki position 1 se shuru hoti hai, to `R(4)` ki position 6 `R(3)` ki position 6 hai. `k` ke siva kuch nahi badalta.

```text
k = 4, p = 10  ->  10 > 8, so the right copy of R(3), position 10 - 8 = 2   ->  2
```

**Kyun ye example?** Ye beech ke right me hai, wo case jahan position ko khiskana padta hai. `R(4)` ki position 9 right copy ka pehla mark hai, to position 10 doosra hai: `10 - 8 = 2`.

Haath se chalane aur dry run ke liye hum pehla sample lenge: isme ek sawaal right jaata hai, ek turant beech par lagta hai, aur ek right aur phir left jaata hai.

Kuch observations:

- `R(k)` me height `k` ka **akela** mark beech wala hai. Baaki har mark `R(k - 1)` ki kisi copy ka hai.
- Dono copies **ek hi list** hain. To left copy aur right copy apne andar ki ek hi position ke liye ek hi jawab dete hain.
- Right copy position `middle + 1` se shuru hoti hai. To `R(k)` ki position `p` right copy ki position **`p - middle`** hai.
- Har step ruler ko ek size chhota karta hai. Zyada se zyada `k - 1` steps ke baad hum `R(1)` par pahunchte hain, jiski akeli position uska beech hai. To khoj hamesha khatam hoti hai.

### Brute force

Sabse seedha idea hai niyam se `R(k)` banana aur position `p` padhna:

```python
def build(k):
    if k == 1:
        return [1]
    half = build(k - 1)
    return half + [k] + half
```

Phir jawab `build(k)[p - 1]` hai, kyunki Python lists index 0 se shuru hoti hain aur hamari positions 1 se.

Ye sahi hai, aur chhote cases jaanchne ka achha tareeka hai. Par size dekho:

```text
k     marks in R(k)
10    1023
20    1048575
30    1073741823
60    1152921504606846975
```

`k = 30` par hi list ko lagbhag ek billion numbers chahiye, gigabytes memory. `k = 60` par koi umeed nahi. Time aur space dono `O(2^k)` hain. Hume mark aise dhoondhna hai ki jo marks hum chhodte hain unhe likhna na pade.

### Optimal

Chalo **leap of faith** lete hain. Maan lo `markAt(k - 1, q)` `R(k - 1)` ki kisi bhi position `q` ke liye pehle se sahi mark lautata hai. Hum nahi poochhte kaise. Hum sirf tay karte hain ki `p` kis copy me padta hai aur wahan uski position kya hai.

Maan lo `middle = 2^(k - 1)`. Teen cases hain:

- **`p == middle`:** ye beech ka ooncha mark hai. **`k`** lautao. Ye base case hai.
- **`p < middle`:** `p` left copy ke andar hai, jo position 1 se shuru hoti hai. **`markAt(k - 1, p)`** lautao.
- **`p > middle`:** `p` right copy ke andar hai, jo position `middle + 1` se shuru hoti hai. **`markAt(k - 1, p - middle)`** lautao.

```python
def mark_at(k, p):
    middle = 1 << (k - 1)
    if p == middle:
        return k
    if p < middle:
        return mark_at(k - 1, p)
    return mark_at(k - 1, p - middle)
```

Kya leap surakshit hai? Dono recursive cases me nayi position `R(k - 1)` ki asli position hai. Left me, `1 ≤ p ≤ middle - 1 = 2^(k - 1) - 1`, theek `R(k - 1)` ki lambai. Right me, `middle + 1 ≤ p ≤ 2^k - 1`, to `1 ≤ p - middle ≤ 2^(k - 1) - 1`. Chhoti call ko sahi sawaal milta hai, to faith se wo sahi jawab deti hai, aur hamara jawab bhi sahi hai.

Dhyaan do ki `k = 1` ke liye koi alag line nahi chahiye. `k = 1` ke liye `middle = 1` hai aur akela valid `p` 1 hai, to pehla case 1 lautata hai.

Ab recursion tree banate hain. Is chapter ke pichhle problems me har call do calls karti thi. Yahan har call **zyada se zyada ek** call karti hai, kyunki `p` do copies me se sirf ek me hai. Tree ek seedha raasta hai:

```text
markAt(4, 10)    middle 8, 10 > 8: right, position 2
  markAt(3, 2)   middle 4, 2 < 4: left, position 2
    markAt(2, 2) middle 2, p == middle: returns 2
  markAt(3, 2)   returns 2
markAt(4, 10)    returns 2
```

Sabse gehri jagah par stack me teen frames, aur jawab 2 bina badle upar jaata hai. Upar aate waqt mark nahi badalta: saara kaam neeche ka **raasta chunne** me hai.

Chalo sample ka pehla sawaal, `k = 3, p = 5`, bhi chalate hain aur har step ke baad stack likhte hain, sabse neeche wale frame se sabse upar wale tak:

```text
step 1  [markAt(3, 5)]                               middle 4, 5 > 4: go right with 5 - 4 = 1
step 2  [markAt(3, 5), markAt(2, 1)]                 middle 2, 1 < 2: go left with 1
step 3  [markAt(3, 5), markAt(2, 1), markAt(1, 1)]   middle 1, p == middle: return 1
step 4  [markAt(3, 5), markAt(2, 1)]                 returns 1
step 5  [markAt(3, 5)]                               returns 1
```

Ise list se milao: `R(3) = 1 2 1 3 1 2 1`, aur position 5 beech wale 3 ke baad ka pehla mark hai, jo 1 hai. Doosra sawaal, `k = 4, p = 8`, turant `R(4)` ka beech hai: ek frame, jawab 4. Teesra wahi `markAt(4, 10)` raasta hai jo humne upar banaya. To print hui lines 1, 4 aur 2 hain.

> **Note:** time = calls × har call ka kaam. Ruler me `2^k - 1` marks hain, par hum zyada se zyada `k` calls karte hain, har ek `O(1)`. Har step par hum `R(k - 1)` ki ek poori copy chhod dete hain, isiliye ye itna tez hai. Ye binary search wala hi aadha karne ka idea hai, recursion me likha hua.

Chalo depth ke liye sabse mushkil case par ek aur haath se run karte hain, `R(60)` ka aakhri mark, `p = 2^60 - 1`. Ye har beech ke right me hai:

```text
markAt(60, 2^60 - 1)  ->  right, position 2^59 - 1
markAt(59, 2^59 - 1)  ->  right, position 2^58 - 1
...
markAt(2, 3)          ->  right, position 1
markAt(1, 1)          ->  middle, returns 1
```

60 frames, jitne ye problem zyada se zyada deta hai. Ye kisi bhi stack ke liye chhota hai, to hume lesson wale big-stack thread ya iterative rewrite ki zaroorat nahi. Yahan ek frame me do numbers aur ek return address hai.

Chalo calls theek-theek ginte hain. Ek call tab lautti hai jaise hi `p` uske ruler ka beech ho. `p` wala mark us ruler ka size hai. To calls `k` se jawab tak neeche jaati hain, har size ke liye ek: **`k - answer + 1` calls**. Aakhri mark ke liye `60 - 1 + 1 = 60`. `R(60)` ke beech ke liye sirf 1.

Ab galat raaste. Teen hain, aur har ek aisi galti hai jo learners sach me karte hain.

**Galat raasta 1: right half me ek ka fark.** Koi `p - middle + 1` likhta hai, ye soch kar ki "right copy beech se shuru hoti hai". `R(2) = [1, 2, 1]` aur `p = 3` aazmao. Right copy `[1]` hai, aur position 3 uski position 1 hai. `p - middle = 3 - 2 = 1` sahi hai; `p - middle + 1 = 2` `R(1)` ki position 2 maangta hai, jo hai hi nahi. Doosra andaaza, `p - middle - 1`, 0 deta hai, jo bhi nahi hai. **Seekh: mapping ko right copy ki pehli position, `p = middle + 1`, par jaancho. Wo 1 banni chahiye.**

**Galat raasta 2: checks ka kram.** Koi right half ka test `p >= middle` likhta hai aur use pehle rakhta hai. Tab beech khud position `middle - middle = 0` ban kar right me chala jaata hai. Position 0 kisi ruler me nahi hai, aur jawab `k` kho jaata hai. Hamare wrong solution me ye `k == 1` base tak fisalta hai aur 1 lautata hai. **Seekh: jab teen cases `<`, `==` aur `>` hon, to unhe aise likho ki wo ek doosre par na chadhein, aur barabar wala case jaan-boojh kar jaancho.**

**Galat raasta 3: 32 bits me shift.** `1 << (k - 1)` sahi dikhta hai, aur chhote `k` ke liye hai bhi. Par C++ aur Java me literal `1` ek `int` hai, to shift tumhare 64-bit variable me value rakhne se **pehle** 32 bits me hota hai. Java me `1 << 31` `-2147483648` hai, aur kyunki Java shift count ke sirf aakhri 5 bits leta hai, `1 << 32` phir se `1` hai. C++ me 32 ya zyada ka shift undefined behaviour hai: program kuch bhi print kar sakta hai. `long middle = 1 << (k - 1);` likhne se madad nahi milti, kyunki nuksaan right side par ho chuka hai. **Seekh: 1 ko khud 64-bit banao: C++ aur C me `1LL << (k - 1)`, Java me `1L << (k - 1)`.** Python integers ki koi size seema nahi, aur JavaScript me hum `BigInt` lete hain, kyunki normal `Number` sirf `2^53` tak exact hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `middle` **64 bits** me nikla? Haan, `1LL << (k - 1)` / `1L << (k - 1)`.
- Kya `p` **64-bit** number ki tarah padha gaya? Haan, `long long` / `long`, aur JavaScript me `BigInt`.
- Kya barabar wala case **pehle** jaancha gaya? Haan, `p == middle` `k` lautata hai.
- Kya right half **`p - middle`** par map hota hai? Haan: `middle + 1` 1 ban jaata hai.
- Kya `k = 1, p = 1` chalta hai? Haan: `middle = 1`, to ye 1 lautata hai.
- Kya gehraai surakshit hai? Zyada se zyada 60 frames.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain. Dekho kaise `k` aur `p` neeche jaate waqt chhote hote hain, aur jawab bina badle upar aata hai.

[[visual:ruler-mark-dry-run]]

### Time complexity kya hai?

Har sawaal zyada se zyada `k` calls karta hai, har ek `O(1)` kaam, to `O(k)`. Saare sawaalon ke liye Time complexity `O(t · k)` hai: zyada se zyada `10^4 · 60 = 6 · 10^5` calls. Brute force har sawaal ke liye `O(2^k)` hai.

### Space complexity kya hai?

Stack me zyada se zyada `k` frames, to `O(k)`, zyada se zyada 60. Koi list kabhi nahi banti.

### Dilchasp observations

- Jawab **`k` par bilkul nirbhar nahi** karta, jab tak `p` valid position hai. Position 6 `R(3)` me, `R(4)` me aur `R(60)` me 2 hai: `R(k)` ki left copy `R(k - 1)` hai, to har ruler chhoton se hi shuru hota hai.
- Asal me jawab hai **1 + binary me `p` ke ant ke zero bits ki ginti**. `p = 8 = 1000` se 4, `p = 10 = 1010` se 2, `p = 5 = 101` se 1. Ise tum usi leap of faith se saabit kar sakte ho: `middle = 2^(k - 1)` ghatana sabse ooncha bit hata deta hai aur neeche ke bits rakhta hai, aur beech ke barabar position me uske 1 ke baad theek `k - 1` zero bits hote hain. Ye tumhare recursion ki achhi jaanch hai, par recursion hi wo idea hai jo ye chapter chahta hai.
- Kyunki har call zyada se zyada ek call karti hai, recursion ko loop me badalna aasan hai: `k` aur `p` variables me rakho, aur ek `while` loop me ya to ruko, ya `k` ghatao, ya `k` ghatao aur `middle` ghatao.

### Khud kaise test karo

Brute force dheema hai, par chhote rulers ke liye ek perfect judge hai. Brute force se ek baar `R(16)` banao, jisme 65535 marks hain, aur har `k` ke liye 1 se 16 tak aur har valid `p` ke liye `markAt(k, p)` ko list se milao. Ye lagbhag 131000 checks hain, aur ek second me chalta hai. Agar teen galat raaston me se koi tumhare code me hai, to ye use pakad leta hai: ek ka fark right halves todta hai, aur `>=` wala kram har beech todta hai. Ye 32-bit shift **nahi** pakadta, kyunki wo sirf `k > 31` par tootta hai, jahan brute force nahi ja sakta. Uske liye bade rulers ke kuch beech haath se jaancho: `markAt(40, 2^39)` 40 hona chahiye, aur `markAt(60, 2^59)` 60.

### Aam galtiyan

- `int` 1 ke saath `1 << (k - 1)`: `k > 31` ke liye galat.
- Right side par `p - middle + 1` ya `p - middle - 1`.
- `p == middle` se pehle `p >= middle` jaanchna.
- `p` ko `int` me padhna, ya JavaScript `Number` me jab wo `2^53` paar kare.
- Bade `k` ke liye `R(k)` banane ki koshish.

### Edge cases jo hamare tests jaanchte hain

`k = 1`; `R(2)` ki har position aur `R(3)` ki shuruaat; `R(18)` aur `R(60)` ke dono sire aur beech; beech ke padosi; right halves ke andar baar-baar ghuse beech (`R(10)` me 512, 768, 896, 960, jo 10, 9, 8, 7 dete hain); `R(31)`, `R(32)` aur `R(33)` ke beech, jahan 32-bit shift pehli baar galat hota hai; aur `k` 60 tak ke saath `10^4` sawaal.

### Interview follow-ups

- "`R(k)` me height `h` ke kitne marks hain?" `R(k - 1)` ki har copy me ginti same hai, to `h < k` ke liye har level par ginti double hoti hai: `2^(k - h)`.
- "Pehle `p` marks ka jod kya hai?" Usi tarah todo: agar `p` beech ke paar jaata hai, to poori left copy, beech ka `k`, aur right copy ka ek prefix. Pehle poore `R(k - 1)` ka jod nikaalo.
- "Ise bina recursion ke likho." Observations wala loop use karo.

**Reflection: jab koi structure apni hi chhoti copies se bana ho, to dhoondho ki kaun si copy me tumhara jawab hai, usme utro, aur chhoti call par bharosa karo. Tumhe poora structure dekhne ki zaroorat nahi, sirf uske andar ka ek raasta.**
