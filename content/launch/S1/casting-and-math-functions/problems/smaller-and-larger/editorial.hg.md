## Samasya

**Aapko 2 poore numbers `a` aur `b` milte hain (har ek −10^9 se 10^9 tak). Ek line me pehle chhota aur phir bada number chhapo, `min` aur `max` use karke.**

```text
Input:  3400 -1500
Output: -1500 3400
```

Humne abhi `if` nahi seekha, isliye hum "agar `a` chhota hai, to use pehle chhapo" nahi likh sakte. Iski zaroorat bhi nahi. Math functions `min` aur `max` ye chunav hamare liye karte hain, har ek ek call me.

## Samasya samjho

**Input.** Ek line me 2 poore numbers. Starter ne unhe pehle se `int` variables `a` aur `b` me padh liya hai.

- Kya koi number negative ho sakta hai? **Haan.** Nuksaan minus sign ke saath likha jaata hai, jaise −1500.
- Kya dono negative ho sakte hain? **Haan.** Tab chhota wo hai jo zero se zyada neeche hai: −7 −3 se chhota hai.
- Kya wo barabar ho sakte hain? **Haan.** Tab hum wahi number do baar chhapte hain.
- Kya wo `int` me fit hote hain? **Haan.** 10^9 `int` ki lagbhag 2.1 × 10^9 ki limit se neeche hai. Par `a − b` 2 × 10^9 tak pahunch sakta hai, jo us limit ke bahut paas hai, isliye inke saath koi maths na karna hi samajhdaari hai.

**Output.** Ek line: chhota number, 1 space, bada number.

**Process.** Ye number line par 2 dinon ko line me lagane jaisa hai. Jo din zyada left me hai wo pehle jaata hai. Wahi dukaan ke liye bura din hai.

> **Note:** "Chhota" ka matlab number line par zyada left, "zero ke zyada paas" nahi. −2500 1200 se chhota hai, aur −7 −3 se chhota hai. `min` aur `max` negative numbers ke liye bhi yahi niyam maante hain.

## Hal tak pahuncho

Chalo kuch jodiyon ko haath se order me lagate hain.

**Udaharan 1:** `-2500 1200` → `-2500 1200`

Kyun ye example? Ye pehla sample hai. Input pehle se order me hai: nuksaan pehle aata hai. Jo program bas `a b` chhapta hai wo ye test pass kar leta hai, isliye ye akela sample use pakad nahi sakta.

**Udaharan 2:** `3400 -1500` → `-1500 3400`

Kyun ye example? Ye doosra sample hai. Ab input me bada number pehle aata hai, isliye order palatna padega. Input order me chhapna yahan fail hota hai.

**Udaharan 3:** `-3 -7` → `-7 -3`

Kyun ye example? Dono nuksaan hain. Kuch log sochte hain "3 7 se chhota hai, to −3 pehle jaayega". Number line par −7 zyada left hai, isliye wo chhota hai. `min(−3, −7)` −7 hai.

**Udaharan 4:** `1000000000 -1000000000` → `-1000000000 1000000000`

Kyun ye example? 2 sabse extreme values. Yahan `a − b` 2 × 10^9 hai, `int` limit se bas thoda neeche. Agar bounds thode aur chaude hote, to `int` me inhe subtract karne wala har formula toot jaata. `min` aur `max` sirf compare karte hain, isliye wo kisi bhi `int` ke liye safe hain.

**Observations.**

- `min(a, b)` aur `max(a, b)` milkar hamesha dono numbers wapas dete hain, bas order me.
- Wo kabhi add, subtract ya divide nahi karte, isliye na overflow kar sakte hain, na koi value kaat sakte hain.
- Jab `a` `b` ke barabar ho, dono calls same value dete hain. Ye sahi hai: use do baar chhapo.

### Brute force

2 numbers ko ek list me daalo aur sort karo, phir list chhapo:

```text
pair ← [a, b]
SORT pair
PRINT pair[0], pair[1]
```

2 values ke liye sorting zaroorat se bada tool hai, aur lists baad me aati hain. Par ye saaf sahi hai, isliye accha checker hai.

### Optimal

```text
READ a, b
low  ← min(a, b)
high ← max(a, b)
PRINT low, " ", high
```

C++ me `min` aur `max` ko `#include <algorithm>` chahiye. Java me ye `Math.min` aur `Math.max` hain, aur JavaScript me `Math.min` aur `Math.max`. C me `int` ke liye `min` nahi hai, isliye C tab `a < b ? a : b` use karta hai, jo `if` ka chhota roop hai aur jaldi milega.

