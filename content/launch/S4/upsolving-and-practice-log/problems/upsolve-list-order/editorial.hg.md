## Samasya

**`t` contests me se har ek ke liye, har problem `A`, `B`, `C`, ... ki difficulty aur ye ki tumne use solve kiya ya nahi diya hai; maan lo `hard` tumhari solve ki hui sabse badi difficulty hai. Upsolve list print karo: har wo unsolved problem jiski difficulty zyada se zyada `hard` hai, aur `hard` ke upar ke 2 sabse aasaan unsolved problems (tie par pehla letter), sab difficulty aur phir letter ke order me, ya `none` agar list khaali hai.**

```
Input:
2
7
800 1200 1000 1500 1500 1900 1700
1010100
3
900 1100 1300
000

Output:
B D G F
A B
```

Contest 1 me tumne A (800), C (1000) aur E (1500) solve kiye, to `hard = 1500`. B (1200) aur D (1500) unsolved hain aur E se mushkil nahi: inke liye tumhare paas skill thi, to ye list me hain. 1500 ke upar unsolved problems G (1700) aur F (1900) hain, theek 2, to dono jude. Difficulty order me list `B D G F` hai. Contest 2 me tumne kuch solve nahi kiya, to list 2 sabse aasaan problems hai, A aur B.

Ye chapter ki upsolving wali aadat hai, ek niyam ki tarah likhi hui. Contest ke baad sabse saste rating points wo problems hain jo tum pehle hi solve kar sakte the: unme aksar koi misread ya edge case chhupa hota hai. Unke baad apne best se 1 ya 2 kadam aage jaao, usse zyada nahi. Contest ka baaki hissa kisi aur mahine tak ruk sakta hai.

## Samasya samjho

Turant code par mat koodo. Niyam ke kai hisse hain, aur har hisse ki ek seema hai. Chalo ise dheere padhte hain.

- **`hard` ek difficulty hai, letter nahi.** Ye tumhare solve kiye problems me sabse badi difficulty hai. Contests aam taur par A se mushkil hote jaate hain, par hamesha nahi: statement kehta hai ki mushkil problem pehle aa sakta hai. To `hard` solved problems par ek maximum hai, wo jahan bhi hon.
- **Part 1: har wo unsolved problem jiski difficulty zyada se zyada `hard` hai.** "Zyada se zyada" me wo problems bhi aate hain jo theek tumhare best jitne mushkil hain. Agar tumne ek 1500 solve kiya, to doosra unsolved 1500 pahunch me hai.
- **Part 2: `hard` ke upar ke 2 sabse aasaan unsolved problems.** "Upar" ka matlab strictly bada. Barabar difficulty par pehla letter pehle liya jaata hai. Agar `hard` ke upar sirf 1 ya 0 problems hain, to jitne hain utne lete hain.
- **Agar tumne kuch solve nahi kiya,** to koi `hard` nahi. Part 1 khaali hai, aur part 2 bas contest ke 2 sabse aasaan problems hai.
- **Output order difficulty, phir letter hai,** poori list ke liye. Letter order nahi, aur "part 1, phir part 2" alag blocks ki tarah bhi nahi, halaanki hum dekhenge ki ye 2 order ek hi hain.
- **Khaali list `none` print karti hai.** Ye theek tab hota hai jab har problem solve ho.
- **`t` contests hain,** har ek alag. Ek se doosre me kuch nahi jaata.

Hal ka dhaancha, hal jaanne se pehle:

```
for each contest: hard = max solved difficulty -> take the unsolved ones <= hard -> take the 2 easiest unsolved ones > hard -> print in (difficulty, letter) order, or "none"
```

> **Note:** "Zyada se zyada", "upar", "2 sabse aasaan" aur "tie par" wale niyam ki 4 seemaayein hain. Code se pehle har ek ke liye 1 chhota example banao: `hard` ke barabar problem, upar theek 2, upar 2 se kam, aur doosri jagah ke liye tie. Hamare edge tests theek yahi hain.

### Input ke baare me sawaal

- Kitne contests? **1 se 4000 tak.**
- Har contest me kitne problems? **1 se 26 tak,** to letters `A` se `Z` kaafi hain.
- Difficulty kitni badi? **800 se 3500 tak.** Letter se sorted nahi, aur barabar values allowed hain.
- "Solved" kaise diya hai? **`n` characters `0` ya `1` ki string ki tarah,** letter `i` ke liye character `i`.
- Kya har problem solve ho sakta hai? **Haan,** aur tab jawab `none` hai. Kya ek bhi solve na ho? **Haan,** aur tab `hard` maujood nahi.

