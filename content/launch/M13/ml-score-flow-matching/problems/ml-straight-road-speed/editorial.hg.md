## Samasya

**Seedhe raaston par linear velocity model ka loss, matrix ke hisaab se uska gradient, aur har boond par asli average velocity nikalo.**

```text
Input   Output
1       0.250000
1 2 1   1.500000
1       0.999951
0
0
1 1
2
-2
0
0.5
1
```

Jagah 1.5 hai, velocity 2 - 1 = 1, error 0.5. Loss 0.25 aur gradient 2 * 0.5 * 1.5 = 1.5 hai. End 2 ke liye shuruaat 1 fit hoti hai, end -2 ke liye 5, isliye pehla e^12 guna zyada sambhav hai. Average velocity 0.999951 hai.

## Samasya samjho

- Loss `d` par jodta hai aur average sirf boondon par leta hai.
- Average velocity `pick` ko nahi dekhti, sirf jagah aur time ko.
- Time 0 par chances sirf counts se bante hain.

> **Note:** Seedhe target, yaani end minus start, par train hua model khud average velocity ki taraf jaata hai, kyunki average ka squared error sabse kam hota hai.

## Hal tak pahuncho

### Example 1: do points aur beech mein ek boond

Points -1 aur 1, counts 3 aur 1, jagah 0, time 0.5. Dono shuruaatein barabar door hain, isliye chances 0.75 aur 0.25. Average point -0.5 hai aur velocity -0.5 / 0.5 = -1.

**Kyun ye example?** 0 se guzarne wale kisi ek raaste ki velocity -1 nahi hai: unki -2 aur 2 hain.

### Brute force

Har boond aur har point ke liye shuruaat aur uska chance nikalo. 2000 boondein, 300 points aur 8 numbers par ye lagbhag 5 million chhote steps hain.

### Optimal

Boond `i` ke error ki row `r` mein `A[r, k]` guna `x[i, k]` hai, isliye gradient `2 / n` guna errors transposed guna jagah hai. Average velocity ke liye jagah tay karo: `p_j` par jaane wali boond `(x - tau * p_j) / (1 - tau)` se chali thi, aur uski velocity `(p_j - x) / (1 - tau)` hai. Chance count guna us shuruaat ki Gaussian density hai. Average andar chala jaata hai: average point lo, `x` ghatao, bache hue time se bhaag do.

## Code likho

Input padho, `road_speed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n m d + n d^2) hai aur extra space O(n m d) hai.

Aam galti: `x` ko seedhe point se compare karna. Time tau par `p_j` ki taraf jaati boondein `tau * p_j` ke aas paas hoti hain.

**Ek raasta sabak deta hai; saare raaston ka average jawab hai.**
