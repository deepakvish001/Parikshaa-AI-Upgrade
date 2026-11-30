## Samasya

**`n` sheets ka dher aise sort hota hai: use `⌊n / 2⌋` aur `⌈n / 2⌉` me todo, dono aadhon ko isi tareeke se sort karo, aur merge karo; `n` ke dher me merge ka kaam `n` hai, 1 ke dher ka 0. `10^17` tak ke har `n` ke liye kul kaam `work(n)` print karo.**

```text
Input    Output
3        0
1        12
5        24
8
```

`work(1) = 0`. `work(5) = 5 + work(2) + work(3) = 5 + 2 + 5 = 12`. `work(8) = 8 + work(4) + work(4) = 8 + 8 + 8 = 24`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal `n` ka size hai. Niyam pehle se ek recursion hai; asli dikkat ye hai ki us recursion ke liye `n` bahut zyada bada hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` dher milte hain; har ek alag sawaal hai.
- **1** sheet ke dher ka kaam **0** hai. Ye base case hai.
- Bada dher `⌊n / 2⌋` aur `⌈n / 2⌉` me tootta hai. **Odd** `n` ke liye dono aadhe **alag** hain: 7 toot kar 3 aur 4 banta hai.
- `n` ke dher ke sabse upar wale merge ka kaam theek `n` hai.
- `n` **`10^17`** ho sakta hai, aur jawab bilkul sahi chahiye.
- Hume `workPair(m)` likhna hai, jo **do** numbers lautata hai, `work(m)` aur `work(m + 1)`, aur `mergeWork(n)`.

Koi logic likhne se pehle, chalo functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
pair<long long, long long> workPair(long long m) {
    // base case: m == 1, return {work(1), work(2)}
    // one call: workPair(m / 2) gives {work(h), work(h + 1)}
    // combine: build {work(m), work(m + 1)} from them
}

long long mergeWork(long long n) {
    return workPair(n).first;
}
```

Har line abhi nahi pata. Par ye pata hai ki plan me ek ajeeb hissa hai: ek function jo **jitna poocha gaya usse ek value zyada** lautata hai. Hum dekhenge ki wahi extra value poori chaal hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**, aur jawab 0 hai.
- `n` kitna bada hai? **`10^17` tak.**
- Kitne dher? **`10^4` tak.**
- Kya `n` odd ho sakta hai? **Haan**, aur zyada tar galtiyan odd size par hi hoti hain.

### Tareeke ke baare me sawaal

- Kaunsa aadha chhota hai? **Pehla**, `⌊n / 2⌋`. Kram se jawab nahi badalta, kyunki dono aadhe jode jaate hain.
- Kya 2 ke dher ka kuch kaam hai? **Haan, 2**: wo 1 ke do dheron me tootta hai (muft) aur unhe merge karta hai, 2 sheets uthakar.
- Kya merge ka kaam hamesha nateeje ka size hai? **Haan**, `n`, kabhi kisi aur cheez ka jod nahi.
- Kya hume sorted kram chahiye, ya sirf kaam? **Sirf kaam.** Hamare program me koi sheet kabhi hilti nahi; hum bas ginte hain.

### Output ke baare me sawaal

- Jawab kitna bada hai? Tree ke har level par merges ka jod zyada se zyada `n` hai, aur lagbhag `log2 n` levels hain. To jawab lagbhag `n · log2 n` hai. `n = 10^17` ke liye sahi value **`5655884811924144128`** hai.
- Kya ye aata hai? Sabse bada signed 64-bit number `9223372036854775807` hai, lagbhag `9.22 · 10^18`. To **haan**, `long long` / `long` me, par `int` me nahi, aur JavaScript ke `Number` me bhi nahi (wo sirf `2^53` tak sahi hai, lagbhag `9 · 10^15`). JavaScript ko `BigInt` chahiye.

