## Samasya

**Ek gate book me `n` lines hain, har line me ek visitor ka naam, aur lines dictionary order me sorted hain, isliye jo naam repeat hota hai wo lagaatar lines ka ek block bharta hai. `q` sawaalon `(x, y)` me se har ek ke liye, jahan `x ≤ y`, print karo ki `x` wali pehli line se `y` wali aakhri line tak, dono shaamil, kitni lines hain, ya 0 agar `x` ya `y` book me nahi hai.**

```
Input:
8 4
asha asha bina chetan chetan chetan dev meena
asha chetan
bina bina
chetan meena
bina farhan

Output:
6
1
5
0
```

Book me 8 lines hain. `asha` lines 1 aur 2 par hai, `bina` line 3 par, `chetan` lines 4 se 6 par, `dev` line 7 par aur `meena` line 8 par. Pehla sawaal line 1 (pehli `asha`) se line 6 (aakhri `chetan`) tak jaata hai: 6 lines. `bina bina` bas line 3 hai. `chetan meena` line 4 se line 8 tak jaata hai: 5 lines. `farhan` kabhi aaya hi nahi, isliye aakhri sawaal 0 print karta hai.

## Samasya samjho

Thoda ruko aur sawaal dobara padho, kyunki isme 2 alag searches chhupi hain.

- **Pehli ungli** naam `x` wali **pehli** line par jaati hai. Agar `x` lines 4 se 6 bharta hai, to ungli line 4 par jaati hai.
- **Doosri ungli** naam `y` wali **aakhri** line par jaati hai. Agar `y` lines 4 se 6 bharta hai, to ye ungli line 6 par jaati hai.
- **Jawab** pehli ungli se doosri tak ki lines ginta hai, dono kinaare shaamil. Agar ungliyan lines `f` aur `l` (1-based) par hain, to ye `l - f + 1` hai.
- **Gayab naam** ka matlab hai ki ek ungli ke paas baithne ki jagah nahi. Tab jawab 0 hai, chahe dictionary order me 2 naamon ke "beech" lines hon.

To book sorted hai, har naam 1 block banata hai, aur har sawaal ek block ki shuruaat aur doosre block ka ant poochhta hai. Jab `x = y`, shuruaat aur ant ek hi block ke hain, aur jawab us block ka size hai: wo visitor kitni baar aaya.

`ram` aur `rama` jaise naamon ke liye "dictionary order" ka matlab kya hai? Letter by letter compare karo. Pehli jagah jahan 2 naam alag hote hain, wahi faisla karti hai. Agar ek naam pehle khatam ho jaaye, to chhota naam pehle aata hai. To `ra` < `ram` < `rama` < `ramesh` < `rani`. Strings C++ (`std::string` par `<`), Java (`compareTo`), Python aur JavaScript me theek isi tarah compare hoti hain, isliye comparison hum khud kabhi nahi likhte.

> **Note:** "Pehle `x` se aakhri `y` tak" aur "`x` aur `y` ke beech ke naam" ek baat **nahi** hai. Sample 2 me book `ram ram rama ramesh` hai aur sawaal `ra ram` `ra` ke baare me poochhta hai, jo book me nahi hai. `ra` se `ram` tak ke naamon wali lines 1 aur 2 hain, par jawab 0 hai, kyunki pehli ungli ke paas baithne ke liye koi `ra` nahi. Jab problem "pehla" ya "aakhri" kahe, statement do baar padho.

Hal ka dhaancha, hal jaane se pehle:

```
read n, q and the n names -> for each (x, y): find where x starts and where y ends -> check both -> print 1 number
```

### Input ke sawaal

- Kitni lines? **1 se 2 · 10^5 tak.**
- Kitne sawaal? **1 se 10^5 tak.**
- Naam kitna lamba? **1 se 10 lowercase letters.** Na spaces, na capitals.
- Kya book sorted hai? **Haan, dictionary order me,** aur ek naam kitni bhi baar repeat ho sakta hai.
- Kya hamesha `x ≤ y`? **Haan.** `x = y` allowed hai. To jab dono maujood hon, pehla `x` kabhi aakhri `y` ke baad nahi hota.
- Kya `x` aur `y` hamesha book me hain? **Nahi.** Koi ek, ya dono, gayab ho sakte hain.

### Output ke sawaal

