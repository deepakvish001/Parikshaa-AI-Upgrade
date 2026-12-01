## Samasya

**`n` marks padho (1 ≤ n ≤ 10^5, har mark 0 se 100 tak) aur unka average bilkul 2 decimals ke saath chhapo. Tests me exact average kabhi 2 answers ke theek beech me nahi aata.**

```text
Input:  3
        78 85 90
Output: 84.33
```

Ye 2 skills jodta hai: ek for loop jo `n` values padhta aur jodta hai, aur casting chapter wala decimal division. Akele dono aasaan hain. Bugs wahan rehte hain jahan dono milte hain.

## Samasya samjho

**Input.** Line 1 me `n` hai, students ki ginti. Line 2 me `n` marks hain. Starter sirf `n` padhta hai. Marks padhna tumhare loop ka kaam hai.

- Kya `n` 1 ho sakta hai? **Haan.** Tab average wahi ek mark hai, jaise `57.00`.
- Kya koi mark 0 ho sakta hai? **Haan.** 0 wala bhi ek student hai, isliye wo `n` me bhi ginta hai.
- Total kitna bada ho sakta hai? Zyada se zyada 10^5 × 100 = 10^7. Ye `int` me aa jaata hai.
- Kya average hamesha poora number hota hai? **Nahi.** `78 85 90` ke liye ye 253 / 3 = 84.333… hai.

**Output.** Ek line me average, 2 decimals tak round kiya hua, aur point ke baad hamesha 2 digits: `100.00`, `99.50`, `84.33`.

**Process.** Loop me saare `n` marks jodo. Total ko `n` se decimal ki tarah bhaag do. 2 decimals ke saath chhapo.

> **Note:** Rounding tie aisi value hai jaise 70.125, jo 70.12 aur 70.13 ke bilkul beech me hai. Alag languages aisi value ko alag disha me round kar sakti hain. Validator poore numbers se check karta hai ki `total × 1000 / n` kabhi 5 par khatam hone wala poora number na ho, isliye tests me tie kabhi nahi aata.

## Hal tak pahuncho

Chalo kuch averages haath se nikaalte hain.

**Udaharan 1:** `3` aur `78 85 90` → `84.33`

Kyun ye example? Ye pehla sample hai. Total 253 hai, aur 253 / 3 = 84.333… 2 decimals me ye 84.33 hai. Poore number ke division me 253 / 3 84 hai, aur use decimal ki tarah chhapne par 84.00 milta hai. To ye example integer division ko turant pakad leta hai.

**Udaharan 2:** `4` aur `56 71 90 64` → `70.25`

Kyun ye example? Ye doosra sample hai. Total 281 hai, aur 281 / 4 = 70.25 bilkul. Yahan average ka fraction repeat hone wala nahi hai. Agar tum `n − 1 = 3` se bhaag do, to 93.67 milta hai, sach se bahut door.

**Udaharan 3:** `1` aur `57` → `57.00`

Kyun ye example? Ek student ke saath average khud wo mark hai, par phir bhi 2 decimals ke saath chhapna hai. Ye ye bhi dikhata hai ki `n − 1` se bhaag dena khatarnaak kyun hai: yahan `n − 1` 0 hai.

**Udaharan 4:** `2` aur `1 0` → `0.50`

Kyun ye example? Ye chhota hai, par 3 bugs pakadta hai. Integer division 0.00 chhaapta hai. `n − 1` se bhaag dena 1.00 chhaapta hai. Aur jo total pehle mark se shuru ho aur phir loop me use dobara jode, use 2 milta hai, isliye wo bhi 1.00 chhaapta hai.

**Observations.**

- Loop bilkul `n` baar chalta hai, har mark ka ek baar. `for (i = 1; i <= n; i++)` mark 1 se mark `n` tak padhta hai.
- Total ko loop se pehle 0 se shuru hona chahiye, aur loop ke andar reset nahi hona chahiye.
- Division decimal hona chahiye. C, C++ aur Java me pehle ek side ko `double` banao: `(double) total / n`.

### Brute force

Ek dhyaan wala tareeka jo kabhi decimal number use hi nahi karta: hundredths me kaam karo. Average guna 100, round karke, poore number ke division me `(total × 200 + n) / (2n)` hai. Phir point se pehle ka hissa, ek point, aur aakhri 2 digits chhapo.

```text
total ← sum of the n marks
h ← (total × 200 + n) / (2 × n)        (whole-number division)
PRINT h / 100, ".", h % 100 with 2 digits
```

