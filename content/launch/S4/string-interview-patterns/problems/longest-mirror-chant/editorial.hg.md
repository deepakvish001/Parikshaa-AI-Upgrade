## Samasya

**`n` lowercase letters ki ek chant `s` di hai. Sabse lamba mirror piece dhoondho: lagataar letters ka ek run jo dono sire se ek jaisa padha jaata hai. Uski length aur piece print karo. Tie par sabse left wala print karo.**

```
Input:
6
gabbar

Output:
4
abba
```

Piece `abba` index 1 se shuru hota hai aur left se right aur right se left ek jaisa padha jaata hai. 5 ya 6 letters ka koi piece aisa nahi karta: `gabba` `a` par khatam hota hai par `g` se shuru hota hai, aur `gabbar` `g` se shuru hota hai aur `r` par khatam. Isliye jawab me 4 letters hain.

## Samasya samjho

Code par seedhe mat koodo. Mirror piece wali samasya me 3 chhote shabd sab kuch badal dete hain: **piece**, **mirror** aur **leftmost**. Ek baar me 1 shabd dekhte hain.

- **Piece** chant ke **lagataar** letters ka run hai: kisi `i ≤ j` ke liye `s[i], s[i + 1], ..., s[j]`. Letters skip nahi kar sakte. `gabbar` me `abba` ek piece hai, par `gbbr` (letters 0, 2, 3, 5) nahi.
- Piece **mirror** hai jab wo left se right aur right se left ek jaisa padha jaaye: pehla letter aakhri ke barabar, doosra letter doosre-aakhri ke barabar, aur aise hi beech tak. Akela letter hamesha mirror hai. `bb` jaise 2 barabar padosi bhi mirror hain.
- Humein **sabse lamba** mirror piece chahiye. **Agar kai pieces ki sabse lambi length barabar hai, to jo pehle shuru hota hai wo print karo.** Ye niyam zaroori hai: `popsis` me mirror pieces `pop` aur `sis` hain, dono 3 letters ke, aur sirf `pop` sahi maana jaata hai.
- Hum **2 lines** print karte hain: length, phir piece khud.

> **Note:** Interview me pehle poochho: "Aapka matlab substring hai ya subsequence?" Substring lagataar letters ka run hai, jaise hamare pieces. Subsequence letters skip kar sakta hai, aur sabse lamba mirror subsequence ek alag, mushkil samasya hai jisme dynamic programming lagta hai. 1 sawaal galat samasya hal karne se bacha leta hai.

Hal jaanne se pehle hum uski shakal jaante hain:

```
read n and s -> look at mirror pieces in some clever order -> keep the best (length, start) -> print length and s[start .. start + length - 1]
```

Dhyaan do ki dhoondhte waqt piece ko store karne ki zaroorat nahi. 2 numbers, best length aur best start, use poora bata dete hain. Hum use `s` se sirf ek baar kaatte hain, ant me.

### Input ke baare me sawaal

- Chant kitni lambi hai? **1 se 5000 letters tak.** Ye kabhi khaali nahi hoti.
- Kaun se characters aa sakte hain? **Sirf `a` se `z`.** Capital nahi, digits nahi, spaces nahi. Isliye chant 1 token hai, aur use `cin >> s` ya tokenizer se padhna safe hai.
- Kya saare letters ek jaise ho sakte hain? **Haan.** Tab poori chant mirror hai. Yahi wo case hai jo slow solutions ko sabse slow banata hai.
- Kya koi 2 padosi barabar na hon? **Haan.** Tab shayad 1 letter se lamba koi mirror piece na ho, aur jawab pehla letter hai.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Har akela letter mirror piece hai, isliye length kam se kam 1 hai.
- Jawab kitna lamba ho sakta hai? **`n` tak, poori chant.** Isliye doosri output line me 5000 letters ho sakte hain.
- Tie par theek kya print hota hai? **Sabse chhote start index wala piece.** Ek hi length ke pieces jo alag jagah shuru hote hain alag dikh sakte hain (`pop` aur `sis`), isliye niyam output tay karta hai.

