## Samasya

**Jobs ko do cages me chhote runs ke saath baanto taaki total travel sabse kam ho.**

```text
Input     Output
6 2 3 3   29
6 4
7 10
4 5
6 8
7 3
4 9
```

Jobs 1-2, 3-4 aur 5-6 ke runs 11, 5 aur 13 ke hain, kul 29. Teen jobs ka run allowed nahi hai.

## Samasya samjho

- Khaali travel aur bhara travel dono ginte hain.
- Bhara hissa `|from[i] - to[i]|` har plan me same hai.
- `limit` ek cage ke lagataar jobs ginta hai, uske saare jobs nahi.

> **Note:** Jis cage ne aakhri job kiya wo `to[i]` par hai, isliye uska level kabhi rakhna nahi padta.

## Hal tak pahuncho

### Example 1: teen jobs, limit 2

Dono cages level 1 par shuru hote hain. Jobs isi order me 1→5, 5→6 aur 1→2 hain. Ek cage jobs 1 aur 2 karta hai, travel 4 + 1 = 5. Doosra abhi bhi level 1 par ruka hai aur job 3 travel 1 me karta hai. Total 6 hai.

**Kyun ye example?** Aaram ka level aakhri badlaav ke moment se tay hota hai, yahan shuruaat se.

### Brute force

Aaram ka level aur run ki length rakho. Har job ke liye karib n · limit states, jo n = 60000 ke liye bahut zyada hain.

### Optimal

Maano job `k` ek run shuru karta hai. Doosra cage `to[k - 1]` par ruka hai, to akela `k` state bata deta hai. Agar agla badlaav job `i` par hai, to run me `i - k` jobs hain, zyada se zyada `limit`. Travel ke prefix sums ke saath chalti window par `value[k] + |to[k - 1] - from[i]|` ka minimum chahiye. Levels par do segment trees `value - level` aur `value + level` rakhte hain. Ek level ke liye sirf sabse nayi shuruaat rakho: jab wo bani, dono cages usi level par the, to badalna aage chalne se mehnga nahi tha.

## Code likho

Input padho, `leastTravel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-cages-short-runs-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: purani shuruaat ke jaane par level saaf kar dena, jabki wahan ek nayi shuruaat baithi hai.

**State ko us moment se batao jisne use banaya.**
