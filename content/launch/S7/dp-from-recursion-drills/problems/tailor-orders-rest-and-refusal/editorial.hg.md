## Samasya

**Har free din par tay karo ki order lena hai ya nahi, taaki pay minus penalty sabse bada ho.**

```text
Input   Output
4       9
5 1 2
4 3 0
6 2 1
3 4 0
```

Order 1 refuse karne ka 1 lagta hai aur 4 aur 6 kamane ka raasta khulta hai, jisse 9 milta hai.

## Samasya samjho

- `rest_i` din i ke baad ke wo din hain jo kaam me chale jaate hain.
- Penalty tabhi lagti hai jab wo free ho aur mana kare.
- Balance zero se neeche ja sakta hai.

> **Note:** State: ek free din i. Transition: accept karke kudo, ya refuse karke ek kadam. Base case: din n ke baad value 0.

## Hal tak pahuncho

### Example 1: teen orders

Orders (8, 1, 2), (5, 1, 0) aur (6, 1, 0) lo. Din 3 ka best max(6, −1) = 6. Din 2 ka max(5 + 6, 6 − 1) = 11. Din 1 ka max(8 + 0, 11 − 1) = 10.

**Kyun ye example?** Pehla order sabse zyada deta hai, phir bhi use mana karna behtar hai kyunki wo baad ke do orders rok deta hai.

### Brute force

Din 1 se dono choices ke saath recursion karo. Ek hi free din par kai raaston se pahunchte hain aur har baar dobara solve hota hai, worst case me karib 2 ki power n kaam.

### Optimal

Free din se Noor kitna kama sakti hai, ye is par nirbhar nahi ki wo wahan kaise pahunchi. To best[i] store karo. Use sirf baad ke dino ki entries chahiye, isliye n se 1 tak bharo. Jump ko season ke ant par rok do. Har din ka kaam constant hai.

## Code likho

Input padho, `bestBalance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailor-orders-rest-and-refusal-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: busy rehte aaye orders par bhi penalty lagana, ya table aage ki taraf bharna jabki use baad ke din chahiye.

**Jab choice aage dekhe, to table peeche se bharo.**
