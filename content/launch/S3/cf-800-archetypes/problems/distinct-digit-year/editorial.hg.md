## Samasya

**Har saal `y` ke liye `y` se pehle ka sabse aakhri aur `y` ke baad ka sabse pehla aisa saal print karo jiske saare digits alag hon; agar pehle wala koi nahi, to uski jagah `-1` print karo.**

```
Input:
3
5555
11
6500

Output:
5498 5601
10 12
6498 6501
```

5555 se pehle, 5499 se 5554 tak har saal 5 ya koi aur digit dohraata hai, to jawab 5498 hai. 5555 ke baad pehla achha saal 5601 hai. 11 ke aas paas, saal 10 aur 12 dono me 2 alag digits hain. 6500 ke aas paas: 6499 me 9 dohraata hai, 6498 achha hai; 6501 achha hai.

## Samasya samjho

Mysuru ka clock tower club us saal ko "special" kehta hai jisme koi digit do baar nahi aata. 1987 special hai, 1989 nahi (2 nau), aur 2010 nahi (2 zero, chahe wo saath saath na hon). Diye gaye saal `y` ke liye club 2 numbers chahta hai: `y` se pehle ka aakhri special saal, aur `y` ke baad ka pehla special saal.

Chalo har phrase dhyaan se padhte hain.

- **"digits are all different".** Saal ka har digit zyaada se zyaada ek baar aata hai. "Padosi digits alag hain" nahi: 2010 me 2 zero door door hain, phir bhi saal special nahi.
- **"before `y`" aur "after `y`".** Strictly: `y` khud kabhi jawab nahi, chahe wo special ho.
- **Saal 1 se shuru hote hain.** Saal 0 nahi hai. Saal normal tareeke se likhe jaate hain, bina leading zeros ke: saal 98 me sirf digits 9 aur 8 hain.
- **"print `-1` for the year before if there is none".** Sirf `y = 1` ke pehle koi saal nahi.
- **`1 ≤ y ≤ 9000`, `t ≤ 10^4`.** Baad wala saal 9000 se upar ho sakta hai: jawab input range se bandha nahi hai.

Output ke sawaal:

- Har line par kitne numbers? 2: pehle wala saal (ya `-1`), phir baad wala saal.
- Kya baad wala saal gayab ho sakta hai? Nahi. Hum dikhayenge ki wo hamesha hai aur zyaada se zyaada 9012 hai.
- Kya baad wala saal kabhi `-1` hota hai? Kabhi nahi.

> **Note:** "Saare alag" aur "koi 2 padosi barabar nahi" 2 alag rules hain. Padho ki statement kaunsa maangta hai, aur use 2010 jaise saal par test karo, jahan dono alag jawab dete hain.

## Hal tak pahuncho

### The first question to ask

Ye problem ek saath 2 archetypes me aati hai: **digits** aur **chhoti range par brute force**. Brute force ka pehla sawaal hai: **"Mujhe zyaada se zyaada kitne candidates try karne hain? Agar wo number chhota hai, to sab try karo, aur bound ka argument do."**

Candidates saal hain. `y − 1` se neeche ki walk der se der 1 par khatam hoti hai, kyunki saal 1 me 1 digit hai, jo dohra nahi sakta. `y + 1` se upar ki walk der se der 9012 par khatam hoti hai, kyunki 9012 me 4 alag digits hain aur wo har allowed `y` se upar hai. To har walk finite hai aur uska worst case pata hai. 1 saal ka digit check zyaada se zyaada 4 steps hai. Poora algorithm yahi hai. Asli kaam ye prove karna hai ki ye kaafi tez hai.

### Small cases by hand

**Example 1:** `y = 11`.

**Kyun ye example?** Chhote saal "saare alag" ke kinaare test karte hain. 10 me digits 1 aur 0 hain: special. 12 me 1 aur 2: special. Aur 11 khud special nahi, par wo waise bhi nahi ginta, kyunki jawab strictly pehle aur baad hain.

