## Samasya

**Second-order gain se aisa tree ugao jismein har value us range mein rahe jo uske upar ke nodes chhodte hain.**

```text
Input             Output
1                 3
4 2 5 0.0 0.5 2   0.000000 4.500000 6.500000 6.500000 4.500000
1 0
1 1 0 1
1 2 -5 1
2 1 -6 1
2 2 -7 1
1 1
1 2
2 1
2 2
0 9
```

Baarish pehle kaatti hai aur 4.5 par deewar lagati hai. Baarish 1 aur soil 2 wala group 5 chahta hai, par tab wo zyada baarish wale khet se aage nikal sakta tha, isliye 4.5 deta hai.

## Samasya samjho

- Leaf ki best allowed value wahi free value hai, sabse paas ki deewar tak kheenchi hui.
- Sirf roke gaye features ke cuts nayi deewar banate hain; saare cuts purani deewarein aage bhejte hain.
- Gain ke teeno losses mein node ki range lagti hai.

> **Note:** Har cut ko akele jaanchna kaafi nahi. Baad ka soil cut sookhe group ko geeli side se upar utha sakta hai, aur koi ek cut galat nahi dikhta.

## Hal tak pahuncho

### Example 1: do deewaron ke beech ka node

Node ki range [2, 6] hai, λ = 0. Ek side ka G = -16, H = 2: wo 8 chahti hai aur 6 paati hai. Uska loss -16 · 6 + 0.5 · 2 · 36 = -60 hai, free wala -64 nahi.

**Kyun ye example?** Isse dikhta hai ki chhota gain formula leaf ki aukaat se zyada ka vaada karta hai.

### Brute force

Har node aur cut point ke liye rows ki dono lists banao aur phir se jodo. 5000 rows aur 8 features par ek hi node lagbhag 200 million steps leta hai.

### Optimal

Node ke saare columns ek baar sort karo. Running sums har cut ke left ka G aur H dete hain; right side baaki hai. Dono values clip karo, poora loss nikaalo, mana kiye cuts chhupao aur best lo. Children ko rows ke saath unki range milti hai.

## Code likho

Input padho, `rising_tree` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(depth · d · n log n) hai aur extra space O(n · d) hai.

Aam galti: Free feature ke cut ke baad children ko phir se khuli range de dena.

**Cut do children ka kram rakhta hai; deewar unke saare vanshajon ka.**
