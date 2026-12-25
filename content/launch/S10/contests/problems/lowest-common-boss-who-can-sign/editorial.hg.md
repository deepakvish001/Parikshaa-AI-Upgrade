## Samasya

**Har request ke liye dono chains ka sabse neeche wala agent batao jiski limit kam se kam `x` ho, ya `-1`.**

```text
Input                 Output
6 3                   3
900 50 700 20 10 30   1
1 1 2 2 3             -1
6 3 600
4 5 60
4 6 1000
```

Agents 6 aur 3 agent 3 par milte hain, jo 600 sign kar sakta hai. Agents 4 aur 5 agent 2 par milte hain, jiske paas sirf 50 hai, to jawab head tak chadhta hai.

## Samasya samjho

- Dono chains par jo agents hain wo `a` aur `b` ke lowest common boss `l` ki chain hai.
- To jawab `l` se upar ki taraf pehla agent hai jiska `limit ≥ x` ho.
- Chain par limits ka koi order nahi.

> **Note:** `limit[0]` ko bahut bada number rakho. Tab jump kabhi head ke upar nahi nikalta, aur 0 par rukna matlab `-1`.

## Hal tak pahuncho

### Example 1: kamzor meeting point

Agents 1 se 5 ki line lo, limits 8, 1, 7, 1, 1. Agents 5 aur 4 ki 5 rupaye wali request agent 4 par milti hai. Agent 4 ke paas 1, agent 3 ke paas 7 hai, to jawab 3 hai, chahe head bhi sign kar sakta tha.

**Kyun ye example?** Jawab na meeting point hai, na head.

### Brute force

Har request ke liye dono chains par upar chalo aur phir chalte raho. Ek lambi line me ye karib 900 million steps hain.

### Optimal

`2^j` steps upar wale boss aur un `2^j` agents (khud agent se shuru) ki sabse badi limit ke tables banao. `a` aur `b` ko lift karke `l` nikaalo. Phir `j` bade se chhote: agar `l` se shuru tukde ki sabse badi limit `x` se chhoti hai to use paar kar jao. Aakhri step ke baad tum pehle sign karne wale agent par ho.

## Code likho

Input padho, `lowestSigners` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lowest-common-boss-who-can-sig-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: jump ke end wale agent ki limit par binary search karna, jaise limits upar badhti hon.

**Har jump ka maximum rakhne se "pehla ancestor" wala sawal seedha descent ban jaata hai.**
