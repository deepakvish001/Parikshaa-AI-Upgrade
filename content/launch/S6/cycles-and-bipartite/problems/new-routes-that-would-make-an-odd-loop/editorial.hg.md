## Samasya

**Wo gayab routes gino jo odd length ka loop bana denge, ya batao ki aisa loop pehle se hai.**

```text
Input   Output
6 4     2
1 2
2 3
3 4
5 6
```

Line 1-2-3-4 me rang baari-baari aate hain. Pairs 1-3 aur 2-4 ka rang same hai. Zone 5-6 me dono hubs alag hain. To ginti 2 hai.

## Samasya samjho

- Do alag zones ke beech route koi loop band nahi karta.
- Bina bad loop wale zone me rang batate hain ki doori even hai ya odd.
- Pairs ki ginti lagbhag 2.4 × 10^9 tak ja sakti hai, jo 32-bit integer se zyada hai.

> **Note:** Koi maujooda route ek rang ke do hubs ko nahi jodta, to inme se koi pair pehle se liya nahi hai.

## Hal tak pahuncho

### Example 1: chaar leaves wala star

Hub 1 ko hubs 2, 3, 4 aur 5 se jodo. Hub 1 ko ek rang aur chaaron leaves ko doosra. Leaves se 4 × 3 / 2 = 6 pairs bante hain, hub 1 se koi nahi. Do leaves ke beech koi bhi route hub 1 ke saath triangle banata hai.

**Kyun ye example?** Ek rang bada hai, to pairs ki ginti uske size ke square se badhti hai.

### Brute force

Har gayab route jodo aur do rang dobara jaancho. Lagbhag n² / 2 pairs hain aur har jaanch ek poora walk hai.

### Optimal

Har zone ko do rangon se rango. Koi route same rang jode to bad loop pehle se hai aur jawab `-1`. Ek zone me same rang ke do hubs even steps door hain, to unke beech seedha route odd loop banata hai. Alag rang wale safe hain. To har zone ke liye `x(x-1)/2 + y(y-1)/2` jodo, 64-bit number me.

## Code likho

Input padho, `badNewRoutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:new-routes-that-would-make-an-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: pairs banane se pehle saare zones ke rang jod dena. Alag zones ke hubs kabhi loop nahi banate.

**Odd loop tab banta hai jab ek component ke same rang wale do nodes jodo.**
