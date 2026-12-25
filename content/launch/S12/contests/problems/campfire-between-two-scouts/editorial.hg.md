## Samasya

**Scouts ke wo pairs gino jinke beech ke segment par theek aag ho.**

```text
Input   Output
5 0 0   3
2 2
-1 -1
3 3
-4 4
1 -1
```

Pehle sample me (-1, -1), (2, 2) aur (3, 3) dono ke ulta hai, aur (-4, 4), (1, -1) ke ulta. To kul 3 pairs.

## Samasya samjho

- Sirf aag se scout tak ki direction matter karti hai, doori kabhi nahi.
- Aag do scouts ke beech tabhi hai jab unki directions ulti hon.
- Ek jagah ke scouts alag-alag gine jaate hain.

> **Note:** Coordinates ek billion tak jaate hain, to difference do billion tak ja sakta hai aur 64 bits chahiye.

## Hal tak pahuncho

### Example 1: ek taraf do, doosri taraf teen

Aag (0, 0) par rakho, do scouts (0, 1) aur (0, 5) par, aur teen (0, -2) par. Upar ke dono scouts neeche ke teeno ke saath pair banate hain, to 6 pairs.

**Kyun ye example?** Ek hi taraf wale scouts kabhi pair nahi banate, aur jawab dono group sizes ka product hai.

### Brute force

Har pair ko cross product aur dot product se check karo. 35000 scouts par ye lagbhag 600 million checks hain.

### Optimal

Aag ko origin par le aao. Arrow (dx, dy) ko dono numbers ke gcd se divide karo. Ab ek direction wale scouts ka arrow same hai, aur ulte scouts ka arrow negative. Scouts par chalo, negative arrow ka pehle se rakha count jodo, phir apna arrow store karo.

## Code likho

Input padho, `blockedPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:campfire-between-two-scouts-run]]

Time complexity O(n log C) hai aur extra space O(n) hai.

Aam galti: decimal slope ya angle use karna. Do alag directions round hokar same number ban sakti hain.

**Directions ko angle se nahi, reduced whole numbers se compare karo.**
