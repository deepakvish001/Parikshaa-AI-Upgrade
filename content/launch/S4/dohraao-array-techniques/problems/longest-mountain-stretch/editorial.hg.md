## Samasya

**Ek route par `n` oonchaaiyan `h[1..n]` di hain. Saath wali readings ka wo sabse lamba block dhoondho jo strictly upar jaata hai aur phir strictly neeche, kam se kam 1 kadam upar aur kam se kam 1 kadam neeche. Usme kitni readings hain wo print karo, ya 0 agar aisa koi block nahi.**

```
Input:
13
3 5 4 1 4 7 3 2 5 6 8 5 1

Output:
6
```

Route me 3 hills hain: `3 5 4 1` (top 5, 4 readings), `1 4 7 3 2` (top 7, 5 readings) aur `2 5 6 8 5 1` (top 8, 6 readings). Sabse lambi me 6 readings hain, to hum 6 print karte hain.

Ye ek checkpoint problem hai. Statement nahi batata ki kaunsi technique lagani hai, to pehla kaam sawaal ki shakal pehchaanna hai.

## Samasya samjho

Turant code par mat koodo. Pehle hill ki paribhasha ekdum saaf karo, kyunki paribhasha ka har shabd code me ek `if` banta hai.

Hill saath-saath wali readings ka ek block `h[l..r]` hai. Iske andar ek **top** `t` hai, `l` aur `r` ke strictly beech me. Top se pehle har kadam chadhta hai: `h[l] < h[l + 1] < ... < h[t]`. Top ke baad har kadam utarta hai: `h[t] > h[t + 1] > ... > h[r]`.

Dheere padho aur niyam nikaalo:

- **Lagaatar.** Readings chhod nahi sakte. Hill ek block hai, koi bhi subsequence nahi.
- **Strict.** `<` aur `>`, kabhi `≤` ya `≥` nahi. Lagaatar 2 barabar readings ek flat kadam hain, aur flat kadam na chadhaai hai na utraai. Ye hill tod deta hai.
- **Dono taraf.** Kam se kam 1 chadhne wala kadam aur kam se kam 1 utarne wala kadam. To top kabhi block ki pehli ya aakhri reading nahi hota, aur hill me **kam se kam 3 readings** hoti hain.
- **Jawab readings ki ginti hai,** `r - l + 1`, kadamon ki ginti (`r - l`) nahi.
- **Agar koi hill nahi, to 0 print karo.** Jo sadak sirf chadhti hai, sirf utarti hai, ya flat hai, usme koi hill nahi. `n < 3` wale kisi bhi input me hill nahi.

Kuch shakalein dimaag me rakho:

- `1 3 2`: 3 ki hill.
- `1 3 3 2`: hill nahi; top flat hai.
- `5 3 1 2 4`: ek valley, hill nahi; jawab 0 hai.
- `1 2 1 2 1`: 2 hills, `1 2 1` aur `1 2 1`, beech wala `1` share karti hain.

Aakhri wala zaroori hai: **2 hills ek reading share kar sakti hain.** Unke beech ka sabse neecha point pehli hill ki aakhri reading hai aur agli hill ki pehli. Jo hal ek reading ko 1 hill me "kharch" kar deta hai aur agli hill uske baad shuru karta hai, wo galat hoga.

Hal ka dhaancha, hal jaanne se pehle:

```
read h -> look at every possible top -> how far can the climb reach to its left, and the drop to its right? -> longest -> print
```

> **Note:** Timed round me code se pehle kaagaz par numbers ko upar-neeche jaati line ki tarah bana lo. `3 5 4 1 4 7 3 2 5 6 8 5 1` ki 10 second ki drawing 3 hills aur shared valleys turant dikha deti hai, jo list se sochne se kaafi tez hai.

### Input ke baare me sawaal

