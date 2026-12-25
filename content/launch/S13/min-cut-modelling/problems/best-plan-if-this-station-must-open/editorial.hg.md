## Samasya

**Har station ke liye use kholne wala sabse accha plan nikaalo.**

```text
Input          Output
5 2            5 5 2 3 5
6 -4 -1 -2 3
1 2
3 4
```

Sabse acche free plan ki value 5 hai. Stations 1, 2 aur 5 usme hain, to unka jawab 5 hai. Station 3 apne saath station 4 laata hai aur kul 3 ka nuksaan karta hai. Akela station 4 2 ka nuksaan karta hai.

## Samasya samjho

- Plan me wo sab hona chahiye jo uske stations ko chahiye, seedhe ya doosre stations ke zariye.
- Sawaal alag alag hain: har ek poori list se dobara shuru hota hai.
- Jo station sabse acche free plan me hai, uska jawab us plan ki value hai.

> **Note:** Station force karne se value sirf ghat sakti hai, badh nahi sakti.

## Hal tak pahuncho

### Example 1: do kamaane wale jo ek mehnge station ka intezaar karte hain

Values 5, -8 aur 1 hain, aur stations 1 aur 3 dono ko station 2 chahiye. Sabse accha free plan khaali hai, value 0. Station 2 force ho to stations 1 aur 3 ka aur koi kharch nahi, to dono khulte hain: -8 + 5 + 1 = -2. Teeno jawab -2 hain.

**Kyun ye example?** Khaali plan me sirf station 2 jodne se -8 aata, jo galat hai.

### Brute force

Saare sets `2^n` hain. Har station ke liye zero se ek flow sahi hai, par wahi bada kaam 600 baar dohrata hai.

### Optimal

Kamaane wale source se jude hain, nuksaan wale sink se, aur har shart ek unlimited edge hai. Sabse acchi free value faydon ka jod minus maximum flow hai. Station `i` ko force karna source se `i` tak ek unlimited edge jodta hai. Purana flow ab bhi sahi hai, to naya sirf bache hue network me `i` se sink tak ka flow hai. Use ghatao aur capacities wapas lao.

## Code likho

Input padho, `forcedPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-plan-if-this-station-must-run]]

Time complexity one full flow, then for each station only its extra flow hai aur extra space O(n + m) hai.

Aam galti: network ko wapas na laana, jisse ek sawaal agle ko badal deta hai.

**Jab network sirf badhta hai, to uska flow rakho aur sirf farq jodo.**
