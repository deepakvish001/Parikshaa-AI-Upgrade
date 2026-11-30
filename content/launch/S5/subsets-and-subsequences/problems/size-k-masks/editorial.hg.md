## Samasya

**Mask ka bit `i` student `i` ko darshata hai. Bits `0` se `n − 1` me theek `k` set bits wala har mask badhte kram me print karo, har ek ke saath uske students ke naam bit `0` se upar. Phir print karo ki aise kitne hain.**

```text
Input              Output
3 2                3 asha ravi
asha ravi zoya     5 asha zoya
                   6 ravi zoya
                   3
```

Mask 3 `011` hai: bits 0 aur 1, yaani asha aur ravi. Mask 5 `101` hai: asha aur zoya. Mask 6 `110` hai: ravi aur zoya. 0 se 7 ke baaki masks me 0, 1 ya 3 bits set hain. To `C(3, 2) = 3` teams hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Bitmasks ke saath sabse kaam ka sawaal hamesha hai: "bit 0 kis sire par hai?" Kaagaz par hum binary numbers sabse ooncha bit baayein rakh kar likhte hain, par bit 0 **sabse daayan** digit hai. Dono ko mila dena sabse aam bitmask bug hai.

Chalo statement ko uske **key hisson** me todte hain:

- **`n` students** hain, number `0` se, har ek ka ek **naam** hai.
- Team ek **mask** hai: **bit `i` tab 1 hai jab student `i` team me ho**. Bit `i` ki keemat `2^i` hai.
- Hume sirf **theek `k` students** wali teams chahiye: theek `k` set bits wale masks.
- Lines **mask ke badhte kram** me jaati hain. Ye zaroori hai: ye naamon ka kram nahi hai, aur na wo kram jo positions ek-ek karke chunne se milta hai.
- Har line me **mask decimal me**, phir naam **bit 0 se upar ki taraf**.
- Aakhri line **teams ki ginti** hai, jo `C(n, k)` hai.
- `0` se `2^n − 1` tak har mask jaanchna hai, **aakhri wala bhi**.

Koi logic likhne se pehle, chalo un do functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
int countBits(int mask, int n) {
    // how many of bits 0 .. n - 1 are 1
}

string teamLine(int mask, const vector<string>& names) {
    // the mask, then names[i] for every set bit i, from i = 0 up
}
```

Aur main loop har mask par chalta hai aur `countBits(mask, n) == k` wale rakhta hai. Har line abhi nahi hai, par plan saaf hai: recursion ki zaroorat nahi, ek loop kaafi hai.

### Input ke baare me sawaal

- Kya `k` `n` ke barabar ho sakta hai? **Haan.** Tab akeli team poora mask `2^n − 1` hai.
- Kya `k` 0 ho sakta hai? **Nahi**, `k` kam se kam 1 hai.
- `n` kitna bada hai? **Zyada se zyada 16**, to zyada se zyada `2^16 = 65536` masks hain.
- Kya do naam barabar ho sakte hain? **Nahi.** Naam 1 se 5 lowercase letters ke hain, sab alag.
- Kya `1 << n` ek `int` me aata hai? **Haan.** `1 << 16 = 65536`, `2^31` se bahut neeche.

> **Note:** "Kya `k` `n` ke barabar ho sakta hai?" jaise chhote sawaal bekaar lagte hain, par wo seedhe aakhri mask `2^n − 1` ki taraf ishaara karte hain. Jo loop ek mask pehle ruk jaata hai wo sirf `k = n` par fail hota hai, to use jaan-boojh kar test karna padta hai.

### Output ke baare me sawaal

- Kitni lines? **`C(n, k) + 1`**. Sabse zyada `C(16, 8) = 12870` teams.
- Output kitna bada hai? Har line me 5 digits tak ka mask aur 5 letters tak ke 8 naam tak, to lagbhag 53 characters tak: zyada se zyada lagbhag 700 KB.
- Kya hamesha jawab hai? **Haan.** `1 ≤ k ≤ n`, to `C(n, k) ≥ 1`.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
n = 1, k = 1, names: om
mask 0 = 0    0 bits
mask 1 = 1    1 bit   -> 1 om
answer: 1 om, then 1
```

