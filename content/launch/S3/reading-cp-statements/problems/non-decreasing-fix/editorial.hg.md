## Samasya

**`n` slab heights ki har row ke liye tum sirf slabs ko ooncha kar sakte ho. Wo sabse chhota total raise print karo jo heights ko non-decreasing (ramp) banata hai, aur wo sabse chhota total raise jo unhe strictly increasing (stairs) banata hai.**

```
Input:
3
5
3 1 4 1 5
4
2 2 2 2
3
1 2 3

Output:
5 11
0 6
0 0
```

`3 1 4 1 5` ke liye sabse sasta ramp `3 3 4 4 5` hai (raises 2 aur 3), aur sabse sasti stairs `3 4 5 6 7` hain (raises 3, 1, 5 aur 2). `2 2 2 2` ke liye ramp pehle se theek hai, kyunki barabar padosi allowed hain; stairs ko `2 3 4 5` banna padega.

## Samasya samjho

**Statement padhna.** Ye statement course ke dono versions me jaan-boojhkar English me rakha gaya hai: asli contests English me hote hain, aur neeche ke shabd theek wahi hain jo tumhe wahan milenge. Algorithm ek hi loop hai. Jawab 5 phrases tay karte hain.

Apne shabdon me: hamare paas slabs ki ek row hai. Hum kisi bhi slab par concrete daal kar use ooncha kar sakte hain, par kisi slab ko kabhi neecha nahi kar sakte. Hume 2 alag goals ke liye sabse kam concrete jaanna hai.

Phrases:

- **"can only add concrete ... never cut a slab down".** Har nayi height kam se kam purani height hai. To pehle slab ko kabhi badalna nahi padta: use ooncha karne se baaki ko sirf zyaada chahiye hoga.
- **"non-decreasing".** Har height apne se pehle wali se kam se kam utni hai: `h_1 ≤ h_2 ≤ ... ≤ h_n`. Barabar padosi allowed hain. Naam theek yahi kehta hai: sequence kabhi neeche nahi jaata. Ye waada nahi karta ki wo upar jaata hai.
- **"strictly increasing".** Har height apne se pehle wali se zyaada hai: `h_1 < h_2 < ... < h_n`. Barabar padosi allowed nahi. Kyunki heights poore numbers hain, "zyaada" ka matlab "kam se kam 1 zyaada" hai.
- **"the total number of millimetres ... summed over all slabs".** Kharcha **raises ka sum** hai, chhue gaye slabs ki ginti nahi. 1 slab ko 1000 se ooncha karna 1000 ka hai; 3 slabs me se har ek ko 1 se ooncha karna 3 ka.
- **"`t` rows" aur "`n` ka sum zyaada se zyaada 2 · 10^5 hai".** Kai test cases; har row par 1 pass budget hai.

Akele shabd "increasing" ke baare me chetavni. Kuch kitaabein ise `≤` ke liye use karti hain, kuch `<` ke liye. Isiliye achhe statements ise chhodte hain aur "non-decreasing" ya "strictly increasing" kehte hain. Jab statement me akela "increasing" mile, to samples check karo: 2 barabar padosiyon wala sample batata hai ki kaunsa matlab hai. Is problem me sample 1 ki row 2, `2 2 2 2`, sawaal ka jawab deti hai: uska ramp kharcha 0 hai.

**Order wale shabdon ki chhoti dictionary.** Ye phrases statements me har waqt aate hain, aur har ek ka 1 exact matlab hai:

- **non-decreasing**, "sorted in ascending order": `h_1 ≤ h_2 ≤ ... ≤ h_n`.
- **strictly increasing**: `h_1 < h_2 < ... < h_n`.
- **non-increasing**, "sorted in descending order": `h_1 ≥ h_2 ≥ ... ≥ h_n`.
- **strictly decreasing**: `h_1 > h_2 > ... > h_n`.
- **monotonic**: ya to non-decreasing ya non-increasing.
- **at least `x`** matlab `≥ x`; **at most `x`** aur **no more than `x`** matlab `≤ x`; **more than `x`** matlab `> x`.

