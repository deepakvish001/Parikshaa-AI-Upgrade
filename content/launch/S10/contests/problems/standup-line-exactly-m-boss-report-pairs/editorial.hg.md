## Samasya

**`n` agents ki wo lines gino jinme theek `m` padosi jode boss aur direct report hon.**

```text
Input     Output
5 3       16
1 1 2 2
```

3 links ke sirf teen set paths banate hain, aur wo 4, 4 aur 8 lines dete hain.

## Samasya samjho

- Boss link tree ka edge hai, to aise `n - 1` hain.
- Ek line me use hue links simple paths banate hain, kyunki har agent ke sirf do padosi hain.
- Do ya zyada agents wala path 2 dishaon me khada ho sakta hai.

> **Note:** Saare numbers modulo `998244353` hain; subtraction zero se neeche ja sakta hai.

## Hal tak pahuncho

### Example 1: teen leaves wala star

Head 1 ke saath agents 2, 3, 4 lo. Ek link ke 3 chunaav hain, har ek me 3 blocks: `3 · 3! · 2 = 36`. Do links ke 3 chunaav, 2 blocks: `3 · 2! · 2 = 12`. Do close pairs wali line pehle jod me do baar gini gayi, to theek ek wale `36 - 2 · 12 = 12` hain.

**Kyun ye example?** Isse dikhta hai ki `C(j, m)` wala factor kahan se aata hai.

### Brute force

Saari `n!` lines try karo. `n = 10` ke aas paas ye jawab de deta hai.

### Optimal

Har chune link ke dono siron ko jod do. Paths banane wale `j` links `n - j` blocks chhodte hain, to `(n - j)!` orders hain, aur do ya zyada agents wale har path ke liye 2 guna. Saare chunaav ka jod `f(j)` hai; `t` close pairs wali line isme `C(t, j)` baar aati hai, to theek `m` wale `(-1)^(j-m) C(j, m) f(j)` ka jod hain. Jod ke liye har agent par degree 0, 1, 2 ki, links ki ginti wali tables rakho. Child ya to kata (tab usse guzarta path poora hua aur use 2 mila) ya juda, jiske liye child aur parent dono ki degree zyada se zyada 1 chahiye. Subtree size wali tables merge karne me kul `O(n^2)`.

## Code likho

Input padho, `countLines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:standup-line-exactly-m-boss-re-run]]

Time complexity O(n^2) hai aur extra space O(n^2) hai.

Aam galti: har link par 2 se guna karna, har path par ek baar nahi.

**Pehle "ye jode zaroor saath" gino, phir ulta karo.**
