## Samasya

**Label wali readings se har prakaar ke din ka ek linear score seekho aur use naye dinon par lagao.**

```text
Input       Output
1           0.600000 -1.516291
5 1 2 2     2.400000 -10.110826
1           1 0
3
6
8
10
0 0 1 1 1
5
4
```

Centres 2 aur 8 hain aur S 10/3 hai. Isliye weights 0.6 aur 2.4 hain. 5 par scores 1.48 aur 1.89 hain, aur prakaar 1 jeetta hai kyunki wo zyada aam hai.

## Samasya samjho

- `W` mein har prakaar ki ek row aur har reading ka ek column hai.
- Sum ke neeche `n - K` hai, `n` nahi.
- Barabari par sabse chhota prakaar jeetta hai.

> **Note:** Jis prakaar ka ek hi din hai wo `S` mein kuch nahi jodta, par uska centre hota hai aur use rule milta hai.

## Hal tak pahuncho

### Example 1: do prakaar, ek reading

Prakaar 0 ke din 1 aur 3 hain, prakaar 1 ke 5 aur 7. Centres 2 aur 6 hain, bache hisse 2 + 2 = 4 dete hain, aur S = 4 / (4 - 2) = 2. Weights 1 aur 3 hain, biases -1 aur -9 plus log(1/2). Dono scores 4 par milte hain, bilkul beech mein.

**Kyun ye example?** Barabar hisson mein border theek beech mein hoti hai, isliye baad mein jo khisak dikhe wo hisson se aati hai.

### Brute force

Saare dinon aur readings ke saare pairs par loop chalao, phir har prakaar ke liye dobara solve karo. Jawab sahi hai, par Python mein 40,000 din ek matrix product se bahut zyada time lete hain.

### Optimal

`centre[kind]` har row ke liye sahi centre dohrata hai. Use ghatao, to `R.T @ R / (n - K)` shared matrix hai. Saare centres daayein rakh kar ek baar solve karo. Bias ke liye weights aur centres ko row by row multiply karo aur hisson ka log jodo.

## Code likho

Input padho, `day_rules` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d^2 + d^3 + m · K · d) hai aur extra space O(n · d) hai.

Aam galti: Saare dinon ki ek saath covariance lena. Usme prakaaron ke beech ki doori bhi aa jaati hai, isliye weights chhote nikalte hain.

**Har class ka ek centre, sabka ek spread, aur border seedhi line hai.**