### Output ke baare me sawaal

- Kitni lines? **Theek `t`,** har contest ki 1.
- Ek line kitni lambi ho sakti hai? **25 letters tak:** sirf 1 problem solve karo jo sabse mushkil ho, aur baaki har problem part 1 me hai.
- Kya kai output sahi ho sakte hain? **Nahi.** `(difficulty, letter)` ek strict order hai, kyunki letters alag hain.

Har jawab code ki ek detail hai: ek maximum, ek `<=`, ek counter jo 2 par rukta hai, sort key, `none` line aur contests par loop.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se nikaalte hain.

**Example 1:** upar wale 2 contests → `B D G F` aur `A B`.

**Kyun ye example?** Contest 1 me ek unsolved problem theek `hard` jitna mushkil hai (D, 1500), uske upar theek 2 problems hain, aur wo 2 ulte letter order me hain (G, F se aasaan hai), to output order saaf taur par letter order nahi. Contest 2 me kuch solve nahi hua. Niyam ki har seema use hoti hai sivaay doosri jagah ke tie ke, jo Example 3 dhakta hai.

**Example 2:** difficulties `1800 1000 1200 1500 1600 1700 2500` aur solved `1011000` wala contest, phir ek contest jisme sab solve hai → `B E F G` aur `none`.

**Kyun ye example?** Tumne A (1800), C (1200) aur D (1500) solve kiye. Aakhri solved letter D hai, par sabse mushkil A hai. `hard = 1800` ke saath B, E aur F sab part 1 hain aur upar sirf G hai. Jo program D ke 1500 ko `hard` maanta hai, wo E aur F ko part 2 me rakhega aur G kho dega. Doosra contest `none` check karta hai.

**Example 3:** difficulties `1000 1400 1400 1400 1200`, solved `10000` → `E B`.

**Kyun ye example?** `hard = 1000` ke upar E (1200) pehla hai. Doosri jagah ke liye B, C aur D 1400 par tie hain, aur sabse pehla letter, B, jeet ta hai. Output E se shuru hota hai, ek baad ka letter, kyunki wo aasaan hai.

Chalo Example 1 ke contest 1 par index 0 se shuru karte hain aur niyam haath se lagaate hain:

- A: 800, solved. `hard = 800`.
- B: 1200, unsolved.
- C: 1000, solved. `hard = 1000`.
- D: 1500, unsolved.
- E: 1500, solved. `hard = 1500`.
- F: 1900, unsolved.
- G: 1700, unsolved.

`hard = 1500`. Unsolved: B 1200, D 1500, F 1900, G 1700. Part 1: B aur D (dono ≤ 1500). Part 2: 1500 ke upar F aur G hain; 2 sabse aasaan G (1700), phir F (1900) hain. Difficulty order me list: B (1200), D (1500), G (1700), F (1900).

Observations:

- **`hard` 1 number hai, 1 pass me milta hai.** Baad ka har faisla isse ek comparison hai.
- **List me sirf unsolved problems aate hain.** Solved problems sirf `hard` ke zariye maayne rakhte hain.
- **Part 1 ka har problem part 2 ke har problem se aasaan ya barabar hai,** kyunki part 1 `≤ hard` hai aur part 2 `> hard`. To "part 1 sorted, phir part 2 sorted" wahi hai jo "sab sorted".
- **Part 2 sorted order me "`hard` ke upar ke pehle 2" hai.** To agar hum unsolved problems ko `(difficulty, letter)` order me chalein, to dono parts 1 walk se nikal aate hain.

### Brute force

Seedha tareeka statement ko vaakya dar vaakya follow karta hai.

```
for each contest:
    hard = max difficulty over solved problems (none if nothing solved)
    chosen = every unsolved problem with d <= hard            // part 1
    repeat 2 times:                                          // part 2
        best = the unsolved, not chosen problem with d > hard
               and the smallest d (earliest letter on a tie)
        if best exists: add it to chosen
    order chosen by (d, letter) with a selection sort
    print the letters, or "none"
```

Ye hamara `brute.py` hai, aur ye saaf taur par sahi hai, kyunki har line niyam ka ek vaakya hai.

