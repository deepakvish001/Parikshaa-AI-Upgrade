## Samasya

**Orders ko k dinon me baanto taaki spool ka total kiraya sabse kam ho.**

```text
Input         Output
6 2           2
1 2 1 2 1 3
```

Order 3 ke baad cut karne par rang 1 pehle din 2 deta hai, aur doosre din koi rang dobara nahi aata.

## Samasya samjho

- Din me ek hi baar aaya rang 0 ka hai.
- Ek rang ke do orders ke beech cut karne se unka gap hat jaata hai.
- Theek k din lagte hain; zyada din kabhi mehenge nahi.

> **Note:** Din ka kharch uske andar same rang ke padosi orders ke gaps ka jod hai.

## Hal tak pahuncho

### Example 1: do mile hue rang

1 2 1 2 aur k = 2 lo. Ek din 2 + 2 = 4 ka. Order 2 ke baad cut se dono din alag rangon ke, kiraya 0.

**Kyun ye example?** Isse dikhta hai ki kiraya alag alag gaps se banta hai, aur cut theek wahi gaps hataata hai jo use paar karte hain.

### Brute force

k−1 cuts ka har set try karo. Seedha DP bhi k times n squared steps leta hai, ek billion se zyada.

### Optimal

Same rang ke do orders ka gap block me tab judta hai jab block me dono sire hon. Aisa cost Monge hota hai: end right jaane par aakhri din ki best shuruaat left nahi jaati. To layer me beech wala end pehle nikaalo, uske allowed starts scan karo, aur dono halves par recursion karo. `prv` aur `nxt` links ke saath ek window rakho aur sire ek ek kadam khisakao.

## Code likho

Input padho, `minRent` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailor-thread-spools-rented-pe-run]]

Time complexity O(k · n log n) hai aur extra space O(n) hai.

Aam galti: ek ek cut greedy se lagana, ya har block ko shuru se ginna.

**Block cost sirf andar ke non-negative pairs ka jod ho to divide and conquer safe hai.**
