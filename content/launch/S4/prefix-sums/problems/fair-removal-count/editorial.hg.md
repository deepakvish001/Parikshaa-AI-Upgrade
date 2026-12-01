## Samasya

**`n` boxes ek line me khade hain. Tempo A odd jagahon wale boxes leta hai aur tempo B even jagahon wale. Pehle theek 1 box nikaala jaata hai, aur uske baad wale boxes 1 jagah left khisakte hain. Wo boxes gino jinhe nikaalne par dono tempo barabar wazan le jaate hain.**

```
Input:
5
3 4 6 8 5

Output:
2
```

Box 2 nikaalne se `3 6 8 5` bachta hai, aur tempo ko 3 + 8 = 11 aur 6 + 5 = 11 milta hai. Box 4 nikaalne se `3 4 6 5` bachta hai, 3 + 6 = 9 aur 4 + 5 = 9 ke saath. Baaki 3 nikaalna fair nahi, to jawab 2 hai.

## Samasya samjho

Turant code par mat koodo. Is samasya me ek chhota sa vaakya hai jo sab badal deta hai: **"uske baad wale boxes 1 jagah left khisak jaate hain"**. Chalo statement ko dheere-dheere todte hain.

- **Tempo jagah tay karti hai, box nahi.** Jagah 1, 3, 5, ... wala box tempo A me jaata hai, jagah 2, 4, 6, ... wala box tempo B me.
- **Jagahein nikaalne ke baad gini jaati hain.** Line band kar di jaati hai, to usme jagah 1 se `n - 1` tak hai.
- **To ek box tempo badal sakta hai.** 5 ki line me box 5 odd jagah par hai. Agar box 2 nikaala jaaye, to box 5 jagah 4 par aata hai, ek even jagah, aur tempo B me jaata hai.
- **Hum `n` boxes me se har ek ko nikaalne wala maan kar aazmaate hain,** alag-alag. Har koshish phir poori line se shuru hoti hai.
- **Hum ek ginti print karte hain,** boxes nahi.

Ye pehli line ka sample hai, box 2 nikaalne ke baad, neeche nayi jagahein likhi hain:

```
box (old place)   1  3  4  5
weight            3  6  8  5
new place         1  2  3  4
tempo             A  B  A  B
```

Box 3 odd jagah par tha aur ab jagah 2 par hai, to wo tempo A se tempo B me gaya. Box 4 B se A me gaya, aur box 5 A se B me. Box 1 bilkul nahi hila.

Ye dekhna zaroori hai ki nikaalna sirf "ek wazan ghatana" nahi hai. Ye har baad wale box ko doosre tempo me bhi bhej deta hai. Jo program ye bhool jaata hai wo sahi dikhta hai aur pehle hi sample par galat hai.

Hal pata nahi, par dhaancha pata hai:

```
read n and the weights
prepare something from the weights (once)
count = 0
for each box i:
    if removing box i makes A == B: count = count + 1
print count
```

"A == B" jaldi test karna abhi nahi aata, par input, output aur test ke aas-paas ka loop pata hai.

> **Note:** Interview me kuch bhi likhne se pehle shift ko bol kar kaho: "box `i` nikaalne ke baad jagah `i + 1` wala box jagah `i` par aata hai, to uski parity palat jaati hai". Interviewers aksar samasya ko aisi ek detail ke aas-paas banaate hain, ye dekhne ke liye ki tum use pakadte ho ya nahi.

### Input ke sawaal

- Kitne boxes? **1 se 8 · 10^4 tak.** 1 box allowed hai.
- Box kitna bhaari hai? **1 se 10^9 grams tak.** Kabhi 0 nahi, kabhi negative nahi.
- Kya wazan repeat ho sakte hain? **Haan.** Saare boxes ka wazan same ho sakta hai.
- Kya line kisi order me hai? **Nahi.** Wazan line ke order me aate hain, aur unhe sort nahi karna, kyunki jagahein hi poori baat hain.

### Output ke sawaal