`n ≤ 5000` ke saath `n²` `2.5 · 10^7` hai, jo fast hai, aur `n³` `1.25 · 10^11` hai, jo nahi. Ye ishaara pehle hi bata deta hai ki O(n²) idea dhoondhna hai. Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch examples haath se dekhte hain.

**Example 1:** `gabbar` → `4`, `abba`.

**Kyun ye example?** Jawab ki length **even** hai. `abba` me koi akela beech ka letter nahi: uska beech 2 `b` letters ke beech ka gap hai. Jo idea sirf beech ke letters sochta hai wo ise chhod dega.

**Example 2:** `popsis` → `3`, `pop`.

**Kyun ye example?** Isme tie hai. `pop` (start 0) aur `sis` (start 3) dono me 3 letters hain. Jawab `pop` hai, sabse left wala. Jo solution baad ke same length wale piece ko best badalne deta hai wo `sis` print karta hai.

**Example 3:** `dhol` → `1`, `d`.

**Kyun ye example?** Saare 4 letters alag hain, isliye har mirror piece me 1 letter hai. Ab tie ka niyam pehla letter, `d`, chunta hai. Ye bhi jaanchta hai ki solution apna best length 0 ya 1 par sahi shuru karta hai aur khaali line print nahi karta.

**Example 4:** `aaaaa` → `5`, `aaaaa`.

**Kyun ye example?** Saare 15 pieces mirror hain. Jawab poori chant hai, aur yahi wo input hai jo slow solution se sabse zyada kaam karvata hai.

Index 0 se shuru karke Example 1 ka jawab haath se nikaalte hain. Chant `g a b b a r` hai, indexes 0 se 5. Mirror pieces ko unke **beech** (middle) ke hisaab se, left se right likhte hain:

- Beech letter 0 (`g`): `g` mirror hai. Ise badhaane ke liye index -1 par letter chahiye, jo hai hi nahi. Length 1.
- Beech gap 0|1 (`g`, `a`): 2 letters alag hain, isliye is beech ka koi mirror piece nahi. Length 0.
- Beech letter 1 (`a`): `a`. Badhaane par `g` aur `b` compare hote hain: alag. Length 1.
- Beech gap 1|2 (`a`, `b`): alag. Length 0.
- Beech letter 2 (`b`): `b`. Phir `a` aur `b`: alag. Length 1.
- Beech gap 2|3 (`b`, `b`): barabar, to `bb` mirror hai. Badhao: `a` aur `a` barabar hain, to `abba` mirror hai. Phir badhao: `g` aur `r` alag. Length 4.
- Beech letter 3 (`b`): `b`. Phir `b` aur `a`: alag. Length 1.
- Baaki beech (gap 3|4, letter 4, gap 4|5, letter 5) lengths 0, 1, 0, 1 dete hain.

Sabse lamba 4 hai, beech gap 2|3 se, aur piece `abba` hai.

Observations:

- **Har mirror piece ka theek 1 beech hota hai.** Odd length me wo ek letter hai; even length me 2 letters ke beech ka gap. `n` letters ki chant me `n` letter beech aur `n - 1` gap beech hain: kul `2n - 1` beech.
- **Ek hi beech wale mirror pieces ek ke andar ek hote hain.** Agar `abba` mirror hai, to `bb` bhi, jo uske 2 sire ke letters hata kar bachta hai. Aur agar `bb` mirror nahi, to usi beech ka koi bada piece bhi nahi ho sakta. Isliye har beech se mirror pieces bas bahar badhne ke pehle kuch steps hain, aur wo pehle mismatch par ruk jaate hain.
- **Isliye har beech ke liye 1 number sab bata deta hai:** wo kitne steps badh sakta hai. Wahi number us beech ka sabse lamba mirror piece aur start index deta hai.

