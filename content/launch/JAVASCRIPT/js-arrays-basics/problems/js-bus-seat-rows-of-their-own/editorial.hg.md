## Samasya

**Aisa seat chart kaise banayein jisme ek seat badalne par doosri kabhi na badle?**

```text
Input   Output
2 2 0   ..
        ..
```

Pehle sample mein koi book nahi karta, isliye do dots wali do rows ka koi bhi chart wahi print karta hai.

## Samasya samjho

- Chart ek array hai jiske andar arrays hain.
- Driver aapke function ke return ke baad `chart[r][c]` mein likhta hai.
- Shared row pehli booking tak sahi dikhti hai.

> **Note:** array ka variable ya slot array ka reference rakhta hai, apni copy nahi.

## Hal tak pahuncho

### Example 1: do rows, ek booking

`new Array(2).fill(new Array(2).fill("."))` banao. Dono slots ek hi row ki taraf point karte hain. `chart[0][0] = "A"` likho: program slot `0` se row tak jaata hai aur use badalta hai. Slot `1` bhi usi row par jaata hai, isliye chart mein `A.` do baar aata hai, aur row 2 apni pehli seat ki booking mana kar deti hai.

**Kyun ye example?** isse dikhta hai ki jab tak kuch likha na jaaye, kuch galat nahi lagta.

### Brute force

Do loops, har row ke liye naya array aur har seat ke liye ek dot push karte hue. Ye sahi hai aur cost `O(rows * cols)` hai, jitna chart banane ke kisi bhi tareeke ka hota hai.

### Optimal

`fill` ek hi value har slot mein rakhta hai. Dots ke liye ye theek hai, kyunki string apni jagah badli nahi ja sakti. Rows ke liye theek nahi: value ek reference hai, isliye har slot ko wahi array milta hai. `Array.from({ length: rows }, () => new Array(cols).fill("."))` arrow function ko har row ke liye ek baar chalata hai, aur har baar naya array banta hai. Bhare hue bahari array ko spread karne se fayda nahi, kyunki sirf references copy hote hain.

## Code likho

Input padho, `makeSeats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rows * cols + q) hai aur extra space O(rows * cols) hai.

Aam galti: `fill` ko array dena, ya ek row bana kar baar baar use karna.

**Plain values ke liye `fill`; nested arrays function se banao.**
