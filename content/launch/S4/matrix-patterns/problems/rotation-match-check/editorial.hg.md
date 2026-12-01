## Samasya

**Size `n × n` ke 2 square grids `A` aur `B` diye hain. Sabse chhota clockwise ghumaav (0, 90, 180 ya 270 degree) dhoondho jo `A` ko bilkul `B` ke barabar bana de. Agar koi ghumaav kaam na kare, to -1 print karo.**

```
Input:
3
ab.
..c
d..
.c.
b..
a.d

Output:
270
```

Stencil `A` ki top row me `a b` hai. `B` me letters `a` aur `b` left column me khade hain, neeche se upar padhe hue. 90 degree ka clockwise ghumaav top row ko right column me daalta, to 90 galat hai. 90 degree se 3 baar ghumaana, kul 270 degree, top row ko left column me daalta hai, neeche se upar. Baaki har cell bhi sahi jagah aata hai, to jawab 270 hai.

## Samasya samjho

Turant code par mat koodo. Grid ka ghumaav sochna aasaan hai aur galat karna bhi aasaan, to pehle saaf bolte hain ki kya kahan jaata hai.

Input hai **same size `n × n` ke 2 grids**. Har cell ek chhota letter hai, yaani ek rang, ya `.`, ek khaali cell. Output hai **1 number**: 0, 90, 180, 270 ya -1.

"90 degree clockwise ghumaana" grid ke saath kya karta hai? Ek square card pakdo jis par picture hai aur use ghadi ki suiyon ki tarah ghumao. Tab:

- **Top row right column ban jaati hai.** Uska left sira upar jaata hai, right sira neeche.
- **Left column top row ban jaata hai**, neeche se upar padha hua.
- **Bottom row left column ban jaati hai.**
- **Right column bottom row ban jaata hai.**

Formula ke roop me: 1 clockwise ghumaav ke baad row `i` aur column `j` wale cell me **`A[n - 1 - j][i]`** hota hai. Chalo kone par check karte hain. Naya top-right cell `(0, n - 1)` hai. Formula deta hai `A[n - 1 - (n - 1)][0] = A[0][0]`, purana top-left cell. Top-left kona top-right kone par gaya, jo theek wahi hai jo clockwise ghumaav karta hai.

Ab wo details jo output tay karti hain:

- **Sirf ghumaav, palatna kabhi nahi.** Lata stencil ko ulta nahi kar sakti. `A` ki mirror image allowed nahi hai, chahe usme same rang hon.
- **Sabse chhota ghumaav jeet ta hai.** Kuch stencils ghumaane ke baad same dikhte hain. Plus ka nishaan har 90 degree ghumaav ke baad same dikhta hai. Tab kai jawab match karte hain, aur hum sabse chhota print karte hain.
- **0 ek asli jawab hai.** Agar `B` pehle se `A` hai, to jawab 0 hai, 360 nahi aur "ghumaav ki zaroorat nahi" bhi nahi.
- **Khaali cells bhi ginti me hain.** `.` ko `.` par hi aana chahiye. Hum characters compare karte hain, bas.

Hal ka dhaancha, hal jaanne se pehle:

```
read A, B -> for t = 0, 90, 180, 270: is A turned by t equal to B? -> print the first such t, else -1
```

> **Note:** Code me grid ghumaane se pehle ek chhota grid kaagaz par ghumao aur likho ki 1 kona kahan jaata hai. "Top-left kona top-right kone par jaata hai" wo 1 fact hai jo galat formula aur galat disha ka ghumaav, dono pakad leta hai.

### Input ke baare me sawaal

- Grid kitna bada? **1 × 1 se 500 × 500 tak.**
- Kya `A` aur `B` same size ke hain? **Haan,** dono `n × n`. Square ka ghumaav same size ka square hi hai.
- Ek cell me kaunse characters? **Chhote letters `a` se `z`, ya `.`.** Koi space nahi, to har row 1 word ki tarah padhi ja sakti hai.
- Kya `A` pehle se `B` ke barabar ho sakta hai? **Haan.** Tab jawab 0 hai.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Nahi.** Agar `B` mirror image hai ya bas alag picture hai, to hum -1 print karte hain.
- Kya kai ghumaav match kar sakte hain? **Haan,** symmetric stencil ke liye. Hum sabse chhota print karte hain.
- Kya jawab 360 ho sakta hai? **Nahi.** 360 degree 0 ke barabar hai, aur 0 chhota hai.

