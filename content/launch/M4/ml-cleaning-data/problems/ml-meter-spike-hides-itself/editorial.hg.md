## Samasya

**Unhi readings ko do tareeke se score do aur limit se upar walon par nishaan lagao.**

```text
Input          Output
1              0 0 0 0 0 0
6 3.00         0 0 0 0 0 1
4 5 5 6 5 95
```

Alarm A 95 ko 2.24 score deta hai, jo limit 3 se kam hai, aur chup rehta hai. Alarm B use 121.41 deta hai aur bajta hai.

## Samasya samjho

- Alarm A mean aur `ddof` 0 wali standard deviation leta hai.
- Alarm B median leta hai, aur phir usse dooriyon ka median.
- Divisor 0 ho to har alarm ka apna niyam hai.

> **Note:** `n` readings mein alarm A ka koi score `n - 1` ke square root se upar nahi ja sakta. 10 ya kam readings mein wo kabhi 3 ke paar nahi jaata, spike kitna bhi bada ho.

## Hal tak pahuncho

### Example 1: ek chhoti raat

Readings 2, 4, 4, 5, 20. Mean 7 hai, squares ka sum 216, isliye standard deviation 6.57 hai aur alarm A par 20 ka score 1.98. Median 4 hai, dooriyan 2, 0, 0, 1, 16 hain aur unka median 1. Alarm B par 20 ka score 0.6745 · 16 = 10.79 hai.

**Kyun ye example?** Wahi reading ek alarm ko aam lagti hai aur doosre ko bilkul bekaar.

### Brute force

Sab kuch loops aur sorted lists se nikalo. 50,000 readings par kharch theek hai; array wala tareeka bas chhota aur tez hai.

### Optimal

Har alarm poore array par ek line hai: centre ghatao, absolute value lo, aam doori se divide karo, tulna karo. Divisor pehle nikalo aur 0 ho to alag raasta lo. 0.6745 ka factor bell jaise data mein `d` ko standard deviation ke barabar ka bana deta hai, isliye ek hi limit dono alarms ke kaam aati hai.

## Code likho

Input padho, `two_alarms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Bina dekhe `d` se divide karna. Aadhi se zyada readings barabar hon to `d` 0 hota hai, aur division se infinity aur "not a number" milta hai.

**Jis par shak hai use us scale se mat naapo jise usi ne kheench diya ho.**
