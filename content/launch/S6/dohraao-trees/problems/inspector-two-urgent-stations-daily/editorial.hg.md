## Samasya

**Roz do jaanch, sabse urgent pehle, simulate karo aur urgency guna din jodo.**

```text
Input         Output
6             61
2 3 5 9 1 4
1 1 2 2 3
```

Din 2 par stations 3 aur 2 liye jaate hain kyunki wo din 1 ke baad open hue. Station 4 station 2 check hone ke baad hi open hota hai, to wo din 3 tak rukta hai.

## Samasya samjho

- Station parent check hone ke agle din open hota hai.
- Roz do jaanch, ya ek agar ek hi open ho.
- Tie me chhota number jeetta hai.

> **Note:** Jawab 32-bit integer se bada ho sakta hai.

## Hal tak pahuncho

### Example 1: do branches wala junction

Urgency 5, 1, 2, 9 lo jahan stations 2 aur 3 station 1 se, aur station 4 station 3 se judta hai. Din 1 ka cost 5. Din 2 par 3 aur 2 check, cost 4 aur 2. Din 3 par station 4, cost 27. Total 38 hai.

**Kyun ye example?** Sabse urgent station gehra hai, to use jaldi nahi le sakte.

### Brute force

Har din har station dekh kar open wale dhundo. Lambi line me 100000 din lagte hain, aur har din 100000 jaanch.

### Optimal

Open stations sirf checked wale hatne aur unke children judne se badalte hain. Urgency aur number se ordered heap agla pick turant deta hai. Do tak nikaalo, cost jodo, aur tabhi unke children push karo.

## Code likho

Input padho, `waitingCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:inspector-two-urgent-stations-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: pehle pick ke turant baad children push karna, jisse child usi din check ho jaata hai.

**Naya kaam din khatam hone ke baad hi kholo.**