**Kyun ye example?** Ye sabse chhota case hai, aur akeli team **poora mask** `2^1 − 1 = 1` hai. Jo loop `mask < 2^n − 1` tak chalta hai wo wahan kabhi nahi pahunchta aur sirf `0` print karta hai.

```text
n = 3, k = 2, names: asha ravi zoya
mask  binary  bits set   team
  3    011    0, 1       asha ravi
  5    101    0, 2       asha zoya
  6    110    1, 2       ravi zoya
answer: 3 teams
```

**Kyun ye example?** Ye pehla sample hai. Binary column ko **daayein** se padho: sabse daayan digit bit 0 hai, asha. Mask 6 `110` hai, to bit 0 off hai aur asha team me nahi.

```text
n = 4, k = 2, names: asha ravi zoya dev
mask  binary  team
  3    0011   asha ravi
  5    0101   asha zoya
  6    0110   ravi zoya
  9    1001   asha dev
 10    1010   ravi dev
 12    1100   zoya dev
answer: 6 teams
```

**Kyun ye example?** Ye doosra sample hai, aur dikhata hai ki kram "pehla student chuno, phir doosra" wala kram **nahi** hai. Agar positions ek-ek karke chuno to milta hai (0, 1), (0, 2), (0, 3), (1, 2) aur aage: asha ke saath dev teesre number par aata. Mask ke kram me wo chauthe number par aata hai, ravi aur zoya ke baad, kyunki dev bit 3 hai, keemat 8, aur `8 + 1 = 9` `4 + 2 = 6` se bada hai.

Haath se chalaane aur dry run ke liye hum pehla sample lenge: 8 masks itne kam hain ki har ek jaancha ja sake.

Kuch observations:

- Students ka har subset `0` se `2^n − 1` tak ka **theek ek** mask hai, aur har aisa mask ek subset hai. To masks par loop har subset ko ek baar dekhta hai.
- Mask ki team uske bits se padhi jaati hai: student `i` tab andar hai jab `(mask >> i) & 1` 1 ho.
- Team ka size 1 bits ki ginti hai, yaani **popcount**.
- Loop pehle se mask ke badhte kram me chalta hai, to **sort ki zaroorat nahi**: hum bas galat size wale masks chhod dete hain.
- Aakhir ki ginti `C(n, k)` honi chahiye, ek muft self-check: `C(3, 2) = 3`, `C(4, 2) = 6`, `C(16, 8) = 12870`.

### Brute force

Bahut logon ka pehla idea hai `k` positions seedhe chunna, library se ya ek recursion se jo students ek-ek karke chunta hai. Python ye muft me deta hai:

```python
for pick in combinations(range(n), k):
    mask = sum(1 << i for i in pick)
    teams.append((mask, line))
teams.sort()
```

Chalo doosre sample par haath se chalaate hain. `combinations(range(4), 2)` deta hai `(0, 1), (0, 2), (0, 3), (1, 2), (1, 3), (2, 3)`, masks `3, 5, 9, 6, 10, 12` ke saath. Ye badhta hua **nahi** hai: 9 6 se pehle aata hai. To hume mask se sort karna padta hai, aur tab print. Ye hamara `brute.py` hai: sahi, par isme saari teams ki list aur ek sort chahiye, aur ye us seedhi baat ko chhupa deta hai ki masks khud pehle se kram me hain.

### Optimal

**Har** mask par badhte kram me loop karo aur `k` bits wale rakho.

```python
for mask in range(1 << n):
    ones = count_bits(mask, n)
    if ones == k:
        lines.append(team_line(mask, names))
```

