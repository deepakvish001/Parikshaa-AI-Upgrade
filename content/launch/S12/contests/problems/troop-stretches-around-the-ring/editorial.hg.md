## Samasya

**Har join ya leave ke baad ring par same troop wale blocks ki ginti batao.**

```text
Input   Output
4 5     3
1 1 2   2
1 3 4   1
1 2 4   2
2 2     2
2 2
```

Pehle sample me troops milne par stretches 3 se 1 tak girte hain. Scout 2 nikalta hai to uski seat aur baaki milkar 2 stretches banate hain.

## Samasya samjho

- Seats kabhi nahi hilti; sirf troops badalte hain.
- Leave sirf us ek scout ko uske troop se alag karta hai.
- Aakhri seat aur pehli seat padosi hain.

> **Note:** Ek troop kai alag stretches par baith sakta hai, to troops aur stretches alag ginti hain.

## Hal tak pahuncho

### Example 1: do ko jodo, phir teesre ko

3 scouts lo. 1 aur 3 ko jodo: seats 3 aur 1 ek stretch hain aur seat 2 doosri, to 2. 2 ko 1 se jodo: koi padosi jodi alag nahi, phir bhi ring 1 stretch hai.

**Kyun ye example?** Isme ring ka ghoomna aur ek troop wala khaas case dikhta hai.

### Brute force

Saari seats scan karke recolour karo aur har event ke baad dobara gino. Ye billions of steps hain.

### Optimal

Naya stretch theek wahin shuru hota hai jahan do padosi alag hain, to wo ginti rakho aur kam se kam 1 print karo. Har troop apne members ki linked list rakhta hai. Jodne ke liye chhote troop ke members ek-ek karke le jao aur har ek ke aas-paas ke do jode theek karo. Leave ke liye ek scout ko nayi list me le jao. Scout kam hi hilta hai, kyunki join se hilne par uska troop kam se kam dugna ho jaata hai.

## Code likho

Input padho, `countStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:troop-stretches-around-the-rin-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: sizes compare kiye bina doosra troop move karna, ya ring ek troop hone par 0 print karna.

**Jawab ko padosi jodon par sum ki tarah rakho, aur chhoti taraf recolour karo.**
