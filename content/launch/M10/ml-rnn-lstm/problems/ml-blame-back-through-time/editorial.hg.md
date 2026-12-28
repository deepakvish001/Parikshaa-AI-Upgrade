## Samasya

**Recurrent tagger ka loss nikaalo aur paanchon weights ke liye us loss ka exact slope.**

```text
Input       Output
1           0.244450
1 2 1 1 2   -0.107074
1 0         -0.194171
-1 0        -0.362028
1           -0.139231 0.139231
1           -0.216865 0.216865
0
1 -1
0 0
```

Nishaan wala step apni state par -0.433730 slope deta hai, apne tanh ke andar -0.254954, aur state 0.761594 se milkar U ke liye -0.194171.

## Samasya samjho

- `Y` mein `-1` tukde ko loss se hatata hai, states se nahi.
- $M$ poore batch ke nishaan wale tukde ginta hai, har row ke alag nahi.
- `db` aur `dc` slopes ke sum hain, kyunki bias ka input 1 hai.

> **Note:** Ek backward pass ka kharch lagbhag ek forward pass jitna hai, weights chahe kitne bhi hon.

## Hal tak pahuncho

### Example 1: ek number wale do steps

Maano U = 0.5 hai aur do states par apne scores se slopes 0.2 aur 0.4 hain, states 0 aur 0.6 hain. Step 2 ke andar: 0.4 * (1 - 0.36) = 0.256. Ye 0.256 * 0.5 = 0.128 peeche bhejta hai. State 1 par 0.2 + 0.128 = 0.328 hai.

**Kyun ye example?** Ye state 1 par slope ke dono source dikhata hai; 0.128 chhod dena hi mashhoor galti hai.

### Brute force

Har weight ko hilao aur dobara aage chalao. 7,000 weights par ye 7,000 poore runs hain.

### Optimal

Aage jaate hue saari states rakho. `exp` se pehle sabse bada score ghatao. Scores par slope hai probabilities minus sahi kism, M se divide, aur bina nishaan wale tukdon par 0. Aakhri step se neeche aate hue scores ka slope aur agle step ka slope jodo, (ek minus state ka square) se multiply karo, aur palte hue U se aage bhejo. Phir sum karo: W ke liye `X` ke saath, U ke liye pehle ki state ke saath.

## Code likho

Input padho, `loss_and_blame` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N T H (D + H + K)) hai aur extra space O(N T (H + K)) hai.

Aam galti: Wapsi mein U ka transpose na lekar U hi lena. Shapes baith jaate hain, isliye koi error nahi aata.

**Forward states rakhta hai; backward abhi ka hisaab baad se aaye hisaab mein jodta hai.**
