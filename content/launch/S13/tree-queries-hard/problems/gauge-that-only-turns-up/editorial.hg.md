## Samasya

**Har walk ke liye gino ki sirf upar jaane wali sui kitni baar hilti hai.**

```text
Input       Output
5 5         3
1 1 2 2     1
4 2 6 3 1   2
2 4 3 0     1
2 3 4 5
1 1 7
2 4 3 2
2 4 3 3
```

Chauthi walk me gauge 3 par shuru hota hai. Cave 4 ka level 3 barabar hai, to pehla turn cave 1 ke level 7 par hai, aur baad me usse upar kuch nahi.

## Samasya samjho

- Walk ki direction hai; wapas ka raasta alag count de sakta hai.
- `h` shuru ki value hai, turn nahi.
- Sirf strictly bade levels ginte hain.

> **Note:** Do halves ko seedha jod nahi sakte: pehla half tay karta hai ki doosre me naya kya hai.

## Hal tak pahuncho

### Example 1: chaar caves ki line

Levels 3, 5, 4, 6 hain. Halves 3, 5 aur 4, 6 hain. Doosre half ke liye stored number 5 se gina jaata hai: sirf 6, to 1. h = 4 ke saath pehla half 1 turn (5) deta hai, plus stored 1: milakar 2. h = 5 ke saath pehla half chhoot jaata hai, aur doosra half 1 deta hai.

**Kyun ye example?** Isme dono cases dikhte hain: pehla half sui se upar jaata hai, ya nahi jaata.

### Brute force

Har raaste par cave by cave chalo. Line me 60000 caves aur 30000 lines ho to ye 1800 million steps hain.

### Optimal

Har block me uska maximum rakho. Agar pehle half me `h` se upar ka level hai, to sui wahan se is half ke maximum par nikalti hai, har `h` ke liye. To doosre half ke turns fixed hain: unhe store karo. Phir sirf pehla half ginna bachta hai. Agar aisa level nahi, to sirf doosra half bachta hai. To ek block O(log n) hai, aur ek badlaav O(log n) blocks theek karta hai. Tree ke liye heavy chains lo aur number dono directions ke liye store karo. `u` se upar chadho, phir `v` tak neeche jao, aur sui saath le jao.

## Code likho

Input padho, `gaugeTurns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gauge-that-only-turns-up-run]]

Time complexity O(n · log n + q · log² n) for a line, at most O(q · log³ n) in general hai aur extra space O(n) hai.

Aam galti: turn se turn par jump karna. Line me levels badhte hon to ek walk me hazaaron turns hote hain.

**Jo half paar hota hai wo state ko reset kar deta hai, to uske baad ka hissa store ho sakta hai.**
