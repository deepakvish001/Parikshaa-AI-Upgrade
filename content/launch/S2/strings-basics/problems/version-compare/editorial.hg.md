## Samasya

**Har version poore numbers (parts) hain jo dots se jude hain, jaise `1.10.3`. Versions ke har pair ke liye `FIRST` print karo agar pehla naya hai, `SECOND` agar doosra naya hai, ya `SAME`. Part-dar-part numbers ki tarah milao; gayab part 0 ginta hai. Function `compareVersions(a, b)` likho.**

```text
Input           Output
3               FIRST
1.10.3 1.9      SAME
2.0 2           SAME
1.01 1.1
```

Pehle pair me pehle parts barabar hain (`1` aur `1`), aur doosre parts `10` aur `9` hain. `10` bada hai, to `1.10.3` naya hai. Doosre pair me `2` ka doosra part nahi hai, to wo `0` ginta hai, aur `2.0` barabar `2`. Teesre pair me `01` bas number `1` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Ye samasya iski achhi misaal hai: lagbhag har galat jawab kisi aise niyam se aata hai jiske baare me poochha nahi gaya. Agar ek version chhota ho to? Aage ke zeros ka kya? Poochho, aur jawab likh lo.

Chalo statement ko uske **key hisson** me todte hain:

- Hume versions ke `t` **pairs** milte hain. Har version digits aur dots ki ek **string** hai.
- Version **parts** se bana hai: dots ke beech ke tukde. `1.10.3` me teen parts hain: `1`, `10` aur `3`.
- Har part ek **number** hai, text ka tukda nahi. `10`, `9` se bada hai, chahe character `'1'`, `'9'` se pehle aata ho.
- Hum **baayen se** milate hain, part-dar-part, aur jo **pehla** part alag ho wahi tay karta hai.
- Agar ek version ke parts khatam ho jaayein, to uske **gayab parts `0` hain**.
- Function ek **number** lautata hai: `1`, `-1` ya `0`. Main program use `FIRST`, `SECOND` ya `SAME` me badalta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int compareVersions(const string& a, const string& b) {
    // read the parts of a and b from the left, as numbers;
    // return 1 if a is newer, -1 if b is newer, 0 if they are the same
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (do strings), bahar kya aata hai (sign wala ek chhota number), aur ye ki kaam hai "ek part padho, milao, aage badho".

### Versions ke baare me sawaal

- Kya version khaali ho sakta hai? **Nahi**. Usme kam se kam ek part hai.
- Kya wo dot se shuru ya khatam ho sakta hai, ya usme do dots lagaatar ho sakte hain? **Nahi**. Har part me kam se kam ek digit hai.
- Version kitna lamba ho sakta hai? **Zyada se zyada 60 characters.**
- Kya dono versions me parts ki ginti alag ho sakti hai? **Haan.** `3.4.5` ke saamne `3.4.5.1` ek normal pair hai.

### Parts ke baare me sawaal

- Ek part me kitne digits ho sakte hain? **1 se 9.** To sabse bada part `999999999` hai.
- Kya ye `int` me aata hai? **Haan**: `int` lagbhag `2.1 · 10^9` tak jaata hai. Phir bhi aadat ke liye hum `long long` (C++) aur `long` (Java) lete hain.
- Kya part me aage zeros ho sakte hain? **Haan.** `007` number `7` hai.
- Kya part zero ho sakta hai? **Haan.** `0.0.0` ek theek version hai.

> **Note:** Do sawaal "agar ek chhota ho to?" aur "kya parts me aage zeros ho sakte hain?" dono code badalte hain. Jaldi poochha gaya chhota sawaal baad ke galat jawab se bachata hai.

### Output ke baare me sawaal

- Har pair ka ek shabd: `FIRST`, `SECOND` ya `SAME`, capitals me.
- Kya hamesha theek ek jawab hai? **Haan.** Do versions ya to barabar hain ya ek naya hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1.2 1.3        ->  SECOND
```

**Kyun ye example?** Sabse aasan case: parts ki ginti barabar, ek digit ke parts, aur doosra part tay karta hai. Ye "baayen se milao" wala niyam dikhata hai.

```text
1.10.3 1.9     ->  FIRST
```

**Kyun ye example?** Do digit ka part ek digit ke part ke saamne. Yahi example sabse natural pehle idea, string compare, ko todta hai. Isme parts ki ginti bhi alag hai, par jawab chhote ke khatam hone se pehle hi tay ho jaata hai.

```text
2.0 2          ->  SAME
```

**Kyun ye example?** Versions me parts ki ginti alag hai aur phir bhi wo same hain. Ye zero wala niyam jaanchta hai.

```text
3.4.5 3.4.5.1  ->  SECOND
```

**Kyun ye example?** Saare common parts barabar hain, aur jawab us part se tay hota hai jo sirf lambe version me hai. Ye jaanchta hai ki chhota version khatam hone par hum **nahi** rukte.

Haath se chalane ke liye hum `1.10.3 1.9` aur `2.0 2` lenge. Dono milkar alag lambai ke numbers, parts ki alag ginti, aur zero wala niyam dhak lete hain.

Kuch observations:

- Parts ko **kram se** dekhna hoga. Baad wala part tabhi maayne rakhta hai jab har pehle wala part barabar ho.
- Jaise hi koi part alag ho, hum **ruk** sakte hain: uske baad kuch bhi jawab nahi badal sakta. `10.0`, `9.99` se naya hai, aage chahe kuch bhi ho.
- Part dot par ya string ke end par khatam hota hai.
- Part ka number digit-dar-digit banaya ja sakta hai, jaise hum numbers padhte hain: `1`, phir `1 · 10 + 0 = 10`.

### Pehla idea, aur wo fail kyun hota hai

Sabse lubhaane wala idea: lesson ne hume strings ko dictionary order me milana sikhaya tha. Versions strings hain. To `a` aur `b` ko strings ki tarah milao!

Chalo ise `1.10.3` aur `1.9` par aazmayein. Index `0`: `'1'` aur `'1'`, barabar. Index `1`: `'.'` aur `'.'`, barabar. Index `2`: `'1'` aur `'9'`. `'1'` pehle aata hai, to dictionary order kehta hai `1.10.3 < 1.9`, aur hum `SECOND` print karte.

**Lekin ye galat jawab hai!** Version `10`, version `9` ke baad aata hai. Dictionary order **characters** milata hai, aur `10` ka pehla character `'1'` hai, jo `'9'` se chhota hai. Use kabhi pata nahi chalta ki `10` me zyada digits hain.

String compare ye bhi kehta hai ki `2.0` aur `2` alag hain, aur `1.01` aur `1.1` alag hain.

**Auzaar ke thaile ke liye seekh: dictionary order number order nahi hai. Jab string me numbers chhupe hon, to milane se pehle numbers ko wapas numbers banao.**

### Brute force

Ab chalo saaf tareeke se karein. Har version ko dots par kaat kar **numbers ki list** banao. Chhoti list ke end me zeros jodkar dono lists ki length barabar karo. Phir lists ko baayen se milao.

```python
def compare_versions(a, b):
    pa = [int(x) for x in a.split(".")]
    pb = [int(x) for x in b.split(".")]
    while len(pa) < len(pb):
        pa.append(0)
    while len(pb) < len(pa):
        pb.append(0)
    for x, y in zip(pa, pb):
        if x != y:
            return 1 if x > y else -1
    return 0
```

Chalo ise `1.10.3` aur `1.9` par pehle part se chalate hain:

- `pa = [1, 10, 3]`, `pb = [1, 9]`. `pb` chhoti hai, to wo `[1, 9, 0]` ban jaati hai.
- Part 0: `1` aur `1`. Barabar, aage chalo.
- Part 1: `10` aur `9`. `10 > 9`. `1` lautao, to hum `FIRST` print karte hain.

Aur `2.0` aur `2` par: `pa = [2, 0]`, `pb = [2]` ban jaati hai `[2, 0]`. Dono parts barabar hain, loop khatam, `0` lautao: `SAME`.

Ye sahi hai. Ye har character ek baar padhta hai, isliye time `O(|a| + |b|)` hai. Iski keemat bas har pair ke liye do extra lists hain, aur ise split function chahiye, jo Java me `split("\\.")` hai (dot ko escape karna padta hai, ek purana jaal).

> **Note:** Chalo sochein ki yahan "behtar" ka matlab bhi kya ho sakta hai. Worst case me hume har character padhna hi hoga (aakhri digit tay kar sakta hai), to `O(|a| + |b|)` sabse achha mumkin time hai. Jo hum ab bhi bacha sakte hain wo hai extra memory, aur split aur library number parser par nirbharta.

Chalo ab tak jo pata hai uska recap karein, kyunki har baat code ki ek line banti hai:

1. Parts **numbers** hain, to digits ko numbers me badalna hoga.
2. Parts **baayen se** milaye jaate hain, aur **pehla** farq tay karta hai.
3. **Gayab** part `0` hai, to chhota version apne aap purana ya naya nahi hai.
4. Hume tab tak chalna hai jab tak **dono** versions khatam na ho jaayein, sirf ek nahi.

Pehle farq par rukna surakshit kyun hai? Aise do versions socho jo parts `0` se `k − 1` tak barabar hain aur part `k` par alag. Har baad wala part, part `k` se "kam zaroori" hai, waise hi jaise kisi number ka dahai wala digit saikde wale digit se kam maayne rakhta hai. To koi baad wala part, part `k` ka faisla palat nahi sakta. Yahi theek wo tark hai jo dictionary order ke peeche hai, bas poore parts par lagaya gaya.

### Optimal

Chalo parts ko **seedhe strings se** padhein, bina lists banaye. Hum do indices rakhte hain: `i`, `a` me chalta hai, aur `j`, `b` me.

`i` se shuru hone wala `a` ka ek part padhne ke liye, hum digits ikatthe karte hain jab tak dot ya end na mile:

```python
x = 0
while i < n and a[i] != ".":
    x = x * 10 + (ord(a[i]) - ord("0"))
    i += 1
```

Mukhya equation hai **`x = x · 10 + digit`**, jahan `digit = c − '0'`. Har naya digit purane digits ko ek jagah baayen dhakel deta hai. `"10"` ke liye: `x = 0`, phir `0 · 10 + 1 = 1`, phir `1 · 10 + 0 = 10`. Aage ke zeros apne aap sambhal jaate hain: `"007"` ke liye `x` `0`, `0` rehta hai, phir `7` ban jaata hai.

Ab bache masle, ek-ek karke:

1. **Ek version khatam ho jaata hai.** Agar `i` pehle hi end ke paar hai, to andar wala loop chalta hi nahi, aur `x`, `0` reh jaata hai. Yahi theek zero wala niyam hai. Koi special case nahi chahiye.
2. **Kab rukein?** Hum tab tak chalte hain jab tak **koi bhi** version me characters bache hon: `while i < n or j < m`. Agar chhote ke khatam hone par rukte, to `3.4.5.1` chhoot jaata.
3. **Dot.** Ek part ke baad `i` dot par (ya end par) hota hai. Use paar karne ke liye hum `i += 1` karte hain. Agar `i` end par tha, to wo end se ek aage chala jaata hai, jo theek hai: `i < n` false hi rehta hai.

Ye raha poora function:

```python
def compare_versions(a, b):
    n, m = len(a), len(b)
    i, j = 0, 0
    while i < n or j < m:
        x = 0
        while i < n and a[i] != ".":
            x = x * 10 + (ord(a[i]) - ord("0"))
            i += 1
        y = 0
        while j < m and b[j] != ".":
            y = y * 10 + (ord(b[j]) - ord("0"))
            j += 1
        if x != y:
            if x > y:
                return 1
            return -1
        i += 1
        j += 1
    return 0
```

Chalo ise `1.10.3` (`n = 6`) aur `1.9` (`m = 3`) par haath se chalate hain, index 0 se:

- Round 1: `a` ko `i = 0` se padho: digit `1`, to `x = 1`, aur `i`, `1` par rukta hai (dot). `b` ko `j = 0` se padho: `y = 1`, `j`, `1` par rukta hai. `x == y`. Dots paar karo: `i = 2`, `j = 2`.
- Round 2: `a` ko `i = 2` se padho: `x = 1`, phir `x = 1 · 10 + 0 = 10`; `i`, `4` par rukta hai. `b` ko `j = 2` se padho: `y = 9`; `j`, `3` par rukta hai, jo end hai. `10 != 9` aur `10 > 9`: `1` lautao. `FIRST` print karo.

Teesra part `3` kabhi padha hi nahi gaya. Uski zaroorat nahi thi.

Ab `2.0` (`n = 3`) aur `2` (`m = 1`):

- Round 1: `x = 2`, `i`, `1` par rukta hai. `y = 2`, `j`, `1` par rukta hai, jo end hai. Barabar. `i = 2`, `j = 2`.
- Round 2: `i = 2 < 3`, to loop chalta rehta hai. Digit `0` se `x = 0`; `i = 3`. `b` ke liye `j = 2` pehle hi end ke paar hai, to andar wala loop nahi chalta aur `y = 0`. Barabar. `i = 4`, `j = 3`.
- Round 3: `i < n`? `4 < 3` nahi. `j < m`? `3 < 1` nahi. Loop khatam. `0` lautao: `SAME`.

> **Note:** Zero wale niyam ne hamara bilkul bhi code nahi liya. Jo part hai hi nahi, wo "koi digit nahi" ki tarah padha jaata hai, aur koi digit nahi matlab `0`. Jab data padhne ka natural tareeka hi gayab tukde ki sahi value de de, to wahi use karo.

Chaar bhashaon me likhne se pehle, ye raha plan pseudocode me:

```text
i = 0, j = 0
while i < n or j < m:
    x = read the digits of a from i up to a dot or the end   (0 if none)
    y = read the digits of b from j up to a dot or the end   (0 if none)
    if x != y: return 1 if x > y else -1
    step i and j over the dot
return 0
```

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya bahar ki shart `i < n || j < m` (ya) hai, `&&` (aur) nahi? `&&` ke saath hum chhota version khatam hote hi ruk jaate hain.
- Kya har andar wala loop `a[i]` padhne se **pehle** `i < n` jaanchta hai? Shart me kram maayne rakhta hai.
- Kya har part se pehle `x` wapas `0` kiya jaata hai?
- Kya digit `c − '0'` hai, khud `c` nahi? Character `'7'` ka code 55 hai, 7 nahi.
- Kya hum part alag hote hi lautate hain, aur `0` sirf loop ke baad?
- C++ aur Java me kya `x` ek `long long` / `long` hai? Nau digits `int` me aa jaate hain, par aadat sasti hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: padhe gaye parts ka har pair, aur har pair ke liye print hua shabd.

[[visual:version-compare-dry-run]]

### Time complexity kya hai?

`a` aur `b` ka har character zyada se zyada ek baar padha jaata hai: andar wale loops `i` aur `j` ko aage badhate hain aur kabhi peeche nahi. Isliye ek pair `O(|a| + |b|)` leta hai, aur saare pairs par Time complexity `O(total input size)` hai. Brute force ka time bhi yahi hai; bas wo zyada memory leta hai.

### Space complexity kya hai?

Optimal version ke liye `O(1)` extra: do indices aur do numbers. Brute force apni do lists ke liye `O(|a| + |b|)` leta hai.

### Dilchasp observations

- **Dictionary order aur number order tabhi milte hain jab numbers me digits ki ginti barabar ho.** `"19" < "21"` sahi hai, par `"10" < "9"` galat. Ek tay chaudai tak aage zeros bharne se ye theek ho jaata, isiliye dates `2026-01-09` jaise likhi jaati hain.
- Parse `x = x · 10 + digit` wahi idea hai jo kaagaz par number baayen se daayen padhne me hai. Jab bhi numbers text me chhupe hon, tum ise phir use karoge.
- Pehle farq par rukna hi "baayen se milao" ko tez banata hai. Yahi niyam khud dictionary order ka kaam karne ka tareeka hai, bas parts ki jagah characters par.
- Jab humne parts ko aise loop se padha jo zero baar bhi chal sakta hai, tab zero wala niyam muft me mil gaya.

### Aam galtiyan

- Poori strings milana: `1.10`, `1.9` se purana nikalta hai.
- Har part ko string ki tarah milana: `"10" < "9"` aur `"01" != "1"`.
- Saare common parts barabar hon to lambe version ko naya kehna: `2.0`, `2` se naya nahi hai.
- Chhota version khatam hote hi rukna: `3.4.5.1`, `3.4.5` se naya hai.
- Java me `split(".")`: wahan dot ka matlab "koi bhi character" hai, to ye khaali array deta hai. `split("\\.")` use karo.
- `i < n` jaanchne se pehle `a[i]` padhna.

### Hamare tests kaunse edge cases jaanchte hain

Do digit ke parts ek digit ke parts ke saamne dono kram me, end me zero parts wale versions, aage ke zeros (`007`, `000000001`), aisa chhota version jo lambe ki shuruaat hai, aisa pehla part jo tay kar de jabki baaki bada ho, beech me zeros, nau digit ke parts, 59 characters ke version me 30 zero parts, wahi string do baar, aur kai lagbhag-barabar versions ke saath 5,000 pairs.

### Interview follow-ups

- "Versions ki list ko purane se naye tak sort karo." Sort ke compare function ki tarah `compareVersions` use karo (sorting aage ke stage me aata hai).
- "Parts me 30 digits ho sakte hain." Numbers ab `long long` me nahi aate. Aage ke zeros hatane **ke baad** parts ko strings ki tarah milao: lamba wala bada hai, aur barabar length par dictionary order hi number order hai.
- "Versions me `1.2-beta` jaisa tag ho sakta hai." Poochho ki tag ka kram par kya matlab hai, phir pehle numbers milao aur tag sirf tie par.

### Related problems

`which-comes-first` (seedha dictionary order), `cut-the-date` (string se numbers padhna), aur `same-word-check` (strings ki barabari).

**Reflection naye idea ko purane se jodta hai: versions milana phir se dictionary order hai, par characters ki jagah numbers par, isliye hum pehle har part ko `x · 10 + digit` wale niyam se wapas number banate hain.**
