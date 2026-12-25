## Samasya

**Har plan ke liye badle hue grid me `u` se `v` ki taraf `k` lines ke baad wala pole nikaalo.**

```text
Input         Output
6 4           6
1 1 2 2 3     -1
2 5 6 4 1 3   5
2 4 5 4 1 1   -1
3 4 1 4 5 2
3 6 4 1 6 5
```

Pehla plan pole 2 aur uske bachchon ko pole 1 se kaat deta hai, aur 5 ko 6 se jodta hai. 4 se 1 ka raasta ab cable se jaata hai, aur teesri line pole 6 tak le jaati hai.

## Samasya samjho

- `x` hati hui line batata hai: `x` se `parent[x]` wali.
- Spare cable bekaar bhi ho sakti hai, ya bas purani line wapas laga sakti hai.
- `k = 0` matlab khud pole `u`, agar `v` tak raasta hai.

> **Note:** Cut ke baad `x` ke neeche wale poles ek tukda hain, aur baaki saare poles doosra.

## Hal tak pahuncho

### Example 1: chaar poles ki chain, door ke end se band ki hui

Poles 1-2-3-4 ek chain me. Pole 3 ke upar kaato aur 4 se 1 tak cable jodo. 2 se 3 tak chalo. Raasta `2, 1, 4, 3` hai: ek purani line, cable, ek purani line. To `k = 2` par pole 4.

**Kyun ye example?** Chalna pehle us taraf se door jaata hai jahan `v` pehle tha. Isse dikhta hai ki purani doori yahan kisi kaam ki nahi.

### Brute force

Har plan ke liye badla grid banao aur search karo. Ek plan me `n` steps, kul karib 600 million.

### Optimal

Pole `x` ke neeche tab hai jab `x` ki depth par uska ancestor `x` ho, jo binary lifting jaldi bata deta hai. `u` aur `v` ek hi taraf hon to purana path abhi bhi hai. Warna cable ke ends alag taraf hone chahiye. `u` ki taraf wala end lo, us tak purana path chalo, cable paar karo, aur doosre end se chalo. Tree path ka `k`-wa pole nikaalne ke liye lowest common ancestor nikaalo, phir `u` se chadho, ya bachi doori se `v` se chadho.

## Code likho

Input padho, `poleAfter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spare-cable-after-line-cut-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: maan lena ki `a` hamesha `u` ki taraf hai. Dono ends kisi bhi order me aa sakte hain.

**Ek cut aur ek nayi cable raaste ko bas do purane tree paths me baant dete hain.**
