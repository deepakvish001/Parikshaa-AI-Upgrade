## Samasya

**Ek diary me `n` naam dictionary order me hain, aur naam repeat ho sakta hai. `q` type kiye gaye prefixes `p` me se har ek ke liye print karo ki diary ke kitne naam `p` se shuru hote hain. `p` ke barabar naam bhi ginta hai.**

```
Input:
8 5
aman amar amit anil anita bala ravi ravina
am ani ravi c amar

Output:
3
2
2
0
1
```

`aman`, `amar` aur `amit` `am` se shuru hote hain: 3. `anil` aur `anita` `ani` se shuru hote hain: 2. `ravi` aur `ravina` `ravi` se shuru hote hain: 2, kyunki `ravi` khud ginta hai. Koi naam `c` se shuru nahi hota: 0. Sirf `amar` `amar` se shuru hota hai: 1.

## Samasya samjho

Thoda ruko aur theek theek bolo ki "se shuru hota hai" ka matlab kya hai, kyunki poora hal isi par tika hai.

- **Naam `w` `p` se shuru hota hai** jab `w` ke pehle `|p|` letters theek `p` hon. To `amar` `a`, `am`, `ama` aur `amar` se shuru hota hai, par `amr` ya `amara` se nahi.
- **`p` ke barabar naam ginta hai.** `ravi` `ravi` se shuru hota hai.
- **Naam se lamba prefix kabhi us naam se match nahi hota.** `omkara` me 6 letters hain, aur `omkar` me sirf 5, to `omkar` `omkara` se shuru nahi hota.
- **Repeats har line par ek baar ginte hain.** Agar diary me `om om omkar` hai, to prefix `om` teeno lines se match karta hai, yaani 3.

Diary dictionary order me sorted hai. Letter by letter compare karo; pehla letter jahan 2 naam alag hote hain faisla karta hai; agar ek naam pehle khatam ho jaaye, to wahi chhota hai. To `am` < `aman` < `amar` < `amit` < `an`. Ye C++, Python aur JavaScript me strings par `<` ka order hai, aur Java me `compareTo` ka.

Ab asli tasveer. Sorted list me **ek hi prefix se shuru hone wale saare naam 1 block me saath khade hote hain**. Sample 1 ko 0-based indexes ke saath dekho:

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| naam | aman | amar | amit | anil | anita | bala | ravi | ravina |
| `am` se shuru? | haan | haan | haan | nahi | nahi | nahi | nahi | nahi |

`am` se shuru hone wale naam indexes 0 se 2 hain. Block se pehle ka har naam `am` se chhota hai, aur uske baad ka har naam block ke sab naamon se bada. To ginti hai "block kahan khatam hota hai" minus "kahan shuru hota hai", aur dono boundary searches hain.

> **Note:** Jaldi poochh lo ki kya diary sorted hai aur kya naam repeat hote hain. Agar sorted na hoti, to hum use ek baar O(n log n) me sort karte, aur phir har prefix ka jawab isi tarah dete. Agar naam unique hote, to method me kuch nahi badalta: block me 1 naam bhi ho sakta hai ya bahut saare.

Hal ka dhaancha, hal jaane se pehle:

```
read n, q and the n names -> for each p: find where the block of p starts and where it ends -> print the difference
```

### Input ke sawaal

- Kitne naam? **1 se 10^5 tak.**
- Kitne prefixes? **1 se 10^5 tak.**
- Naam aur prefixes kitne lambe? **1 se 10 lowercase letters.** Prefix kuch naamon se, ya sabse, lamba ho sakta hai.
- Kya diary sorted hai? **Haan, dictionary order me,** aur naam repeat ho sakta hai.
- Kya har prefix kisi naam ki shuruaat hai? **Nahi.** Tab jawab 0 hai.

### Output ke sawaal

- Kitni lines? **Har prefix ki 1, `q` lines.**
- Sabse chhota jawab? **0,** jab koi naam `p` se shuru na ho.
- Sabse bada? **`n`,** jaise jab har naam ek hi letter se shuru ho aur `p` wahi letter ho.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch prefixes haath se hal karte hain.

**Example 1:** Sample 1, diary `aman amar amit anil anita bala ravi ravina`, prefixes `am ani ravi c amar` → `3 2 2 0 1`.