**Ek galat mod.** `a` aur `b` ko usi order me chhapna jisme wo aaye. Ye pehla sample pass kar leta hai, kyunki wo sample pehle se order me hai. Doosra sample `3400 -1500` chhapta hai, accha din pehle. Problem ne ek order maanga, aur input kisi order ka vaada nahi karta.

**Ek aur galat mod.** Bina `min` ya `max` ka ek "smart" formula. Beech ka point nikaalo, `mid = (a + b) / 2`, aur aadha fark, `half = abs(a − b) / 2`. Phir chhota `mid − half` hai aur bada `mid + half`. Kaagaz par ye sahi hai. Par `int` me har `/ 2` kaatta hai. `2 -1` ke liye `mid` 1 / 2 = 0 hai aur `half` 3 / 2 = 1, isliye ye `-1 2` ki jagah `-1 1` chhapta hai. Odd sum wali har jodi ek aadha kho deti hai. Aur chaude bounds ke saath `a + b` khud overflow kar sakta hai. Idea maths me sahi hai, par `int` box use tod deta hai.

**Ek chhota galat mod.** Pehle `max`, phir `min`. Numbers sahi hain, par order galat. Judge text compare karta hai, isliye `3400 -1500` `-1500 3400` nahi hai.

> **Note:** Maths me sahi formula bhi code me galat ho sakta hai jab beech ka koi step kat jaaye ya type me fit na ho. Add, subtract ya divide karne wali tricks ki jagah sirf compare karne wale tools, jaise `min` aur `max`, chuno.

## Code likho

Submit se pehle ye check karo:

- Kya main pehle `min` aur doosra `max` chhapta hoon?
- Kya unke beech bilkul 1 space hai?
- Kya main `a` aur `b` ko jodne ya ghatane se bachta hoon?
- Kya maine galat order wali jodi test ki, jaise `3400 -1500`?
- Kya maine 2 negatives test kiye, jaise `-3 -7`, aur barabar values, jaise `5 5`?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `-2500 1200` par dry-run karte hain.

[[visual:min-max-dry-run]]

| Step | a | b | low | high |
|---|---|---|---|---|
| read | -2500 | 1200 | – | – |
| small | -2500 | 1200 | -2500 | – |
| large | -2500 | 1200 | -2500 | 1200 |

Phir `-2500 1200` chhapta hai. Doosre sample `3400 -1500` par yahi steps `low` = −1500 aur `high` = 3400 dete hain, isliye order apne aap palat jaata hai.

**Time complexity (samay) kya hai?** O(1). Do comparisons aur ek print. Brute force 2 values sort karta hai, jo bhi O(1) hai.

**Space complexity kya hai?** O(1): 4 chhote `int` boxes.

**Dilchasp observations.**

- `max(a, b) − min(a, b)` 2 numbers ke beech ka fark hai, `abs(a − b)` jaisa hi. Extreme values ke liye ye 2 × 10^9 hai, `int` ke bilkul kinaare par, isliye hum sirf `min` aur `max` chhapte hain.
- Loops ke saath yahi 2 functions bahut si values me sabse chhoti aur sabse badi dhoondhte hain: chalta hua `min` aur chalta hua `max` rakho.
- Chhota aur bada 2 alag calls me milte hain, aur koi bhi `a` ya `b` ko nahi badalta.

**Aam galtiyan.**

- Input order me chhapna, jo bada pehle aane par fail hota hai.
- `min` se pehle `max` chhapna.
- Ye sochna ki −3 −7 se chhota hai.
- `int` me beech-aur-aadha wali trick use karna, jo sum odd hone par ek aadha kaat deti hai.

> **Note:** Jab sample pehle se order me ho, to wo "input order" wala bug nahi pakad sakta. Apna khud ka test likho jisme order palta ho.

**Related problems.** `height-difference-abs` `abs` use karta hai, jo `min` aur `max` ka cousin hai. `temperature-change-abs` 2 readings ke beech ka badlav naapta hai jo zero se neeche ho sakti hain.

**Interview follow-up.** Agar aapke paas 3 numbers hote aur unhe chhote se bade tak chhapna hota, ab bhi bina `if` ke? Sabse chhota `min(a, min(b, c))` hai aur sabse bada `max(a, max(b, c))`. Beech wala mushkil hissa hai: wo `a + b + c − smallest − largest` hai, isliye values 10^9 ke paas hon to sum ke liye `long long` / `long` chahiye.

**Order `min` aur `max` ko chunne do: wo sirf compare karte hain, isliye kabhi overflow nahi karte.**
