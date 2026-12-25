## Samasya

**Saari mumkin trades ke baad trades ki ginti aur bache cards ki ginti nikaalo.**

```text
Input       Output
5           6 5
7 1 4 0 0
2 3 2 3
```

Neeche ke chaar levels par trades 3, 1, 2 aur 0 hain, yaani 6. Bache cards 1, 1, 1, 2 aur 0 hain, yaani 5.

## Samasya samjho

- `have[i]` us level par shuru ke cards ki ginti hai.
- Trade hamesha value ko ek level upar le jaati hai, neeche kabhi nahi.
- Jawab trades ke kram par nirbhar nahi.

> **Note:** Total do billion se aage ja sakta hai, to 64-bit type lo.

## Hal tak pahuncho

### Example 1: teen levels, rate 3

Cards 8, 1, 0 aur rates 3, 3 lo. Level 1 par 2 trades aur 2 cards bachte hain. Level 2 par ab 3 cards hain, 1 trade, 0 bachte hain. Level 3 ko 1 card milta hai. To 3 trades hui aur 3 cards bache. Shuru me 9 cards the aur har trade ne 2 hataaye.

**Kyun ye example?** Level 2 ki trade sirf neeche se aaye cards ki wajah se hoti hai.

### Brute force

Ek-ek karke trade karo jab tak koi mumkin na rahe. Trades billions me ho sakti hain, to ye bahut slow hai.

### Optimal

Har trade ke saath cards ki total ginti ghatti hai, to process khatam hota hai. Neeche ke levels kabhi upar walon ka intezaar nahi karte. To pehle level 1 nipatao, phir level 2, aur aage. Har level par upar aaye cards jodo, rate se divide karo, remainder rakho aur quotient upar bhejo. Top level bas jama karta hai.

## Code likho

Input padho, `tradeStars` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-tuck-shop-star-exchange-run]]

Time complexity O(m) hai aur extra space O(1) besides the input hai.

Aam galti: top level par pahunche cards bhool jaana, ya wahan unhe trade kar dena.

**Jo cheez sirf ghatti hai, wo saabit karti hai ki process rukega.**
