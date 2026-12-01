## Samasya

**`n` rods di hain jinki lengths 2·10^9 tak hain. Pata karo ki inme se 3 rods asli triangle banati hain ya nahi. Agar banati hain, to wo triangle print karo jiski sabse lambi side jitni ho sake utni lambi ho, phir beech wali side jitni lambi ho sake, phir sabse chhoti side jitni lambi ho sake.**

```
Input:
7
4 15 6 3 9 30 5

Output:
YES
5 6 9
```

Sort karne par rods 3 4 5 6 9 15 30 hain. 30 wali rod kisi bhi pair ke liye bahut lambi hai: 9 + 15 = 24 bhi wahan tak nahi pahunchta. 15 wali rod sirf 6 + 9 = 15 se theek barabar milti hai, to ye 3 rods flat let jaati hain. 9 wali rod 5 aur 6 ke saath chalti hai, kyunki 5 + 6 = 11, 9 se zyaada hai.

## Samasya samjho

Is chapter me hum har problem 4 steps me solve karte hain: samjho, plan banao, code likho, jaancho. Ye step 1 hai. Abhi koi code nahi likhte. Statement dheere padhte hain, use apne shabdon me dobara kehte hain, aur limits padhte hain.

**Apne shabdon me kaho.** Hamare paas numbers ka ek thaila hai. Hume unme se 3 chunne hain, `x ≤ y ≤ z`, jo ek test paas karein, aur saare paas hone wale chunaavon me se "sabse bada" chahiye, pehle `z` se compare karke, phir `y` se, phir `x` se. Agar kuch bhi paas nahi hota, to hum `NO` kehte hain.

**Test theek-theek kya hai?** School ki geometry kehti hai ki 3 lengths triangle banati hain jab har side baaki 2 sides ke sum se chhoti ho. Ye 3 checks hain: `x + y > z`, `x + z > y` aur `y + z > x`. Lekin jab sides ke naam aise rakhte hain ki `x ≤ y ≤ z`, to aakhri 2 checks muft me sach hain. `x + z > y` sach hai kyunki `z ≥ y` aur `x ≥ 1`. `y + z > x` bhi isi wajah se sach hai. To sirf 1 check bachta hai:

```
x <= y <= z   and   x + y > z
```

Statement ye bhi kehta hai ki area 0 se zyaada hona chahiye. Yahi "strictly" wala shabd hai. Agar `x + y = z`, to 2 chhoti rods lambi rod ke theek upar let jaati hain, band chhaate ki tarah. Wo triangle nahi hai.

> **Note:** Test ko sabse simple roop me dobara kehna asli kaam hai, sajaavat nahi. 3 checks 1 ban gaye, aur wahi 1 check wo line hai jis par hamara poora solution banega.

### Input ke sawaal

- Kitni rods? **`1 ≤ n ≤ 200000`.** To `n` 1 ya 2 bhi ho sakta hai, aur tab jawab pakka `NO` hai. Chhote `n` par hamare loops ko `a[-1]` nahi padhna chahiye.
- Ek rod kitni lambi? **`1 ≤ length ≤ 2·10^9`.** 1 length 32-bit `int` me fit hoti hai, jiski sabse badi value 2147483647 hai. Lekin `x + y` 4·10^9 tak ja sakta hai, aur wo fit nahi hota. Sum ke liye C++ me `long long` aur Java me `long` chahiye.
- Kya lengths repeat ho sakti hain? **Haan.** Same length ki 2 rods phir bhi 2 rods hain. Length 5 ki 3 rods ek badhiya triangle banati hain.

### Output ke sawaal

- Kya print hota hai? **`NO`, ya `YES` aur 3 lengths** sabse chhoti se sabse lambi tak.
- Kya 2 jawab sahi ho sakte hain? **Nahi.** Rule "sabse lamba `z`, phir sabse lamba `y`, phir sabse lamba `x`" 3 lengths ka theek 1 set chunta hai. Same length wali 2 alag rods ek hi printed line deti hain, to farak nahi padta ki hum kaunsi use karein.

Ab pata hai ki karna kya hai. Step 2 ka samay.

## Hal tak pahuncho

Step 2 plan hai. Hum chhote examples haath se solve karte hain, edge cases ki list banate hain, brute force likhte hain, aur ek observation dhoondhte hain jo use tez bana de.