`count_bits` bits `0` se `n − 1` tak chalta hai aur har set bit ke liye 1 jodta hai:

```python
def count_bits(mask, n):
    ones = 0
    for i in range(n):
        if (mask >> i) & 1:
            ones += 1
    return ones
```

`team_line` unhi bits par usi kram me chalta hai aur har set bit ka naam jodta hai:

```python
def team_line(mask, names):
    parts = [str(mask)]
    for i in range(len(names)):
        if (mask >> i) & 1:
            parts.append(names[i])
    return " ".join(parts)
```

Ye sahi kyun hai? `k` students ki har team theek ek `k` set bits wala mask hai, to wo theek ek baar print hoti hai. Loop masks ko badhte kram me dekhta hai, to lines mask ke badhte kram me hain. Aur ek line ke andar `i` 0 se upar jaata hai, to naam index ke kram me hain.

#### Haath se run, mask dar mask

Chalo pehle sample ko `mask = 0` se chalate hain, jaise loop karta hai. Bits bit 2, bit 1, bit 0 ke kram me likhe hain.

```text
mask 0 = 000   ones = 0   skip
mask 1 = 001   ones = 1   skip
mask 2 = 010   ones = 1   skip
mask 3 = 011   ones = 2   keep: bit 0 asha, bit 1 ravi    -> "3 asha ravi"
mask 4 = 100   ones = 1   skip
mask 5 = 101   ones = 2   keep: bit 0 asha, bit 2 zoya    -> "5 asha zoya"
mask 6 = 110   ones = 2   keep: bit 1 ravi, bit 2 zoya    -> "6 ravi zoya"
mask 7 = 111   ones = 3   skip
teams = 3
```

Aath masks, teen rakhe gaye, aur ginti `C(3, 2) = 3` se milti hai. Dhyaan do ki mask 7, poora mask, bhi jaancha gaya: yahan wo chhoot gaya kyunki usme 3 bits hain, par `k = 3` par wahi akeli team hota.

#### Ye is chapter ke recursion se kaise judta hai

Pick-ya-skip recursion wahi subsets ek tree ki tarah banata hai. Agar wo **student `n − 1` ka faisla pehle** kare aur **skip ko take se pehle** rakhe, to uski leaves theek mask ke badhte kram me aati hain, kyunki sabse ooncha bit pehle tay hota hai, bilkul number ke sabse baayein digit ki tarah. Ye is chapter ki pehli samasya wala hi pattern hai, bits ko ulti taraf se padh kar. Jo recursion student 0 ka faisla pehle kare aur skip se pehle take kare, wo `combinations` wala kram deta hai, jo hamara kram nahi. To yahan bitmask loop sabse seedha auzaar hai: ye sahi kram deta hai, bina tree aur bina stack ke.

#### Ginti C(n, k) kyun honi chahiye

Aakhri line loop ka muft check hai, to chalo dekhte hain ki wo `C(n, k)` kyun honi chahiye. `k` students ki teams ko **aakhri** student, bit `n − 1`, se baanto.

- Student `n − 1` ke **bina** teams pehle `n − 1` students me se chune `k` ki teams hain: `C(n − 1, k)`. Unke saare masks `2^(n−1)` se neeche hain.
- Student `n − 1` ke **saath** teams ko pehle `n − 1` me se `k − 1` aur chahiye: `C(n − 1, k − 1)`. Unke saare masks `2^(n−1)` ya usse zyada hain.

To `C(n, k) = C(n − 1, k) + C(n − 1, k − 1)`, Pascal ka niyam. Ye kram ke baare me bhi kuch batata hai: loop aakhri student ke bina **saari** teams pehle print karta hai, phir uske saath wali saari. Doosre sample me pehli teen lines (masks 3, 5, 6) me dev nahi hai, aur aakhri teen (9, 10, 12) sab me dev hai. Ye pehli samasya wala skip-phir-take bantwara hai, sabse oonche bit par.

#### Loop koi team chhod ya dohra kyun nahi sakta

