## Samasya

**Team A ke kam se kam aur zyada se zyada points batao, ya kaho ki table namumkin hai.**

```text
Input   Output
5       2 8
6 1 3
```

10 matches aur 20 points hain. Padhi hui lines ka sum 10 hai, to A aur B ke milakar 10 hain. 2 aur 8 se lekar 8 aur 2 tak ke splits possible hain.

## Samasya samjho

- `known` me `n - 2` padhne layak teams ke points hain, kisi bhi order me.
- Har match table me theek 2 points jodta hai.
- Galat copy se table namumkin ho sakti hai; tab `-1` print karo.

> **Note:** Neeche wala test zaroori bhi hai aur kaafi bhi, isliye match results kabhi banane nahi padte.

## Hal tak pahuncho

### Example 1: chaar teams, do lines chhupi

Chaar teams lo aur padhe hue points 6 aur 4. Chhe matches se 12 points bante hain, to A aur B ke 2 hain. Split 0 aur 2 se sorted list 0, 2, 4, 6 banti hai: iske chalte sum 0, 2, 6, 12 zaroorat 0, 2, 6, 12 poori karte hain. Split 1 aur 1 bhi pass hota hai. To A ke 0 se 2 tak hain.

**Kyun ye example?** Har chalta sum theek apni limit par hai, jisse dikhta hai ki test kitna tight hai.

### Brute force

Har match ke teeno results aazmao. `10^5` teams me karib paanch billion matches hain, to ek table bhi bhaari hai.

### Optimal

k sabse kamzor teams dekho. Unke aapas ke matches hi unhe `k(k - 1)` points dete hain, isliye ye zaroori hai. Total `n(n - 1)` ke saath ye kaafi bhi hai. To A aur B ke `T = n(n - 1) - sum` points hain. Unme se ameer se gareeb ko ek point dene par koi chhota chalta sum kabhi nahi ghatta, isliye barabar splits sabse aasaan hain. Beech wala split check karo; wo fail ho to kuch nahi chalega. Warna sabse chhoti sahi value binary search karo. Sabse badi `T` me se wo ghata kar milti hai.

## Code likho

Input padho, `smudgedRange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-league-table-two-smudged-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf ye check karna ki har chhupi team ke points 0 aur `2(n - 1)` ke beech hain.

**Tournament table ko uske sabse kamzor group par jaancho.**
