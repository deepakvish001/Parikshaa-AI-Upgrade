## Samasya

**`n` lowercase letters ka ek boat naam `s` diya hai. Aage (front par) kam se kam letters jodo taaki poora naya naam mirror ho (dono sire se ek jaisa padha jaaye). Kitne letters jode aur naya naam print karo.**

```
Input:
10
nitinkumar

Output:
5
ramuknitinkumar
```

Naam `nitin` se shuru hota hai, jo pehle se mirror hai. Sirf `kumar` bahar nikla hua hai, isliye uske 5 letters ulte kram me aage jodte hain, `ramuk`. Naya naam `ramuknitinkumar` dono taraf se ek jaisa padha jaata hai. Aage ke koi 4 letters ye nahi kar sakte.

## Samasya samjho

Code par seedhe mat koodo. Yahan sab kuch tay karne wale shabd hain **aage (front par)**, **kam se kam** aur **naya naam**.

- Hum letters sirf **jod** sakte hain, aur sirf **aage** (left sire par). `s` ke letters badal, hata ya khiska nahi sakte, aur peeche ya beech me nahi jod sakte. Naya naam kisi jode gaye string `x` ke liye `x + s` hai.
- Naya naam **mirror** hona chahiye: left se right aur right se left ek jaisa.
- Humein **kam se kam** jode gaye letters chahiye, `k = |x|`, aur hum `k` aur naya naam print karte hain.

> **Note:** Interview me poochho "kya letters sirf aage jod sakta hoon, ya kahin bhi?" Kahin bhi jodna, kam se kam insertions ke saath, ek alag samasya hai jisme `(i, j)` par dynamic programming lagta hai. Sirf aage jodne ka ek chhota, saaf jawab hai. 1 sawaal sahi samasya chun leta hai.

Hal jaanne se pehle hum uski shakal jaante hain:

```
read n and s -> find how much of s can stay "as is" at the start of the mirror -> x = the rest of s, reversed -> print |x| and x + s
```

### Input ke baare me sawaal

- Naam kitna lamba hai? **1 se 5000 letters tak.** Ye kabhi khaali nahi hota.
- Kaun se characters? **Sirf `a` se `z`,** spaces nahi, isliye naam 1 token hai.
- Kya naam pehle se mirror ho sakta hai? **Haan.** Tab kuch nahi judta: `k = 0`.
- Kya naam me sirf 1 letter ho sakta hai? **Haan.** Akela letter mirror hai, isliye `k = 0` aur naya naam wahi letter hai.
- Kya naam ki koi shuruaat 1 letter se lambi mirror na ho, jaise `abcd`? **Haan.** Tab `k = n - 1`, sabse zyada mumkin.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Aakhri `n - 1` letters ulte jodna hamesha chalta hai: `dcb + abcd = dcbabcd`. Isliye `k ≤ n - 1`.
- Naya naam kitna lamba hai? **`n + k` letters, zyada se zyada `2n - 1 = 9999`.**
- **Kya naya naam unique hai?** Haan, aur kyun, ye dekho. Naye naam `x + s` me `n + k` letters hain aur wo `s` par khatam hota hai. Mirror me pehle `k` letters aakhri `k` letters ulte hote hain. Aakhri `k` letters `s` ke aakhri `k` letters hain. Isliye `x` theek `s` ke aakhri `k` letters, ulte, hone chahiye. `k` tay hote hi naya naam tay ho jaata hai. Isliye humein sirf sabse chhota `k` chahiye.

Wo aakhri baat poori samasya ki chaabi hai.