Jab inme se 1 shabd padho, use turant symbol me badlo aur symbol apne notes me likho. Code me symbol hi jaata hai.

Ab limits:

- Height zyaada se zyaada 10^9 hai, to 1 height 32-bit `int` me aa jaati hai (2147483647 tak).
- Ek raise lagbhag 10^9 ho sakta hai, aur 1 row me lagbhag 2 · 10^5 raises ho sakte hain. Totals lagbhag 2 · 10^14 tak pahunchte hain. Unhe 64-bit integer chahiye: C++ me `long long`, Java me `long`.
- Stairs ke liye nayi height 10^9 se thodi upar ja sakti hai: zyaada se zyaada 10^9 + 2 · 10^5. Wo phir bhi `int` me aati hai, par risk lene ki koi wajah nahi.

Output ke sawaal:

- Kya print karna hai? `t` lines, har ek me 2 numbers: ramp total, phir stairs total.
- Kya total 0 ho sakta hai? Haan, jab row ki shakal pehle se sahi ho.

> **Note:** "Non-decreasing" aur "strictly increasing" sirf barabar padosiyon par alag hain. To aisi problem ke liye tum jo bhi test likho usme barabar padosi hone chahiye. Unke bina test 2 matlabon me fark nahi bata sakta.

## Hal tak pahuncho

Hum chhote examples haath se karte hain, har ek 1 jaal ke liye chuna gaya.

**Example 1:** `2 2 2 2` → `0 6`.

**Kyun ye example?** 4 numbers me 2 shabdon ka poora fark. Ramp ke roop me row pehle se theek hai: 2 ≤ 2 ≤ 2 ≤ 2. Stairs ke roop me pehla slab 2 par rehta hai, doosra kam se kam 3 banna chahiye, teesra kam se kam 4, chautha kam se kam 5. Raises 1, 2 aur 3 hain: total 6. Jo program "non-decreasing" ko "increasing" padhta hai wo `6 6` print karta hai.

**Example 2:** `5 1 1` → `8 11`.

**Kyun ye example?** Ye dikhata hai ki "pehle wala slab" ka matlab kya hai. Ramp ke liye doosre slab ko 5 tak pahunchna hai: raise 4. Teesre slab ko doosre slab ki **nayi** height tak pahunchna hai, jo 5 hai, uski purani height 1 nahi: phir raise 4. Total 8. Stairs ke liye heights 5, 6, 7 banti hain: raises 5 aur 6, total 11. Jo program har slab ko padosi ki purani height se compare karta hai wo sirf doosre slab ko ooncha karta hai aur `4 6` print karta hai.

**Example 3:** `1000000000 1 1 1` → `2999999997 3000000003`.

**Kyun ye example?** Ye totals ka size test karta hai. Ramp 3 slabs ko 1 se 10^9 tak uthata hai: `3 · 999999999 = 2999999997`. Stairs heights ko `10^9, 10^9 + 1, 10^9 + 2, 10^9 + 3` banati hain: raises `10^9`, `10^9 + 1` aur `10^9 + 2`, total 3000000003. Dono totals 2147483647 se upar hain. Har akeli height phir bhi `int` me aati hai, isiliye ye galti karna aasaan hai.

Edge cases, code se pehle:

- `n = 1`: theek karne ko kuch nahi, `0 0`.
- Pehle se strictly increasing: `0 0`.
- Sab barabar: ramp 0, stairs `0 + 1 + ... + (n - 1)`.
- Strictly decreasing: pehle ke baad har slab ooncha hota hai.
- Bahut bada pehla slab aur uske baad chhote: sabse bade totals.

### Brute force

Chalo har slab ki sabse neechi legal height seedha definitions se nikaalte hain, bina kisi chalaak loop ke.

