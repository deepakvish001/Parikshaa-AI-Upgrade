## Samasya

**Har chune hue snack ka average sabse bade average se kitna neeche hai, ye jodo, aur wahi sum per plate bhi do.**

```text
Input                 Output
1                     5.000000 8.000000 8.000000 8.000000
3 4                   5.000000 4.000000 2.666667 2.000000
6.00 9.00 4.00
2 0 1 1
4.00 6.00 9.00 9.00
```

Sabse bada average 9 hai. Average 4 aur 6 par 5 aur 3 ka nuksaan hai, aakhri do picks par kuch nahi, isliye kul 5, 8, 8, 8. Ise 1, 2, 3, 4 se divide karo to 5, 4, 2.666667, 2.

## Samasya samjho

- `means` asli averages hain. `rewards` akeli plates hain aur unmein kismat bhi hai.
- Sabse achha snack saare `k` snacks mein se liya jaata hai, sirf log wale mein se nahi.
- Divide karte waqt plates 1 se gini jaati hain.

> **Note:** Kul regret seedhi line mein chadhta rahe to khiladi ne kuch nahi seekha. Line samtal ho jaaye to picks achhe ho gaye.

## Hal tak pahuncho

### Example 1: ek badkismat plate

Averages 20 aur 14, picks 0, 1, 0, plates 11, 25, 20. Farq 0, 6, 0 hain, to kul 0, 6, 6 aur per plate 0, 3, 2. 11 wali plate kharab kismat thi, aur 25 wali plate kamzor faisla tha jo kismat se achha nikla.

**Kyun ye example?** Yahan points aur regret alag baat kehte hain, isliye points se hisaab karne par galat number milta.

### Brute force

Har plate ke liye sabse bada average phir dhoondo aur pichhle saare farq shuru se jodo. 20,000 plates aur 1,000 snacks par ye 200 million se zyada steps hain.

### Optimal

Sabse bada average badalta nahi, isliye use ek baar nikalo. `means` ko poore `picks` array se index karo to har pick ka average mil jaata hai, ghatao, aur running sum lo. Phir 1, 2, 3 se aage tak divide karo.

## Code likho

Input padho, `regret_log` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k + n) hai aur extra space O(n) hai.

Aam galti: Log ki sabse achhi plate se compare karna. Tab ek lucky plate har faisle ko kharab dikhati hai.

**Regret averages ko compare karta hai, isliye usmein kismat ki koi jagah nahi.**
