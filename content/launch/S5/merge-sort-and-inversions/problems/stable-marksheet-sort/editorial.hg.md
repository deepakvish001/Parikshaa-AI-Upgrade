## Samasya

**`n` students ko kul marks se sort karo, sabse zyada pehle; barabar marks wale students marksheet ka kram rakhte hain. Us kram me naam print karo, phir un students ki ginti jinki position badli.**

```text
Input          Output
5              tarun
meena 72       meena
ravi 65        sana
sana 72        ravi
tarun 90       uday
uday 65        3
```

Tarun (90) pehle aata hai. Meena aur Sana (72) apna kram rakhte hain, aur Ravi aur Uday (65) bhi. Tarun, Meena aur Ravi ki position badli; 3 hile.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhenge, to baad me galtiyan kam hongi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal hai "barabar marks wale students ka kya hota hai?". Jawab, "wo input ka kram rakhte hain", apne aap me ek poori shart hai: yahi tay karti hai ki kaunse sorting algorithms chal sakte hain.

Statement ko uske **key hisson** me todte hain:

- Hum **kul marks, sabse zyada pehle** se sort karte hain: ghatta hua kram.
- **Ties marksheet ka kram rakhte hain.** Ise **stable** sort kehte hain. Ye chhoti baat nahi hai: expected output isi par tika hai.
- Hum **naam** print karte hain, har line me ek, naye kram me.
- Phir **ek line aur**: kitne students ab marksheet se **alag position** par khade hain.
- Hume **apne merge sort** se sort karna hai.

Koi bhi logic se pehle, un functions ka dhaancha likhte hain jinhe hum bharenge:

```cpp
void mergeSortByMarks(vector<int>& order, const vector<int>& marks, int lo, int hi) {
    // sort order[lo..hi] (input positions) so that marks[order[...]] go from high to low
    // equal marks keep their input order
}

int countMoved(const vector<int>& order) {
    // how many p have order[p] != p
}
```

Abhi har line nahi pata. Par ek faisla ho chuka hai: hum naam ya marks khud sort nahi karte. Hum **input positions** ki ek list `order` sort karte hain. Ye chunaav output ka doosra hissa, moved ginti, lagbhag muft bana dega.

### Input ke baare me sawaal

- Kitne students? **`5 · 10^4` tak.**
- Marks kya hain? **`0` se `500` tak ke integers.**
- Kya do students ke same marks ho sakte hain? **Haan, bahut saare.** 50000 students aur sirf 501 mumkin totals ke saath, ties har jagah hain.
- Kya naam alag hain? **Haan, sab.** To output theek batata hai ki kaun kahan khada hai.
- Kya input kisi kram me hai? **Haan: roll-number ke kram me.** "Marksheet ka kram rakho" ka matlab yahi kram hai.

### Tareeke ke baare me sawaal

- Kya library sort use kar sakte hain? **Statement mana karta hai**, aur C++ me to wo galat bhi hota: `std::sort` stable nahi hai. `std::stable_sort` stable hai, aur Python ka `sorted` bhi, par yahan stable sort hum khud likhte hain.
- Kya merge sort stable hai? **Haan, agar tie par merge left run se le.** Hum ise saabit karenge.
- Kya output me sorted marks chahiye? **Nahi**, sirf naam aur ek ginti.

### Stability ke baare me sawaal

- Theek-theek kya same rehna chahiye? **Barabar marks wale har do students ka aapsi kram.** Alag marks wale students aazaadi se hil sakte hain.
- Kya stability result ka marks wala column badalti hai? **Nahi.** Stable aur unstable sort upar se neeche tak same marks dete hain. Fark sirf is me hai ki tied students ke beech har jagah **kaunsa** student khada hai, to naamon ka column alag hota hai.
- Kya "stable" input ki khoobi hai ya algorithm ki? **Algorithm ki.** Ek algorithm ya to har input par stable hai, ya bilkul stable nahi, bhale kuch inputs sahi nikal aayein.

### Output ke baare me sawaal

