## Samasya

**`R`, `W` aur `B` patangon wali rassi ko pehle saare `R`, phir saare `W`, phir saare `B` me sort karo, statement ke theek ek-pass rules se, in place. Sorted rassi aur rules ke kiye swaps ki ginti print karo. Kisi jagah ka khud se swap chhod diya jaata hai aur gina nahi jaata.**

```text
Input        Output
8            RRRWWWBB
BWRRWBRW     5
```

Rules 8 steps karte hain (har patang ke liye ek) aur unme se 5 swaps hain. Rassi ke end me 3 `R`, 3 `W` aur 2 `B` hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal hai "swap theek-theek kya gina jaata hai?" Statement iska jawab theek rules se deta hai, to hamara kaam unhe follow karna hai, koi alag ginti banana nahi.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` letters ki ek string milti hai, sirf `R`, `W`, `B`.
- Aakhri kram hai **`R`, phir `W`, phir `B`**. Sirf ye hissa aasaan hai.
- Sorting ko teen markers `lo`, `mid`, `hi` ke saath **teen theek rules** follow karne hain.
- Hum swap tabhi ginte hain jab wo **do alag jagahon** ko badle. Jab dono jagah ek hi hon, to na swap na ginti, par markers phir bhi chalte hain.
- Hum string aur ginti print karte hain.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int flagSort(string& s) {
    // lo = 0, mid = 0, hi = n - 1, swaps = 0
    // while mid <= hi: look at s[mid] and apply its rule (skip a swap of a place with itself)
    // return swaps
}
```

Har line abhi nahi pata. Par ye pata hai ki ye `s` ko in place badalta hai aur ek ginti lautata hai.

### Input ke baare me sawaal

- Kya koi rang gayab ho sakta hai? **Haan.** Rassi poori ek hi rang ki ho sakti hai.
- Kya `n` 1 ho sakta hai? **Haan.**
- Rassi kitni lambi hai? **`2 · 10^5` patangon tak.**
- Kya aur letters hain? **Nahi**, sirf `R`, `W`, `B`.

### Output ke baare me sawaal

- Kya sorted string ek hi hai? **Haan.** Wo `R` hai jitni laal patangein utni baar, aur aise hi aage.
- Kya ginti ek hi hai? **Haan**, kyunki rules har step tay karte hain. Do alag sahi sorting tareeke alag-alag swaps kar sakte hain, isliye rules sawaal ka hissa hain.
- Ginti kitni badi ho sakti hai? Har step zyada se zyada ek swap karta hai, aur `n` steps hain, to **zyada se zyada `n`**. `int` kaafi hai.

> **Note:** "Jawab sorted string hai" is samasya ka sirf aadha hai. Doosri line jaanchti hai ki tum **yahi** algorithm chalate ho. Counting sort ya library sort pehli line sahi print karta hai aur doosri line ke liye uske paas koi imaandaar jawab nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
BWRRWBRW   ->  RRRWWWBB   5 swaps
```

**Kyun ye example?** Ye pehla sample hai. Isme teeno rang mile hue hain, bilkul aage ek `B` hai (to pehla rule blue wala lagta hai), aur ek `R` hai jo right end se `mid` par aata hai. Ise hum haath se chalayenge.

```text
RRWBB   ->  RRWBB   1 swap
```

**Kyun ye example?** Ye doosra sample hai. Rassi pehle se sorted hai. Dono `R` ko `lo == mid` milta hai, aur aakhri `B` ko `mid == hi`: na swap, na ginti. Par pehla `B` right end wale doosre `B` se swap hota hai. Wo do alag jagah hain, to ye gina jaata hai, bhale hi rassi nahi badalti. Ye tay kar deta hai ki swap kya hai.

```text
WBR   ->  RWB   2 swaps
```

**Kyun ye example?** `mid` wala `B`, `hi` wale `R` se swap hota hai. Ab `mid` par ek `R` hai. Agar blue swap ke baad hum `mid` aage badhate, to us `R` ko kabhi nahi dekhte. Ye chhoti si rassi sabse aam bug pakadti hai.

Hand run ke liye hum pehla sample lenge.

Kuch observations:

- Markers rassi ko chaar hisson me baantte hain. **Invariant**, har step se pehle sach:

```text
s[0 .. lo-1]     all R        (done)
s[lo .. mid-1]   all W        (done)
s[mid .. hi]     not seen yet
s[hi+1 .. n-1]   all B        (done)
```

- Shuru me `lo = mid = 0` aur `hi = n - 1`, to pehle teen hisse khaali hain aur sab kuch "abhi dekha nahi gaya" hai. Invariant sach hai.
- Har rule invariant ko sach rakhta hai (ye hum neeche jaanchenge), aur har step anadekhe hisse ko ek chhota karta hai. Jab wo khaali ho (`mid > hi`), to rassi R hissa, W hissa, B hissa hai: sorted.

### Brute force

Sabse seedha sahi program rules ko bilkul likhe hue jaisa, ek saadi string par chalata hai, aur har swap par string dobara banata hai:

```python
def swapped(t, i, j):
    i, j = min(i, j), max(i, j)
    return t[:i] + t[j] + t[i + 1:j] + t[i] + t[j + 1:]
