## Samasya

**Har wo parchi mark karo jiska likha total kisaan ke cans ke sum se sach mein alag hai.**

```text
Input             Output
1                 2
3 3
0.10 0.20 0.00
4.50 5.25 3.00
2.00 2.00 2.00
0.30 12.75 6.01
```

Computer mein `0.10 + 0.20` `0.30000000000000004` hota hai, jo hamare liye `0.30` hi hai. Kisaan 2 ke `2.00` wale teen cans `6.00` banate hain, to `6.01` galat hai.

## Samasya samjho

- `cans` ki har row ek kisaan hai, isliye sum `axis=1` par chalta hai.
- Chhota total ho ya bahut bada, allowed fark ek hi hai.

> **Note:** asli galti kam se kam `0.01` ki hai, aur rounding ka shor `0.001` se bahut neeche hai.

## Hal tak pahuncho

### Example 1: bada hafta

Ek kisaan `500.00` ke 4 cans daalta hai, total `2000.00`, aur parchi `2000.01` kehti hai. Default `np.isclose` lagbhag `0.00001 * 2000.01` yaani `0.02` chhoot deta hai aur parchi ko sahi kehta hai. `rtol=0` aur `atol=0.001` ke saath `0.01` ka fark bahut bada hai.

**Kyun ye example?** default tolerance number ke saath badhta hai, dairy ka rule nahi badhta.

### Brute force

Har amount ko hundredths ke integer mein badlo, jodo aur exactly compare karo. Sahi hai, par har can par Python loop chahiye.

### Optimal

`axis=1` wala `np.add.reduce` har kisaan ki row jodta hai. Sums mein chhoti float galti hoti hai, isliye `==` safe nahi. `np.isclose` `|a - b| <= atol + rtol * |b|` maanta hai; `rtol=0` karne par sirf fixed `atol` bachta hai. Result ko `~` se ulto, kyunki task galat parchiyan maangta hai.

## Code likho

Input padho, `wrong_slips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f * k) hai aur extra space O(f) hai.

Aam galti: `rtol=0` ke bina `np.isclose` call karna aur badi values par us par bharosa karna.

**Saaf batao ki kaunsa tolerance chahiye: fixed, relative ya dono.**
