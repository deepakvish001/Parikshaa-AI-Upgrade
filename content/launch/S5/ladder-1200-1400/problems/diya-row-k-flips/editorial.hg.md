## Samasya

**`n` diyon ki ek line `0` (andhera) aur `1` (jalta) ki string ki tarah di gayi hai. Ek press theek `k` padosi diyon ko palatta hai, ek block jo line ke andar fit ho. Har diya jalane wale sabse kam presses print karo, ya `-1` agar ye na ho sake.**

```text
Input          Output
8 3            3
00010110
```

Diya 0 se shuru hone wala block dabao (line `11110110` banti hai), phir diya 4 par (`11111000`), phir diya 5 par (`11111111`). Teen presses, aur isse kam se nahi hota.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye chhupe topic wali ladder problem hai. "Sabse kam moves" greedy ya search ka ishaara deta hai, par `200000` tak `n` ke saath search bahar hai. Chaal ye hai ki aisa diya dhoondho jise theek karne ka **sirf ek tareeka** ho. Jab choice zaroori ho, to greedy andaaza nahi; wo akela option hai. Doosra auzaar ek **queue** hai jo yaad rakhti hai ki kaun se presses abhi "active" hain, taaki hum kabhi haath se `k` diye na palatein.

Chalo statement ko uske **key hisson** me todte hain:

- Press theek `k` padosiyon ka block palatta hai, `j .. j + k - 1`, aur block fit hona chahiye: `0 ≤ j ≤ n - k`.
- Palatne ka matlab jalta andhera ho jaata hai aur andhera jal uthta hai.
- Hume **har** diya jala chahiye, **sabse kam** presses ke saath.
- Ye **namumkin** ho sakta hai: tab `-1`.
- `200000` tak diye, aur `k` `n` jitna bada ho sakta hai.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
long long fewestFlips(const string& s, int k);  // fewest presses, or -1
```

### Input ke baare me sawaal

- Kya `k` 1 ho sakta hai? **Haan.** Tab har andhera diya akela dabaya jaata hai, aur jawab `0` ki ginti hai.
- Kya `k` `n` ho sakta hai? **Haan.** Tab sirf ek block hai, poori line: jawab 0 (sab jalte), 1 (sab andhere), ya `-1` hai.
- Kya har diya pehle se jal raha ho sakta hai? **Haan.** Jawab 0 hai.

### Output ke baare me sawaal

- Ek number? **Haan**: ginti, ya `-1`.
- Ginti kitni badi ho sakti hai? Zyada se zyada `n - k + 1`, alag blocks ki ginti. Hum dekhenge kyun.

### Speed ke baare me sawaal

- Kya blocks ka har set aazma sakte hain? `2^(n - k + 1)` sets hain. **Nahi.**
- Agar pata ho ki kaun se blocks dabane hain, to kya unhe ek-ek karke palat sakte hain? Har press `k` diye palatta hai, aur `10^5` diyon ke lagbhag `10^5` presses ho sakte hain: `10^10` toggles. **Bahut dheema.**
- To hume har diye ki haalat O(1) me, bina palate, chahiye.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
k = 3, s = 00010110   ->  3
```

**Kyun ye example?** Ye pehla sample hai. Diya 4 andhera hai, aur 4 par dabane se jalte diye 5 aur 6 andhere ho jaate hain, to turant 5 par doosra press chahiye. Presses overlap karte hain, to diye ki haalat is par nirbhar hai ki kitne presses use dhakte hain.

```text
k = 3, s = 11010   ->  -1
```

**Kyun ye example?** Ye doosra sample hai, aur namumkin hai. Diya 2 par zaroori press ke baad diya 3 andhera hai, aur ab bhi use theek kar sakne wala akela block 3 se shuru hokar ant ke paar chala jaata. Jo code line ka ant check nahi karta wo us press ko ginta hai aur 2 print karta hai.

```text
k = 2, s = 10000001   ->  3
```

**Kyun ye example?** Diya 1 andhera hai: 1 par press, `11100001` banta hai. Diya 3 andhera hai: 3 par press, `11111001`. Diya 5 andhera hai: 5 par press, `11111111`. Presses har baar 2 aage koodte hain. Jo code asli line dekhta hai wo har asli `0` par press karega (6 presses, aur wo line ko jalayenge bhi nahi).

### Kaunsa auzaar, aur kyun