**Pehle ek galat mod.** Lalchane wala idea: "mirror ulta padhne par same hai, to chant ko ulta karo aur wo sabse lamba piece dhoondho jo chant aur uske ulte dono me ho." `abcxycba` par try karo. Ulta `abcyxcba` hai. Piece `abc` dono me hai (chant ke shuru me, aur ulte ke shuru me). **Par ye galat jawab deta hai!** `abc` mirror nahi hai. Wo ulte me sirf isliye hai kyunki chant ke doosre sire par `cba` bhi hai. `s` aur uske ulte ka common piece tabhi mirror hai jab 2 copies milti-julti jagah par hon, aur ye jaanchna extra kaam hai jo seedha idea chhupa deta hai. **Seekh: "ulta padhne par same" 1 piece ke baare me baat hai, poori chant ke baare me nahi. Piece ko khud, uske beech se, jaancho.**

**Doosra galat mod.** Koi "beech ke letter se badhao" seekhta hai aur sirf `n` letter beech try karta hai. `gabbar` par letter beech zyada se zyada 1 letter dete hain, to ye `1` aur `g` print karta hai. **Par ye galat jawab deta hai!** Jawab `abba` ki length even hai aur uska beech ek gap hai. **Seekh: beech 2 tarah ke hote hain. `n` letters aur `n - 1` gaps dono try karo.**

### Brute force

Seedha tareeka definition ke peeche chalta hai: har piece `s[i..j]` try karo, uske siron se 2 pointers lekar jaancho ki wo mirror hai ya nahi, aur sabse lamba rakho.

```
best_len = 0, best_start = 0
for i = 0 .. n - 1:
    for j = i .. n - 1:
        a = i, b = j
        while a < b and s[a] == s[b]: a++, b--
        if a >= b and j - i + 1 > best_len:
            best_len = j - i + 1, best_start = i
print best_len, s[best_start .. best_start + best_len - 1]
```

Ye saaf taur par sahi hai: ye har piece dekhta hai, aur check 2 siron se beech tak pairs par chalta hai. Tie ka niyam bhi chalta hai, kyunki `i` left se right badhta hai aur piece best ko tabhi badalta hai jab wo strictly lamba ho.

Ye kitna slow hai? Lagbhag `n² / 2` pieces hain, aur length `L` ke piece ko jaanchne me `L / 2` steps tak lagte hain. Jab har piece mirror ho (saare letters same), total lagbhag `n³ / 12` hai, yaani `n = 5000` ke liye `10^10` steps. Iska hamara C++ version us test par 6 seconds se zyada leta hai, 1 second ki limit ke saamne. Random chant par ye fast hai, kyunki zyaadatar checks pehle pair par ruk jaate hain. Worst case faisla karta hai, aur tests me wo hai.

Barbaadi kahan hai? `abba` ka check `a` ko `a` se aur phir `b` ko `b` se compare karta hai. `bb` ka check `b` ko `b` se dobara compare karta hai. Ek hi beech wale pieces ek doosre ka kaam dohraate hain. Agar hum **beech se bahar** chalein, to har comparison saare bade pieces ke ek saath kaam aata hai.

### Optimal

**Har beech ke chaaron taraf badhao (expand around centre).** `2n - 1` beech me se har ek ke liye, bahar badhte raho jab tak 2 naye sire ke letters milte hain. Steps `k` gino.

Dono tarah ke beech ko 1 loop me chalaane ke liye unhe `c = 0, 1, ..., 2n - 2` number do:

- `lo = c / 2` aur `hi = lo + c % 2`.
- Jab `c` even hai, `lo == hi`: beech letter `lo` hai.
- Jab `c` odd hai, `hi == lo + 1`: beech `lo` aur `lo + 1` ke beech ka gap hai.

Phir badhao: jab tak `lo - k ≥ 0`, `hi + k < n` aur `s[lo - k] == s[hi + k]`, `k` me 1 jodo. Jab ye ruke:

- Letter beech me step 0 letter ko khud se compare karta hai, isliye `k ≥ 1`, aur piece `s[lo - k + 1 .. lo + k - 1]` hai, `2k - 1` letters ka.
- Gap beech me piece `s[lo - k + 1 .. hi + k - 1]` hai, `2k` letters ka. Agar `k` 0 hai, to gap ke dono taraf ke 2 letters alag hain aur koi piece nahi (length 0).
- Dono cases me piece `start = lo - k + 1` par shuru hota hai.

Best `(length, start)` rakho aur use **sirf tab badlo jab nayi length strictly badi ho**.

**"Strictly badi" sabse left wala piece kyun deta hai?** Same length `L` ke 2 pieces ka beech ek hi tarah ka hota hai (odd `L` matlab letter, even `L` matlab gap). Same tarah aur same length ke pieces ka start `middle - (L - 1) / 2` jaisa hota hai: start theek tab badhta hai jab beech right jaata hai. Hamara loop beech ko left se right dekhta hai, isliye sabse lambi length ke pieces me sabse left wala pehle milta hai. Baad ka same length wala piece strictly lamba nahi hai, isliye wo use kabhi nahi badalta.

Aur har beech ka sabse lamba piece kaafi kyun hai? Har mirror piece `s[i..j]` ka koi beech hai, aur us beech se badhna kam se kam `s[i..j]` tak pahunchta hai, kyunki uske saare pairs milte hain. To saare beech ka best har mirror piece jitna lamba to hai hi. Aur badhna jo bhi piece batata hai wo mirror hai, kyunki uska har pair compare hua. To best theek sabse lamba mirror piece hai.

Example 1, `gabbar`, beech dar beech chalte hain:

| c | lo | hi | k | length | start | best (length, start) |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 1 | 0 | (1, 0) |
| 1 | 0 | 1 | 0 | 0 | 1 | (1, 0) |
| 2 | 1 | 1 | 1 | 1 | 1 | (1, 0) |
| 3 | 1 | 2 | 0 | 0 | 2 | (1, 0) |
| 4 | 2 | 2 | 1 | 1 | 2 | (1, 0) |
| 5 | 2 | 3 | 2 | 4 | 1 | (4, 1) |
| 6 | 3 | 3 | 1 | 1 | 3 | (4, 1) |
| 7 | 3 | 4 | 0 | 0 | 4 | (4, 1) |
| 8 | 4 | 4 | 1 | 1 | 4 | (4, 1) |
| 9 | 4 | 5 | 0 | 0 | 5 | (4, 1) |
| 10 | 5 | 5 | 1 | 1 | 5 | (4, 1) |

Best `c = 5` par `(4, 1)` ban jaata hai aur use koi nahi harata. Hum `4` aur `s[1..4] = abba` print karte hain. Row `c = 1` dilchasp hai: `k = 0`, to length 0 hai aur kuch nahi badalta. Best pehle hi beech se `(1, 0)` par shuru hua, isiliye Example 3 pehla letter print karta hai.

Ab Example 2, `popsis`. Beech letter 1 (`o`) badh kar `pop` banta hai: `k = 2`, length 3, start 0. Best `(3, 0)` ban jaata hai. Baad me beech letter 4 (`i`) badh kar `sis` banta hai: length bhi 3, start 3. 3, 3 se strictly bada nahi, to best `(3, 0)` rehta hai aur hum `pop` print karte hain. `>` ki jagah `>=` hota to best `(3, 3)` par chala jaata aur `sis` print hota.