**Kyun ye example?** Isme shuru me 3 ka block hai, beech me 2 ka block, ek block jisme prefix ke barabar naam hai (`ravi`), ek prefix jo kisi se match nahi karta aur 2 blocks ke beech girta hai (`c`, `bala` aur `ravi` ke beech), aur ek prefix jo poora naam hai (`amar`). Is page ka dry run bhi yahi hai.

**Example 2:** Sample 2, diary `kaz kaza kazi kb`, prefixes `kaz ka kaza` → `3 3 1`.

**Kyun ye example?** Har naam me ek chhote prefix ke turant baad `z` hai. Prefix `kaz` `z` par khatam hota hai, aur prefix `ka` ke baad 3 naamon me `z` aata hai. Theek yahi wo jagahen hain jahan "block ka ant" ki 2 aam tricks toot jaati hain, jaise hum dekhenge.

**Example 3:** Sample 3, diary `om om omkar`, prefixes `om omkara o` → `3 0 3`.

**Kyun ye example?** Ek naam repeat hota hai, aur repeat hua naam prefix ke barabar hai: dono copies ginti hain. `omkara` har naam se lamba hai, to wo kisi se match nahi karta, jabki `omkar` usi tarah shuru hota hai. Aur 1-letter prefix `o` poori diary le leta hai.

Chalo index 0 se shuru karte hain aur Example 1 haath se, dheere wale tareeke se, hal karte hain: har prefix ke liye har naam dekho.

- `am`: `aman` haan, `amar` haan, `amit` haan, `anil` nahi (uska doosra letter `n` hai), aur har baad wala naam `an`, `b` ya `r` se shuru hota hai. Ginti 3.
- `ani`: `aman`, `amar`, `amit` nahi; `anil` haan; `anita` haan; `bala`, `ravi`, `ravina` nahi. Ginti 2.
- `ravi`: sirf `ravi` aur `ravina`. Ginti 2.
- `c`: koi naam `c` se shuru nahi hota. Ginti 0.
- `amar`: sirf `amar`. `aman` aur `amit` `am` share karte hain par `amar` nahi. Ginti 1.

Observations:

- **`p` se shuru hone wale naam 1 block banate hain.** Agar `w` `p` se shuru hota hai aur sorted list me `v` aise 2 naamon ke beech baitha hai, to `v` bhi `p` se shuru hota hai: wo 2 aise naamon ke beech daba hai jinke pehle `|p|` letters `p` hain.
- **Block pehle naam `≥ p` par shuru hota hai.** `p` se shuru hone wala har naam `≥ p` hai (koi shabd apne hi prefix se chhota nahi hota), aur `p` se chhota har naam block se pehle aata hai. To agar block khaali nahi hai, to pehla naam `≥ p` uska pehla naam hai. Agar block khaali hai, to pehla naam `≥ p` wo jagah hai jahan block hota, aur wo bhi chalta hai, jaise hum dekhenge.
- **Block us pehle naam se theek pehle khatam hota hai jo `p` se shuru hone wale har naam se bada ho.** Hume ek aisi string chahiye jo `p` se shuru hone wale har naam se badi ho, aur unke baad aane wale kisi naam se badi na ho. Poori paheli yahi hai.

**Pehle ek galat mod.** "`p` se shuru hone wale har naam se bada"... `p` ke baad sabse bada letter, `p + 'z'`, kaisa rahega? `am` ke liye wo `amz` hai, aur sach me `aman`, `amar` aur `amit` sab `amz` se chhote hain. To pehle `≥ am` se pehle `≥ amz` tak ke naam gino. Example 2 par prefix `ka` ke saath ye pehle `≥ ka` (index 0, `kaz`) se pehle `≥ kaz` (wo bhi index 0) tak ke naam hain. Ye 0 print karta hai. **Par ye galat jawab deta hai!** Jawab 3 hai: `kaz`, `kaza` aur `kazi` sab `ka` se shuru hote hain. Wo `kaz` se chhote nahi, uske barabar ya usse lambe hain. **Seekh: block ka ant `p` ke baad kisi bhi letter se, `z` samet, aur uske baad kuch bhi aane se bada hona chahiye. `p + 'z'` aisa nahi hai; hume ek character chahiye jo har letter ke baad aata ho.**