Do baatein ise **queue ke saath greedy** banati hain. Pehli, presses kisi bhi kram me kiye ja sakte hain, aur ek hi block ko do baar dabane se kuch nahi badalta, to hal bas blocks ka ek **set** hai, har ek ek baar use hua. Doosri, diya 0 sirf ek block se dhaka hai, jo 0 se shuru hota hai. To wo block tab aur sirf tab dabaya jaata hai jab diya 0 andhera ho: koi choice nahi. Uske baad diya 1 ko 0 wala block (pehle tay) aur 1 wala block (abhi nahi) chhoote hain, to phir koi choice nahi. Faisle left se right zaroori hain. Diya `i` ki haalat jaldi jaanne ke liye, hum un presses ki shuruaaton ki **queue** rakhte hain jo abhi bhi `i` ko dhakte hain. Har press queue me ek baar aata aur ek baar jaata hai, jo S5 ki amortized chaal hai.

### Brute force

Har block 0 ya 1 baar dabaya jaata hai, to har subset aazmao:

```text
best = -1
for each set of block starts (a bitmask over 0 .. n - k):
    flip every block in the set
    if every diya is lit: best = min(best, size of the set)
```

Ye exact hai aur hamara `brute.py` hai, par `2^(n - k + 1)` sets sirf bahut chhoti lines ke liye sambhav hain.

Doosra dheema idea sahi greedy hai jisme palatna haath se hota hai: jab diya `i` andhera ho, to `s[i .. i + k - 1]` toggle karo. Ye sahi hai par har press `k` steps leta hai. Hamare dense tests par `k` lagbhag `10^5` ke saath lagbhag `10^5` presses hain, to `10^10` toggles. Bahut tez andar ke loop ke saath bhi C++ version 2 second se zyada leta hai.

### Optimal

**Step 1: hal blocks ka ek set hai.** Palatna modulo 2 par 1 jodne jaisa hai. Ek hi block par do presses 2 jodte hain, jo 0 hai: kuch nahi badalta. Aur presses ka kram maayne nahi rakhta, kyunki har diya bas ginta hai ki kitne presses ne use dhaka, modulo 2. To koi bhi hal alag block shuruaaton ke set ki tarah likha ja sakta hai, aur sabse chhota hal kabhi block dohraata nahi.

**Step 2: sabse left andhera diya press zaroori banata hai.** Diyon ko left se right process karo, aur maan lo `i` se pehle shuru hone wala har block tay ho chuka hai. Diya `i` `i - k + 1 .. i` par shuru hone wale blocks se dhaka hai. `i` par shuru hone wale ko chhod kar sab tay hain (`i` ke baad shuru hone wale use nahi dhakte). To:

- agar diya `i` abhi jal raha hai (tay presses ke baad), to `i` wala block **nahi** dabana chahiye;
- agar diya `i` abhi andhera hai, to `i` wala block **dabana hi** hai, kyunki diya `i` ko badalne ka ye aakhri mauka hai.

Agar diya `i` andhera hai aur `i` wala block fit nahi hota (`i + k > n`), to koi hal nahi: `-1` print karo.

To greedy kai me se ek choice nahi; ye **akela** set hai jo kaam kar sakta hai. Agar ye safal hota hai, to ye alag blocks ke sets me ekmatra hal hai, aur isliye sabse chhota bhi.

**Step 3: bina palate diya `i` ki haalat.** Diya `i` tab jal raha hai jab uski asli value, har dhakne wale press par ek baar palti hui, 1 ho. Doosre shabdon me:

```text
lit(i) = s[i] == '1'  XOR  (number of presses covering i is odd)
```

`p` par shuru hone wala press `p .. p + k - 1` dhakta hai. Ab tak kiye gaye un presses ki shuruaaton ki queue rakho jo abhi bhi current diye ko dhakte hain. Jab hum diya `i` par pahunchte hain, front press theek tab dhakna band karta hai jab `p + k <= i`, to hum use tab hatate hain. Queue ke presses theek wahi hain jo `i` ko dhakte hain, aur hume sirf unki ginti chahiye.

```text
active = empty queue; presses = 0
for i in 0 .. n - 1:
    if active not empty and front(active) + k <= i: pop front
    lit = (s[i] == '1') XOR (size(active) is odd)
    if not lit:
        if i + k > n: return -1
        push i; presses += 1
return presses
```

