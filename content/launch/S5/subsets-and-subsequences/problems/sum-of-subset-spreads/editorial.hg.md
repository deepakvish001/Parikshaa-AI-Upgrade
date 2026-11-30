## Samasya

**`n ≤ 10^5` daam diye hain. Saare `2^n - 1` non-empty subsets par `max - min` jodo, aur total `10^9 + 7` modulo print karo.**

```text
Input          Output
4              230
40 10 30 20
```

Sort karke daam 10, 20, 30, 40 hain. 15 non-empty groups ke spreads jod kar 230 banate hain.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle samasya ko ek system se samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan pehla sawaal hai "`n` kitna bada hai?" `n = 10^5` par `2^100000 - 1` groups hain, lagbhag 30000 digits wala number. Jo bhi plan groups ko ek-ek karke chhoota hai, wo shuru hone se pehle hi khatam hai. Ye sawaal batata hai ki kaisa jawab dhoondhna hai: ek formula jo ginta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **daam** milte hain, har stall ka ek. Daam **positive** hain, aur **repeat** ho sakte hain.
- Ek **group** stalls ka koi bhi **non-empty subset** hai. Khaali group **nahi** gina jaata (usme koi sabse mehngi plate nahi).
- Group ka **spread** uska **sabse bada daam minus sabse chhota daam** hai. Ek stall wale group ka spread 0 hai.
- Alag stalls wale do groups **alag** hain, chahe unke daam same hon.
- Hum **saare spreads ka sum**, **`10^9 + 7` modulo**, 0 se `10^9 + 6` tak ke number ki tarah print karte hain.

Koi logic likhne se pehle, us function ki shakal likhte hain jise hum bharenge:

```cpp
long long spreadSum(vector<long long> a) {
    // return the sum of (max - min) over all non-empty subsets, mod 10^9 + 7
}
```

Abhi body nahi pata. Par itna pata hai ki ye daam leta hai aur `10^9 + 7` se chhota ek number lautata hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab akele group ka spread 0 hai.
- Kya daam sorted hain? **Nahi.** Wo stall ke kram me aate hain.
- Kya daam repeat ho sakte hain? **Haan.**
- Kya daam 0 ya negative ho sakta hai? **Nahi**, 1 se `10^6` tak. (Tareeka kisi bhi integers par chalega.)
- `n` kitna bada hai? **`10^5` tak.**

### Numbers ke baare me sawaal

- Asli jawab kitna bada hai? **Bahut bada.** `n = 10^5` ke liye ye `2^(n-1) · 10^6` ke kareeb hai, lagbhag 30000 digits. Isiliye hum ise `10^9 + 7` modulo print karte hain.
- Kya ek daam guna `10^9 + 7` se chhota number 32 bits me aata hai? **Nahi.** Ye lagbhag `10^15` ho sakta hai. Ye 64 bits me aata hai.
- Kya hisaab ka koi step negative ho sakta hai? **Haan**, aur ye matter karta hai (hum dekhenge kyun).

### Output ke baare me sawaal

- Ek number? **Haan.**
- Kya print hua number negative ho sakta hai? **Nahi.** Ye 0 se `10^9 + 6` tak hona chahiye.
- Kya jawab kabhi 0 hota hai? **Haan**, jab saare daam barabar hon, ya jab `n = 1`.

> **Note:** "Ise `10^9 + 7` modulo print karo" ek chhupa hua hint hai. Ye batata hai ki asli jawab rakhne ke liye bahut bada hai, to sahi hal ko cheezein formula se **ginni** hongi, unki list nahi banani.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo ek chhote case se shuru karte hain aur har group likhte hain. Pehla sample lo, sort karke: 10, 20, 30, 40.

```text
group            max  min  spread
{10}              10   10     0
{20}              20   20     0
{30}              30   30     0
{40}              40   40     0
{10, 20}          20   10    10
{10, 30}          30   10    20
{10, 40}          40   10    30
{20, 30}          30   20    10
{20, 40}          40   20    20
{30, 40}          40   30    10
{10, 20, 30}      30   10    20
{10, 20, 40}      40   10    30
{10, 30, 40}      40   10    30
{20, 30, 40}      40   20    20
{10, 20, 30, 40}  40   10    30
                           ----
                            230
```

