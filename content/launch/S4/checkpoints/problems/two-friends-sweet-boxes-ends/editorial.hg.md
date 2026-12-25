## Samasya

**Dono siron se dibbe lo ki totals ka fark `d` tak ho, aur zyada se zyada dibbe lo.**

```text
Input         Output
6 1           4
4 2 3 9 1 5
```

Har taraf do dibbe 6 gram aur 6 gram dete hain. Ye 4 dibbe hue.

## Samasya samjho

- Meena hamesha shuru ka block leti hai, Ravi end ka.
- Dono block overlap nahi hone chahiye.
- Kuch na lena hamesha allowed hai, to jawab hamesha hota hai.

> **Note:** Saare weights positive hain, to lamba block hamesha bhaari hota hai.

## Hal tak pahuncho

### Example 1: alag-alag size ke blocks

`d` = 1 aur weights 2, 2, 2, 9, 7 lo. Meena 2, 2, 2 leti hai, total 6. Ravi 7 leta hai, total 7. Fark 1 hai, to 4 dibbe chalte hain. Saare 5 dibbe itne chhote fark me nahi bant-te.

**Kyun ye example?** Ek taraf teen dibbe aur doosri taraf ek, yaani ginti barabar hona zaroori nahi.

### Brute force

Har ginti ki jodi try karo aur dono block jodo. Karib `n^2` jodiyan hain aur har ek me `n` tak jod.

### Optimal

Left aur right se totals rakho. Meena ke `i` dibbon ke liye Ravi ka total `left[i] - d` aur `left[i] + d` ke beech hona chahiye. `left[i] + d` tak total wali sabse badi ginti, `i` badhne par sirf aage jaati hai. Use `n - i` par kaato taaki block overlap na hon. Isse Ravi ka sabse bada allowed total milta hai; wo kam se kam `left[i] - d` ho to jodi gino.

## Code likho

Input padho, `mostBoxes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-friends-sweet-boxes-ends-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `n - i` wali rok bhool jaana, jisse ek dibba do baar gin liya jaata hai.

**Positive numbers me block ka total length ke saath badhta hai, to pointer ko kabhi peeche nahi jaana padta.**
