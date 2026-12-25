## Samasya

**Length d ka wo hissa batao jisme sabse zyada gaon hon, aur uska pehla gaon.**

```text
Input    Output
6        4 5
11 2 3
5 4 5
12 0 6
2 0 0
9 0 0
20 0 0
7
```

Kram me milestones 2, 5, 9, 11, 12, 20 hain. 5 se 12 ka group 7 lamba hai aur usme chaar gaon hain.

## Samasya samjho

- Hisse ke dono sire ginte hain.
- Tie par chhota pehla milestone jeetta hai.
- Hisse ko kisi gaon se shuru maan sakte ho.

> **Note:** Tree me gaon pehle se kram me hain, to sort karne ko kuch nahi.

## Hal tak pahuncho

### Example 1: do group

Milestones 1, 2, 3, 8, 9 aur d = 2. Window 1, 2, 3 tak badhti hai, teen gaon. 8 par start seedha 8 par aata hai. Group 8, 9 chhota hai, to jawab 3 1.

**Kyun ye example?** Baayan sira ek saath kai kadam chalta hai.

### Brute force

Har gaon se shuru karke andar ke saare gaon gino. 30000 gaon par karib 900 million checks.

### Optimal

Tree ko inorder padho. Ek start index rakho. Har end ke liye jab tak fark d se zyada ho start badhao. Best tabhi badlo jab window strictly badi ho, isse tie par pehli wali rehti hai.

## Code likho

Input padho, `bestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:highway-shuttle-covers-most-vi-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: start ko ek-ek badhane ki jagah seedha end par le aana.

**Sorted data aur window ko bas ek pass chahiye.**
