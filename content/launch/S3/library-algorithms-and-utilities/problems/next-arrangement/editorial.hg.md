## Samasya

**`n` codes ki ek row di hai, shayad copies ke saath; unhi codes ka dictionary order me agla arrangement print karo; agar row aakhri hai, to sabse chhota arrangement aur shabd `WRAPPED` print karo.**

```
Input:
6
1 3 5 4 2 2

Output:
1 4 2 2 3 5
```

Daayen se padho to codes 2, 2, 4, 5 kabhi nahi chadhte, to row ka end pehle se jitna bada ho sakta hai utna hai. Us hisse ke theek pehle wala 3 badhna chahiye. Uske daayen 3 se bada sabse chhota code 4 hai, to 3 aur 4 jagah badalte hain: 1 4 5 3 2 2. Phir naye 4 ke baad ka sab kuch chadhte order me rakha jaata hai, jo row khatam karne ka sabse chhota tareeka hai: 1 4 2 2 3 5.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Dictionary order baayen se compare karta hai.** Jis 1st jagah 2 rows alag hoti hain, wahi faisla karti hai. To `1 4 ...`, `1 3 ...` ke baad aata hai, aage kuch bhi ho.
- **"Agla" matlab sabse chhoti row jo badi ho.** Aaj ki row ke baad aane wale saare arrangements me se hume 1st chahiye.
- **Copies naye arrangements nahi banati.** Row 2 2 ka sirf 1 arrangement hai, 2 nahi, kyunki 2 kathputliyan ek jaisi dikhti hain. To hume kabhi aaj ki row jaisi row print nahi karni, jab tak wrap na ho.
- **Aakhri arrangement wrap hota hai.** Uske baad sabse chhota arrangement aata hai, jo chadhte order me codes hain, aur phir shabd `WRAPPED`.
- **Hum wahi codes use karte hain.** Kal ki row me codes ka theek wahi multiset hai. Sirf order badalta hai.

Hal pata nahi, par dhaancha pata hai:

```
read the row -> find the place that must change -> make the smallest change there -> print, and WRAPPED if needed
```

> **Note:** "Sabse chhoti badi row" ka ek kaam ka matlab hai: hume row ko jitna ho sake daayen badalna hai. Jagah 2 par badlaav hamesha jagah 5 ke badlaav se bada jump karta hai, kyunki baayen ki jagahein order pehle tay karti hain.

### Input ke sawaal

- Row kitni lambi hai? **10^5 codes tak.** To saare arrangements ki list banana sawaal se bahar hai: 20 codes ke bhi 20! ≈ 2.4 · 10^18 tak arrangements hote hain.
- Code kitna bada? **1 se 10^6 tak.** `int` ise aaram se rakhta hai. Hum codes ko sirf compare karte aur hilaate hain, kabhi jodte nahi, to kuch overflow nahi ho sakta.
- Kya codes repeat ho sakte hain? **Haan, kitni bhi baar.** Yahi hissa laparwaah hal todta hai.

### Output ke sawaal

- Kitni lines? **`n` codes wali 1 line, aur 2nd line `WRAPPED` sirf jab row wrap hui.**
- Agar `n = 1` ho to? Akele code ka 1 arrangement hai, jo pehla bhi hai aur aakhri bhi. To jawab wahi code aur `WRAPPED` hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** `1 3 5 4 2 2` → `1 4 2 2 3 5`.

**Kyun ye example?** End ke girte hisse, 5 4 2 2, ke bilkul end me 2 barabar codes hain. Jo hal barabar codes ko chadhaav maanta hai, wo bahut jaldi ruk jaata hai. Pivot, 3, row ke beech me hai, to jo hal sirf end ki jagah poori row ko badalta hai wo bhi pakda jaata hai.

**Example 2:** `7 7 3 3` → `3 3 7 7` aur `WRAPPED`.

**Kyun ye example?** Codes kabhi nahi chadhte, to ye aakhri arrangement hai, aur dono taraf copies hain. Jawab chadhte order me codes hain. Jo hal wrap bhool jaata hai, ya bina sort kiye wrap batata hai, wo yahan fail hota hai.

**Example 3:** `2 1 3 3 1` → `2 3 1 1 3`.