**Ek tasveer jo madad karti hai.** Naye naam ko kaagaz ki ek patti par likho aur use uske centre par modo taaki 2 aadhe ek doosre ke upar aa jaayein. Mirror me har letter ek barabar letter par girta hai. Original naam `s` patti ka right sira bharta hai, aur jode gaye letters left sira. Modne ki line `s` ke andar kahin, uski shuruaat ke paas, padti hai: mod ke left wale `s` ke letters `s` ke hi doosre letters par girte hain, aur door right wale `s` ke letters jode gaye letters par. Isliye `s` ki shuruaat ka ek piece khud par mudna chahiye, matlab wo mirror hai, aur `s` ka baaki hissa, ulta, jode gaye hisse me copy hota hai. Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch naam haath se try karte hain.

**Example 1:** `nitinkumar` → `5`, `ramuknitinkumar`.

**Kyun ye example?** Ye aam case hai: shuruaat me ek mirror (`nitin`), phir wo letters jo kisi mirror ka hissa nahi. Ye dikhata hai ki shuruaat wale mirror ki length jawab tay karti hai: `10 - 5 = 5`.

**Example 2:** `radar` → `0`, `radar`.

**Kyun ye example?** Naam pehle se mirror hai, isliye kuch nahi judta aur doosri line naam khud hai. Jo solution maanta hai ki "kam se kam 1 letter jodna padega" wo yahan fail hota hai.

**Example 3:** `abcd` → `3`, `dcbabcd`.

**Kyun ye example?** 1 letter se lambi koi shuruaat mirror nahi, isliye 3 letters judte hain, sabse zyada mumkin. Akela letter `a` naye naam ka beech ban jaata hai.

**Example 4:** `abaab` → `2`, `baabaab`.

**Kyun ye example?** Shuruaat ka mirror, `aba`, naam ka akela mirror nahi: `baab` (index 1 se 4) ek lamba mirror hai, par wo index 0 se shuru nahi hota, isliye wo madad nahi karta. Sirf wo mirrors gine jaate hain jo **index 0 se shuru** hote hain.

Index 0 se shuru karke Example 1 haath se nikaalte hain. Naam `n i t i n k u m a r` hai. Maan lo hum `k` letters jodte hain. Tab naye naam me `10 + k` letters hain aur wo poore `s` par khatam hota hai. Mirror me `s` ke letters kahan baithte hain?

- `k = 0` ke saath naya naam khud `nitinkumar` hai. Uska pehla letter `n` uske aakhri letter `r` ke barabar hona chahiye. Alag hain. Nahi chalega.
- `k = 1` ke saath joda gaya letter `r` hai (aakhri letter ulta): `rnitinkumar`. Ab `s` ke wo letters jaancho jo jode gaye hisse se match nahi hote. Naye naam me 11 letters hain; joda gaya `r` aakhri `r` ke saath jodi banata hai. Baaki, `nitinkuma`, khud mirror hona chahiye. `n` aur `a` alag hain. Nahi chalega.
- `k = 2` ke saath: joda gaya hissa `ar` aakhri 2 letters ke saath jodi banata hai, aur `nitinkum` mirror hona chahiye. `n` aur `m` alag hain.
- `k = 3` ke saath: `nitinku` mirror hona chahiye. `n` aur `u` alag hain.
- `k = 4` ke saath: `nitink` mirror hona chahiye. `n` aur `k` alag hain.
- `k = 5` ke saath: `nitin` mirror hona chahiye. Hai!

To `k = 5`, aur joda gaya hissa aakhri 5 letters ulte hain: `ramuk`.

Observations:

- **`k` letters jodna theek tab chalta hai jab `s` ke pehle `n - k` letters mirror banate hain.** Joda gaya hissa `s` ke aakhri `k` letters se jodi banata hai; naye naam ke beech me jo bachta hai wo `s` ki shuruaat hai, aur use khud ka mirror hona chahiye.
- **Isliye kam se kam letters matlab sabse lambi mirror shuruaat.** Agar `p` `s` ke sabse lambe mirror prefix ki length hai, to `k = n - p`.
- **`p` kam se kam 1 hai,** kyunki akela letter mirror hai. Isliye `k ≤ n - 1`, jaisa humne dekha.
- **Jode gaye letters `s[p..n - 1]` ulte hain,** aur naya naam `reverse(s[p..n - 1]) + s` hai.

