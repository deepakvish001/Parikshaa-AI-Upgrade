## Samasya

**`n` poore numbers padho (1 ≤ n ≤ 10^5, har ek −10^9 se 10^9 tak) aur unme se sabse chhota aur sabse bada ek line me, ek space se alag karke chhapo.**

```text
Input:  5
        12 -7 30 0 -7
Output: -7 30
```

Ye decisions chapter ka "ab tak ka best" idea hai, ab ek loop ke andar. Hum ek saath 2 best values rakhte hain: ek sabse chhoti ke liye aur ek sabse badi ke liye. Mushkil hissa sirf ye hai ki wo shuru kahan se hon.

## Samasya samjho

**Input.** Line 1 me `n` hai. Line 2 me `n` din ke results hain. Starter sirf `n` padhta hai, aur results tumhara code padhta hai.

- Kya `n` 1 ho sakta hai? **Haan.** Tab wo ek value hi sabse chhoti aur sabse badi dono hai, jaise `-5 -5`.
- Kya har value positive ho sakti hai? **Haan.** Tab 0 un sab se chhota hai, par 0 list me nahi hai, isliye use kabhi nahi chhapna.
- Kya har value negative ho sakti hai? **Haan.** Tab 0 un sab se bada hai, aur phir se use kabhi nahi chhapna.
- Kya values `int` me aati hain? **Haan.** 10^9 2147483647 se neeche hai, aur hum unhe kabhi jodte nahi.

**Output.** Ek line: sabse chhoti value, ek single space, sabse badi value.

**Process.** Pehli value ko "ab tak ki sabse chhoti" aur "ab tak ki sabse badi" dono maano. Har agli value ke liye, agar nayi value chhoti ho to smallest badlo, aur agar badi ho to largest badlo.

> **Note:** "Ab tak" wali value asli values me se ek se shuru honi chahiye. Din 1 hamesha hota hai, kyunki `n ≥ 1`, isliye dono ke liye wahi safe start hai.

## Hal tak pahuncho

Chalo kuch lists haath se follow karte hain.

**Udaharan 1:** `12 -7 30 0 -7` → `-7 30`

Kyun ye example? Ye pehla sample hai, ek normal mix. small = big = 12 se shuru karo. Phir −7 chhota hai, to small = −7. Phir 30 bada hai, to big = 30. Phir 0 kuch nahi badalta. Phir −7 dobara kuch nahi badalta, kyunki wo strictly chhota nahi hai. Answer `-7 30` hai. Repeat hone wali values se koi dikkat nahi.

**Udaharan 2:** `15 8 23 42` → `8 42`

Kyun ye example? Ye doosra sample hai, aur har value positive hai. Agar small 0 se shuru ho, to koi value kabhi 0 se neeche nahi jaati, aur tum `0 42` chhaapte ho. Par 0 list me nahi hai. Ye ek sample hi sabse aam start bug pakad leta hai.

**Udaharan 3:** `-3 -9 -1` → `-9 -1`

Kyun ye example? Har din loss hai. Agar big 0 se shuru ho, to koi value use kabhi nahi harati, aur tum `-9 0` chhaapte ho. Fix pehle jaisa hi hai: din 1 se shuru karo, jo −3 hai.

**Udaharan 4:** `5000000 2000000 9000000` → `2000000 9000000`

Kyun ye example? Kuch code small ko ek "bada number" jaise 1000000 se, aur big ko −1000000 se shuru karta hai. Ye safe lagta hai, par yahan values us andaaze se badi hain. Small 1000000 par hi rehta hai, jo list me nahi hai. Andaaze wala start har mumkin value se aage hona chahiye, isliye andaaza na lagana hi aasaan hai.

**Observations.**

- Har nayi value ko 2 alag checks chahiye, ek small ke liye aur ek big ke liye. Ye 2 saade `if` blocks hain.
- Din 1 ke baad loop din 2 se `n` tak chalta hai, yaani `n − 1` rounds. `n = 1` par ye 0 rounds chalta hai, aur din 1 hi answer hai.
- `<` ya `<=` se yahan chhapi hui values nahi badaltin, kyunki hum values chhaapte hain, positions nahi.

### Brute force

Saari values ko chhoti se badi ke order me rakho, phir pehli aur aakhri chhapo.

```text
values ← all n numbers
sort values from small to big
PRINT values[first], values[last]
```

Ye sahi hai, par ye poori list rakhta hai aur use sort karta hai, lagbhag n × log n steps. Isme agle chapters ki lists aur sorting bhi chahiye. Hum ise sirf ek alag check ki tarah use karte hain.