- Kya print karna hai? **1 integer, fair nikaalne ki ginti,** 0 se `n` tak.
- Agar koi box na bache to? **Ye sirf `n = 1` par hota hai. Dono tempo 0 le jaate hain, jo fair hai,** to jawab 1 hai.
- Agar koi nikaalna fair na ho to? **0 print karo.**
- Sums kitne bade hain? **8 · 10^4 · 10^9 = 8 · 10^13 grams tak.** Ye 2,147,483,647 se bahut upar hai, to sums ko 64 bits chahiye: C++ me `long long`, Java me `long`. Ginti khud zyada se zyada 8 · 10^4 hai aur `int` me aati hai.

Ab kaam pata hai. Chalo tez tareeka dhoondhte hain.

## Hal tak pahuncho

Chalo kuch lines haath se aazmaate hain.

**Example 1:** `3 4 6 8 5` → 2 (boxes 2 aur 4).

**Kyun ye example?** Saare wazan alag hain, to kuch bhi symmetry se fair nahi. 2 fair boxes ek doosre ke bagal me nahi, aur dono ke baad aise boxes hain jo tempo badalte hain. Shift ke bina wala program yahan 0 deta hai.

**Example 2:** `7 7 7` → 3.

**Kyun ye example?** Har nikaalna 2 barabar boxes chhodta hai, har tempo ke liye 1, to har nikaalna fair hai. Ye dikhata hai ki jawab `n` ho sakta hai, aur ye sabse chhota case hai jahan kai fair boxes saath-saath baithe hain.

**Example 3:** `5` → 1, aur `4 4` → 0.

**Kyun ye example?** Ye sabse chhoti lines hain. 1 box ke saath use nikaalne se 2 khaali tempo bachte hain, 0 = 0, jo fair hai. 2 boxes ke saath hamesha 1 box bachta hai, akela jagah 1 par, tempo A me, to tempo B 0 le jaata hai aur kuch fair nahi. Dono ko ek hi formula se nikalna chahiye, bina special case ke.

Chalo Example 1 haath se chalate hain, box-dar-box, box 1 se. Nikaalne ke baad ki line likhte hain aur odd aur even jagahein jodte hain.

- Box 1 nikaalo: line `4 6 8 5` hai. A = 4 + 8 = 12, B = 6 + 5 = 11. 12 ≠ 11.
- Box 2 nikaalo: line `3 6 8 5` hai. A = 3 + 8 = 11, B = 6 + 5 = 11. Fair.
- Box 3 nikaalo: line `3 4 8 5` hai. A = 3 + 8 = 11, B = 4 + 5 = 9. 11 ≠ 9.
- Box 4 nikaalo: line `3 4 6 5` hai. A = 3 + 6 = 9, B = 4 + 5 = 9. Fair.
- Box 5 nikaalo: line `3 4 6 8` hai. A = 3 + 6 = 9, B = 4 + 8 = 12. 9 ≠ 12.

Ginti 2. Ab dekho ki box 3 nikaalne par asal me kya hua. Usse pehle ke boxes, 3 aur 4, jagah 1 aur 2 par hi rahe: box 1 ab bhi A me gaya, box 2 ab bhi B me. Uske baad ke boxes, 8 aur 5, jagah 4 aur 5 par the aur jagah 3 aur 4 par aa gaye. Box 4 (wazan 8) B se A me gaya, aur box 5 (wazan 5) A se B me. Ek nikaalne ka poora asar bas yahi hai.

Observations:

- **`i` se pehle ke boxes apni jagah rakhte hain,** to unke tempo nahi badalte.
- **Box `i` chala gaya,** wo kisi ke liye nahi ginta.
- **`i` ke baad har box theek 1 jagah left jaata hai,** to wo **tempo badalta hai**: odd even ban jaata hai, even odd.
- **To `i` nikaalne ke baad tempo A = (boxes 1..i - 1 me odd jagahein) + (boxes i + 1..n me even jagahein),** jahan "odd" aur "even" ka matlab original line ki jagahein hain. Tempo B ulta hai.
- **In 4 tukdon me se har ek range sum hai,** ya to odd jagah wale wazanon ka ya even jagah wale wazanon ka. Ye prefix sums ka kaam hai.

### Brute force

Seedha tareeka theek wahi karta hai jo humne haath se kiya.

