## Samasya

**Ring ke har start ke liye gino ki vasooli wala paisa na de paane se pehle kitni dukaanein paar karta hai.**

```text
Input       Output
4           1 0 4 0
3 -5 4 -1
```

Dukaan 1 se bag 3 hota hai aur phir -2 ho jaata, to count 1 hai. Dukaan 3 se bag 4, 3, 6, 1 rehta hai, poora round.

## Samasya samjho

- Jis bhi dukaan se wo shuru kare, bag khaali hota hai.
- Zero allowed hai; sirf negative bag round khatam karta hai.
- Koi bhi count `n` se bada nahi hota.

> **Note:** Totals lagbhag 2·10^14 tak jaate hain, isliye 64 bits chahiye.

## Hal tak pahuncho

### Example 1: teen dukaanein

1, -2, 3 lo. Do baar likhne par totals 0, 1, -1, 2, 3, 1, 4 hain. Start 1 total 0 par khada hai, aur pehla chhota total -1 hai, do step aage, to wo 1 dukaan paar karta hai. Start 3 -1 par khada hai aur aage kuch chhota nahi, to wo teeno paar karta hai.

**Kyun ye example?** Isme ek start jaldi fail hota hai aur ek wrap karke poora hota hai.

### Brute force

Har start se tab tak chalo jab tak bag negative na ho. Jab paisa kam hi khatam ho, to ye 10^10 steps hain.

### Optimal

Kuch dukaanon ke baad bag do running totals ka difference hai. Isliye start `s` se round us pehle total par khatam hota hai jo `s` ke total se strictly chhota ho. Ring ko do baar likho, totals ko daayein se scan karo aur badhte candidates ka stack rakho. Pop ke baad top hi agla chhota hai. Answer ko `n` par rok do.

## Code likho

Input padho, `stopsFromEach` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:the-collectors-round-of-shops-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `>=` ki jagah `>` se pop karna, jisse khaali bag bhi failure ban jaata hai.

**Jo walk apne shuruaati level se neeche girne par rukti hai, wo next-smaller-element ka sawaal hai.**
