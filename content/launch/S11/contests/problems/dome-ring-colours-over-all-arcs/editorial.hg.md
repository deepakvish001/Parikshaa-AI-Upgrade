## Samasya

**Lamps ke ring ke saare n·n arcs par alag rangon ki ginti jodo.**

```text
Input       Output
5           57
1 2 1 3 2
```

3 rang aur 25 shows hain, to zyada se zyada 75. Rang 1 ke gaps me 1 aur 2 lamps, rang 2 ke gaps me 2 aur 1, aur rang 3 ka ek gap 4 lamps ka hai. Chhoote shows 4, 4 aur 10 hain, to jawab 57 hai.

## Samasya samjho

- Show ek start aur ek length hai, to poora circle har start ke liye gina jaata hai.
- Rang har us show me 1 jodta hai jisme uska kam se kam ek lamp ho.
- Jis show me rang nahi hai wo us rang ke ek gap ke andar hota hai.

> **Note:** Gap n se chhota hai, isliye uske andar ka arc kabhi poora circle nahi hota, aur har chhoota show theek ek baar gina jaata hai.

## Hal tak pahuncho

### Example 1: ek durlabh rang

4 lamps lo, rang 1 1 1 2. Rang 2 ka ek gap 3 lamps ka hai, to wo 16 me se 6 shows me nahi aur 10 jodta hai. Rang 1 ka gap 1 lamp ka hai, lamp 4 wala, to wo 15 jodta hai. Jod 25 hai.

**Kyun ye example?** Rang 1 ka gap tabhi milta hai jab ring ko band maano.

### Brute force

Har start se arc badhao aur rangon ka set rakho. Ye n·n = 10 billion steps hai.

### Optimal

Lamp numbers ko rang ke hisaab se group karo. Har rang ke liye n·n se shuru karo. Uske lamps kram me chalo, pehle se pehle wala lamp aakhri minus n maan kar. g lamps ke har gap ke liye g(g+1)/2 ghatao. Saare rangon ke gaps milkar 2n se kam hain, to kaam bas grouping ka hai.

## Code likho

Input padho, `arcColours` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dome-ring-colours-over-all-arc-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: ring ko line bana dena, ya g(g+1) ko 32 bits me nikaalna.

**Jab bahut saare segments par alag cheezon ka jod chahiye, to har cheez ke liye wo segments gino jinme wo nahi hai.**