> **Note:** Type chunne se pehle sabse bada jawab jaancho. Yahan humne hisaab lagaya (`n = 10^17` ke saath `n · log2 n` lagbhag `5.7 · 10^18` hai) aur phir code se sahi value jaanchi. Dono kadam zaroori hain: andaaza batata hai kaunsa type aazmana hai, sahi value batati hai ki wo sach me aata hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 1   ->  0
```

**Kyun ye example?** Ye base case hai. Ek akeli sheet pehle se sorted hai; kuch merge nahi hota.

```text
n = 4   ->  4 + work(2) + work(2) = 4 + 2 + 2 = 8
n = 8   ->  8 + work(4) + work(4) = 8 + 8 + 8 = 24
```

**Kyun ye example?** Two ki powers har baar do barabar aadhon me tootti hain. Ye aasan case hai, aur ek pattern dikhata hai: `work(8) = 3 · 8`, merge ke teen levels, har level ka kaam 8.

```text
n = 7   ->  7 + work(3) + work(4) = 7 + 5 + 8 = 20
```

**Kyun ye example?** Ek odd dher. Aadhe 3 aur 4 hain, 3 aur 3 nahi. Agar hum maan len ki wo barabar hain to `7 + 5 + 5 = 17` milta hai, jo galat hai.

Ab chalo `n = 11` ka poora recursion tree banate hain. Har line ek level hai; har number ek dher hai.

```text
level 0:                 11
level 1:          5               6
level 2:      2       3       3       3
level 3:    1   1   1   2   1   2   1   2
level 4:                1 1     1 1     1 1
```

Chalo har level ka merge ka kaam jodte hain. Size `s ≥ 2` wale dher ka kaam `s` hai; 1 ke dher ka 0.

```text
level 0:  11                      = 11
level 1:  5 + 6                   = 11
level 2:  2 + 3 + 3 + 3           = 11
level 3:  2 + 2 + 2 (the 1s are free) = 6
total                             = 39
```

To `work(11) = 39`. Kuch observations:

- **Tree ke do number hume chahiye: uski oonchai aur uska size.** Oonchai recursion ki depth hai (yahan 5 levels). Size calls ki ginti hai (yahan 21 dher). Time size ke saath chalta hai, stack space oonchai ke saath.
- **Har poora level theek `n` ka kaam leta hai**, kyunki ek level ke dher bas `n` sheets ke tukde hain. Sirf aakhri levels, jahan 1 ke dher bahar ho jaate hain, kam kaam lete hain.
- Lagbhag `log2 n` levels hain, to jawab `n · log2 n` ke kareeb hai.
- **Har level ke size dekho.** Level 1 me 5 aur 6 hain. Level 2 me 2 aur 3. Level 3 me 1 aur 2. Har level par **sirf do alag size hain, aur wo padosi hain**. Yahi observation samasya hal karta hai; hum ise abhi saabit karenge.

Ek tree sanyog ho sakta hai, to chalo ek bada tree jaanchte hain. `n = 100` ke liye hum har dher nahi banate; har level ko "size: kitne dher" ki tarah likhte hain, aur level ka merge ka kaam:

```text
level 0:  100: 1                    cost 100
level 1:  50: 2                     cost 100
level 2:  25: 4                     cost 100
level 3:  12: 4    13: 4            cost 100
level 4:  6: 12    7: 4             cost 100
level 5:  3: 28    4: 4             cost 100
level 6:  1: 28    2: 36            cost 72
level 7:  1: 72                     cost 0
```

Aath levels, kisi level par do se zyada size nahi, aur dono size hamesha padosi: 12 aur 13, 6 aur 7, 3 aur 4, 1 aur 2. Chhe poore levels me har ek 100 ka, aakhri merge wala level 72 ka, to `work(100) = 600 + 72 = 672`. Tree me 199 dher hain, par sirf 11 alag dher ke size.

**Kyun ye example?** 11 jaisa chhota tree galti se bhi pattern dikha sakta hai. 100 ke saath hum yahi baat aath levels tak dekhte hain, aur dekhte hain ki ginti badhti hai (3 ke 28 dher!) jabki alag sizes ki ginti do hi rehti hai. Yahi faasla, dher bahut par size kam, hum use karenge.

### Brute force

Niyam pehle se ek recursion hai, to pehla idea use waise ka waisa likh deta hai:

```python
def merge_work(n):
    if n == 1:
        return 0
    return n + merge_work(n // 2) + merge_work(n - n // 2)
```

`n - n // 2` dekho: ye bina floating point ke `⌈n / 2⌉` hai. `n = 7` ke liye: `7 // 2 = 3` aur `7 - 3 = 4`.

Chalo ise `5` par haath se chalate hain aur stack frames likhte hain. Ek frame pehli call chalne tak rukta hai, phir doosri call chalne tak, aur tabhi jodta hai:

```text
work(5)  waits for work(2)
  work(2)  waits for work(1)
    work(1)  base case, returns 0
  work(2)  now waits for work(1)
    work(1)  base case, returns 0
  work(2)  returns 2 + 0 + 0 = 2
work(5)  now waits for work(3)
  work(3)  waits for work(1)
    work(1)  base case, returns 0
  work(3)  now waits for work(2)
    work(2)  waits for work(1)
      work(1)  base case, returns 0
    work(2)  now waits for work(1)
      work(1)  base case, returns 0
    work(2)  returns 2 + 0 + 0 = 2
  work(3)  returns 3 + 0 + 2 = 5
work(5)  returns 5 + 2 + 5 = 12
```

Shuru hone wale frames gino: 9. Ye `2 · 5 − 1` hai. Aur `work(2)` do baar nikla, `work(1)` paanch baar.

Ye sahi hai, aur yahan leap of faith aasan hai: bharosa karo ki `merge_work` dono aadhon ka sahi kaam lautata hai, aur aakhri merge ka kaam `n` jodo.

Ye kitni calls karta hai? **Tree ke har dher ke liye ek call.** Tree me `n` leaves hain (har sheet aakhir me 1 ke dher me akeli hoti hai), aur har andar wale dher ke theek do bachche hain. Aise tree me `n` leaves ke saath `n − 1` andar wale nodes hote hain. To calls hain

```text
calls(n) = n leaves + (n - 1) inner piles = 2n - 1
```

`n = 11` ke liye ye 21 calls hain: upar ke tree ke numbers gino, 21 hain. Har call apni do calls ke alawa `O(1)` kaam karti hai, to time **har dher ke liye `O(n)`** hai.

`n = 10^5` ke liye ye theek hai: lagbhag `2 · 10^5` calls. Par `n = 10^17` ke liye `2 · 10^17` calls hain. `10^9` calls per second par bhi ye 6 saal se zyada hai. Aur hamare paas `10^4` tak dher hain.

> **Note:** time = (calls ki ginti) × (har call ka kaam). Yahan har call ka kaam bahut chhota hai, `O(1)`. Dikkat calls ki ginti hai. Jab calls ki ginti dikkat ho, to dohraati calls dhoondho: tree ke kai dheron ka size ek jaisa hai, aur hum har ek ko baar-baar nikaalte hain.

Waise depth dikkat nahi hai: har call `n` ko aadha karti hai, to stack sirf lagbhag `log2 n` frames gehra hai, yahan zyada se zyada 58. Sirf tree ki **chaudai** bahut badi hai.

Chalo numbers ko saath-saath rakhte hain, taaki faasla saaf dikhe:

```text
n            calls of the brute force     calls of workPair
10           19                            4
1000         1999                          10
10^6         about 2 * 10^6                20
10^17        about 2 * 10^17               57
```

Daayan column har baar `n` doguna hone par ek badhta hai. Yahi `O(log n)` ka dabba hai: har aadha karne par ek kadam. Wahan pahunchne ke liye hume har level par do ki jagah **ek** call chahiye.

### Optimal

11 ka tree phir dekho. Level 2 me size 2, 3, 3, 3 hain. Brute force `work(3)` teen alag baar nikaalta hai. Level 3 me 2 ke teen dher aur 1 ke paanch dher hain. Bahut bade `n` ke liye wahi kuch size ek level par laakhon baar aate hain.

**Observation (har level par do padosi).** Agar kisi level ke har dher ka size `m` ya `m + 1` hai, to agle level ke har dher ka size `h` ya `h + 1` hai, jahan `h = ⌊m / 2⌋`.

**Saboot.** Chaaron aadhe jaancho. `m` ke do case hain.

```text
m = 2h      ->  m splits into  h, h          m + 1 = 2h + 1 splits into  h, h + 1
m = 2h + 1  ->  m splits into  h, h + 1      m + 1 = 2h + 2 splits into  h + 1, h + 1
```

Dono case me har aadha `h` ya `h + 1` hai. Level 0 me sirf size `n` hai, jo "`n` ya `n + 1`" hai. To induction se, **har level par zyada se zyada do size hain, aur wo padosi hain**. Saboot khud ye table hai.

Ab leap of faith bahut saaf ho jaata hai. Maan lo ek call ko **dono** `work(h)` aur `work(h + 1)` pehle se pata hain. Unhe `a` aur `b` kaho. Table batata hai ki `m` aur `m + 1` kaise toot-te hain, to:

```text
m even (m = 2h):
    work(m)     = m     + work(h)     + work(h)     = m + 2a
    work(m + 1) = m + 1 + work(h)     + work(h + 1) = m + 1 + a + b

m odd (m = 2h + 1):
    work(m)     = m     + work(h)     + work(h + 1) = m + a + b
    work(m + 1) = m + 1 + work(h + 1) + work(h + 1) = m + 1 + 2b
```

`workPair` theek yahi karta hai. Wo jodi `(work(m), work(m + 1))` lautata hai, aur `h` ki jodi **ek** recursive call se leta hai. Jodi yaad rakhne ki sahi maatra hai: tree ke ek level par do size hain, to ek call do values le jaati hai.

Sirf `work(m)` kyun nahi lautate, jaisa samasya poochti hai? Aazma kar dekho. Odd `m = 2h + 1` ke liye hume `work(h)` aur `work(h + 1)` chahiye. Ye do calls hain. Agle level par `work(h)` ko do size chahiye aur `work(h + 1)` ko do size, aur tree phir ugne lagta hai. Ek akeli value "neeche wala level" nahi le ja sakti kyunki neeche wale level me **do** size hain. Har call me do values ke saath, recursion theek utna maangta hai jitna chahiye: agle level ki jodi, aur kuch nahi. **Ye ek aam chaal hai: jab leap of faith kaafi na de, to chhoti call se zyada lautwao.**

- **Base case:** `m = 1`. `work(1) = 0` aur `work(2) = 2 + 0 + 0 = 2`. `(0, 2)` lautao.
- **Recursive case:** `h = m // 2`, `(a, b) = workPair(h)`, phir even ya odd ke formula.
- **Jawab:** `mergeWork(n)` `workPair(n)` ki pehli value hai.

Formulas par bharosa karne se pehle, chalo unhe chhote sizes par jaanchte hain jinhe haath se check kar sakte hain. Table me niyam se nikla `work(m)` aur formulas se bani jodi hai:

```text
m    work(m) by the rule          workPair(m)
1    0                            (0, 2)       base
2    2 + 0 + 0 = 2                (2, 5)       even, from (0, 2)
3    3 + 0 + 2 = 5                (5, 8)       odd,  from (0, 2)
4    4 + 2 + 2 = 8                (8, 12)      even, from (2, 5)
5    5 + 2 + 5 = 12               (12, 16)     odd,  from (2, 5)
6    6 + 5 + 5 = 16               (16, 20)     even, from (5, 8)
7    7 + 5 + 8 = 20               (20, 24)     odd,  from (5, 8)
```

Har row ki doosri value agli row ki pehli value hai, jaisa hona chahiye: row `m` se aaya `work(m + 1)` row `m + 1` ke `work(m + 1)` ke barabar hai. Ye mazboot jaanch hai, kyunki dono numbers alag formulas se aate hain.

Chalo ab tak ka recap karte hain:

1. Niyam ek recursion hai, par uske tree me `2n − 1` dher hain: bahut zyada.
2. Har level par sirf do size hain, `m` aur `m + 1` (chaar case wali table se saabit).
3. To har level ke liye ek call kaafi hai jo jodi `(work(m), work(m + 1))` lautaye, aur tree ek chain ban jaata hai.

`m = 1` sahi base kyun hai, `m = 2` kyun nahi? Aadha karne ki har chain 1 par khatam hoti hai (`3 → 1`, `2 → 1`, `5 → 2 → 1`), aur `n = 1` ek sahi input hai. Agar base `m = 2` hota, to `n = 1` se, ya `m = 3` se (jiska `h` 1 hai), call `workPair(1)` aage `workPair(0)` tak jaati, jiska koi matlab nahi. **Seekh: base case wahi jagah honi chahiye jahan calls ki har chain sach me khatam hoti hai.**

```python
def work_pair(m):
    if m == 1:
        return (0, 2)
    h = m // 2
    a, b = work_pair(h)
    if m % 2 == 0:
        return (m + 2 * a, m + 1 + a + b)
    return (m + a + b, m + 1 + 2 * b)
```

Chalo ise `8` par haath se chalate hain aur stack frames likhte hain, neeche jaate aur wapas upar aate hue:

```text
workPair(8)   h = 4, waits for workPair(4)
  workPair(4)   h = 2, waits for workPair(2)
    workPair(2)   h = 1, waits for workPair(1)
      workPair(1)   base case, returns (0, 2)
    workPair(2)   even: a = 0, b = 2  ->  (2 + 0, 3 + 0 + 2) = (2, 5)
  workPair(4)   even: a = 2, b = 5  ->  (4 + 4, 5 + 2 + 5) = (8, 12)
workPair(8)   even: a = 8, b = 12 ->  (8 + 16, 9 + 8 + 12) = (24, 29)
```

To `work(8) = 24`, sample jaisa, aur bonus me `work(9) = 29`. Ab `5`, jisme ek odd kadam hai:

```text
workPair(5)   h = 2, waits for workPair(2)
  workPair(2)   h = 1, waits for workPair(1)
    workPair(1)   base case, returns (0, 2)
  workPair(2)   even: a = 0, b = 2  ->  (2, 5)
workPair(5)   odd:  a = 2, b = 5  ->  (5 + 2 + 5, 6 + 2 * 5) = (12, 16)
```

`work(5) = 12`, aur `work(6) = 16`, doosre sample ka pehla jawab. Aur `11`:

```text
workPair(11)  odd: h = 5, workPair(5) = (12, 16)  ->  (11 + 12 + 16, 12 + 32) = (39, 44)
```

`work(11) = 39`, tree ke level-dar-level jod jaisa hi. Teen alag tareeke, ek jawab: ye achha sanket hai.

> **Note:** Jodi koi memo table nahi hai. Hum baad ke liye jawab store nahi karte. Har call apne parent ko do values lautakar khatam ho jaati hai. Raftaar tree ki shakal badalne se aati hai: `2n − 1` dheron ka chauda tree lagbhag `log2 n` calls ki ek chain ban jaata hai.

Ek galat raasta jo dekhne layak hai: "dono aadhe lagbhag ek size ke hain, to `n + 2 · work(n // 2)` lo".

```python
def merge_work(n):
    if n == 1:
        return 0
    return n + 2 * merge_work(n // 2)
```

Ye tez hai, har level par ek call. Two ki powers ke liye sahi hai: `work(8) = 8 + 2 · 8 = 24`. Par `work(3)` 5 ki jagah `3 + 2 · 0 = 3` aata hai: size 2 wale aadhe ko size 1 ka aadha maan liya, aur uska 2 ka merge kho gaya. Raaste ka har odd size kuch kho deta hai. **Seekh: odd `n` ke liye `⌊n / 2⌋` aur `⌈n / 2⌉` alag hain, aur farak chhota nahi; wo levels ke saath badhta hai.**

Doosra galat raasta, sahi idea ke andar: odd case me learner even case ki line copy karke `work(m + 1) = m + 1 + a + b` likh deta hai. Par odd `m = 2h + 1` ke liye agla size `m + 1 = 2h + 2` **`h + 1` ke do dheron** me tootta hai, to ye `m + 1 + 2b` hona chahiye. Jodi ki pehli value sahi rehti hai, to chhote tests pass ho sakte hain. Galat doosri value phir ek level upar pehli value tak pahunchti hai: `workPair(3)` `(5, 8)` ki jagah `(5, 6)` lautata hai, aur `work(7) = 7 + 5 + 6 = 18` aata hai, 20 ki jagah. **Seekh: jab function do values lautaye, to dono jaancho, sirf wo nahi jo print karte ho.**

Recursion kitni gehri hai? Har call `m` ko aadha karti hai. `n = 10^17` ke liye `2^56 ≤ 10^17 < 2^57`, to chain `n, n // 2, ..., 1` hai: **57 calls**. Har language ye depth aaram se sambhal leti hai; na bada stack chahiye, na thread.

Ise un problems se milao jahan recursion har call me 1 se neeche jaati hai, jaise `10^6` logon ki chain. Wahan depth khud khatra hai: C++ me 8 MB stack me lagbhag `10^5` chhote frames aate hain, aur zyada tar judges par Java me usse bhi bahut kam, to aise code ko iterative rewrite ya bade stack wala thread chahiye. Yahan depth ek logarithm hai, aur 64 bits me aane wale kisi bhi number ka logarithm zyada se zyada 63 hai. **Aadha karne wali recursions stack overflow se surakshit hain; unka khatra, agar ho, calls ki ginti hai.**

Andar values kitni badi hoti hain? `workPair(n)` `work(n + 1)` bhi nikaalta hai. `n = 10^17` ke liye wo `5655884811924144186` hai, ab bhi `9223372036854775807` se neeche. Har frame ki har value kisi size ka kaam hai jo zyada se zyada `n + 1` hai, to 64-bit me kuch overflow nahi hota.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case `m == 1` `(0, 2)` lautata hai? Haan: `work(1) = 0` aur `work(2) = 2`.
- Kya har frame me `m // 2` par **ek** recursive call hai? Haan, to chain lagbhag `log2 n` lambi hai.
- Even case: `(m + 2a, m + 1 + a + b)`. Odd case: `(m + a + b, m + 1 + 2b)`. `m = 5` jaancho: `(12, 16)`. Haan.
- Kya saari values **64-bit** hain? C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt` (`1n`, `2n` aur BigInt division ke saath, jo positive numbers ke liye neeche round karta hai).
- Kya depth surakshit hai? Zyada se zyada 57 frames.
- Kya `mergeWork` sirf ek wrapper hai? Haan: wo `workPair(n)` bulata hai aur pehli value rakhta hai. Doosri value, `work(n + 1)`, sabse upar phenk di jaati hai, aur ye theek hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: tree ke baare me ek observation, chaar line ki table se saabit.

> **Note:** C me function seedhe do numbers nahi lauta sakta, to C reference do pointers `lo` aur `hi` deta hai aur jodi unme likhta hai. C++ me ye `pair<long long, long long>` hai, Java me size 2 ka `long[]`, Python me tuple, JavaScript me do `BigInt`s ka array. Sab me idea ek hi hai.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain. Har dher ke liye calls `workPair(1)` tak neeche jaati hain, aur wapas aate waqt har frame neeche wale frame ki jodi se apni jodi banata hai.

[[visual:merge-work-dry-run]]

### Time complexity kya hai?

`workPair(n)` har aadha karne par ek call karta hai, lagbhag `log2 n + 1` calls, har ek `O(1)`. To Time complexity **har dher ke liye `O(log n)`** hai, aur poore input ke liye `O(t · log n)`: zyada se zyada `10^4 · 57 = 570000` calls. Brute force ko har dher ke liye `2n − 1` calls chahiye.

### Space complexity kya hai?

Stack chain ke har level ka ek frame rakhta hai: `O(log n)`, zyada se zyada 57 frames. Har frame kuch numbers rakhta hai.

### Dilchasp observations

- Two ki power ke liye `work(2^k) = k · 2^k`: `k` poore levels, har ek ka kaam `2^k`. `work(8) = 3 · 8 = 24`, `work(1024) = 10 · 1024 = 10240`.
- Seedha recursion kabhi bahut **gehra** nahi tha. Wo bahut **chauda** tha. Tree banane se dono numbers ek saath dikhe: depth lagbhag `log2 n`, calls `2n − 1`.
- Ilaaj ne kuch store nahi kiya. Usne badla ki call kya lautati hai, taaki har level par ek call kaafi ho.
- Tree ka har poora level theek `n` ka kaam leta hai. Isiliye jawab `n · log2 n` ke kareeb hai, aur isiliye merge sort `O(n log n)` time leta hai.
- Jodi wala tareeka isliye chalta hai kyunki ek level ke size **padosi** hain. Agar todne se teen bahut alag size ban sakte, to jodi kaafi nahi hoti.

### Aam galtiyan

- `n = 10^17` par seedha recursion chalana: sahi par bahut dheema.
- Dono aadhon ke liye `n // 2` lena: har odd size ke liye galat.
- Kaam ko `int` me rakhna: total `n = 10^8` ke paas hi `2147483647` paar kar jaata hai.
- Odd case me `m + 1 = 2h + 2` ko `h + 1` aur `h + 1` ki jagah `h` aur `h + 1` me todna.
- Floating point se `⌈n / 2⌉` nikaalna: `10^17` ke paas ke `n` ke liye `(n + 1) / 2.0` digits kho deta hai. Integers me `n - n // 2` ya `(n + 1) // 2` lo.
- JavaScript me `Number` lena: `10^17` khud theek hai, par jawab `2^53` se upar hain aur aakhri digits kho dete hain.
- Base par `(0, 0)` ya `(0, 1)` lautana: `work(2)` 2 hai, kyunki 2 ka dher merge hota hai. Galat base value har jawab me fail jaati hai, to base jodi ko niyam se haath se jaancho.
- Uski pehli value ki jagah `workPair(n)` khud (jodi) print karna.

Kisi bhi tez hal par bharosa karne se pehle, use dheeme hal se milao. Yahan ye aasan hai: 1 se 3000 tak har `n` ke liye `workPair` aur seedha recursion chalao aur jaancho ki dono milte hain. Aisa karne wale program ko **stress test** kehte hain. Ye upar ke galat raaste wali odd-case ki chook `n` ki pehli das values me hi pakad leta hai, kisi bade test se bahut pehle. Jab bhi brute force saral ho, stress tests saste hain, aur recursions me wo lagbhag hamesha saral hota hai: wo khud niyam hai.

### Hamare tests kaunse edge cases jaanchte hain

`n = 1` (jawab 0) aur `n = 2`, two ki powers aur `2^k − 1` aur `2^k + 1` (even ya odd sizes ki lambi chains), `43690` jaise alternating bits wale numbers (har level par even aur odd badalte hain), sabse bada `n = 10^17` jawab `5655884811924144128` ke saath, `int` overflow ke liye `2147483647` ke theek upar ke jawab, aur 5 se 20 million sheets ke `10^4` dher, jahan seedha recursion ka time khatam ho jaata hai.

### Interview follow-ups

- "Kya ise bina recursion ke kar sakte ho?" Haan. Levels par neeche chalo aur rakho ki kitne dheron ka size `m` hai aur kitno ka `m + 1`:

```python
def merge_work_levels(n):
    m, x, y = n, 1, 0      # x piles of size m, y piles of size m + 1
    total = 0
    while m > 1:
        total += x * m + y * (m + 1)
        if m % 2 == 0:
            x, y = 2 * x + y, y
        else:
            x, y = x, x + 2 * y
        m = m // 2
    return total + 2 * y   # at m == 1 only the piles of 2 still merge
```

Ye wahi observation hai, dono sizes ke kaam ki jagah unki ginti ke saath.
- "Kya koi formula hai?" Haan. `k = ⌈log2 n⌉` ke saath, `work(n) = n · k − 2^k + n`. Jaancho: `n = 5`, `k = 3`: `15 − 8 + 5 = 12`. Ise induction se saabit karna achhi practice hai; kuch hazaar tak har `n` ke liye `workPair` se milaana bharosa karne ka tez tareeka hai.
- "Agar dher teen hisson me toote to?" Tab bhi ek level ke size padosi rehte hain (`⌊m / 3⌋` aur `⌈m / 3⌉`), to jodi ab bhi chalti hai, `m` aur `m + 1` ke todne ke naye formulas ke saath.
- "Kya seedha recursion rakh kar bas jawab yaad rakh sakte ho?" Haan: har level par zyada se zyada do size hain, to size se jawab wala map `n = 10^17` ke liye sirf lagbhag 116 entries rakhega, aur us map ke saath seedha recursion bhi tez hai. Jawab yaad rakhne ke is idea ka naam memoization hai, aur ek aage ka chapter poora isi par hai. Jodi wala tareeka bina kisi map ke wahi raftaar deta hai.
- "Brute force ki depth kya hai?" Wo bhi lagbhag `log2 n`, to brute force kabhi stack overflow se crash nahi hota. Bas kabhi khatam nahi hota. Har dheemi recursion gehri nahi hoti.
- "Agar `n` sheets me merge ka kaam `n` ki jagah `n − 1` ho to?" Tab tree ka har andar wala dher 1 kam kaam leta hai, aur tree me `n − 1` andar wale dher hain, to naya jawab `work(n) − (n − 1)` hai. `n = 5` ke liye: `12 − 4 = 8`. Tree ke dher ginne se bina naye code ke jawab mil jaata hai.

**Reflection se seekh purane idea se judti hai: leap of faith ab bhi kehta hai "chhoti call par bharosa karo, bas jodo", par ab hum chunte hain ki chhoti call kya lautaye, taaki `2n − 1` dheron wala recursion tree `log2 n` calls ki chain ban jaaye.**