```
count = 0
for each box i:
    rest = the row without box i
    A = sum of rest at places 1, 3, 5, ...
    B = sum of rest at places 2, 4, 6, ...
    if A == B: count = count + 1
print count
```

Ye saaf taur par sahi hai: ye har nikaalne ke baad asli line banata hai aur definition se jodta hai.

Ye kitna slow hai? Har nikaalna `n - 1` boxes ki line banata hai aur unhe jodta hai: lagbhag `n` steps. Saare `n` boxes ke liye ye lagbhag `n^2` steps hai. `n = 8 · 10^4` ke saath `n^2 = 6.4 · 10^9`. C++ lagbhag 10^9 simple steps har second karta hai, to isme kai second lagte hain. Hamari machine par C++ version ek bade test par lagbhag 9 second le gaya, limit ka 9 guna. Ye chhote tests ke liye hamara checker hai.

Hum kaunse dabbe me pahunch sakte hain? Saare `n` wazan padhne hi hain, to O(n) neeche ki deewar hai.

- **O(n log n):** sorting ya binary search. Sorting jagahein mita degi, jo poori samasya hain. Nahi.
- **O(n):** kuch passes, har box par O(1) kaam. Iske liye har "`i` nikaalne ke baad A" O(1) me chahiye, yaani range sums O(1) me: prefix sums.

> **Note:** "Har element ko khaas wala maan kar aazmao, aur har koshish me baaki sab ke baare me kuch nikaalo" prefix sums, ya prefix aur suffix arrays, ka mazboot ishaara hai. "Baaki sab" ek prefix plus ek suffix hai, aur dono O(1) me padhe ja sakte hain.

### Optimal

**Step 1: jagah ke hisaab se bante 2 prefix arrays.** Maano `odd[0] = even[0] = 0`, aur `i = 1..n` ke liye:

- agar `i` odd hai: `odd[i] = odd[i - 1] + w[i]` aur `even[i] = even[i - 1]`;
- agar `i` even hai: `even[i] = even[i - 1] + w[i]` aur `odd[i] = odd[i - 1]`.

To `odd[i]` boxes 1 se `i` me odd jagahon wale boxes ka wazan hai, aur `even[i]` even jagahon ke liye wahi. Ye lesson ke "condition wale prefix counts" hain, 1s ki jagah wazan ke saath.

`3 4 6 8 5` ke liye:

```
i        0  1  2  3  4   5
w[i]     -  3  4  6  8   5
odd[i]   0  3  3  9  9   14
even[i]  0  0  4  4  12  12
```

**Step 2: 4 tukde.** Box `i` ke liye:

- `i` se pehle odd jagahein: `odd[i - 1]`;
- `i` se pehle even jagahein: `even[i - 1]`;
- `i` ke baad odd jagahein: `odd[n] - odd[i]`;
- `i` ke baad even jagahein: `even[n] - even[i]`.

**Step 3: suffix swap karo.** `i` ke baad ke boxes tempo badalte hain, to:

```
A = odd[i - 1] + (even[n] - even[i])
B = even[i - 1] + (odd[n] - odd[i])
```

**Step 4:** wo `i` gino jahan `A == B`.

Chalo table se Example 1 ka har box check karte hain:

- `i = 1`: A = 0 + (12 - 0) = 12, B = 0 + (14 - 3) = 11. Fair nahi.
- `i = 2`: A = 3 + (12 - 4) = 11, B = 0 + (14 - 3) = 11. Fair.
- `i = 3`: A = 3 + (12 - 4) = 11, B = 4 + (14 - 9) = 9. Fair nahi.
- `i = 4`: A = 9 + (12 - 12) = 9, B = 4 + (14 - 9) = 9. Fair.
- `i = 5`: A = 9 + (12 - 12) = 9, B = 12 + (14 - 14) = 12. Fair nahi.

Ye theek hamare haath wale run ke numbers hain, ab har ek 4 array reads se. Ginti 2 hai.

