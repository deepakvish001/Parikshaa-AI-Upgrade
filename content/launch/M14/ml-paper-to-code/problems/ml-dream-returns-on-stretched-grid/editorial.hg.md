## Samasya

**Sapnon ke ek batch ko returns, critic loss, actor loss aur har loss ke apne logits par dhakke mein badlo.**

```text
Input                 Output
1                     0.00000000 0.50000000 1.09861229 0.38034460 0.44346279 0.45871521
1 1 1 3 2             0.64872127
1 0.9 0.95 0.99 0.1
0.5
0
0 0 0
0 0 0
0 0 1
```

Return 0.648721 bins 0 aur 1.718282 ke beech hai, isliye upar wale ko 0.377541 milta hai. Critic ke saare logits barabar hain, isliye har log chance -log 3 hai aur target kuch bhi ho loss 1.098612 hai.

## Samasya samjho

- Step `H` ki value ulte safar ki shuruaat hai, par uska apna koi loss nahi.
- Scale pehle update hota hai aur turant istemaal hota hai.
- Percentiles saare sapnon ko ek saath dekhte hain.

> **Note:** Ek row ke liye critic ka gradient softmax minus target hai, isliye koi entry 1 se upar nahi jaati, 10,000 ke return par bhi nahi. Squared error 1 ke return se 10,000 guna zyada dhakka deta.

## Hal tak pahuncho

### Example 1: door bins par 4 ka return

Padosi 1.72 aur 6.39 hain. Neeche wale ko (6.39 - 4) / 4.67 = 0.51, upar wale ko 0.49, aur 0.51 · 1.72 + 0.49 · 6.39 = 4.01, rounding tak wahi return. Logs se baantte to neeche wale ko 0.39 milta aur mean 4.56 hota.

**Kyun ye example?** Isse dikhta hai ki doori wahin naapni hai jahan mean liya jaata hai.

### Brute force

Har row ke liye softmax ke derivatives ki K by K table nikalo aur har logit ke liye K terms jodo.

### Optimal

Saari values ek saath decode karo, saare sapnon ke liye steps par ulta chalo, aur left bin dhoondne se pehle returns ko grid mein clip karo. Derivative tables simat jaati hain: critic ke liye softmax minus target; actor ke liye scaled advantage guna (softmax minus one-hot), plus `eta · pi · (log pi + entropy)`.

## Code likho

Input padho, `update` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(U B H (K + A + \log(B H))) hai aur extra space O(B H K) hai.

Aam galti: Divisor ko 1 se neeche jaane dena. Rewards kam milte hon to range lagbhag 0 hota hai aur actor noise ke peeche bhaagta.

**Target par bharosa karne se pehle use decode karo: wahi number wapas aana chahiye.**