- Kitni lines? **`n + 1`**: `n` naam, phir ginti.
- Sabse chhoti ginti? **0**, jab marksheet pehle se zyada se kam ki taraf sorted ho.
- Sabse badi ginti? **`n`**, jab har student hile. Akela ek student kabhi iklauta hilne wala nahi ho sakta: agar koi hilta hai, to uski jagah koi aur leta hai, to ginti kabhi theek 1 nahi hoti.

> **Note:** Aakhri baat ek muft sanity check hai. Agar tumhara program kabhi moved ginti 1 print kare, to kuch galat hai, input chahe jo ho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
anu 55, babu 55, chinu 55, dolly 55, emmy 55, faiz 55   ->  same order, 0 moved
```

**Kyun ye example?** Sab tied hain. Stable sort ko kuch nahi chhoona chahiye. Unstable sort inhe ulat-pulat kar sakta hai, aur tab naam galat hote hain bhale marks "sorted" lagein.

```text
kabir 0, laila 12, manu 70, neha 80, ojas 99   ->  ojas, neha, manu, laila, kabir; 4 moved
```

**Kyun ye example?** Marksheet ulti taraf sorted hai, to list palat jaati hai. Beech wala student, Manu, position 3 par rehta hai; baaki chaar hilte hain. Ye dikhata hai ki "hilna" positions ki baat hai, marks ki nahi.

```text
pa 40, pb 40, pc 40, pd 40, pe 90   ->  pe, pa, pb, pc, pd; 5 moved
```

**Kyun ye example?** Aakhir me baitha ek topper sabko ek jagah neeche dhakel deta hai. Saare 5 hilte hain, par sirf ek **upar** gaya. Jo ginti sirf upar gaye students dekhti hai, wo yahan 1 print karti hai, jise upar wala note pehle hi namumkin bata chuka hai.

Pehle sample ko apna main example chunte hain: Meena 72, Ravi 65, Sana 72, Tarun 90, Uday 65. Isme do ties hain (72 aur 65), tied students input me **paas-paas nahi** hain, ek student aakhri se pehle wali jagah se top par koodta hai, aur do students nahi hilte. Ye chhota hai, par samasya ka har niyam isme dikhta hai.

Index 0 se shuru karke input positions likhte hain, jaise code dekhta hai:

```text
position:  0       1      2      3       4
name:      meena   ravi   sana   tarun   uday
marks:     72      65     72     90      65
```

Merit list aisi honi chahiye: Tarun (position 3), phir dono 72 input kram me, Meena (0) aur Sana (2), phir dono 65 input kram me, Ravi (1) aur Uday (4). To sorted `order` hai

```text
order = [3, 0, 2, 1, 4]
```

Ab har merit position `p` jaancho: kya `order[p]` `p` ke barabar hai?

```text
p = 0: order[0] = 3   different   (tarun moved)
p = 1: order[1] = 0   different   (meena moved)
p = 2: order[2] = 2   same        (sana stayed)
p = 3: order[3] = 1   different   (ravi moved)
p = 4: order[4] = 4   same        (uday stayed)
moved = 3
```

Kuch observations:

- **Positions sort karne se dono outputs milte hain.** Naam `names[order[p]]` hain, aur moved ginti `order[p]` ko `p` se milati hai.
- **Tie ka niyam positions ka niyam hai:** barabar marks me chhoti input position pehle aati hai.
- **Hilna aur upar jaana ek baat nahi.** Meena aur Ravi ko zyada marks wale students ne neeche dhakela; wo bhi gine jaate hain.

### Brute force

Ek aasan stable sort **insertion sort** hai. Students par left se right chalo. Har naya student har us student ke aage se left jaata hai jiske marks **strictly kam** hain, aur pehle zyada ya barabar marks wale par ruk jaata hai.

```python
order = list(range(n))
for p in range(1, n):
    s = order[p]
    q = p - 1
    while q >= 0 and marks[order[q]] < marks[s]:
        order[q + 1] = order[q]
        q -= 1
    order[q + 1] = s