- Kitni readings? **1 se 10^5 tak.** Bahut chhote inputs ka jawab 0 hai.
- Oonchaai kitni badi? **0 se 10^9 tak.** Inhe seedha compare karo; hum oonchaaiyan kabhi jodte nahi, to overflow nahi.
- Kya 2 padosi barabar ho sakte hain? **Haan.** Barabar padosi hills todte hain.
- Kya list sorted hai? **Nahi.** Ye kitni bhi baar upar-neeche ja sakti hai.

### Output ke baare me sawaal

- Sabse chhota jawab? **0** (koi hill nahi). Sabse chhota non-zero jawab **3** hai.
- Sabse bada? **`n`,** jab poora route 1 hill ho.
- Kya kai hills tie ho sakti hain? **Haan,** par hum sirf length print karte hain, to tie se fark nahi padta.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `3 5 4 1 4 7 3 2 5 6 8 5 1` → 6.

**Kyun ye example?** Isme alag-alag length ki 3 hills hain, aur 2 valleys (`1` aur `2`) padosi hills me share hoti hain. Sabse lambi hill aakhri wali hai, aur wo ek shared valley se shuru hoti hai. Jo hal shared valleys galat sambhaalta hai wo yahan 5 print karta hai.

**Example 2:** `1 2 3 4 5` → 0.

**Kyun ye example?** Ye poora chadhta hai aur kabhi utarta nahi. Sirf aadhi hill. Jo hal "dono taraf" bhool jaata hai wo 5 print karta hai.

**Example 3:** `1 2 2 3 2 1 4` → 4.

**Kyun ye example?** Isme ek flat kadam `2 2` hai. `>` ki jagah `≥` ke saath poora `1 2 2 3 2 1` hill dikhta hai aur tum 6 print karte ho. Asli hill doosre `2` se shuru hoti hai: `2 3 2 1`, 4 readings.

**Example 4:** `1 2 1 2 1 2 1` → 3.

**Kyun ye example?** Kai chhoti hills, har ek 3 readings ki, har ek apni valleys padosiyon ke saath share karti hai. Ye sabse chhota pattern hai jisme sharing baar baar hoti hai.

Example 1 par index 0 se shuru karke haath se hills dhoondhte hain. Baayen se chalo aur har kadam ko up, down ya flat likho:

```
heights: 3  5  4  1  4  7  3  2  5  6  8  5  1
steps:     U  D  D  U  U  D  D  U  U  U  D  D
```

Hill `U` kadamon ka ek run hai jiske theek baad `D` kadamon ka run aata hai. Yahan runs hain `U DD`, `UU DD` aur `UUU DD`. Har ek (kadamon ki ginti + 1) readings ki hill deta hai: `1 + 2 + 1 = 4`, `2 + 2 + 1 = 5`, `3 + 2 + 1 = 6`. Jawab 6 hai.

Ye pehle se hal jaisa dikhta hai. Par pehle dekhte hain ki seedhe ideas ki keemat kya hai, aur pattern jaldi kaise pehchaanein.

Pehchaan ka kadam. Kaunse shabd kis tool ki taraf ishaara karte hain?

- **"saath wali readings", "block"**: ek contiguous subarray. Pairs nahi, subsequences nahi.
- **"strictly upar aur phir strictly neeche"**: 2 **runs** se bani shakal. Chadhaaiyon ka ek run jo top par khatam hota hai, aur utraaiyon ka ek run jo top se shuru hota hai. Har index par khatam hone wale runs ek **prefix-style** cheez hai (baayen se daayen banti hai), aur har index se shuru hone wale runs ek **suffix-style** cheez hai (daayen se baayen banti hai).
- **"sabse lamba"**: hume sabse badi length chahiye, to har mumkin top ke liye 1 candidate nikaalenge aur sabse bada rakhenge.
- **Block ki length fixed nahi.** To ye fixed window nahi. Aur hume jod nahi poocha gaya, to values ke prefix sums seedhe madad nahi karte. Madad karta hai wahi idea, baayen se (aur daayen se) jaankari saath le chalna taaki har position ka jawab O(1) me mile.

Observations:

- **Har hill ka theek 1 top hota hai.** To har reading ko mumkin top maan kar har hill mil jaati hai.
- **Fixed top ke liye sabse acchi hill tay hai.** Chadhaai ko baayen jitna ho sake badhao aur utraai ko daayen jitna ho sake. Jaldi rukna sirf chhota karta hai, aur jab tak dono taraf kam se kam 1 kadam hai ye hill rehti hai.
- **`i` ke baayen ki chadhaai ek "kitne lagaatar" ginti hai jo `i - 1` se `i` tak 1 badhti hai.** Agar `h[i] > h[i - 1]`, to `i` me aane wali chadhaai `i - 1` me aane wali chadhaai plus 1 kadam hai. Warna 0.
- **Valleys share hoti hain.** Hill ka baayan sira ek valley (ya route ki shuruaat) hai aur wo pichhli hill ka daayan sira bhi ho sakta hai.

### Brute force

Sabse seedha idea: har block `l..r` aazmao aur check karo ki wo hill hai ya nahi.

```
best = 0
for l = 1 to n:
    for r = l + 2 to n:
        j = l
        while j < r and h[j + 1] > h[j]: j = j + 1      // climb
        top = j
        while j < r and h[j + 1] < h[j]: j = j + 1      // drop
        if j == r and top > l and top < r:
            best = max(best, r - l + 1)
print best
```

Ye saaf sahi hai: paribhasha ko shabd-ba-shabd follow karta hai. Check block me ek baar chalta hai: jitna ho sake chadho, phir jitna ho sake utro, aur block hill hai agar chaal `r` tak pahunche aur top strictly andar ho.

Kitna dheema hai? Lagbhag `n^2 / 2` jode `(l, r)` hain. `n = 10^5` par ye **5 · 10^9 jode** hain, har ek ke andar ki chaal gine bina. 1 lambi chadhaai par har chaal bhi lambi hai, to asli ginti `n^3 / 6` ke kareeb hai. Sirf jodon ki ginti bhi C++ me kai second hai, aur limit 1 second hai. Hamare bade tests is hal ko bahut bade fark se time out karte hain.

### Better

Dhyaan do ki fixed start `l` ke liye, `l` se shuru hone wali sabse lambi hill tay hai. `l` se sadak ko chadhna hi hai (hill chadhaai se shuru hoti hai). Jitna ho sake chadho: agar jaldi rukte, to agla kadam phir bhi chadhaai hota, utraai nahi, to mud nahi sakte. Phir jitna ho sake utro. Agar dono hisson me kam se kam 1 kadam hai, to wo chaal `l` se shuru hone wali sabse lambi hill hai.

```
best = 0
for l = 1 to n:
    r = l
    while r < n and h[r + 1] > h[r]: r = r + 1
    top = r
    while r < n and h[r + 1] < h[r]: r = r + 1
    if top > l and r > top: best = max(best, r - l + 1)
print best
```

Isse ek poora loop hat jaata hai. Ye hamara `brute.py` hai, chhote tests ka checker, kyunki ye chhota hai aur ispar bharosa aasan hai.

Par worst case me ye ab bhi O(n^2) hai. 10^5 readings ki 1 lambi chadhaai socho jiske baad chhoti utraai ho. Chadhaai ke andar ka har start aakhir tak chalta hai. Ye lagbhag `1 + 2 + ... + 10^5 = 5 · 10^9` kadam hain. C++ me aise test par humne lagbhag 2 second naape, jabki limit 1 second hai.

> **Note:** "Har start se daayen chalo" aam chhupa hua O(n^2) hai. Khud se poochho: jab main `l + 1` se shuru karta hoon, kya main unhi readings par chal raha hoon jin par abhi `l` se chala? Yahan, haan: `l + 1` se chadhaai `l` se chadhaai minus 1 kadam hai. Yahi dohraaya kaam optimal hal hataata hai.

### Optimal

Chaal ko ulta kar do. Baayen sire se shuru karke chalne ki jagah, **top par khade ho** aur 2 sawaal poochho:

1. Kitne chadhne wale kadam theek `i` par khatam hote hain? Ise `up[i]` kaho.
2. Kitne utarne wale kadam theek `i` se shuru hote hain? Ise `down[i]` kaho.