Chhote sawaal, par har ek code badalta hai: kis order me ghumaav aazmaate hain, pehle ghumaav se pehle compare karte hain ya nahi, aur kuch match na ho to kya print karte hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `A = ab. / ..c / d..`, `B = .c. / b.. / a.d` → `270`.

**Kyun ye example?** Jawab dikhne se pehle har ghumaav aazmaana padta hai, aur jawab wo ghumaav hai jise log sabse zyada 90 se confuse karte hain. Galat disha me ghumaane wala ise 1 kadam ke baad hi `B` paata hai aur 90 print karta hai.

**Example 2:** `A = a.a / .b. / a.a`, `B = a.a / .b. / a.a` → `0`.

**Kyun ye example?** `B` khud `A` hai. Upar se, ye stencil har ghumaav ke baad same dikhta hai, to 0, 90, 180 aur 270 sab match karte hain. Sirf sabse chhota, 0, sahi hai. Jo program pehle ghumata hai aur baad me compare karta hai wo yahan 90 print karta hai.

**Example 3:** `A = ab / cd`, `B = ba / dc` → `-1`.

**Kyun ye example?** `B` aaine me dekha `A` hai: har row ulti hai. Isme same letters hain, par koi ghumaav ise nahi banata. Ye "jawab nahi" wala case hai.

Chalo Example 3 par index 0 se shuru karte hain aur `A = ab / cd` ke saare 4 ghumaav formula `new[i][j] = old[n - 1 - j][i]` se likhte hain, `n = 2`:

- 0 degree: `ab / cd`.
- 90 degree: row 0 hai `old[1][0] old[0][0]` = `c a`; row 1 hai `old[1][1] old[0][1]` = `d b`. To `ca / db`.
- 180 degree: `ca / db` ko phir ghumao: row 0 `d c`, row 1 `b a`. To `dc / ba`.
- 270 degree: ek baar aur ghumao: `bd / ac`.

`B = ba / dc` inme se koi nahi, to jawab -1 hai. Paanchva ghumaav phir se `ab / cd` deta hai: 4 ghumaav ke baad stencil wahin aa jaata hai jahan se chala tha. To 4 koshishen har sambhavna dhak leti hain.

Observations:

- **Sirf 4 ghumaav hain.** 4 baar ghumaane se `A` wapas milta hai, to 0, 90, 180 aur 270 hi saare ghumaav hain.
- **Inhe chhote se bade ki taraf aazmao.** Tab pehla match sabse chhota hai, aur symmetric stencils apne aap sambhal jaate hain.
- **Har comparison `n^2` ka padta hai.** `n = 500` par ye 250000 character checks hain, zyada se zyada 4 baar: 10^6 checks. Ye kuch bhi nahi.
- **Mirror image ya transpose ghumaav nahi hai.** Dono cells ka order badalte hain, par koi bhi wo nahi karta jo card ghumaana karta hai.

### Brute force

Kyunki sirf 4 ghumaav hain, seedha tareeka bhi tez hai. Har ghumaav `t` ke liye hum ghuma hua cell seedha `A` se index formula se padh sakte hain, ghuma hua grid banaaye bina:

```
for t = 0, 1, 2, 3:
    same = true
    for each cell (i, j):
        if t == 0: x = A[i][j]
        if t == 1: x = A[n-1-j][i]
        if t == 2: x = A[n-1-i][n-1-j]
        if t == 3: x = A[j][n-1-i]
        if x != B[i][j]: same = false
    if same: print 90 * t, stop
print -1
```

Ye sahi hai, aur `n = 500` ke liye zyada se zyada `4 · n^2 = 10^6` reads karta hai. Yahi hamara `brute.py` hai. To bahut problems ke ulat, yahan khatra speed ka nahi hai. Khatra 4 formulas ka hai. Har ek me 2 indices hain, har index `i`, `j`, `n - 1 - i` ya `n - 1 - j` ho sakta hai, aur ek chhoti si chook stencil ko galat disha me ghuma deti hai ya palat deti hai. Kya hum grid ko aise kadmon se ghuma sakte hain jinme galti mushkil ho?

