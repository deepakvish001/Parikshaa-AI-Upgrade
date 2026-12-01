## Samasya

**`n` lots ke wo non-empty picks gino jinka kul daam `s` band khidki `L ≤ s ≤ R` me hai. `t` orders ka jawab do.**

```text
Input              Output
2                  2
2 0 150            1
100 60
1 5 5
5
```

Pehle order me picks `[60]`, `[100]` aur `[100, 60]` ke daam 60, 100 aur 160 hain. Inme se do `[0, 150]` ke andar hain. Kuch na lene ka daam 0 hai, jo bhi khidki ke andar hai, par order me kam se kam ek lot chahiye. Doosre order me akele lot ka daam theek `R = 5` hai, aur khidki ke sire gine jaate hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal sabse zaroori hain: "kya khaali pick ginti me hai?" (**Nahi.**) aur "kya khidki ke sire shaamil hain?" (**Haan, dono.**). Dono code me ek-ek character hain, aur andaaza lagaya to dono ek-ek galat jawab hain.

Chalo statement ko uske **key hisson** me todte hain:

- **`n` lots** hain, number `0` se, har ek ka **daam 1 se `10^9`** tak.
- Pick lots ka ek **subset** hai, to `2^n` picks hain, aur **`2^n − 1` non-empty**.
- Hum **ginte** hain, list nahi banate. Har order ka jawab ek number hai.
- Khidki **band** hai: `L ≤ s ≤ R`. `L` ya `R` ke barabar total ginti me hai.
- **Khaali pick kabhi nahi gina jaata**. Ye zaroori hai: jab `L = 0` ho to uska total `0` khidki ke andar hai, to seedhi ginti ek zyada aati hai.
- Totals `20 × 10^9 = 2 · 10^10` tak jaate hain, jo `2^31 − 1 = 2147483647` se bahut upar hai. Total **64-bit number** hona chahiye.
- `countWindow` **recursive** hona chahiye, har lot ke liye do calls: skip aur take.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long countWindow(const vector<long long>& prices, int i, long long total, long long low, long long high) {
    // base case: i == n, the pick is finished: 1 if low <= total <= high, else 0
    // recursive case: count with lot i skipped + count with lot i taken
}
```

Har line abhi nahi pata. Par ye pata hai ki ye kya leta hai (agla lot jiska faisla karna hai aur ab tak ka total) aur kya lautata hai (ek ginti).

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab ek non-empty pick hai.
- `n` kitna bada hai? **Zyada se zyada 20**, to ek order me zyada se zyada 1048575 non-empty picks.
- Kya daam dohra sakte hain? **Haan.** Barabar lots phir bhi alag lots hain.
- Kya koi daam 0 ho sakta hai? **Nahi.** Har daam kam se kam 1 hai. Ise yaad rakho: aage ye kaam aayega.
- Kya `L` 0 ho sakta hai? **Haan.** Kya `L` `R` ke barabar ho sakta hai? **Haan**, tab khidki ek point hai.
- Kitne orders? **Zyada se zyada 5**, aur ek input par `2^n` ka jod zyada se zyada `2^21` hai.

> **Note:** "Kya daam 0 ho sakta hai?" jaise chhote sawaal bekaar lagte hain, par yahan jawab tay karta hai ki khaali pick ko hum kaise hatayenge. Ek jawab badla to program badal jaata hai.

### Output ke baare me sawaal

- Har order ka ek number? **Haan.**
- Jawab kitna bada hai? Zyada se zyada `2^20 − 1 = 1048575`. Wo `int` me aa jaata hai, par **totals** nahi aate.
- Kya jawab 0 ho sakta hai? **Haan**, jaise jab `R` sabse saste lot se neeche ho.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
n = 1, price 7, L = 0, R = 0
picks: [] total 0 (not allowed), [7] total 7 (outside)
answer 0
```

**Kyun ye example?** Ye sabse chhota case hai aur ek jaal bhi. Khidki ke andar akela total khaali pick ka hai, jo gina nahi jaata, to jawab 0 hai, 1 nahi.

