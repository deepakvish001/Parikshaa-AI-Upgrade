## Samasya

**Trained rule ko uske multipliers se dobara banao aur batao ki har din ka usme kya kaam hai.**

```text
Input          Output
1              -1.000000000 1.000000000 -1.000000000
5 2            1 1 2 3 0
2 0 1 1 2
0 0 -1 1 2
1.5 0 1 1 1
2.5 1 -1 1 1
4 1 1 0 1
```

Do free din kinaaron par hain aur b = -1 dete hain. Sookhe full din ka score 0.5 hai, isliye wo galat taraf hai: kind 3.

## Samasya samjho

- Idle din $w$ mein kuch nahi jodte: unke bina bhi rule wahi hai.
- Free din theek street ke kinaare par hote hain.
- Full din street ke andar ya galat taraf hote hain; wo akele $b$ tay nahi karte.

> **Note:** Labels 1 ya -1 hain, isliye $1 / y_i = y_i$. Isse har shart sirf $b$ ki shart ban jaati hai, value $e_i = y_i - w \cdot x_i$ ke saath.

## Hal tak pahuncho

### Example 1: har din ek number, koi free din nahi

Yahan $w$ 1 hai. 0.5 par full baarish wala din $b \le 0.5$ deta hai. -0.5 par full sookha din $b \ge -0.5$ deta hai. 1.2 par idle baarish wala din $b \ge -0.2$ deta hai. Interval -0.2 se 0.5 hai aur $b$ 0.15 hai.

**Kyun ye example?** Sirf full din beech 0 dete; idle din use khiska deta hai.

### Brute force

Har din ki apni value ko $b$ maan kar saare dinon par jaancho. 20,000 dinon par ye 400 million jaanch hain.

### Optimal

`w` ek product se aur `X @ w` doosre se nikalo. Teen masks banao. Free din hon to $b$ unke $e_i$ ka mean hai. Warna dinon ko baanto: label 1 wale idle aur label -1 wale full kehte hain $b \ge e_i$, baaki sab kehte hain $b \le e_i$. Jawab sabse bade neeche ke sire aur sabse chhote upar ke sire ka beech hai. Phir $y_i f(x_i)$ ka sign full dinon ko baant deta hai.

## Code likho

Input padho, `rebuild_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d) hai aur extra space O(n) hai.

Aam galti: 0 se bade multiplier wale saare dinon par $e_i$ ka mean lena. Full din street ke bahut andar ho sakta hai, aur uska $e_i$ sirf $b$ ki ek had hai.

**Free rows batati hain ki line kahan hai; idle aur full rows sirf batati hain ki wo kahan nahi ho sakti.**