**Example 1:** sample, `4 15 6 3 9 30 5` → `YES` aur `5 6 9`.

**Kyun ye example?** Isme ek rod hai jo bahut zyaada lambi hai (30), 3 rods ka ek set hai jo theek flat let jaata hai (6, 9, 15), aur uske baad hi ek asli triangle hai. Agar hamara idea "zyaada" aur "kam se kam" me laaparwaah hai, to ye example pakad leta hai.

**Example 2:** `8 1 5 2 3` → `NO`.

**Kyun ye example?** Har rod apne neeche ki 2 rods ke sum ke barabar hai: 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8. Ye wo numbers hain jahan har rod "bas fail" hoti hai, to koi triangle hai hi nahi. Achha plan wo case bhi jhel le jahan jawab `NO` hai.

**Example 3:** `2000000000 1500000000 1600000000` → `YES` aur `1500000000 1600000000 2000000000`.

**Kyun ye example?** Har length `int` me fit hoti hai, lekin 1500000000 + 1600000000 = 3100000000 fit nahi hota. Ye check karta hai ki humne step 1 theek se kiya aur limits padhi.

**Limits se edge cases.** Inhe abhi likh lena baad me samay bachata hai:

- `n = 1` ya `n = 2`: 3 rods hain hi nahi, to `NO`.
- 3 rods jo flat let jaati hain, jaise `1 2 3`: `NO`.
- Saari rods barabar, jaise length 5 ki 6 rods: `YES 5 5 5`.
- Sabse lambi 2 rods same length ki, jaise upar `10 10`.
- Bahut patla triangle, jaise `2 1999999999 2000000000`: 2 + 1999999999 = 2000000001, 2000000000 se bas 1 zyaada hai.
- Sabse badi lengths, jahan 2 ka koi bhi sum 2147483647 se aage jaata hai.

### Brute force

Pehla plan wo hona chahiye jis par hume pakka bharosa ho. Har 3 rods ka set try karo. 3 lengths ko sort karo, `x + y > z` test karo, aur paas hone wala sabse achha set rakho, pehle `z` se, phir `y` se, phir `x` se compare karke.

```
best = none
for each i < j < k:
    x, y, z = the 3 lengths a[i], a[j], a[k] in sorted order
    if x + y > z and (z, y, x) is bigger than best:
        best = (x, y, z)
print NO if best is none, else YES and best
```

Ye pakka sahi hai, kyunki ye har mumkin chunaav dekhta hai. Kitna tez hai? 3 ke lagbhag `n^3 / 6` sets hain. `n = 200000` ke liye ye lagbhag 1.3·10^15 sets hain. Computer ek second me lagbhag 10^8 se 10^9 simple steps karta hai, to isme hafte lagenge. Brute force hamara checker hai, hamara jawab nahi.

> **Note:** Brute force likhna samay ki barbaadi nahi hai. Isse hume ek program milta hai jo pakka sahi hai, aur step 4 me hum isse tez program ko hazaaron chhote random inputs par test karenge.

### Optimal

Hume ek observation chahiye. Pehle rods ko sort karte hain, taaki `a[0] ≤ a[1] ≤ ... ≤ a[n - 1]`, aur ek chhota sawaal poochte hain.

**Observation 1: sabse lambi side fix karo.** Maan lo hamare triangle ki sabse lambi side position `i` wali rod hai. Baaki 2 rods kaunsi lein? Wo `i` se neeche ki positions se aani chahiye, aur hume `x + y` jitna ho sake utna bada chahiye, taaki test `x + y > a[i]` ka sabse achha mauka ho. `i` se neeche ki 2 sabse badi rods `a[i - 1]` aur `a[i - 2]` hain. Agar ye bhi fail hoti hain, to `i` se neeche ka har doosra pair chhota ya barabar sum deta hai aur wo bhi fail hota hai.

To fix sabse lambi side ke liye sirf 1 test maayne rakhta hai: `a[i - 2] + a[i - 1] > a[i]`.

**Observation 2: wahi 2 rods best chunaav bhi hain.** Hume koi bhi triangle nahi chahiye; sabse bada chahiye. Jab `z = a[i]` fix hai, to sabse badi mumkin beech wali side `a[i - 1]` hai, aur phir sabse badi mumkin chhoti side `a[i - 2]` hai. Ye theek wahi 2 rods hain jo observation 1 me thi. To agar test `i` par paas hota hai, to sabse lambi side `a[i]` wala best triangle `a[i - 2], a[i - 1], a[i]` hai.

