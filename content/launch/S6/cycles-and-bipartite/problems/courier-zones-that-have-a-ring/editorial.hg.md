## Samasya

**Route network ke un zones ko gino jinme ring hai.**

```text
Input   Output
7 5     1
1 2
2 3
3 1
4 5
6 7
```

Hubs 1, 2 aur 3 ko gol ghoom kar chala ja sakta hai, to unka zone gina jaata hai. Baaki do zones me ek-ek route hai, jahan van usi route se jaakar lautti hai.

## Samasya samjho

- Zone graph ka ek connected hissa hai.
- Ring me koi route do baar nahi, isliye ek route par jaana aur aana ring nahi.
- Kai rings wala zone bhi sirf 1 jodta hai.

> **Note:** Ring khud dhoondhne ki zaroorat nahi. Ginti hi kaafi hai.

## Hal tak pahuncho

### Example 1: poonch wali ring

4 hubs lo aur routes 1-2, 2-3, 3-1 aur 3-4. Hub 1 se chalkar saare 4 hubs milte hain. Unke route counts 2, 2, 3 aur 1 hain, jod 8. Yaani 4 hubs par 4 routes, to zone me ring hai aur jawab 1.

**Kyun ye example?** Poonch wale hub par sirf ek route hai, phir bhi zone gina jaata hai. Jaanch poore zone ki hai, har hub ki nahi.

### Brute force

Har route ko baari se hatao aur dekho ki uske dono ends ab bhi jude hain ya nahi. 60000 routes aur har ek ke liye ek walk, yaani arabon steps.

### Optimal

`k` hubs ke connected group ko jude rehne ke liye `k - 1` routes chahiye, aur itne hi hon to wo bina ring ka tree hai. Uske do hubs ke beech ek aur route ring band kar deta hai. Isliye har zone me ek baar ghoomo, hubs gino aur har hub ke routes jodo. Har route dono taraf se dikhta hai, to ring tab hai jab jod kam se kam `2 × hubs` ho.

## Code likho

Input padho, `ringZones` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:courier-zones-that-have-a-ring-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: har zone ka `routes - hubs + 1` jodna. Wo extra routes ginta hai, zones nahi.

**Connected part me cycle theek tab hota hai jab edges kam se kam nodes ke barabar hon.**
