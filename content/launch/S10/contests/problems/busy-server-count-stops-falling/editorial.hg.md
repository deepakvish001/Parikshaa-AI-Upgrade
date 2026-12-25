## Samasya

**Batao busy servers ki ginti kab badalna band karti hai, aur aakhri ginti kya hai.**

```text
Input         Output
6             2 4
2 3 1 3 4 6
```

Server 5 ek second baad khaali hai aur server 4 do second baad. Loop `1 2 3` aur server 6 busy rehte hain.

## Samasya samjho

- Saari queues ek saath chalti hain.
- Ek server ke paas kai queues ho sakti hain par wo ek baar gina jaata hai.
- `to[i] = i` wala apni queue hamesha rakhta hai.

> **Note:** Queue kabhi gum nahi hoti; wo bas loop ki taraf badhti hai.

## Hal tak pahuncho

### Example 1: ek chain

1 se 1, 2 se 1, 3 se 2: busy servers 3, phir `1 2`, phir sirf `1`. To t = 2 aur ginti 1.

**Kyun ye example?** Sabse lambi chain time tay karti hai.

### Brute force

Busy set ko second-dar-second aage badhao. `10^5` servers ki chain me lagbhag `5·10^9` steps lagte hain.

### Optimal

Server second `t` par tabhi busy hai jab `t` arrows ki koi chain us par khatam ho. Jis par koi arrow nahi aata wo second 1 se khaali hai. Aise sab hatao, phir wo jinke ab koi arrow nahi bache, aur aise hi. Round `r` theek wahi servers hataata hai jo second `r` par khaali hote hain, to rounds ki ginti hi `t` hai. Jo kabhi nahi hate wo loops par hain aur hamesha busy hain.

## Code likho

Input padho, `steadyMoment` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:busy-server-count-stops-fallin-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Node ko sabse gehre child ki jagah aakhri handle hue child ki depth dena.

**Jab har node se ek arrow ho, to leaves se chhilo: tails aur loops dono mil jaate hain.**