Ramp ke liye slab `i` ko, raise ke baad, apne se pehle ke har slab jitna ooncha hona chahiye. Pehle ka har slab `j` kam se kam apni original height `a_j` hai. To slab `i` ko kam se kam `max(a_1, ..., a_i)` tak pahunchna hai. Stairs ke liye slab `j` aur slab `i` ke beech `i - j` steps hain, aur har step kam se kam 1 chadhta hai. To slab `i` ko har `j ≤ i` ke liye kam se kam `a_j + (i - j)` tak pahunchna hai, yaani `max over j ≤ i of (a_j + i - j)`.

```
for i = 1 .. n:
    ramp_i  = max(a_j for j = 1 .. i)
    stair_i = max(a_j + (i - j) for j = 1 .. i)
    cost_ramp  += ramp_i  - a_i
    cost_stair += stair_i - a_i
```

Ye heights lower bounds hain, aur ye ek legal design bhi banati hain: prefix maximum kabhi neeche nahi jaata, aur `stair_(i+1)` kam se kam `stair_i + 1` hai, kyunki har term `a_j + (i - j)` `i` ke 1 badhne par 1 badhti hai. To ye sabse sasti heights hain, aur brute force sahi hai. Par har slab apne se pehle ke saare slabs dekhta hai: `O(n^2)`, 2 · 10^5 slabs ki 1 row par lagbhag 2 · 10^10 steps. Hum ise sirf stress test ke checker ki tarah rakhte hain.

### Optimal

Brute force ke formulas phir dekho. `a_1..a_i` ka maximum `a_1..a_(i-1)` ka maximum hai, aur 1 aur value. To hum use saath le kar chal sakte hain:

```
ramp_i = max(a_i, ramp_(i-1))
```

Stairs ke liye `j < i` wali har term `a_j + (i - j)` step `i - 1` wali term plus 1 hai. To unka maximum `stair_(i-1) + 1` hai, aur nayi term `j = i` bas `a_i` hai:

```
stair_i = max(a_i, stair_(i-1) + 1)
```

Isse 1 pass milta hai, 2 chalti heights ke saath:

```
flat = a_1, step = a_1, cost_flat = 0, cost_step = 0
for i = 2 .. n:
    flat = max(a_i, flat)          # a ramp may repeat the previous height
    step = max(a_i, step + 1)      # stairs must be at least 1 higher
    cost_flat += flat - a_i
    cost_step += step - a_i
print cost_flat, cost_step
```

Seedhe shabdon me ye sahi kyun hai? Left se right chalo. Har slab utna hi ooncha hota hai jitna rule majboor karta hai: pehle wale slab ki nayi height tak (ramp), ya usse 1 upar (stairs). Slab ko usse zyaada ooncha karna kabhi baad ke slab ki madad nahi karta. Wo sirf agle slab ka target ooncha karta hai. Aur kam ooncha karna rule todta hai. To har slab ka sabse sasta choice majboori hai, aur majboori wale raises ka sum minimum hai.

`3 1 4 1 5` par: ramp heights 3, 3, 4, 4, 5 jaati hain (raises 2 aur 3, total 5). Stair heights 3, 4, 5, 6, 7 jaati hain (raises 3, 1, 5 aur 2, total 11).

**Stairs ka ek aur nazariya.** Poore numbers ke liye `h_(i+1) > h_i` wahi hai jo `h_(i+1) - (i+1) ≥ h_i - i`. To har height se `i` ghatao, naye numbers par ramp problem hal karo, aur kharcha wahi hai. Strictly increasing stairs bhes badle hue non-decreasing ramp hain. Ye trick kai "strictly" problems ko "non-" problems me badal deti hai.

**Galat mod 1: purane padosi se compare karo.** Ek chhota program har slab ke liye `max(0, a_(i-1) - a_i)` jodta hai: "har slab ko uske padosi tak uthao". **Lekin ye galat jawab deta hai!** Padosi khud ooncha ho chuka ho sakta hai. `5 1 1` par ye doosre slab ko 4 se uthata hai aur phir teesre slab ko purane 1 se compare karta hai, koi dikkat nahi dekhta, aur `4 6` print karta hai. Teesra slab 1 par reh jaata hai, doosre slab ki nayi height 5 se neeche. Sahi comparison chalti height `flat` se hai.