```

Ise sample par haath se chalate hain, index 0 se. List positions dikhati hai, marks bracket me:

```text
start:        0(72) 1(65) 2(72) 3(90) 4(65)
insert 1(65): 0(72) is not lower, stop           -> 0 1 2 3 4   (0 shifts)
insert 2(72): passes 1(65), stops at 0(72)       -> 0 2 1 3 4   (1 shift)
insert 3(90): passes 1, 2 and 0                  -> 3 0 2 1 4   (3 shifts)
insert 4(65): 1(65) is equal, stop               -> 3 0 2 1 4   (0 shifts)
```

Result `[3, 0, 2, 1, 4]` hai, sahi jawab, 4 shifts ke baad. Doosri line dekho: Sana (72) Meena (72) ke peeche ruk jaati hai, unke aage nahi jaati, aur aakhri line me Uday (65) Ravi (65) ke peeche rukta hai.

Ye stable kyun hai? Student barabar wale ke saamne ruk jaata hai aur use kabhi paar nahi karta, to do barabar students kabhi apna kram nahi badalte. Strict `<` hi ise sach banata hai: `<=` ke saath student apne se pehle aaye barabar students ke upar se kood jaata.

Ye kitna tez hai? Har student apne se pehle ke sab students ke aage se khisak sakta hai. Random kram me ye lagbhag `n^2 / 4` shifts hain: `n = 5 · 10^4` par lagbhag `6 · 10^8`. C++ me ye seema par hai; Python me minute lagte hain. Agar marksheet kam se zyada ki taraf sorted ho, to ye worst case hai, `n^2 / 2` shifts.

Behtar kya hoga? Complexity ke dabbe kehte hain:

- **`O(n log n)`**: ek achha comparison sort. Merge sort, heap sort aur quick sort sab isi dabbe me hain.
- **`O(n)`**: yahan counting sort se mumkin hai, kyunki marks sirf `0..500` hain (neeche interview follow-up me). Par statement merge sort maangta hai, aur merge sort kisi bhi marks par chalta hai.

Ek jaal: "koi bhi tez sort chalega". **Lekin ye galat jawab hai!** Heap sort aur quick sort tez hain, par **stable nahi** hain. Wo items ko lambi doori par swap karte hain, aur ek lamba swap ek student ko barabar wale ke upar se kooda sakta hai.

Sabse chhote example se dekhte hain. `a 5, b 5, c 9` lo aur **selection sort** se zyada se kam ki taraf sort karo, jo bache hue sabse bade item ko aage swap karta hai:

```text
start:            a 5   b 5   c 9
biggest is c 9:   swap position 0 and position 2
after:            c 9   b 5   a 5
```

Marks sorted hain, par ab `b` `a` se pehle khada hai, jabki `a` pehle aaya tha. Ek lambe swap ne tie ka kram tod diya. Quick sort ka partition kadam bhi aise hi lambe swap karta hai, aur C++ ka `std::sort` quick sort par bana hai (andar heap sort aur insertion sort ke saath), to wo bhi stable nahi hai. Chhote arrays par ye aksar stable dikhta hai, isiliye bug tab tak chhupa rehta hai jab tak kai ties wala bada test na aaye.

Kaunse library sorts stable hain? Jaanna kaam aata hai, bhale yahan hum apna likhte hain. C++ me `std::sort` stable nahi aur `std::stable_sort` stable hai. Java me objects ke array par `Arrays.sort` (ya `Collections.sort`) stable hai, par `int[]` par `Arrays.sort` quick sort use karta hai; seedhe numbers ke liye isse fark nahi padta, kyunki do barabar numbers ko alag nahi pehchana ja sakta, par jab tum positions ko kisi key se sort karte ho, tab fark padta hai. Python me `sorted` aur `list.sort` hamesha stable hain. JavaScript me `Array.prototype.sort` aaj ke saare engines me stable hai.

**Seekh: "marks se sorted" aur "marks se sorted, ties input kram me" alag shartein hain. Jab ties maayne rakhein, stable sort chuno, ya tie ka niyam comparison me daal do.**

### Optimal

Merge sort stable hai agar merge dhyaan se likhein. Lesson ka plan yaad karte hain aur do jagah badalte hain: hum **positions** sort karte hain, aur **zyada se kam** ki taraf.

```text
mergeSortByMarks(order, lo, hi):
    if lo >= hi: return
    mid = (lo + hi) / 2
    mergeSortByMarks(order, lo, mid)
    mergeSortByMarks(order, mid + 1, hi)
    merge: i walks order[lo..mid], j walks order[mid + 1..hi]
        if marks[order[i]] >= marks[order[j]]: take order[i]
        else: take order[j]
    copy the rest, then copy tmp[lo..hi] back to order[lo..hi]
