## Samasya

**Screen 1 se shuru hokar Finish screen par khatam hone wale walk ke sabse zyada coins nikalo.**

```text
Input          Output
6 6 1          15
2 3 4 1 5 10
5
1 2
2 3
3 1
3 4
4 5
2 6
```

Screens 1, 2, 3 ka cycle hai, to teeno mil jaate hain. Phir 3 se 4 aur 5. Total 2+3+4+1+5 = 15.

## Samasya samjho

- Links sirf ek direction me hain.
- Screen ke coins ek hi baar milte hain.
- Walk Finish screen par rukna chahiye.

> **Note:** Mushkil cycles se aati hai. Jis group me har screen har doosri tak pahunchti hai, usme sab kuch le sakte ho.

## Hal tak pahuncho

### Example 1: ek cycle aur do branches

Screens 1 aur 2 ek doosre se judi hain, 2 se 3 aur 4 ko link hai, aur Finish sirf 4 par hai. Coins 1, 2, 9, 3. Group {3} finish nahi kar sakta, to usme jaana bekaar. Group {4} ki value 3. Group {1, 2} ke apne 3 plus best useful agla group 3, yani 6.

**Kyun ye example?** Isme zyada coins wala lubhavna dead end hai.

### Brute force

Screen aur visited set ki har state search karo. Sets 2^n se badhte hain, 20000 screens par namumkin.

### Optimal

Strongly connected groups nikalo. Tarjan kisi group ko tabhi band karta hai jab uske aage ke saare groups band ho chuke hon, to values usi kram me bhar sakte ho. Group finish kar sakta hai agar usme Finish screen ho ya wo aise group ko link kare. Tab value apne coins ka sum plus aage ke groups ki sabse badi value, ya 0. Warna -1. Jawab screen 1 ke group ki value hai. Deep recursion se bachne ke liye apna stack rakho.

## Code likho

Input padho, `mostCoins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:quiz-app-coins-until-exit-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: best path ko aise dead end me khatam hone dena jahan Finish nahi hai.

**Pehle cycles ko sikodo, phir groups par seedha DP karo.**
