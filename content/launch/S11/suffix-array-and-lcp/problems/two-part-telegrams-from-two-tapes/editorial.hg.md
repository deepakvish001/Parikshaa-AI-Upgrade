## Samasya

**Wo alag strings gino jo `a` ke ek block ke baad `b` ka ek block lagane se banti hain.**

```text
Input   Output
aba     14
ba
```

5 guna 3 pairs hain. Telegram `aba` do pairs se banta hai, to jawab 14 hai.

## Samasya samjho

- Dono hisse khaali nahi ho sakte.
- Alag cuts se bana same telegram ek baar gina jaata hai.
- Kram tay hai: `a` wala hissa pehle aata hai.

> **Note:** Jawab karib 1.6·10^18 ho sakta hai, to 64-bit numbers lo.

## Hal tak pahuncho

### Example 1: do chhote tapes

`a = ab` aur `b = bc` lo. `a` ke blocks `a`, `b`, `ab` hain. `b` ke blocks `b`, `c`, `bc` hain. 9 joins sab alag hain, bas `a` + `bc` aur `ab` + `c` dono `abc` dete hain. Jawab 8 hai.

**Kyun ye example?** Isme ek telegram ke do cuts dikhte hain, aur hum lambe pehle hisse wala cut rakhte hain.

### Brute force

Har join set me daalo. 50000 letters ke har tape me karib ek billion blocks hain, to ye namumkin hai.

### Optimal

Har telegram ke liye wo cut chuno jisme pehla hissa `x` sabse lamba ho. Tab ya to doosra hissa ek akela letter `c` hai, ya `x` ke baad doosre hisse ka pehla letter `c` lagane par `a` ka block nahi banta. To `b` ke har letter `c` ke liye: jo `x` `c` se aage nahi badh sakta, wo `c` se shuru hone wale `b` ke har alag block ke saath judta hai. Jo `x` `c` se badh sakta hai, wo sirf akele `c` ke saath. Aise `x` jinke liye `x + c` `a` me hai, unki ginti `a` ke `c` par khatam hone wale alag blocks minus khud block `c` ke barabar hai. To `a`, ulte `a` aur `b` par pehle letter ke hisaab se alag blocks gino.

## Code likho

Input padho, `countTelegrams` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-part-telegrams-from-two-ta-run]]

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: dono distinct counts ko multiply karna. Isse ek telegram har cut ke liye dobara gina jaata hai.

**Joins bina repeat ke ginne ke liye har result ka ek split tay karo.**