```

Comparison hi iska dil hai. **`>=` zyada marks pehle bhejta hai, aur tie par left run se leta hai.**

Isse sort stable kyun banta hai? Ek invariant se saabit karte hain: **`lo..hi` wali call lautne ke baad, `order[lo..hi]` me wahi positions hain jo pehle thi, marks ke hisaab se zyada se kam sorted, aur barabar marks wali positions badhte kram me.**

- **Base case.** Ek position ki range apne aap aisi hai.
- **Combine.** Bharose se, dono runs me ye khoobi hai. Left run ki har position right run ki har position se chhoti hai, kyunki shuru me `order` `0, 1, ..., n − 1` tha, aur har call sirf apni range ke andar hi kram badalti hai. Ab barabar marks wale do students lo. Agar dono ek hi run me hain, to merge unhe usi kram me leta hai jo us run me pehle se hai, yaani badhta hua. Agar ek left run me aur ek right run me hai, to left wale ki position chhoti hai, aur tie par merge left wale ko pehle leta hai. Har haal me barabar marks badhte position kram me nikalte hain.

Poora proof yahi hai. Dekho `>=` kahan use hua: sirf "har run me ek" wale case me, jo theek wahi case hai jahan galat comparison kram tod deta.

Ab ise apne sample par haath se chalate hain. `marks = [72, 65, 72, 90, 65]`, aur `order` `[0, 1, 2, 3, 4]` se shuru hota hai. Ranges ka tree:

```text
                 0..4
           0..2         3..4
       0..1    2..2   3..3  4..4
    0..0  1..1
```

Merges, neeche se upar:

```text
merge 0..1:  left [0] (72), right [1] (65)
    72 >= 65: take 0;  rest: 1                     -> [0, 1]
merge 0..2:  left [0, 1] (72, 65), right [2] (72)
    72 >= 72: tie, take the left 0
    65 >= 72? no: take 2;  rest: 1                 -> [0, 2, 1]
merge 3..4:  left [3] (90), right [4] (65)
    90 >= 65: take 3;  rest: 4                     -> [3, 4]
merge 0..4:  left [0, 2, 1] (72, 72, 65), right [3, 4] (90, 65)
    72 >= 90? no: take 3
    72 >= 65: take 0
    72 >= 65: take 2
    65 >= 65: tie, take the left 1;  rest: 4       -> [3, 0, 2, 1, 4]
```

Result `[3, 0, 2, 1, 4]` hai, theek wahi kram jo humne haath se likha. Do ties dekho. `0..2` ke merge me Meena (0) aur Sana (2) dono ke 72 hain, aur left wali, Meena, pehle jaati hai. Aakhri merge me Ravi (1) aur Uday (4) dono ke 65 hain, aur left wala, Ravi, pehle jaata hai. Dono ties `>=` ne tay kiye.

Left hisse ke stack frames, taaki calls neeche jaati aur sorted runs upar aate dikhein:

```text
sort(0..4)    waits for sort(0..2)
  sort(0..2)    waits for sort(0..1)
    sort(0..1)    waits for sort(0..0)
      sort(0..0)    base case, one position
    sort(0..1)    now waits for sort(1..1)
      sort(1..1)    base case, one position
    sort(0..1)    merges -> [0, 1]
  sort(0..2)    now waits for sort(2..2)
    sort(2..2)    base case, one position
  sort(0..2)    merges -> [0, 2, 1]
sort(0..4)    now waits for sort(3..4) ...
```

Sort ke baad `countMoved` ek loop hai: har `p` ke liye `order[p]` ko `p` se milao. Ye humne upar haath se kiya aur 3 mila.

Merges ek baar aur chalate hain, doosre sample par, jahan ties bade hain. Input position ke hisaab se marks `[300, 450, 300, 300, 450, 120]` hain, Kiran, Lata, Mohan, Nisha, Om aur Priya ke. Range `0..5` `0..2` aur `3..5` me tootti hai.

```text
merge 0..1:  left [0] (300), right [1] (450)
    300 >= 450? no: take 1;  rest: 0               -> [1, 0]