15 groups, total 230. Ab teen examples.

```text
n = 1, a = [5]   ->  0
```

**Kyun ye example?** Sabse chhota case. Akela group `{5}` hai, spread 0. Ye jaanchta hai ki hum khaali group nahi ginte aur ek stall wala group kuch nahi jodta.

```text
n = 2, a = [4, 4]   ->  0
```

**Kyun ye example?** Barabar daam. 3 groups hain aur har spread 0 hai. Jo tareeka ties se uljhta hai ("kaunsa 4 max hai?"), wo yahan dikh jaata hai.

```text
n = 5, a = [7, 7, 2, 9, 2]   ->  135
```

**Kyun ye example?** Unsorted, barabar daamon ke do jodon ke saath. Isme 31 groups hain, haath se aaraam se likhne ke liye bahut zyada, jo hume ginne ka smart tareeka dhoondhne par majboor karta hai. Ye doosra sample bhi hai.

Kuch observations:

- **Observation 1:** `max - min` ek farak hai, to total (saare maxes ka sum) - (saare mins ka sum) hai. Dono hisson ko alag sambhal sakte hain.
- **Observation 2:** table me column `max` me 40 theek 8 baar hai, 30 theek 4 baar, 20 do baar aur 10 ek baar. Ginti 8, 4, 2, 1 two ki powers hain.
- **Observation 3:** column `min` me 10 theek 8 baar hai, 20 chaar baar, 30 do baar aur 40 ek baar: wahi two ki powers, ulti disha me.
- **Observation 4:** to total `40 · 8 + 30 · 4 + 20 · 2 + 10 · 1 - (10 · 8 + 20 · 4 + 30 · 2 + 40 · 1) = 490 - 260 = 230` hai. Groups gayab ho gaye. Hume sirf ye chahiye ki **har daam kitni baar max hai, aur kitni baar min**.

### Brute force

Brute force lesson ki pick/not-pick recursion hai. Hum items par index 0 se chalte hain, ab tak pick hue sabse chhote aur sabse bade daam saath rakhte hain, aur har leaf par spread jodte hain:

```python
def walk(i, lo, hi):
    if i == n:
        return hi - lo if lo is not None else 0  # the empty subset adds nothing
    x = a[i]
    picked = walk(i + 1, min(lo, x) if lo is not None else x,
                         max(hi, x) if hi is not None else x)
    return picked + walk(i + 1, lo, hi)
```

`[40, 10, 30, 20]` par pehli leaf sab kuch pick karti hai (spread 30), agli sirf 20 skip karti hai (spread 30), aur aise hi, saari 16 leaves tak; aakhri leaf khaali subset hai, jo 0 jodta hai. Ye sahi hai, aur `2^(n+1) - 1` calls karta hai: `n = 15` ke liye lagbhag 65000, aur `n = 10^5` ke liye `2^100001`. `n = 60` bhi lagbhag `1.15 · 10^18` leaves deta hai: `10^9` leaves per second par 30 saal se zyada ka kaam.

`2^n` kitni tezi se badhta hai? Ek chhoti table baat saaf kar deti hai:

```text
n         2^n
10        1024
20        1048576
40        about 1.1 · 10^12
60        about 1.15 · 10^18
100000    a number with 30103 digits
```

Computer ek second me lagbhag `10^9` simple steps karta hai. `n = 20` tak list banana turant hai. `n = 40` par lagbhag 20 minute lagte hain. Uske aage koi machine kabhi khatam nahi karegi. Hamara `n` `10^5` hai.

**Seekh: jab `2^n` cheezon ka sum chahiye aur `n` bada ho, to jawab is ginti se aana chahiye ki har tukda kitni baar aata hai, cheezon ko visit karke nahi.** Ise **contribution counting** kehte hain: "har group kya deta hai?" poochhne ki jagah poochho "har item saare groups me milakar kya deta hai?".

### Optimal

Chalo Observation 2 ko sateek banate hain. Daamon ko **sort** karo: `a[0] ≤ a[1] ≤ ... ≤ a[n-1]`. Ab un pick/not-pick choices ko dekho jo `a[i]` ko group ka maximum banati hain:

