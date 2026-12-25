## Samasya

**Di hui row se jin strings tak pahuncha ja sakta hai unhe gino.**

```text
Input    Output
2        5
3 abac   2
2 aaa
```

abac se aaac, acac, acbc aur accc milte hain, to row ko milakar 5. aaa me sirf beech ki tile azaad hai, jisse 2 milta hai.

## Samasya samjho

- Dono siron ki tiles kabhi nahi badalti.
- Tile ko padosiyon wala letter bhi mil sakta hai.
- Sirf alag strings ki ginti chahiye, moves ki nahi.

> **Note:** Pehla letter fixed hai, isliye row is letter se `|s| - 1` kadam ki walk jaisi hi hai.

## Hal tak pahuncho

### Example 1: side trip ke andar side trip

abcba lo, `k = 3` ke saath. Stack a, ab, abc banta hai, phir b, c ko hataata hai, phir a, b ko hataata hai. Chhota roop a hai, 2 side trips aur 4 kadam ke saath. Ginti 1 + (4 - 1) · 2 + (6 - 4) · 4 = 15 hai.

**Kyun ye example?** Bahar wala trip tabhi dikhta hai jab andar wala hat jaata hai.

### Brute force

Saari rows ek set me jama karo. Unki ginti length ke saath power ki tarah badhti hai, to ye karib 10 tiles par khatam ho jaata hai.

### Optimal

Move sirf side trip "x y x" ko badalta hai, to bina side trips wala chhota roop wahi rehta hai. Side trip khisak bhi sakta hai: "x y x z" ban jaata hai "x z x z", aur ye z se ek trip hai. Isliye usi chhote roop aur length wali saari rows mil sakti hain. Ab diye hue chhote roop wali walks gino. Saare chhote roopon ko ek tree ki tarah banao jisme har point ke `k` padosi hain. Row us tree ke do fixed points ke beech L kadam ki walk hai. b wapsi kadam wali walks ki ginti, i = 0 se b tak (C(L, i) - C(L, i - 1)) · (k - 1)^i ka jod hai. Factorials har term constant time me dete hain.

## Code likho

Input padho, `countRows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:letter-tiles-same-neighbours-run]]

Time complexity O(|s|) hai aur extra space O(|s|) hai.

Aam galti: stack ke bina, sirf di hui string me side trips dhoondhna.

**Pehle wo dhoondho jo kabhi nahi badalta, phir wo sab gino jo use share karta hai.**