**Observation 3: upar se neeche chalo.** Hume `z` jitna lamba ho sake chahiye. To pehle `i = n - 1` try karo, phir `i = n - 2`, aur aise hi `i = 2` tak neeche. Pehla `i` jahan test paas hota hai sabse bada `z` deta hai, aur observation 2 kehta hai ki uske saathi pehle se best hain. Agar koi `i` paas nahi hota, to kahin bhi triangle nahi hai, kyunki observation 1 ke hisaab se sabse lambi side `a[i]` wala har triangle `i` par test ko paas karwa deta.

```
sort a
for i from n - 1 down to 2:
    if a[i - 2] + a[i - 1] > a[i]:
        print YES and a[i - 2], a[i - 1], a[i]
        stop
print NO
```

Chalo ise Example 1 par chalate hain. Sorted: 3 4 5 6 9 15 30. `i = 6` par: 9 + 15 = 24, 30 se zyaada nahi. `i = 5` par: 6 + 9 = 15, 15 se zyaada nahi. `i = 4` par: 5 + 6 = 11, 9 se zyaada. Jawab: `5 6 9`. Match karta hai.

Example 2 par, sorted 1 2 3 5 8: 3 + 5 = 8, 2 + 3 = 5, 1 + 2 = 3. Teeno 3 tests theek 0 se fail hote hain, to jawab `NO` hai.

**Walk se aaya `NO` safe kyun hai?** Chalo ise prove karte hain, kyunki "2 examples par chal gaya" proof nahi hai. Maan lo koi triangle hai, jiski sides sorted array me positions `p < q < r` par hain. Tab `a[p] + a[q] > a[r]`. `r` ke theek neeche ki 2 positions `r - 1` aur `r - 2` hain, aur unme `r` se neeche ki 2 sabse badi rods hain. To `a[r - 2] ≥ a[p]` aur `a[r - 1] ≥ a[q]`, jisse `a[r - 2] + a[r - 1] ≥ a[p] + a[q] > a[r]` milta hai. Walk position `r` ko test karta hai, to walk ko triangle mil jaata. Doosre shabdon me, agar walk ko kuch nahi milta, to dhoondhne ko kuch tha hi nahi.

**Pehli success hi best jawab kyun hai?** Walk `z` values ko sabse badi se sabse chhoti tak dekhta hai. Jo pehla `i` paas hota hai uska `z` kisi bhi triangle me sabse bada hai, isi proof se: position `r > i` par badi sabse lambi side wala triangle `r` par test ko paas karwa deta, aur walk ne `r` pehle dekha. `z` fix hone par `a[i - 1]` aur `a[i - 2]` sabse bade mumkin `y` aur `x` hain. Agar 2 rods ki length same hai, to farak nahi padta ki unme se kise `z` kahein: printed numbers same hain.

Sort ki keemat O(n log n) hai, aur walk O(n) hai. `n = 200000` ke liye ye kuch million steps hain.

Ab lalchaane wale galat mod. Har ek jaldi padhne par theek lagta hai.

**Galat mod 1: "zyaada" ki jagah "kam se kam".** `a[i - 2] + a[i - 1] >= a[i]` likhna aasaan hai. **Lekin ye galat jawab deta hai!** Example 1 par `i = 5` wala test 6 + 9 >= 15 ban jaata hai, jo sach hai, to ye `YES 6 9 15` print karta hai. Ye 3 rods flat let jaati hain. Example 2 par ye `NO` ki jagah `YES 3 5 8` print karta hai. Fix strict `>` hai, seedha step 1 ke dobara kahe hue test se.

**Galat mod 2: `int` sum.** Har length `int` me fit hoti hai, to `int a[n]` safe lagta hai. Lekin tab `a[i - 2] + a[i - 1]` bhi `int` me compute hota hai. Example 3 par 1500000000 + 1600000000 = 3100000000, 2147483647 se aage hai. Java me sum wrap hokar -1194967296 ban jaata hai, test kehta hai "2000000000 se zyaada nahi", aur program `NO` print karta hai. C++ me signed `int` overflow undefined behaviour hai, jo aur bhi bura hai: compiler maan sakta hai ki ye kabhi hota hi nahi. Fix C++ me `long long` aur Java me `long` hai, array ke liye ya kam se kam sum ke liye.