merge 0..2:  left [1, 0] (450, 300), right [2] (300)
    450 >= 300: take 1
    300 >= 300: tie, take the left 0;  rest: 2     -> [1, 0, 2]
merge 3..4:  left [3] (300), right [4] (450)
    300 >= 450? no: take 4;  rest: 3               -> [4, 3]
merge 3..5:  left [4, 3] (450, 300), right [5] (120)
    take 4, take 3;  rest: 5                       -> [4, 3, 5]
merge 0..5:  left [1, 0, 2] (450, 300, 300), right [4, 3, 5] (450, 300, 120)
    450 >= 450: tie, take the left 1   (lata before om)
    300 >= 450? no: take 4
    300 >= 300: tie, take the left 0   (kiran before nisha)
    300 >= 300: tie, take the left 2   (mohan before nisha)
    left run empty;  rest: 3, 5                    -> [1, 4, 0, 2, 3, 5]
```

**Kyun ye example?** Aakhri merge lagaataar teen ties tay karta hai, aur har baar dono tied students **alag runs** se aate hain: Lata ke saamne Om, Kiran ke saamne Nisha, Mohan ke saamne Nisha. Sirf isi haalat me comparison tie tay karta hai, aur `>=` har baar pehle wale student ke haq me tay karta hai. Jawab `lata, om, kiran, mohan, nisha, priya` expected output hai, aur sirf Priya (position 5) apni jagah par rehti hai: 5 hile.

Ab tak ka recap:

1. Naam nahi, input **positions** sort karo: naam `names[order[p]]` ki tarah print hote hain, aur student theek tab hila jab `order[p] ≠ p`.
2. Comparison `marks[order[i]] >= marks[order[j]]` wala merge sort zyada se kam ki taraf sort karta hai aur ties ko input kram me rakhta hai.
3. Proof: har run ke andar ties pehle se kram me hain, aur runs ke beech left wala hamesha pehle ka hai, to tie par left wala lena hamesha sahi hai.

Ab ek galat raasta jo dekhne layak hai. Learner `>=` ki jagah `>` likhta hai:

```python
if marks[order[i]] > marks[order[j]]:
    take order[i]
else:
    take order[j]
