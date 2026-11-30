## Samasya

**Har shot 1, 2 ya 4 run deta hai. Har `n` ke liye shots ke wo kram gino jo milkar theek `n` banate hain. Ise ek recursive function `ways(n)` se likho.**

```text
Input    Output
3        6
4        1
0        143983
22
```

4 run 6 kramon me aate hain: `1 1 1 1`, `1 1 2`, `1 2 1`, `2 1 1`, `2 2` aur `4`. 0 run 1 kram me aate hain: aur koi ball mat khelo. 22 run 143983 kramon me aate hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal hai "kya kram maayne rakhta hai?" Iska jawab poori samasya badal deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` targets milte hain; har target `n` apna alag sawaal hai.
- Ek shot **1, 2 ya 4** run ka hai. Kabhi 3 nahi, kabhi 6 nahi, kabhi 0 nahi.
- Hum **kram** ginte hain: "run kaise aaye?" ke liye `1 2` aur `2 1` do alag jawab hain.
- Jod **theek** `n` hona chahiye. `n` se aage nikalna nahi ginta.
- `n = 0` ka jawab **1** hai, 0 nahi.
- `ways` **recursive** hona chahiye.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long ways(int n) {
    // base cases: went past the target, or reached it exactly
    // recursive case: try each first shot, count the rest
}
```

Har line abhi nahi pata. Par ye pata hai ki ye abhi chahiye run leta hai, ek ginti lautata hai, aur chhote targets par khud ko bulata hai.

### Input ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Haan**, aur jawab 1 hai.
- `n` kitna bada hai? **22 tak.**
- Kitne targets? **10 tak.**

### Output ke baare me sawaal

- Kya kram maayne rakhta hai? **Haan.**
- Jawab kitna bada ho sakta hai? `n = 22` ke liye **143983**. Ye `int` me aa jaata hai, par hum phir bhi `long long` / `long` lete hain, kyunki ginti wale jawab tezi se badhte hain aur isme kuch kharch nahi hota.
- Kya hamesha jawab hai? **Haan**: `n` singles hamesha chalte hain, to jawab kam se kam 1 hai.

> **Note:** `n` sirf 22 tak kyun hai? Ye problem setter ka ek mazboot ishaara hai. Chhoti limits ka aksar matlab hota hai "yahan exponential idea chalega". Hum ise ishaare par bharosa karke nahi, khud calls gin kar jaanchenge.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 1   ->  1                  ->  1 order
n = 2   ->  1 1,  2            ->  2 orders
n = 3   ->  1 1 1,  1 2,  2 1  ->  3 orders
```

**Kyun ye example?** Ye sabse chhote targets hain, itne chhote ki haath se list ho jaayein. Dhyan do ki 3 koi shot nahi hai, phir bhi 3 run ke 3 kram hain. Aur 4 wala shot abhi kaam nahi aata: wo teeno targets se aage nikal jaata hai.

```text
n = 4   ->  1 1 1 1,  1 1 2,  1 2 1,  2 1 1,  2 2,  4   ->  6 orders
```

**Kyun ye example?** Ye pehla target hai jahan 4 wala shot ginta hai. Jo hal 4 bhool jaata hai wo yahan 5 deta hai, to ye sabse chhota test hai jo wo galti pakadta hai.

```text
n = 0   ->  (no shots)   ->  1 order
```

**Kyun ye example?** Ye edge case hai. "Koi shot nahi" kuch nahi jaisa lagta hai, par ye ek poora jawab hai: batter pehle hi jeet chuka hai. Yahi example hamara base case tay karta hai.

Chalo 4 ke kramon ko unke **pehle shot** se group karte hain:

```text
first shot 1:  1 1 1 1,  1 1 2,  1 2 1   ->  3 orders, and the rest makes 3 runs
first shot 2:  2 1 1,  2 2               ->  2 orders, and the rest makes 2 runs
first shot 4:  4                         ->  1 order,  and the rest makes 0 runs
```

Daayin taraf ki ginti dekho: 3, 2 aur 1. Ye theek 3, 2 aur 0 ke jawab hain. To 6 = 3 + 2 + 1 = (3 ke kram) + (2 ke kram) + (0 ke kram).

Kuch observations:

- Har kram ka ek pehla shot hai, aur wo theek 1, 2, 4 me se ek hai. To groups aapas me overlap nahi karte aur milkar sab kuch dhak lete hain.
- Pehle shot ke baad, baaki kram chhote target ka **koi bhi** kram hai. Pehla shot baaki par koi rok nahi lagata.
- To `n` ka jawab **teen chhote jawabon ka jod** hai. Yahi recursion ki shakal hai.

### Brute force

Sabse seedha idea hai har kram banao aur gino. Hume recursion bhi nahi chahiye: adhoore kramon ka ek stack rakho.

```python
count = 0
stack = [()]
while stack:
    shots = stack.pop()
    runs = sum(shots)
    if runs == n:
        count += 1
        continue
    for shot in (1, 2, 4):
        if runs + shot <= n:
            stack.append(shots + (shot,))
