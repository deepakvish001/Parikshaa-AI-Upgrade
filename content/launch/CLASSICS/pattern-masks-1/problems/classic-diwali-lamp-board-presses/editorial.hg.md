## Samasya

**Board ke saare lamps bujhane ke liye kam se kam button presses batao, ya `-1`.**

```text
Input   Output
1 4     1
1110
```

Sirf doosra button lamps 1, 2 aur 3 ko palatta hai aur lamp 4 ko bujha rehne deta hai, to 1 press kaafi hai.

## Samasya samjho

- Board par zyada se zyada 20 lamps hain, to ek integer me poora board aa jaata hai.
- Har button ka ek tay mask hai, yaani wo lamps jinhe wo palatta hai.
- Button do baar dabane se asar ulta ho jaata hai, to har button 0 ya 1 baar chalta hai.

> **Note:** XOR ko order se farak nahi padta, to sirf chune hue buttons ka set matter karta hai.

## Hal tak pahuncho

### Example 1: 2 by 2 board jisme ek lamp jal raha hai

2 by 2 board lo jisme sirf upar left wala lamp jal raha hai. Har button chaar me se teen lamps palatta hai. Baaki teen buttons dabane par upar left lamp teen baar aur har doosra lamp do baar palatta hai, to jawab 3 hai.

**Kyun ye example?** Ek press paas lagta hai, par wo do bujhe lamps jala deta hai. Sahi jawab me teen presses lagte hain, to greedy chunav safe nahi.

### Brute force

Boards par search karo: shuru wale board se har button try karo aur dekhe hue boards yaad rakho. Ye sahi hai, par har step naya board banata hai aur 20 lamps par Python me slow hai.

### Optimal

Jawab buttons ka ek set hai, har button ek bit. `effect[s]` rakho, yaani set `s` se palte gaye lamps. Ek button jodne par list dugni hoti hai: har purane set ka ek judwa banta hai jisme us button ka mask XOR hota hai. Phir har `s` dekho jiska `effect[s]` shuru wale board ke barabar hai, aur sabse kam one bits rakho.

## Code likho

Input padho, `fewestPresses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-diwali-lamp-board-pres-run]]

Time complexity O(2^(r·c)) hai aur extra space O(2^(r·c)) hai.

Aam galti: padosi ko ek row ke end se agli row ke shuru me jaane dena, kyunki lamps bits ki ek line me hain.

**Jab order matter na kare aur do baar karna ulta kar de, to chunav ek subset hai.**