**Galat mod 2: "non-decreasing" ko "increasing" padhna.** Program dono goals ke liye `step + 1` use karta hai. `2 2 2 2` par ye `0 6` ki jagah `6 6` print karta hai. Sample 1 par ye pehli row par bhi fail hota hai: `5 11` ki jagah `11 11`.

**Galat mod 3: `int` totals.** Har height `int` me aati hai, to totals surakshit lagte hain. Example 3 par `int` wala Java version `-1294967299 -1294967293` print karta hai: sums 2147483647 se aage gaye aur wrap hokar negative numbers ban gaye. Jis row me shuru me ooncha slab aur baad me kai neeche slabs hon, wo yahi karti hai.

**Galat mod 4: millimetres ki jagah slabs ginna.** "Kitne slabs badalne padenge?" ek alag sawaal hai. Yahan kharcha raises ka sum hai. `5 1 1` par dono slabs badalte hain, par kharcha 8 hai, 2 nahi.

**Verdicts kya kehte hain.** Teeno 3 galat programs ko WA milta hai, aur 3 me se har ek ko samples par: strict padhai ko sample 1 ki pehli row par, `int` totals ko sample 2 par, purane padosi wale comparison ko pehle hi sample 1 par (`5 11` ki jagah `5 7`, kyunki uska stairs total bahut chhota hai), aur sabse saaf sample 3 par. Sample par WA sabse sasti bug report hai jo tumhe kabhi milegi. Submit karne se pehle har baar samples chalao.

> **Note:** Jab statement kehta hai "the total amount", "the sum" ya "the minimum number of operations where 1 operation adds 1", to wo units ginta hai, items nahi. 1 chhote example ka kharcha dono matlabon me likho, aur sample se compare karo.

**C++ details.** 2 totals ke liye `long long` use karo aur, surakshit rehne ke liye, chalti heights ke liye bhi. `max(h, flat)` ko dono arguments ek hi type ke chahiye, to `h` ko bhi `long long` me padho. Yahan tez input thoda maayne rakhta hai: `ios::sync_with_stdio(false)` ke baad `cin` 2 · 10^5 numbers ke liye theek hai.

**Java details.** `long` totals. `Math.max(long, long)`. Hamara reference seedha bytes padhta hai, jo sabse tez hai; `StringTokenizer` ke saath `BufferedReader` bhi 2 · 10^5 numbers ke liye theek hai.

**Python aur JavaScript.** Python integers kabhi overflow nahi karte. JavaScript me totals 2.0002 · 10^14 se neeche rehte hain, 2^53 se bahut neeche, to saade numbers exact hain; yahan `BigInt` ki zaroorat nahi, par tumhe pata hona chahiye kyun.

## Code likho

Type karne se pehle statement se ek checklist:

- Kya pehla slab waisa hi rehta hai?
- Kya ramp chalti height `flat` se compare karta hai, aur barabari allow karta hai?
- Kya stairs `step + 1` use karti hain?
- Kya dono totals 64-bit hain?
- Kya har row theek 1 line print karti hai, pehle ramp, phir stairs?

Hum 2 goals ko ek hi loop me, saath saath rakhte hain. 2 lines `flat = max(h, flat)` aur `step = max(h, step + 1)` me theek `+ 1` ka fark hai, aur wo `+ 1` hi 2 English phrases ka poora fark hai.

[[code-tabs]]

C++ code pehli height ko `flat` aur `step` dono me padhta hai, phir baaki row par chalta hai. Java code ek chhote byte reader ke saath wahi karta hai. Python code saare tokens ek baar padhta hai aur har height ko use karte waqt convert karta hai. Ye 3 output 1 buffer me banate hain.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain.

[[visual:ramp-stairs-dry-run]]