- Kitni lines? **Har sawaal ki 1, `q` lines.**
- Sabse chhota jawab? **0,** jab koi naam gayab ho. Agar dono maujood hain, jawab kam se kam 1 hai.
- Sabse bada jawab? **`n`,** jab `x` book ka pehla naam ho aur `y` aakhri. Ye aaraam se `int` me aata hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch sawaal haath se hal karte hain.

**Example 1:** Sample 1, book `asha asha bina chetan chetan chetan dev meena`, sawaal `(asha, chetan)`, `(bina, bina)`, `(chetan, meena)`, `(bina, farhan)` → `6`, `1`, `5`, `0`.

**Kyun ye example?** Isme shuru me repeat hone wala naam hai (`asha`), ek baar aane wala naam (`bina`), beech me 3 ka block (`chetan`), aur book ka aakhri naam (`meena`). Pehla sawaal line 1 se shuru hota hai, teesra line `n` par khatam hota hai, aur aakhri sawaal me gayab `y` hai jo dictionary order me 2 asli naamon, `dev` aur `meena`, ke beech baithta hai.

**Example 2:** Sample 2, book `ram ram rama ramesh`, sawaal `(ram, rama)`, `(rama, ramesh)`, `(ra, ram)` → `3`, `2`, `0`.

**Kyun ye example?** Har naam agle naam ka prefix hai. Ye check karta hai ki hum poore naam dictionary order me compare karein aur pehle letters par na ruk jaayein. Aakhri sawaal me gayab `x` hai jo book ke har naam se chhota hai.

**Example 3:** Sample 3, book `kavya kavya kavya`, sawaal `(kavya, kavya)`, `(kavya, zoya)`, `(amit, kavya)` → `3`, `0`, `0`.

**Kyun ye example?** Ye sabse chhoti book hai jo phir bhi har jaal dikhati hai. `x = y` block ka size deta hai. Har naam ke baad wala gayab `y`, aur har naam se pehle wala gayab `x`, dono 0 dete hain, jabki unke "beech ki lines" book ki saari 3 lines hain.

Chalo line 1 se shuru karte hain aur Example 1 haath se, dheere wale tareeke se, hal karte hain.

- `(asha, chetan)`: line 1 se padho. Line 1 `asha` hai: pehli ungli yahan jaati hai, `f = 1`. Padhte raho. Lines 4, 5 aur 6 `chetan` hain; line 7 `dev` hai, to aakhri `chetan` line 6 hai: `l = 6`. Jawab `6 - 1 + 1 = 6` hai.
- `(bina, bina)`: pehli `bina` line 3 hai, aur aakhri `bina` bhi line 3 hai. `3 - 3 + 1 = 1`.
- `(chetan, meena)`: pehla `chetan` line 4 hai, aakhri `meena` line 8. `8 - 4 + 1 = 5`.
- `(bina, farhan)`: pehli `bina` line 3 hai. Hum poori book padhte hain aur `farhan` kabhi nahi dikhta. Jawab 0 hai.

Observations:

- **Har naam 1 block hai.** Book sorted hai, to ek naam ki saari lines saath baithti hain. Block ki pehli line par pehli ungli jaati hai, aur block ki aakhri line par doosri.
- **`x` ke block ki shuruaat ek "first true" hai.** Test "line `i` ka naam `≥ x` hai" dekho. Sorted book par ye false, false, ..., false, phir true, true, ..., true hai. Ye kabhi wapas nahi palatta, kyunki naam sirf badhte hain. Pehli line jahan ye true hai, wo `x` wali pehli line hai, **agar `x` book me hai**.
- **`y` ke block ka ant ek "last true" hai.** Test "line `i` ka naam `≤ y` hai" true, true, ..., true, phir false, false, ... hai. Aakhri line jahan ye true hai, wo `y` wali aakhri line hai, **agar `y` book me hai**.
- **Ye 2 searches hamesha ek line lautati hain, ya kinaare se gir jaati hain.** Agar `x` gayab hai, to pehla naam `≥ x` koi aur naam hai, ya koi hai hi nahi. Isliye har search ke baad mili hui line dekhni padti hai aur check karna padta hai ki usme wahi naam hai jo chahiye tha.

