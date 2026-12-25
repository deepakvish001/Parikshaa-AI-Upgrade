## Samasya

**Pata karo ki coins se kitne poore games milte hain aur kitne coins bachte hain.**

```text
Input   Output
44 7    Games: 6
        Coins left: 2
```

Ek game 7 coins ka hai aur bachche ke paas 44 hain. Chhe games me 42 lagte hain. Saatve ko 49 chahiye, to 2 bachte hain.

## Samasya samjho

- Pehla number haath ke coins hai.
- Doosra ek game ki keemat hai.
- Aadha game nahi khareeda ja sakta.

> **Note:** Division se poora number aana chahiye, decimal nahi.

## Hal tak pahuncho

### Example 1: ek chhoti jeb

Maan lo input `23 6` hai. Teen games 18 coins ke hain. Chauthe ko 24 chahiye, jo 23 se zyada hai. To 3 games hote hain aur 5 coins bachte hain.

**Kyun ye example?** Remainder bachta hai, to dono lines me kaam ke numbers hain.

### Brute force

Jab tak coins kaafi hon ek game ke paise do aur games gino. Zyada se zyada 500 coins hain to ye tez hai, par division ek step me ginti de deta hai.

### Optimal

Poore games coins ka price se whole-number division hai. Python me `//` lagao. C, C++ aur Java me integer ko integer se divide karne par fraction apne aap hat jaata hai. JavaScript me `Math.floor` lagao. Bache coins `coins - games * price` hain. Dono values alag lines par print karo.

## Code likho

Input pehle se padha hua hai. Baaki program comment ki jagah likho.

[[code-tabs]]

## Jaancho aur seekho

[[visual:arcade-games-from-coins-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: Python ya JavaScript me `/` lagana, jisse games ki decimal ginti aati hai.

**Poore groups whole-number division se aate hain.**
