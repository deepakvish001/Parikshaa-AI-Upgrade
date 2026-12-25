## Samasya

**Do jeep se waterholes order me karo, har ek lagataar zyada se zyada `d` din, sabse kam driving me.**

```text
Input      Output
4 2 0 10   4
1 9 2 8
```

Jeeps dono siron par rehti hain aur baari baari jaati hain, total 4.

## Samasya samjho

- Dino ka order tay hai.
- Sirf chuni hui jeep hilti hai, aur jahan pahunchti hai wahin rehti hai.
- Limit lagataar dino par hai, jeep ke total par nahi.

> **Note:** Dono positions aur streak wali state bahut badi hai, isliye sirf badlaav ke pal dekho.

## Hal tak pahuncho

### Example 1: ek chhota block aur phir badlaav

Maano jeep din 3 ke baad aur phir din 5 ke baad badalti hai. Din 3 ke baad khali jeep `a_3` par ruki hai. Ek jeep din 4 aur 5 chalti hai, `a_4` pahunchne ke baad `|a_5 - a_4|`, aur din 6 par doosri jeep `a_3` se `a_6` jaati hai.

**Kyun ye example?** Isse dikhta hai ki agle badlaav ko bas khali jeep ki jagah chahiye, jo `a_3` hai.

### Brute force

`2^n` choices try karo. Badlaav dino wala DP jo ek ek karke peeche dekhe wo `O(n · d)` hai, billions tak.

### Optimal

`F[i]` wo sabse sasta cost hai jab din `i` aur `i + 1` alag jeep lete hain, `a_{i+1}` tak ki drive milakar. `i - j ≤ d` wale `F[j]` se ek jeep `j+1` se `i` ki chain chalti hai (prefix sums ka farak) aur doosri `a_j` se `a_{i+1}` jaati hai. Absolute value ko `a_j ≤ a_{i+1}` ke hisaab se todo, aur `a_j` ke order wale do minimum tree rakho, purane din hatate jao. Pehla block alag handle karo, kyunki wahan khali jeep `s` ya `t` par hai.

## Code likho

Input padho, `leastDriving` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-jeeps-tired-drivers-waterh-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: paas wali jeep bhejna, ya bhoolna ki pehli jeep koi bhi ho sakti hai.

**DP sirf wahan rakho jahan choice badalti hai; tab doosri jeep ki jagah pata hoti hai.**
