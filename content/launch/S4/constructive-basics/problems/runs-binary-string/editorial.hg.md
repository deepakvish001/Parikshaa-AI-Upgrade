## Samasya

**Har train ke liye `a`, `b` aur `x` milte hain. `a` zeros aur `b` ones ki koi bhi string print karo jisme theek `x` padosi pairs alag hon (ek mixed coupling), ya -1 print karo agar aisi string nahi hai.**

```
Input:
3
3 2 3
2 4 5
1 4 2

Output:
00101
-1
11101
```

`00101` positions 2 aur 3, 3 aur 4, 4 aur 5 ke beech badalta hai: 3 changes. 2 zeros aur 4 ones ke saath kisi string me 5 changes nahi. `11101` do baar badalta hai, akele 0 ke aas paas.

## Samasya samjho

Ye ek **construction** problem hai. Train ka input bas 3 numbers hai, aur humein ek property wali string **banani** hai, ya saabit karna hai ki koi nahi hai. Bahut si strings sahi ho sakti hain, aur checker unme se koi bhi accept karta hai.

Chalo tukdon ke naam rakhte hain. String ko wahan kaato jahan 2 padosi alag hain. Jo bachta hai wo **blocks** hain (inhe runs bhi kehte hain): barabar characters ke sabse lambe tukde. `00101` ke blocks hain `00`, `1`, `0`, `1`. `11101` ke hain `111`, `0`, `1`.

Ginne ke 2 tareeke aapas me bandhe hain:

- **Har change 1 block khatam karta hai aur agla shuru.** To `x` changes ka matlab theek `x + 1` blocks.
- **Blocks baari baari aate hain.** Zeros ke block ke paas hamesha ones ka block hota hai, warna wo 1 block hote. To blocks `0, 1, 0, 1, ...` ya `1, 0, 1, 0, ...` chalte hain.

To sawaal "theek `x` changes" asal me "theek `x + 1` baari baari wale blocks" hai, aur us par sochna bahut aasaan hai.

> **Note:** Sample har train ka **ek** sahi jawab dikhata hai. `1 4 2` ke liye sample `11101` print karta hai, par `10111` aur `11011` me wahi ginti aur wahi 2 changes hain, aur wo bhi accept hote hain. Apna output sample jaisa banane ki koshish mat karo; use sahi banao.

Hal ka dhaancha, hal jaane se pehle:

```
read t -> for each train: read a, b, x -> test the bound -> build the blocks -> print the string or -1
```

### Input ke sawaal

- Kitni trains? **1 se 10^4 tak.**
- Train kitni lambi? **`a + b` 2 se `5 · 10^5` tak hai,** aur saari trains ka total zyada se zyada `5 · 10^5` hai.
- Kya `a` ya `b` 0 ho sakta hai? **Haan.** Tab har padosi pair barabar hai, aur kyunki `x ≥ 1`, jawab -1 hai.
- `x` kitna bada? **1 se `a + b - 1` tak.** `a + b` coaches ki train me `a + b - 1` jod hain, to `x` kabhi maujood jodon se zyada nahi maangta.
- Kya numbers ko 64 bits chahiye? **Nahi.** Sab kuch zyada se zyada `10^6` hai, to `int` kaafi hai.

### Output ke sawaal

- Kya print hota hai? **Har train ki 1 line: `0` aur `1` ki string bina spaces, ya -1.**
- Kya string ko har coach use karna hai? **Haan:** theek `a` zeros aur theek `b` ones.
- Output kitna bada? Kul milake zyada se zyada `5 · 10^5` characters, plus line breaks. Use 1 buffer me banao aur ek baar print karo.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chapter ka pehla niyam: **chhote cases haath se hal karo, aur pattern dhoondho.** 2 zeros aur 2 ones lo. Sirf 6 strings hain:

| string | blocks | changes |
|---|---|---|
| 0011 | 00, 11 | 1 |
| 0101 | 0, 1, 0, 1 | 3 |
| 0110 | 0, 11, 0 | 2 |
| 1001 | 1, 00, 1 | 2 |
| 1010 | 1, 0, 1, 0 | 3 |
| 1100 | 11, 00 | 1 |

1 se 3 tak har `x` aata hai. Ab 3 zeros aur 1 one lo:

| string | changes |
|---|---|
| 0001 | 1 |
| 0010 | 2 |
| 0100 | 2 |
| 1000 | 1 |

Yahan sabse zyada 2 hai, jabki train me 3 jod hain. Akela 1 zyada se zyada 2 changes bana sakta hai, har taraf 1. Bound ki poori kahani yahi hai.

**Example 1:** `3 2 3` → `00101`.

**Kyun ye example?** Isse 4 blocks chahiye, har type ke 2, aur 1 type ke paas ek extra coach hai. Ye dikhata hai ki extra coach kahan ja sakta hai: ek pehle se maujood block me, bina naya change jode.

**Example 2:** `2 4 5` → `-1`.

**Kyun ye example?** Ye namumkin hai, aur wajah chhoti ginti hai. 5 changes ko 6 blocks chahiye, to zeros ke 3 blocks, par zeros sirf 2 hain. Sabse achhi strings bhi, jaise `101011` ya `110101`, 4 changes par ruk jaati hain.

**Example 3:** `1 4 2` → `11101`.

**Kyun ye example?** Isse 3 blocks chahiye. Blocks ki odd ginti ka matlab 1 type ko 2 blocks milte hain aur doosre ko 1. Akela 0 sirf 1 block bhar sakta hai, to ones ko baahar wale blocks lene padte hain: string **zyada wale letter se shuru** honi chahiye. Yahan 0 se shuru karna kahin nahi le jaata.

**Example 4:** `3 4 6` → `1010101`.

**Kyun ye example?** `x = 6 = 2 · min(a, b)`. Ye bahut zyada changes lagte hain jab tak tum dhyaan na do ki string 1 se shuru aur usi par khatam hoti hai: ones ke 4 blocks aur zeros ke 3 blocks, har block length 1.

Observations:

- **`x` changes = `x + 1` baari baari wale blocks.** Ye hum keh chuke; yahi asli anuvaad hai.
- **Har block ko kam se kam 1 coach chahiye.** To zeros jitne zeros hain usse zyada blocks nahi bhar sakte, aur ones ke liye bhi yahi.
- **2 types blocks ko lagbhag barabar baant-te hain.** `x + 1` baari baari wale blocks me 1 type ke `⌈(x + 1)/2⌉` blocks hain aur doosre ke `⌊(x + 1)/2⌋`. Inme zyada se zyada 1 ka fark hai, aur jo type string shuru karta hai use bada hissa milta hai.
- **Lambe blocks muft hain.** Block ko lamba karna koi change nahi jodta. To sahi ginti ke blocks ban jaane ke baad har extra coach uske type ke kisi block me dhakela ja sakta hai.

**Wo invariant jo -1 saabit karta hai.** `m = min(a, b)` lo, chhoti ginti. `m` copies wala letter zyada se zyada `m` blocks bharta hai. Doosre letter ke zyada se zyada 1 block aur. To zyada se zyada `2m + 1` blocks hain, yaani zyada se zyada `2m` changes. **Agar `x > 2 · min(a, b)`, to koi string nahi chalti: -1 print karo.** Khaas kar, agar `a = 0` ya `b = 0`, to `m = 0` aur har `x ≥ 1` -1 hai.

Barabar ginti ka kya? Agar `a = b = m`, to letters blocks barabar sirf tab baant-te hain jab blocks even hon, aur `2m + 1` jaisi odd ginti ko 1 letter ke `m + 1` blocks chahiye, jiske paas sirf `m` copies hain. To barabar ginti me sabse zyada `2m - 1` hai. Par yahan input pehle hi vaada karta hai `x ≤ a + b - 1 = 2m - 1`, to ye case kabhi zyada nahi maangta. Akela niyam `x ≤ 2 · min(a, b)` wo sab cover karta hai jo input de sakta hai.

