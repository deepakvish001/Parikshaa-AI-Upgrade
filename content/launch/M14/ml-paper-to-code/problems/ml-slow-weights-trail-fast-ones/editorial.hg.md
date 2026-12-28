## Samasya

**Tez aur dheeme weights se training karo, aur nikalo ki ek cycle simple curve par error ko kitna ghatata hai.**

```text
Input               Output
1                   0.12500000 0.01757812
2 1 1 5 2 1 blend   0.18750000
0.5 0.5 0.5         -0.03125000
1 0                 0.43750000
1 0                 0.55901699
1
1
```

Do cycles dheeme weight ko 1 se 0.5 aur phir 0.1875 par laate hain; paanchva step sirf tez weight ko hilata hai, -0.03125 par.

## Samasya samjho

- Gradient hamesha tez weights par lete hain, report hone wala loss dheeme weights par.
- `blend` mein rakhi hui value pichhle sync ke baad ka momentum hai, jo pehle se mila hua hai.
- Ant ke bache steps $\theta$ aur $v$ ko badalte hain, $\phi$ ko nahi.

> **Note:** Rate 1 se kam matlab har cycle mein error ghatta hai. Do settings ki tulna rate ki power $1/k$ se karo, kyunki cycles ki lambai alag hoti hai.

## Hal tak pahuncho

### Example 1: ek weight, bina momentum

$h = 1$, $\eta = 0.5$, $k = 2$, $a = 0.5$ aur $\beta = 0$ ho to do steps weight ko 0.25 se guna karte hain. Sync purane ka aadha rakhta hai: 0.5 + 0.5 * 0.25 = 0.625.

**Kyun ye example?** Bina momentum ke cycle bas ek number hai, isliye `a` ka kaam saaf dikhta hai.

### Brute force

Har curvature ke liye states (1, 0) aur (0, 1) ko loop se $k$ steps chalao. Ye chalta hai, aur matrix ki achhi jaanch bhi hai.

### Optimal

$\phi$, $\theta$, $v$ aur $u$ rakho. Ek step batch ke saath do products hai. Rate ke liye ek tez step $(\theta, v)$ ko $((1 - \eta h)\theta - \eta \beta v, h \theta + \beta v)$ par bhejta hai. Is matrix ki power $k$ lo, saari curvatures ke liye ek hi call mein. Sync pehli row ko purane $\phi$ se milata hai; doosri row version tay karta hai. Phir eigenvalues lo.

## Code likho

Input padho, `train, cycle_rate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T b m + (T / k) n m + c log k) hai aur extra space O(n m + c) hai.

Aam galti: $\theta$ ki row purane $v$ se likh dena. Weight naye momentum se chalta hai, isliye $h$ aur $\beta$ dono pehli row mein $-\eta$ guna hokar aate hain.

**Quadratic par linear optimiser ek matrix hai, aur uske eigenvalues uski raftaar batate hain.**