**Kyun ye example?** Pivot 1 hai, aur uske daayen 2 codes usse bade hain, aur dono 3 hain. Ye dikhata hai ki hum **sabse daayen wala** bada code kyun lete hain, aur swap ko row ka end girta hua kyun rakhna chahiye.

Humne haath se kya kiya? Humne row daayen se padhi aur us 1st code par ruke jo apne baad wale code se chhota hai. Wo code **pivot** hai. Uske baad ka sab kuch kabhi nahi chadhta, to wo hissa pehle se apna sabse bada arrangement hai, aur uske andar koi badlaav row ko bada nahi kar sakta. Pivot wo sabse daayen ki jagah hai jahan badlaav madad kar sakta hai.

Observations:

- Maan lo `i` sabse bada index hai jiske liye `a[i] < a[i + 1]`. Wahi pivot hai. Suffix `a[i + 1..n - 1]` non-increasing hai: har code agle se `≥` hai.
- Agar aisa `i` nahi hai, to poori row non-increasing hai. Ye aakhri arrangement hai, aur jawab chadhte order me row hai.
- Warna pivot ko badhna hai, par jitna kam ho sake: use **suffix ka wo sabse chhota code banna hai jo usse bada ho**.
- Uske baad suffix jitna ho sake chhota hona chahiye, yaani chadhta order.

Chalo 3rd baat ko pakka karte hain. Suffix non-increasing hai, to agar hum use daayen se scan karein, baayen jaate hue codes bade hote jaate hain. Isliye pivot se bada jo 1st code milta hai, wahi pivot se bada sabse chhota code hai. Uske index ko `j` kaho. `a[i]` aur `a[j]` swap karo.

Ab chatur hissa. Swap se pehle suffix non-increasing tha. Swap ke baad jagah `j` par purana pivot hai. `j` ke daayen ka har code pivot se `≤` tha (isiliye scan unse aage nikla), aur suffix me `j` ke baayen ka har code `≥ a[j]` tha, jo pivot se bada hai. To swap ke baad bhi suffix **non-increasing hi hai**. Non-increasing sequence ko bas reverse karo to wo chadhta ban jaata hai. Reverse O(n) leta hai, aur sort ki zaroorat nahi.

To poore plan me 3 steps hain: pivot dhoondho, use sabse daayen wale bade code se swap karo, suffix reverse karo.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Har alag arrangement ki list banao, sort karo, aur aaj ki row dhoondho.

```
every = sorted(set(all permutations of a))
k = position of a in every
if k + 1 < len(every): print every[k + 1]
else: print every[0], then WRAPPED
```

`set` zaroori hai. Permutations list karne wala tool, jaise Python ka `itertools.permutations`, copies ko alag kathputliyan maanta hai. Row `2 2` do baar aati, aur `2 2` ke baad ki "agli" row phir `2 2` hoti. `set` un repeats ko hata deta hai, to har arrangement ek baar aata hai.

Ye saaf sahi hai, kyunki ye definition ko shabd dar shabd follow karta hai. Par `n` alag codes ki row ke `n!` arrangements hote hain. 8 codes 40320 dete hain, jo theek hai. 13 codes lagbhag 6.2 · 10^9 dete hain, jo nahi. Hamari row me 10^5 codes ho sakte hain. Is brute ko hum sirf zyada se zyada 8 codes wali rows ke checker ki tarah rakhte hain.

Ek zyada samajhdaar dikhne wala idea hai sorted row se shuru karna aur `next_permutation` baar baar call karna jab tak aaj ki row na mile, phir 1 aur step lena. Har call sasti hai. Par calls ki ginti aaj ki row se pehle ke arrangements ki ginti hai, jo `n!` ke paas ho sakti hai. Girte order me 20 alag codes ki row ko bhi lagbhag 2.4 · 10^18 calls chahiye. Ye wahi brute force hai, bas list banane ki jagah chal kar. Isko TLE milta hai.

### Optimal

Ab observations se bana plan, likh kar:

```
i = n - 2
while i >= 0 and a[i] >= a[i + 1]: i -= 1     # skip the suffix that never rises
if i < 0:
    reverse(a)                                 # last arrangement: wrap
    print a, WRAPPED
else:
    j = n - 1
    while a[j] <= a[i]: j -= 1                 # rightmost code bigger than the pivot
    swap(a[i], a[j])
    reverse(a[i + 1 .. n - 1])                 # the suffix still falls: make it rise
    print a
```