Ye kitna slow hai? Har contest me part 2 ke 2 scans `2n` steps hain, aur `n` letters tak ka selection sort `n^2` steps tak. `n = 26` ke saath ye 750 steps se kam hai, aur 4000 contests par lagbhag **2.7 · 10^6 steps**. Ye tez hai. Kai simulation problems ki tarah, yahan mushkil hissa speed nahi balki har seema sahi karna hai, aur brute force ek theek hal hai. Hum phir bhi ek saaf hal likhenge, kyunki walk wala idea chhota hai aur bug ke liye kam jagah chhodta hai.

### Optimal

Observations use karo: unsolved problems ko ek baar `(difficulty, letter)` se sort karo, phir unhe usi order me 1 counter ke saath chalo.

```
hard = -1
for i in 0..n-1: if solved[i] and d[i] > hard: hard = d[i]
rest = the unsolved problems as pairs (d[i], i), sorted
above = 0
for (di, i) in rest:
    if di <= hard: take i                    // part 1
    else if above < 2: take i; above += 1    // part 2
print the taken letters in the order taken, or "none"
```

Kuch solve na hone par `hard = -1` kyun? Har difficulty kam se kam 800 hai, to koi problem `≤ -1` nahi: part 1 khaali hai, aur walk ke pehle 2 problems part 2 me jaate hain. "Kuch solve nahi" wale case ko alag branch nahi chahiye.

Chalo ise Example 1 ke contest 1 par chalaate hain. `hard` 800, 1000, 1500 banta hai. Unsolved pairs `(1200, B)`, `(1500, D)`, `(1900, F)`, `(1700, G)` hain, aur sorted: `(1200, B)`, `(1500, D)`, `(1700, G)`, `(1900, F)`.

- B: 1200 ≤ 1500. Lo. List: B.
- D: 1500 ≤ 1500. Lo. List: B D.
- G: 1700 > 1500, `above = 0 < 2`. Lo, `above = 1`. List: B D G.
- F: 1900 > 1500, `above = 1 < 2`. Lo, `above = 2`. List: B D G F.

Contest 2: `hard = -1`. Sorted unsolved: A 900, B 1100, C 1300. A aur B part 2 me jaate hain, phir `above = 2` C ko rok deta hai. List: A B.

Example 3: `hard = 1000`. Sorted unsolved: E 1200, B 1400, C 1400, D 1400. E aur B liye jaate hain, C aur D nahi. 1400 par tie sort ki doosri key, letter, se tootta hai.

**Ye sahi kyun hai?** Pehle pass ke baad `hard` sabse badi solved difficulty hai, ya -1. Walk har unsolved problem ko `(difficulty, letter)` order me dekhta hai. Ye `≤ hard` difficulty wale sab leta hai, jo part 1 hai. `hard` ke upar walon me ye pehle 2 leta hai jo milte hain, jo is order me 2 sabse aasaan hain, tie letter se: part 2. Aur kyunki walk sorted order me hai, liye gaye problems pehle se print order me hain.

Ab lalchaane wale galat raaste. Har ek asli galti hai, aur har ek ki mistake log me jagah hai.

Pehla galat raasta hai `di <= hard` ki jagah `di < hard`. "Tumhare sabse mushkil solved se aasaan" sahi lagta hai. **Lekin ye galat jawab deta hai!** Contest 1 me D (1500) tab part 1 nahi rehta. Walk use `hard` ke upar ka pehla problem maanta hai, `above = 1` ke saath leta hai, G ko `above = 2` ke saath leta hai, aur F gira deta hai. Ye `B D G F` ki jagah `B D G` print karta hai. List lagbhag sahi dikhti hai, isi wajah se aisa bug bach jaata hai: 1 letter gaayab hai, sirf tab jab 2 problems sabse mushkil difficulty share karte hain. Log me: **edge case**.

Doosra galat raasta hai chune gaye letters ko letter order me print karna, shayad isliye ki problems letter order me padhe gaye, ya isliye ki letters ki sorted list "saaf" dikhti hai. Contest 1 tab `B D F G` print karta hai. Statement ne difficulty order maanga tha, aur G (1700), F (1900) se aasaan hai. Log me: **misread**.