```text
n = 2, prices 100 60, L = 0, R = 150
[]          total 0     inside, but empty
[60]        total 60    inside
[100]       total 100   inside
[100, 60]   total 160   outside
answer 2
```

**Kyun ye example?** Ye pehle sample ka pehla order hai. Isme ek pick andar hai, ek bahar, aur khaali pick khidki ke andar, to ye "kam se kam ek lot" wala niyam jaanchta hai.

```text
n = 4, prices 1000000000 999999999 1000000000 2, L = 2000000000, R = 3000000000
lots 0 + 2          2000000000   equal to L: inside
lots 0 + 1 + 2      2999999999   inside
lots 0 + 1 + 3      2000000001   inside
lots 0 + 2 + 3      2000000002   inside
lots 1 + 2 + 3      2000000001   inside
lots 0 + 1          1999999999   just below L
lots 0 + 1 + 2 + 3  3000000001   just above R
answer 5
```

**Kyun ye example?** Ye doosra sample hai. Totals `2^31` paar karte hain, to ye `int` total ko pakadta hai. Isme ek total `L` ke barabar hai aur do totals khidki se ek kadam bahar, to ye dono sire jaanchta hai.

Haath se chalaane aur dry run ke liye hum pehla sample lenge: wo chhota hai, aur khaali pick aur dono tarah ki leaves dikhata hai.

Kuch observations:

- `2^n` picks hain, `n` skip/take faislon ki har list ka ek.
- Hume pick ka sirf **total** chahiye, pick khud nahi. To hum total ko ek number ki tarah saath le ja sakte hain aur kabhi list nahi banani padti.
- Kyunki har daam kam se kam 1 hai, kam se kam ek lot wale pick ka total kam se kam 1 hai. To **khaali pick hi akela pick hai jiska total 0 hai**.
- Pick ka total kisi bhi `int` se bada ho sakta hai. 3 daamon ka jod hi `2^31 − 1` paar kar sakta hai.

### Brute force

Har subset ek bitmask hai. `m` ko **1** se `2^n − 1` tak chalao (1 se shuru karna khaali pick, mask 0, ko chhod deta hai), set bits ke daam jodo, aur khidki jaancho.

Chalo pehle order par haath se chalaate hain, daam `100, 60`, `m = 1` se:

```text
m = 1 = 01   bit 0 set: lot 0       total 100   100 <= 150, inside    ways = 1
m = 2 = 10   bit 1 set: lot 1       total 60    inside                ways = 2
m = 3 = 11   lots 0 and 1           total 160   160 > 150, outside    ways = 2
answer 2
```

```python
ways = 0
for m in range(1, 1 << n):
    s = sum(prices[i] for i in range(n) if m >> i & 1)
    if low <= s <= high:
        ways += 1
```

Ye hamara `brute.py` hai. Ye sahi hai, aur mask loop khaali pick ko kabhi dekhta hi nahi. Par har mask `n` bits ko shuru se jodta hai, to ye `O(2^n · n)` kaam karta hai: `n = 20` wale ek order ke liye lagbhag 20 million kadam, jo Python me dheema hai. Recursion kaam dobara use kar sakta hai: pick ka total uske parent pick ka total jama zyada se zyada ek daam hai.

### Optimal

Chalo **leap of faith** lagaate hain. Hum ek vaada karte hain:

> `countWindow(i, total)` lautata hai ki lots `i` se `n − 1` tak ka faisla kitne tareekon se aisa ho ki `total` jama li gayi daam `[low, high]` me aaye.

Is vaade ke saath function do lines ka hai:

- **Base case:** `i == n`. Pick poora ho gaya aur uska daam `total` hai. `1` lautao agar `low <= total <= high`, warna `0`.
- **Recursive case:** lot `i` skip: `countWindow(i + 1, total)`. Lot `i` take: `countWindow(i + 1, total + prices[i])`. Jod lautao.

```python
def count_window(prices, i, total, low, high):
    if i == len(prices):
        return 1 if low <= total <= high else 0
    skip = count_window(prices, i + 1, total, low, high)
    take = count_window(prices, i + 1, total + prices[i], low, high)
    return skip + take
```

