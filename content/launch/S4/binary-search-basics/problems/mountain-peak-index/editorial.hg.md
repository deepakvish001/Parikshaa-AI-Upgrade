## Samasya

**Ek road ki oonchaiyaan `h[1..n]` di hain jo ek top tak strictly chadhti hai aur phir strictly utarti hai (koi bhi hissa khaali ho sakta hai). Top marker ka number print karo.**

```
Input:
10
610 680 745 790 820 835 812 760 700 655

Output:
6
```

Marker 1 se marker 6 tak har kadam upar jaata hai: 610, 680, 745, 790, 820, 835. Marker 6 se marker 10 tak har kadam neeche jaata hai: 812, 760, 700, 655. Sabse ooncha point marker 6 hai, 835 ke saath.

## Samasya samjho

Turant code par mat koodo. Pehle jo shape diya gaya hai use saaf samajh lete hain, kyunki shape hi poori problem hai.

Markers **1 se `n` tak** numbered hain. Road kisi marker `t`, top, tak **strictly upar** jaati hai, aur phir marker `n` tak **strictly neeche**. "Strictly" ka matlab koi flat kadam nahi: 2 padosi markers ki oonchai kabhi same nahi hoti. Hamein `t` print karna hai.

Wo details jo output tay karti hain:

- **Chadhne wala hissa khaali ho sakta hai.** Tab road top se shuru hoti hai, aur jawab 1 hai.
- **Utarne wala hissa khaali ho sakta hai.** Tab road top par khatam hoti hai, aur jawab `n` hai.
- **Dono khaali ho sakte hain.** `n = 1` par akela marker hi top hai.
- **Shape ki guarantee hai.** Hamein use kabhi check nahi karna, na 2 tops wali road sambhalni hai.
- **Hum marker number print karte hain, oonchai nahi.** Aur number 1-based hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read h[1..n] -> find the marker where the road stops rising -> print its number
```

### Input ke baare me sawaal

- Kitne markers? **1 se 5 · 10^4 tak.**
- Kitni oonchai? **0 se 10^9 millimetres tak.** Har oonchai 32-bit `int` me aati hai.
- Kya 2 padosi barabar ho sakte hain? **Nahi.** Har kadam strictly upar ya strictly neeche hai.
- Kya road ke 2 top ho sakte hain? **Nahi.** Wo ek baar chadhti hai aur ek baar utarti hai.

### Output ke baare me sawaal

- Kya hamesha top hota hai? **Haan.** 1 marker bhi top hai.
- Kya 2 jawab ho sakte hain? **Nahi.** Sirf 1 marker apne dono padosiyon se ooncha hai.
- Agar top kisi sire par ho to? **Tab jawab 1 ya `n` hai.** Ye normal jawab hain, special nahi.

Aakhri jawab wahi hai jo learners bhool jaate hain. Poore editorial me 2 siron ko dhyaan me rakho.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** oonchaiyaan `610 680 745 790 820 835 812 760 700 655` → `6`.

**Kyun ye example?** Ye aam pahaad hai, beech me top aur dono taraf itni lambi ki pattern dikhe. Yahi neeche hamara dry run bhi hai.

**Example 2:** oonchaiyaan `100 200 300 400` → `4`.

**Kyun ye example?** Utarne wala hissa khaali hai. Top **aakhri** marker hai, jiska koi daayein padosi nahi. Jo hal maanta hai ki top ke 2 padosi hain, wo yahan fail hota hai.

**Example 3:** oonchaiyaan `950 900 870 640 10` → `1`.

**Kyun ye example?** Chadhne wala hissa khaali hai. Top **pehla** marker hai. Example 2 ke saath ye search ke dono sire check karta hai.

Example 1 par marker 1 se shuru karte hain aur tab tak chalte hain jab tak road chadhna band na kare:

- Marker 1 se 2: 610 se 680, upar.
- Marker 2 se 3: 680 se 745, upar.
- Marker 3 se 4: 745 se 790, upar.
- Marker 4 se 5: 790 se 820, upar.
- Marker 5 se 6: 820 se 835, upar.
- Marker 6 se 7: 835 se 812, **neeche. Ruko: top marker 6 hai.**

Ye chalna ek brute force hai. Ab har marker ke neeche likhte hain ki kya road uske theek baad **neeche** jaati hai. Aakhri marker ke baad koi marker nahi; use bhi hum seedha "down" keh dete hain, kyunki wahan road aur oonchi nahi ja sakti.

```
marker i:     1    2    3    4    5    6    7    8    9   10
height h[i]: 610  680  745  790  820  835  812  760  700  655
down after?:  no   no   no   no   no  yes  yes  yes  yes  yes
```

Jawab **2 blocks** banaate hain: pehle sirf "no", phir sirf "yes". Pehla "yes" top hai.

Kya ye is shape ki har road ke liye sach hai? Haan. Top se pehle road chadhti hai, to `t` se pehle ke har marker par `h[i] < h[i + 1]`: "no". Top par aur uske baad road utarti hai, to `t ≤ i < n` ke liye `h[i] > h[i + 1]`: "yes". Aur marker `n` hamare rule se "yes" hai. To sawaal "top kahan hai?" ban jaata hai **"pehla 'yes' kahan hai?"**

Observations:

- **Ek marker aur uske daayein padosi ko 1 baar dekhna batata hai ki top kis taraf hai.** Upar ja rahi hai: top aur daayein hai. Neeche ja rahi hai: top yahin hai ya baayein.
- **Test "`i` ke baad down" false, false, ..., true, true hai.** Jawabon ki aisi list jo theek ek baar false se true par badalti hai, binary search isi ke liye bana hai.
- **Hamein oonchaiyon ka sorted hona kabhi nahi chahiye.** Wo sorted nahi hain: upar jaati hain aur phir neeche. Sorted hai yes/no jawabon ki list.
- **Siron ko kisi special case ki zaroorat nahi** agar hum marker `n` ko "down" kahein. Tab Example 2 ke jawab no, no, no, yes hain, aur pehla "yes" 4 hai.

> **Note:** Binary search ko values ki sorted list nahi chahiye. Use index ke baare me ek yes/no sawaal chahiye jiske jawab "no, no, ..., yes, yes" chalein (ya ulta). Wo sawaal dhoondho, aur search har baar wahi template hai.

### Brute force

Seedha tareeka har oonchai dekhta hai aur sabse oonchi rakhta hai.

```
best = 1
for i = 2 to n:
    if h[i] > h[best]: best = i
