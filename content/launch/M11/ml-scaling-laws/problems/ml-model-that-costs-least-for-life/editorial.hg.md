## Samasya

**Wo model size chuno jo target loss tak sabse kam training plus zindagi bhar ke use ke kharch mein pahunche.**

```text
Input                     Output
2                         4.602059991 4.602059991 9.982271233 1.000000000 0.000000000
1 100 0.5 100 0.5 2 0     4.246935270 5.213006867 10.721129186 0.328824525 0.702859526
1 100 0.5 100 0.5 2 1e6
```

Bina use ke best size par $A N^{-\alpha} (\alpha + \beta) = \beta (L^{\star} - E)$: $100 / \sqrt{N} = 0.5$, yaani $N = 40000$ aur $D$ bhi 40,000, aur kharch $6 \cdot 1.6 \cdot 10^{9} = 9.6 \cdot 10^{9}$.

## Samasya samjho

- Jawab ek hi hai: kharch ka $\log N$ mein ek hi sabse neecha point hai.
- `share` theek tab 1 hai jab $T = 0$.
- `extra` kabhi 0 se neeche nahi; ye batata hai ki use ko bhoolne ka kharch kya hai.

> **Note:** Saboot. $u = \log N$, natural logarithm, aur $r(u) = K - A \exp(-\alpha u)$ lo, jahan $K = L^{\star} - E$. Tab training kharch ka logarithm $\log 6 + u + (\log B - \log r) / \beta$ hai. $r$ ka pehla derivative $r_1 = \alpha A \exp(-\alpha u)$ hai aur doosra $-\alpha r_1$, isliye $-\log r$ ka doosra derivative $(\alpha r_1 r + r_1^{2}) / r^{2}$ hai, jo positive hai. Isliye training kharch ek convex function ka exponential hai, yaani convex; $2T \exp(u)$ convex hai; dono ka jod convex hai, aur sakhti se. Uski slope sabse chhote allowed size par $-\infty$ ki taraf jaati hai aur us size par kam se kam 0 hai jahan $\alpha A \exp(-\alpha u) = \beta r$, yaani $T = 0$ ka best size. Beech mein ek hi root hai.

## Hal tak pahuncho

### Example 1: barabar niyam, badhta use

Niyam $1 + 100 / \sqrt{N} + 100 / \sqrt{D}$, target 2. $T = 0$ par best $N$ 40,000 hai. $T = 10^{6}$ ho to $N = 40000$ par slope ka sign $2T > 0$ wala hai, isliye root baayein khisakta hai, sabse chhote size 10,000 ki taraf; model chhota hota hai aur training ka hissa ghatta hai.

**Kyun ye example?** Ye dikhata hai ki sirf use wala term jawab ko closed form se door le jaata hai.

### Brute force

Har case par kharch ki golden-section search, kuch sau steps; Python mein 10,000 cases par kai million calls, dheema par jaanch ke liye theek.

### Optimal

$u$ ko sabse chhote size ke logarithm, $(\log A - \log K) / \alpha$, aur $T = 0$ ke jawab ke beech rakho. Phir slope ke sign se 200 baar aadha karo, saare cases ke liye arrays se:

$$6D \left( 1 - \frac{\alpha A N^{-\alpha}}{\beta r} \right) + 2T$$

Phir $D$, kharch, share aur $T = 0$ wale size ka kharch nikaalo.

## Code likho

Input padho, `cheapest_for_life` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t · 200) hai aur extra space O(t) hai.

Aam galti: Har serve kiye token par $6N$ lena. Serve karne mein sirf forward pass chalta hai, $2N$.

**Jo model bahut use hoga, use compute-optimal se chhota aur zyada der train kiya hua hona chahiye.**