Dono me se har ek 1 pass me bhara ja sakta hai, kyunki har ek apne padosi se badhta hai:

```
up[1] = 0
for i = 2 to n:
    up[i] = (h[i] > h[i - 1]) ? up[i - 1] + 1 : 0

down[n] = 0
for i = n - 1 down to 1:
    down[i] = (h[i] > h[i + 1]) ? down[i + 1] + 1 : 0
```

`up` baayen se daayen banta hai, ek prefix count ki tarah jo run tootne par 0 ho jaata hai. `down` uska aaina hai, daayen se baayen banta hai, ek suffix count ki tarah.

Ab har reading `i` jisme `up[i] > 0` aur `down[i] > 0` hai, ek top hai. Uski hill baayen `up[i]` readings aur daayen `down[i]` readings tak jaati hai, to usme `up[i] + down[i] + 1` readings hain. Jawab aisi sabse badi value hai, ya 0 agar koi reading top nahi.

Example 1 ke arrays bharte hain, index 0 se:

```
i:      1  2  3  4  5  6  7  8  9 10 11 12 13
h:      3  5  4  1  4  7  3  2  5  6  8  5  1
up:     0  1  0  0  1  2  0  0  1  2  3  0  0
down:   0  2  1  0  0  2  1  0  0  0  2  1  0
```

Kuch haath se check karo. `up[6] = 2`: `1 < 4 < 7`, 7 par 2 chadhne wale kadam khatam hote hain. `down[2] = 2`: `5 > 4 > 1`, 5 se 2 utarne wale kadam shuru hote hain. `up[4] = 0`: 1 apne pehle wale 4 se neecha hai, to wahan koi chadhaai khatam nahi hoti. `down[4] = 0`: 1 apne baad wale 4 se neecha hai, to wahan se koi utraai shuru nahi hoti. Valley me dono 0 hain.

Top wo readings hain jahan dono positive hain:

- `i = 2` (oonchaai 5): `1 + 2 + 1 = 4`. Best 4.
- `i = 6` (oonchaai 7): `2 + 2 + 1 = 5`. Best 5.
- `i = 11` (oonchaai 8): `3 + 2 + 1 = 6`. Best 6.

Hum 6 print karte hain, step pattern `U DD`, `UU DD`, `UUU DD` jaisa hi.

Dekho shared valleys ka kya hua. Position 4 wala `1` pehli hill ka ant hai (`down[2]` ke andar hai) aur doosri ki shuruaat (`up[6]` ke andar hai). Arrays kabhi koi reading "kharch" nahi karte. Har top baayen aur daayen alag se dekhta hai, to sharing apne aap kaam karti hai.

Example 3, `1 2 2 3 2 1 4`:

```
i:      1  2  3  4  5  6  7
h:      1  2  2  3  2  1  4
up:     0  1  0  1  0  0  1
down:   0  0  0  2  1  0  0
```

Flat kadam par `h[3] > h[2]` galat hai, to `up[3] = 0`. Chadhaai position 3 se phir shuru hoti hai. Akela top `i = 4` hai: `1 + 2 + 1 = 4`. Sahi.

Example 2, `1 2 3 4 5`: har `down` 0 hai, to koi top nahi aur jawab 0 hai.

**Ye sahi kyun hai?** `i` par induction se, `up[i]` us sabse lambe strictly chadhte block ki length (kadamon me) hai jo `i` par khatam hota hai: agar aakhri kadam chadhta hai, to wo block `i - 1` par khatam hone wala block plus 1 kadam hai; warna khaali. Yahi baat daayen se `down[i]` ke liye hai. Har hill ka ek unique top `t` hai, aur top `t` wali sabse lambi hill `t` me aane wali poori chadhaai aur `t` se nikalne wali poori utraai use karti hai, jinme `up[t]` aur `down[t]` kadam hain. Ye theek tab hill hai jab dono kam se kam 1 hon. To valid tops par `up[t] + down[t] + 1` ka maximum sabse lambi hill hai, aur agar koi valid top nahi, to koi hill nahi aur 0 sahi hai.

