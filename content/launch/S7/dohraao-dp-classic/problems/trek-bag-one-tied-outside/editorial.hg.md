## Samasya

**Bag aur zyada se zyada ek strap wali cheez se sabse zyada fayda le jao.**

```text
Input    Output
4 10 4   23
6 10
4 7
5 8
3 6
```

Strap par 4 g wali cheez jaati hai, aur 6 g aur 3 g wali andar fit hoti hain, kul 23.

## Samasya samjho

- Strap par zyada se zyada ek cheez, jo zyada se zyada `T` gram ki ho.
- Bandhi cheez bag ka wazan nahi leti.
- Strap use karna zaroori nahi.

> **Note:** Kya baandhna hai ye baaki packing se pehle tay nahi ho sakta.

## Hal tak pahuncho

### Example 1: bhaari par bandhne layak cheez

W = 5, T = 8 aur cheezein (5, 6), (8, 9) lo. Doosri andar nahi aati. Use baandho aur pehli andar rakho: 15.

**Kyun ye example?** Strap us cheez me sabse kaam aati hai jo bag bhar de ya usme aaye hi nahi.

### Brute force

Cheezon ka har group aur strap ka har chunaav try karo. 100 cheezon par ye 2^100 groups hain.

### Optimal

Capacity ke hisaab se do knapsack rows rakho: `free` jisme strap khaali hai aur `tied` jisme bhari. Har cheez ke liye pehle use `tied` row me andar rakho, badi capacity se chhoti ki taraf. Phir agar wazan T tak hai to baandho: `tied[c]` me `free[c]` plus uska fayda aa sakta hai, jahan `free` abhi purani hai. Aakhir me use `free` me andar rakho. Jawab W par dono rows me bada hai.

## Code likho

Input padho, `bestUse` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trek-bag-one-tied-outside-run]]

Time complexity O(n · W) hai aur extra space O(W) hai.

Aam galti: strap ke liye use karne se pehle `free` update kar dena, jisse ek cheez do baar gin li jaati hai.

**Ek baar wali khaas taakat table ki ek aur layer hai.**