Aur Example 4, `aaaaa`, kharcha dikhata hai. Beech letter 0 1 step badhta hai, gap 0|1 1 step, letter 1 2 steps, gap 1|2 2 steps, aur letter 2, asli centre, 3 steps badh kar poori chant tak jaata hai: length `2 · 3 - 1 = 5`, start `2 - 3 + 1 = 0`. Uske baad badhne ki ginti phir ghatti hai: 2, 2, 1, 1. Kul 15 steps, 15 mirror pieces me se har ek ke liye 1 step. Ye sanyog nahi hai: **badhne ka har safal step theek 1 mirror piece dhoondhta hai**, isliye expansion ka kaam mirror pieces ki ginti plus har beech par 1 fail comparison hai. Kam mirror pieces wali chant fast hai; jis chant me har piece mirror ho wo sabse slow hai, lagbhag `n² / 2` steps.

> **Note:** Tie ka niyam aur loop ka kram jude hue hain. Agar beech ko right se left chalao, to sabse left wala rakhne ke liye `>=` lagana padega. Left se right chalao to `>` lagana padega. Pehle kram tay karo, phir comparison, aur use aisi chant par test karo jisme 2 barabar length ke jawab hon.

**C++.**

```cpp
int bestLen = 0, bestStart = 0;
for (int c = 0; c < 2 * n - 1; c++) {
    int lo = c / 2, hi = lo + c % 2;
    int k = 0;
    while (lo - k >= 0 && hi + k < n && s[lo - k] == s[hi + k]) k++;
    int length = (lo == hi) ? 2 * k - 1 : 2 * k;
    int start = lo - k + 1;
    if (length > bestLen) { bestLen = length; bestStart = start; }
}
cout << bestLen << '\n' << s.substr(bestStart, bestLen) << '\n';
```

`while` `s[lo - k]` aur `s[hi + k]` padhne se pehle bounds jaanchta hai. `&&` pehle false hisse par ruk jaata hai, isliye -1 ya `n` index kabhi nahi padha jaata. `s.substr(start, length)` ek start aur ek **length** leta hai, end index nahi.

**Java.**

```java
int bestLen = 0, bestStart = 0;
for (int c = 0; c < 2 * n - 1; c++) {
    int lo = c / 2, hi = lo + c % 2;
    int k = 0;
    while (lo - k >= 0 && hi + k < n && s[lo - k] == s[hi + k]) k++;
    int length = (lo == hi) ? 2 * k - 1 : 2 * k;
    int start = lo - k + 1;
    if (length > bestLen) { bestLen = length; bestStart = start; }
}
System.out.print(bestLen + "\n" + new String(s, bestStart, bestLen) + "\n");
```

Yahan `s` ek `char[]` hai, kyunki Java ki strings badli nahi ja sakti aur har step par `charAt` thoda slow hai. `new String(s, bestStart, bestLen)` bhi ek offset aur ek **count** leta hai. Dhyaan rakho: `String.substring(a, b)` iski jagah ek **end** index leta hai. In 2 styles ko milaana ek classic off-by-length bug hai.

**Ye kitna kaam hai?** Har beech zyada se zyada `n / 2` steps badhta hai, isliye total zyada se zyada `(2n - 1) · n / 2`, lagbhag `n²`. Sabse buri chant saare ek letter ki hai: position `m` ka beech `min(m + 1, n - m)` steps badhta hai, aur total lagbhag `n² / 2`, yaani `n = 5000` ke liye `1.25 · 10^7` steps. C++ aur Java me ye kuch milliseconds hain. Random chant par zyaadatar beech 1 ya 2 steps ke baad ruk jaate hain, to kaam bahut kam hai.

**Python ke liye ek note.** Python me jo loop har step par 1 pair compare karta hai uska kharcha lagbhag 0.2 microseconds per step hai, isliye `1.25 · 10^7` steps lagbhag 2.5 seconds lete hain. Python reference wahi idea rakhta hai par pehle list slices se ek saath 32 pairs compare karta hai: wo chant ki ek ulti copy `t` rakhta hai, jisme `t[n - 1 - i]` `s[i]` hai, isliye `lo` se left jaate letters `t` ka slice hain, aur `hi` se right jaate letters `s` ka slice. Jab 32 letters ke 2 slices barabar hon, piece ek saath 32 steps badh sakta hai. Phir wo 1 pair ek baar me khatam karta hai. Jawab bilkul same hai; sirf speed badalti hai.