Teesra galat raasta hai `hard` ko **aakhri** solved letter ki difficulty banana, har solved `i` ke liye `hard = d[i]` likh kar, bina `d[i] > hard` check ke. Ye natural lagta hai kyunki zyaadatar contests me jo aakhri letter tum solve karte ho wahi sabse mushkil hota hai. Example 2 ise tod deta hai: aakhri solved letter D (1500) hai, par A (1800) zyada mushkil hai. `hard = 1500` ke saath program `B E F G` ki jagah `B E F` print karta hai. Log me: **misread**, kyunki statement ne "sabse badi difficulty" kaha tha, "aakhri letter" nahi.

> **Note:** 1 input me `t` test cases ke saath, contest ko describe karne wala har variable har contest ki shuruaat me dobara set hona chahiye: `hard`, `above`, list. Poore contest ko 1 function me daalna, jo har contest ke liye ek baar bulaaya jaaye, ise apne aap kar deta hai: uske local variables har baar naye shuru hote hain.

**C++: har contest ke liye 1 function, sort ke liye pairs.**

```cpp
string solveOne(int n, const vector<int>& d, const string& s) {
    int hard = -1;
    for (int i = 0; i < n; i++)
        if (s[i] == '1' && d[i] > hard) hard = d[i];
    vector<pair<int, int>> rest;
    for (int i = 0; i < n; i++)
        if (s[i] == '0') rest.push_back({d[i], i});
    sort(rest.begin(), rest.end());
    string pick;
    int above = 0;
    for (auto& [di, i] : rest) {
        bool take = false;
        if (di <= hard) take = true;
        else if (above < 2) { take = true; above++; }
        if (take) pick += string(pick.empty() ? "" : " ") + char('A' + i);
    }
    return pick.empty() ? "none" : pick;
}
```

`char('A' + i)` position 0, 1, 2, ... ko letter A, B, C, ... me badalta hai. Pair `(d[i], i)` difficulty se aur phir position se sort hota hai, jo letter order hai.

**Java: wahi, `int[]` pairs aur comparator ke saath.**

```java
static String solveOne(int n, int[] d, String s) {
    int hard = -1;
    for (int i = 0; i < n; i++)
        if (s.charAt(i) == '1' && d[i] > hard) hard = d[i];
    List<int[]> rest = new ArrayList<>();
    for (int i = 0; i < n; i++)
        if (s.charAt(i) == '0') rest.add(new int[] {d[i], i});
    rest.sort((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
    StringBuilder pick = new StringBuilder();
    int above = 0;
    for (int[] p : rest) {
        boolean take = false;
        if (p[0] <= hard) take = true;
        else if (above < 2) { take = true; above++; }
        if (take) pick.append(pick.length() == 0 ? "" : " ").append((char) ('A' + p[1]));
    }
    return pick.length() == 0 ? "none" : pick.toString();
}
```

Java me `'A' + p[1]` ek `int` hai, to use `(char)` se waapas cast karna padta hai; cast ke bina `append` letter B ki jagah number 66 jod deta.

## Code likho

Submit se pehle sanity checks:

- Kya `hard` ek maximum hai (`d[i] > hard`), -1 se shuru?
- Kya part 1 `<= hard` hai, taaki `hard` ke saath ties shaamil hon?
- Kya part 2 2 problems tak seemit hai, sirf `hard` ke upar gine gaye?
- Kya walk se pehle unsolved problems difficulty aur phir letter se sort hote hain?
- Kya output walk ke order me hai, letter order me nahi?
- Kya khaali list ke liye `none` print hota hai, aur har contest ki theek 1 line?
- Kya har contest shuru se compute hota hai?

[[code-tabs]]

Saare 5 programs 1 pass me `hard` dhoondhte hain, unsolved problems ko `(difficulty, letter)` se order karte hain, aur part 2 ke counter ke saath unhe ek baar chalte hain. C zyada se zyada 26 unsolved letters ko insertion sort se sort karta hai; kyunki letters badhte order me aate hain aur insertion sirf strictly badi difficulties ke paar jaata hai, barabar difficulties apna letter order rakhti hain. Sab output jama karke aakhir me print karte hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki `hard` kaise badhta hai aur walk list kaise banata hai.

[[visual:upsolve-list-dry-run]]

Contest 1 me `hard` 3 baar badhta hai, 1500 tak. Walk phir B aur D ko missed problems ki tarah, aur G aur F ko agle 2 ki tarah leta hai. Contest 2 me `hard` -1 rehta hai, to walk ke pehle 2 problems, A aur B, agle 2 hain, aur C kisi aur din ke liye rehta hai.

