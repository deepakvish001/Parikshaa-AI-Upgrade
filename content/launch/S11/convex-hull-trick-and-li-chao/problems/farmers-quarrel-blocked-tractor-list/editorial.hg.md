## Samasya

**Har kisan ke liye wo sabse sasta tractor dhoondo jo uski list me nahi hai.**

```text
Input         Output
4 4           25 27 110 -1
10 5
30 2
0 9
50 1
3 0
3 1 1
20 2 2 4
7 4 1 2 3 4
```

List khaali hai to kisan 1 sabse sasta leta hai. Kisan 3 sirf tractor 1 aur 3 le sakta hai. Kisan 4 ne chaaron se mana kiya.

## Samasya samjho

- List khaali ho sakti hai ya usme saare tractor ho sakte hain.
- List sorted nahi hai.
- Saari lists ki kul lambai zyada se zyada 40000 hai.

> **Note:** Ek list lambi ho sakti hai, par sab lists milkar chhoti hain.

## Hal tak pahuncho

### Example 1: do gaps

7 tractor aur list 5, 2 lo. Sort karke 2, 5. Allowed blocks hain 1 se 1, 3 se 4, aur 6 se 7. Jawab teeno blocks ke jawabon me sabse sasta hai.

**Kyun ye example?** Kharab cheezon ki chhoti list kuch achhi ranges ban jaati hai, aur range tree ke liye aasaan hai.

### Brute force

Har kisan ke liye baaki saare tractor dekho. Ye 600 million steps tak jaata hai.

### Optimal

`c` numbers ki list zyada se zyada `c + 1` blocks chhodti hai, to range wale sawaal zyada se zyada `q + 40000` hain. Ek range lagbhag `2 log n` segment tree nodes se dhak jaati hai. Har node apne tractors ka lower envelope rakhta hai, jo bade rate se chhote rate ki taraf banta hai; barabar rate me sirf sabse chhoti fee rehti hai. Kisanon ko badhte `h` me jawab do. Tab envelope ki best line sirf chhote rate ki taraf khisakti hai, to pointer kabhi peeche nahi jaata.

## Code likho

Input padho, `cheapestAllowed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:farmers-quarrel-blocked-tracto-run]]

Time complexity O((n + Q) log n), where Q = q + total list length, plus sorting hai aur extra space O(n log n) hai.

Aam galti: blocks kaatne se pehle list sort karna bhoolna, ya list ke aakhri tractor ke baad wala block bhool jaana.

**Kuch mana cheezein matlab kuch allowed ranges.**