Pehle observation ko theek se prove karte hain, kyunki poora hal usi par khada hai. Naya naam `F = x + s` ho jahan `|x| = k`, to `F` me `n + k` letters hain. `F` mirror hai matlab har `i` ke liye `F[i] = F[n + k - 1 - i]`. Block `F[k .. n - 1]` dekho, jo `s[0 .. n - k - 1]` hai, `s` ke pehle `n - k` letters. Position `k + j` ka mirror saathi `n - 1 - j` hai, aur `j` 0 se `n - k - 1` tak ke liye wo `n - 1` se neeche `k` tak chalta hai: block khud par hi map hota hai. To agar `F` mirror hai, `s` ke pehle `n - k` letters mirror banate hain. Aur ulta: agar `s[0 .. n - k - 1]` mirror hai, to `x = reverse(s[n - k .. n - 1])` rakho. Tab `F = reverse(R) + P + R` hai jahan `P` mirror shuruaat hai aur `R` baaki, aur wo dono taraf se ek jaisa padha jaata hai.

**Pehle ek galat mod.** "Letters jod kar mirror banao" sunne me naam ke ant ke baare me lagta hai, to koi `s` ke **ant** par sabse lamba mirror dhoondhta hai aur shuruaat ko, ulta karke, **peeche** jodta hai. `nitinkumar` par ant ka sabse lamba mirror sirf `r` hai, to ye peeche 9 letters jodta hai: `nitinkumaramuknitin`. **Par ye galat jawab deta hai!** Wo naam mirror hai, par letters galat sire par jode gaye, aur ginti 5 ki jagah 9 hai. **Seekh: jis taraf letters jod sakte ho wahi tay karta hai ki kaunsa mirror chahiye. Aage jodna `s` ki shuruaat ko beech me rakhta hai, isliye shuruaat ka sabse lamba mirror chahiye.**

**Doosra galat mod.** Koi jaanta hai ki "ek mirror prefix" chahiye aur prefixes ko chhote se lambe tak jaanchta hai, pehle mirror par ruk kar. Par akela letter hamesha mirror hai, isliye khoj turant `p = 1` par ruk jaati hai aur har baar `n - 1` letters jodti hai. `nitinkumar` par ye 9 print karta hai. **Par ye galat jawab deta hai!** Humein **sabse lamba** mirror prefix chahiye. **Seekh: jab kisi gun wali sabse badi cheez dhoondho, to bade sire se dhoondho aur pehli safalta par ruko, ya sab dhoondho aur maximum rakho. Chhote sire se pehli safalta par rukna sabse chhoti cheez deta hai.**

### Brute force

Seedha tareeka `k = 0, 1, 2, ...` try karta hai aur har baar poora naya naam banata hai. Har `k` ke liye sirf 1 ummeedwar hai (aakhri `k` letters ulte, aage), to:

```
for k = 0 .. n - 1:
    name = reverse(s[n - k .. n - 1]) + s
    if name == reverse(name): print k, name; stop
```

Ye saaf taur par sahi hai: ye ginti badhte kram me try karta hai, aur har ginti ke liye ekmaatra mumkin naam try karta hai.

Ye kitna slow hai? Har `k` ke liye ye `n + k` letters ka string banata aur ulta karta hai: lagbhag `2(n + k)` steps. Worst case me (`abcd...`, jahan `k = n - 1`) total lagbhag `3n²` hai, yaani `n = 5000` ke liye `7.5 · 10^7` saade steps. **Ye bahut slow nahi hai.** C++ ya Java me ye ek second se kaafi kam me chalta hai, aur Python me bhi, jahan strings compare karna C me chalta hai, ye fast hai.