**Pehle ek galat mod.** Bahut log pehla idea ye likhte hain: 0 se shuru karo, `x + 1` characters ke liye `0101...` baari baari, phir extra zeros pehle block me aur extra ones doosre me. `1 4 2` par ye 0 se shuru hone wale 3 blocks plan karta hai: zeros ke blocks `0` aur `0` (2 zeros chahiye), aur unke beech ones ka ek block. Par zero sirf 1 hai. Program ya to kam characters wali string print karta hai ya galat ginti wali. **Par ye galat jawab deta hai!** Bound ne haan kaha (`2 ≤ 2 · 1`), to plan galat tha, bound nahi. **Seekh: jab blocks odd hon, to shuru karne wale letter ko 1 block zyada milta hai. Wo extra block us letter ko do jiske paas zyada hai.**

**Ek doosra galat mod.** Kisi ko yaad hai ki barabar ginti wale `0101...01` me `2m - 1` changes hain aur wo likhta hai "-1 jab `x > 2 · min(a, b) - 1`". Example 4, `3 4 6`, par ye -1 print karta hai. **Par ye galat jawab deta hai!** `1010101` me 6 changes hain. Extra change isliye aata hai kyunki zyada wala letter dono siron par baith sakta hai. **Seekh: bound ko alag ginti par bhi jaancho. Jo formula input ke 1 aakaar par sahi hai wo saabit nahi hai.**

### Brute force

Sabse seedha sahi idea: har string try karo.

```
for each choice of the a places of the zeros among a + b places:
    build the string and count i with s[i] != s[i + 1]
    if the count is x: print the string and stop
print -1
```

Ye sahi hai kyunki ye sahi ginti wali har string dekhta hai. Par aisi `C(a + b, a)` strings hain: 6 zeros aur 6 ones ke liye 924, aur 30 coaches ke liye pehle hi `10^8` se zyada. `5 · 10^5` coaches ke liye is number me 100000 se zyada digits hain. Hamara brute force isse 12 coaches tak ki trains par tez solution jaanchne ke liye use karta hai.

Sahi jawab **banane** ka ek dheema tareeka bhi hai. Pehle khaali dhaancha banao, length 1 ke `x + 1` baari baari wale blocks, zyada wale letter se shuru. Phir bache coaches ek baar me 1 daalo: pehle letter ki copy bilkul aage, doosre letter ki copy pehle block ke theek baad. String ke beech me har insert uske baad ki har cheez khiskaata hai, aur agar rukne ka pata karne ke liye har insert se pehle poori string ke letters dobara gino, to har step `O(a + b)` ka hai. `5 · 10^5` ki train par lagbhag `2.5 · 10^5` extra coaches ke saath, ye lagbhag `10^11` character moves aur comparisons hain. C++ me ye 1 second limit ke saamne 10 seconds se zyada chalta hai.

Barbaadi kahan hai? Hum shuru me hi jaante hain ki har block kitna lamba hona chahiye. Blocks ko 1 coach karke badhane ki zaroorat nahi: lambaiyan nikaalo, phir har block ek baar likho.

### Optimal

`p` ko badi ginti aur `q` ko chhoti ginti maano, aur unke letters ko `big` aur `small` kaho (agar `a = b`, to 0 ko `big` chuno). `runs = x + 1` lo.