**Complexity ke dabbe.** Brute force O(n³) hai. Expansion time me O(n²) aur extra space me O(1) hai. Isse tez bhi hai: Manacher's algorithm mirror wale beech ki ginti dobara use karke saari badhne ki ginti O(n) me nikaalta hai, aur hashing ke saath binary search O(n log n) deta hai. `n ≤ 5000` ke liye dono me samasya ki zaroorat se zyada code hai, aur interviewer pehle expansion hi expect karte hain.

## Code likho

Agar beech aur 2 length formulas saaf hain, to code chhota hai. Pehle sanity checks:

- Kya loop saare `2n - 1` beech par chalta hai, `c` 0 se `2n - 2` tak?
- Kya `lo = c / 2` aur `hi = lo + c % 2` hain, taaki even `c` letter ho aur odd `c` gap?
- Kya `while` letters compare karne se **pehle** `lo - k ≥ 0` aur `hi + k < n` jaanchta hai?
- Kya length letter beech ke liye `2k - 1` aur gap beech ke liye `2k` hai?
- Kya start dono cases me `lo - k + 1` hai?
- Kya best sirf strictly lambe piece par badalta hai?
- Kya piece (start, length) se kaata gaya hai, (start, end) se nahi?

**Input padhne ke baare me.** Chant me spaces nahi hain, isliye wo 1 token hai: C++ me `cin >> n >> s`, Java me `In` class, Python aur JavaScript me `split()`. Agar kabhi aage ke version me chant ke andar spaces aayein, to har language ko poori doosri line padhni padegi.

[[code-tabs]]

C++ aur Java code line dar line milte hain: beech par 1 loop, badhne ke liye 1 `while`, 2 length formulas aur 1 strict comparison. C version piece ko `printf("%.*s", length, s + start)` se print karta hai, jo `s + start` se shuru karke theek `length` characters print karta hai, isliye copy ki zaroorat nahi. JavaScript `charCodeAt` se character codes compare karta hai, jo fast hai aur 1-letter strings banane se bachata hai. Python version upar ke note wale 32-letter slices use karta hai.

## Jaancho aur seekho

Code ko Sample 1, `gabbar`, par chalaate hain. Hum har beech, wo kitna badhta hai, aur ab tak ka best piece dekhte hain.

[[visual:mirror-chant-dry-run]]

2 `b` letters ke beech ke gap par best index 1 se 4 letters ka ban jaata hai, aur koi doosra beech use nahi harata. Output `4` aur `abba` hai.

**Time complexity:** worst case me O(n²): `2n - 1` beech, har ek zyada se zyada `n / 2` steps badhta hai. `n = 5000` ke liye ye zyada se zyada lagbhag `1.25 · 10^7` steps hain, har piece jaanchne ke lagbhag `10^10` ke saamne. **Space complexity:** chant ke alawa O(1) (Python 1 ulti copy rakhta hai, O(n)).

Dilchasp observations:

- **Beech, sire nahi.** Piece ke 2 sire chunne se `n² / 2` pieces milte hain jo kaam share nahi karte. Beech chunne se `2n - 1` shuruaati jagah milti hain, aur badhna har comparison dobara use karta hai.
- **Odd aur even 2 tarah ke beech hain.** Unhe `c = 0 .. 2n - 2` number dena, `lo = c / 2` aur `hi = lo + c % 2` ke saath, dono tarah ko 1 loop me daal deta hai.
- **Mirrors ek ke andar ek hote hain.** Mirror ke 2 sire ke letters hatao to mirror milta hai. Isiliye badhna pehle mismatch par ruk sakta hai.
- **Tie ka niyam loop ke kram se aata hai.** Left se right `>` ke saath sabse left wala rakhta hai.
- **Random tests worst case chhupa dete hain.** Random letters par har tareeka fast dikhta hai. Saare-same chant asli kharcha dikhati hai.