**Pehle ek galat mod.** Pichhle chapter ne sikhaya "2 bounds se range me values gino": `x` se `y` tak ke naamon ki ginti `upper_bound(y) - lower_bound(x)` hai. Ye bilkul isi problem jaisa lagta hai, to haath turant ye likh deta hai. Example 1 ke sawaal `(bina, farhan)` par `lower_bound(bina)` index 2 hai aur `upper_bound(farhan)` index 7 (`farhan` ke baad pehla naam index 7 par `meena` hai), to ye `7 - 2 = 5` print karta hai. **Par ye galat jawab deta hai!** Jawab 0 hai, kyunki `farhan` book me nahi hai aur doosri ungli ke paas baithne ki jagah nahi. **Seekh: 2 bounds wo values ginte hain jo `x` aur `y` ke beech hain; ye problem 2 ungliyon ke beech ki lines poochhti hai, aur ungli ko apna naam maujood chahiye. Bound batata hai ki naam kahan hota, ye nahi ki wo wahan hai.**

**Ek doosra galat mod.** Check ka pata chalne ke baad aadha check karna aasaan hai. Koi check karta hai ki line `f` me `x` hai, sab theek dekhta hai, aur `l - f + 1` print kar deta hai. Example 3 ke sawaal `(kavya, zoya)` par pehli `kavya` line 1 hai, aur aakhri naam `≤ zoya` line 3 wali aakhri `kavya` hai. Program 3 print karta hai. **Par ye galat jawab deta hai!** `zoya` book me nahi hai. **Seekh: har ungli ka apna check hai. Dono checks likho, har search ka ek, searches ke turant baad, taaki koi chhoot na sake.**

### Brute force

Seedha tareeka warden ki ungliyon ke peechhe chalta hai: har sawaal ke liye poori book ek baar padho, `x` wali pehli line yaad rakho, aur `y` wali aakhri line update karte raho.

```
for each question (x, y):
    first = -1, last = -1
    for i = 0 .. n - 1:
        if first == -1 and a[i] == x: first = i
        if a[i] == y: last = i
    print (last - first + 1) if first != -1 and last != -1 else 0
```

Ye saaf sahi hai: `first` `x` ke barabar pehli line par set hota hai aur phir kabhi nahi badalta, `last` `y` ke barabar aakhri line par khatam hota hai, aur gayab naam apne variable ko -1 par chhod deta hai. Ise book ke sorted hone ki zaroorat bhi nahi.

Ye kitna dheema hai? Har sawaal saari `n` lines padhta hai aur har line par 2 tak naam compare karta hai. `n = 2 · 10^5` aur `q = 10^5` ke saath ye lagbhag `2 · 10^10` naam comparisons hain. Hamare sabse bade tests me (lagbhag 1.4 · 10^5 lines aur 3 · 10^4 sawaal, 900 KB input cap ke paas) ye lagbhag `4 · 10^9` comparisons hain, aur C++ version 1 second ki limit ke saamne 15 seconds se zyada leta hai. Chhote tests ke liye ye badhiya checker hai, aur hum use isi tarah use karte hain.

Barbaadi kahan hai? Brute force book ka order kabhi use nahi karta. Sorted list hume chhalaang lagane deti hai: beech wali line par ek nazar batati hai ki `x` ka block kaunse aadhe me nahi ho sakta.

### Optimal

Har sawaal par chapter ke template se 2 binary searches karo, phir 2 checks.

**Step 1: `x` ke block ki shuruaat.** Test `a[mid] >= x` par "first true". `f = n` se shuru karo, jiska matlab "koi line `≥ x` nahi".

```
lo = 0, hi = n - 1, f = n
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] >= x: f = mid, hi = mid - 1     // mid could be the start; look left for an earlier one
    else: lo = mid + 1                         // mid and everything left of it is < x
```

**Step 2: `y` ke block ka ant.** Test `a[mid] <= y` par "last true". `l = -1` se shuru karo, jiska matlab "koi line `≤ y` nahi".

```
lo = 0, hi = n - 1, l = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] <= y: l = mid, lo = mid + 1     // mid could be the end; look right for a later one
    else: hi = mid - 1                         // mid and everything right of it is > y
```

**Step 3: checks.** `x` book me theek tab hai jab `f < n` aur `a[f] == x`. `y` book me theek tab hai jab `l >= 0` aur `a[l] == y`. Agar dono sach hain, `l - f + 1` print karo (0-based `f` aur `l` ke saath bhi ginti wahi hai jo 1-based lines ke saath). Warna 0 print karo.

Check kaafi kyun hai? Agar `x` book me hai, to pehla naam `≥ x` khud pehla `x` hai, to `a[f] == x`. Agar `x` book me nahi hai, to pehla naam `≥ x` `x` se bada koi naam hai, ya koi hai hi nahi (`f = n`), to check fail hota hai. Yahi tark, ulta karke, `y` ke liye kaam karta hai.