Yahan koi list nahi aur undo karne ko kuch nahi: `total` ek number hai jo by value jaata hai, to skip call aur take call dono ko apni copy milti hai. Har call `O(1)` kaam karti hai.

Call `countWindow(0, 0)` khidki me **har** pick ginti hai, khaali bhi. Ab observation use karo: khaali pick hi total 0 wala akela pick hai, aur 0 khidki ke andar tabhi hai jab `L == 0` (kyunki `L ≤ R` aur `R ≥ 0`). To:

```python
ways = count_window(prices, 0, 0, low, high)
if low == 0:
    ways -= 1
```

Chhoti calls par bharosa kyun? `i` wali call me `n − i` lots bache hain, aur uski dono calls me ek kam. `n − i` levels ke baad hum `i == n` par pahunchte hain, jahan jawab ek akela comparison hai aur pakka sahi. Agar vaada `i + 1` ke liye sach hai, to `i` ki ginti lot `i` bahar wali ginti jama lot `i` andar wali ginti hai, aur har pick dono groups me se theek ek me hai. Ye induction hai.

#### Pehle order ka recursion tree

Har node ek call `f(i, total)` hai aur dikhata hai ki wo kya lautata hai.

```text
                          f(0, 0) = 3
               skip 100 /            \ take 100
              f(1, 0) = 2           f(1, 100) = 1
       skip 60 /     \ take 60    skip 60 /      \ take 60
     f(2, 0)       f(2, 60)      f(2, 100)      f(2, 160)
     0 in [0,150]  60 in         100 in         160 > 150
     returns 1     returns 1     returns 1      returns 0
```

Sabse upar ki call 3 lautati hai. Sabse baayin leaf khaali pick hai (usne dono lots skip kiye), to main 1 ghatata hai aur 2 print karta hai. Tree me 4 leaves aur 7 calls hain; `n` lots ke liye `2^n` leaves aur `2^(n+1) − 1` calls, aur gehraai `n + 1` calls.

#### Stack frames, kadam dar kadam

```text
f(0, total=0)        skip lot 0: call f(1, 0)
  f(1, total=0)        skip lot 1: call f(2, 0)
    f(2, 0)              leaf: 0 <= 0 <= 150, returns 1
  f(1)                 skip = 1; take lot 1: call f(2, 60)
    f(2, 60)             leaf: inside, returns 1
  f(1)                 take = 1; returns 1 + 1 = 2
f(0)                 skip = 2; take lot 0: call f(1, 100)
  f(1, total=100)      skip lot 1: call f(2, 100)
    f(2, 100)            leaf: inside, returns 1
  f(1)                 skip = 1; take lot 1: call f(2, 160)
    f(2, 160)            leaf: 160 > 150, returns 0
  f(1)                 take = 0; returns 1 + 0 = 1
f(0)                 take = 1; returns 2 + 1 = 3
main                 low == 0, so ways = 3 - 1 = 2
```

Ek saath stack par zyada se zyada 3 frames hain. `n = 20` ke liye ye 21 frames hain, har jagah surakshit.

#### Doosre sample ko vaade se jaancho

Chalo doosre sample par calls ko follow karne ki jagah unpar bharosa karte hain. Sabse upar ki call lot 0 (daam `1000000000`) par bant-ti hai.

- **Skip** wali taraf sirf lots 1, 2 aur 3 ke picks ginti hai. Unka sabse bada total `999999999 + 1000000000 + 2 = 2000000001` hai, khidki ke andar; in teen lots ka har doosra pick `2000000000` se neeche hai. To skip wali taraf 1 lautati hai.
- **Take** wali taraf `total = 1000000000` se shuru hoti hai aur lots 1, 2 aur 3 ke wo picks ginti hai jinke daam ka jod `1000000000` aur `2000000000` ke beech ho. Akela lot 3 sirf 2 jodta hai, bahut kam, aur teeno lots `2000000001` jodte hain, ek zyada. Achhe picks hain lot 2 (`2000000000`), lots 1 aur 2 (`2999999999`), lots 1 aur 3 (`2000000001`) aur lots 2 aur 3 (`2000000002`). To take wali taraf 4 lautati hai.

