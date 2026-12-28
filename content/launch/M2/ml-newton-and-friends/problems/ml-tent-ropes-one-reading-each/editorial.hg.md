## Samasya

**Ek andekhe quadratic par har step ek reading ke saath neeche utro, aur aisi table seekho jo $A$ ke inverse ki jagah le.**

```text
Input       Output
2           -0.111111111 0.444444444 0.458122847
2 1 0.001   0.506172840 -0.024691358 0.506774710
2 0         4.000000000 4.000000000
0 1         5.000000000 5.000000000
0 0
1 1
1 0
1 2 0.001
-1
0
1
5
```

Case 1 (1, 1) aur (-1, 0) par padhta hai. Slopes (2, 1) aur (-2, 0) ka farq (-4, -1) hai, isliye bend 8 + 1 = 9 hai.

## Samasya samjho

- Limit hai shuruaat ke liye ek reading aur har step ke liye ek.
- $H$ tabhi badalti hai jab step ke saath strain upar ki taraf mudta ho.
- Salaah khud $H$ ko dikhati hai, isliye sahi raaste par bhi galat table fail hoti hai.

> **Note:** Exact steps ke saath directions $p_i^\top A p_j = 0$ rakhti hain. Isliye bowl zyada se zyada `d` steps mein solve hota hai, aur poore `d` steps ke baad $H$ hi $A$ ka inverse hai.

## Hal tak pahuncho

### Example 1: ek rassi

Maan lo slope $4x - 8$ hai aur $x = 0$. Pehli reading -8 hai, isliye $p = 8$. 8 par reading 24 hai, farq 32 hai aur bend 8 guna 32 = 256 hai. Step length 64 / 256 = 0.25 hai, isliye $x = 2$. Wahan slope -8 + 0.25 guna 32 = 0 hai, teesri reading ke bina. Phir $s = 2$, $y = 8$ aur $H$ 0.25 ho jaata hai.

**Kyun ye example?** Step ka har number do readings ke ek farq se aata hai.

### Brute force

$H'$ ko uski do baaton se naye basis mein banao aur inverse se wapas aao. Isme har step $d^3$ lagta hai, aur seedhe program ko $A$ bhi dekhna padta hai.

### Optimal

$x + p$ aur $x$ ki readings ka farq $A p$ hai. Usse $c$, $\alpha$ aur $y = \alpha A p$ milte hain, isliye agla slope $g + y$ hai. Table ke liye har $v$ ko $y (s^\top v) / (s^\top y)$ aur $s$ se right angle wale baaki hisse mein baanto. Isse $H' = V H V^\top + s s^\top / (s^\top y)$ milta hai, jahan $V = I - s y^\top / (s^\top y)$. Kholne par sirf $H y$ aur outer products chahiye.

## Code likho

Input padho, `tune_ropes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps * d^2) hai aur extra space O(d^2) hai.

Aam galti: Move ke baad gauges dobara padhna. Slope seedhi line hai, isliye line par do readings uski poori baat bata deti hain.

**Sahi jagah ki ek reading step, agla slope aur table ka sabak teeno deti hai.**