```

Alag marks par kuch nahi badalta. Par tie par `>` jhooth hai, to merge **right** run se leta hai. Ise `0..2` ke merge par chalao: left `[0, 1]`, right `[2]`. Meena (72) ke saamne Sana (72): `72 > 72` jhooth hai, to Sana pehle jaati hai, aur run `[2, 0, 1]` ban jaata hai. Aakhri list Sana ko Meena se pehle print karti hai. Jiska bhi koi tie saathi hai, wo naam galat jagah pahunch sakta hai. **Seekh: stable merge me tie left run ko jaata hai. Badhte kram ke liye wo `<=` hai, ghatte kram ke liye `>=`; dono me `=` left taraf ka hai.**

Doosra galat raasta: lesson ka merge jaisa ka taisa copy karna, `<=` ke saath. Lesson chhote se bade ki taraf sort karta tha, to ye program sabse kam marks pehle print karta hai. Ye stable hai, tez hai, aur is samasya ke liye galat hai. **Seekh: code dobara use karte waqt dekho ki wo kis disha me sort karta hai.**

Teesra galat raasta ginti me hai. Learner sochta hai "hila" ka matlab "upar gaya" aur sirf wo `p` ginta hai jinme `order[p] > p`, yaani jo baad ki position se aaye. Hamare sample me sirf Tarun upar gaya (3 se 0), to ye code 1 print karta hai, aur Meena aur Ravi, jo neeche dhakele gaye, chhoot jaate hain. **Seekh: sawaal ko shabdashah padho. "Position badli" me dono dishayein hain, to jaanch `order[p] != p` hai, `>` ya `<` nahi.**

Barabar marks ka bada block merge kaise sambhaalta hai? Maan lo 16000 students ke 250 hain aur wo dono runs me faile hain. Left run me wo ek block banate hain, badhti positions me; right run me ek aur block, wo bhi badhti positions me. Jab merge unke paas pahunchta hai, wo baar-baar 250 ko 250 se milata hai, aur har baar `>=` left se leta hai, to poora left block pehle nikalta hai, phir right block. Result badhti positions ka ek block hai. Merge ko ye jaanne ki zaroorat nahi ki tie block hai; ek comparison sab sambhaal leta hai.

Poore records ki jagah positions kyun sort karein? Do wajahein. Pehli, ek chhote integer ko milana aur copy karna naam aur number copy karne se sasta hai. Doosri, position hi wo jaankari hai jo moved ginti ko chahiye; agar hum `(name, marks)` pairs sort karte, to purani position phir bhi rakhni padti.

Recursion kitni gehri hai? Har call range ko aadha karti hai: lagbhag `log2(5 · 10^4) ≈ 16` levels, zyada se zyada 17 frames. Har jagah surakshit.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `order` `0, 1, ..., n − 1` se shuru hota hai? Haan; proof ko iski zaroorat hai.
- Kya comparison `marks[order[i]] >= marks[order[j]]` hai, `>=` ke saath? Haan.
- Ek run khaali hone ke baad kya doosre run ka baaki copy karte hain? Haan, dono loops.
- Kya `tmp[lo..hi]` ko `order[lo..hi]` me wapas copy karte hain, aur sirf utna hi? Haan.
- Kya `tmp` sort se pehle ek baar, size `n` ke saath, banta hai? Haan.
- Kya hum `names[order[p]]` print karte hain, `names[p]` nahi? Haan.
- Kya moved jaanch `order[p] != p` hai? Haan.
- Kya output ginti ki apni line par khatam hota hai? Haan, line `n + 1`.
- Kya ek student chalta hai? Sort turant lautta hai, loop `order[0] = 0` paata hai, aur hum naam aur 0 print karte hain. Haan.
- Kya poora output pehle banta hai aur ek baar print hota hai? 50000 naamon ke saath ye Python aur Java me line-line print karne se kahin tez hai.

[[code-tabs]]

Dekho code kitna chhota hai. Asli sochna ek character tha, `>=`, aur ek chunaav, positions sort karna.

> **Note:** C me naam ek fixed array `char names[n][12]` me rakhe jaate hain: 10 akshar, band karne wala `\0`, aur ek faltu byte. `%11s` se padhna kabhi seema ke bahar nahi likh sakta. Kyunki hum positions sort karte hain, naam memory me kabhi hilte hi nahi.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain. Har merge ke baad positions ka sorted run dikhta hai; phir ginti wala loop har us merit position ko mark karta hai jahan alag student hai.

[[visual:stable-marks-dry-run]]

### Time complexity kya hai?

Recursion tree ka har level kul `n` positions merge karta hai, aur lagbhag `log2 n` levels hain. To time complexity **`O(n log n)`** hai: lagbhag `5 · 10^4 · 16 = 8 · 10^5` kadam. Ginti ek aur pass hai, `O(n)`. Insertion sort ko `n^2 / 2 ≈ 1.25 · 10^9` shifts tak chahiye.

```text
n          insertion sort (worst, n^2 / 2)    merge sort (about n log2 n)
1000       500000                              about 10000
10000      5 * 10^7                            about 1.4 * 10^5
50000      1.25 * 10^9                         about 8 * 10^5
```

### Space complexity kya hai?

`O(n)`: `order` list, shared buffer aur naam, plus `O(log n)` stack frames.

### Dilchasp observations

- Stability sirf ties par maayne rakhti hai, aur yahan ties har jagah hain: 50000 students tak ke liye 501 mumkin totals.
- Stable sort se kai keys par kadam-kadam sort kar sakte ho. Pehle doosri key se sort karo, phir main key se stable sort: main key ke ties doosri key ke kram me rehte hain. Roll-number kram ki marksheet pehle se "roll number se sorted" hai, isiliye marks se ek stable sort "marks, phir roll number" deta hai.
- Positions sort karna (ek "index sort") ek aam chaal hai: ye asli data ko nahi chhoota aur batata hai ki sab kahan se aaya.
- Moved ginti kabhi 1 nahi ho sakti. Agar ek student apni jagah chhodta hai, to wo jagah koi aur leta hai, jo bhi hila.
- Merge sort kabhi lamba kood nahi lagata. Item sirf apne run se merged run me jaata hai, aur merge ke andar use sirf strictly behtar marks wale items paar kar sakte hain. Heap sort aur quick sort ek swap me items ko array ke paar bhejte hain, aur wahin stability khoti hai.
- Tie ka niyam hamesha saaf-saaf bhi likha ja sakta hai: `(marks, position)` pairs milao, pehle zyada marks aur phir chhoti position. Tab koi tie bacha hi nahi, aur unstable sort bhi sahi jawab deta hai. Stability wahi idea hai, comparison ki jagah algorithm me bana hua.
- Unstable sorts chhote inputs par aksar stable dikhte hain. Sirf kai ties wale bade tests unhe pakadte hain. Isiliye hamare tests me sirf teen alag totals wale 50000 students hain.

### Aam galtiyan

- C++ me `std::sort` use karna: stable nahi. `std::stable_sort` sahi hota.
- Merge me `>=` ki jagah `>`: ties badal jaate hain.
- Lesson ka `<=`: ghatte ki jagah badhta kram.
- Sirf upar gaye (ya sirf neeche gaye) students ginna.
- `names[order[p]]` ki jagah `names[p]` print karna.
- Insertion sort: stable aur sahi, par `O(n^2)`.
- Har call ke andar naya temp array banana: sahi, par bade `n` par dheema.

Is samasya ki sabse achhi jaanch library ke stable sort ke khilaaf **stress test** hai. Python ka `sorted(range(n), key=lambda s: -marks[s])` stable hai, to ye kisi bhi input ke liye sahi `order` deta hai. Bahut kam alag marks wali chhoti random marksheets banao (taaki kai ties hon), dono chalao, aur milao. `>` wala bug do runs ke beech tie wale pehle hi test par dikh jaata hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek student (0 hile), do students jo badalte hain (2 hile) ya tie hain (0 hile), sabke same marks, pehle se sorted marksheet (0 hile) aur ulti sorted (beech wale ke siwa sab hilte hain), aakhir me topper (sab hilte hain, zyadatar neeche), input me door-door ties, sirf teen totals wale 50000 students jahan `std::sort` ties badal deta hai, aur aise inputs jahan insertion sort ka time khatam ho jaata hai.

### Interview follow-ups

- "Ties input kram ki jagah naam se todne hain?" Tab comparison me do keys hain: pehle marks (zyada pehle), phir naam (alphabetical). Comparison me poora tie niyam ho to koi bhi sahi sort chalta hai, stable ho ya nahi.
- "Marks sirf `0..500` hain. Kya `O(n)` me kar sakte ho?" Haan, counting sort se: gino har mark kitne students ka hai, har mark ka block kahan shuru hota hai nikaalo, phir students ko input kram me rakho. Input kram me rakhna ise stable banata hai. Ye `O(n + 501)` hai.
- "Har student ki rank print karo, barabar marks ek rank baantein?" Sorted list par chalo; rank sirf tab badalti hai jab marks badlein. "1, 2, 2, 4" jaisi ranks me rank un marks wale pehle student ki position hai.
- "Kya bina recursion ke kar sakte ho?" Haan, bottom-up merge sort: width 1, 2, 4, ... ke runs merge karo. Wahi `>=` ise stable rakhta hai, kyunki left run ab bhi pehle wala hai.
- "Sort ke baad kitne student pairs ka aapsi kram badla?" Ye `order` ki positions par inversion count hai, jo merge sort isi merge ke dauraan gin sakta hai.

**Reflection naye idea ko purane se jodta hai: jo merge humne inversions ke liye likha, wo tie par pehle se left run se leta tha, aur wahi chhota chunaav merge sort ko stable banata hai; yahan humne bas `>=` se kram palta aur values ki jagah positions sort ki, to jawab aur moved ginti dono ek hi sort se nikalte hain.**