1. **Bound.** Agar `x > 2q`, to -1 print karo.
2. **Blocks gino.** String `big` se shuru hoti hai, to `big` ko `nbig = ⌈runs / 2⌉` blocks milte hain aur `small` ko `nsmall = ⌊runs / 2⌋` blocks.
3. **Lambaiyan.** Har block ki length 1 hai, sivaay har letter ke pehle block ke, jo saari extra copies leta hai: pehle `big` block ki length `p - (nbig - 1)` hai, aur pehle `small` block ki length `q - (nsmall - 1)`.
4. **Blocks likho** order `big, small, big, small, ...` me, kul `runs` blocks.

Chalo Example 1 chalaate hain, `a = 3`, `b = 2`, `x = 3`. `big = 0` `p = 3` ke saath, `small = 1` `q = 2` ke saath, `runs = 4`, to `nbig = 2` aur `nsmall = 2`.

| block | letter | length |
|---|---|---|
| 1 | 0 | 3 - (2 - 1) = 2 |
| 2 | 1 | 2 - (2 - 1) = 1 |
| 3 | 0 | 1 |
| 4 | 1 | 1 |

String `00101` hai: 3 zeros, 2 ones, 4 blocks, 3 changes.

Example 3, `a = 1`, `b = 4`, `x = 2`: ab `big = 1` `p = 4` ke saath, `small = 0` `q = 1` ke saath, `runs = 3`, `nbig = 2`, `nsmall = 1`. Blocks hain length `4 - 1 = 3` ka `1`, length `1 - 0 = 1` ka `0`, aur length 1 ka `1`: `11101`.

Example 4, `a = 3`, `b = 4`, `x = 6`: `big = 1`, `p = 4`, `q = 3`, `runs = 7`, `nbig = 4`, `nsmall = 3`. Dono pehle blocks ko length `4 - 3 = 1` aur `3 - 2 = 1` milti hai: har block length 1 ka, aur string `1010101` hai.

Aur `a = 6`, `b = 2`, `x = 1`: `runs = 2`, har ek ka 1 block, lambai 6 aur 2: `00000011`.

**Doosre sahi jawab.** Extra copies ka pehle block me jaana zaroori nahi. Usi letter ka koi bhi block unhe le sakta hai, aur wo kai blocks me baanti bhi ja sakti hain: `3 2 3` ke liye dekhte hain kaunsi strings chalti hain. Dhaancha `0101` hai (4 blocks, har ek ke 2) aur 1 extra zero hai. Wo pehle block me ja sakta hai (`00101`) ya teesre block me (`01001`); dono me 3 zeros, 2 ones aur 3 changes hain. Wo bilkul aakhir me nahi ja sakta (`01010`), kyunki ones ke aakhri block ke baad zero ek **naya** block shuru karta hai aur ek change jodta hai: us string me 4 hain. Isiliye checker sahi jaj hai: kai sahi strings hain, aur kuch paas dikhne wali strings galat hain. Hum "sab kuch pehle block me" sirf isliye chunte hain kyunki wo code aur proof dono me sabse aasaan hai.

**Ye sahi kyun hai?** 3 baatein sach honi chahiye.

- **Lambaiyan kam se kam 1 hain.** Pehle `small` block ki length `q - nsmall + 1` hai, jo kam se kam 1 hai jab `nsmall ≤ q`. Kyunki `nsmall = ⌊(x + 1)/2⌋` aur `x ≤ 2q`, humein milta hai `nsmall ≤ ⌊(2q + 1)/2⌋ = q`. Pehle `big` block ki length `p - nbig + 1` hai, to humein `nbig ≤ p` chahiye. Agar `p > q`, to `nbig = ⌈(x + 1)/2⌉ ≤ ⌈(2q + 1)/2⌉ = q + 1 ≤ p`. Agar `p = q`, to `x ≤ a + b - 1 = 2q - 1`, to `nbig ≤ ⌈2q / 2⌉ = q = p`. Dono tarah `nbig ≤ p`.
- **Ginti sahi hai.** `big` blocks me `(p - nbig + 1) + (nbig - 1) = p` copies hain, aur `small` blocks me `q`. To string me theek `a` zeros aur `b` ones hain.
- **Changes sahi hain.** Blocks baari baari letter badalte hain aur koi khaali nahi, to padosi blocks sach me alag hain, aur block ke andar kuch nahi badalta. `runs` blocks theek `runs - 1 = x` changes dete hain.