**Muft me milne wala self-check.** Box `i` ko chhod kar har box theek 1 tempo me jaata hai, to A + B hamesha kul wazan minus `w[i]` ke barabar hona chahiye. Yahan kul 3 + 4 + 6 + 8 + 5 = 26 hai. `i = 1` ke liye 12 + 11 = 23 = 26 - 3. `i = 2` ke liye 11 + 11 = 22 = 26 - 4. `i = 5` ke liye 9 + 12 = 21 = 26 - 5. Agar tumhare A aur B aise nahi judte, to koi box do baar gina gaya ya kho gaya. Ye kuch aur bhi batata hai: fair nikaalne ke liye A = B = (26 - `w[i]`) / 2 chahiye, to kul minus `w[i]` even hona chahiye. Box 3 (26 - 6 = 20, even) ye test paas karta hai aur phir bhi fair nahi, to parity test bas ek jaldi filter hai, jawab nahi.

**Suffix arrays kyun nahi?** Tum `sufOdd[i]` aur `sufEven[i]` bhi bana sakte ho, box `i` se box `n` tak odd-jagah aur even-jagah wazanon ke sums, aur "`i` ke baad" ko `sufEven[i + 1]` padh sakte ho. Ye chalta hai aur wahi idea hai. Par suffix sum bas "poora minus ek prefix" hai: `sufEven[i + 1] = even[n] - even[i]`. To 2 prefix arrays me suffix sums pehle se hain, aur hum 2 arrays aur 1 extra pass bacha lete hain. Ye yaad rakhna ki **suffix ek total minus prefix hai** kai hal chhote rakhta hai.

Chhoti lines bhi isi formula se nikalti hain. `5` (n = 1) ke liye: A = `odd[0] + (even[1] - even[1])` = 0 aur B = `even[0] + (odd[1] - odd[1])` = 0, to ye fair hai aur jawab 1 hai. `4 4` ke liye arrays `odd = 0 4 4` aur `even = 0 0 4` hain. Box 1 nikaalne se A = `odd[0] + (even[2] - even[1])` = 0 + 4 = 4, B = `even[0] + (odd[2] - odd[1])` = 0 + 0 = 0. Fair nahi. Box 2 nikaalne se A = `odd[1] + 0` = 4 aur B = `even[1] + 0` = 0. Fair nahi. Jawab 0, jaisa socha tha.

**Ye sahi kyun hai?** Box `i` nikaalne ke baad box `j < i` jagah `j` par rehta hai, to wo A me theek tab jaata hai jab `j` odd ho. Box `j > i` jagah `j - 1` par jaata hai, to wo A me theek tab jaata hai jab `j - 1` odd ho, yaani jab `j` even ho. To A "`i` se pehle odd `j`" plus "`i` ke baad even `j`" hai, jo odd-jagah wazanon ki range `1..i - 1` aur even-jagah wazanon ki range `i + 1..n` hain. Prefix sums har range theek dete hain, to A sahi hai, aur isi tark se B sahi hai. Box `i` khud kisi range me nahi.

**Ek chhota roop.** Maano `D[i] = odd[i] - even[i]`, odd jagahon par `+w` aur even jagahon par `-w` ke prefix sums. Tab `A - B = D[i - 1] - (D[n] - D[i])`, to box `i` nikaalna theek tab fair hai jab **`D[i - 1] + D[i] = D[n]`**. Example 1 ke liye `D = 0 3 -1 5 -3 2` aur `D[n] = 2`. Padosiyon ke jod `D[i - 1] + D[i]` 3, 2, 4, 2, -1 hain, aur 2 `i = 2` aur `i = 4` par aata hai. Is roop ko sirf 1 array chahiye, aur ye Example 2 samjhata hai: agar box `i` fair hai aur box `i + 1` ka wazan same hai, to `D[i + 1] = D[i - 1]`, to box `i + 1` bhi fair hai. Fair box ke bagal me barabar wazanon ki run poori fair hai, isiliye `7 7 7` 3 deta hai aur `1 4 4 4 1` bhi 3.

Ab lalchaane wale galat raaste.