Har step me zyada se zyada ek press nikalta hai, kyunki shuruaatein alag hain aur hum har `i` check karte hain: `p` par shuru hua press theek `i = p + k` par nikalta hai.

### Pehle sample ka haath se run

`k = 3`, `s = 00010110`.

```text
i = 0: active = {}       s = 0, covered 0 times -> dark: press at 0, active = {0}
i = 1: active = {0}      s = 0, covered once    -> lit
i = 2: active = {0}      s = 0, covered once    -> lit
i = 3: 0 + 3 <= 3, drop  active = {}  s = 1     -> lit
i = 4: active = {}       s = 0                  -> dark: press at 4, active = {4}
i = 5: active = {4}      s = 1, covered once    -> dark: press at 5, active = {4, 5}
i = 6: active = {4, 5}   s = 1, covered twice   -> lit
i = 7: 4 + 3 <= 7, drop  active = {5}  s = 0, covered once -> lit
presses = 3
```

### Doosre sample ka haath se run

`k = 3`, `s = 11010`. Ye namumkin wala hai.

```text
i = 0: active = {}     s = 1 -> lit
i = 1: active = {}     s = 1 -> lit
i = 2: active = {}     s = 0 -> dark: 2 + 3 <= 5, press at 2, active = {2}
i = 3: active = {2}    s = 1, covered once -> dark: 3 + 3 > 5 -> return -1
```

Diya 3 par faisla zaroori hai (use dabana hi hai), par block fit nahi hota. Kyunki har hal ko wahi zaroori choices karni padtin, koi hal maujood nahi. Dekho chaal kitni jaldi ruk sakti hai: jaise hi ek diya atak jaaye, line ka baaki hissa maayne nahi rakhta.

### Chhoti line par brute force

"Zaroori" wale tark par bharosa karne ke liye har sambhav set ek baar dekhna madad karta hai. `k = 2` aur `s = 0011` lo. Blocks 0, 1 aur 2 se shuru hote hain, to `2^3 = 8` sets hain:

```text
set        row after the presses   all lit?
{}         0011                    no
{0}        1111                    yes   <- 1 press
{1}        0101                    no
{2}        0000                    no
{0, 1}     1001                    no
{0, 2}     1100                    no
{1, 2}     0110                    no
{0, 1, 2}  1010                    no
```

Theek ek set kaam karta hai, `{0}`, aur greedy use ek press me dhoondhta hai. Ye Step 2 ki ekmatra-ta kaam me hai: alag blocks ke sets me kabhi ek se zyada hal nahi hota.

### Wrong turns

**Wrong turn 1: asli line dekhna.** "Jahan `s[i] = 0` ho wahan press" pichhle presses ka asar nazarandaaz karta hai. Pehle sample me ye 0, 1, 2, 4 aur 7 par press karta hai, aur press 7 fit bhi nahi hota. Diye ki haalat asli value **aur** use dhakne wale presses ki parity hai.

**Wrong turn 2: line ka ant bhool jaana.** Jab `i + k > n`, to `i` par press ant ke bahar latkega. Statement ise allow nahi karta. Is check ke bina code namumkin lines ke liye ginti print karta hai, jaise doosre sample ke liye 2.

**Wrong turn 3: ek zyada lamba block.** Press ko `p + k < i` par hatana use uske block se ek diya zyada rakhta hai. Tab diya `p + k` par parity galat hai, aur kai lines ke liye jawab galat. Dhakne ka niyam ek baar likho, `p <= i <= p + k - 1`, aur hatane ka test usi se nikalo: `i >= p + k` par hatao.

**Wrong turn 4: haath se palatna.** Ye sahi hai, par `O(n · k)`. Queue (ya difference array, neeche dekho) ise `O(n)` banati hai.

**Wrong turn 5: chalaak choice ke liye search.** Kuch learners sochte hain "shayad pehle koi alag block dabane se ek press bach jaaye". Step 2 dikhata hai ki koi choice hai hi nahi. Yahan search ya DP par time lagana kuch nahi par time lagana hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya purana press `front + k <= i` par hatta hai? Haan, block `p .. p + k - 1` `i` se pehle khatam hota hai.
- Kya hatana diya `i` ki haalat padhne se **pehle** hota hai? Haan.
- Kya end check `i + k > n` press se pehle hota hai? Haan.
- Kya poori jalti line 0 lautati hai? Haan, koi press nahi hota.
- Kya ginti `int` ke liye kaafi chhoti hai? Haan, zyada se zyada `n`, par references phir bhi 64-bit use karte hain.

