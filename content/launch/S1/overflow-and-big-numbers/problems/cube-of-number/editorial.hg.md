## Samasya

**Channapatna ke ek toy workshop me Kavya chhote lakdi ke blocks se ek bada cube banati hai. Har edge par `n` blocks hain. Chhapo ki cube ko kitne blocks chahiye: `n * n * n`. Yahan `n` 10^6 tak ho sakta hai, isliye jawab 10^18 tak ja sakta hai.**

```text
Input:  2000
Output: 8000000000
```

Cube nikaalna bas 2 multiply hai. Seekh ye hai ki jawab kitni tezi se badhta hai, aur poore numbers ke liye `pow` galat tool kyun hai.

## Samasya samjho

Pehle bounds padho. Wahi type tay karte hain.

**Input.** Ek line me 1 poora number `n`, ek edge par blocks ki ginti. Starter ne ise pehle hi `long long` (C, C++) ya `long` (Java) me padh liya hai.

- `n` kitna chhota ho sakta hai? 1. 1 block ka cube. Jawab 1 hai.
- `n` kitna bada ho sakta hai? 10^6 = 1000000. Ye aaraam se `int` me fit hota hai.
- `n * n` kitna bada hai? 10^12 tak. Ye pehle hi 2147483647, sabse bade `int`, se aage hai.
- `n * n * n` kitna bada hai? 10^18 tak. `long long` / `long` lagbhag 9.2·10^18 rakhta hai, isliye ye fit hota hai, par bas.

**Output.** Ek line me blocks ki ginti. Aur kuch nahi.

**Process.** 2 multiply: `n` guna `n`, aur phir use dobara `n` se.

> **Note:** Lesson ki table me bilkul yahi row hai: `a` ≤ 10^6, jawab `a` × `a` × `a`, sabse bada nateeja 10^18, type 64-bit (bas). Chhota input bhi khud se multiply hone par bahut bada jawab bana sakta hai.

Jawab itni tezi se kyun badhta hai? Jab `n` 10 guna bada hota hai, to `n * n * n` 10 × 10 × 10 = 1000 guna bada hota hai. To 100 blocks ki edge ko 1000000 blocks chahiye, aur 10^6 ki edge ko 10^18.

## Hal tak pahuncho

Chalo kuch cubes haath se try karte hain.

**Udaharan 1:** `3` → `27`

Kyun ye example? Ye pehla sample hai. Rubik's cube jaisa shape: 3 layers, har ek me 3 blocks ki 3 rows. 3 × 3 × 3 = 27. Itna chhota ki mann me dikh jaaye.

**Udaharan 2:** `2000` → `8000000000`

Kyun ye example? Ye doosra sample hai. 2000 × 2000 × 2000 = 8000000000, `int` ki limit ka lagbhag 4 guna. `int` multiply yahan galat number chhaapta hai.

**Udaharan 3:** `1291` → `2151685171`

Kyun ye example? 1290 ka cube 2146689000 hai, jo abhi bhi `int` me fit hota hai. 1291 ka cube 2151685171 hai, bas uske aage. To 1291 sabse chhoti edge hai jahan `int` toot jaata hai.

**Udaharan 4:** `999999` → `999997000002999999`

Kyun ye example? Jawab me 18 digits hain. `double` sirf lagbhag 15 se 16 sahi digits rakhta hai, isliye `pow(999999, 3)` aakhri digits kho deta hai. Sirf exact whole-number multiply ise sahi chhaapta hai.

**Observations.**

- Input chhota hai, jawab bahut bada. Hamesha jawab check karo, sirf input nahi.
- 10^18 64-bit ki top, lagbhag 9.2·10^18, ke paas hai. Agar `n` 3·10^6 tak ja sakta, to 64 bits bhi kaafi nahi hote.
- Python me poore numbers zaroorat ke hisaab se badhte hain. JavaScript me `Number` sirf 2^53 − 1, lagbhag 9·10^15, tak exact hai, isliye is problem ko `BigInt` chahiye.

### Brute force

Cube ko jod-jod kar banao, jaise bachcha blocks rakhta hai:

```text
layer ← 0
REPEAT n times: layer ← layer + n      (one layer: n rows of n)
cube ← 0
REPEAT n times: cube ← cube + layer    (n layers)
PRINT cube
```

Ye sahi hai aur sirf `+` use karta hai. Par ye 2 × `n` additions karta hai, aur isme loops chahiye, jo agle chapter me aate hain. Ye achha checker hai, kyunki ye multiply bilkul use nahi karta.

