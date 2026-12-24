## Samasya

**Har badlaav ke baad sabse bhaari ceil(m / 3) jars ko jodo.**

```text
Input       Output
6           10
add 10      40
add 40      40
add 30      70
add 25      30
remove 40   80
add 50
```

10, 40, 30, 25 ke baad chaar jars hain, to do gine jaate hain: 40 + 30 = 70. 40 hatne par teen jars bachte hain, to ek gina jaata hai: 30.

## Samasya samjho

- `t` dheere badalta hai: har badlaav me zyada se zyada ek badhta ya ghat-ta hai.
- Removal kisi bhi group se ho sakta hai.
- Total ke liye 64 bits chahiye.

> **Note:** Median wala solution kaafi nahi: border one-third par hai aur sum chahiye.

## Hal tak pahuncho

### Example 1: chhe jars aur ek jaata hai

Jars 9, 7, 5, 4, 3, 2: do gine jaate hain, 9 + 7 = 16. 9 hatao. Paanch jars bachte hain, to abhi bhi do: 7 pehle number par aata hai aur 5 baaki group se upar, total 12.

**Kyun ye example?** Bonus jar hatne par doosra jar border paar karta hai.

### Brute force

Har badlaav ke baad saare jars sort karke pehle t jodo. 60000 badlaav me ye billions of steps hai.

### Optimal

`top` me t sabse bhaari, `rest` me baaki sab, aur `top` ka sum rakho. Naya jar `top` me tabhi jaata hai jab wahan ke sabse halke se bhaari ho. Hataya jar `top` me hai agar uska weight us sabse halke se kam nahi. Phir size theek karo: `rest` ka sabse bhaari upar, ya `top` ka sabse halka neeche bhejo, aur sum badlo. Ek-do jar hi hilte hain, to har badlaav O(log n) ka hai.

## Code likho

Input padho, `topThird` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:honey-bonus-total-of-top-third-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: sum 32 bits me rakhna, ya jar ke group badalne par sum badalna bhoolna.

**Sorted list ka border do sorted groups aur kuch moves se sambhal jaata hai.**