Sabse upar ki call `1 + 4 = 5` lautati hai, aur kyunki `L > 0` hai, kuch nahi ghatta. Jawab expected output se milta hai, aur hume sirf ek level ke baare me sochna pada.

#### Total saath le jaana sasta kyun hai

Brute force me mask `m` aur mask `m + 1` lagbhag saare lots share kar sakte hain, par har ek apne daam phir shunya se jodta hai. Recursion me bachche ko parent ka `total` muft milta hai aur wo zyada se zyada ek daam jodta hai. Har daam tree ke har edge par ek baar juda, phir kabhi nahi. `O(2^n · n)` aur `O(2^n)` ka poora farq yahi hai.

#### Ek galat raasta jo dekhne laayak hai

Tree ki ginti itni saaf hai ki use seedhe print karne ka mann karta hai:

```python
out.append(str(count_window(prices, 0, 0, low, high)))
```

Pehle order par ye 2 ki jagah 3 print karta hai, aur `n = 1, price 7, L = 0, R = 0` par 0 ki jagah 1. `L > 0` wala har test phir bhi pass hota hai, isiliye ye bug aasani se chhoot jaata hai. **Seekh: pick-ya-skip tree me hamesha "kuch nahi lo" wali leaf hoti hai. Jab bhi use use karo, poochho ki kya wo leaf allowed hai.**

Khaali pick hatane ka ek aur tareeka hai ek doosra argument saath le jaana, `taken`, yaani liye gaye lots ki ginti, aur leaf par `taken > 0` jaanchna. Ye kisi bhi daam ke liye chalta hai. Hamara ghatana chhota hai, par ye **daam kam se kam 1 hone par tika hai**. Agar koi daam 0 ho sakta, to sirf zero daam wale lots ke picks ka total bhi 0 hota, aur 1 ghatana kaafi nahi rehta.

Doosra galat raasta khidki ka test hai. `low <= total && total < high` maasoom lagta hai, par wo har us pick ko chhod deta hai jiska daam theek `R` hai. Pehle sample ke doosre order me akele pick ka daam theek 5 hai aur jawab 1 se 0 ho jaata hai. **Seekh: "kam se kam" aur "zyada se zyada" zor se bolo aur dono ke liye `<=` likho.**

Teesra galat raasta type ka hai. Har daam `int` me aata hai, to log `int total` likhte hain. Doosra sample lo: `1000000000 + 999999999 + 1000000000 = 2999999999`. 32-bit `int` me ye ghoom kar `2999999999 − 4294967296 = −1294967297` ban jaata hai, jo `L` se neeche hai, to khidki ke andar ka ek pick kho jaata hai aur program 5 ki jagah 4 print karta hai. **Seekh: jod ka type sabse bade jod se tay hota hai, sabse bade item se nahi.**

## Code likho

Agar examples aur plan taiyaar hain, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case `i == n` hai, jahan poore pick ka faisla ho gaya? Haan.
- Kya khidki ka test `low <= total && total <= high` hai, dono taraf `<=`? Haan.
- Kya `total` 64-bit number hai (C++ aur C me `long long`, Java me `long`), aur `L` aur `R` bhi, jo `2 · 10^10` tak jaate hain? Haan. Python me bade integers hain aur JavaScript ke numbers `2^53` tak exact hain, `2 · 10^10` se bahut upar.
- Kya hum `L == 0` par 1 ghatate hain, aur sirf tabhi? Haan.
- Kya recursion ki gehraai surakshit hai? `n + 1 ≤ 21` frames.
- Kya kul kaam theek hai? `2^n` ka jod zyada se zyada `2^21` hai, to ek input ke saare trees me milakar lagbhag 4.2 million calls hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Pehle order me leaves 1, 1, 1 aur 0 lautati hain, andar ki calls unhe jod kar 3 banati hain, aur main khaali pick hatata hai. Doosre order me ek lot hai aur wo 1 lautata hai.

[[visual:window-dry-run]]

### Time complexity kya hai?