Isliye is samasya me koi aisa slow idea nahi jise tests `n ≤ 5000` par saza de sakein: brute force pehle hi O(n²) hai, neeche wale hal ke hi order ka. Phir bhi hum 2 tarah se behtar karte hain jo maayne rakhte hain. Pehla, brute force har `k` ke liye 2 strings copy karta hai, jabki neeche wala hal ant tak kuch copy nahi karta aur har check pehle mismatch par rok deta hai. Doosra, hal asli dhaanche, "sabse lamba mirror prefix", ko saaf dikhata hai, aur yahi idea tab chahiye jab `n` `10^6` tak badhe aur O(n²) theek na rahe (follow-ups dekho).

### Optimal

**Prefix lengths ko sabse lambe se neeche jaanch kar sabse lamba mirror prefix dhoondho.**

```
p = 1
for L = n down to 1:
    if s[0 .. L - 1] is a mirror: p = L; stop
k = n - p
print k, reverse(s[p .. n - 1]) + s
```

Har check 2 pointers use karta hai: `a = 0`, `b = L - 1`, jab tak `s[a] == s[b]` unhe andar khiskao, aur prefix tab mirror hai jab wo milein ya ek doosre ko paar karein. Pehli length jo paas hoti hai wahi sabse badi hai, isliye wahin ruk jaate hain. Loop der se der `L = 1` par ruk jaata hai, kyunki 1 letter mirror hai.

Example 1, `nitinkumar`, chalaate hain:

| L | prefix | first pair | mirror? |
|---|---|---|---|
| 10 | `nitinkumar` | `n` / `r` | no |
| 9 | `nitinkuma` | `n` / `a` | no |
| 8 | `nitinkum` | `n` / `m` | no |
| 7 | `nitinku` | `n` / `u` | no |
| 6 | `nitink` | `n` / `k` | no |
| 5 | `nitin` | `n` / `n`, `i` / `i`, then the middle | yes |

To `p = 5`, `k = 10 - 5 = 5`, aur joda gaya hissa `s[5..9] = kumar` ulta, `ramuk`, hai. Output `5` aur `ramuknitinkumar` hai, haath wale run jaisa. Dekho fail hone wale checks kitne saste hain: har ek apne pehle pair par ruk jaata hai.

Example 4, `abaab`, jaanchta hai `abaab` (`a` / `b`, nahi), `abaa` (`a` / `a`, phir `b` / `a`, nahi), `aba` (haan). To `p = 3`, `k = 2`, aur naya naam `ba + abaab = baabaab` hai. Naam ke andar ka lamba mirror `baab` kabhi dekha hi nahi jaata, jo sahi hai, kyunki wo index 0 se shuru nahi hota.

Ek naam jahan check gehra chalta hai: `aaabaaaa` (8 letters). Saare 8 letters ka check `a` / `a`, `a` / `a`, `a` / `a` aur phir 4th pair par `b` / `a` compare karta hai, aur tab jaakar fail hota hai. 7 letters ka check, `aaabaaa`, beech ke `b` tak chalta hai aur paas hota hai. To `p = 7`, `k = 1`, aur naya naam `a + aaabaaaa = aaaabaaaa` hai. Aise naam, jinme barabar letters ka lamba run 1 alag letter se toota ho, checks ko mehnga banate hain, aur bade tests unhe use karte hain.

**Worst case me ye kitna kaam hai?** Length `L` ka check zyada se zyada `L / 2` pairs leta hai, isliye saare checks milkar zyada se zyada `n² / 4`, yaani `n = 5000` ke liye lagbhag `6.25 · 10^6` pair comparisons. Zyaadatar asli naam bahut saste hain, kyunki fail hone wala check aksar pehle pair par ruk jaata hai. Mehnge naam wo hain jinke lambe prefixes "lagbhag mirror" hain, jaise `aaaabaaaaaaa...`, jahan kai checks fail hone se pehle gehre chalte hain. Tests me aise naam hain.