Ab lalchaane wale galat raaste.

Pehla hai `>` ki jagah `≥`. Bina soche `h[i] >= h[i - 1]` likhna aasan hai, khaaskar agar pichhla problem ties allow karta tha. Example 1 par ye ab bhi 6 print karta hai. **Lekin ye galat jawab deta hai!** Example 3 par ye `2 2` ko chadhaai maanta hai, to 3 par `up` 3 ho jaata hai, aur ye 6 print karta hai. Statement strictly kehta hai, aur flat sadak hill nahi. Seekh: jab paribhasha "strictly" kahe, us shabd ko turant `<` ya `>` me badlo aur barabar padosi wala input test karo.

Doosra hai "dono taraf" bhoolna. Agar tum har `i` lete ho jisme `up[i] > 0` **ya** `down[i] > 0` ho, to sirf chadhti sadak `n` score karti hai. Example 2 0 ki jagah 5 print karta hai. Ek-taraf wala block dhalaan hai, hill nahi.

Teesra hai ek **one-pass scan** jo shared valley kho deta hai. Ek popular O(n) trick ek baar chalte hue 2 counters, `up` aur `down`, rakhti hai. Jab utraai ke theek baad chadhaai shuru ho, nayi hill shuru hoti hai, to tum dono counters reset karte ho. Jaal kram me hai: agar tum reset karke abhi wale chadhne wale kadam ko ginna bhool jaao (ya 1 kadam der se reset karo), to nayi hill apni asli shuruaat se 1 reading baad shuru hoti hai. Example 1 par doosri hill `4 7 3 2` (4 readings) aur teesri `5 6 8 5 1` (5) nikalti hai, to ye 6 ki jagah 5 print karta hai. Do-array wala version is problem se poori tarah bachta hai, kyunki wo kabhi haath se hill reset nahi karta.

> **Note:** Agar tum one-pass version likhte ho, to use `1 2 1 2 1` (jawab 3) aur Example 1 (jawab 6) par test karo. Dono me hills theek wahan shuru hoti hain jahan pichhli khatam hui. Agar koi bhi 1 se galat hai, to tumhara reset nayi hill me aane wala kadam bhool raha hai.

Record ke liye, yahan one-pass version sahi tareeke se hai, kyunki interviewers aksar O(1) space maangte hain. Abhi ki hill ke liye 2 counters, `u` aur `d`, rakho. `i - 1` se `i` ke har kadam ke liye:

- **Chadhaai** (`h[i] > h[i - 1]`): agar `d > 0`, to pichhli hill khatam hai aur valley `i - 1` nayi hill shuru karti hai, to `u = 0, d = 0` set karo. Phir, har case me, `u = u + 1`.
- **Utraai** (`h[i] < h[i - 1]`): agar `u > 0`, to hum ek hill se neeche aa rahe hain, to `d = d + 1`. Agar `u = 0`, to peeche koi chadhaai nahi, to ye utraai kisi hill ki nahi; `d` ko 0 rehne do.
- **Flat** (`h[i] == h[i - 1]`): `u = 0, d = 0` set karo.
- Kadam ke baad, agar `u > 0` aur `d > 0`, to abhi ki hill me `u + d + 1` readings hain; ise best se compare karo.

Example 4, `1 2 1 2 1 2 1`, par haath se chalao: kadam U D U D U D hain. U ke baad: `u = 1`. D ke baad: `d = 1`, 3 ki hill. U ke baad: `d > 0`, to reset, phir `u = 1`. D ke baad: `d = 1`, 3 ki hill. Do baar aur yahi. Jawab 3 hai, aur har hill sahi tareeke se shared valley se shuru hoti hai. Galat version se fark sirf chadhaai ke niyam me shabd "phir" ka hai: reset **aur phir** kadam gino.