**Galat mod 3: brute force, C++ me.** Koi ummeed kar sakta hai ki 3 nested loops ke liye C++ kaafi tez hai. `n = 200000` ke liye nahi hai, lagbhag ek million guna se. Verdict Time Limit Exceeded hai.

> **Note:** Teeno 3 galat mod step 1 ya step 2 me dikh rahe the: statement me "strictly" shabd, `int` range ke bagal me limit 2·10^9, aur ginti `n^3 / 6`. Limits padhna sabse sasta bug fix hai.

**C++.** `vector<long long>` me padho, `sort` call karo, aur `i` ko `n - 1` se 2 tak neeche chalao. `n < 3` hone par loop chalta hi nahi, to `NO` apne aap aata hai.

**Java.** `BufferedReader` aur `StringTokenizer` se `long[]` me padho, aur `Arrays.sort` call karo. `long[]` ke liye ye numbers ko hi sort karta hai, jo tez hai. Phir wahi walk.

**Python.** `sorted(map(int, ...))` aur wahi walk. Python integers kabhi overflow nahi hote, to galat mod 2 wahan ho hi nahi sakta.

**JavaScript.** Har sum zyaada se zyaada 4·10^9 hai, 2^53 se bahut neeche, to plain numbers exact hain. Lekin bina comparator ke `array.sort()` text ki tarah sort karta hai: "10" "9" se pehle aata hai. `Float64Array` use karo, jiska `sort` numbers compare karta hai.

## Code likho

Step 3 code hai. Pseudocode pehle se hai, to bas use translate karna hai. Type karne se pehle checks ki chhoti list:

- Kya sum 64-bit type (`long long`, `long`) me ho raha hai?
- Kya test strict hai: `>` aur `>=` nahi?
- Kya loop `i = n - 1` se shuru hokar `i = 2` par rukta hai, taaki `a[i - 2]` kabhi array ke bahar na ho?
- Kya pehli success par rukte hain, aur 3 lengths sabse chhoti se sabse lambi tak print karte hain?
- Kya `n < 3` array ko chhue bina `NO` print karta hai?

[[code-tabs]]

Teeno 3 references logic ki wahi 4 lines hain. C++ rods ko `long long` me rakhta hai, Java `long` me, aur Python ko kuch khaas nahi chahiye. Har program pehle poora output banata hai aur use ek hi baar print karta hai.

## Jaancho aur seekho

Step 4 jaanch hai. Pehle samples, phir step 2 ke edge cases, phir brute force ke khilaaf stress test.

Chalo 8 rods par walk dekhte hain jahan jawab gehraai me hai: `18 4 47 2 29 7 11 3`.

[[visual:rods-dry-run]]

Sort karne par rods 2 3 4 7 11 18 29 47 hain. Ye aise banayi gayi hain ki 7 se upar tak har rod apne neeche ki 2 rods ka sum hai. `i = 7` par: 18 + 29 = 47, flat. `i = 6` par: 11 + 18 = 29, flat. `i = 5` par: 7 + 11 = 18, flat. `i = 4` par: 4 + 7 = 11, flat. `i = 3` par: 3 + 4 = 7, flat. `i = 2` par: 2 + 3 = 5, 4 se zyaada. Jawab `2 3 4` hai. `>=` wala program bilkul pehle test par ruk kar `18 29 47` print karta.

Ab step 2 ke edge cases, chalane se pehle haath se solve kiye hue:

- Length 7 ki `1` rod: loop kabhi nahi chalta, to `NO`.
- `1 2 3`: 1 + 2 = 3, 3 se zyaada nahi, to `NO`. `>=` wala version `YES` kehta hai.
- `1 1 2 1000000000`: 2 + 1, 10^9 se bahut neeche hai, aur 1 + 1 = 2 flat let jaata hai, to `NO`.
- Length 5 ki 6 rods: 5 + 5 > 5 turant, to `YES 5 5 5`.
- `2000000000 1 1 1999999999 2`: sorted 1 1 2 1999999999 2000000000. Upar, 2 + 1999999999 = 2000000001 > 2000000000, to `YES 2 1999999999 2000000000`. Patla triangle, par asli.
- `1000000000 1000000000 2000000000 2000000000`: upar, 1000000000 + 2000000000 = 3000000000 > 2000000000, to `YES 1000000000 2000000000 2000000000`. `int` me ye sum wrap hokar -1294967296 ban jaata hai, test fail hota hai, agla triple 1000000000 + 1000000000 = 2000000000 flat let jaata hai, aur `int` wala version `NO` print karta hai.

