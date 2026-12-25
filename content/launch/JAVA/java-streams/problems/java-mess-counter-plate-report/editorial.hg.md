## Samasya

**Har counter ke orders, serve hui plates aur alag dishes ka sorted menu print karo.**

```text
Input              Output
3                  east 1 1 rice
north 2 roti dal   north 2 4 dal,roti
east 1 rice
north 2 dal dal
```

`north` ke orders `roti dal` aur `dal dal` hain: do orders, chaar plates, aur menu `dal,roti`. `east` ne `rice` ki ek plate di.

## Samasya samjho

- `orders` records ginta hai, `plates` repeat ke saath dishes, aur `menu` har dish ek baar.
- Bina dish wala order bhi order gina jaata hai.
- Counters alphabetical order mein aate hain.

> **Note:** grouping se pehle flatten karoge to har khaali order kho jaayega.

## Hal tak pahuncho

### Example 1: beech mein khaali order

Orders `top 0`, `top 2 jam bun`, `top 1 bun`. Group `top` mein teen records hain. Flatten karne par `jam, bun, bun` milta hai: teen plates. Distinct aur sorted se `bun,jam`.

**Kyun ye example?** ek hi group se teeno cheezein alag matlab ke saath nikalti hain.

### Brute force

Har counter ke liye saare orders dobara chalo. 20000 counters hon to 400 million checks.

### Optimal

`TreeMap::new` wala `groupingBy` counters sorted rakhta hai aur har ek ko uske orders ki list deta hai, to list ka size `orders` hai. `flatMap` us group ke andar ki dish lists ko ek stream banata hai; uski lambai `plates` hai. `distinct().sorted()` aur `joining(",")` menu banate hain, aur khaali text `-` ban jaata hai.

## Code likho

Input padho, `counterReport` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T log T) hai aur extra space O(T) hai.

Aam galti: pehle saare orders par `flatMap` karke baad mein dishes group karna, jisse sirf khaali orders wala counter gayab ho jaata hai.

**Pehle records group karo, phir har group ke andar flatten karo.**