**Example 2:** `y = 1100`.

**Kyun ye example?** Ye saalon ke ek lambe run ke andar hai jo sab koi digit dohraate hain: 1100 se 1199 tak har saal me 2 ek hain. Aur 1200, 1201 aur 1202 bhi dohraate hain. To baad wala saal 1203 hai, aur pehle wala 1098 (1099 me 2 nau hain). Ye sabse lambi walks me se ek hai jo humein milegi, aur phir bhi sirf 103 steps upar aur 2 steps neeche hai.

**Example 3:** `y = 9000`.

**Kyun ye example?** Ye sabse bada input hai. 9001 me 2 zero hain, 9002 se 9009 me bhi 2 zero hain, 9010 aur 9011 ek digit dohraate hain, aur 9012 special hai. To baad wala saal 9012 hai, 9000 se upar. Pehle wala 8976 hai: 8977 se 8999 tak sab ek digit dohraate hain (8 ya 9 ya 7). Jo program apni walk 9000 par rok deta hai wo yahan kuch kaam ka print nahi karta.

**Example 4:** `y = 1`.

**Kyun ye example?** 1 se pehle koi saal nahi. Neeche ki walk 0 se shuru hoti hai, jo saal nahi hai. Jawab `-1 2` hai.

**Example 5:** `y = 1987`.

**Kyun ye example?** 1987 khud special hai, aur isse kuch nahi badalta. Pehle wala saal 1986 hai, jo special hai (1, 9, 8 aur 6). Baad wala 1988 (2 aath) ya 1989 (2 nau) nahi; 1990 se 2012 tak sab bhi 9, 0, 1 ya 2 dohraate hain, to jawab 2013 hai. Jo program apni walks `y − 1` aur `y + 1` ki jagah `y` se shuru karta hai wo `1987 1987` print karega.

100 ke aas paas ki ek chhoti table dikhati hai ki special saal kitne be-tarteeb hain:

- 95, 96, 97, 98: special.
- 99: nahi (2 nau).
- 100, 101: nahi (2 zero, 2 ek).
- 102, 103, 104, 105: special.

To gaps barabar nahi: kabhi 0 saal chhoot te hain, kabhi kai. Kisi bhi formula ko in saare runs ka hisaab dena padega.

Edge cases, code se pehle likhe hue:

- `y = 1`: pehle koi saal nahi, to `-1`.
- `y = 2`: pehle wala saal 1 hai, 1-digit saal.
- `y` khud special, jaise 1987: wo kisi bhi taraf print nahi hona chahiye.
- `y` 8976 se 9000 tak: baad wala saal 9012 hai, input range se upar.
- `y` 11xx ya 22xx jaise ruke hue run ke andar: sabse lambi walks.

### The guess, and why "guess" is the wrong word

Yahan guess karne ko koi chalaak formula nahi, aur is archetype ka point yahi hai: imaandaar solution saalon ko 1 by 1 check karna hai. "Prove" karne ko bas ye hai ki checking tez rahe. Bahut log bina fixed bound wale loop se ghabraate hain, aur formula banaane ki koshish karte hain. "Saare alag digits wala agla saal" ka formula uljha hua hai, cases se bhara, aur galat hona aasaan. Loop 3 lines ka hai aur saaf sahi hai.

### The proof that the loops are fast

**Walks hamesha khatam hoti hain.** Neeche: saal 1 special hai, to walk der se der 1 par rukti hai; agar wo 1 se neeche jaati, to hum uski jagah `-1` print karte hain. Upar: 9012 special hai aur 9000 se bada hai, to walk der se der 9012 par rukti hai.