> **Note:** Jab brute force pehle se tez ho, to "behtar" hal wo hai jise sahi likhna aasaan ho. Yahan iska matlab hai 1 clockwise ghumaav ko 2 simple kadmon se banana jinhe tum 2 × 2 grid par check kar sako.

### Optimal

Is chapter ka lesson theek aise kadam deta hai. **1 clockwise ghumaav = transpose, phir har row reverse.**

- **Transpose:** `j > i` wale har jode ke liye `A[i][j]` ko `A[j][i]` se swap karo. Rows columns ban jaati hain: row 0 column 0 ban jaati hai.
- **Har row reverse:** pehla column aakhri ban jaata hai.

Dono milkar, purani row 0 pehle column 0 bani aur phir column `n - 1`, yaani right column, par chali gayi. Clockwise ghumaav top row ke saath yahi karta hai. Chalo `ab / cd` par check karte hain:

```
start        transpose     reverse each row
a b          a c           c a
c d          b d           d b
```

Nateeja `ca / db` hai, formula wale 90 degree ghumaav jaisa hi. Badhiya.

Ab plan simple hai:

```
for step = 0, 1, 2, 3:
    if A == B: print 90 * step, stop
    turn A clockwise in place (transpose, reverse each row)
print -1
```

Comparison ghumaav se **pehle** aata hai, to step 0 bina chhede `A` ko compare karta hai, jo 0 degree wala case hai. Step 3 ke comparison ke baad loop `A` ko chauthi baar ghumata hai, jo use shuruaat par wapas le aata hai, aur phir loop -1 ke saath khatam hota hai. Wo aakhri ghumaav nuksaan nahi karta.

Chalo Example 1 chalaate hain. `A = ab. / ..c / d..` aur `B = .c. / b.. / a.d`.

- Step 0, 0 degree: `A` hai `ab. / ..c / d..`. Cell by cell compare karne par 6 cells alag hain. Ghumao.
- Step 1, 90 degree: transpose deta hai `a.d / b.. / .c.`, aur har row reverse karne par `d.a / ..b / .c.`. 8 cells alag hain. Ghumao.
- Step 2, 180 degree: transpose deta hai `d.. / ..c / ab.`, reverse karne par `..d / c.. / .ba`. 6 cells alag hain. Ghumao.
- Step 3, 270 degree: grid hai `..d / c.. / .ba`. Iska column 0 hai `. c .`, column 1 hai `. . b`, column 2 hai `d . a`. To transpose hai `.c. / ..b / d.a`, aur har row reverse karne par `.c. / b.. / a.d`. Ye `B` ke barabar hai, 0 cells alag.

Hum 270 print karte hain. Dimaag me kiya transpose jaldi me bigad jaata hai. Purane grid ke **columns** ko upar se neeche padh kar naye grid ki **rows** banana haath se karne ka surakshit tareeka hai.

**Ye sahi kyun hai?** Loop `A` ko 0, 90, 180 aur 270 degree ghuma kar `B` se compare karta hai, isi order me, kyunki har pass `A` ko theek 90 degree clockwise ghumata hai. To pehla match sabse chhota kaam karne wala ghumaav hai. Agar koi comparison match nahi karta, to koi ghumaav kaam nahi karta, kyunki 4 ghumaav sab ko dhak lete hain, aur hum -1 print karte hain.

Ab lalchaane wale galat mod.

Pehla hai transpose ke baad rows ki jagah **columns reverse karna**. Ye utna hi symmetric lagta hai. Par transpose ke saath columns ka reverse (ya, wahi baat, rows ka order ulta karna) ek **anticlockwise** ghumaav hai. `ab / cd` par ye `bd / ac` deta hai. **Par ye galat jawab deta hai!** Example 1 par ye 1 kadam ke baad `B` paata hai aur 90 print karta hai, jabki clockwise jawab 270 hai. Seekh: ghumaav likhne ke baad check karo ki top-left kona kahan jaata hai. Clockwise me use top-right par jaana chahiye.

Doosra hai **pehle ghumaana aur baad me compare karna.** Ye likhna natural lagta hai: "3 ghumaav me se har ek ke liye: ghumao, phir compare karo". Tab 90, 180 aur 270 aazmaaye jaate hain, par 0 kabhi nahi. Example 2 par stencil pehle ghumaav ke baad match karta hai aur program 90 print karta hai, aur bina symmetry wale stencil par jahan `B = A` hai, ye -1 print karta hai. Seekh: "kuch mat karo" wala case bhi asli case hai, aur loop ko use dekhna padega.