Upar wale invariant ke saath ye niyam ko dono taraf se saabit karta hai: **string theek tab hai jab `x ≤ 2 · min(a, b)`**.

> **Note:** "Sabse kam tukdon ka dhaancha banao, phir extra ko 1 jagah daal do" ek standard construction move hai. Dhaancha property tay karta hai (yahan, changes ki ginti); extra ko wahan rakhna hai jahan wo use badal na sakein (ek maujood block ke andar).

**C++.**

```cpp
if (x > 2 * min(a, b)) { out += "-1\n"; continue; }
char big = '0', small = '1';
int p = a, q = b;
if (a < b) { big = '1'; small = '0'; p = b; q = a; }
int runs = x + 1, nbig = (runs + 1) / 2, nsmall = runs / 2;
for (int j = 0; j < runs; j++) {
    if (j % 2 == 0) out.append(j == 0 ? p - (nbig - 1) : 1, big);
    else out.append(j == 1 ? q - (nsmall - 1) : 1, small);
}
out += '\n';
```

`out.append(count, ch)` string ke ant me `ch` ki `count` copies 1 call me likhta hai. Poora program har character theek ek baar likhta hai.

**Java.**

```java
if (x > 2 * Math.min(a, b)) { out.append("-1\n"); continue; }
char big = '0', small = '1';
int p = a, q = b;
if (a < b) { big = '1'; small = '0'; p = b; q = a; }
int runs = x + 1, nbig = (runs + 1) / 2, nsmall = runs / 2;
for (int j = 0; j < runs; j++) {
    int length = (j == 0) ? p - (nbig - 1) : (j == 1) ? q - (nsmall - 1) : 1;
    char ch = (j % 2 == 0) ? big : small;
    for (int r = 0; r < length; r++) out.append(ch);
}
out.append('\n');
```

`StringBuilder` sirf ant me badhta hai, jo sasta hai. Jawab kabhi loop me `String s = s + ch` se mat banao: har `+` poori string copy karta hai, jo beech me insert karne wala hi `O(n^2)` jaal hai.

**Checker kaise likhoge?** Chapter kehta hai ki apne constructions khud jaancho, to chalo ise design karte hain. Har train ke liye:

1. Khud tay karo ki string hai ya nahi: `x ≤ 2 · min(a, b)`. Iske liye expected jawab par bharosa mat karo.
2. Agar output token -1 hai, to sirf tab accept karo jab koi string na ho.
3. Warna jaancho ki length `a + b` hai, har character `0` ya `1` hai, aur theek `a` zeros hain (tab ones bhi sahi hain).
4. Positions `i` gino jahan `s[i] ≠ s[i + 1]` aur `x` se milao.
5. Aakhri train ke baad koi bhi extra output reject karo.

Ye sab har train `O(a + b)` hai. Hamara `checker.py` theek yahi steps karta hai.

**Complexity boxes.** Brute force exponential hai, insert wala tareeka `O((a + b)^2)`. Construction har character ek baar likhta hai: har train `O(a + b)`. Isse behtar nahi ho sakta, kyunki output me hi `a + b` characters hain.

## Code likho

Code se pehle sanity checks:

- Kya -1 test `x > 2 · min(a, b)` hai, `min` ke saath, `max` nahi, aur bina `- 1` ke?
- Kya string **zyada wale** letter se shuru hoti hai?
- Kya `x + 1` blocks hain, `x` nahi?
- Kya har letter ki extra copies usi letter ke block me jaati hain?
- Kya pehla `small` block poori string ka 2nd block (index 1) hai, aur kya wahan sirf tab pahunchte hain jab `runs ≥ 2`? (Yahan hamesha sach, kyunki `x ≥ 1`.)
- Kya output buffer ke ant me banta hai, kabhi beech me insert karke nahi?