**Ek doosra galat mod.** "To aakhri letter me 1 jodkar ant banao: `ka` `kb` ban jaata hai." Ye idea achha hai: `ka` se shuru hone wala har naam `kb` se chhota hai, aur block ke baad ka har naam `≥ kb` hai. Par agar aakhri letter `z` ho to? Koi tay karta hai "`z` ke baad koi letter nahi, to block diary ke ant tak jaata hai". Example 2 par prefix `kaz` ke saath ye index 0 se index 4, ant, tak ginta hai: 4 naam. **Par ye galat jawab deta hai!** `kb` `kaz` se shuru nahi hota. `kaz` ka sahi ant bhi `kb` hota (1 carry karo, jaise `19 + 1 = 20`), par carry sahi likhna jhanjhat hai. **Seekh: haath se banayi end key ka `z` par special case hota hai. Aisi key behtar hai jiska koi special case ho hi na sake.**

### Brute force

Seedha tareeka wahi karta hai jo humne haath se kiya: har prefix ke liye har naam dekho aur jo usse shuru hon unhe gino.

```
for each prefix p:
    count = 0
    for each name w:
        if the first |p| letters of w equal p: count += 1
    print count
```

Ye saaf sahi hai: ye har naam par "se shuru hota hai" ki definition check karta hai. Ise diary ke sorted hone ki zaroorat bhi nahi.

Ye kitna dheema hai? Har prefix saare `n` naam dekhta hai, aur har check 10 tak letters compare karta hai. `n = q = 10^5` ke saath ye `10^10` checks hain. Hamare sabse bade tests me (10^5 naam aur 6 · 10^4 prefixes, 900 KB input cap ke paas) ye `6 · 10^9` checks hain, aur C++ version 1 second ki limit ke saamne 10 seconds se zyada chalta hai. Chhote tests ke liye ye badhiya checker hai.

Barbaadi kahan hai? Brute force order kabhi use nahi karta. Sorted diary me matches 1 block banate hain, to hume sirf uske 2 kinaare chahiye, aur har kinaara ek binary search hai.

### Optimal

Chalo ek saaf end key dhoondhte hain. ASCII me lowercase letters `a` se `z` ke codes 97 se 122 hain, aur agla character, `{`, ka code 123 hai. Key `end = p + '{'` banao.

- **`p` se shuru hone wala har naam `end` se chhota hai.** Use `end` se letter by letter compare karo: pehle `|p|` letters barabar hain, aur agli position par naam me ek letter hai, zyada se zyada `z`, jo `{` se chhota hai, ya naam khatam ho chuka hai, jo bhi use chhota banata hai. Dono tarah naam `end` se chhota hai.
- **Block ke baad ka har naam `≥ end` hai.** Block ke baad ka naam `p` se bada hai par `p` se shuru nahi hota, to kisi position `j < |p|` par uska letter `p` ke letter se bada hai. `end` me `j` par `p` ka letter hai, to naam `end` se bada hai.
- **Block se pehle ka har naam `p` se chhota hai**, isi tarah ke tark se.

To `p` se shuru hone wale naam theek wo naam `w` hain jinke liye `p ≤ w < end`. Unki ginti:

```
count = (first index with a[i] >= end) - (first index with a[i] >= p)
```

Dono chapter ke template wali "first true" searches hain, dono ka default `n`:

```
lo = 0, hi = n - 1, L = n
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] >= p: L = mid, hi = mid - 1
    else: lo = mid + 1

lo = 0, hi = n - 1, R = n
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] >= end: R = mid, hi = mid - 1
    else: lo = mid + 1

print R - L
```

"Nahi mila" ka koi check nahi chahiye. Agar koi naam `p` se shuru nahi hota, to `[p, end)` me koi naam nahi, to pehla naam `≥ p` aur pehla naam `≥ end` ek hi naam hain, ya dono `n` hain, aur `R - L = 0`.

Chalo Example 1 ko prefix `am` ke saath chalate hain, to `end = am{`.

- Pehli search, `a[mid] >= am`: `mid = 3` (`anil`, true, `L = 3`, `hi = 2`), `mid = 1` (`amar`, true, `L = 1`, `hi = 0`), `mid = 0` (`aman`, true, `L = 0`, `hi = -1`). `L = 0`.
- Doosri search, `a[mid] >= am{`: `mid = 3` (`anil`: doosre letter par `n` > `m`, true, `R = 3`, `hi = 2`), `mid = 1` (`amar`: teesre letter par `a` < `{`, false, `lo = 2`), `mid = 2` (`amit`: `i` < `{`, false, `lo = 3`). `R = 3`.
- Ginti `3 - 0 = 3`.