### Optimal

Ek pass, 2 "ab tak" values:

```text
READ n
READ x1
small ← x1, big ← x1
FOR i FROM 2 TO n:
    READ x
    IF x < small THEN small ← x
    IF x > big   THEN big ← x
PRINT small, big
```

Zyada se zyada 10^5 rounds, har ek me 2 compares, aur kuch store nahi hota.

**Ek galat mod: dono ko 0 se shuru karna.** Ye sums wali aadat hai. `small = 0` ke saath, sirf positive values wali list sabse chhoti value 0 chhaapti hai. `big = 0` ke saath, sirf negative values wali list sabse badi value 0 chhaapti hai. Dono answers list me hain hi nahi.

**Ek aur galat mod: andaaze wala bada start.** `small = 1000000` chhote tests par chalta hai aur tab fail hota hai jab har value 1000000 se upar ho. Agar sentinel lena hi hai, to wo limits se aage hona chahiye, jaise `small = 10^9 + 1`. Din 1 me sochna hi nahi padta.

**Teesra galat mod: 2 checks ke beech `else if`.** Din 1 wale start ke saath `else if (x > big)` sanyog se sahi hai, kyunki naya smallest kabhi naya largest nahi ho sakta. Par agar tum kisi aur tarah shuru karo, to `else` ek update chhod sakta hai. 2 saade `if` blocks hamesha safe hain.

> **Note:** "Ab tak" wale loop se pehle poochho: kya meri start value asli values me se ek hai, ya un sab se aage? Agar dono me se kuch nahi, to koi test aisi value chhapega jo input me thi hi nahi.

## Code likho

Submit karne se pehle ye check karo:

- Kya small aur big dono pehli value se shuru hote hain?
- Kya loop din 2 se din `n` tak chalta hai, har round me ek value padhta hai?
- Kya 2 alag checks hain, `x < small` aur `x > big`?
- Kya tum pehle small, phir ek space, phir big chhaapte ho?
- Kya `15 8 23 42` par `8 42`, aur `-3 -9 -1` par `-9 -1` chhapta hai?
- Kya `n = 1` wahi value do baar chhaapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:small-large-dry-run]]

| Din | x | small | big |
|---|---|---|---|
| 1 | 12 | 12 | 12 |
| 2 | -7 | -7 | 12 |
| 3 | 30 | -7 | 30 |
| 4 | 0 | -7 | 30 |
| 5 | -7 | -7 | 30 |

Din 5 ke baad loop khatam hota hai, aur `-7 30` chhapta hai.

**Time complexity (samay) kya hai?** O(n): har value ka ek round, har round me 2 compares. Brute force O(n log n) hai.

**Space complexity kya hai?** C, C++ aur Java me O(1), jo ek baar me ek value padhte hain. Brute force saari `n` values rakhta hai.

**Dilchasp observations.**

- Wahi loop ek saath aur bhi cheezein track kar sakta hai: total, losses ki ginti, best ka pehla din. Har ek ko apna variable chahiye, apne sahi start ke saath.
- Small aur big hamesha input ki values hain, isliye wo hamesha input wale type me hi aa jaati hain.

**Aam galtiyan.**

- Small ya big ko 0 se shuru karna.
- Aise andaaze wale number se shuru karna jo limits se aage nahi hai.
- Start ke liye din 1 padhna aur phir loop ke andar use dobara padhna, jisse har value ek se khisak jaati hai.
- Small se pehle big chhapna, ya comma ke saath.
- Din 1 padhne ke baad loop 1 se shuru karna, jisse wo ek value zyada padhta hai.

> **Note:** Min aur max ke liye hamesha 3 tarah ki lists test karo: saari positive, saari negative, aur ek akeli value. Saath milkar ye lagbhag har start bug pakadti hain.

**Related problems.** `average-of-marks` `n` values isi tarah ke loop se padhta hai aur total rakhta hai. `count-multiples-range` ginne ke liye `if` wala loop use karta hai.

**Interview follow-up.** Agar tumhe doosri sabse chhoti value bhi chahiye to? 2 values rakho, `first` aur `second`. Jab nayi value `first` se neeche ho, to purana `first` neeche `second` me chala jaata hai. Jab wo dono ke beech ho, to wo naya `second` banti hai. Start ka niyam wahi hai: asli values se shuru karo, 0 se nahi.

**Sabse chhoti aur sabse badi dono ko pehli value se shuru karo, din 2 se `n` tak har ek ko uske apne `if` se update karo, aur pehle chhoti phir badi chhapo.**