Ek lalchaane wala shortcut bhi hai: "sabse oonchi reading dhoondho aur uske aas-paas phailao". Sabse oonchi reading hamesha sabse lambi hill ka top nahi hoti. Example 1 me sabse oonchi reading 8 hai aur sanyog se sahi hai, par `9 10 9 1 2 3 4 5 4` me sabse ooncha 10 hai jiski hill 4 readings ki hai (`9 10 9 1`), jabki 5 ke aas-paas ki hill, `1 2 3 4 5 4`, me 6 readings hain. Har top par vichaar karna padega.

**C++: 2 passes aur tops par ek scan.**

```cpp
vector<int> up(n, 0), down(n, 0);
for (int i = 1; i < n; i++)
    if (h[i] > h[i - 1]) up[i] = up[i - 1] + 1;
for (int i = n - 2; i >= 0; i--)
    if (h[i] > h[i + 1]) down[i] = down[i + 1] + 1;
int best = 0;
for (int i = 0; i < n; i++)
    if (up[i] > 0 && down[i] > 0)
        best = max(best, up[i] + down[i] + 1);
cout << best << "\n";
```

Yahan arrays 0-based hain. `up[0]` aur `down[n - 1]` 0 rehte hain, jo sahi hai: pehli reading me kuch nahi chadhta, aur aakhri se kuch nahi utarta. `n = 1` par loops kuch nahi karte aur jawab 0 hai.

**Java: wahi `int[]` ke saath.**

```java
int[] up = new int[n], down = new int[n];
for (int i = 1; i < n; i++)
    if (h[i] > h[i - 1]) up[i] = up[i - 1] + 1;
for (int i = n - 2; i >= 0; i--)
    if (h[i] > h[i + 1]) down[i] = down[i + 1] + 1;
int best = 0;
for (int i = 0; i < n; i++)
    if (up[i] > 0 && down[i] > 0)
        best = Math.max(best, up[i] + down[i] + 1);
System.out.println(best);
```

Java me naye `int[]` arrays 0 se bhare shuru hote hain, to "warna 0" wale case ke liye line nahi chahiye. 10^9 tak ki oonchaaiyan `int` me samaati hain, par reference unhe `long` me rakhta hai, jiska koi kharcha nahi aur agar limits kabhi badhein to bhi safe hai.

## Code likho

Idea saaf hai, to checks kinaaron ke baare me hain:

- Kya dono comparisons strict hain, dono passes me `>`?
- Kya `up` baayen se daayen aur `down` daayen se baayen jaata hai?
- Kya top ko **dono** `up[i] > 0` aur `down[i] > 0` chahiye?
- Kya length `up[i] + down[i] + 1` (readings) hai, `up[i] + down[i]` (kadam) nahi?
- Kya `n = 1` ya `n = 2` array ke bahar ka index chhue bina 0 deta hai?
- Kya jawab 0 se shuru hota hai, taaki "koi hill nahi" par 0 print ho?

[[code-tabs]]

Saare 5 programs 2 passes me `up` aur `down` banate hain aur phir tops ke liye scan karte hain. C saare 3 arrays ko size 10^5 ke static globals me rakhta hai. Jawab zyada se zyada 10^5 hai, to 32-bit integer me samaata hai, aur oonchaaiyan sirf compare hoti hain, kabhi judti nahi.

## Jaancho aur seekho

Example 1 par code chalaate hain aur har top ko hill ki length me badalte dekhte hain.

[[visual:hill-dry-run]]

2 scans ke baad arrays `up = 0 1 0 0 1 2 0 0 1 2 3 0 0` aur `down = 0 2 1 0 0 2 1 0 0 0 2 1 0` hain. Top readings 5, 7 aur 8 hain, 4, 5 aur 6 readings ki hills ke saath. Best 6 par khatam hota hai.

**Time complexity:** O(n). `n` kadamon ke 3 passes, `n = 10^5` par lagbhag 3 · 10^5 simple kadam. Har start se O(n^2) chaal ko 5 · 10^9 tak kadam chahiye, aur har-block-check wale brute force ko aur bhi zyada.

**Space complexity:** 2 run arrays ke liye O(n). One-pass version ko O(1) chahiye, mushkil resets ki keemat par.