> **Note:** C++ ki line `string front(s.rbegin(), s.rbegin() + (n - p))` ulta tail 1 step me banati hai: `rbegin()` string ko uske aakhri letter se peeche ki taraf chalta hai, aur wahan se `n - p` letters theek `s[p..n - 1]` ulte hain. Java me `StringBuilder` aur `n - 1` se neeche `p` tak ka loop wahi karta hai.

**C++.**

```cpp
bool mirrorPrefix(const string& s, int len) {
    int a = 0, b = len - 1;
    while (a < b && s[a] == s[b]) { a++; b--; }
    return a >= b;
}

// in main:
int p = 1;
for (int L = n; L >= 1; L--) {
    if (mirrorPrefix(s, L)) { p = L; break; }
}
string front(s.rbegin(), s.rbegin() + (n - p));
cout << n - p << '\n' << front << s << '\n';
```

Helper ka naam `reverse` ya `count` nahi hai: ye standard functions ke naam hain, aur apne helper ke liye inhe use karna takra sakta hai. `const string&` har call par naam ko copy kiye bina bhejta hai.

**Java.**

```java
static boolean mirrorPrefix(char[] s, int len) {
    int a = 0, b = len - 1;
    while (a < b && s[a] == s[b]) { a++; b--; }
    return a >= b;
}

// in main:
int p = 1;
for (int L = n; L >= 1; L--) {
    if (mirrorPrefix(s, L)) { p = L; break; }
}
StringBuilder out = new StringBuilder();
out.append(n - p).append('\n');
for (int i = n - 1; i >= p; i--) out.append(s[i]);
out.append(s).append('\n');
```

`char[]` ke saath `out.append(s)` uske letters jodta hai, object ka address nahi. Ye Java ki ek jaanne layak baat hai: `append(char[])` maujood hai, jabki string ke andar `+` se `char[]` print karna `[C@1b6d3586` jaisa kuch deta hai.

**Python ke liye ek note.** Python reference prefix ko `s[:L] == s[:L][::-1]` se jaanchta hai. Ye prefix ko do baar copy karta hai, par copy aur comparison C me chalte hain, isliye 5000 letters tak ke `n = 5000` checks bhi second ka ek hissa lete hain. 2 pointers wala Python loop bhi yahan paas hota, kyunki pairs ki kul ginti zyada se zyada lagbhag `6.25 · 10^6` hai.

**Complexity ke dabbe.** Checks worst case me O(n²) lete hain, output O(n), aur extra space output ke liye O(n). Kya behtar kar sakte hain? Haan: `s` ka sabse lamba mirror prefix `s` ka wo sabse lamba prefix hai jo `reverse(s)` ke ek suffix ke barabar ho, aur `s + "#" + reverse(s)` ka KMP prefix function use O(n) me dhoondh leta hai. Hashing bhi chalti hai. `n ≤ 5000` ke liye seedha check kaafi hai, aur tez tareeke isi idea ko tez karte hain.

## Code likho

Agar "kam se kam letters = n − (sabse lamba mirror prefix)" saaf hai, to code chhota hai. Pehle sanity checks:

- Kya loop `L = n` se **neeche** 1 tak jaata hai aur pehle mirror par rukta hai?
- Kya isme `L = n` shaamil hai, taaki pehle se mirror naam ko `k = 0` mile?
- Kya check **prefix** ke dono siron, `0` aur `L - 1`, se hai, poore naam se nahi?
- Kya joda gaya hissa `s[p..n - 1]` ulta hai, `s[0..p - 1]` nahi aur poora naam nahi?
- Kya naya naam joda gaya hissa aur **uske baad** poora `s` hai?
- Kya pehli output line `n - p` hai, jode gaye letters ki ginti, `p` nahi?