Chalo ise Example 1, `1 3 5 4 2 2`, par chalate hain. `i = 4` se shuru karo. `a[4] = 2 ≥ a[5] = 2`, to baayen jao. `a[3] = 4 ≥ 2`, baayen jao. `a[2] = 5 ≥ 4`, baayen jao. `a[1] = 3 ≥ 5` galat hai, to ruko: pivot index 1 par hai, code 3. Ab `j = 5`: `a[5] = 2 ≤ 3`, baayen jao. `a[4] = 2 ≤ 3`, baayen jao. `a[3] = 4 ≤ 3` galat hai, to ruko: `j = 3`. Swap: `1 4 5 3 2 2`. Index 2 se suffix reverse karo: `5 3 2 2` ban jaata hai `2 2 3 5`. Row `1 4 2 2 3 5` hai. Match karta hai.

Ab lalchane wala galat mod. Pivot loop ko ek comparison chahiye, aur kai log ise aise likhte hain "baayen jao jab tak code agle se bada hai":

```java
while (i >= 0 && a[i] > a[i + 1]) i--;   // > instead of >=
```

Alag codes ke saath `>` aur `>=` ek jaisa bartaav karte hain, to ye bina copies wale har test ko paas karta hai. Ise Example 1 par chalao. `i = 4`: kya `a[4] = 2 > a[5] = 2`? Nahi. To loop turant ruk jaata hai, aur index 4 pivot ban jaata hai. Ab hume uske daayen 2 se bada code chahiye, par wahan sirf doosra 2 hai. 2nd loop kaise likha hai uske hisaab se code ya to pivot ke aage nikal kar use uske baayen ke code se swap kar deta hai, ya pivot ko khud se swap karke 1 code ka suffix reverse karta hai. Hamara Java version 2nd karta hai aur `1 3 5 4 2 2` print karta hai, aaj ki row phir se. **Lekin ye galat jawab deta hai!** Sahi jawab `1 4 2 2 3 5` hai. Agal bagal ke 2 barabar codes chadhaav nahi hain. Wo girte suffix ka hissa hain, to loop ko unhe bhi chhodna chahiye: `a[i] >= a[i + 1]`.

> **Note:** 2 loops aaine jaise comparisons use karte hain. Pivot loop `a[i] >= a[i + 1]` tak chhodta hai, to pivot apne padosi se sakht roop se chhota hai. Successor loop `a[j] <= a[i]` tak chhodta hai, to chuna gaya code pivot se sakht roop se bada hai. Chhodne ki condition me dono "ya barabar" hain. Yahi copies ko safe banata hai.

2nd loop me `<=` isi wajah se maayne rakhta hai. `1 2 2` lo. Pivot index 0 wala 1 hai. Dono 2 bade hain. Agar hum sabse baayen wale 2 se swap karte, to `2 1 2` milta, aur suffix `1 2` ko reverse karke `2 2 1` milta. Par sahi jawab `2 1 2` hai, jo chhota hai. **Sabse daayen wale** bade code se swap suffix ko girta hua rakhta hai, taaki reverse use chadhte order me rakhe.

3rd galti hai swap ke baad sirf suffix ki jagah poori row reverse karna. Example 1 me swap `1 4 5 3 2 2` deta hai, aur sab reverse karne se `2 2 3 5 4 1` milta hai. Row ka aagla hissa, jo humne dhyaan se rakha tha, barbaad ho jaata hai. Sirf pivot ke baad wale hisse ka order badal sakta hai.

> **Note:** Sirf pivot ke baad ka suffix reverse hota hai: index `i + 1` se `n - 1` tak. C++ me ye `reverse(a.begin() + i + 1, a.end())` hai. Wrap wale case me koi pivot nahi, aur tab poori row hi suffix hai, to poori reverse karna sahi hai.