Languages par kuch baatein:

- **C++**: active presses ke liye `deque<int>`; parity ke liye `active.size() % 2`.
- **Java**: `head` aur `tail` ke saath `int[]` queue. Parity `(tail - head) % 2` hai.
- **Python**: `collections.deque`.
- **C**: `int` array queue.
- **JavaScript**: do indexes ke saath `Int32Array` queue.

[[code-tabs]]

Code ek loop aur ek queue hai. Sirf queue size ki parity maayne rakhti hai, par shuruaatein rakhne se theek pata chalta hai ki har press kab khatam hota hai.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: andhere diyon par shuru hote presses, aur purane presses apna block khatam hone par queue se nikalte hue.

[[visual:diya-flips-dry-run]]

### Time complexity kya hai?

Loop `n` baar chalta hai. Har press ek baar push aur zyada se zyada ek baar pop hota hai. To **time complexity** O(n) hai: `200000` steps, haath se palatne ke lagbhag `10^10` toggles ke against.

### Space complexity kya hai?

Sabse bure case me queue ke liye O(n). Asal me queue kabhi `k` se zyada shuruaatein nahi rakhti, kyunki shuruaat aane ke `k` steps baad nikal jaati hai. Java, C aur JavaScript ki array queue me hum phir bhi `n` slots rakhte hain, kyunki head aur tail sirf aage badhte hain; size `k` ka ring buffer bhi chalta.

### Difference array bhi yahi kaam karta hai

Queue ki jagah tum size `n + 1` ka ek array `ends` aur chalti parity `cur` rakh sakte ho. Jab `i` par press karo, `cur` palto aur `ends[i + k] ^= 1` mark karo. Har `i` par pehle `cur ^= ends[i]` lagao. Ye usi idea ka "difference array" nazariya hai: press `i` se `i + k - 1` tak haalat badalta hai, to uska ek start event aur ek end event hai. Dono nazariye O(n) lete hain. Queue "abhi bhi active presses" ke zyada kareeb hai, jis tarah S5 ne sikhaya.

### Greedy optimal kyun hai, ek baar phir

Yahan koi greedy "risk" nahi. Proof "ye choice acchi hai" nahi, balki "ye choice zaroori hai" hai. Diya `i` sirf `i - k + 1 .. i` par shuru hone wale blocks se badal sakta hai. Jab `i` se pehle ke blocks tay ho jaate hain, to `i` wala block aakhri hai jo diya `i` badal sakta hai, to uska use akele diya `i` se tay hota hai. Har hal ko bilkul wahi faisle karne padte hain, to alag blocks ke sets me zyada se zyada ek hal hai. Agar greedy use dhoondh leta hai, to uska size jawab hai; agar greedy atak jaata hai, to koi nahi.

Isse ye bhi samajh aata hai ki ginti zyada se zyada `n - k + 1` kyun hai: har block zyada se zyada ek baar use hota hai.

### Code ko ek baar phir padho

Loop ke andar teen lines ka kram maayne rakhta hai. Pehle khatam hua press hatao, phir haalat padho, phir shayad press karo. Agar tum pehle press karte aur phir hatate, to `i` wala press khud diya `i` ke liye kabhi ginta nahi. Agar tum hatane se pehle haalat padhte, to `i - 1` par khatam hua press diya `i` ko bhi palat deta.

`(s[i] == '1') != (count % 2 == 1)` do booleans ka XOR hai. Ye padhta hai: "abhi jal raha hai agar jal raha tha aur even baar dhaka gaya, ya andhera tha aur odd baar dhaka gaya".

### Dheema idea sach me dheema kyun hai

Dense anti test par lagbhag 95 percent blocks jawab me hain, aur `n = 200000` ke saath `k` `100000` hai. Ye lagbhag `95000` presses hain, har ek `100000` diye toggle karta: `9.5 · 10^9` toggles. Jise compiler chaudi vector instructions me badal de, aisa loop bhi lagbhag 2 second leta hai. Queue version `200000` chhote steps karta hai.

### Ek niyam jo chalaak lagta hai aur galat hai

