## Samasya

**Jaal nikaalne ka wo kram dhoondho jisme sabse kam machhliyan khoyen.**

```text
Input   Output
2 5     43
3 8
1 10
```

Naav 5 se chalti hai, jaal 3 (rate 1) aur 8 (rate 10) par hain. Pehle 8 par jaane me 3 minute, phir bahaav ke khilaaf 10 minute wapas. Nuksaan 30 aur 13, total 43. Ulta raasta 94 leta hai.

## Samasya samjho

- Jaal tabhi nuksaan band karta hai jab use nikaal liya jaaye.
- Chhoti position ki taraf jaane me dugna waqt lagta hai.
- Raaste me aane wale jaal nikalte jaate hain.

> **Note:** Nuksaan rate aur nikaalne ke minute ke gunanfal ka jod hai, isliye kram bahut matter karta hai.

## Hal tak pahuncho

### Example 1: ameer jaal ko intezaar nahi karana

Shuruaat 10, jaal 8 par rate 1 aur jaal 13 par rate 6. Pehle right jaane par jaal minute 3 aur 13 par nikalte hain, nuksaan 18 + 13 = 31. Pehle left jaane par minute 4 aur 9, nuksaan 4 + 54 = 58. To pehle right behtar hai.

**Kyun ye example?** Isse dikhta hai ki rate aur bahaav disha kaise tay karte hain.

### Brute force

Jaalon ka har kram aazmaao aur nuksaan jodo. Kram factorial ki tarah badhte hain, 1000 jaalon ke liye bahut zyada.

### Optimal

Nikale jaal hamesha shuruaat ke aas paas ek block hote hain, to state block `i..j` aur naav wala sira hai. Beeta waqt rakhne ki zaroorat nahi: naav `t` minute chale to block ke bahar ka har jaal `rate × t` khota hai, ise turant jod lo. State se left ya right ke agle jaal par jao. Shuruaat ko rate 0 wala jaal maan kar list me daalo. Karib do million aasaan steps.

## Code likho

Input padho, `leastLoss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:boat-nets-current-spoil-least-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: bahaav bhool kar dono disha ka daam ek jaisa maanna; tab raasta galat jagah mudta hai.

**Jab intezaar mehenga ho, har chaal par sab intezaar karne walon ka kharch jodo.**