**Apna output khud jaancho.** 3 jaldi wale tests is samasya ke lagbhag har bug ko pakad lete hain, aur unhe expected answer nahi chahiye: naye naam me theek `n + k` letters hain; wo `s` par **khatam hota hai** (to kuch badla nahi gaya ya peeche nahi joda gaya); aur wo ulta padhne par same hai. 4th test ke liye doosra tareeka chahiye: brute force ko wahi `k` milna chahiye. Practice karte waqt in 4 checks ko ek chhoti script me likho aur 2 ya 3 letters ke random naamon par chalao. Is editorial ka har galat idea kuch hi koshish me kam se kam 1 check me fail hota hai.

**Padhne aur print karne ke baare me.** Naam 1 token hai, isliye aam fast readers chalte hain. Doosri output line me 9999 tak letters hain; use 1 string me banao (C++ `string`, Java `StringBuilder`, C buffer, Python aur JavaScript join) aur ek baar print karo.

[[code-tabs]]

C++ aur Java code milte hain: 2-pointer helper, sabse lambe prefix se neeche ka loop, aur naam ke aage likha ulta tail. C version `2n + 2` bytes ka 1 buffer pehle ulte tail aur phir naam se bharta hai. JavaScript tail ko `split("").reverse().join("")` se ulta karta hai, jo `a` se `z` letters ke liye theek hai.

## Jaancho aur seekho

Code ko Sample 1, `nitinkumar`, par chalaate hain. Hum har try ki gayi prefix length dekhte hain, 10 se neeche, pehle mirror tak.

[[visual:front-mirror-dry-run]]

10, 9, 8, 7 aur 6 letters ke prefixes apne pehle pair par fail hote hain. 5 letters ka prefix `nitin` mirror hai, isliye 5 letters, `ramuk`, aage judte hain.

**Time complexity:** checks ke liye worst case me O(n²), `n = 5000` ke liye lagbhag `n² / 4 = 6.25 · 10^6` pair comparisons, plus output banane ke liye O(n). **Space complexity:** naye naam ke liye O(n).

Dilchasp observations:

- **Jis taraf jod sakte ho wahi tay karta hai ki kaunsa mirror chahiye.** Aage jodna `s` ki shuruaat ko naye naam ke beech me rakhta hai, isliye sabse lamba mirror **prefix** maayne rakhta hai. Peeche jodne ke liye sabse lamba mirror **suffix** chahiye hota.
- **Kam se kam jodna = sabse lamba hissa jo jaisa hai waisa reh sake.** Bahut si "kam se kam operations" wali samasyaayein "sabse lamba piece jo pehle se theek hai" ban jaati hain.
- **Jawab unique hai.** `k` tay hote hi jode gaye letters majboor hain, isliye tie ke niyam ki chinta nahi.
- **Sabse bade ke liye bade sire se dhoondho.** `L = n` se neeche jaana aur pehle mirror par rukna 1 pass me sabse lamba deta hai.
- **Har samasya ka slow brute force nahi hota.** Yahan seedha brute force pehle hi O(n²) hai; faayda saafi aur O(n) tareekon tak saaf raasta hai.

Humne kaise test kiya:

- Brute force, jo `k = 0, 1, 2, ...` try karta hai, ne har chhota test check kiya.
- Pehle se mirror naam (`radar`, 1 letter dohraaya) loop ko `n - 1` se shuru karna pakadte hain.
- Wo naam jinke ant par lamba mirror aur shuruaat par chhota hai, peeche jodna pakadte hain.
- Lagbhag har test me 1 letter se lamba mirror prefix hai, jo chhote sire se dhoondhna pakadta hai.
- `abcd...` jaise naam, jinki koi shuruaat 1 letter se lambi mirror nahi, sabse bada `k` aur sabse lamba output, 9999 letters, dete hain.
- `aaaa...ab` aur `aaaabaaaa...` jaise naam checks ko fail hone se pehle gehra chalaate hain.