**Checker ke saath brute force se test karo.** Kyunki bahut si strings sahi hain, stress test **verdict** (-1 ya nahi) brute force se milata hai aur hamari string par **checker** chalata hai. 10 coaches tak ki random trains "hamesha 0 se shuru" wali galti kuch hi koshishon me pakad leti hain, kyunki lagbhag aadhi random trains me zeros se zyada ones aur even `x` hota hai.

[[code-tabs]]

C++ aur Java code step dar step milte hain: bound, shuru wale letter ka chunaav, 2 block ginti, aur blocks par 1 loop. C version 1 bade buffer me likhta hai, aur JavaScript version har block ke liye `repeat` use karke unhe jodta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain aur blocks likhte hue dekhte hain.

[[visual:coach-blocks-dry-run]]

Pehli train ko blocks `00`, `1`, `0`, `1` milte hain; doosri bound par ruk jaati hai, kyunki 2 zeros zyada se zyada 4 changes dete hain; teesri ones se shuru hoti hai, `111`, `0`, `1`. Print hui lines `00101`, `-1` aur `11101` hain.

Chalo pehli line ko waise bhi jaanchte hain jaise checker karta hai, index 0 se. `s = 00101`. Index 0 aur 1: `0, 0`, barabar. Index 1 aur 2: `0, 1`, ek change (1). Index 2 aur 3: `1, 0`, ek change (2). Index 3 aur 4: `0, 1`, ek change (3). Length 5 hai, 3 zeros hain, aur change ginti 3 hai, jo `x` hai. Accepted. Teesri line `11101` ke liye: pairs hain `1 1`, `1 1`, `1 0`, `0 1`, to 2 changes, 1 zero aur 4 ones. Ye bhi accepted. Ise ek baar haath se karna saaf kar deta hai ki checker ko kya chahiye aur wo tumhari string ko expected se kyun kabhi nahi milata.

**Time complexity:** har train `O(a + b)`, to kul `O(t + sum of (a + b))`, limits par lagbhag `5 · 10^5` character writes. Insert wale tareeke ko usi input par lagbhag `10^11` steps chahiye.

**Space complexity:** output buffer ke liye `O(a + b)`.

Dilchasp observations:

- **Changes aur blocks 1 hi cheez ke 2 roop hain.** `x` changes `x + 1` blocks hain. Bahut si string problems is badlaav ke baad aasaan ho jaati hain.
- **Sirf chhoti ginti changes ko seemit karti hai.** Badi ginti sirf blocks ki lambai tay karti hai. Das lakh zeros me akela 1 bhi sirf 2 changes deta hai.
- **Extra block majority ko jaata hai.** Odd blocks me dono siron wale letter ke paas 1 block zyada hai, to wo zyada copies wala letter hona chahiye.
- **Block ke andar extra copies nuksaan nahi karti.** Block lamba karna kabhi change nahi jodta, isiliye construction sabko 1 jagah rakh sakta hai.
- **Input ki shart ek case chhupaati hai.** `a = b` ke saath asli seema `2a - 1` hai, par `x ≤ a + b - 1` pehle hi ye kehta hai. Constraints dhyaan se padhne se ek special case bach gaya.

Humne kaise test kiya:

- Brute force, jo har string try karta hai, ne har chhota test jaancha (12 coaches tak), random baantwaare aur har tarah ke `x` ke saath.
- Alag ginti ke saath `x = 2 · min(a, b)` (jaise `3 4 6` aur `4 3 6`) `2 · min - 1` wala bound pakadta hai.
- `x = 2 · min(a, b) + 1` aur `a = 0` ya `b = 0` wali trains -1 wali taraf jaanchti hain, aur `min` ki jagah likha `max` pakadti hain.
- Zeros se zyada ones aur even `x` (jaise `2 6 4` aur `1 4 2`) "hamesha 0 se shuru" pakadte hain.
- Har sample `x + 1` ki jagah `x` blocks banana pakadta hai.
- Lambe pehle blocks wali `5 · 10^5` coaches ki trains insert wale tareeke ko limit se bahut upar chalaati hain.
- `250000 250000 499999` sabse lambi baari baari wali string print karta hai, aur 10^4 chhoti trains output format jaanchti hain.