Prefix `c`, `end = c{`: pehla naam `≥ c` index 6 par `ravi` hai, aur pehla naam `≥ c{` bhi `ravi` hai. Ginti `6 - 6 = 0`. Prefix `ravi`, `end = ravi{`: `L = 6` (`ravi` khud), aur `R = 8 = n`, kyunki `ravina` < `ravi{` (paanchve letter par `n` < `{`) aur uske baad kuch nahi. Ginti `8 - 6 = 2`.

Aur Example 2, jahan dono galat mod fail hue. Prefix `ka`, `end = ka{`: `L = 0` (`kaz`), aur pehla naam `≥ ka{` index 3 par `kb` hai, kyunki `kaz`, `kaza` aur `kazi` sab me teesre letter par `z` < `{` hai. Ginti 3. Prefix `kaz`, `end = kaz{`: `L = 0`, aur pehla naam `≥ kaz{` phir index 3 par `kb` hai. Ginti 3. Prefix `kaza`, `end = kaza{`: `L = 1`, `R = 2` (`kazi` me chauthe letter par `i` > `a`). Ginti 1. Sab sahi, aur `z` ke liye koi special case nahi tha.

Example 3 2 chhote cases dikhata hai. Prefix `om`, `end = om{`: pehla naam `≥ om` index 0 hai (pehla `om`), aur pehla naam `≥ om{` `n = 3` hai, kyunki `om`, `om` aur `omkar` sab `om{` se chhote hain (`om` ki copies pehle khatam hoti hain, aur `omkar` me teesre letter par `k` < `{` hai). Ginti `3 - 0 = 3`: dono copies ginti hain, bina extra kaam ke. Prefix `omkara`, `end = omkara{`: har naam `omkara` se chhota hai (`omkar` pehle khatam hota hai), to dono searches default `3` par khatam hoti hain, aur ginti `3 - 3 = 0` hai. Prefix `o`, `end = o{`: `L = 0` aur `R = 3`. Ginti 3.

**`{` kyun, koi aur character kyun nahi?** `z` se bada koi bhi character chalta hai, kyunki hume bas "`p` ke baad aa sakne wale har letter se bada" chahiye. `{` bas pehla aisa character hai, aur wo normal character ki tarah print hota hai, jisse dry run padhna aasaan hai. Bada character, jaise `~` (code 126), bhi utna hi achha chalta hai. Jo **nahi** chalta wo hai `z` se chhota ya uske barabar kuch bhi, jo phir se pehla galat mod hai. Agar naamon me koi bhi byte ho sakta, to koi surakshit sentinel hota hi nahi, aur neeche Note wala "last true" saaf raasta hai.

**Ye sahi kyun hai?** Upar ke 3 bullet points dikhate hain ki match hone wale naam theek `[p, end)` ke naam hain, aur ye range sorted diary me 1 block hai. Pehli search us block ki shuruaat lautati hai (ya wo jagah jahan wo shuru hota), aur doosri uske baad ka pehla index. Har search "first true" template hai ek aise test par jo sorted diary par false-phir-true hai, kyunki naam sirf badhte hain.

> **Note:** `{` trick ke bina ek aur sahi ant hai test "`a[mid]` ke pehle `|p|` letters `≤ p` hain" par "last true" (C++ me `a[mid].compare(0, p.size(), p) <= 0`). Wo bhi monotone hai aur block ka aakhri index deta hai. Half-open search form `while (lo < hi)` `hi = n` ke saath bhi kisi bhi key ke liye chalega; hum chapter ka closed form rakhte hain, `n` likhe hue default ke saath.

**C++.**

```cpp
string end = p + '{';
int lo = 0, hi = n - 1, L = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= p) { L = mid; hi = mid - 1; }
    else lo = mid + 1;
}
lo = 0, hi = n - 1;
int R = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= end) { R = mid; hi = mid - 1; }
    else lo = mid + 1;
}
int cnt = R - L;
```

C++ me yahi 2 searches `lower_bound(a.begin(), a.end(), p)` aur `lower_bound(a.begin(), a.end(), p + '{')` hain, aur unka farak bhi pass hota hai. Hum loops likhte hain taaki dono kinaare ek hi template use karein.

**Java.**