Dilchasp observations:

- **Runs se bani shakal ka jawab run lengths deti hain.** "Chadho, phir utro" 2 runs hain jo top par milte hain; `up` aur `down` unhe har index par naapte hain.
- **Baayen-se-daayen aur daayen-se-baayen passes prefix aur suffix ideas hain.** Yahi pattern prefix aur suffix products se "baaki sabka product" deta hai, aur course me aage "baayen aur daayen sabse kareebi chhota".
- **Khaas point se dekho.** Har hill ka theek 1 top hai. (start, end) jodon ki jagah tops par loop chalaane se ek poora loop hat jaata hai.
- **Jab kuch kharch na ho to sharing muft hai.** 2-array tareeka kabhi reading ko used mark nahi karta, to shared valleys ke liye koi special case nahi.
- **"Strictly" ek operator hai.** Barabar padosiyon ko dono runs todne chahiye.

Humne kaise test kiya:

- Har start se O(n^2) chaal ne har chhota test check kiya.
- Flat kadam wale inputs (chadhaai me, top par, utraai me) `≥` ko pakadte hain.
- Jo inputs sirf chadhte hain, sirf utarte hain, ya valley banaate hain (jawab 0) ek-taraf wali galti pakadte hain.
- Valleys share karti hills ki lambi chains one-pass reset bug pakadti hain.
- 10^5 readings ki 1 chadhaai jiske aakhir me 2 kadam ki utraai ho, har-start-se-chaal wale hal se lagbhag 5 · 10^9 kadam karwaati hai, aur har-block-check brute force se kahin zyada.
- `n = 1`, `n = 2` aur sabse chhoti hill `1 5 2` chhote kinaare dhakte hain.

Aam galtiyan:

- `≥` ya `≤` use karna, jisse flat kadam runs me jud jaate hain.
- Sirf chadhaai ya sirf utraai wala block maan lena.
- Readings (`up + down + 1`) ki jagah kadam (`up + down`) print karna.
- One-pass scan ko valley par reset karke valley khud kho dena.
- Sirf sabse oonchi reading ke aas-paas phailana.
- `i = 0` par `h[i - 1]` padhna, ya `i = n - 1` par `h[i + 1]`.

Is chapter ke related problems: `cheapest-k-day-pass` (fixed length ka block; yahan length free hai), `balanced-attendance-prefix` (baayen se saath chalti running value), aur `farthest-cheaper-earlier-day` (baayen se prefix minimum aur daayen se suffix maximum, wahi "dono taraf" idea).

Interview follow-ups:

- **Kya O(1) extra space me kar sakte ho?** Haan, one-pass scan se: `up` aur `down` counters rakho, flat kadam par dono reset karo, aur jab utraai ke baad chadhaai aaye, reset karke abhi ka kadam `up = 1` gino.
- **Agar flat top allowed ho, jaise `1 3 3 2`?** Top par flat hisse ke liye teesra run jodo; hill ki length `up + flat + down + 1` ban jaati hai.
- **Agar sabse lambi hill ka start aur end print karna ho?** Best top `t` ke liye block `t - up[t]` se `t + down[t]` hai. Tie par ek niyam tay karo (jaise sabse baayen wali) aur `>` se compare karo taaki pehli rahe.
- **Agar sabse lambi nahi, hills ki ginti poochhein?** Tops gino: har top theek 1 maximal hill deta hai.
- **Sabse lambi valley (pehle neeche, phir upar) ka kya?** Comparisons badal do: baayen se `i` me aane wala `down` aur daayen ki taraf `i` se nikalne wala `up`.

**Revision card:** `up[i]` = `i` par khatam strict chadhaaiyan (baayen se daayen), `down[i]` = `i` se shuru strict utraaiyan (daayen se baayen); top me dono > 0; hill = `up[i] + down[i] + 1`; jawab = max ya 0; O(n).

**Jab shakal "chadhti hai, phir girti hai" ho, to top par khade hokar har taraf ka run naapo; 2 passes har chaal ki jagah le lete hain.**