- `a[i]` khud **pick** hona chahiye.
- Har baad wala item `a[i+1], ..., a[n-1]` **skip** hona chahiye. Agar unme se koi pick hota, to wo kam se kam utna bada hota, aur hum maante hain ki **sabse bade index** wala item "max" hai.
- Har pehle wala item `a[0], ..., a[i-1]` **free** hai: pick ho ya skip, `a[i]` max hi rehta hai.

To `n - i` items ki choices fixed hain aur `i` items ki free: `a[i]` theek **`2^i`** groups ka max hai. Isi tarah, `a[i]` min tab hai jab wo pick ho, har pehle wala item skip ho, aur `n - 1 - i` baad wale items free hon: **`2^(n-1-i)`** groups.

```text
sorted index   0     1     ...   i     ...   n-1
choice         free  free  ...   PICK  skip  skip     ->  a[i] is the max: 2^i groups
choice         skip  skip  ...   PICK  free  free     ->  a[i] is the min: 2^(n-1-i) groups
```

Ye phir se pick/not-pick tree hai, par alag tarah padha hua. Tree me ek group ka raasta `n` choices ki list hai. Kuch choices fix karna aur baaki ko free chhodna tree ke ek hisse ki leaves ginne jaisa hai: `k` free choices `2^k` leaves deti hain.

Chalo ye ginti tree ke andar hi dekhte hain. Ye raha sorted daam `[10, 20, 30]` ka pick/not-pick tree, har leaf par uska group aur uska max. Left branches pick karti hain, right branches skip.

```text
                         decide 10
                 pick /             \ skip
            decide 20                 decide 20
          pick /   \ skip          pick /   \ skip
     decide 30    decide 30      decide 30    decide 30
      /    \       /    \         /    \       /    \
{10,20,30} {10,20} {10,30} {10}  {20,30} {20}  {30}   {}
  max 30   max 20  max 30 max 10 max 30 max 20 max 30   -
```

Max 30 wali leaves dekho. Ye theek wo leaves hain jo aakhri level par **left** (pick) branch se pahunchti hain: 4, yaani `2^2`, 10 aur 20 tay karne ke har tareeke ke liye ek. Max 20 wali leaves "pick 20" aur phir "skip 30" se pahunchti hain: 2, yaani `2^1`, 10 tay karne ke har tareeke ke liye ek. Leaf `{10}` akeli hai jiska max 10 hai: pick 10, baaki dono skip, `2^0 = 1`. Khaali leaf ka koi max nahi aur wo gini nahi jaati.

To ginti bas **tree ke hisson ke size** hain. Ek item ki choice fix karne se leaves aadhi ho jaati hain; use free chhodne se dono aadhe rehte hain. Kisi hisse me kitni leaves hain ye jaanne ke liye tree banana kabhi zaroori nahi: `k` free choices hamesha `2^k` leaves deti hain.

Ise Observation 1 ke saath jodo:

```text
answer = sum over i of  a[i] · 2^i  -  a[i] · 2^(n-1-i)
       = sum over i of  a[i] · (2^i - 2^(n-1-i))
```

**Ties ka kya?** Agar `a[2] = a[3]`, to dono wale group me do items hain jinhe "max" keh sakte hain. Hamara niyam sort ke baad bade index wala chunta hai, `a[3]`. Har group ko phir bhi theek ek max aur ek min milta hai, aur spread dono tarah same hai, kyunki dono daam barabar hain. To ties ko koi khaas dhyan nahi chahiye, bas index wala niyam ek jaisa lagao.

**Ek stall wale groups aur khaali group ka kya?** Akela group `{a[i]}` un `2^i` groups me ek baar gina jaata hai jahan `a[i]` max hai (saare pehle wale skip) aur un `2^(n-1-i)` groups me ek baar jahan wo min hai (saare baad wale skip). Ye `a[i] - a[i] = 0` jodta hai, bilkul jaisa chahiye. Khaali group me koi pick hua item nahi, to wo kabhi kisi ka max ya min nahi gina jaata. Formula dono cases ko ek bhi `if` ke bina sambhalta hai.