Row 1, `3 1 4 1 5`. Slab 2 ki height 1 hai: ramp ko 3 chahiye (raise 2), stairs ko 4 (raise 3). Slab 3 ki height 4 hai: ramp ko 4 chahiye (koi raise nahi), stairs ko 5 (raise 1). Slab 4 ki height 1 hai: ramp ko 4 chahiye (raise 3), stairs ko 6 (raise 5). Slab 5 ki height 5 hai: ramp ko 5 chahiye (koi raise nahi), stairs ko 7 (raise 2). Totals `5 11`. Row 2, `2 2 2 2`: ramp kabhi nahi uthata; stairs 1, 2 aur 3 uthati hain. Totals `0 6`. Row 3, `1 2 3`: koi raise nahi. Totals `0 0`.

Pehle 3 samples chalao. Sample 1 strict padhai pakadta hai, sample 2 `int` totals, sample 3 purane padosi se comparison. Phir edge cases check karo:

- Akela `7`: `0 0`.
- `1 2 3 4`: `0 0`.
- `4 3 2 1`: ramp 1, 2, 3 uthata hai (total 6); stairs heights 4, 5, 6, 7, raises 2, 4, 6 (total 12).

Phir stress test: prefix maxima wala brute force hamare 1-pass solution ke khilaaf, zyaada se zyaada 8 slabs ki bahut saari rows par jinki heights 1 se 6 tak hain, taaki barabar padosi har waqt aayein.

```
for i in $(seq 1 300); do
  echo "$i 10 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Wo har seed par match hue. Totals ke size ke liye hum 2 · 10^5 slabs wali row `10^9, 1, 1, ..., 1` bhi chalate hain: jawab `199998999800001 200018999700001` hain, hamari limits me sabse bade.

> **Note:** "Minimum cost" problem ke liye, alag formula se jawab nikaalne wala brute force ek mazboot checker hai. Yahan brute force "pehle ke saare slabs ka maximum" use karta hai aur tez solution "pichhli chalti height". Agar dono sau random rows par match karein, to unke beech ka step sahi hai.

**Time complexity:** har row par O(n), saare test cases par O(`n` ka sum).

**Space complexity:** input tokens ke alawa O(1): hum nayi heights kabhi store nahi karte.

Dilchasp baatein:

- **2 shabd, 1 character.** "Non-decreasing" aur "strictly increasing" code me `+ 1` se alag hain.
- **Array jo ban chuka hai usse compare karo.** Slab uthne ke baad agle slab ko uthi hui height dekhni chahiye.
- **Index ghatao.** Position `i` se `i` ghatane par strictly increasing integers non-decreasing ban jaate hain.

Aam galtiyan:

- "Non-decreasing" ko "strictly increasing" samajhna, ya ulta.
- Original padosi se compare karna.
- `int` totals.
- Total raise ki jagah badle gaye slabs ginna.
- Pehle slab ko uthana.

Is chapter ke related problems: `inclusive-range-count` (ek aur statement jahan 1 shabd, "inclusive", formula badal deta hai) aur `smallest-after-one-swap` ("smallest" aur "at most 1" ko exact padhna).

Interview follow-ups:

- **Agar hum sirf slabs neeche kar sakein?** Right se left chalo: har slab zyaada se zyaada apne baad wale slab ki nayi height ho sakta hai. Wahi loop, ulta.
- **Agar uthana ya neeche karna dono allowed hon, aur kharcha total badlaav ho?** Tab problem bahut mushkil hai: best heights ab majboori nahi. Use alag idea chahiye (wo baad ke stage ka classic hai), to is greedy ko jodne ki koshish mat karo.
- **Agar kharcha badle gaye slabs ki ginti ho?** Hamara loop ye pehle se jaanta hai. Chalti heights har slab ke liye ek saath sabse neechi mumkin hain, to slab ko theek tab badalna padta hai jab uska raise 0 se upar ho. Jo raises 0 nahi, unhe gino, ramp aur stairs ke liye alag alag.
- **Agar har raise `d` mm ka multiple hona chahiye?** Tab slab sirf `a_i + c·d` heights tak pahunch sakta hai. Target ko agli aisi height tak upar round karo, aur nayi height pehle jaisa aage le chalo.

**"Non-decreasing", "strictly increasing" aur "total" ko exact definitions ki tarah padho, phir har element ko us value se compare karne do jo tumhare badlaav ke baad uske padosi ki hai.**