Chalo Example 1 ko 0-based indexes ke saath chalate hain. Book ye hai:

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| naam | asha | asha | bina | chetan | chetan | chetan | dev | meena |

Sawaal `(asha, chetan)`. `a[mid] >= asha` par first true: `mid = 3` (`chetan`, true, `f = 3`, `hi = 2`), `mid = 1` (`asha`, true, `f = 1`, `hi = 0`), `mid = 0` (`asha`, true, `f = 0`, `hi = -1`). Loop `f = 0` par khatam hota hai. `a[mid] <= chetan` par last true: `mid = 3` (true, `l = 3`, `lo = 4`), `mid = 5` (true, `l = 5`, `lo = 6`), `mid = 6` (`dev`, false, `hi = 5`). Loop `l = 5` par khatam hota hai. Checks: `a[0] = asha` aur `a[5] = chetan`. Jawab `5 - 0 + 1 = 6` hai.

Sawaal `(bina, bina)`. First true `f = 2` par khatam hota hai; last true `l = 2` par. Dono checks pass: `2 - 2 + 1 = 1`.

Sawaal `(chetan, meena)`. `f = 3`, aur `l = 7` kyunki har naam `≤ meena` hai. Dono checks pass: `7 - 3 + 1 = 5`.

Sawaal `(bina, farhan)`. `f = 2` par `bina` hai, theek. `a[mid] <= farhan` par last true `l = 6` par khatam hota hai, `dev` wali line. Check `a[6] == farhan` fail hota hai, to jawab 0 hai. Yahi wo jagah hai jahan range-count wale hal ne 5 print kiya tha.

Aur Example 2, jahan naam ek doosre ke prefix hain. `(ra, ram)` ke liye: `a[mid] >= ra` par first true `f = 0` deta hai, kyunki `ram > ra` (`ra` pehle khatam hota hai, to wo chhota hai). Check `a[0] == ra` fail hota hai: `ram` `ra` nahi hai. Jawab 0 hai. `(ram, rama)` ke liye: `f = 0`, aur `a[mid] <= rama` par last true `l = 2` deta hai, kyunki `ramesh > rama` (4th letter par `e` > `a`). Dono checks pass: `2 - 0 + 1 = 3`.

**Har search sahi kyun hai?** Step 1 lo. Invariant ye hai: `lo` ke left ke har index ka naam `< x` hai, `hi` ke right ke har index ka naam `≥ x` hai, aur `f` ab tak dekha sabse chhota index hai jiska naam `≥ x` hai (ya `n`). Jab `a[mid] >= x`, `mid` ek candidate hai, to hum use save karte hain aur sirf left hissa rakhte hain, jahan pehle wala candidate ho sakta hai. Jab `a[mid] < x`, `mid` aur uske left ka sab kuch bahut chhota hai, to hum unhe chhod dete hain. Loop tab rukta hai jab `lo > hi`, aur tab kuch bhi anjaana nahi bachta: `f` pehla index hai jiska naam `≥ x` hai. Step 2 iska aaina hai: pass hone par `mid` save karo aur sirf right hissa rakho.

> **Note:** Aapko half-open form bhi mil sakta hai, `lo = 0, hi = n` aur `while (lo < hi)`, jo jawab ke roop me `lo` lautata hai. Ye wahi results deta hai, par hum is chapter ka closed form rakhte hain, `lo = 0, hi = n - 1, while (lo <= hi)` answer variable ke saath, taaki "first true" aur "last true" ek jaise dikhein aur default jawab (`n` ya `-1`) saaf nazar me likha ho.

**C++.**

```cpp
int lo = 0, hi = n - 1, f = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= x) { f = mid; hi = mid - 1; }
    else lo = mid + 1;
}
lo = 0, hi = n - 1;
int l = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= y) { l = mid; lo = mid + 1; }
    else hi = mid - 1;
}
bool hasX = f < n && a[f] == x;
bool hasY = l >= 0 && a[l] == y;
int ans = (hasX && hasY) ? l - f + 1 : 0;
```

`a` ek `vector<string>` hai, aur `std::string` par `>=`, `<=` aur `==` dictionary order me compare karte hain. `f < n && a[f] == x` me 2 conditions ka order maayne rakhta hai: jab `f = n`, `&&` `a[n]` padhne se pehle ruk jaata hai, jo maujood hi nahi.

**Java.**