```

Khaali kram se shuru karo. Har baar jab hum stack se ek adhoora kram nikaalte hain, ya to use ginte hain (wo `n` tak pahunch gaya) ya uske lambe roop push karte hain. `n` tak pahunchne wala har kram theek ek baar banta hai, kyunki har ek ek hi raaste par shot-dar-shot badhta hai.

Ye sahi hai, aur chhote `n` ke liye theek hai. Par ye poore kram store karta hai (22 numbers tak ke tuples) aur bahut copy karta hai. Usse bhi zaroori, ye wo dhaancha chhupa deta hai jo humne abhi dhoondha. Chalo us dhaanche ko use karte hain.

### Optimal

Chalo **leap of faith** lagaate hain. Hum poori innings ki kalpana karne ki koshish nahi karte. Hum maan lete hain ki `ways(m)` har chhote `m` ke liye pehle se sahi ginti lautata hai, aur sirf ye likhte hain ki ek call unhe kaise **jodti** hai.

- **Base case 1:** `n < 0`. Aakhri shot target se aage nikal gaya. Ye kram namumkin hai: `0` lautao.
- **Base case 2:** `n == 0`. Run theek jud gaye. Ye ek poora kram hai: `1` lautao.
- **Recursive case:** pehla shot 1, 2 ya 4 hai. `ways(n - 1) + ways(n - 2) + ways(n - 4)` lautao.

```python
def ways(n):
    if n < 0:
        return 0
    if n == 0:
        return 1
    return ways(n - 1) + ways(n - 2) + ways(n - 4)