Teesra hai **sirf 90 aazmaana.** Jo program check karta hai "kya `B`, `A` ke barabar hai, ya ek baar ghume `A` ke barabar?" wo Example 2 aur Example 3 pass karta hai, jisse wo sahi lagta hai. Ye har us case me fail hota hai jise 180 ya 270 chahiye. Saare 4 ghumaav aazmaane padenge.

> **Note:** 1 × 1 grid ke liye har ghumaav wahi grid hai. Jawab 0 hai agar 2 characters barabar hain, aur -1 agar nahi. Jo loop compare se pehle ghumata hai wo `a / a` ke liye 90 print karta hai, jo bug ko sabse chhote test se dikha deta hai.

**C++: `swap` aur `reverse` se in place ghumao.**

```cpp
void rotateClockwise(vector<string>& g) {
    int n = g.size();
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) swap(g[i][j], g[j][i]);
    for (int i = 0; i < n; i++) reverse(g[i].begin(), g[i].end());
}

int ans = -1;
for (int step = 0; step < 4; step++) {
    if (countDiff(cur, want) == 0) { ans = 90 * step; break; }
    rotateClockwise(cur);
}
cout << ans << "\n";
```

Andar ka loop `j = i + 1` se shuru hota hai. Agar wo 0 se shuru hota, to har joda 2 baar swap hota, aur transpose khud ko undo kar deta.

**Java: wahi `char[][]` ke saath.**

```java
static void rotateClockwise(char[][] g) {
    int n = g.length;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) {
            char t = g[i][j]; g[i][j] = g[j][i]; g[j][i] = t;
        }
    for (char[] row : g)
        for (int l = 0, r = n - 1; l < r; l++, r--) {
            char t = row[l]; row[l] = row[r]; row[r] = t;
        }
}

int ans = -1;
for (int step = 0; step < 4; step++) {
    if (countDiff(cur, want) == 0) { ans = 90 * step; break; }
    rotateClockwise(cur);
}
System.out.println(ans);
```

Java strings badli nahi ja sakti, to hum har row `in.next().toCharArray()` se padhte hain aur `char[][]` ghumate hain. Compare karne ke liye `countDiff` un cells ko ginta hai jahan 2 grids alag hain; 0 matlab barabar. (Java me 2 arrays ko `==` se compare karna check karta hai ki wo same object hain ya nahi, ye nahi ki unme same characters hain.)

## Code likho

Agar ghumaav saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya loop pehle ghumaav se pehle compare karta hai, taaki 0 aazmaya jaaye?
- Kya ghumaav transpose aur phir har **row** reverse hai, taaki wo clockwise ho?
- Kya transpose sirf `j > i` wale jode swap karta hai?
- Kya ghumaav 0 se 270 tak aazmaaye jaate hain, taaki pehla match sabse chhota ho?
- Kya koi comparison match na hone par -1 print hota hai?
- Kya `.` cells baaki characters ki tarah compare hote hain?

[[code-tabs]]

Saare 5 programs rows ko words ki tarah padhte hain, compare karte hain, aur zyada se zyada 3 baar in place ghumate hain. C++ program standard library ke `swap` aur `reverse` use karta hai. Java aur C characters haath se swap karte hain, aur JavaScript har row ko characters ki array me rakhta hai taaki use in place badla ja sake. Kaam zyada se zyada 4 comparisons aur `n^2` cells ke 4 ghumaav hai, to `n = 500` par Python bhi apni limit ke kaafi andar khatam hota hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur stencil ko match hone tak ghumte dekhte hain.

[[visual:stencil-turn-dry-run]]

0, 90 aur 180 degree par stencil picture se 6, 8 aur 6 cells me alag hai. Teesre ghumaav, 270 degree, ke baad wo 0 cells me alag hai, aur loop 270 ke saath rukta hai.

**Time complexity:** O(n^2). Zyada se zyada 4 comparisons aur 4 ghumaav hain, har ek `n^2` cells ko constant baar chhoota hai. `n = 500` par ye lagbhag 2 · 10^6 simple kadam hain.