`253` aur `3` ke liye: (50600 + 3) / 6 = 8433, to `84.33`. Ye dheema nahi hai, par ye bilkul alag tareeka hai. Agar ye har test par decimal wale se milta hai, to rounding sahi hai.

### Optimal

```text
READ n
total ← 0
FOR i FROM 1 TO n:
    READ m
    total ← total + m
avg ← total / n            (as a decimal)
PRINT avg with 2 decimals
```

Marks par ek pass, `n` rounds. Phir ek division aur ek formatted print.

**Ek galat mod: `double avg = total / n;`** Ye decimal jaisa dikhta hai, par `/` ki dono sides `int` hain, isliye division pehle poore numbers me hota hai. 253 / 3 84 ban jaata hai, aur uske baad hi 84.0 banta hai. Tum 84.00 chhaapte ho.

**Ek aur galat mod: `n − 1` se bhaag dena.** Agar tum loop `for (i = 0; i < n; i++)` likhte ho, to aakhri `i` `n − 1` hota hai, aur galti se wahi number utha lena aasaan hai. Par average marks ki ginti se bhaag deta hai, jo `n` hai.

**Teesra galat mod: total ko pehle mark se shuru karna.** `total = mark 1`, phir marks 1 se `n` tak loop, mark 1 ko do baar jodta hai. 0 se shuru karo aur loop ko har mark ek baar jodne do.

> **Note:** C, C++ aur Java me `(double) (total / n)` abhi bhi galat hai: brackets pehle poore number ka division karte hain. Cast division se pehle aana chahiye: `(double) total / n`.

## Code likho

Submit karne se pehle ye check karo:

- Kya `total` loop se pehle 0 se shuru hota hai?
- Kya loop `n` baar chalta hai aur har baar ek mark padhta hai?
- Kya division decimal hai, aur cast `/` se pehle hai?
- Kya tum `n` se bhaag dete ho, `n − 1` se nahi?
- Kya tum bilkul 2 decimals chhaapte ho (`%.2f`, `fixed` ke saath `setprecision(2)`, `toFixed(2)`)?
- Kya pehla sample 84.33, aur `1` ke saath `57` 57.00 chhaapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `3` aur `78 85 90`, par code ka dry run karte hain.

[[visual:average-marks-dry-run]]

| Step | i | mark | total |
|---|---|---|---|
| start | – | – | 0 |
| add | 1 | 78 | 78 |
| add | 2 | 85 | 163 |
| add | 3 | 90 | 253 |
| average | – | – | 253 / 3 = 84.333… |

2 decimals tak round karke 84.33 chhapta hai.

**Time complexity (samay) kya hai?** O(n): har mark ka ek round, aur aakhir me ek division.

**Space complexity kya hai?** C, C++ aur Java me O(1), jo ek baar me ek mark padhte hain. Python aur JavaScript versions split kiya hua input rakhte hain, jo O(n) hai.

**Dilchasp observations.**

- Average ke liye marks store karne ki zaroorat nahi. Ek chalta hua total aur ginti `n` kaafi hain. Ye wahi chalta hua total hai jo series sum me hota hai.
- Rounding ek hi baar hoti hai, print par. Raaste me total ya marks ko kabhi round mat karo.

**Aam galtiyan.**

- Integer division, jo fraction kho deta hai.
- Division se pehle ki jagah baad me cast karna.
- `n − 1` se bhaag dena.
- Pehla mark do baar jodna, ya total 1 se shuru karna.
- Bilkul 84.33 ki jagah 84.3 ya 84.333 chhapna.

> **Note:** Jab problem decimals maange, to padho kitne digits aur ties ka kya karna hai. Yahan 2 digits hain, aur ties jaan boojh kar tests se bahar rakhe gaye hain.

**Related problems.** `odd-numbers-between` ek step ke saath range par loop chalata hai. `smallest-and-largest-of-n` `n` values isi tarah padhta hai, par total ki jagah sabse chhoti aur sabse badi rakhta hai.

**Interview follow-up.** Agar marks 10^9 tak aur `n` 10^5 tak ho sakte to? Total 10^14 tak pahunch sakta hai, jiske liye 64-bit integer chahiye, jabki average phir bhi chhota decimal hai. Hamesha total ka size socho, sirf answer ka nahi.

**Total 0 se shuru karo, `n` rounds ke loop me har mark ek baar jodo, `n` se decimal ki tarah bhaag do, aur bilkul 2 decimals chhapo.**