Result agla arrangement kyun hai, sirf koi badi row kyun nahi? Pivot se pehle ki jagahein nahi badli. Pivot sabse kam mumkin maatra me badha, kyunki uski jagah lene wala koi bhi code suffix se aana chahiye, aur humne usse bada sabse chhota code chuna. Aur suffix ab chadhte order me hai, jitna chhota ho sakta hai. Jo row aaj ki se badi par hamari se chhoti ho, use ya to sirf pivot ke daayen kuch badalna padta, jo namumkin hai kyunki purana suffix pehle se apna sabse bada arrangement tha, ya use pivot par chhota code rakhna padta, jo bhi namumkin hai. To hamari row aaj ki ke baad ki 1st row hai.

**C++: `next_permutation`.** Library saare 3 steps 1 call me karti hai. `next_permutation(a.begin(), a.end())` row ko apni jagah agle arrangement me badalta hai aur `true` lautata hai. Agar row aakhri thi, to ye `false` lautata hai aur row ko chadhte order me sorted chhodta hai, jo theek wahi sabse chhota arrangement hai jo hume print karna hai. Ye `<` se compare karta hai, to copies sahi tarah sambhalti hain: ye sirf un arrangements par jaata hai jo alag padhte hain. Reference ye hai:

```cpp
bool moved = next_permutation(a.begin(), a.end());
// print a; if (!moved) print WRAPPED
```

`prev_permutation` bhi hai, jo ulti disha me jaata hai aur pehle arrangement par `false` lautata hai.

**Java: haath se likha, O(n).** Java me `next_permutation` nahi hai, na arrays ke liye na `Collections` me. To reference upar ke 3 steps `int[]` par likhta hai, ek chhote `reverse(a, lo, hi)` helper ke saath. `List` ke liye `Collections.swap` aur `Collections.reverse(list.subList(i + 1, n))` aakhri 2 steps kar dete, par `int[]` par 5 line ka loop simple hai aur 10^5 codes ki boxing se bachata hai.

> **Note:** Yahan Java streams ya permutations ki kisi library ki taraf mat bhaago. Row ko sort ya collect karne wali stream best case me O(n log n) hai aur shuru hone me dheemi, aur permutations banana brute force hai. Haath se likha function lagbhag 15 lines ka hai aur O(n) me chalta hai.

**Python, C aur JavaScript.** Inme se kisi me `next_permutation` nahi hai. Python reference wahi loops likhta hai, aur suffix ko `a[i + 1:] = a[i + 1:][::-1]` se reverse karta hai. `itertools.permutations` jawab nahi hai, kyunki ye saare `n!` orders list karta hai aur copies ko alag maanta hai. C aur JavaScript wahi loops ek chhote `reverse` helper ke saath likhte hain. Codes zyada se zyada 10^6 hain, to JavaScript numbers exact hain.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya pivot loop `a[i] >= a[i + 1]` tak chhodta hai, `>=` ke saath?
- Kya successor loop `a[j] <= a[i]` tak chhodta hai, `<=` ke saath?
- Kya sirf pivot ke baad ka suffix reverse hota hai?
- Wrap wale case me kya row reverse hoti hai (ya C++ me `next_permutation` use sorted chhodta hai) aur kya `WRAPPED` apni line par print hota hai?
- Kya `n = 1` wahi code aur `WRAPPED` deta hai?
- Kya saara output jama karke ek baar print hota hai?

[[code-tabs]]

C++ code row ko `vector<int>` me padhta hai, `next_permutation` ki 1 call karta hai, aur output 1 `string` me banata hai: spaces se alag codes, ek newline, aur `WRAPPED` agar call ne `false` lautaya. Java code `StreamTokenizer` se padhta hai, `int[]` par apna `nextArrangement` call karta hai, aur 1 `print` ke liye output `StringBuilder` me banata hai. Python version codes ko text ki tarah list `out` me rakhta hai aur aakhir me join karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur row ko badalte aur phir likhe jaate dekhte hain.

[[visual:puppet-dry-run]]

1 call `1 3 5 4 2 2` ko `1 4 2 2 3 5` bana deti hai: pivot 3, 4 se swap hota hai, aur suffix `5 3 2 2` reverse hokar `2 2 3 5` banta hai. Phir 6 codes baayen se daayen likhe jaate hain: jagah 1 par 1, jagah 2 par 4, jagah 3 aur 4 par 2, jagah 5 par 3, aur jagah 6 par 5. Call ne `true` lautaya, to koi `WRAPPED` line nahi.