**Time complexity:** har contest O(n log n), yahan zyada se zyada 26 log 26, to sabse bade input ke liye lagbhag `4000 · 26 · 5 ≈ 5 · 10^5` steps. Input padhna sabse bada kharcha hai.

**Space complexity:** har contest O(n).

Dilchasp observations:

- **1 threshold list ko 2 hisson me baantta hai.** Sab kuch `hard` se ek comparison hai.
- **Sorted walk 3 kaam karta hai:** part 1 dhoondhta hai, part 2 ke pehle 2 dhoondhta hai, aur print order banata hai.
- **"Sabse mushkil" ek maximum hai, position nahi.** Contest ke letters difficulty ka ishaara hain, vaada nahi.
- **"Abhi koi maximum nahi" ke liye -1** kaam karta hai kyunki har asli difficulty isse badi hai. Ye "kuch solve nahi" ka special case hata deta hai.

Humne ise kaise test kiya:

- Brute force, niyam ka har vaakya alag se lagaate hue, ne har chhota test check kiya.
- Jin tests me unsolved problems ki difficulty theek `hard` hai, wo `<=` ki jagah `<` pakadte hain.
- Jin tests me agle 2 ulte letter order me aate hain, wo letter order me print pakadte hain.
- Jin tests me ek pehla letter sabse mushkil solved problem hai, wo "aakhri solved letter" pakadte hain.
- Kuch solve nahi, sab solve, `hard` ke upar 2 se kam, aur doosri jagah ke ties wale tests baaki seemaayein check karte hain.
- Sabse bade tests me 26 problems ke 4000 contests hain, aur sabse lambi line me 25 letters hain.

Aam galtiyan, category ke hisaab se file ki gayi:

- **Edge case:** part 1 ke liye `d < hard`, jo `hard` ke barabar problem ko part 2 me bhej deta hai. (Hamara `wrong-strict-hard.py`.)
- **Misread:** sahi problems letter order me. (Hamara `wrong-letter-order.cpp`.)
- **Misread:** `hard` sabse badi difficulty ki jagah aakhri solved letter se liya gaya. (Hamara `wrong-last-letter.java`.)
- **Edge case:** `hard` ke upar 2 problems lena tab bhi jab sirf 1 maujood ho, aur list ke end ke paar padhna.
- Contests ke beech `above` ya list reset na karna.

Is chapter ke related problems: `practice-window-picks` (contests ke beech practice ke problems, ek rating band me), `mistake-category-counts` (upsolve ki gayi mistakes kis baare me thi), aur `review-days-schedule` (un mistakes ko dobara kab dekhna hai).

Interview follow-ups:

- **Agar part 2 me 2 ki jagah `k` problems hon?** 2 ko `k` se badlo. Walk nahi badalta.
- **Agar har problem ka ek time bhi ho jo use upsolve karne me lagta hai, aur aaj raat tumhare paas `B` minutes hon?** Tab ye budget ka sawaal ban jaata hai: list ko order me lo jab tak jod fit ho, ya, sabse zyada problems ke liye, sabse chhote pehle. Ye is chapter me aage `upsolve-time-budget` ka idea hai.
- **Agar contest me 10^5 problems hon?** Kuch nahi badalta: wahi walk ke saath O(n log n). Tum 2 `nth_element` calls bhi use kar sakte ho, par sorting aasaan hai.
- **Agar missed problems ko alag mark karna ho?** Part 1 aur part 2 ko 2 lines par print karo; walk pehle se jaanta hai ki har problem kis part me hai.
- **Agar contest me der se solve kiya problem kam gina jaana chahiye?** Tab `hard` ek weighted niyam ban jaata hai, aur tumhe ek statement chahiye jo bataye kaise. `hard` pata hone ke baad walk wahi rehta hai.

**Revision card:** `hard` = sabse badi solved difficulty, ya -1; unsolved ko `(difficulty, letter)` se sort karo; walk: `d <= hard` → lo; warna jab tak `above < 2` → lo; walk order me print, khaali ho to `none`; har contest reset. O(n log n).

**Har contest ke baad wo upsolve karo jahan tum pahunch sakte the aur usse 2 kadam aage; code me pehle 1 threshold dhoondho, aur baaki sorted walk ko karne do.**