```java
String end = p + '{';
int lo = 0, hi = n - 1, L = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid].compareTo(p) >= 0) { L = mid; hi = mid - 1; }
    else lo = mid + 1;
}
lo = 0; hi = n - 1;
int R = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid].compareTo(end) >= 0) { R = mid; hi = mid - 1; }
    else lo = mid + 1;
}
int cnt = R - L;
```

Java me `p + '{'` character jodkar ek naya `String` banata hai, aur `compareTo` character codes compare karta hai, to yahan bhi `{` har lowercase letter se bada hai.

**Complexity boxes.** Brute force O(n · q · L) hai, har check me `L ≤ 10` letters. Har search O(log n) comparisons hai jinme 11 tak letters, `n = 10^5` ke liye lagbhag 17 steps, to har prefix lagbhag 34 comparisons leta hai. Ek trie (letters ka tree) har node par ye store karke ki kitne naam usse guzarte hain, har prefix ka jawab O(L) me de sakta hai, par use bahut zyada memory aur code chahiye, aur diary pehle se sorted hai, jo theek wahi hai jo 2 searches ko chahiye.

## Code likho

Agar end key aur 2 searches saaf hain, to code chhota hai. Pehle sanity checks:

- Kya end key `p + '{'` hai, `p + 'z'` nahi?
- Kya dono searches test `>=` use karti hain aur default `n` se shuru hoti hain?
- Kya jawab `R - L` hai, bina `+ 1` ke? (`R` block ke baad ka pehla index hai, usme ka aakhri index nahi.)
- Kya kisi se match na karne wala prefix bina special case ke 0 deta hai?
- Java me kya comparison `compareTo` hai, aur C me `strcmp`, end key me 1 extra character ki jagah ke saath?
- Kya input tez padha jaata hai, aur `q` jawab 1 output string me jama hote hain?

**Input size ke baare me.** Sabse bade tests me 10^5 tak naam aur 10^5 prefixes hain, 900 KB input ke paas. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class use karta hai (`StringTokenizer` ke saath ek `BufferedReader`), aur dono print karne se pehle poora output 1 string me banate hain. C version naam ek fixed array `char a[100000][11]` me rakhta hai, aur uski end key ko 12 characters chahiye: 10 tak letters, `{`, aur band karne wala `'\0'`.

**Python aur JavaScript ke baare me.** Dono strings ko character codes se compare karte hain, to wahan `a[mid] >= p + "{"` bina kisi badlaav ke chalta hai, aur dono end key seedhe `+` se banate hain. Python me `sys.stdin.read().split()` se naam padhne par `str` objects ki list milti hai jo dictionary order me compare hoti hai; `sys.stdin.buffer` se bytes padhna bhi chalega, bas end key bhi bytes me banni chahiye (`p + b"{"`), kyunki Python `bytes` ko `str` se compare karne se mana karta hai.

**Brute force ke against test karo.** End key par bharosa karne ka sabse achha tareeka ek chhota stress loop hai: sirf letters `a`, `y` aur `z` se bani random diaries (taaki share kiye prefix ke baad `z` bahut baar aaye), diary ke naamon se liye aur random jagah se kaate gaye random prefixes, aur brute force se tulna. Ye `p + 'z'` aur `z`-matlab-ant bug turant pakad leta hai.

[[code-tabs]]

Saare 5 programs end key `p + '{'` ke saath wahi 2 "first true" searches karte hain. C aur JavaScript search ko ek chhote function me rakhte hain aur use 2 baar bulaate hain; C++, Java aur Python 2 loops poore likhte hain, jaise upar ke walkthrough me.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Har prefix ke liye hum dekhte hain ki pehli search kahan rukti hai, phir doosri kahan, aur ginti unka farak hai.

[[visual:prefix-count-dry-run]]

Prefixes `am`, `ani`, `ravi`, `c` aur `amar` blocks `[0, 3)`, `[3, 5)`, `[6, 8)`, `[6, 6)` aur `[1, 2)` dete hain, to ginti 3, 2, 2, 0 aur 1 hai.

**Time complexity:** diary padhne me O(n · L) aur har prefix par 2 searches ke liye O(L · log n), to kul O((n + q log n) · L), `L ≤ 11` ke saath. `n = q = 10^5` ke liye ye lagbhag 3.4 · 10^6 string comparisons hain, brute force ke lagbhag `10^10` checks ke saamne.