### Ek chhota stress test

Step 2 ka brute force aur hamara tez program bahut saare random chhote inputs par ek jaisa jawab dein. Ek chhoti script ye karti hai:

```
for t in $(seq 1 500); do
  echo "$t 8 small" | python3 gen.py > in.txt
  python3 brute.py < in.txt > want.txt
  ./fast < in.txt > got.txt
  cmp -s want.txt got.txt || { echo "differs on test $t"; cat in.txt; break; }
done
```

1 se 12 tak ki lengths aur 8 rods ke saath, 3 ke flat sets aur repeat hoti lengths baar-baar aati hain, to ye loop `>=` bug ya galat tie order kuch hi koshishon me pakad leta hai. Jab ye kuch print nahi karta, to dono 2 programs 500 baar sahmat hue.

> **Note:** Stress test utna hi achha hai jitne uske inputs. Chhoti lengths flat triples aur ties ko aam bana deti hain. 3 se 8 jaisa chhota `n` har failure ko haath se padhna aasaan bana deta hai.

**Time complexity:** sort ke liye O(n log n), phir walk ke liye O(n).

**Space complexity:** rods ke liye O(n).

Dilchasp observations:

- **Jawab ka 1 hissa fix karna** (yahan sabse lambi side) ne 3 rods ki khoj ko 1 position ki khoj bana diya. Ye trick bahut problems me kaam karti hai.
- **Sort ne best saathiyon ko padosi bana diya.** Sort ke baad "`z` se neeche ki 2 sabse badi rods" bas uske theek pehle ki 2 positions hain.
- **Agar koi padosi triple nahi chalta, to kuch nahi chalta.** Isiliye walk ka `NO` asli `NO` hai, andaaza nahi.

Humne kaise test kiya:

- Brute force ne har sample, edge aur chhota random test check kiya.
- 1 2 3 5 8 ki tarah badhti rods har upar wale triple ko flat bana deti hain; ye `>=` ko pakadti hain aur jawab ko bahut neeche dhakel deti hain.
- 2·10^9 ke paas ki lengths har sum ko 2147483647 se aage le jaati hain; ye `int` sum ko pakadti hain.
- 200000 rods 3 nested loops ko pakadti hain.

Aam galtiyan:

- Teeno 3 triangle checks test karna par unme se 1 me `>=` likh dena.
- 2 `int` lengths jodkar wrap hua sum compare karna.
- 3 lengths galat order me print karna, ya upar ki jagah neeche se mila pehla triangle print karna.
- `n < 3` par `a[i - 2]` padhna.

Is chapter ki related problems: `handshake-count` (loop ki jagah formula se pairs ginna) aur `second-best-score` (ek aur "sort ya scan karo, aur pehle limits padho" problem).

Interview follow-ups:

- **Agar sabse bada perimeter wala triangle chahiye to?** Jawab wahi hai. Upar se pehle paas hone wale `i` ka `z` sabse bada hai, aur uske saathi sabse bade mumkin hain, to kisi doosre triangle ka sum bada nahi hai.
- **Agar sirf YES ya NO chahiye aur O(1) extra memory use karni hai to?** In place sort karo aur walk karo; walk ko khud koi extra memory nahi chahiye.
- **Agar lengths 10^18 tak ho sakti hain to?** Tab `x + y` 2·10^18 tak ja sakta hai, jo abhi bhi 9.22·10^18 se neeche hai, to `long long` abhi bhi chalta hai.

**Revision card:** rods sort karo, `i` ko upar se chalao, aur pehla `a[i - 2], a[i - 1], a[i]` print karo jisme `a[i - 2] + a[i - 1] > a[i]` ho; warna `NO`. `z` ke theek neeche ki 2 rods uske best saathi hain. Strict `>` aur 64-bit sum use karo.

**Test ko dobara kaho, sabse lambi side fix karo, aur uske neeche ke 2 padosi sab kuch tay kar dete hain.**