**Walks chhoti hain.** Ek kamzor par seedha bound: upar ki walk zyaada se zyaada `9012 − y` steps leti hai, aur neeche ki zyaada se zyaada `y` steps. `t = 10^4` tests ke saath ye zyaada se zyaada lagbhag `10^4 · 9000 = 9·10^7` saal checks hain, har ek 4 digits ka. C++ ya Java me ye pehle hi ek second se kaafi kam me chalta hai.

Python ke liye ye bound bahut kamzor hai, to chalo asli wala dhoondhte hain. Sabse buri walks 1100 se 1202 jaise runs me hoti hain, jahan dohraaya hua 1 100 saalon ke poore block ko rok deta hai. Hum lagaatar 2 special saalon ke beech ka sabse lamba gap ek baar naap sakte hain, ek chhote program se jo 1 se 9012 tak saare special saal list karta hai:

```
good = [v for v in range(1, 9013) if len(set(str(v))) == len(str(v))]
print(max(b - a for a, b in zip(good, good[1:])))      # prints 105
```

Sabse bada gap 105 hai, jaise 1098 se 1203 tak, ya 8796 se 8901 tak. To koi bhi walk, upar ya neeche, zyaada se zyaada lagbhag 105 saal check karti hai. `10^4` tests ke liye ye lagbhag `2·10^6` saal checks hain: har language me tez, Python bhi.

> **Note:** "Chhoti range par brute force" poora solution hai, kamzor nahi, jab tum range bata sako. Coding se pehle bound 1 sentence me likho: yahan, "har taraf zyaada se zyaada 105 saal, aur kabhi 9012 ke paar nahi".

Yahan program se naapna sahi argument hai, kyunki range finite aur chhoti hai: program har possible input check karta hai, to bound exact hai, kuch samples se kiya guess nahi. Ye 3 examples se pattern guess karne se bilkul alag hai.

### Brute force

Sabse seedha brute force walk bhi nahi karta. Har special saal ek baar list karo, phir har `y` ke liye poori list scan karo.

```
good = all years v in 1..99999 with all digits different
for each y:
    before = largest v in good with v < y, or -1
    after  = smallest v in good with v > y
```

Ye definition se sahi hai. Ye slow hai: 99999 tak list me lagbhag 32000 saal hain, to har test sab scan karta hai. `10^4` tests ke liye ye lagbhag `3·10^8` steps hain, Python me bahut slow. Hum ise sirf walking solution test karne ke liye use karte hain.

### Optimal

```
p = y - 1
while p >= 1 and p is not special: p -= 1
before = p if p >= 1 else -1
q = y + 1
while q is not special: q += 1
print before, q
```

Digit check: `% 10` aur `/ 10` se digits lo, aur ek `seen[10]` array rakho; agar koi digit pehle se seen hai, to saal special nahi. Python me `len(set(str(v))) == len(str(v))` yahi karta hai.

Chalo check ko 2010 par haath se chalaate hain. `2010 % 10 = 0`: digit 0, abhi seen nahi, mark karo; `v` 201 ban jaata hai. `201 % 10 = 1`: digit 1, mark karo; `v` 20 ban jaata hai. `20 % 10 = 0`: digit 0 pehle se marked hai, to 2010 special nahi. Check ne 2 zero pakad liye, chahe unke beech 1 khada hai. 2013 par ye 3, 1, 0 aur 2 mark karta hai aur kabhi dohraav nahi milta, to 2013 special hai.

Sample 1 par: `5555`. Neeche: 5554, 5553, ... sab me 2 paanch hain, 5499 (2 nau) aur 5498 tak, jo special hai. Upar: 5556 se 5599 me 2 paanch hain, 5600 me 2 zero, 5601 special hai. Line: `5498 5601`. `11`: neeche 10, upar 12. `6500`: 6499 me 2 nau, 6498 special; 6501 special.

Ek precomputed vikalp: special saalon ki sorted list ek baar banao (9012 tak lagbhag 4800) aur har test ka jawab 2 binary searches se do. Theory me ye tez hai, par walking version pehle hi kaafi tez hai, aur use sahi karna zyaada aasaan hai.