**Galat raasta 1: koi swap nahi.** "Box `i` nikaalna bas `w[i]` ko uske apne tempo se hata deta hai." To A = (saari odd jagahein) minus `w[i]` agar `i` odd ho, aur B even ke liye wahi. **Lekin ye galat jawab hai!** Example 1 ke liye ye 0 print karta hai. Ye sochta hai ki box 2 nikaalne se A = 14 aur B = 8 bachte hain, par box 3, box 4 aur box 5 sab khisak gaye aur tempo badal chuke hain. Seekh: **jab ek element nikaala jaaye aur baaki gap band karein, to uske baad ka har index badalta hai. Poochho ki har badle index ka matlab kya hai.**

**Galat raasta 2: swap 1 box pehle shuru.** Tumhe pata hai ki suffix swap hota hai, aur tum `A = odd[i - 1] + (even[n] - even[i - 1])` likhte ho. Wo suffix box `i` se shuru hota hai, box `i + 1` se nahi, to nikaala gaya box ab bhi gina jaata hai, aur galat tempo par. Example 1 ke liye ye bhi 0 print karta hai, aur `5` ke liye 1 ki jagah 0, kyunki box 1 tempo B ke liye gina jaata hai. Seekh: **"`i` ke baad" range `i + 1..n` hai, aur uska prefix sum roop `pre[n] - pre[i]` hai. Pehle range likho, phir use badlo, theek waise jaise lesson ne `pre[r] - pre[l - 1]` ke liye kiya.**

> **Note:** Kisi bhi range `l..r` ka prefix roop `pre[r] - pre[l - 1]` hai. "`i` se pehle" `1..i - 1` hai, to ye `pre[i - 1]` hai. "`i` ke baad" `i + 1..n` hai, to ye `pre[n] - pre[i]` hai. Formula se pehle range ko shabdon me likhna zyaadatar off-by-one bugs hata deta hai.

**Galat raasta 3: `int` sums.** Sums 8 · 10^13 tak jaate hain, to `int` overflow hota hai. Yahan ye bug chaalaak hai, aur kyun, ye samajhna layak hai. Java me (aur practice me C++ me bhi) `int` arithmetic ghoom jaata hai: wo value ko sirf modulo 2^32 = 4,294,967,296 rakhta hai. Ghoomna ye nahi badalta ki 2 numbers barabar hain, *agar wo sach me barabar hain*. Agar asli A asli B ke barabar hai, to ghooma A ghoome B ke barabar hai. To `int` program kabhi fair box nahi chhodta. Wo sirf tab galat hota hai jab asli A aur B me **theek 2^32 ke multiple** ka farak ho: tab unki ghoomi values barabar hoti hain, aur program aisa box ginta hai jo fair nahi. Random tests lagbhag kabhi aisa nahi karte, to `int` program lagbhag sab paas kar leta hai. Humne jaan-boojh kar ek test banaya: 11 boxes jahan aakhri box nikaalne ke baad tempo A tempo B se theek 4,294,967,296 grams zyada le jaata hai. `int` version us nikaalne ko ginta hai; 64-bit version nahi. Seekh: **overflow bug kismat wale tests ke peeche chhup sakta hai. Type limits se tay karo (8 · 10^4 · 10^9), is se kabhi nahi ki tests paas hote hain ya nahi.** (C++ me signed overflow undefined behaviour hai, jo aur bura hai: compiler maan sakta hai ki ye kabhi hota hi nahi.)

**Galat raasta 4: line sach me dobara banana.** Ye brute force hai, sahi aur O(n^2). Bade tests par iska time khatam ho jaata hai.

Plan pseudocode me:

```
odd[0] = even[0] = 0
for i = 1..n:
    odd[i] = odd[i - 1] + (w[i] if i is odd else 0)
    even[i] = even[i - 1] + (w[i] if i is even else 0)
count = 0
for i = 1..n:
    A = odd[i - 1] + (even[n] - even[i])
    B = even[i - 1] + (odd[n] - odd[i])
    if A == B: count = count + 1
print count
```

**C++:**

```cpp
vector<long long> odd(n + 1, 0), even(n + 1, 0);
for (int i = 1; i <= n; i++) {
    odd[i] = odd[i - 1] + (i % 2 == 1 ? w[i] : 0);
    even[i] = even[i - 1] + (i % 2 == 0 ? w[i] : 0);
}
int count = 0;
for (int i = 1; i <= n; i++) {
    long long newOdd = odd[i - 1] + (even[n] - even[i]);
    long long newEven = even[i - 1] + (odd[n] - odd[i]);
    if (newOdd == newEven) count++;
}
cout << count << '\n';
```

