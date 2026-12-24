## Samasya

**Ek pool rakho jahan players aate, jaate aur place se chune jaate hain.**

```text
Input   Output
6       1
J 10    1
J 20    1
J 30    1
L 10    30
P 0     20
P 5
```

Line 10, 20, 30 se 10 hatta hai, aur 30 place 0 par aata hai. Phir r = 0 se 30 aur r = 5 se place 5 % 2 = 1 milti hai, jahan 20 hai.

## Samasya samjho

- `pick` kisi ko nahi hatata.
- `leave` ke baad ki places niyam se tay hain: aakhri player gap bharta hai.
- `r` random generator ki jagah hai, taaki tests exact jawab jaanch sakein.

> **Note:** Asli app me `r` random hota. Use bahar se dena random choice ko testable banata hai.

## Hal tak pahuncho

### Example 1: beech se hatana

4, 5, 6 aur 7 join karte hain. Line 4, 5, 6, 7 hai. Player 5 jaata hai: 7 place 1 par aata hai, line 4, 7, 6. r = 4 wala pick place 4 % 3 = 1 padhta hai, yaani 7.

**Kyun ye example?** Isse dikhta hai ki sirf ek player hilta hai, baaki wahi rehte hain.

### Brute force

Sirf line rakho aur player ko usme dhoondho. Har join ya leave poora pool dekh sakta hai, 80000 calls me karib ek billion steps.

### Optimal

Place se chunne ke liye array chahiye. Player dhoondhne ke liye id se place ka map. Dikkat bas array ke beech bane gap ki hai. Use aakhri player se bharo, map me us player ki place badlo, array pop karo aur jaane wale ko map se mitao. Sab steps average O(1) hain. Jaane wale ko sabse aakhir me mitao, taaki wo aakhri player ho tab bhi sahi chale.

## Code likho

Ek `CheckPool` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:league-fitness-check-pick-run]]

Time complexity O(1) average per call hai aur extra space O(q) hai.

Aam galti: hile hue player ki place update karna bhool jaana. Tab uska agla `leave` galat place hatata hai.

**Chunne ke liye array, dhoondhne ke liye map, gap bharne ke liye aakhri element.**