#### Index 0 se haath se chalao

Chalo pehle sample par formula chalate hain. Sort karke: `[10, 20, 30, 40]`, `n = 4`.

```text
i = 0   x = 10   as max 2^0 = 1   as min 2^3 = 8   10 · (1 - 8) = -70    total = -70
i = 1   x = 20   as max 2^1 = 2   as min 2^2 = 4   20 · (2 - 4) = -40    total = -110
i = 2   x = 30   as max 2^2 = 4   as min 2^1 = 2   30 · (4 - 2) =  60    total = -50
i = 3   x = 40   as max 2^3 = 8   as min 2^0 = 1   40 · (8 - 1) = 280    total = 230
```

230, table jaisa hi. Dhyan do ki pehle teen steps me chalta total **negative** hai. Chhote daam zyadatar minimum hain, to wo ghataate hain; bade daam zyadatar maximum hain, to wo jodte hain. Aakhri jawab kabhi negative nahi hota (har spread kam se kam 0 hai), par beech ke sums ho sakte hain.

Aur doosra sample, `[7, 7, 2, 9, 2]`, sort karke `[2, 2, 7, 7, 9]`, `n = 5`:

```text
i = 0   x = 2   2 · (1 - 16) = -30   total = -30
i = 1   x = 2   2 · (2 -  8) = -12   total = -42
i = 2   x = 7   7 · (4 -  4) =   0   total = -42
i = 3   x = 7   7 · (8 -  2) =  42   total = 0
i = 4   x = 9   9 · (16 - 1) = 135   total = 135
```

Beech wala item theek 0 jodta hai: wo utni hi baar max hai jitni baar min. Ye kisi bhi odd lambai ki sorted list ke beech wale item ke liye sach hai.

#### 10^9 + 7 modulo kaam karna

`n = 10^5` ke liye `2^i` me 30000 tak digits hain. Python ise rakh sakta hai, par dheere; C++ aur Java bilkul nahi rakh sakte. Isliye hum sab kuch `p = 10^9 + 7` modulo rakhte hain. Modular arithmetic ke teen niyam:

- `(x + y) mod p = ((x mod p) + (y mod p)) mod p`;
- `(x · y) mod p = ((x mod p) · (y mod p)) mod p`;
- to har step ke baad reduce kar sakte hain aur aakhri nateeja wahi rehta hai.

Hum powers **doubling** se banate hain: `pow2[0] = 1` aur `pow2[j] = pow2[j - 1] · 2 mod p`. Har value `p` se neeche rehti hai, aur poori table `O(n)` leti hai.

```python
pow2 = [1] * n
for j in range(1, n):
    pow2[j] = pow2[j - 1] * 2 % MOD
```

Ab jaal. `pow2[i] - pow2[n-1-i]` **negative** ho sakta hai, jaise haath wale run me dekha, aur `p` modulo reduce karne ke baad dono values ka kram random hai, to bade daam ko bhi negative farak mil sakta hai. Python me `%` hamesha 0 se `p - 1` tak ki value deta hai, to `(-70) % p` `p - 70` hai, aur sab chal jaata hai. C++, Java, C aur JavaScript me `%` **left side ka sign** rakhta hai: `-70 % p` `-70` hai. Agar aakhri total negative hai, to program negative number print karta hai. Ilaaj ek line ka hai:

```cpp
long long diff = ((up - down) % MOD + MOD) % MOD;   // now 0 <= diff < MOD
total = (total + x % MOD * diff) % MOD;
```

Aakhri `%` se pehle `MOD` jodne se `-MOD < v < 0` wali value `0 < v + MOD < MOD` me aa jaati hai, aur jo value pehle se non-negative hai wo wahin rehti hai (doosre `%` ke baad). `diff` aur `total` kabhi negative nahi, to jawab hamesha range me hai.

Chalo random kram ko asli numbers ke saath dekhte hain. Powers ki table `2^29` tak normal badhti hai, aur phir ghoom jaati hai:

```text
j       2^j            pow2[j] = 2^j mod (10^9 + 7)
28      268435456      268435456
29      536870912      536870912
30      1073741824     73741817
31      2147483648     147483634
```

