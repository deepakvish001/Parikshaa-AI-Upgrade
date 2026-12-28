## Samasya

**Wo base rent aur rates nikalo jinse squared errors aur sirf rates ki penalty ka sum sabse chhota ho.**

```text
Input   Output
2       5.000000000 1.000000000
3 1 2   4.000000000 0.000000000
1 5
2 7
3 9
2 1 1
4 3
4 5
```

Apne means ke aas paas sizes -1, 0, 1 hain aur rents -2, 0, 2. Rate 4 / (2 + 2) = 1 hai, aur line ko size 2 aur rent 7 se guzarna hai, isliye base 5 hai.

## Samasya samjho

- `lam` squared rates ke sum se guna hota hai, aur errors ka sum liya jaata hai, average nahi.
- Jo feature kabhi nahi badalta uska rate 0 hota hai.
- Kamre features se kam hon tab bhi jawab ek hi hai, penalty ki wajah se.

> **Note:** Agar rent doosri tarah gina jaaye, jaise har kamre mein 100 zyada, to sirf base badalna chahiye. Yahan aisa hi hota hai, par base bhi penalty de to nahi.

## Hal tak pahuncho

### Example 1: do dukaanen

Sizes 2 aur 6, rents 10 aur 18, penalty 8. Means 4 aur 14 hain, to doori -2, 2 aur -4, 4 hai. Rate 16 / (8 + 8) = 1 hai aur base 14 - 4 = 10.

**Kyun ye example?** Penalty ke bina rate 2 hota. Dikhta hai ki rate aadha ho gaya par line ab bhi beech se guzarti hai.

### Brute force

d + 1 equations haath se likho, pehli ko chhodkar har row mein penalty, aur eliminate karo. Ye sahi hai, par pehli row mein galti aasaan hai, aur 4,000 kamron aur 20 features par plain loops dheeme hain.

### Optimal

Rates tay hon to sabse achha base bache hue ka mean hai, yaani mean rent minus rates guna mean features. Ise rakho to base gayab ho jaata hai. Bachta hai centred data par ridge: `Z.T @ Z` ke diagonal par `lam` jodo aur solve karo. Phir means se base milta hai.

## Code likho

Input padho, `rent_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d^2 + d^3) hai aur extra space O(n d) hai.

Aam galti: Ones ka column jodkar sab par penalty lagana. Base zero ki taraf khinchta hai aur har andaaza neeche aa jaata hai.

**Penalty us par lagao jo line ko jhukata hai, us level par nahi jahan line baithi hai.**
