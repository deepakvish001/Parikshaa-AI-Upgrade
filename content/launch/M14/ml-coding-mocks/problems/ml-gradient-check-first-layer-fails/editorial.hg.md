## Samasya

**Do layer wale network ki pehli weights aur bias ke slopes theek karo.**

```text
Input     Output
1         1.250000
2 1 2 1   1.000000 1.000000
1         1.000000 -1.000000
-1        0.750000
2         -1.000000
3         -0.500000
1 -1
0.5 0
2
1
0
```

Row 1 mein sirf pehla hidden number zero se upar hai, row 2 mein sirf doosra. Toota program row 1 mein dono kholta tha aur row 2 mein koi nahi.

## Samasya samjho

- Loss rows par mean hai, isliye har slope bhi rows par mean hai.
- Band hidden number apni weights ko koi slope nahi deta, sirf us row mein.
- Theek 0 ko band maana jaata hai.

> **Note:** Jo checks mil gaye wo saboot nahi the. Ek row par sum aur mean ek hi hain, aur jab slopes aur Z ke sign ek jaise hon to galat gate chhup jaata hai.

## Hal tak pahuncho

### Example 1: ek row, sab kuch ek ek

x = 1, w1 = 2, b1 = 1, w2 = 3, b2 = 0, y = 10. Phir Z = 3, P = 9, error -1 hai. H par wapas aaya slope -3 hai. Z zero se upar hai, isliye wo guzarta hai: w1 aur b1 dono ke slope -3 hain. Toota program use rok deta hai, kyunki -3 zero se neeche hai.

**Kyun ye example?** Ye sabse chhota case hai jisme number khula hai aur slope zero se neeche.

### Brute force

Row, hidden number aur input par ek ek karke jao aur jodo. 1500 rows, 60 inputs aur 100 hidden numbers par har taraf 9 million steps.

### Optimal

Maximum nudge ko wahin guzarne deta hai jahan uska apna input zero se upar ho, isliye gate `z > 0` hai. Errors shuru mein hi `n` se divide ho chuke hain, isliye pehli layer ke bias ko rows par seedha sum chahiye, jaise `b2` mein hai.

## Code likho

Input padho, `loss_and_slopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * h * (d + m)) hai aur extra space O(n * (h + m)) hai.

Aam galti: Gate ko sirf inputs guna weights se theek karna: bias bhi Z ko zero ke paar le jaata hai.

**Forward pass gate lagata hai, backward pass bas unse guzarta hai.**
