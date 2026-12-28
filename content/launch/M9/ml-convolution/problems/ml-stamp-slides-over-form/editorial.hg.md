## Samasya

**Kernel ko image par sarkao, har jagah products ka sum likho, aur batao ki kernel ke aadhe chakkar se har sum kitna badalta hai.**

```text
Input     Output
1         2 3
3 4 2 2   8 2 4
1 2 0 3   1 6 -1
4 1 2 0   4 2 -2
0 3 1 5   0 2 -4
1 0
2 -1
```

Pehla block 1 2 / 4 1 seedhe kernel se 8 aur ghume hue kernel se 4 deta hai, isliye `out` 8 se aur `gap` 4 se shuru hota hai.

## Samasya samjho

- Output image se chhota hota hai, kyunki kernel ko andar hi rehna hai.
- `out` kernel ko bilkul waisa hi leta hai jaisa diya gaya hai.
- Kernel aadhe chakkar ke baad bhi waisa hi dikhe to `gap` har jagah 0 hota hai.

> **Note:** Network apne weights khud seekhta hai, isliye wo ghume hue weights bhi seekh lega. Isi wajah se libraries ghumana chhod deti hain aur phir bhi "convolution" kehti hain.

## Hal tak pahuncho

### Example 1: ek row ooncha nishaan

Image ki row 4 0 1 3, kernel 2 1. Jagahon par 8 + 0 = 8, 0 + 1 = 1 aur 2 + 3 = 5 milta hai. Ghuma hua kernel 1 2 hai: 4 + 0 = 4, 0 + 2 = 2, 1 + 6 = 7. Gaps 4, -1 aur -2 hain.

**Kyun ye example?** Ek hi row mein sarakna, size 4 - 2 + 1 = 3, aur ghumane ka asar teeno dikh jaate hain.

### Brute force

Chaar loops, do jagahon par aur do kernel par. Asli limits par har table ke liye lagbhag ek million products hain, chalega par plain Python mein dheema.

### Optimal

Kernel ke neeche ka block `r` se `r + kh` aur `c` se `c + kw` tak ka slice hai. Uska shape kernel jaisa hai, isliye ek array product aur ek sum se output ka number mil jaata hai. Ise ek helper mein rakho aur do baar bulao, doosri baar kernel ko dono axes par ulta karke. Dono tables ghatao.

## Code likho

Input padho, `slide_and_turn` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H W kh kw) hai aur extra space O(H W) hai.

Aam galti: Sirf rows ko ulta karna. Wo sheeshe wali chhavi hai, aadha chakkar nahi; jo kernel upar-neeche ek jaisa ho, usme phir koi gap nahi dikhega.

**Ek jagah, ek block, products ka ek sum; is chapter ki har agli cheez isi par bani hai.**