`2^30` `10^9 + 7` se bada hai, to uska remainder `1073741824 - 1000000007 = 73741817` hai, `pow2[29]` se bahut chhota. Ab `n = 60` aur `i = 30` wala item lo: uska hissa `a[30] · (pow2[30] - pow2[29]) = a[30] · (73741817 - 536870912)` hai, ek negative number, jabki asli zindagi me `2^30 > 2^29`. Maths ke liye ye theek hai: negative value phir bhi sahi remainder hai, bas `p` ke kisi multiple se khiski hui. Dikkat sirf tab hai jab ye bina theek kiye output tak pahunche.

Isse ye bhi samajh aata hai ki sign wala bug chhupta kyun hai. Chhote tests par asli sums `10^9 + 7` se neeche rehte hain, kuch nahi ghoomta, aur har language me print hui value sahi hai. Sirf bade tests, jahan reduced values random kram me hain, negative jawab dikhate hain.

> **Note:** Ek achhi aadat: C++ aur Java me jab bhi modular code me subtraction aaye, uske saath turant `+ MOD` likho. Iska kuch kharcha nahi, aur jis bug ko ye rokta hai wo chhote tests par dikhta hi nahi, kyunki chhote totals kabhi ghoomte nahi.

#### Dekhne laayak galat raaste

**Galat raasta 1: sort nahi.** `a[i] · (2^i - 2^(n-1-i))` ko daamon par jaise aaye waise lagane ka mann karta hai. Par "har pehla item free, har baad wala skip" max tabhi deta hai jab pehle wale items chhote hon. `[40, 10, 30, 20]` par bina sort, index 0 wala 40 1 group ka max aur 8 ka min gina jaayega, jo sach ka ulta hai. Nateeja `40 · (1 - 8) + 10 · (2 - 4) + 30 · (4 - 2) + 20 · (8 - 1) = -280 - 20 + 60 + 140 = -100` hai, aur Python `p - 100` print karta hai. **Seekh: jo ginti kram ("pehle", "baad") use karti hai, use data usi kram me chahiye.**

**Galat raasta 2: do sums aur aakhir me ek subtraction.** Kuch hal `asMax` aur `asMin` alag rakhte hain, dono `p` modulo reduce karke, aur `(asMax - asMin) % MOD` print karte hain. Asli `asMax` asli `asMin` se bada hai, par reduce ke baad kram random hai. Tab lagbhag aadhe bade tests C++ ya Java me negative number print karte hain. **Seekh: reduced value apna size kho chuki hai; reduced values ko `MOD` jode bina kabhi compare ya subtract mat karo.**

**Galat raasta 3: asli two ki powers.** Java me `1L << i` sirf `i ≤ 62` ke liye `2^i` hai. Gune `a[i] · 2^i` usse bahut pehle `2^63` paar kar jaate hain, `10^6` ke paas ke daamon ke liye lagbhag `i = 44` par, aur ghoom jaate hain. `i = 64` se aage Java `i mod 64` se shift karta hai, to `1L << 64` 1 hai. Chhote tests paas ho jaate hain. **Seekh: jab asli value bahut badi ho, to power banate waqt hi reduce karni chahiye, `p` modulo doubling se.**

**Galat raasta 4: groups ki list banana.** Brute force `n ≤ 15` ke liye achha checker hai, aur formula ko hum aise hi test karte hain. Par pruning ki koi trick ise nahi bachati: har group ka ek spread hai, to har leaf visit karni padegi. **Seekh: jab har leaf matter kare aur wo `2^n` hon, to search tree khud dushman hai; uski jagah gino.**

#### Ye sahi kyun hai: ek chhota proof

Sorted daam lo. Har non-empty group `G` ke liye `hi(G)` `G` ka **sabse bada index** ho aur `lo(G)` **sabse chhota index**. List sorted hai, to `a[hi(G)]` `G` ka sabse bada daam hai aur `a[lo(G)]` sabse chhota, to `G` ka spread `a[hi(G)] - a[lo(G)]` hai, ties ke saath bhi.