Ek aam idea hai "andhere diyon ka har run dhoondho aur use `k` ke tukdon me dabao". `k = 3` ke saath `000` par ye sahi hai: ek press. Par press apne block ke andar ke **jalte** diyon ko bhi palatta hai, aur blocks overlap hone par runs azaad nahi rehte. `k = 2` ke saath `0100` lo. Runs `0` aur `00` hain. "Har run dabao" pehle run ke liye `0..1` dabayega (diya 1 andhera karte hue) aur doosre ke liye `2..3`: line `1011` banti hai, jalti nahi. Zaroori chaal deti hai: 0 par press (`1000`), 1 par press (`1110`), aur ab diya 3 andhera hai aur fit hone wala koi block nahi bacha: `-1`. Asal me presses ka koi set ye line nahi jalata. Run wala idea sirf tab sahi hai jab presses `k` tak **koi bhi** lambai ke ho sakein, jo alag problem hai (follow-ups dekho).

### Teesre example ka haath se run

`k = 2`, `s = 10000001`. Ye aise presses dikhata hai jo kabhi ant se overlap nahi karte.

```text
i = 0: s = 1                         -> lit
i = 1: s = 0                         -> dark: press at 1, active = {1}
i = 2: s = 0, covered once           -> lit
i = 3: drop 1 (1 + 2 <= 3); s = 0    -> dark: press at 3, active = {3}
i = 4: s = 0, covered once           -> lit
i = 5: drop 3; s = 0                 -> dark: press at 5, active = {5}
i = 6: s = 0, covered once           -> lit
i = 7: drop 5; s = 1                 -> lit
presses = 3
```

Har press ek saath do andhere diye jalata hai, to chhah andhere diyon ko teen presses chahiye. Yahan queue kabhi ek se zyada shuruaat nahi rakhti, kyunki presses overlap nahi karte. Pehle sample me 4 aur 5 ke presses overlap karte hain, aur diya 6 par queue do shuruaatein rakhti hai, isiliye diya 6 (asal me jalta) phir jalta hi rehta hai.

### Dilchasp observations

- Jawab, agar hai, blocks ke set ki tarah **ekmatra** hai. To "sabse kam" wahi hai jo "akela". "Sabse kam moves" problem ke liye ye anokha hai aur interview me notice karne layak.
- `k = 1` ke saath jawab `0` ki ginti hai, aur hamesha maujood hai. `k = 2` aur zyada ke saath kai lines ka koi jawab hi nahi.
- `k = n` ke saath sirf ek block hai: 0, 1 ya `-1`.
- `0` ginne se jawab pata nahi chalta. `k = 2` ke saath line `0110` me do andhere diye hain, par use teen presses chahiye: 0 par (`1010`), 1 par (`1100`) aur 2 par (`1111`). Sirf left-se-right chaal jaanti hai.
- Agar lakshya "sab jalte" ki jagah "sab andhere" hota, to pehle `s` ka har character palto aur wahi problem hal karo.

### Do dimensions me wahi idea

Ek mashhoor puzzle ise grid tak le jaata hai: press ek cell aur uske padosiyon ko palatta hai, aur tum saare cells jalana chahte ho. Wahan pehli row zaroori **nahi**, kyunki pehli row ka cell neeche wali row se bhi theek ho sakta hai. Standard chaal hai pehli row ke liye har choice aazmana (`m` columns ke liye `2^m` choices), aur phir har agli row zaroori hai, bilkul hamari chaal jaisi: row `r` ka andhera cell sirf uske neeche wale cell ko dabane se theek ho sakta hai. To ek-dimension wali zaroori chaal do-dimension wale puzzle ka andar ka loop hai. Ye accha udaharan hai ki S5 ka ek chhota, saaf idea kaise ek mushkil problem ka hissa ban jaata hai.

### Kisi bhi jawab ke tez checks

- Jawab `-1` hai ya 0 aur `n - k + 1` ke beech.
- Print hue presses line par haath se lagao (chhote tests par) aur check karo ki har diya jal raha hai.
- `k = 1` ke liye jawab `0` ki ginti ke barabar hai.
- Poori jalti line 0 deti hai; `n` jab `k` se divisible ho to poori andheri line `n / k` deti hai, aur `n` jab `k` se divisible na ho to poori andheri line `-1` deti hai.

### Hamare anti tests kaise bane hain