```

(Ise sirf tab bulaya jaata hai jab `i != j`, jaisa statement kehta hai.) Har swap `n` lambaai ki nayi string banata hai, to uski keemat `O(n)` hai, aur `n` tak swaps ise `O(n^2)` bana dete hain: `2 · 10^5` patangon ke liye lagbhag `4 · 10^10` character copies. Bahut dheema, par chhoti rassiyon ke liye achha checker, kyunki ye shabdashah statement hai.

Kyun na bas "letters gino aur wapas likh do"? Wo counting sort hai. Wo `O(n)` me sort karta hai aur sahi string print karta hai. Par wo koi swap karta hi nahi, to doosri line ka jawab nahi de sakta. Statement **ek khaas** algorithm ke swaps poochhta hai, wahi jise lesson Dutch national flag pass kehta hai.

### Optimal

Rules ko characters ke array par in place chalao, har step me `O(1)` kaam.

- **`s[mid]` `R` hai:** agar `lo != mid`, to `s[lo]` aur `s[mid]` swap karo aur gino. Phir `lo++` aur `mid++`.
- **`s[mid]` `W` hai:** bas `mid++`.
- **`s[mid]` `B` hai:** agar `mid != hi`, to `s[mid]` aur `s[hi]` swap karo aur gino. Phir `hi--`. **`mid` wahin rehta hai.**

```python
def flag_sort(s):
    lo, mid, hi = 0, 0, len(s) - 1
    swaps = 0
    while mid <= hi:
        if s[mid] == "R":
            if lo != mid:
                s[lo], s[mid] = s[mid], s[lo]
                swaps += 1
            lo += 1
            mid += 1
        elif s[mid] == "W":
            mid += 1
        else:
            if mid != hi:
                s[mid], s[hi] = s[hi], s[mid]
                swaps += 1
            hi -= 1
    return swaps