Saare groups par jodne se total `Σ_G a[hi(G)] - Σ_G a[lo(G)]` hai. Pehle sum me group `G` `a[i]` theek tab jodta hai jab `hi(G) = i`. `hi(G) = i` wale groups ye hain: `i` `G` me hai, `i` se upar ka koi index `G` me nahi, aur `{0, ..., i-1}` ka koi bhi subset `G` me ho sakta hai. Aise `2^i` subsets hain. To pehla sum `Σ_i a[i] · 2^i` hai. `lo(G) = i` ke saath wahi tark doosre sum ke liye `Σ_i a[i] · 2^(n-1-i)` deta hai. Ghataane se formula milta hai. Har step par `p` modulo reduce karna jaayaz hai kyunki `+`, `-` aur `·` remainders ka saath dete hain.

#### Formula ko brute force se jaancho

Aisa formula thoda sa galat hona aasan hai: `2^i` ke badle `2^(i+1)`, `n - 1 - i` ke badle `n - i`. Brute force suraksha ka jaal hai. Dono ko bahut se chhote random inputs par chalao aur milao:

```python
import random
for trial in range(1000):
    n = random.randint(1, 10)
    a = [random.randint(1, 5) for _ in range(n)]
    assert spread_sum(a) == brute(a), a
```

1 se 5 tak ke chhote daam bahut ties banate hain, aur wahin ginti wale tark aksar toot-te hain. Agar koi assert fail ho, to print hui list ek chhota input hai jise haath se trace kar sakte ho. Hamare tests yahi kaam fixed tareeke se karte hain: har chhota test brute force se bhi jaancha jaata hai, aur bade tests sirf paanchon reference solutions ke ek jawab par.

Bina code ke bhi ek jaldi sanity check hai: do daam `[x, y]` ka jawab `|x - y|` hona chahiye, kyunki sirf jode ka spread hai. Formula sorted `x ≤ y` ke liye `x · (1 - 2) + y · (2 - 1) = y - x` deta hai. Badhiya.

#### Ye kitna tez hai?

Sorting `O(n log n)` leti hai: `n = 10^5` ke liye lagbhag `1.7 · 10^6` comparisons. Power table aur main loop dono `O(n)` hain, har step me kuch guna. Python `10^5` steps ek second se kaafi kam me kar leta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop se pehle daam **sort** hue? Haan.
- Kya `pow2[j]` doubling se **`p` modulo** bana, `pow2[0] = 1` se shuru? Haan.
- Kya `a[i]` ka hissa `a[i] · (pow2[i] - pow2[n-1-i])` hai, max ke liye `i` aur min ke liye `n-1-i`? Haan.
- C++, Java, C aur JavaScript me kya farak ke aakhri `%` se pehle `MOD` joda gaya, taaki kuch negative print na ho? Haan.
- Kya gune 64 bits me hote hain (`long long`, `long`, JavaScript me `BigInt`)? Haan: `10^6 · (10^9 + 6)` lagbhag `10^15` hai, `2^53` se bhi aage.
- `n = 1` ke liye kya jawab 0 hai? Haan: `a[0] · (pow2[0] - pow2[0]) = 0`.

Python, C++ aur Java references `x`, `up`, `down` aur `total` ko naam wale variables me rakhte hain, taaki dry run har hissa dikha sake.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Pehle daam sort hote hain. Phir har daam apna hissa jodta hai: chhote daam total ko neeche kheenchte hain, bade upar dhakelte hain, aur ye 230 par khatam hota hai.

[[visual:spreads-dry-run]]

### Time complexity kya hai?

Sorting `O(n log n)` hai. Power table aur loop `O(n)` hain. To Time complexity `O(n log n)` hai, groups ki list ke `O(2^n)` ke muqable.

### Space complexity kya hai?

Sorted copy aur power table `O(n)` leti hain. Koi recursion nahi, to stack `O(1)` hai. (Brute force me zyada se zyada `n + 1` frames hain, par `2^n` leaves.)

### Dilchasp observations

