## Samasya

**Ek hidden layer wale network ko seedhe steps se train karo, har loss aur ant mein sahi chunaav ka hissa batao.**

```text
Input           Output
1               0.693147 0.197223
2 1 1 2 1 1 0   1.000000
1
-1
0 1
0
0
2 0
0 0
```

Shuru mein saare scores 0 hain, isliye loss log 2 = 0.693 hai. Sirf `w1` ka slope 0 nahi hai; step ke baad wo 1 hai, aur dono seeds sahi chhaante gaye.

## Samasya samjho

- `steps` = 0 ho to ek hi loss hai aur kuch nahi hilta.
- Penalty har chhape hue loss mein hai aur dono tables ke slopes mein bhi.
- Sahi hissa aakhri move ke baad ke weights se nikalta hai.

> **Note:** Ek achha pehla test: saare scores barabar hon to bina penalty ka loss kismon ki ginti ka log hona chahiye. Chhote weights par pehla number isse door ho to forward pass dekho.

## Hal tak pahuncho

### Example 1: ek seed, scores 0 aur 0

Shares 0.5 aur 0.5 hain aur sahi kism 1 hai. Scores ke slopes 0.5 aur -0.5 hain. Rate 1 par bias -0.5 aur 0.5 ho jaata hai, aur kism 1 ka share 0.731 tak badhta hai.

**Kyun ye example?** Ye sirf aakhri layer dikhata hai: jo zyada hai wo neeche, jo sahi hai wo upar.

### Brute force

Seeds, hidden numbers aur naap par loops. 1500 seeds aur 200 steps par 300 million se zyada chhote steps.

### Optimal

Aage jao aur `H` rakho. Error `P` hai jisme sahi kism par 1 ghata hai, `n` se divide. Purane `W2` se wapas aur `1 - H^2` guna hokar wo pehli layer tak pahunchta hai. Har table ka slope uska palta hua input guna uske peeche ka error hai, aur `lam` guna table. Phir chaaron ko hilao. Log ke liye scores mein se row ka sabse bada score ghatao.

## Code likho

Input padho, `train_sorter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps * n * h * (d + c)) hai aur extra space O(n * (h + c)) hai.

Aam galti: Pehle `W2` ko hilana aur usi se `W1` ke slopes nikaalna.

**Ek baar aage, ek baar wapas, aur tabhi hilao.**
