## Samasya

**Batao saare kamre kab khud jaate hain, ya circle ki wajah se naamumkin hai.**

```text
Input     Output
4 3       11
3 5 2 4
1 3
2 3
3 4
```

Kamra 3 ko kamra 1 aur 2 me se slow wale ka intezaar hai, yaani kamra 2 ghante 5 par. Phir kamra 3 ko 2 ghante aur kamra 4 ko 4 ghante aur, kul 11.

## Samasya samjho

- `t_i` kamra `i` ki khudai ka time hai.
- Kamra tabhi shuru hota hai jab usse pehle wale saare kamre poore hon.
- Jo kamre ek doosre par depend nahi karte, wo saath khudte hain.

> **Note:** Jawab 4·10^13 tak ja sakta hai, isliye 64-bit integer lo.

## Hal tak pahuncho

### Example 1: slow chhota raasta

3 kamre lo, times 2, 9 aur 3, rules `1 3` aur `2 3`. Kamra 1 aur 2 ghante 2 aur 9 par khatam. Kamra 3 ghante 9 se shuru hokar 12 par khatam.

**Kyun ye example?** Tez parent wala kamra bhi slow parent ka intezaar karta hai, isliye sabse bada finish lete hain, pehla nahi.

### Brute force

Saare rules baar-baar lagao jab tak koi start time badle. 40000 kamron ki chain me 40000 rounds of 40000 rules lag sakte hain.

### Optimal

Kamra tab process karo jab usse pehle wale saare ho chuke hon. Uska end `start + t` hai. Ye end har baad wale kamre ke start ki neeche ki seema hai, sabse bada rakho. Circle wala kamra kabhi ready nahi hota, isliye `n` se kam kamre process hon to `-1`.

## Code likho

Input padho, `nestReadyHour` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ant-nest-finishing-hour-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: saare times jod dena, ya circle check bhool jaana.

**Bina circle wale graph me longest path topological order ka ek pass hai.**
