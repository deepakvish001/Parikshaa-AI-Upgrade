## Samasya

**Platforms ko kam se kam hilao taaki har seedhi fit ho.**

```text
Input         Output
4             4
10 18 12 19
1 2 5
1 3 6
2 1 4
```

Upar wala 10 par rehta hai. Platform 2, 3 metre hilta hai, platform 3, 1 metre, platform 4 wahin rehta hai: kul 4.

## Samasya samjho

- Seedhi ke dono siron ka sirf antar maayne rakhta hai.
- Gehraai 10^9 tak ho sakti hai, isliye gehraaiyon par koi table nahi aa sakti.

> **Note:** f(x) platform ke hisse ka sabse kam kharch hai jab wo x par latka ho. Ye convex hai: girta hai, flat hota hai, phir badhta hai.

## Hal tak pahuncho

### Example 1: ek seedhi

18 par akele platform ka dono side ka mod 18 hai. Uski seedhi 2 se 5 metre ki hai. Parent ke liye 13 se 16 tak kharch 0 hai: left mod 18 - 5 ho gaya aur right mod 18 - 2.

**Kyun ye example?** Window naye mod nahi jodti. Wo bas dono sides ko alag khichti hai.

### Brute force

Saari gehraaiyon ki table me har platform ke liye billions of cells chahiye.

### Optimal

Girne wali side ke mod ek heap me aur badhne wali side ke doosre me rakho, har ek ka ek shift. Seedhi left shift me -h aur right shift me -l jodti hai. max(0, a - x) jodna ho, to a ko right heap me daalo, sabse chhota r left heap me le jao aur a - r kharch do. Doosri side iska ulta hai. Jab children milte hain, chhote ke mod bade me jodo. Har mod O(log n) baar hilta hai.

## Code likho

Input padho, `leastShift` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hanging-platforms-in-the-shaft-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: left ko left se aur right ko right se jod dena. Sabse neeche wale hisse door ho sakte hain, aur tab sabse kam kharch badhta hai.

**Tree par convex kharch matlab do heaps, do shifts aur ek number.**