```

Leap of faith surakshit kyun hai? Har call ek **chhote** `n` ke saath hoti hai, to calls hamesha base cases ki taraf badhti hain. 4 ka target 3, 2 aur 0 ko bulata hai; wo aur chhoton ko, aur aage. Koi call hamesha nahi chal sakti, kyunki `n` har baar kam se kam 1 ghatta hai aur 0 ya usse neeche pahunchte hi ruk jaata hai.

> **Note:** Do base cases, isi kram me. Pehle `n < 0` har us shot ko pakad leta hai jo target ke paar koodta hai, to `n - 4` wali call se pehle hume kabhi `if (n >= 4)` check nahi chahiye. Call bas hoti hai, negative `n` dekhti hai, aur 0 lautati hai.

#### n = 4 ka recursion tree

Ab is chapter ka zaroori hissa karte hain: **har call draw karo**. Har line ek call hai; uske bachche wo teen calls hain jo wo karti hai, `n - 1`, `n - 2`, `n - 4` ke kram me. `=` ke baad wala number wo hai jo call lautati hai.

```text
ways(4) = 6
├── ways(3) = 3
│   ├── ways(2) = 2
│   │   ├── ways(1) = 1
│   │   │   ├── ways(0) = 1
│   │   │   ├── ways(-1) = 0
│   │   │   └── ways(-3) = 0
│   │   ├── ways(0) = 1
│   │   └── ways(-2) = 0
│   ├── ways(1) = 1
│   │   ├── ways(0) = 1
│   │   ├── ways(-1) = 0
│   │   └── ways(-3) = 0
│   └── ways(-1) = 0
├── ways(2) = 2
│   ├── ways(1) = 1
│   │   ├── ways(0) = 1
│   │   ├── ways(-1) = 0
│   │   └── ways(-3) = 0
│   ├── ways(0) = 1
│   └── ways(-2) = 0
└── ways(0) = 1
```

Chalo is tree ko dhyan se padhte hain, kyunki ye teen baatein sikhata hai.

Pehli, **ise neeche se upar padho** aur tum leap of faith ko kaam karte dekhoge. `ways(1)` ko 1, 0 aur 0 wapas milte hain aur wo 1 lautata hai. `ways(2)` ko 1, 1 aur 0 milte hain aur wo 2 lautata hai. `ways(3)` ko 2, 1 aur 0 milte hain aur wo 3 lautata hai. `ways(4)` ko 3, 2 aur 1 milte hain aur wo 6 lautata hai. Koi call apne bachchon se gehra kabhi nahi dekhti.

Doosri, **un leaves ko gino jo `ways(0) = 1` kehti hain**. Wo 6 hain, aur jawab 6 hai. Ye sanyog nahi hai: 1 sirf base case `n == 0` par hi aata hai, aur baaki har call bas jodti hai. Har `ways(0)` leaf ek poora kram hai. Root se leaf tak raasta pakdo aur tum wo kram padh loge: sabse baayin leaf 1, 1, 1, 1 hai; aakhri leaf, seedhe daayin kinare se neeche, akela shot 4 hai.

Teesri, **saari calls gino**. Tree me 22 lines hain, to `ways(4)` 22 calls karta hai: unme se 6 1 lautati hain, 9 0 lautati hain (negative wali), aur 7 andar ki calls hain jo jodti hain.

#### Stack, frame-dar-frame

Tree saari calls ek saath dikhata hai. Par computer use ek baar me ek raasta, baayen se daayen, chalta hai. Chalo `ways(2)` ka stack list karte hain, pehle sample ka doosra target, jaise frames sach me aate aur jaate hain:

```text
ways(2)                       calls ways(1)
ways(2) ways(1)               calls ways(0)
ways(2) ways(1) ways(0)       base case, returns 1
ways(2) ways(1)               a = 1, calls ways(-1)
ways(2) ways(1) ways(-1)      base case, returns 0
ways(2) ways(1)               b = 0, calls ways(-3)
ways(2) ways(1) ways(-3)      base case, returns 0
ways(2) ways(1)               c = 0, returns 1 + 0 + 0 = 1
ways(2)                       a = 1, calls ways(0)
ways(2) ways(0)               base case, returns 1
ways(2)                       b = 1, calls ways(-2)
ways(2) ways(-2)              base case, returns 0
ways(2)                       c = 0, returns 1 + 1 + 0 = 2
```

Do baatein dekho. Stack kabhi 3 frames se ooncha nahi hota, jabki tree me 7 calls hain. Aur `ways(2)` poore samay stack par intezaar karta hai, apne `a` aur `b` pakde hue, jab tak uske bachche apna kaam karte hain. Isi tarah ek frame adhoora jod "yaad" rakhta hai: apne local variables me.

#### Calls ki ginti

Maan lo `calls(n)` wo ginti hai jitni calls `ways(n)` karta hai, khud ko milakar. `n ≤ 0` wali call ek leaf hai: 1 call. Warna wo khud plus uske teen bachchon ki saari calls:

```text
calls(n) = 1                                                if n <= 0
calls(n) = 1 + calls(n - 1) + calls(n - 2) + calls(n - 4)   otherwise
```

Ye bilkul `ways` jaisi hi shakal hai. Kuch values ke liye bharte hain:

```text
n        0   1   2   3    4    5    6     8      12      16      20      22
ways(n)  1   1   2   3    6   10   18    55     520    4930   46754  143983
calls(n) 1   4   7  13   22   40   70   217    2065   19591  185806  572209
```

Dekho har row kaise badhti hai. Jab `n` 1 badhta hai, `ways(n)` lagbhag 1.75 se guna hota hai, aur `calls(n)` bhi. `n` ke har 4 kadam lagbhag 9 ya 10 ka guna hain. Ye **exponential growth** hai, lagbhag `1.75^n`.

Ise exponential hona hi kyun padta hai? Tree ki doosri seekh ki wajah se: jawab sirf `ways(0)` leaves ke 1s se banta hai. 143983 lautane ke liye recursion ko kam se kam 143983 leaves tak pahunchna padega. Jo recursion sirf 1s jodti hai wo apne jawab se kam calls kabhi nahi kar sakti. Yahan calls jawab ki lagbhag 4 guna hain.

> **Note:** **Time = (calls ki ginti) × (har call ka kaam).** Yahan har call constant kaam karti hai (do comparisons aur do jod), to time bas calls ki ginti hai: sabse bade target ke liye `calls(22) = 572209`, aise 10 targets ke liye lagbhag 5.7 million calls. Python ek second me millions seedhi calls kar leta hai, to ye time limit me aa jaata hai. `n = 40` par ye har target ke liye 14 billion se zyada calls hoti, aur koi language time par khatam nahi karti.

#### Itna saara kaam jaata kahan hai?

Tree phir dekho: `ways(2)` do baar aata hai, aur `ways(1)` teen baar. Har copy apna saara kaam shuru se dobara karti hai, kyunki ek call ko pichhli calls ki koi yaad nahi hoti. `n = 22` ke liye `ways(1)` hazaaron-hazaar baar nikalta hai. Agar hum har jawab pehli baar milte hi likh lete, to sirf 23 alag calls karni hoti, aur time `n` me linear hota. Wo idea course ka agla stage hai. Yahan, `n ≤ 22` ke saath, seedhi recursion kaafi hai, aur hamara lakshya tree ko saaf dekhna hai.

#### Dekhne laayak galat raaste

**Galat raasta 1: "zero run matlab ginne ko kuch nahi".** Ye likhna swabhavik lagta hai:

```python
def ways(n):
    if n <= 0:
        return 0
    return ways(n - 1) + ways(n - 2) + ways(n - 4)