```java
int lo = 0, hi = n - 1, f = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid].compareTo(x) >= 0) { f = mid; hi = mid - 1; }
    else lo = mid + 1;
}
lo = 0;
hi = n - 1;
int l = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid].compareTo(y) <= 0) { l = mid; lo = mid + 1; }
    else hi = mid - 1;
}
boolean hasX = f < n && a[f].equals(x);
boolean hasY = l >= 0 && a[l].equals(y);
int ans = (hasX && hasY) ? l - f + 1 : 0;
```

Java me strings ke liye `a[mid] >= x` compile nahi hota. `compareTo` use karo, jo negative number, 0 ya positive number lautata hai. Aur check ke liye `equals` use karo: 2 `String` objects par `==` poochhta hai "kya ye same object hain?", ye nahi "kya inme same letters hain?", aur jo naam hum padhte hain wo hamesha naye objects hote hain, to `==` barabar naamon ke liye bhi `false` kahega.

**Complexity boxes.** Brute force O(n · q) comparisons hai. Har binary search O(log n) comparisons hai, aur `log2(2 · 10^5)` lagbhag 18 hai, to har sawaal lagbhag 36 comparisons aur 2 checks leta hai. Kya hum har sawaal par O(log n) se behtar kar sakte hain? Sirf har naam ke liye kuch pehle se taiyaar karke, jaise har naam se uski pehli aur aakhri line ka hash map. Wo bhi kaam karta hai, banane me O(n) aur har sawaal par O(1). Par book pehle se sorted hai, aur binary search ko extra memory nahi chahiye aur wo boundary wala idea sikhata hai jiske baare me ye chapter hai.

## Code likho

Agar 2 searches aur 2 checks saaf hain, to code chhota hai. Pehle sanity checks:

- Kya pehli search `f = n` se aur doosri `l = -1` se shuru hoti hai, taaki "nahi mila" ki ek saaf value ho?
- Kya pehli search `>= x` use karti hai aur success par `hi = mid - 1` karti hai, aur doosri `<= y` use karke success par `lo = mid + 1`?
- Kya har check guarded hai: `a[f]` padhne se pehle `f < n`, aur `a[l]` padhne se pehle `l >= 0`?
- Kya dono checks hain, ek `x` ke liye aur ek `y` ke liye?
- Kya ginti `l - f + 1` hai, 2 kinaaron ke liye `+ 1` ke saath?
- Java me kya comparison `compareTo` aur check `equals` hai?
- Kya input tez padha jaata hai, aur `q` jawab 1 output string me jama hote hain?

**Input size ke baare me.** Sabse bade tests me 2 · 10^5 tak naam aur 10^5 tak sawaal hain, 900 KB input ke paas. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class use karta hai (`StringTokenizer` ke saath ek `BufferedReader`; iska `next()` har naam ko `String` ki tarah lautata hai), aur dono print karne se pehle poora output 1 string me banate hain.

**String comparisons ke baare me.** 2 naamon ka ek comparison 1 nahi, 10 tak letter steps leta hai. Isse plan nahi badalta, kyunki har sawaal ke 36 comparisons phir bhi bahut chhote hain. Par ye brute force ko uske operation count se bhi zyada dheema bana deta hai, aur isi wajah se C version naam ek fixed array `char a[200000][11]` me rakhta hai aur `strcmp` se compare karta hai, jo Java ke `compareTo` ki tarah negative number, 0 ya positive number lautata hai.

**Brute force ke against test karo.** Yahan ek chhota stress loop madad karta hai: sirf letters `a`, `b` aur `c` se naamon wali random books banao (taaki naam aksar ek doosre ke prefix hon), aise random sawaal jahan har naam lagbhag aadhi baar book me ho, aur fast program ko brute force se milao. Ye gayab check turant pakad leta hai, aur badla hua `<=` / `<` kuch tries me pakad leta hai.

[[code-tabs]]

Saare 5 programs wahi 2 searches aur wahi 2 checks karte hain. Python aur JavaScript strings ko seedhe `>=` aur `<=` se compare karte hain. C `strcmp` use karta hai. Upar ka C++ aur Java code unke poore programs ka core hai, jo tez input aur output string jodte hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Har sawaal ke liye hum dekhte hain ki 2 searches kahan rukti hain, aur phir checks jawab tay karte hain.

[[visual:register-span-dry-run]]

Pehle 3 sawaal dono naam dhoondh lete hain aur `6`, `1` aur `5` print karte hain. Aakhri sawaal line 7 par rukta hai, jisme `dev` hai, `farhan` nahi, to wo `0` print karta hai.