Humne kaise test kiya:

- Brute force, jo har piece jaanchta hai, ne har chhota test check kiya.
- Wo chants jinke jawab ki length even hai (`gabbar`, `abba` jaise lagaaye gaye pieces) sirf letter beech try karna pakadti hain.
- Wo chants jinme 2 barabar length ke sabse lambe pieces hain, left wala left aadhe me kahin bhi, comparison me `>=` pakadti hain.
- Wo chants jinme paas-paas 2 barabar letters nahi, length 1 ke jawab aur pehle letter ko jaanchti hain.
- Bilkul shuru aur bilkul ant par mirror pieces badhne ke bounds jaanchte hain.
- 5000 barabar letters, `abab...`, aur dohraaye gaye chhote mirror words har piece jaanchna bahut slow bana dete hain.
- 5000 letters ki poori chant jo mirror hai sabse lambi output line banati hai.

**Yahan ek stress test kaam aata hai.** Ek chhota loop likho jo sirf 2 ya 3 alag letters se 1 se 10 letters ki random chants banaye, fast solution aur brute force chalaaye, aur pehle farak par ruk jaaye. Itne kam letters ke saath mirror pieces aur ties har jagah hote hain, isliye loop kuch hi koshish me chhoota gap beech ya galat comparison pakad leta hai, aur fail hone wali chant itni chhoti hoti hai ki haath se jaanchi ja sake.

Aam galtiyan:

- Sirf letter beech try karna aur even pieces chhod dena.
- Left se right chalte hue `>=` use karna, jo tie par sabse right wala piece print karta hai.
- Bounds jaanchne se pehle letters compare karna, jo `s[-1]` ya `s[n]` padhta hai.
- `k` ko alag tarah gin kar `2k - 1` ki jagah `2k + 1` use karna; likh lo ki `k` ka matlab kya hai aur usi par tike raho.
- C++ me `substr` ko end index dena ya Java me `substring` ko count dena.

Is chapter ke related problems: `mirror-pieces-count` (wahi badhna, par sabse lamba rakhne ki jagah har mirror piece ginna), `front-letters-to-mirror` (index 0 se shuru hone wala sabse lamba mirror piece) aur `distinct-mirror-words` (alag dikhne wale mirror pieces, har ek ek baar gina).

Interview follow-ups:

- **Agar `n` `10^6` tak ho?** Saare-same chant par O(n²) bahut slow hai. Manacher's algorithm, O(n), ya har beech ke badhne par binary search ke saath hashing, O(n log n), use karo.
- **Agar case aur spaces ignore karne hon, jaise ek sentence me?** Pehle text ko sirf lowercase letters me saaf karo, aur har saaf index se original jagah tak ka map rakho, taaki print hua piece original text ho.
- **Agar wo sabse lamba mirror subsequence poochhein, letters lagataar nahi?** Wo alag samasya hai: `(i, j)` par dynamic programming table, O(n²) time aur space.
- **Agar tie par sabse right wala piece chahiye?** Loop rakho aur `>=` use karo, ya right se left `>` ke saath chalo.
- **Agar saare sabse lambe pieces chahiye?** 1 pass me sabse lambi length nikaalo, aur doosre pass me har wo start print karo jiska beech us length tak pahunchta hai.

**Revision card:** saare `2n - 1` beech try karo (`lo = c / 2`, `hi = lo + c % 2`); jab tak sire milte hain badhao; length `2k - 1` (letter) ya `2k` (gap); start `lo - k + 1`; best sirf strictly lambe piece par badlo; O(n²), saare-same letters worst case hai.

**Jab string ka sabse achha piece dhoondho, poochho ki har achhe piece me common kya hai: mirror pieces ke liye wo beech hai, aur wahan se shuru karna `n³` kaam ko `n²` bana deta hai.**
