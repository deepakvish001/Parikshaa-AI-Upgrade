## Samasya

**Rows ke har jode ka distance nikalo, jahan har row ko dono ke aadhe-aadhe mix se compare kiya jaata hai.**

```text
Input     Output
1         0.0000000 1.0000000 0.5579230
3 4       1.0000000 0.0000000 1.0000000
3 3 0 0   0.5579230 1.0000000 0.0000000
0 0 5 5
4 0 0 0
```

Rows 0 aur 1 alag dishes bechte hain, isliye dono mix se ek bit door hain aur distance 1 hai. Rows 0 aur 2 ki ek dish common hai, jisse 0.557923 milta hai.

## Samasya samjho

- Sirf shares maayne rakhte hain: har dish ke das guna orders se kuch nahi badalta.
- Rows aur columns badalne par table wahi rehti hai, aur diagonal 0 hai.
- `n` aur `k` alag numbers hain, isliye dekho ki kis axis par jod rahe ho.

> **Note:** Root ke andar ki value ko Jensen-Shannon divergence kehte hain. KL divergence ke ulat ye dono taraf se barabar hai aur kabhi infinite nahi hoti.

## Hal tak pahuncho

### Example 1: chai ki dukaan aur bakery

Shares hain 0.5, 0.5, 0 aur 0, 0.5, 0.5. Beech wala menu 0.25, 0.5, 0.25 hai, entropy 1.5 bits. Har menu ki apni entropy 1 hai. To root ke andar 1.5 - 1 = 0.5 bachta hai, aur distance 0.707107 hai.

**Kyun ye example?** Common dish kuch nahi jodti. Poora distance un do dishes se aata hai jo sirf ek jagah bikti hain.

### Brute force

Teen loops: row, row, dish. Sabse bade size par ye plain Python mein 63 million steps hain. Har jode ko ek hi baar karo tab bhi limit se bahut zyada time lagta hai.

### Optimal

$\log_2 (p_i / m_i)$ ko $\log_2 p_i - \log_2 m_i$ likho. $m$ wale hisse jodkar $m$ ki entropy bante hain, aur baaki har menu ki apni entropy ka aadha hai, minus ke saath. Apni entropies har row ke liye ek baar chahiye. Phir ek row ko usse aage ki saari rows se ek hi step mein mix karo aur dish wale axis par entropies lo; jawab ka doosra aadha wahi numbers hain, ulte lage hue. Logarithm ke andar 0 ki jagah 1 rakho, taaki khaali dish 0 jode.

## Code likho

Input padho, `menu_distances` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 k) hai aur extra space O(n^2 + n k) hai.

Aam galti: Seedha root le lena. Barabar menus par rounding se -0.0000000000000002 jaisi value bach sakti hai, aur uska root `nan` hai. Pehle use 0 karo.

**Beech mein milo, phir koi zero nuksaan nahi karta.**
