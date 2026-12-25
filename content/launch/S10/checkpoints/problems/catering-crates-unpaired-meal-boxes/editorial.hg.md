## Samasya

**Har block me kitni dishes odd baar aati hain, unka sum nikaalo.**

```text
Input       Output
5           17
1 2 1 2 1
```

`1 2 1 2 1` me dish 1 9 blocks me odd hai aur dish 2 8 me, to sum 17 hai.

## Samasya samjho

- Block saath-saath wale boxes ka hissa hai.
- Har dish ek block me zyada se zyada 1 jodti hai.
- Sum 32 bits se bada ho sakta hai.

> **Note:** Jo dish block me do baar aaye, wo kuch nahi jodti.

## Hal tak pahuncho

### Example 1: ek dish do baar

`5 6 5` lo. Dish 5 ke prefix counts 0, 1, 1, 2 hain: do odd, do even, to 4 blocks. Dish 6 ke 0, 0, 1, 1, to phir 4. Sum 8 hai.

**Kyun ye example?** Isme dikhta hai ki khaali prefix bhi hissa leta hai.

### Brute force

Har start se block badhao aur odd dishes set me rakho. Ye karib 5 billion blocks hain.

### Optimal

Sawaal ulta karo aur har dish ka hissa jodo. Block ka count do prefix counts ka antar hai, to wo odd tab hai jab ek prefix odd ho aur doosra even. n+1 me se k odd prefixes hon to aise k(n+1-k) blocks hain. Odd prefixes stretches me aate hain, 1st copy se 2nd tak, 3rd se 4th tak, aur aage.

## Code likho

Input padho, `loneTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:catering-crates-unpaired-meal-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: khaali prefix bhoolna, jisse n nahi n+1 prefixes bante hain.

**Jab sum saare blocks par ho, to pucho ek value kitna jodti hai.**