**Java:**

```java
long[] odd = new long[n + 1], even = new long[n + 1];
for (int i = 1; i <= n; i++) {
    odd[i] = odd[i - 1] + (i % 2 == 1 ? w[i] : 0);
    even[i] = even[i - 1] + (i % 2 == 0 ? w[i] : 0);
}
int count = 0;
for (int i = 1; i <= n; i++) {
    long newOdd = odd[i - 1] + (even[n] - even[i]);
    long newEven = even[i - 1] + (odd[n] - odd[i]);
    if (newOdd == newEven) count++;
}
System.out.println(count);
```

Dono programs line-dar-line same hain. Dono arrays me `n + 1` slots hain, to `i = 1` ke liye `odd[i - 1]` index 0 wala 0 padhta hai.

## Code likho

Agar examples aur pseudocode saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya dono prefix arrays me `n + 1` slots hain, index 0 par 0 ke saath?
- Kya har box apni original jagah ke hisaab se 2 me se theek 1 array me jaata hai?
- Kya `i` se pehle wala hissa `[i - 1]` aur `i` ke baad wala `[n] - [i]` padha gaya hai?
- Kya A *odd* prefix aur *even* suffix leta hai, aur B ulta?
- Kya sums 64-bit hain?
- Kya `n = 1` 1 print karta hai aur `n = 2` 0?
- Kya input tez padha jaata hai? 10 digits ke 8 · 10^4 numbers lagbhag 880 KB hain.

[[code-tabs]]

C++ aur Java references kadam-kadam milte hain: `odd` aur `even` banane ke liye 1 pass, ginne ke liye 1 pass. Java `In` class (`BufferedReader` plus `StringTokenizer`) se padhta hai, kyunki 880 KB par `Scanner` slow hoga. JavaScript saade numbers rakhta hai: sabse bada sum, 8 · 10^13, 2^53 se neeche hai, to exact rehta hai. Python ke integers kabhi overflow nahi hote.

> **Note:** Code lagbhag 15 lines ka hai. Asli kaam ye observation tha ki box nikaalna uske baad ke har box ka tempo badal deta hai. Ek baar ye shabdon me keh diya, to 4 range sums apne aap likh jaate hain.

## Jaancho aur seekho

Chalo reference ko sample 1, `3 4 6 8 5`, par chalate hain. Hum 2 prefix arrays bharte hue dekhte hain, phir har nikaalne ko 4 array reads se check hote hue.

[[visual:fair-removal-dry-run]]

`odd` `0 3 3 9 9 14` par aur `even` `0 0 4 4 12 12` par khatam hota hai. Checks (12, 11), (11, 11), (11, 9), (9, 9) aur (9, 12) dete hain, to boxes 2 aur 4 fair hain aur program 2 print karta hai.

**Time complexity:** boxes par 2 passes, har ek me O(1) kaam, to O(n). `n = 8 · 10^4` ke liye ye lagbhag 1.6 · 10^5 steps hai, brute force ke 6.4 · 10^9 ke saamne. Input padhna calculation se zyada time leta hai.

**Space complexity:** 2 prefix arrays ke liye O(n). `D` wale chhote roop ko 1 array chahiye, aur ise O(1) extra memory me bhi kar sakte ho: pehle pass me `D[n]` nikaalo, phir dobara chalo aur sirf `D[i - 1]` aur `D[i]` rakho.

Dilchasp observations:

- **Element nikaalna uske baad ka har index khiska deta hai.** Jo bhi index par nirbhar hai (parity, multiplier, jagah wala rang) wo poore suffix ke liye badal jaata hai.
- **Condition wale prefix sums** (yahan "odd jagah" aur "even jagah") saade prefix sums jitne hi aasan hain, aur "range ka jod, sirf un elements ka jo condition maanein" ka jawab dete hain.
- **"`i` ko chhod kar sab" ek prefix plus ek suffix hai.** Prefix sums ke saath dono O(1) hain, to saare `n` chunaav aazmana O(n) padta hai.
- **Alternating sum 2 arrays ko 1 bana deta hai.** `D[i] = odd[i] - even[i]` fair test ko `D[i - 1] + D[i] = D[n]` bana deta hai.
- **Barabar padosi fairness phailaate hain.** Agar box `i` fair hai aur box `i + 1` ka wazan same hai, to box `i + 1` bhi fair hai.