**Space complexity:** 2 grids rakhne ke liye O(n^2). Ghumaav ko khud koi extra grid nahi chahiye: wo swaps se in place kaam karta hai.

Dilchasp observations:

- **4 ghumaav hi saare ghumaav hain.** Paanchva ghumaav shuruaat wapas deta hai, to 0, 90, 180, 270 aazmaana poora hai.
- **Order se minimum milta hai.** Ghumaav chhote se bade aazmaane par "sabse chhota" apne aap mil jaata hai.
- **Transpose + rows reverse clockwise hai; transpose + columns reverse anticlockwise hai.** Ek shabd disha tay karta hai.
- **Akela transpose palatna hai, ghumaav nahi.** Ye top-right aur bottom-left kone swap karta hai aur top-left ko wahin rakhta hai.
- **Symmetric stencils ke kai jawab hain.** Plus ka nishaan har ghumaav par match karta hai, `ab / ba` jaisi shape har aadhe ghumaav par.

Humne kaise test kiya:

- Brute force, jo har ghuma hua cell index formula se padhta hai, ne har chhota test check kiya.
- Jin tests ka jawab 270 hai wo anticlockwise ghumaav pakadte hain, jo unke liye 90 print karta hai.
- `B = A` aur bina symmetry wale tests us program ko pakadte hain jo kabhi 0 nahi aazmaata.
- 180 aur 270 jawab wale tests us program ko pakadte hain jo sirf 0 aur 90 aazmaata hai.
- Mirror images, transposes aur ek badla hua cell -1 dete hain.
- Symmetric stencils check karte hain ki sabse chhota match print ho.
- 500 × 500 ke grids check karte hain ki har language me ghumaav kaafi tez hai.

Aam galtiyan:

- Pehle comparison se pehle ghumaana, to 0 kabhi nahi aazmaaya jaata.
- Rows ki jagah columns reverse karna, jo anticlockwise ghumata hai.
- Transpose loop `j = 0` se shuru karna, jo har jode ko 2 baar swap karta hai aur kuch nahi badalta.
- Ghumaav me se sirf kuch aazmaana.
- Sabse chhote ki jagah sabse bada matching ghumaav print karna.
- Java arrays ko `==` se compare karna.

Is chapter ke related problems: `rotate-anticlockwise-in-place` (doosri disha, wahi 2 kadam doosre order me), `layer-sums-rings` (wo rings jinhe ghumaav ghumata hai) aur `rotate-layer-k-steps` (har ring ko uski apni matra se ghumaana).

Interview follow-ups:

- **Agar palatna bhi allowed ho to?** Tab 8 sthitiyaan hain: `A` ke 4 ghumaav aur uski mirror image ke 4 ghumaav. Mirror image ko bhi usi tarah aazmao.
- **Agar grids `n × m` hon, square nahi?** 90 degree ka ghumaav `m × n` grid banata hai, to wo in place nahi ho sakta. Sahi size ka naya grid `new[i][j] = old[n - 1 - j][i]` se banao.
- **Agar bahut saare stencil jodon ke liye ghumaav dhoondhna ho?** Har stencil ka ek canonical roop nikaalo, jaise uske 4 ghumaav me se text ke roop me sabse chhota, aur unhe compare karo.
- **Kya ghumaav banaaye bina check kar sakte ho?** Haan, brute force wale index formulas se: wo in place compare karte hain aur koi extra memory nahi lete, bas 4 formulas sahi likhne ki keemat par.
- **Agar grid bahut bada ho aur memory kam?** In-place ghumaav sirf swaps use karta hai, aur formulas koi extra grid use hi nahi karte.

**Revision card:** pehle compare karo, phir ghumao aur phir compare karo, zyada se zyada 3 ghumaav; 1 clockwise ghumaav = transpose (`j > i` ke liye `A[i][j]`, `A[j][i]` swap) + har row reverse; pehla match sabse chhota hai; koi match nahi to -1; O(n^2).

**Ghumaav 2 simple kadam hai jinhe tum 2 × 2 grid par check kar sakte ho: transpose, phir har row reverse. Ghumaav 0 se upar ki taraf aazmao, ghumaane se pehle compare karo, aur pehle match ko jawab banne do.**
