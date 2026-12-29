Tumhe `n` coach numbers ki list milti hai. **Coach numbers ulte order me print karo.** Recursion se array ko hi ulta karo.

Isse ek recursive function se likho, bina loop ke. Ye array ko **wahi par (in place)** badalta hai:

- `reverseFrom(a, i)` array ke us beech wale hisse ko ulat deta hai jo index `i` se shuru hota hai. `j = n - 1 - i` lo, `i` ka mirror index.
- Base case `i >= j` hai: dono indexes beech me mil gaye ya ek doosre ke paar chale gaye, to swap karne ko kuch nahi bacha.
- Recursive case me `a[i]` aur `a[j]` swap karo, phir `reverseFrom(a, i + 1)` bulao.
- Array ko **reference se** bhejo, taaki har call usi array ko badle.

`reverseFrom(a, 0)` bulao aur array print karo. Odd `n` me beech wala coach apni jagah par rehta hai.

Recursion zyada se zyada 2501 calls gehri jaati hai.
