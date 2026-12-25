## Samasya

**`2^30` se chhote wo codes `x` gino jinke liye `sum of (a[i] ^ x) = S` ho, aur sabse chhota `x` batao.**

```text
Input   Output
3 6     1 0
1 2 3
```

Sample 1 me sirf `x = 0` se 6 aata hai.

## Samasya samjho

- `x` har packet ke liye ek hi hai.
- Sum ka har hissa numbers ke bits ke ek column se aata hai.
- Ginti `2^30` tak ho sakti hai.

> **Note:** Naye numbers ka sum 32 bits se bahut bada ho sakta hai.

## Hal tak pahuncho

### Example 1: ek ek column

Numbers 1, 1, 3 lo. Column 0 me teen ones hain, to `x` use waisa rakhe to 3 judta hai aur palte to 0. Column 1 me ek 1 hai, to `1·2` ya `2·2` judta hai. `x = 1` par sum 0 + 2 = 2 hai.

**Kyun ye example?** Isme dikhta hai ki columns alag alag judte hain.

### Brute force

Saare `2^30` codes aazmao aur har ek ke liye `n` numbers jodo. Ye bahut slow hai.

### Optimal

Column `b` me `c` ones hon. `x` ka bit `b` 0 ho to wo `c·2^b` jodta hai, 1 ho to `(n - c)·2^b`. To sum aise 30 weights hain, har bit ke liye do me se ek. Ise `S` se sabse chhote bit se milao. Position `b` par value carry aur chune hue column count ka jod hai. Uski parity `S` ke bit `b` ke barabar honi chahiye, aur uska aadha agla carry banta hai, jo `n` se bada nahi. Har carry ke liye tareekon ki ginti aur sabse chhota `x` rakho. 30 bits ke baad carry `S` bata `2^30` ke barabar hona chahiye.

## Code likho

Input padho, `secretCodes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rakhi-gift-packets-secret-code-run]]

Time complexity O(30·n) hai aur extra space O(n) hai.

Aam galti: upar se greedy bits chunna. Range ke andar ka har sum ban nahi sakta.

**Jab columns ek doosre me carry dete hain, to carry ko state banao.**