Ek order `2^(n+1) − 1` calls karta hai aur har call `O(1)` kaam karti hai (ek jod, ek comparison), to time har order ka `O(2^n)` hai. Ye brute force se behtar hai, jo `O(2^n · n)` hai, kyunki chalta hua total saare `n` daam dobara jodne ki jagah parent ka jod use karta hai. Ek input par `2^n` ka jod zyada se zyada `2^21` hai, to poori Time complexity lagbhag 4.2 million calls hai: Python me bhi ek second se bahut kam.

### Space complexity kya hai?

Sirf call stack: zyada se zyada `n + 1` frames, to `O(n)`. Na lots ki list, na output ki list, na totals ka array.

### Dilchasp observations

- Jab hum sirf ginte hain, to **pick khud nahi chahiye**, sirf uska total. Total ko argument banakar le jaane se saara backtracking ka kaam hat jaata hai.
- Skip aur take calls **swatantra** hain: koi bhi doosre ki padhi hui cheez nahi badalti. Isiliye yahan undo nahi chahiye, shared list ke ulat.
- `[0, R]` ka jawab ghata `[0, L − 1]` ka jawab `[L, R]` ka jawab deta hai. "Zyada se zyada X" do baar ginna khidki sambhalne ka ek aur tareeka hai.
- Saare daam 1 hon to theek `k` total wale picks ki ginti `C(n, k)` hai. `n = 20` aur `L = R = 10` wala hamara boundary test `C(20, 10) = 184756` jaanchta hai.

### Aam galtiyan

- `L = 0` par khaali pick ginna.
- Khidki ke ek sire ke liye `<` lena.
- Total, `L` ya `R` ko 32-bit `int` me rakhna.
- Hamesha 1 ghatana, `L > 0` par bhi: tab jawab ek kam aata hai.
- Har leaf par sirf jodne ke liye subset ki list banana: sahi, par bahut dheema.
- Java me `L` aur `R` ko `nextInt()` se padhna: wo `2^31` paar kar sakte hain, to padhna hi fail ho jaata hai.

### Hamare tests kaunse edge cases jaanchte hain

`L = R = 0` (jawab 0), dono siron ke barabar ek lot, sabse saste lot se neeche khidki, ek point ki khidki jise sirf poora pick chhoota hai, `R = 2^32` (jahan 32-bit total ghoom kar theek 0 ban jaata hai), `2^31` aur `2 · 10^10` ke beech ke totals, barabar daam, `n = 20` jisme har pick andar hai (1048575), aur paanch orders jinke `2^n` jud kar `2^21` bante hain.

### Interview follow-ups

- "`n` 40 hai." `2^40` bahut zyada leaves hain. Lots ko 20 lots wale do hisson me baanto, har hisse ke totals ki list banao, ek list sort karo, aur doosre hisse ke har total ke liye do binary searches se khidki me partners gino. Ye **meet in the middle** hai, is chapter me aage.
- "Ek fit hone wala pick print karo, aur ruk jao." Boolean lautao aur pehli true leaf par ruk jao, jaise lesson ne sum `k` ke liye dikhaya.
- "Daam positive hain aur `R` chhota hai." Jaise hi `total > R` ho branch rok do: uske neeche kuch bhi khidki me wapas nahi aa sakta. Ye **pruning** hai.
- "Daam 0 ya negative ho sakte hain." 1 ghatane ki jagah `taken` ginti saath le jao, aur `total > R` par prune mat karo.
- "Wahi lots, par hazaar alag khidkiyan." Tree hazaar baar mat chalao. Leaves par saare `2^n` totals ek baar jama karo, sort karo, aur har khidki ka jawab do binary searches se do: pehla total `≥ L` aur pehla total `> R`. Ye pichhle stages ki binary search ko ek nayi jagah use karta hai.

**Reflection ek naye idea ko purane se jodta hai: pichhli samasya ne pick-ya-skip tree ki har leaf list ki thi; ye sirf leaves ginti hai, to ek akela number shared list ki jagah le leta hai, aur purana leap of faith, "bachchon ki ginti jodo", baaki kaam kar deta hai.**