**Time complexity:** book padhne me O(n · L), jahan `L ≤ 10` naam ki lambai hai, aur har sawaal par 2 searches aur 2 checks ke liye O(L · log n). Kul milaakar O((n + q · log n) · L). `n = 2 · 10^5` aur `q = 10^5` ke liye ye lagbhag 3.6 · 10^6 naam comparisons hain, brute force ke lagbhag 2 · 10^10 ke saamne.

**Space complexity:** book ke liye O(n · L). Searches sirf kuch variables use karti hain.

Dilchasp observations:

- **Boundary search ek jagah lautati hai, vaada nahi.** "Pehla naam `≥ x`" lagbhag har `x` ke liye maujood hai. Sirf check batata hai ki us jagah `x` hai ya nahi.
- **First true aur last true ek doosre ke aaine hain.** Test `>=` se `<=` ho jaata hai, save kiya default `n` se `-1`, aur success par move `hi = mid - 1` se `lo = mid + 1`.
- **`x ≤ y` jawab ko surakshit rakhta hai.** Jab dono maujood hain, pehla `x` aakhri `y` par ya usse pehle hai, to `l - f + 1 ≥ 1` aur hum kabhi negative ginti print nahi karte.
- **Yahi idea kisi bhi sorted keys par chalta hai.** Naam, roll numbers ya dates: code sirf isme badalta hai ki 2 keys kaise compare hoti hain.

Humne ise kaise test kiya:

- Brute force, jo har sawaal ke liye poori book padhta hai, ne har chhota test check kiya.
- Aisi books jahan har naam doosron ka prefix hai (sirf letters `a`, `b`, `c`) check karti hain ki poore naam compare hon.
- Gayab `x`, gayab `y` aur dono gayab wale sawaal range count aur aadhe check ko pakadte hain.
- `x = y` wale sawaal, aur 2 · 10^5 baar repeat hue 1 naam wali books, block ka size aur sabse bada jawab check karte hain.
- Pehli line se shuru hone wale ya aakhri line par khatam hone wale sawaal dono searches ke kinaare check karte hain.
- Lagbhag 1.4 · 10^5 lines aur 3 · 10^4 sawaal O(n · q) scan ko pakadte hain.

Aam galtiyan:

- Ye check kiye bina ki 2 naam maujood hain, `upper_bound(y) - lower_bound(x)` print karna.
- `x` check karna par `y` bhool jaana, ya ulta.
- Pehli line `> y` ko aise use karna jaise wo `y` ki aakhri line ho, jo 1 line zyada ginta hai.
- Guard se pehle `f = n` par `a[f]` padhna, ya `l = -1` par `a[l]`.
- Java me naam `equals` ki jagah `==` se compare karna.

Is chapter ki related problems: `first-and-last-roll-call` (ek value ki pehli aur aakhri line, is problem ki 2 searches `x = y` ke saath), `last-affordable-day` (akela ek "last true") aur `names-starting-with` (sorted words par 2 bounds, jahan is baar unke beech ki ginti hi jawab hai).

Interview follow-ups:

- **Agar sawaalon ke beech book badle to?** Sorted array update karne me dheema hai. Naam counts ke saath ek balanced search tree me rakho (order-statistics tree ke saath `std::map<string, int>`, ya pehle se pata saare naamon par Fenwick tree), taaki har update aur har sawaal O(log n) rahe.
- **Agar sawaal 2 ungli wali lines ke naam bhi poochhein to?** Wo bas `a[f]` aur `a[l]` hain; kaam wahi hai.
- **Agar `x > y` allowed ho to?** Tab pehla `x` aakhri `y` ke baad hai. Interviewer ke saath tay karo: 0 print karo, ya ungliyan badal do. Checks wahi rehte hain.
- **Agar 10^7 sawaal hon to?** Ek baar har naam se uski pehli aur aakhri line ka hash map banao, O(n · L) me, aur har sawaal O(L) me jawab do.

**Revision card:** `a[i] >= x` par first true (default `n`) `x` ke block ki shuruaat deta hai; `a[i] <= y` par last true (default `-1`) `y` ke block ka ant deta hai; `a[f] == x` aur `a[l] == y` check karo; `l - f + 1` ya 0 print karo; har sawaal O(L · log n).

**Sorted list par binary search batati hai ki value kahan hoti; us jagah ko use karne se pehle use dekho aur pakka karo ki value sach me wahan hai.**