### A wrong turn that fits the samples

Ek aam galat padhai hai "digits saare alag hain" ko "koi 2 padosi digits same nahi" samajhna. Tab check sirf saath saath wale pairs dekhta hai. Samples par ye bilkul sahi jawab deta hai: 5555, 11 aur 6500 ke aas paas, aur 1 aur 2 ke aas paas, jo bhi saal ye accept karta hai uske saare digits sanyog se alag hi hain. To ye program dono samples pass karta hai.

**Lekin ye galat jawab deta hai!** `y = 1999` lo. Padosi check pehle wale saal ki tarah 1989 accept karta hai (1, 9, 8, 9: koi 2 barabar padosi nahi), par 1989 me 2 nau hain. Ye baad wale ki tarah 2010 accept karta hai, par 2010 me 2 zero hain. Sahi jawab `1987 2013` hai. Hamara `wrong-neighbours.py` `1989 2010` print karta hai aur kai hidden tests par fail hota hai.

Sabak: samples me aisa koi saal nahi tha jahan 2 padhaiyan alag hon, to "samples pass ho gaye" ne kuch prove nahi kiya. Rule ko khud 1989 ya 2010 jaise saal par haath se test karo.

### Other wrong turns

**Saal 0.** Agar neeche ki walk `p >= 0` use kare, to `y = 1` ke liye wo 0 tak pahunchti hai, aur 0 me bas 1 digit hai, to wo special lagta hai. Program `0 2` print karta hai. Saal 0 nahi hai; jawab `-1 2` hai. Hamara `wrong-year-zero.cpp` sample 2 par fail hota hai.

**9000 par rukna.** "Saal 9000 tak jaate hain" input ke liye sach hai, jawab ke liye nahi. Jo upar ki walk 9000 par rukti hai aur `-1` print karti hai wo 8976 se 9000 tak har `y` par fail hoti hai, jiska agla special saal 9012 hai. Hamara `wrong-stop-9000.java` yahi karta hai, aur dono samples pass karta hai, kyunki koi sample saal 8975 se upar nahi.

**Reset na hua `seen` array.** C++ ya Java me agar `seen[10]` global array hai, to har check kiye saal ke liye use saaf karna hoga. Local array wala helper function is problem se bachata hai, jaise hamare references me.

> **Note:** "Agla" aur "pichhla" searches ke liye input range ke sire test karo aur dekho ki jawab kahan ja sakta hai: yahan jawab input range se bahar ja sakta hai (9012), aur range ki shuruaat ka koi pichhla saal hi nahi.

## Code likho

Type karne se pehle checks:

- Kya digit check un dohraaye digits ko reject karta hai jo saath saath nahi hain?
- Kya neeche ki walk 1 par rukti hai aur kuch na mile to `-1` print karti hai?
- Kya upar ki walk 9000 ke paar ja sakti hai?
- Kya output 1 buffer me banta hai?

[[code-tabs]]

C++ code me local `seen[10]` array wala helper `distinctDigits` hai, aur har test me 2 `while` loops. Java code me wahi static helper hai. Python code saal ko `set(str(v))` se check karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain.

[[visual:special-year-dry-run]]

Har frame ek test ko uski neeche wali walk ke baad, aur phir upar wali walk ke baad dikhata hai. 5555 ke liye neeche ki walk 57 saal check karti hai aur 5498 tak pahunchti hai, aur upar ki walk 46 saal check karti hai aur 5601 tak pahunchti hai. 11 ke liye walks turant rukti hain, 10 aur 12 par. 6500 ke liye wo 6498 aur 6501 par rukti hain.

Brute ke khilaaf stress loop:

```
for i in $(seq 1 100); do
  echo "$i 100 mixed" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Mixed inputs me chhote saal, 9000 ke paas ke saal aur 11xx aur 22xx jaise blocks ke andar ke saal hain. Sab mile.

Humne ise kaise test kiya:

- 8950 se 9000 tak har saal 9000 ke paar wali walk check karta hai.
- `y = 1` `-1` check karta hai.
- Dohraaye digit wale blocks ke saal sabse lambi walks check karte hain.
- Poori range ke random saal padosi wali galat padhai pakadte hain.
- Input ke roop me 1987 aur 1023 jaise special saal check karte hain ki `y` khud kabhi print na ho.

Haath se checks:

- `y = 2`: `1 3`.
- `y = 100`: 99 me 2 nau, 98 special; 101 me 2 ek, 102 special: `98 102`.
- `y = 1023`: 1022 se 988 tak sab ek digit dohraate hain, 987 special hai; 1024 special hai: `987 1024`.

**Time complexity:** har walk me zyaada se zyaada lagbhag 105 saal checks (poori range par naapa hua), har ek O(4), to input ke liye O(t). Seedha bound, har test `9012` checks, C++ aur Java ke liye akele kaafi hai.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Jawab input range se bahar ja sakta hai.** Inputs 9000 par rukte hain, jawab 9012 tak jaate hain. Hamesha poochho ki jawab kahan ho sakta hai, sirf ye nahi ki input kahan hai.
- **Finite range poori check ho sakti hai.** Saare saalon par sabse bada gap naapna proof hai, kyunki aur koi saal hain hi nahi.
- **Fixed chhoti ranges precomputation ko bulaati hain.** Sirf 9012 possible saalon ke saath, ek baar bani table har test ka jawab de sakti thi; walk us table ka aalsi version hai, aur sirf wahi hissa nikaalti hai jo har test ko chahiye.
- **Digit problems ko `% 10` aur `/ 10` pasand hain.** Wahi loop digit sums, digit counts aur dohraaye digit checks deta hai.

Aam galtiyan:

- Sirf padosi digits check karna.
- 0 ko saal maan lena.
- Walk ko 9000 par rokna.
- `y` khud special ho to use lauta dena.

Is chapter ki related problems: `digit-sum-steps-small` (chhoti range par ek aur digit loop) aur `small-range-brute-pair` (ek brute force jiski range ka argument dena padta hai).

Interview follow-ups:

- **Agar `y` `10^9` tak ho sake to?** Gaps bahut bade ho jaate hain (987654321 ke baad agla special number 1023456789 hai), to walk me laakhon steps lag sakte hain. Uski jagah jawab digit by digit banao: `y + 1` ka sabse lamba bina-dohraav prefix rakho, phir baaki ko sabse chhote na-use hue digits se bharo, jahan ye fail ho wahan pehli jagah ko adjust karte hue.
- **Agar hume 2 saalon ke beech kitne special saal hain ye chahiye to?** 1..9012 par prefix count precompute karo: `count[v]` = `v` tak special saalon ki ginti. Tab har sawaal 1 subtraction hai: `a` se `b` tak ke special saal `count[b] − count[a − 1]` hain. Jaise 95 se 105 tak 8 hain: 95, 96, 97, 98, 102, 103, 104 aur 105.
- **Agar "special" ka matlab ho "digits strictly badhte hue"?** Wahi walk chalti hai, alag check ke saath; aise sirf 511 numbers hain, to precomputed list aur bhi aasaan hai.

**Revision card:** `y − 1` se neeche chalo (1 par ruko, warna `-1`) aur `y + 1` se upar (hamesha 9012 tak khatam), `seen[10]` se "saare digits alag" check karte hue. Bound: har taraf zyaada se zyaada 105 saal. Jaal: sirf-padosi check (samples se fit), saal 0, 9000 par rukna.

**Brute force tab asli solution hai jab tumne uski range prove kar di ho: yahan, har taraf zyaada se zyaada 105 saal, aur kabhi 9012 ke paar nahi.**