**Time complexity:** O(n). Pivot loop aur successor loop har ek zyada se zyada `n` codes par chalte hain, aur reverse zyada se zyada `n` codes hilaata hai. `next_permutation` andar wahi kaam karta hai. 10^5 codes padhna aur print karna bhi O(n) hai.

**Space complexity:** row ke liye O(n), aur O(1) extra.

Dilchasp baatein:

- **Row ka wo end jo kabhi nahi chadhta, pehle se maxed out hai.** Pehla badlaav uske theek pehle, pivot par, hona chahiye.
- **Swap ke baad bhi suffix girta hai.** Isiliye sort nahi, reverse kaafi hai.
- **Copies ko dono chhodne wali conditions me "ya barabar" chahiye.** Pivot loop me `>=`, successor loop me `<=`.
- **`next_permutation` ka `false` lautana kaam ki baat hai, error nahi.** Ye batata hai ki row wrap hui, aur row ko hamare liye pehle hi sort kar chuka hai.

Humne kaise test kiya:

- Brute force ne, jo har alag arrangement list karta hai, zyada se zyada 8 codes wala har test check kiya.
- Girte suffix ke end me barabar codes wali rows `>=` ki jagah `>` pakadti hain.
- Jin rows ka pivot beech me ya aage hai, wo poori row reverse karna pakadti hain.
- Non-increasing order wali rows, copies ke saath aur bina, wrap aur `WRAPPED` line check karti hain.
- 1 code wali aur saare barabar codes wali rows check karti hain ki 1 arrangement wali row khud par wrap hoti hai.
- Girte order me 10^5 alag codes ki row, aur 20 random codes ki row, arrangements par chalna pakadti hain.

Aam galtiyan:

- Pivot loop me `a[i] > a[i + 1]` likhna, jo copies par toot jaata hai.
- Pivot ko sabse daayen ki jagah sabse baayen wale bade code se swap karna.
- Pivot ke baad ke suffix ki jagah poori row reverse karna.
- Wrap bhool jaana, ya row sort kiye bina `WRAPPED` print karna.
- `itertools.permutations` se permutations list karna, jo bahut dheema hai aur copies ko do baar ginta hai.

Is chapter ke related problems: `all-seating-orders` (`next_permutation` se har arrangement print karna) aur `permutation-filter-count` (chhoti row ke saare arrangements par chalna aur test paas karne wale ginna).

Interview follow-ups:

- **Agar pichhla arrangement chahiye?** Har comparison ulta karo: pivot aakhri `i` hai jiske liye `a[i] > a[i + 1]`, use usse chhote sabse daayen wale code se swap karo, aur suffix reverse karo. C++ me bas `prev_permutation` call karo.
- **Agar `k` steps aage ki row chahiye?** Function ko `k` baar call karna worst case me O(n · k) leta hai. Chhote `k` ke liye ye theek hai; asal me kai calls me `next_permutation` ka average kharch ek chhota constant hai, kyunki pivot aksar end ke paas hota hai.
- **Row wrap hone me kitni shaamein lagengi?** Ye aaj ki row ke baad ke arrangements ki ginti hai. Copies ke saath ye multinomial counts ka sum hai, har jagah ka 1, aur ye bahut bada ho sakta hai, to big numbers ya modulus chahiye.
- **Agar codes numbers ki jagah words hon?** Kuch nahi badalta: 3 steps ko sirf 2 codes compare karne ka tareeka chahiye. C++ me `next_permutation` `vector<string>` par ya seedhe `string` ke letters par kaam karta hai.

**Revision card:** dictionary order me agla arrangement paane ke liye daayen se pivot dhoondho jab tak `a[i] >= a[i + 1]`; agar nahi mila, poori row reverse karo aur wrap batao. Warna pivot ko sabse daayen wale `a[j] > a[i]` se swap karo aur sirf pivot ke baad ka suffix reverse karo. C++ me `next_permutation` ye sab karta hai aur aakhri row sort karke `false` lautata hai. Java, Python, C aur JavaScript ise haath se O(n) me likhte hain.

**Pivot dhoondho, use sabse daayen wale bade code se swap karo, sirf suffix reverse karo: aur dono chhodne wali conditions me "ya barabar" rakho taaki copies safe rahein.**
