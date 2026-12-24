## Samasya

**Nukkad 1 se nukkad `n` tak sabse kam minutes batao, jab battery shops par badli ja sakti hai.**

```text
Input     Output
4 3 1 2   4
2
1 2
2 3
3 4
```

Full battery 2 galiyan chalti hai aur safar 3 ka hai. To nukkad 2 par swap zaroori hai: 3 minute chalna aur 1 minute swap.

## Samasya samjho

- Swap me ek minute lagta hai aur wo tumhari marzi hai.
- 0 units par sirf swap kar sakte ho, agar shop ho.
- Swap ke liye wapas jaana allowed hai.

> **Note:** Der se par zyada charge ke saath pahunchna, jaldi par kam charge wale se behtar ho sakta hai.

## Hal tak pahuncho

### Example 1: main raaste se hatkar ek shop

`b = 3` lo, galiyan 1-2, 2-3, 3-4, 4-5, aur ek side gali 3-6 jahan 6 par shop hai, goal 5 hai. Seedhe raaste me 4 galiyan hain, battery se ek zyada. To Ravi 3 tak jaata hai, 6 par swap karke 3 lautta hai aur aage badhta hai. Ye 6 rides aur 1 swap, kul 7 minute.

**Kyun ye example?** Isse dikhta hai ki shop tabhi kaam aata hai jab charge kam pade.

### Brute force

Har nukkad aur charge level ka time rakho aur saari galiyon par tab tak chalo jab tak kuch na badle. 2000 nukkad ki line me hazaaron passes lagte hain.

### Optimal

State nukkad aur bachi units hai, kul karib 100000 states. Gali paar karne se padosi par ek unit kam ke saath pahunchte ho. Shop par swap se usi nukkad par `b` units. Dono 1 minute ke hain, to breadth-first search chalti hai, aur nukkad `n` wali pehli state jawab hai.

## Code likho

Input padho, `fewestMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:scooter-battery-swap-shops-run]]

Time complexity O((n + m) · b) hai aur extra space O(n · b) hai.

Aam galti: nukkad ko visited mark karna. Tab rider swap ke baad usse wapas nahi guzar sakta.

**Bacha hua fuel bhi tumhari location ka hissa hai.**