**Space complexity:** diary ke liye O(n · L). Searches sirf kuch variables aur 1 chhoti end key use karti hain.

Dilchasp observations:

- **Prefix ek range hai.** "`p` se shuru hota hai" dictionary order me "`[p, p + '{')` me hai" ke barabar hai. Bahut se string sawaal is tarah range sawaal ban jaate hain.
- **Ek sentinel character special cases hata deta hai.** `{` bas "hamare use kiye har letter se bada" hai. Agar naam koi bhi character use kar sakte, to hume un sab se bada character chahiye hota, ya Note wala pehle `|p|` letters par "last true".
- **Ginti ke liye presence check nahi chahiye.** Khaali block apne aap `R = L` deta hai. Ise `register-span-between-names` se milao, jahan gayab naam ko 0 dena padta hai jabki 2 searches asli lines par rukti hain.
- **Yahi 2 searches "`x` se `y` tak kitne naam" ka jawab deti hain.** Sorted keys ki lagaatar range ka koi bhi sawaal 2 boundary searches aur 1 subtraction hai.

Humne ise kaise test kiya:

- Brute force, har prefix ke liye har naam check karte hue, ne har chhota test check kiya.
- Letters `a`, `y` aur `z` se bani diaries, `z` par khatam hone wale ya `z` se pehle wale prefixes ke saath, `p + 'z'` aur `z`-matlab-ant idea pakadti hain.
- Poore naamon ke barabar prefixes, aur repeat hue naam, sirf exact matches ginna pakadte hain.
- Har naam se lambe prefixes, aur blocks ke beech girne wale prefixes, khaali block check karte hain.
- 10^5 baar repeat hue 1 naam ki diary sabse bada jawab check karti hai.
- 10^5 naam aur 6 · 10^4 prefixes O(n · q) scan pakadte hain.

Aam galtiyan:

- Block ko `p + 'z'` par khatam karna, jo `p` ke turant baad `z` wale naam chhod deta hai.
- Khud `p` ke bounds use karna (pehla `≥ p` aur pehla `> p`), jo sirf `p` ke barabar naam ginta hai.
- "Aakhri letter me 1 jodkar" ant banana aur `z` wala case galat karna.
- `R - L + 1` print karna, jaise `R` block ka aakhri index ho.
- C me end key 11 characters ke buffer me banana, jo 10-letter prefix par overflow hota hai.

Is chapter ki related problems: `register-span-between-names` (sorted naamon par 2 boundary searches, wahan presence check ke saath), `first-and-last-roll-call` (sorted list me 1 value ka block) aur `admission-cutoff-ties` (ulti taraf sorted list me barabar values ke blocks).

Interview follow-ups:

- **Agar prefixes ke beech naam jodte jaayein to?** Sorted array me insert karna dheema hai. Har node par counter wala trie use karo: har insert aur har prefix query O(L).
- **Agar dukaan ko `p` se shuru hone wale pehle 5 naam, order me, chahiye hon to?** Wo `a[L], a[L + 1], ...` hain, unme se 5 tak aur `R` par rukte hue. Wahi 2 searches slice de deti hain.
- **Agar naamon me capital letters ya digits ho sakein to?** Tab `{` har character se bada nahi. Pehle `|p|` characters par "last true" use karo, ya aane wale sabse bade character se upar ka sentinel chuno.
- **Agar Sanjay ek baar me 1 letter type kare aur har letter ke baad ginti chahe to?** Har naya letter block ko sirf chhota kar sakta hai, to agli 2 searches poori diary ki jagah pichhle block `[L, R)` ke andar chal sakti hain. Jawab wahi rehte hain, aur prefix badhne ke saath searches chhoti hoti jaati hain.
- **Agar sawaal ho "`p` par khatam hone wale naam"?** Har naam ulta karo, ulte naam ek baar sort karo, `p` ulta karo, aur ye phir prefix sawaal hai.

**Revision card:** `p` se shuru hone wale naam theek `[p, p + '{')` ke naam hain; ginti = pehla `≥ p + '{'` minus pehla `≥ p`, default `n` ke saath 2 "first true" searches; har prefix O(L · log n); `p + 'z'` nahi, akele `p` ke bounds nahi.

**Jab strings ka sawaal poochhe "kaun se aise shuru hote hain", to prefix ko sorted list ki ek range me badlo, aur baaki 2 boundary searches aur 1 subtraction par chhod do.**
