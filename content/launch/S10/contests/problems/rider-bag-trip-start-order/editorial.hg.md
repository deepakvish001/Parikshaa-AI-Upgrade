## Samasya

**Rider line me rakhe orders se chhota bag bharta hai; orders badalne ke beech batao ki uski trip `t` kis order se shuru hoti hai.**

```text
Input       Output
5 6 5       3
3 2 4 1 2   5
2 1 2       3
2 1 3       -1
1 2 4
2 1 3
2 4 2
```

Order 1 se loads 5, 5 aur 2 box hain, to trips order 1, 3 aur 5 se shuru hoti hain.

## Samasya samjho

- Trip tabhi khatam hoti hai jab agla order fit nahi hota.
- Shuru ka order `l` hi tay karta hai ki baad ki trips kahan shuru hongi, isliye trips ek baar me sabke liye tayyar nahi ho sakti.
- Sawaalon ke beech orders badalte hain.

> **Note:** Ek order ke box saath rehte hain, isliye box ke prefix sums se trip ki shuruaat galat aati hai.

## Hal tak pahuncho

### Example 1: wahi orders, do alag shuruaat

Box 3, 1, 3, 1, 3 aur bag 4 ka lo. Order 1 se trips (3,1), (3,1), (3) hain. Order 2 se (1,3), (1,3) hain, to trip 2 order 4 se shuru hoti hai, 3 se nahi.

**Kyun ye example?** Ek order ka farak har trip ki seema hila deta hai, isliye block ko har entry load ka jawab yaad rakhna padta hai.

### Brute force

Har sawaal par order `l` se chalo. 60000 sawaalon me har ek ke liye 60000 tak steps lagte hain.

### Optimal

Orders ka block kya karta hai, ye sirf entry load par depend karta hai, zyada se zyada 11 values. Har value ke liye node nayi trips ki ginti aur exit load rakhta hai. Do bachche judte hain jab left ka exit load right me daalte hain. Trip `t` us order se shuru hoti hai jahan nayi trip number `t - 1` shuru hoti hai. `l` se poore nodes laangho jab tak unme zaroorat se kam nayi trips hain, phir us node me utro jisme wo hai.

## Code likho

Input padho, `tripStarts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rider-bag-trip-start-order-run]]

Time complexity O((n + q · log n) · K) hai aur extra space O(n · K) hai.

Aam galti: dono bachchon ko ek hi entry load se jodna.

**Chhoti state lambi walk ko aise functions bana deti hai jinhe segment tree jod sakta hai.**
