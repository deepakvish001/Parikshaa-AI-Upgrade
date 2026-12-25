## Samasya

**Har junction ke liye chance nikalo ki bhatakta wagon workshop me rukega.**

```text
Input       Output
5           1 249561089 499122177 748683265 0
1 0 0 0 2
1 2 3 4
```

Line par har saada junction apne do padosiyon ka average hai, to values 1 se 0 tak barabar girti hain.

## Samasya samjho

- Sheds fix hain: workshop 1, scrap 0.
- Saada junction har padosi par barabar chance se jaata hai.
- Har start ka apna jawab hai.

> **Note:** Ye absorbing Markov chain hai: states junctions hain, aur sheds aise states hain jinhe chhodte nahi.

## Hal tak pahuncho

### Example 1: ek saada junction jiske dono taraf shed ho

Line lo: workshop, saada, saada, scrap, aur saade values x aur y kaho. To x = (1 + y)/2 aur y = (x + 0)/2. Isliye x = 1/2 + x/4, yaani x = 2/3 aur y = 1/3.

**Kyun ye example?** Dono unknowns ek dusre par depend karte hain, to seedha order nahi milta.

### Brute force

Saari n equations Gaussian elimination se solve karo. Lagbhag n^3 steps, 50000 ke liye namumkin.

### Optimal

Har junction ka upar ek hi link hai, to x(v) = A(v) + B(v) x(parent) rakho. Sheds me B = 0. d padosiyon wale saade junction me d x = x(parent) + children ka sum (A + B x). x wale terms baayein le jao: (d - sum B) x = x(parent) + sum A. To B = 1/(d - sum B) aur A = B times sum A. Real number me divisor positive hai, kyunki har child ka B 1 tak hai aur parent bhi hai; root par chalta hai kyunki koi shed maujood hai. Parents ke number chhote hain, to ek ulta pass A aur B deta hai aur ek seedha pass saari values.

## Code likho

Input padho, `workshopChance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-lost-wagon-workshop-chan-run]]

Time complexity O(n log P) hai aur extra space O(n) hai.

Aam galti: divisor d le lena, jo bhool jaata hai ki wagon child se wapas aa sakta hai.

**Tree me har node ko uske parent ke terms me likh kar equations solve karo.**