- **Dense hal hone wali lines**: poori jalti line se shuru karke 95 percent blocks dabao. Greedy ko sab dhoondhne hain, aur haath se palatna `10^10` toggles leta hai.
- **Ant ke paas ek extra andhere diye wali lines**: namumkin, gaayab end check ke against.
- **Random lines**: lagbhag hamesha namumkin, aur ye asli line use karne wale codes pakadti hain.
- Chhote `k` ke saath **kam presses wali hal hone wali lines**: presses kam hain, window off-by-ones ke against.

### Apna code kaise test karo

Subset brute force chhota aur exact hai. 12 tak lambai ki saari lines aur har `k` par compare karo. Phir poori jalti line par random blocks dabakar hal hone wali lines banao: tumhe pata hai hal maujood hai, to `-1` bug hoga. Aakhir me speed ke liye bade `k` wali ek dense line chalao.

### Aam galtiyan

Inme se zyaadatar window ke kinaron ke baare me hain.

- Current haalat ki jagah asli line use karna.
- Right ant par block fit hone ka check nahi.
- Press ko ek step der se ya jaldi hatana.
- Khatam hua press hatane se pehle haalat padhna.
- Har press par `k` diye palatna: sahi, par bahut dheema.
- Jab har choice zaroori ho tab chalaak search dhoondhna.
- Andhere diyon ke har run ko tukdon me dabana, jaise block ke andar ke jalte diye jalte hi rahein.
- Chaal atakne par `-1` ki jagah 0 print karna, kyunki counter bina check ke print hua.

### Hamare tests ke edge cases

Ek jalta diya, ek andhera diya, ek block jo poori line hai (sab andhere, aur mile-jule), do alag andhere jode, `k` se divisible `n` ke saath sab andhere, `k = 1`, lines jo theek hone layak lagti hain par nahi, jalte siron ke beech andhera beech ka hissa, lamba block jo fit nahi hota, poori jalti line, ant ke paas andhera diya, aur bade `k` wali dense lines.

### Asli duniya me ye kahan dikhta hai

Har wo machine jo ek baar me padosiyon ka tay size ka group badalti hai is shape ki hai: printer head jo pixels ki patti toggle kare, road roller jo theek `k` metre dhake, grouped switches wala stage ka light controller. Jab bhi sabse left atka spot sirf ek action se theek ho sakta hai, plan left se right khud banta hai, aur active actions ki queue use tez rakhti hai.

Society ke gate par hi, Sunil bhau ye chaal chalk ke saath bina kisi maths ke chala sakte hain. Wo left sire par khade hokar right chalte hain. Jab bhi saamne ka diya andhera ho, wo remote dabate hain jiska block wahan se shuru ho, aur zameen par wahan ek chhota tick lagate hain jahan wo block khatam hoga. Har baar jab wo kisi tick ke paar jaate hain, ek press aage ke diyon par asar daalna band kar deta hai. Aage bache ticks ginna, odd ya even, batata hai ki agla diya palta gaya ya nahi. Wo chalk-aur-tick wala tareeka bilkul hamari queue hai.

### Interview follow-ups

- "Presses print karo." Shuruaatein push karte waqt print karo.
- "Remote `k` tak **kisi bhi** lambai ka block palat sakta hai." Ab choice azaad hai: andhere diyon ke har poore run ko `k` tak ke tukdon me dabao, aur jawab `ceil(run / k)` ka jod hai.
- "Do lines, aur ek press dono me same block palatta hai." Agar dono lines ko mel khaana hai to zaroori tark column dar column ab bhi chalta hai; warna ye turant namumkin ho sakta hai.
- "Har press ki keemat alag hai, is par nirbhar ki wo kahan shuru hota hai." Phir bhi koi choice nahi: zaroori set ekmatra hal hai, to keemat bas uska jod hai.
- "Same `k` ke saath kai lines ka jawab do." Har line azaad hai, aur har ek O(n) leti hai, to total lambaiyon ka jod hai.
- "Line ko saare jalte ki jagah ek target pattern se milao." Line ko target se XOR karo aur saare zero ya saare one ke liye usi tarah hal karo.

**Reflection: jab sabse left anhal spot ko theek karne ka theek ek tareeka ho, to greedy zaroori hai aur isliye optimal. Abhi bhi active actions ki queue "`k` cheezein palto" ko "active wale gino" me badal deti hai, aur poori chaal O(n) hai.**