print best
```

Ye saaf taur par sahi hai: top sabse ooncha marker hai, aur ye sabse ooncha marker dhoondhta hai. Ye shape ka use bhi nahi karta. Isme `n - 1` comparisons lagte hain, O(n). `n = 5 · 10^4` par ye 5 · 10^4 comparisons hain, jo jaldi hai.

To aur kyun karein? Socho ki har nazar ki keemat kya hai. Yahan oonchaiyaan pehle se input me hain, aur unhe padhna waise bhi O(n) hai. Par socho ki har oonchai ko **naapna** padta: survey instrument ke saath road par ek trip. Tab brute force ko 5 · 10^4 tak trips chahiye, aur neeche wale search ko lagbhag `log2(5 · 10^4) ≈ 16`. Road ka shape ek jaankari hai, aur scan use phenk deta hai. Interviewers yahi sawaal ye dekhne ke liye poochte hain ki kya aap ye notice karte ho.

### Optimal

Hum chapter ke closed template aur ek answer variable se **pehla marker `i` jahan `h[i] > h[i + 1]`** dhoondhte hain.

Hum kaunse markers test kar sakte hain? Test `h[i + 1]` padhta hai, to sirf markers 1 se `n - 1` ka agla marker hai. Marker `n` hamare rule se "down" hai, aur hum use kabhi test nahi karte: hum jawab ko bas wahin se shuru karte hain. Agar 1 se `n - 1` tak koi marker down nahi jaata, to road poori chadhti hai, aur top marker `n` hai.

**Loop invariant**:

- `[lo, hi]` ke markers abhi tay nahi hue hain. `lo` ke baayein ka har marker upar jaata hai, aur `hi` ke daayein ka har marker (`n` tak) "down" hai.
- `ans` ab tak dekha gaya sabse baayein "down" marker hai, aur wo `n` se shuru hota hai.

Hum `lo = 1`, `hi = n - 1` aur `ans = n` se shuru karte hain. Har round beech ka marker `mid = lo + (hi - lo) / 2` dekhta hai:

- Agar `h[mid] > h[mid + 1]`, to `mid` ke baad road neeche jaati hai. To `mid` top par hai ya uske aage, aur top `mid` hai ya uske baayein. Hum `ans = mid` bachate hain aur `hi = mid - 1` se aur baayein dekhte hain.
- Warna `h[mid] < h[mid + 1]`: `mid` ke baad road abhi chadhti hai. To `mid` top nahi hai, aur uske baayein bhi kuch nahi. Hum `lo = mid + 1` karte hain.

Loop tab tak chalta hai jab tak `lo ≤ hi`. Jab wo rukta hai, `ans` pehla "down" marker hai, jo top hai. Hum use print karte hain.

Code par bharosa karne se pehle 1 aur cheez check karni hai: **kya `h[mid + 1]` hamesha asli marker hai?** Loop ke andar `mid ≤ hi ≤ n - 1`, to `mid + 1 ≤ n`. Search kabhi aakhri marker ke paar nahi jhaankta. Theek isi wajah se `hi` `n - 1` se shuru hota hai, `n` se nahi.

Example 1 par chalte hain. Oonchaiyaan `610 680 745 790 820 835 812 760 700 655`.

- `lo = 1`, `hi = 9`, `ans = 10`. `mid = 1 + 8 / 2 = 5`. `h[5] = 820`, `h[6] = 835`: upar. `lo = 6`.
- `lo = 6`, `hi = 9`. `mid = 6 + 3 / 2 = 7`. `h[7] = 812`, `h[8] = 760`: neeche. `ans = 7`, `hi = 6`.
- `lo = 6`, `hi = 6`. `mid = 6`. `h[6] = 835`, `h[7] = 812`: neeche. `ans = 6`, `hi = 5`.
- `lo = 6 > hi = 5`. Loop rukta hai. Hum 6 print karte hain.

3 nazarein, har ek 2 oonchaiyon par. Ab Example 2, `100 200 300 400`:

- `lo = 1`, `hi = 3`, `ans = 4`. `mid = 2`. 200 se 300, upar. `lo = 3`.
- `lo = 3`, `hi = 3`, `mid = 3`. 300 se 400, upar. `lo = 4`.
- `lo = 4 > hi = 3`. `ans` kabhi nahi badla, to hum 4 print karte hain, aur marker 5 kabhi nahi padhte.

Aur Example 3, `950 900 870 640 10`:

- `lo = 1`, `hi = 4`, `ans = 5`. `mid = 2`. 900 se 870, neeche. `ans = 2`, `hi = 1`.
- `lo = 1`, `hi = 1`, `mid = 1`. 950 se 900, neeche. `ans = 1`, `hi = 0`.
- `lo = 1 > hi = 0`. Hum 1 print karte hain.

**Ye sahi kyun hai?** Test "`i` ke baad down" top se pehle ke har marker ke liye false hai aur top aur uske baad ke har marker ke liye true. Jab `mid` true hai, uske daayein ka har marker bhi true hai, to `hi = mid - 1` aisa kuch nahi hataata jo pehla true ho sake, aur `mid` khud `ans` me bach jaata hai. Jab `mid` false hai, uske baayein ka har marker bhi false hai, to `lo = mid + 1` sirf false markers hataata hai. Har round kam se kam 1 marker hataata hai, to loop khatam hota hai. Aakhir me `ans` wo aakhri `mid` hai jisne `hi` ko hilaya, jo 1 se `n - 1` me pehla true marker hai; agar `hi` kabhi nahi hila, to koi nahi hai, aur `ans = n` top hai.

Ab lalchaane wale galat mod.

Pehla hai **`hi = n`**, "har marker search karo" ki aadat. Ye sahi lagta hai, kyunki top marker `n` ho sakta hai. Example 1 par ye 6 bhi print karta hai. **Par ye program tod deta hai!** Example 2 par search har baar daayein jaata hai, `mid = 4` tak pahunchta hai, aur `h[5]` padhta hai, jo maujood nahi. Java me ye `ArrayIndexOutOfBoundsException` hai; C++ me ye array ke aage jo bhi pada hai wo padhta hai. Seekh: jab test `mid + 1` dekhta hai, to `mid` ki range ko 1 pehle rukna hoga, aur aakhri marker `ans` ki shuruaati value se cover hota hai.

Doosra galat mod hai **`ans = -1`**, "x dhoondho" template se copy kiya hua, jahan -1 ka matlab "nahi mila" hai. Yahan top hamesha hai, aur "koi marker down nahi jaata" ka ek matlab hai: road poori chadhti hai. Example 2 par loop `ans` kabhi nahi badalta, aur program -1 print karta hai. Yahi soch sirf andar ke markers, 2 se `n - 1`, search karne tak le jaati hai, kyunki "top apne dono padosiyon se ooncha hai". Statement kehta hai ki koi bhi taraf khaali ho sakti hai, to top kisi sire par ho sakta hai. Seekh: `ans` ki default value wahi jawab hai jab test kabhi true na ho, to socho ki us case ka matlab kya hai.

Teesra galat mod hai "down" taraf **`hi = mid`**, `mid` ko `ans` ki jagah range me rakhne ke liye. Ye half-open roop ka update hai, aur `lo ≤ hi` loop me iski jagah nahi. Example 1 phir dekho: `mid = 7` ke baad range `[6, 7]` hai; `mid = 6` neeche jaata hai aur `hi = mid = 6`; ab `lo = hi = 6`, `mid = 6` phir neeche jaata hai, aur phir `hi = 6`. Kuch nahi badalta, aur **loop hamesha chalta rehta hai**. Judge par ye time limit hai, pehle sample par bhi. Seekh: closed roop me dono taraf `mid` ke aage badhna hoga.

> **Note:** Kisi bhi binary search ka ek jaldi test: theek 1 element aur theek 2 elements ki range aazmao, har jawab ke saath ek baar. Agar koi branch `lo` aur `hi` ko waisa hi chhod de, to loop hamesha chal sakta hai. Closed roop me safe updates `hi = mid - 1` aur `lo = mid + 1` hain, aur `ans = mid` candidate ko bachata hai.

Ek chautha idea bhi hai jo galat nahi par bhadda hai: har `mid` par **dono** padosi check karo, `h[mid - 1] < h[mid] > h[mid + 1]`, aur jab ye sach ho to ruk jao. Ye kaam karta hai, par ab `mid - 1` aur `mid + 1` dono siron se gir sakte hain, aur aapko 2 extra special cases chahiye. Sirf daayein dekhna, `ans` ko `n` se shuru karke, kisi ki zaroorat nahi rakhta.

> **Note:** Aapko half-open roop bhi mil sakta hai: `lo = 1`, `hi = n`, `while (lo < hi)`, "down" par `hi = mid`, "up" par `lo = mid + 1`, aur `lo` print karo. Wahan `mid < hi` `h[mid + 1]` ko safe rakhta hai. Ye wahi top dhoondhta hai; bas uska `hi = mid` closed loop me mat milao.

**C++: pehla marker jahan road neeche jaati hai.**

```cpp
int lo = 1, hi = n - 1, ans = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (h[mid] > h[mid + 1]) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
cout << ans << "\n";
```

Vector `h` me `n + 1` box hain, `h[0]` unused, to `mid + 1 ≤ n` ke saath `h[mid + 1]` hamesha uske andar hai. `n = 1` par `hi = 0`, loop kabhi nahi chalta, aur `ans = 1` print hota hai.

**Java: wahi search.**

```java
int lo = 1, hi = n - 1, ans = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (h[mid] > h[mid + 1]) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
System.out.println(ans);
```

`else` branch `h[mid] < h[mid + 1]` ko cover karti hai. Ye barabar oonchaiyon ko bhi cover karti, par statement vaada karta hai ki wo kabhi nahi hoti, to code ko teesre case ki zaroorat nahi.

## Code likho

Search chhota hai, to saara risk details me hai. Pehle sanity checks:

- Kya `hi` `n - 1` se shuru hota hai, taaki `h[mid + 1]` hamesha asli marker ho?
- Kya `ans` `n` se shuru hota hai, taaki aakhri marker par top print ho?
- Kya `lo` 1 se shuru hota hai, taaki pehle marker par top mil jaaye?
- "Down" par kya `ans = mid` aur phir `hi = mid - 1` hai?
- "Up" par kya `lo = mid + 1` hai, taaki range hamesha chhoti ho?
- Kya hum marker number `ans` print karte hain, oonchai `h[ans]` nahi?

[[code-tabs]]

Saare 5 programs oonchaiyon ko 1-based array me rakhte hain aur test `h[mid] > h[mid + 1]` par wahi search chalaate hain. C++, Java aur C 64-bit storage use karte hain, jo oonchaiyon ki zaroorat se zyada hai par kuch kharch nahi karta. JavaScript numbers yahan har oonchai ke liye exact hain. Java input `In` reader se padhta hai, kyunki 5 · 10^4 numbers par `Scanner` dheema hai.

## Jaancho aur seekho

Example 1 par code chalaate hain aur range `[lo, hi]` ko marker 6 par simatte dekhte hain.

[[visual:ghat-top-dry-run]]

Marker 5 par pehli nazar road ko abhi chadhte dekhti hai, to baayein aadha hata diya jaata hai. Agli 2 nazarein markers 7 aur 6 par road ko utarte dekhti hain; har ek `ans = mid` bachati hai aur `hi` ko uske baayein kheench leti hai. Range `ans = 6` ke saath band hoti hai.

**Time complexity:** search ke liye O(log n), `n = 5 · 10^4` par lagbhag 16 nazarein. Input padhna O(n) hai, to poora program O(n) hai, scan jitna hi order. Badalta ye hai ki hum kitni oonchaiyan **dekhte** hain: saare 5 · 10^4 markers ki jagah lagbhag 16 jodiyaan.

**Space complexity:** oonchaiyan rakhne ke liye O(n), aur search ke liye 3 extra variables.

Dilchasp observations:

- **Values sorted nahi hain, par ek sawaal ke jawab sorted hain.** "`i` ke baad down?" no, no, ..., yes, yes chalta hai. Binary search ke liye itna kaafi hai.
- **1 padosi kaafi hai.** `mid` ko `mid + 1` se compare karna top ki taraf batata hai. `mid - 1` ki kabhi zaroorat nahi.
- **`hi = n - 1` hi `h[mid + 1]` ko safe banata hai.** Aakhri marker kabhi test nahi hota; wo `ans` ki shuruaati value hai.
- **Sire aam jawab hain.** `lo = 1` marker 1 par top ko cover karta hai, aur `ans = n` marker `n` par top ko, bina kisi `if` ke.
- **"`mid` ko `ans` me bachao, phir dono taraf uske aage badho"** wo jodi hai jo na jawab khoti hai na hamesha loop karti hai.

Humne ise kaise test kiya:

- Brute force, sabse ooncha marker rakhte hue, ne har chhota test check kiya.
- Har wo test jiska search aise marker par khatam ho jahan road neeche jaati hai, `hi = mid` ko hamesha loop karwata hai, pehle sample se hi.
- Jin tests me road sirf chadhti hai, `n = 2` se `n = 5 · 10^4` tak, wo `hi = n` se `h[n + 1]` padhwaate hain aur `ans = -1` se -1 print karwaate hain.
- Jin tests me top marker 1, marker 2, marker `n - 1` ya marker `n` hai, `n = 1` aur `n = 2` samet, wo range ke dono sire check karte hain.
- Jin tests me har kadam 1 millimetre hai, aur jin me top apne padosiyon se sirf 1 ooncha hai, wo check karte hain ki comparison dono taraf strict hai.
- `n = 5 · 10^4` aur 10^9 ke paas oonchaiyon wale bade tests limits check karte hain.

Aam galtiyan:

- `ans = mid` bhoolna, to jab `mid` hi top ho tab top kho jaata hai.
- `while (lo <= hi)` ke andar `hi = mid` likhna aur hamesha loop karna.
- `ans` ko `n` ki jagah -1 se shuru karna, ya range ko `[2, n - 1]` se kyunki "top ke 2 padosi hote hain".
- `hi` ko `n` se shuru karna, to `mid` `n` ho sakta hai aur `h[n + 1]` padha jaata hai.
- `ans`, marker, ki jagah `h[ans]`, oonchai, print karna.
- 0-based index print karna.

Is chapter ke related problems: `first-faulty-bulb-batch` (G aur B ki string par wahi "pehla yes" search), `roll-matches-seat` (`a[i] - i` par search, `mid` par nikaali ek aur quantity), `missing-roll-in-sequence` (is par search ki kya `a[i]` abhi apne expected number ke barabar hai) aur `rotated-shelf-search` (ek aur list jo sorted nahi, par jiske 2 sorted hisse hain).

Interview follow-ups:

- **Agar road ke kai top hon, aur koi bhi print kar sakte ho to?** Wahi search phir bhi kaam karta hai: jis marker ke baad road neeche jaati hai uske paas ya baayein hamesha ek top hai, aur jis marker ke baad road upar jaati hai uske daayein ek. Aap O(log n) me ek local top dhoondh lete ho.
- **Agar padosi barabar ho sakte hon to?** Tab flat kadam top ki taraf ke baare me kuch nahi batata, aur sabse bure case me koi search har marker dekhne se behtar nahi. Ek flat road socho jisme kahin 1 ubhaar ho.
- **Agar pahaad par koi di hui oonchai `x` dhoondhni ho to?** Pehle top dhoondho, phir chadhne wale hisse me `x` ko normal binary search se dhoondho, aur utarne wale hisse me ulte comparisons ke saath. 3 searches, O(log n).
- **Ghaati ke sabse neeche point ka kya, aisi road jo utarti hai aur phir chadhti hai?** Test ulat kar wahi search: pehla marker jahan road upar jaati hai.
- **Kya ternary search ye kar sakta hai?** Haan, ternary search bhi strict pahaad ka top dhoondhta hai. Par har round ko 2 nazarein chahiye aur wo range ka sirf ek tihaai phenkta hai, to wo slope par is binary search se zyada nazarein leta hai.

**Revision card:** test "`i` ke baad down": `h[i] > h[i + 1]`, marker `n` ko down gino; ye top se pehle false aur usse aage true hai; `lo = 1`, `hi = n - 1`, `ans = n`; true par `ans = mid; hi = mid - 1`, false par `lo = mid + 1`; `hi = n - 1` `h[mid + 1]` ko range me rakhta hai; `ans` print karo; O(log n) nazarein.

**Binary search ko sirf aisa sawaal chahiye jiske jawab ek baar badlein: yahan oonchaiyan upar-neeche jaati hain, par "kya is marker ke baad road neeche jaati hai?" sirf no se yes par ek baar badalta hai, aur wahi ek badlaav top hai.**