Humne kaise test kiya:

- Brute force, jo har box sach me nikaalta hai, ne har chhota test check kiya.
- Example 1 aur aisi lines jinme fair boxes sirf shuru me, sirf aakhir me ya sirf beech me hain, "koi swap nahi" aur "swap `i` se shuru" bugs pakadti hain.
- `n = 1` (jawab 1) aur `n = 2` (jawab 0) sabse chhoti lines check karte hain.
- Saare barabar wazan wali lines `n` odd hone par `n` fair boxes deti hain aur `n` even hone par 0; barabar wazanon ki runs fair boxes ke blocks deti hain.
- Ek generator 8 · 10^4 ki lines me hazaaron fair boxes jaan-boojh kar rakhta hai, to ginti badi hai aur har check maayne rakhta hai.
- 10^9 grams tak ke 8 · 10^4 boxes ki lines O(n^2) rebuild ka time khatam kar deti hain.
- Jin lines me 2 taraf ka farak theek 2^32 hai, wo `int` sums pakadti hain.

Aam galtiyan:

- Bhool jaana ki nikaale gaye box ke baad ke boxes tempo badalte hain.
- Swap wala hissa `i + 1` ki jagah box `i` se shuru karna.
- Gadbad karna ki kaunsi taraf odd suffix leti hai aur kaunsi even suffix.
- 8 · 10^13 tak jaane wale sums ke liye `int` use karna.
- `n = 1` ka special case banana aur use galat karna; formula pehle se 1 deta hai.
- Har nikaalne par line dobara banana.

Is chapter ke related problems: `equal-weight-split-point` (prefix aur suffix wala balance point), `even-readings-in-range` (condition wale prefix counts) aur `split-zeros-ones-score` (har split aazmao, har ek ko prefix sums se score karo).

Interview follow-ups:

- **Sirf ginti nahi, fair boxes print karo.** Har `i` jahan `A == B` ho use ek list me ikattha karo aur print karo; kaam O(n) hi rehta hai.
- **Agar 3 tempo `place % 3` se jagahein lein to?** 3 prefix arrays rakho, har remainder ka ek. `i` nikaalne ke baad, `i` ke baad remainder `r` wala box remainder `r - 1` (mod 3) par jaata hai, to suffix swap ki jagah ghoomta hai.
- **Agar maalik 1 ki jagah lagaatar `L` boxes ka ek block nikaale to?** Block se pehle ka prefix rehta hai, aur uske baad ka suffix `L` jagah khisakta hai. Agar `L` even hai to kuch swap nahi hota; agar `L` odd hai to sab swap hota hai. Unhi 2 arrays ke saath har block ab bhi O(1).
- **Agar wazan negative ho sakein (jaise helium balloons ka box)?** Tareeke me kuch nahi badalta; sirf sums ki range badalti hai.
- **Agar boxes kai baar jode aur nikaale jaayein to?** Tab parity wale sums chahiye jo jaldi update hon. Fenwick tree ya segment tree, jo har segment ke liye uske odd aur even offsets ka sum rakhe, har badlaav O(log n) me sambhalta hai.

**Revision card:** `odd[i]`, `even[i]` = odd-jagah aur even-jagah wazanon ke prefix sums; `i` nikaalna: A = `odd[i - 1] + (even[n] - even[i])`, B = `even[i - 1] + (odd[n] - odd[i])`; A = B gino; O(n); 64-bit; ya `D = odd - even` ke saath: fair jab `D[i - 1] + D[i] = D[n]`. Jaal: koi swap nahi, `i` se swap, mod 2^32 barabar `int` sums, line dobara banana.

**Jab element nikaalne se baaki khisakte hain, to array ko us hisse me todo jo rukta hai aur us hisse me jo khisakta hai, aur har hisse ko apna prefix sum do.**
