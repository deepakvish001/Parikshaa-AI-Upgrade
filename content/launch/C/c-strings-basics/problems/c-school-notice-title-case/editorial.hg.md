## Samasya

**Ek hi pass mein line ke har word ko capital se shuru karke words kaise ginein?**

```text
Input                      Output
2                          3 [Annual Sports Day]
annual sports day          4 [Library Closed On Monday]
library closed on monday
```

`annual sports day` mein words `a`, `s` aur `d` se shuru hote hain, to ye teen capital bante hain aur ginti `3` hai.

## Samasya samjho

- Line usi jagah badalti hai; uski length aur spaces kabhi nahi badalte.
- Kinaron ke aur lagaataar spaces se extra words nahi bante.

> **Note:** word ka pehla character digit ya bracket ho sakta hai, tab us word mein kuch capital nahi banta.

## Hal tak pahuncho

### Example 1: lagaataar do spaces

`go  NOW` lo. Flag kehta hai ki word shuru ho sakta hai. `g` pehla word shuru karta hai aur `G` banta hai; `o` small rehta hai. Do spaces flag ko do baar set karte hain, ginti kuch nahi badhti. `N` doosra word shuru karta hai aur capital rehta hai, `O` aur `W` small bante hain. Jawab `2 [Go  Now]`.

**Kyun ye example?** spaces ginne se teen aata.

### Brute force

Har word kaat kar doosre array mein theek karo aur spaces ke saath wapas copy karo. Chalta hai par code bahut zyada hai.

### Optimal

Ek flag `atStart` rakho, shuru mein aur har space ke baad true. Non-space character par flag true ho to `toupper` lagao, word gino aur flag band karo; warna `tolower` lagao. In functions ko har `char` `unsigned char` banakar do.

## Code likho

Input padho, `titleCase` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(1) hai.

Aam galti: sirf pehla letter badalna aur baaki capitals ko jaise the waise chhod dena.

**Word ki shuruaat gino, spaces nahi.**