```

Par ab koi call kabhi 1 nahi lautati. Har leaf 0 deti hai, har andar ki call zero jodti hai, aur har jawab 0 aata hai. **Seekh: base case formality nahi hai. Ginti wali recursion me, 1 lautane wala base case hi wo jagah hai jahan har ek jawab paida hota hai.**

**Galat raasta 2: 4 bhoolna.** Sirf `ways(n - 1) + ways(n - 2)` likhna 3 tak ke har target ko paas karta hai, kyunki wahan 4 wala shot waise bhi use nahi ho sakta. `n = 4` par ye 6 ki jagah 5 deta hai: kram `4` chhoot jaata hai. **Seekh: us pehle input ko test karo jahan tumhari recursion ki har branch maayne rakh sakti hai.**

**Galat raasta 3: 0 aur 1 ke liye ek base case.** Koi dekhta hai ki `ways(0) = 1` aur `ways(1) = 1`, aur likh deta hai `if (n <= 1) return 1`. Ye 0 aur 1 ke liye sahi hai, par har negative `n` ke liye bhi 1 lautata hai. Tab `ways(2) = ways(1) + ways(0) + ways(-2) = 1 + 1 + 1 = 3`. Call `ways(-2)` 2 run par 4 wala shot hai, jo target ke paar jaata hai; use 0 ginna chahiye. **Seekh: ek base case inputs ki ek range dhakta hai. Us range ki har value jaancho, unki bhi jo tumhare dimaag me nahi thi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `n < 0` pehle check hota hai aur **0** lautata hai? Haan.
- Kya `n == 0` **1** lautata hai, 0 nahi? Haan: ek poora kram.
- Kya **teeno** calls hain: `n - 1`, `n - 2` aur `n - 4`? Haan.
- Kya gehrai surakshit hai? Sabse gehra raasta sirf singles ka hai, `ways(22)` se `ways(0)` tak: zyada se zyada 23 frames.
- Kya ginti 64-bit type me hai? Haan, `long long` / `long`, halaanki 143983 `int` me bhi aa jaata.

Python, C++ aur Java references teeno calls ko variables `a`, `b` aur `c` me rakhte hain, taaki neeche ka dry run har ek ko dikha sake.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. `n = 1` aur phir `n = 2` ke liye dekho frames base cases tak neeche jaate hain aur jod wapas upar aate hain. Dhyan do ki `ways(1)` do baar hal hota hai: ek baar apne target ke roop me aur ek baar phir `ways(2)` ke andar.

[[visual:runs-dry-run]]

### Time complexity kya hai?

Time complexity calls ki ginti guna har call ka kaam hai. Har call ka kaam `O(1)` hai, aur recursion tree me lagbhag `1.75^n` calls hain (`n = 22` ke liye 572209). To time har target ke liye `O(1.75^n)` hai, aur poore input ke liye zyada se zyada lagbhag 5.7 million calls.

### Space complexity kya hai?

Stack root se current raaste par har call ka ek frame rakhta hai. Sabse lamba raasta sirf singles use karta hai, `ways(n)` se `ways(0)` tak, to ye zyada se zyada `n + 1` frames hai: `O(n)`, zyada se zyada 23 frames. Farak dekho: tree bahut bada hai, par kisi bhi pal uska sirf ek raasta stack par hota hai.

### Dilchasp observations

- Jawab `ways(0)` leaves ki ginti ke barabar hai. Har leaf ek kram hai, aur uska raasta wahi kram likhta hai.
- Calls ki ginti jawab ki tarah badhti hai, har extra run par lagbhag 1.75 guna. `n ≤ 22` jaisi chhoti limits aksar ishaara hoti hain ki tree exponential hi hona hai.
- Wahi chhoti calls tree me baar-baar aati hain. Yahi barbaadi agla stage hataata hai.
- Do base cases alag kaam karte hain: `n < 0` us kram ko phenk deta hai jo target ke paar gaya, aur `n == 0` us kram ko maan leta hai jo theek hai. Inhe mila dena hamare teen me se do galat solutions ke peeche hai.

### Aam galtiyan

- `ways(0) = 0`: har jawab 0 ban jaata hai.
- `n - 4` wali call bhoolna: 3 tak sahi, 4 se galat.
- `if (n <= 1) return 1`: negative `n` ek kram gina jaata hai.
- `n - 4 >= 0` ko ek `if` se check karna aur phir `n == 0` base case bhool jaana: dono checks ko mel khaana chahiye.

### Edge cases jo hamare tests jaanchte hain

Akela `n = 0` aur das baar, `n = 1` se `n = 4` jahan har galat solution pehli baar fail hota hai, dohraaye targets, sabse bada target `n = 22` das baar (sabse zyada calls), aur 0 se 22 tak random targets.

### Interview follow-ups

- "Agar `n` 1000 tak ho to?" Jawab 64 bits se bada ho jaata hai, to interviewer use kisi number ke modulo me maangega. Usse bhi zaroori, seedha tree bahut hi bada hai. Har `ways(m)` ko pehli baar nikalte hi yaad rakho (`m` se jawab tak ek chhota map). Tab har `m` ek hi baar nikalta hai, aur time `O(n)` ho jaata hai. Ye idea tum agle stage me theek se padhoge.
- "Agar shots 1, 2 aur 3 hon to?" Teeno calls ko `n - 1`, `n - 2`, `n - 3` kar do. Dhaancha nahi badalta.
- "Sirf ginti nahi, saare kram print karo." Ab tak ke shots recursion me neeche bhejo aur `n == 0` leaf par print karo. Ab kaam kam se kam output jitna hai, to ye sirf chhote `n` ke liye chalta hai.
- "Agar kram maayne na rakhe to?" Tab `1 2` aur `2 1` ek hi hain. Ek aam hal hai har kram ke shots ko non-decreasing rakhna, to recursion ko ek doosra parameter milta hai: abhi allowed sabse chhota shot.

**Reflection se nayi seekh purane idea se judti hai: S2 me recursion calls ki ek seedhi chain thi; yahan har call teen calls karti hai, chain ek tree ban jaati hai, aur time us tree ka size hai. Chhote `n` ke liye tree draw karo aur calls ki ginti, jawab aur kharch sab tumhare saamne honge.**