Do alag teams kam se kam ek student me alag hain, to unke masks kam se kam ek bit me alag hain, to wo alag numbers hain. Aur `0` se `2^n − 1` tak har number `mask++` se theek ek baar dekha jaata hai. To `k` students ki har team ek baar print hoti hai, koi team do baar nahi, aur kuch aur print nahi hota, kyunki hum har mask ka size jaanchte hain. Saboot teen vaakya ka hai, aur bitmask loops itne bharosemand isi wajah se hain: subsets bas numbers hain.

#### Ek galat raasta jo dekhne laayak hai

Kaagaz par teen students ke liye mask 3 `011` hai, aur hum use baayein se daayein padhte hain. To ye kehne ka mann karta hai ki "pehla digit student 0 hai":

```cpp
if ((mask >> (n - 1 - i)) & 1) line += " " + names[i];   // wrong
```

Pehle sample par ye `3 asha ravi` ki jagah `3 ravi zoya` print karta hai: masks sahi hain aur ginti sahi hai, par har line galat students ke naam leti hai. **Seekh: bit `i` hai `(mask >> i) & 1`, aur bit 0 sabse daayan digit hai. Mask ko kabhi baayein se mat padho.**

Doosra galat raasta loop ki seema hai. Python me `range((1 << n) - 1)`, ya C++ me `mask < (1 << n) - 1`, `2^n − 2` par ruk jaata hai. Ye saavdhaan lagta hai ("aakhri mask `2^n − 1` hai, to usse pehle ruko"), par ek kam hai. Sirf poora mask kho jaata hai, aur sirf `k = n` wala test ise pakadta hai: `n = 3, k = 3` par program sirf `0` print karta hai. **Seekh: `range(1 << n)` aur `mask < (1 << n)` pehle se `2^n − 1` ke baad rukte hain. Har loop ki aakhri value test karo.**

Teesra galat raasta bits ginne me hai:

```java
for (int i = 0; i < n - 1; i++)   // wrong: bit n - 1 is never looked at
```

Pehle sample me bit 2 (zoya) kabhi gina nahi jaata. Mask 5 = `101` 1 ki team lagta hai aur chhoot jaata hai, mask 6 bhi chhoot jaata hai, aur mask 7 = `111` 2 ki team lagta hai aur teeno naamon ke saath print hota hai. Output hai `3 asha ravi`, `7 asha ravi zoya` aur ginti 2. **Seekh: `n` students wale mask ke bits 0 se `n − 1` tak hain, to loop `i < n` hai.**

## Code likho

Agar examples aur plan taiyaar hain, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya mask loop me `2^n − 1` shaamil hai? Haan: `mask < (1 << n)`.
- Kya bit `i` `(mask >> i) & 1` se padha jaata hai, kabhi baayein se nahi? Haan.
- Kya `countBits` bits `0` se `n − 1` tak saare dekhta hai? Haan: `i < n`.
- Kya naam `i = 0` se upar ki taraf jude? Haan.
- Kya ginti teams ke baad print hoti hai? Haan, aur wo `C(n, k)` ke barabar hai.
- Kya output jama karke ek baar print hota hai? Haan: 12871 lines tak.
- Kya built-in popcount use kar sakte hain? Haan: C++ me `__builtin_popcount(mask)`, Java me `Integer.bitCount(mask)`, Python me `bin(mask).count("1")`. Yahan hum apna likhte hain taaki bit ka test saaf dikhe.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Frames har mask ki jaanch aur uske set bits ki ginti dikhate hain, aur do bits wale teen masks apni lines jodte hain.

[[visual:masks-dry-run]]

### Time complexity kya hai?

Loop `2^n` masks dekhta hai aur har ek ke bits ginne me `O(n)` lagata hai, to Time complexity `O(2^n · n)` hai. `n = 16` ke liye ye lagbhag das lakh bit tests hain: turant. `C(n, k)` lines likhne me upar se `O(C(n, k) · k)` lagta hai, jo kam hai.