### Optimal

Seedha multiply karo, 64 bits me:

```text
READ n                 (already in long long / long)
sq ← n * n             (up to 10^12)
cube ← sq * n          (up to 10^18)
PRINT cube
```

**Ek galat mod.** "`n` `int` me fit hota hai, to ise `int` me padho aur jawab `long long` me rakho." Line `long long cube = n * n * n;` pehle `int` me multiply karti hai. Value wrap hoti hai, aur sirf tooti value bade box tak pahunchti hai. Java me `(long) (n * n * n)` me bhi yahi bug hai: cast bahut der se hai. `n` ko hi 64-bit banao, ya pehle multiply se pehle cast karo.

**Ek aur galat mod.** "C me `pow` hai, to `pow(n, 3)` cube de dega." `pow` `double` me kaam karta hai. `double` lagbhag 15 se 16 sahi digits rakhta hai. `999999` ke liye sahi jawab me 18 digits hain, aur `(long long) pow(n, 3)` `999997000002999936` chhaapta hai. Aakhri digits chale gaye. `pow` ko `cout` se chhapna aur bura hai: aapko `1e+18` milta hai.

> **Note:** Poore numbers ke liye `*` se multiply karo. `pow` ko real numbers ke liye rakho, jaise square root ya growth rate, jahan chhoti si galti chal jaati hai.

## Code likho

Kaam 1 ya 2 chhoti lines ka hai. Chain aise likho ki sabse pehla multiply hi 64-bit value dekhe. C aur Java left se right kaam karte hain, isliye tab chain ka har agla multiply bhi 64-bit hota hai. Submit se pehle ye check karo:

- Kya `n` (ya pehla multiply) `long long` (C, C++) ya `long` (Java) hai?
- Kya maine `pow` aur `Math.pow` se bacha?
- C me kya main `%lld` se chhaapta hoon?
- JavaScript me kya main `BigInt` use karta hoon?
- Kya maine `1291` aur `999999` test kiya?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `3` par dry-run karte hain.

[[visual:block-cube-dry-run]]

| Step | n | sq | cube | printed |
|---|---|---|---|---|
| read | 3 | – | – | – |
| square | 3 | 9 | – | – |
| cube | 3 | 9 | 27 | – |
| print | 3 | 9 | 27 | `27` |

Ab kaagaz par `1000000` ke liye karo. Square wali row 1000000000000 dikhati hai, aur cube wali row 1000000000000000000. `int` me square wali row hi toot chuki hoti.

**Time complexity (samay) kya hai?** O(1). 2 multiply aur ek print, `n` chahe jitna ho. Brute force O(n) hai.

**Space complexity kya hai?** O(1): 3 boxes, `n`, `sq` aur `cube`.

**Dilchasp observations.**

- Power teen guna karne se chhota number bahut bada ban jaata hai: 10^6 ban jaata hai 10^18.
- Chhote numbers ke liye `pow` sahi hai, isiliye wo samples pass karke baad me fail ho sakta hai.
- Yahi 64-bit check kisi bhi product par chalta hai: sizes ke zeros jodo. 6 + 6 + 6 zeros matlab 18 zeros, aur 18 abhi bhi 19 se neeche hai.

**Aam galtiyan.**

- `int` multiply, chahe left me `long long` box ho.
- Poore numbers ke liye `pow(n, 3)`.
- C me `%lld` ki jagah `%d`.
- 10^18 wale jawab ke liye JavaScript me saada `Number`.

> **Note:** Chhote numbers wala sample dono bugs chhupa sakta hai. Hamesha sabse bada input chalao, aur ek jisme bahut saare 9 hon, jaise `999999`.

**Related problems.** `gauss-sum-formula` 2 bade numbers multiply karke aadha karta hai, isliye wahan order bhi maayne rakhta hai. `product-of-two-big` 2 alag bade inputs multiply karta hai aur wahi 64-bit dhyaan maangta hai.

**Interview follow-up.** Agar `n` 10^7 tak ho sakta to? Tab `n * n * n` 10^21 hai, 9.2·10^18 se aage, aur 64 bits bhi overflow ho jaate hain. Tab aap JavaScript me `BigInt` se chhapte, ya saada Python use karte, ya jis language me ho wahan 128 bits wala type.

**Box chunne se pehle zeros gino: 10^6 ka cube 10^18 hai, aur sirf exact 64-bit multiply har digit bachata hai.**
