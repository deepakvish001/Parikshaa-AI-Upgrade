## Samasya

**Wo positive wazan gino jinhe dono paldon par blocks rakhkar balance kar sakte hain.**

```text
Input      Output
4          40
1 3 9 27
```

Blocks 1, 3, 9 aur 27 se 1 se 40 tak har wazan banta hai, to count 40 hai.

## Samasya samjho

- Daayen palde ka block jaanwar ko sambhalne me madad karta hai.
- Baayen palde ka block jaanwar ki taraf jud jaata hai.
- Wazan x = daayen blocks minus baayen blocks.

> **Note:** Ek hi wazan kai tareekon se ban sakta hai, par ek hi baar ginte hain.

## Hal tak pahuncho

### Example 1: do alag size ke blocks

2 aur 7 gram ke blocks lo. Akele 2 aur 7 tolte hain. Dono daayen 9. Ek-ek dono taraf 7 minus 2, yaani 5. Wazan 2, 5, 7, 9 hain, kul chaar.

**Kyun ye example?** 5 sirf isliye aata hai ki block jaanwar ke saath bhi baith sakta hai.

### Brute force

Har block ki teeno jagah try karo. 3 ki power n placements hain, 200 blocks ke liye bahut zyada.

### Optimal

Har block difference me +w, -w ya kuch nahi jodta hai. To 0 se shuru karke mumkin differences ka set block-dar-block banao. Set symmetric hai, isliye absolute values kaafi hain: d se block d + w aur d aur w ki doori deta hai. Total wazan 50000 tak hai, to table chhoti hai. Ant me zero se bade differences gino.

## Code likho

Input padho, `countWeighable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:zoo-balance-scale-weighable-an-run]]

Time complexity O(n · S) hai aur extra space O(S) hai.

Aam galti: blocks ko sirf ek palde par rakhna, jisse sums milte hain par differences nahi.

**Har item ke teen choices, mumkin differences ban jaate hain.**