### Space complexity kya hai?

Output ke alawa sirf kuch integers: `O(1)`. Brute force ko sort se pehle saari teams rakhne ke liye `O(C(n, k))` chahiye.

### Dilchasp observations

- **Mask ka kram binary ginti hai.** Sabse ooncha student sabse dheere badalta hai; student 0 har kadam par palat-ta hai. Saare `2^n` masks me har student theek aadhe me hai.
- Size `k` ki teams aur size `n − k` ki teams aaine jaisi hain: mask ka har bit palto aur bache hue students ki team milti hai. To `C(n, k) = C(n, n − k)`.
- `k` bits wala sabse chhota mask `2^k − 1` hai (students 0 se `k − 1`), aur sabse bada `2^n − 2^(n−k)` (aakhri `k` students). Doosre sample me ye 3 aur 12 hain.
- `combinations` ka kram **index lists** ka dictionary kram hai; mask ka kram index lists ka dictionary kram hai **sabse oonche index se padha hua**. Dono sirf `k = 1` ya `k = n` par milte hain.

### Aam galtiyan

- Mask ko baayein se padhna, to student 0 sabse ooncha bit ban jaata hai.
- Loop `2^n − 2` par rokna aur poora mask khona.
- Bits sirf `n − 2` tak ginna.
- `1 << n` ki jagah `1 < n` ya `2^n` likhna (C++ aur Java me `^` XOR hai, power nahi).
- Naam bit 0 se nahi, mask ke likhe digits ke kram me print karna.
- Java ya C++ me negative number par signed shift: hamare masks kabhi negative nahi, par agar kabhi bit 31 use karo, to Java me `>>>` ya C++ me `unsigned` type lo.

### Hamare tests kaunse edge cases jaanchte hain

`n = 1, k = 1`, kai `n` ke liye `k = n` (sirf poora mask), `k = 1` (do ki powers), `k = n − 1`, `n = 16` ke saath `k = 1`, `k = 8`, `k = 15` aur `k = 16`, girte dictionary kram me naam (kram mask se hai, naam se nahi), milte-julte naam, aur sabse bada output, 5-letter naamon ke saath `C(16, 8) = 12870` lines.

### Interview follow-ups

- "Sirf `k` bits wale masks dekho, saare `2^n` nahi." Ek jaani-maani bit trick hai, jise aksar Gosper's hack kehte hain, jo ek mask ko usi popcount wale agle bade mask me `O(1)` me badalti hai. Tab kaam `O(C(n, k))` hai.
- "`n` 40 hai." `1 << 40` `int` me nahi aata: `1LL << n` ya `1L << n` lo. Par `2^40` masks par loop bahut zyada hai, to waise bhi koi aur samajhdaar idea chahiye.
- "Teams pehle student, phir doosre ke kram me print karo." Wo recursion lo jo students index ke kram me chunta hai, ya `combinations`, bina sort ke.
- "Sirf gino, `n` 60 tak." Jawab `C(n, k)` hai: Pascal's triangle se nikaalo, masks par koi loop nahi.
- "Mask ke kram me `j`-vi team do, baaki list kiye bina." Upar wala Pascal ka niyam sabse oonche bit se neeche ki taraf lagao: agar `j` zyada se zyada `C(n − 1, k)` hai, to aakhri student bahar hai aur tum `n − 1` ke saath aage badho; warna aakhri student andar hai, `j` me se `C(n − 1, k)` ghatao, aur `n − 1` aur `k − 1` ke saath aage badho. Ye `O(n)` kadam hain.

**Reflection ek naye idea ko purane se jodta hai: subset haan/na choices ki list hai, aur haan/na choices ki list ek binary number hai; pick-ya-skip tree aur mask loop wahi 2^n subsets hain, aur bit ka kram tay karta hai ki unme se pehle kaun aata hai.**