```

Har rule invariant ko kyun bachata hai?

- **R rule.** `s[lo]` W hisse ka pehla letter hai, ya, agar W hissa khaali hai, to `lo == mid` aur `s[lo]` khud wo `R` hai. Swap ke baad `s[lo]` `R` hai (red hissa ek badhta hai), aur `s[mid]` wo `W` hai jo `lo` par tha (white hissa ek right khisakta hai). Dono markers chalte hain, aur hisse phir sahi hain. Jab `lo == mid`, to `R` pehle se `lo` par hai: swap kuch nahi badlega, to rule use chhod deta hai aur ginta nahi.
- **W rule.** `s[mid]` `W` hai, to wo bas white hisse me jud jaata hai.
- **B rule.** `B` jagah `hi` par jaata hai, jo blue hisse ki pehli jagah ban jaati hai. `hi` se aaya letter `mid` par girta hai, aur wo **abhi dekha nahi gaya**: wo kuch bhi ho sakta hai. To `mid` nahi hilna chahiye; agla step use dekhta hai. Jab `mid == hi`, to `B` pehle se `hi` par hai, to swap karne ko kuch nahi.

Theek `n` steps kyun? Har step ya to `mid` ko ek upar le jaata hai ya `hi` ko ek neeche. Gap `hi - mid + 1`, yaani anadekhe hisse ka size, `n` se shuru hota hai aur har step ek ghatta hai. Loop tab khatam hota hai jab wo 0 ho. To theek `n` steps hain, aur zyada se zyada `n` swaps.

Chalo pehle sample par haath se chalate hain, index 0 se. `s = BWRRWBRW`, `lo = 0`, `mid = 0`, `hi = 7`.

```text
step  lo mid hi  s[mid]  action           rope after   swaps
1     0  0   7   B       swap 0,7; hi=6   WWRRWBRB     1
2     0  0   6   W       mid=1            WWRRWBRB     1
3     0  1   6   W       mid=2            WWRRWBRB     1
4     0  2   6   R       swap 0,2         RWWRWBRB     2
5     1  3   6   R       swap 1,3         RRWWWBRB     3
6     2  4   6   W       mid=5            RRWWWBRB     3
7     2  5   6   B       swap 5,6; hi=5   RRWWWRBB     4
8     2  5   5   R       swap 2,5         RRRWWWBB     5
```

Step 8 ke baad `lo = 3`, `mid = 6`, `hi = 5`, to `mid > hi` aur loop ruk jaata hai. Rassi `RRRWWWBB` hai aur ginti 5, bilkul expected output. Aath patangein, aath steps.

Is sample me koi step chhoota nahi. Pehla `R` step 4 par aata hai, jab do `W` patangein pehle dekhi ja chuki hain, to `lo` (0) aur `mid` (2) alag hain. Dono `B` steps tab hote hain jab kam se kam do letters abhi anadekhe hain, to `mid` aur `hi` bhi alag hain. Yahan har `R` aur har `B` asli swap karta hai, isliye ginti 3 + 2 ke barabar hai.

Step 1 dekho. Jagah 0 wala `B`, jagah 7 wale `W` se swap hota hai, aur `mid` 0 par rehta hai. Step 2 phir us `W` ko dekhta hai. Step 7 dekho: jagah 5 wala `B`, jagah 6 wale `R` se swap hota hai, aur step 8 us `R` ko pakad kar red hisse me bhejta hai. "`mid` wahin rehta hai" ke bina wo `R` white hisse me chhoot jaata.

Ab doosra sample, `RRWBB`:

```text
step  lo mid hi  s[mid]  action           rope after   swaps
1     0  0   4   R       lo == mid, skip  RRWBB        0
2     1  1   4   R       lo == mid, skip  RRWBB        0
3     2  2   4   W       mid=3            RRWBB        0
4     2  3   4   B       swap 3,4; hi=3   RRWBB        1
5     2  3   3   B       mid == hi, skip  RRWBB        1
```

Rassi kabhi nahi badalti, aur ginti 1 hai. Steps 1, 2 aur 5 kisi jagah ka khud se swap karte, isliye chhod diye jaate hain. Step 4 do alag jagahon ko swap karta hai jin par ek hi letter hai: rassi waisi hi dikhti hai, par rule ne swap kiya, to ye gina jaata hai.

Ab galat mod. Har ek asli bug hai jo kuch tests paas kar leta hai.

**Galat mod 1: blue swap ke baad `mid` badhana.** Ye saaf dikhta hai: "har branch `mid` badhati hai, bas yahan `hi` bhi". `WBR` par: step 1 `W` dekhta hai, `mid = 1`. Step 2 `B` dekhta hai, jagah 1 aur 2 swap karke `WRB` banata hai, `hi = 1` karta hai aur galti se `mid = 2`. Ab `mid > hi`, loop khatam, aur rassi `WRB` **sorted nahi**: right end se aaya `R` kabhi dekha hi nahi gaya. **Seekh: swap ke baad poochho "jo letter abhi aaya, kya wo jaancha gaya?" `lo` se aaya ho to haan (wo `W` hai); `hi` se aaya ho to nahi.**

**Galat mod 2: self-swaps ginna.** Lesson ka code har `R` aur har `B` par bina jagah jaanche swap karta hai, aur learner har swap ke paas `swaps++` jod deta hai. Rassi sahi aati hai, par `RRWBB` par ye 1 ki jagah 4 print karta hai, aur sirf `R` wali rassi par 0 ki jagah `n`. Kisi aur samasya me ye theek definition hoti, par ye statement kisi jagah ka khud se swap chhod deta hai. **Seekh: jab samasya ginti ko theek rules se define kare, to wahi gino jo rules kehte hain, wo nahi jo tumhara pasandida code version kar deta hai.**

**Galat mod 3: counting sort.** Letters gino (3 R, 3 W, 2 B), `RRRWWWBB` likho. Pehli line sahi hai. Doosri line ke liye learner shayad "kitni jagah badli" print kare: pehle sample par wo 6 hai, 5 nahi. Doosre sample par 0 hai, 1 nahi. **Seekh: do sahi sorting tareeke alag-alag kaam kar sakte hain. Agar output ek algorithm ki khaasiyat hai, to wahi algorithm chalana padega.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya loop ki shart `mid <= hi` hai, `<=` ke saath? Haan: jab `mid == hi` ho, ek letter abhi anadekha hai.
- Kya `R` rule `lo` aur `mid` dono badhata hai? Haan.
- Kya `B` rule sirf `hi` badalta hai? Haan.
- Kya swap tabhi hota aur gina jaata hai jab dono jagah alag hon? Haan: `R` branch me `lo != mid`, `B` branch me `mid != hi`. Markers dono haalat me chalte hain.
- Kya string in place badalti hai, copy nahi? Haan: Java me `char[]`, C++ me `string&`, Python me list.

Python me strings badal nahi sakti, to hum string ko `list(data[1])` se list banate hain aur print ke liye wapas jodte hain. Java me `toCharArray()` use karte hain. C++ me `std::swap` ko `std::` prefix ke saath likhte hain, taaki saaf rahe kaunsa swap hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par step by step dekhte hain: teeno markers chalte hain, hisse badhte hain, aur har asli swap par counter badhta hai.

[[visual:flag-dry-run]]

### Time complexity kya hai?

Theek `n` steps, har ek `O(1)`. Time complexity `O(n)` hai: sabse lambi rassi ke liye `2 · 10^5` steps. String dobara banane wala brute force `O(n^2)` hai.

### Space complexity kya hai?

Teen markers aur ek counter: `O(1)` extra space. Rassi khud in place badalti hai.

### Dilchasp observations

- Har `R` ko R rule theek ek baar sambhalta hai, aur har `B` ko B rule theek ek baar. Anadekhe hisse ka `R` tab sambhala jaata hai jab `mid` us tak pahunche, ya jab B swap use `mid` par laaye; phir wo red hisse me baithta hai aur dobara kabhi nahi dekha jaata. `B` aur blue hisse ke liye bhi yahi sach hai. To ginti `#R + #B` minus chhode gaye self-swaps hai.
- Isse ek seema milti hai: ginti zyada se zyada `#R + #B` hai. Pehle sample par kuch nahi chhoota: 3 + 2 = 5. Doosre par 4 me se 3 chhoote: 4 − 3 = 1.
- Agar statement self-swaps bhi ginta, to jawab har kram ke liye theek `#R + #B` hota, aur ek counting pass bina algorithm ke jawab de deta. Self-swaps chhodna hi ginti ko rassi ke kram par nirbhar banata hai.
- `R` tabhi chhoota hai jab tak koi `W` dekha nahi gaya (tab `lo == mid`). `B` tabhi chhoota hai jab wo bilkul aakhri anadekha letter ho. To sirf-`R` 0 swaps deta hai, aur sirf-`B` `n - 1`.
- Ye pass quick sort ka three-way partition hai, pivot value `W` ke saath: `R` matlab "chhota", `W` matlab "barabar", `B` matlab "bada". Lesson ne ise bahut saari barabar keys par quick sort ko tez banane ke liye use kiya.
- Pass **stable nahi** hai: do `R` patangein apna kram badal sakti hain. Ek jaisi patangon me koi nahi bata sakta, par records ke saath ye maayne rakhta, jaise pichhli samasya me.

