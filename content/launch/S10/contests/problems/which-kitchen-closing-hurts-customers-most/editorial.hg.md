## Samasya

**Wo kitchen batao jiske band hone se sabse zyada customers stranded hon, phir sabse zyada minutes badhen.**

```text
Input     Output
4 3 2     1 3 9
1 2 3 1
1 4
1 2 5
2 3 1
4 3 9
```

Junctions 1 aur 2 tak sirf kitchen 1 pahunchti hai, to unke 3 customers stranded hain. Junction 3 ke minute 6 se 9 ho jaate hain.

## Samasya samjho

- Har junction ek nearest kitchen par tika hai.
- Jiske paas doosri kitchen nahi, wo apni kitchen band hone par stranded hai.
- Do kitchens barabar doori par hon to ek band karne se wahan 0 minute badhte hain.

> **Note:** Extra minutes 32 bits se bahar ja sakte hain.

## Hal tak pahuncho

### Example 1: ek chhota fork

A aur B par kitchens. Junction C, A se 2 minute aur B se 7 minute door hai, 4 customers ke saath. D, C se 1 minute aage hai, 1 customer ke saath. A band karne par `4·5 + 1·5 = 25` extra minute lagte hain; koi stranded nahi.

**Kyun ye example?** Ek backup kitchen poora nuksaan tay karti hai.

### Brute force

Har kitchen band karke dobara shortest path search chalao. Hazaaron kitchens par ye hazaaron poori searches hain.

### Optimal

Sirf nearest aur nearest doosri kitchen matter karti hain. Saari kitchens se labels (time, kitchen) ke saath Dijkstra shuru karo. Junction apna pehla label leta hai, phir ek aur alag kitchen ka, baaki ignore. Itna kaafi hai: agar junction kisi kitchen ko reject karta hai, to do doosri kitchens usse door nahi, aur aage ke liye utni hi achhi hain. Har junction zyada se zyada do baar expand hota hai. Phir customers ko nearest kitchen ke `stranded` me, ya time fark guna customers uske `extra` me jodo, aur maximum lo.

## Code likho

Input padho, `worstClosure` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:which-kitchen-closing-hurts-cu-run]]

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: doosra label usi kitchen ke doosre raaste se lena.

**Ek-ek source hatana ho to do sabse achhe alag sources yaad rakho.**
