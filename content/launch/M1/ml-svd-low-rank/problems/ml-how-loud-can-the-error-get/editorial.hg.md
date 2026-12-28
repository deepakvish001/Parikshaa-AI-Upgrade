## Samasya

**Nikalo ki system solve karne par relative error kitna badh sakta hai, aur log ki wo lines batao jo koi solve nahi de sakta.**

```text
Input               Output
2                   3.000000
2 4                 ok no no ok
2 1                 inf
1 2                 ok ok
0.01 0.01 0.03 0
0.02 0.05 0.005 0
2 2
1 2
2 4
0.01 0
5 0.1
```

`[[2, 1], [1, 2]]` ke singular values 3 aur 1 hain. Isliye worst growth 3 hai, aur sabse chhota possible growth 1/3.

## Samasya samjho

- Is number ko table ka condition number kehte hain.
- Ye kam se kam 1 hota hai, aur table ko kisi number se multiply karne par nahi badalta.
- Mota hisaab: condition number $10^6$ ho to jawab ke lagbhag 6 digits chale jaate hain.

> **Note:** Chhota determinant yahan kuch nahi batata. Jis table ke diagonal par 0.001 hai uska determinant 0.000000001 hai aur worst growth 1.

## Hal tak pahuncho

### Example 1: ek strong aur ek weak direction

Wo table lo jiske diagonal par 4 aur 0.5 hain. Worst growth 4 / 0.5 = 8 hai. Maano $b = (4, 0)$, to $x = (1, 0)$. $b$ ko (0, 0.04) se badlo: ye 1 percent hai. Solution 0.04 / 0.5 = 0.08 hilta hai, yaani 8 percent.

**Kyun ye example?** Asli readings strong direction mein hain aur error weak direction mein. Yahi worst case hai.

### Brute force

Bahut saare $b$ aur $\Delta b$ try karo aur sabse bada growth rakho. Ye limit ke paas aata hai par use prove nahi karta.

### Optimal

Growth $\frac{\|\Delta x\|}{\|A \Delta x\|} \cdot \frac{\|A x\|}{\|x\|}$ hai. Doosra hissa $s_n$ se $s_1$ tak hai, pehla $1 / s_1$ se $1 / s_n$ tak. Dono ko azaadi se chun sakte hain, isliye $s_n / s_1$ se $s_1 / s_n$ tak ka har growth possible hai, aur koi nahi. Saari lines ke liye ek saath $e_{out} \le c \cdot e_{in}$ aur $e_{in} \le c \cdot e_{out}$ check karo.

## Code likho

Input padho, `check_log` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3 + q) hai aur extra space O(n^2 + q) hai.

Aam galti: Eigenvalues use karna. Rows (1, 10) aur (0, 1) wali table ka eigenvalue sirf 1 hai, phir bhi worst growth lagbhag 102 hai.

**Error zyada se zyada sabse bade aur sabse chhote stretch ke ratio jitna badh sakta hai, ya ghat sakta hai.**