### Aam galtiyan

- Blue swap ke baad `mid++`: ek anadekha letter chhoot jaata hai, aur rassi unsorted reh sakti hai.
- `while (mid < hi)`: aakhri anadekha letter kabhi jaancha nahi jaata.
- Jagah barabar hone par bhi swap ginna.
- Blue rule me `s[mid]` ko `s[hi]` se swap karne ki jagah `s[lo]` ko `s[hi]` se swap karna.
- C++ me `using namespace std` ke saath apne function ka naam `swap` rakhna.
- Jo function string badalne wala hai usme string copy karna: C++ me `string& s` ki jagah `string s` ek copy sort karta hai.

### Brute force se testing

Brute force rules ko immutable string par chalata hai, to tez version se koi code share nahi karta. Dono ko bahut si chhoti random rassiyon par chalao, ek ya do rang wali rassiyon samet. Galat mod 1 `WBR` jaisi rassiyon par dikhta hai; galat mod 2 har us rassi par jo `R` se shuru ho. Ye bhi jaancho ki ginti kabhi `#R + #B` paar na kare: ye teesra, alag check hai.

### Edge cases jo hamare tests jaanchte hain

Har rang ki ek patang, sirf `W` (zero swaps), sirf `R` (har swap khud se hota, to 0) aur sirf `B` (`n - 1` swaps), `WBR` blocks dohraye hue, pehle se sorted rassi, poori ulti rassi, bina `W` ke mile `R` aur `B`, aur `2 · 10^5` patangon ki rassiyan.

### Interview follow-ups

- "Kam swaps me karo." Hamare rules pehle se self-swaps chhodte hain. Alag jagahon par do barabar letters ke swaps (ek `B` ka `B` se) bhi chhode ja sakte hain, pehle `hi` ko `B` letters ke paar le jaakar; wo alag ginti hai, to optimise karne se pehle definition par sehmat ho jao.
- "Chaar rang." Three-way partition wala ek pass seedha nahi badhta; do passes karo, ya agar stability aur swaps maayne nahi rakhte to gin kar likh do.
- "0, 1, 2 ka array sort karo." Wahi pass, `R`, `W`, `B` ki jagah 0, 1, 2.
- "Value `x` ke aas-paas in place partition karo." "is `R`" ko `< x` se aur "is `W`" ko `== x` se badlo: ye three-way quick sort ka partition step hai.

**Reflection naye idea ko purane se jodta hai: teen markers chaar hisson wala ek loop invariant hain, aur ekmatra baareek line, "blue swap ke baad `mid` wahin rehta hai", invariant hi tumhe bata raha hai ki `hi` se aaya letter abhi anadekha hai.**