**Time-limit wala test kyun nahi hai.** Is level ke practice problems me aksar ek test hota hai jahan slow solution ka time khatam ho jaata hai. Yahan hum ek nyaayi slow solution nahi bana sake: seedha brute force hal ki tarah O(n²) hai, aur `n ≤ 5000` par dono C++ me kuch milliseconds me khatam hote hain. Unhe alag karne jitna `n` badhaane ke liye follow-ups wale O(n) tareeke chahiye, jo ye chapter abhi nahi sikhata. Isliye tests galat jawabon par nishana lagate hain: 3 alag galat idea, har ek pakda gaya.

Aam galtiyan:

- Peeche jodna, ya sabse lamba mirror suffix use karna.
- Prefix lengths ko 1 se upar jaanchna aur pehle mirror par rukna, jo hamesha 1 letter hai.
- Loop `n - 1` se shuru karna aur poora naam kabhi try na karna.
- Galat hissa ulta karna: jode gaye letters **tail** `s[p..n - 1]` ulte hain.
- Pehli line par `n - p` ki jagah `p` print karna.

Is chapter ke related problems: `longest-mirror-chant` (kahin bhi sabse lamba mirror piece, har beech ke chaaron taraf badha kar), `mirror-pieces-count` (kitne mirror pieces hain) aur `distinct-mirror-words` (kitne alag dikhne wale mirror pieces hain).

Interview follow-ups:

- **Agar `n` `10^6` tak ho?** `t = s + "#" + reverse(s)` aur uska KMP prefix function banao. Aakhri value `s` ke us sabse lambe prefix ki length hai jo `reverse(s)` ke suffix ke barabar ho, jo theek sabse lamba mirror prefix hai. O(n) time. Ye kyun chalta hai? Length `L` ka `s` ka prefix theek tab mirror hai jab wo apne ulte ke barabar ho, aur us prefix ka ulta `reverse(s)` ke aakhri `L` letters hain. To humein `s` ka wo sabse lamba prefix chahiye jo `reverse(s)` ka suffix bhi ho, aur "sabse lamba prefix jo suffix bhi ho" theek wahi hai jo prefix function nikaalta hai. `#` match ko jod ke paar jaane se rokta hai.
- **Agar letters sirf peeche jode ja sakein?** Iski jagah sabse lamba mirror suffix dhoondho, aur shuruaat ko ulta karke peeche jodo. Ye `reverse(s)` par wahi samasya hai.
- **Agar letters kahin bhi daale ja sakein?** Kam se kam insertions `n` minus sabse lamba mirror **subsequence** hai, jo `(i, j)` par dynamic programming se O(n²) me milta hai.
- **Agar har jode gaye letter ki keemat ho, aur dono sire par jod sakte ho?** 2 vikalp compare karo: aage wala plan (ulte tail ki keemat) aur peeche wala plan (ulte head ki keemat), aur sasta chuno.
- **Agar wo naye naam ko dictionary order me sabse chhota bhi chahein?** Chunne ko kuch nahi: sabse chhote `k` ke liye jode gaye letters majboor hain, isliye naam pehle se unique hai. Ye kehna, chhote proof ke saath, khud me ek achha jawab hai.
- **Agar theek karne ko kai naam hon?** Har ek alag hai; kul length ki limit ke saath O(n) tareeka poore kaam ko linear rakhta hai.

**Revision card:** naya naam = `x + s` theek tab mirror hai jab `s` ke pehle `n - |x|` letters mirror hon; isliye sabse lamba mirror prefix `p` dhoondho (`L = n` se neeche jaancho, pehle mirror par ruko), `s[p..n - 1]` ulta aage jodo, `k = n - p`; jawab unique; yahan O(n²), `s + "#" + reverse(s)` par KMP ke saath O(n).

**Jab samasya kam se kam jodna poochhe, to poochho ki input ka kaunsa hissa bilkul waisa hi reh sakta hai: jawab baaki hissa hai, aur jo hissa rehta hai wo aksar wahi "sabse lamba achha piece" hota hai jise dhoondhna tumhe pehle se aata hai.**