Aam galtiyan:

- Seema ke liye `2 · min(a, b) - 1` use karna.
- Seema me `min` ki jagah `max` likhna.
- Hamesha `0` se shuru karna.
- Changes ko blocks se milaana: `x` blocks sirf `x - 1` changes dete hain.
- Extra zeros ko string ke ant me 1 ke baad rakhna, jo naya block aur naya change jodta hai.
- String ko inserts se ya `s = s + ch` se banana, jo `O(n^2)` hai.
- Bhool jaana ki sirf 1 type ke coaches wali train me kabhi mixed coupling nahi ho sakti, aur `5 0 4` ke liye saare zeros ki string print kar dena.

Is chapter ke related problems: `spaced-ones-string` (aisi binary string jisme koi 2 ones na chhuein, apne counting bound ke saath), `far-apart-neighbours` (aisa permutation jisme padosiyon me kam se kam 2 ka fark ho) aur `k-inversions-order` (ek tay budget kharch karna, changes ki jagah inversions, ek sire se greedy ke saath).

Interview follow-ups:

- **Aisi lexicographically sabse chhoti string print karo.** Tab tum zeros jaldi chahte ho, to mumkin ho to 0 se shuru karoge aur extra zeros pehle block me daloge, par extra ones ones ke **aakhri** block me. Pehle saabit karo ki kaunsi shuruaat mumkin hai.
- **Agar train ek ring ho, to aakhri coach pehle se juda ho?** Ring par changes ki ginti hamesha even hoti hai, aur `x` changes theek `x` blocks banate hain. Bound ban jaata hai `x ≤ 2 · min(a, b)` aur `x` even.
- **Agar coaches ke 3 types hon?** Tab blocks ko 2 letters me baari baari nahi aana padta, to bound ban jaata hai "koi type apni copies se zyada blocks nahi bhar sakta, aur koi 2 padosi blocks ek type ke nahi ho sakte", jo apna ek achha greedy hai.
- **Agar har block ki length zyada se zyada `L` ho?** Tab bahut kam changes bhi namumkin ho sakte hain: `p` copies ko kam se kam `⌈p / L⌉` blocks chahiye. Tumhe upar ke bound ke saath neeche ka bound bhi milta hai.
- **Agar train pehle se judi ho aur tum ek baar me sirf 2 coaches swap kar sako?** Tab har swap changes ki ginti ko zyada se zyada 4 se badalta hai, aur sawaal ban jaata hai ki theek `x` tak kitne swaps pahunchte hain. Phir se chhoti trains haath se shuru karo: yahan saabit bound ab bhi batata hai ki kaunse target hain hi.
- **Theek `x` changes wali strings gino.** Har letter ko uske blocks me baantne ka tareeka chuno: stars and bars se, shuru wale letter ke har chunaav ke liye `C(p - 1, nbig - 1) · C(q - 1, nsmall - 1)`.

**Revision card:** `x` changes = `x + 1` baari baari wale blocks; string tabhi hai jab `x ≤ 2 · min(a, b)`; zyada wale letter se shuru karo, har block 1 lamba, har letter ki extra copies uske pehle block me; `O(a + b)`.

**Jab property changes ginti hai, to blocks gino: sabse kam tukdon wala dhaancha banao jisme property ho, saabit karo ki koi chhota resource use bhar nahi sakta, aur har extra tukda wahan chhupao jahan wo ginti na badal sake.**