- `2^n - 1` groups ka sum `n` items ka sum ban gaya. "Har group ke liye, har item ke liye" ko "har item ke liye, kitne groups" me badalna hi contribution counting ka dil hai.
- Ginti `2^i` seedhe pick/not-pick tree se aati hai: jo choices matter karti hain unhe fix karo, baaki free chhodo, aur har free choice ginti double karti hai.
- Sorting ne items ko ek kram diya jo "max hai" ko "sabse bada index hai" me badal deta hai, jise ginna aasan hai.
- Odd lambai ki sorted list ka beech wala item theek 0 jodta hai, aur hisse ulte-barabar hain: `a[i]` aur `a[n-1-i]` ko ginti `2^i - 2^(n-1-i)` aur `2^(n-1-i) - 2^i` milti hai, barabar aur ulti.
- Modular code me beech ki negative values aam hain. Python unhe chhupa leta hai; C++ aur Java nahi.
- Reduce ke baad `pow2[30]` `pow2[29]` se chhota hai. Reduced numbers apne remainders rakhte hain par size kho dete hain, isliye unhe compare nahi kar sakte.

### Aam galtiyan

- Sort karna bhoolna, to "pehle" ka matlab "chhota" nahi rehta.
- C++ ya Java me do reduced values ghataana, ya negative value reduce karna, bina `MOD` jode.
- `2^i` ko shift ya `pow` call se bina modulo ke nikaalna: lagbhag 40 items se overflow.
- 32-bit `int` me gune: `10^6 · 10^9` nahi aata.
- Khaali group ginna, ya ek item wale group ko 0 ke alawa koi spread dena.
- Two ki powers ke liye doubles: wo `2^100000` se bahut pehle sateekta kho dete hain.
- `pow2` ko `n` entries ka banana par `pow2[n - 1 - i]` ko off-by-one se padhna, jaise `pow2[n - i]`: ye `i = 0` par end ke aage padhta hai, ya har item ko galat ginti deta hai.
- Python me modulo sirf bilkul aakhir me lena: jawab sahi hai, par numbers hazaaron digits tak badhte hain aur loop zaroorat se bahut dheema ho jaata hai.

### Hamare tests kaunse edge cases jaanchte hain

`n = 1`; do barabar daam; saare daam barabar (jawab 0) chhote aur bade `n` ke liye; pehle se sorted aur ulte sorted daam, jo bina sort wale hal ko chot dete hain; sirf do alag daam; bahut ties; `n = 64` aur `n = 200`, jahan exact powers overflow karti hain; bade random tests jahan reduced max hissa reduced min hisse se chhota hai, to chhoota hua `+ MOD` dikh jaata hai; aur `n = 10^5`.

### Interview follow-ups

- "Saare non-empty subsets par sirf `max` ka sum (`min` nahi)." Sort ke baad bas `Σ a[i] · 2^i`.
- "Subsets ki jagah saare **contiguous** subarrays par `max - min` ka sum." Ginti badal jaati hai: `a[i]` un subarrays ka max hai jahan wo sabse bada hai, jo monotonic stack (previous aur next greater element) se milte hain. Wahi contribution idea, alag ginti.
- "Sirf theek `k` size ke subsets." Tab `a[i]` `C(i, k - 1)` subsets ka max hai: baaki `k - 1` items `i` pehle wale items me se chuno. `p` modulo binomial coefficients chahiye.
- "`max · min` ka sum?" Items ke jode banao: `i < j` ke liye joda `(a[i], a[j])` `2^(j - i - 1)` subsets ka (min, max) hai. Prefix sum se sort ke baad ye `O(n)` hai.
- "Agar daam negative ho sakein?" Kuch nahi badalta: proof ne kabhi positive hona use nahi kiya.
- "Modulo ke bina exact jawab print karo." Python me wahi loop asli powers `2 ** i` ke saath chalta hai, par har step ab hazaaron digits wale numbers sambhalta hai, to ye bahut dheema hai; C++ ya Java me big-number type chahiye. Isiliye samasya remainder maangti hai.

**Reflection naye idea ko purane se jodta hai: lesson ka pick/not-pick tree subsets ek-ek karke likhta hai; yahan humne usi tree ko sirf uski leaves ginne ke liye use kiya, kuch choices fix karke aur baaki free chhodkar. Pichhle stages ki sorting ne wo kram diya jisne ginti aasan kar di.**
