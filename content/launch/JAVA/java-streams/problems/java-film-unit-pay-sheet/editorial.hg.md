## Samasya

**Har worker ki kai rows se naam ke order mein ek ek card kaise banayein?**

```text
Input        Output
4            arun 3 3 1 400
sita 9 500   sita 9 5 3 800
arun 3 400
sita 2 300
sita 5 0
```

arun ki ek row hai. sita ki teen hain: scene 9 se shuru, scene 5 par khatam, aur pay 500 + 300 + 0.

## Samasya samjho

- `first` aur `last` list ke order se aate hain, isliye wo minimum aur maximum nahi hain.
- Total 3 * 10^13 tak ja sakta hai, isliye `long` chahiye.

> **Note:** map `TreeMap` hona chahiye.

## Hal tak pahuncho

### Example 1: teen rows ka merge

`dev` ki rows lo: scene 7 pay 2, scene 4 pay 3, scene 8 pay 1. Har row ek din ka card banti hai. Pehle do merge karo to `(7, 4, 2, 5)`. Use teesre ke saath merge karo to `(7, 8, 3, 6)`. Merge mein left card pehle wala hota hai, isliye `first` left se aur `last` right se aata hai.

**Kyun ye example?** sabse chhota scene 4 na pehla hai na aakhri.

### Brute force

Har alag naam ke liye saari rows dobara filter karo. 30000 alag naam hon to 900 million checks lagte hain.

### Optimal

`Collectors.toMap` key, value, merge aur map maker leta hai. Value ek row ko ek din ka card banati hai. Merge tabhi call hota hai jab key pehle se ho; use purana card pehle aur naya doosra milta hai. Days aur totals jud jaate hain. `TreeMap::new` naam sorted rakhta hai. Kaam ek pass hai, har row par ek map lookup.

## Code likho

Input padho, `paySheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: merge function chhod dena; pehla dohraya naam hi `IllegalStateException` throw karta hai.

**Har `toMap` ko ye jawab chahiye: "key dobara aayi to?".**
