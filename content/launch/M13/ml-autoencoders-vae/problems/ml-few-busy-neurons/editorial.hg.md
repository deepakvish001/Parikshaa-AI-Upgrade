## Samasya

**Picture loss, busy neurons par fine, aur encoder ke liye dono ke sum ka gradient nikalo.**

```text
Input             Output
1                 0.62500000 0.13081204
2 1 1 0.25 1.00   0.50000000
1.000             0.37500000
-1.000            -0.25000000
0.000
0.000
1.000
0.000
```

Neuron aadhe time on hai jabki target chauthai hai, isliye fine uske bias ko neeche dhakelta hai. Yahan picture loss bhi chhota output chahta hai, isliye dono signals ka sign same hai.

## Samasya samjho

- Rate poore batch par ek neuron ka hota hai, ek photo ka nahi.
- Fine zero tabhi hai jab rate theek target ke barabar ho.
- `W` aur `b` ko dono signals milte hain; fine `V` aur `c` ko nahi chhoota.

> **Note:** Fine batch ki photos ko jod deta hai: ek photo badalne se baaki sab ka diya gradient badal jaata hai. Bahut chhote batch mein rates hilte rehte hain.

## Hal tak pahuncho

### Example 1: ek neuron, do photos

Activities 0.2 aur 0.6 se rate 0.4 banta hai. Target 0.1 aur weight 1 par pull 0.9 / 0.6 - 0.1 / 0.4 = 1.25 hai. Har photo ko uska aadha, 0.625, milta hai, slope se guna: 0.625 x 0.16 = 0.1 aur 0.625 x 0.24 = 0.15.

**Kyun ye example?** Dono photos ko same pull milta hai par same gradient nahi, kyunki unke slopes alag hain.

### Brute force

Photos, neurons aur numbers par loops chalakar har weight ke liye chain rule lagao. Ye sahi hai, par har step ek dheema Python operation hai.

### Optimal

A = X W + b lo. H par signal (err V^T + pull) / n hai. Use slope H (1 - H) se aur phir X^T se guna karo. Atke hue neuron mein 1 - H round hokar 0 ban jaata hai, aur pull usi se divide karta. Par 1 - sigmoid(a) hi sigmoid(-a) hai, jo apne saare digits rakhta hai. 1 - r ke liye uska average lo, aur slope mein bhi use karo. Tab bahut bada pull aur bahut chhota slope katkar normal number ban jaate hain.

## Code likho

Input padho, `sparse_step` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d h) hai aur extra space O(n (d + h)) hai.

Aam galti: Zero se division se bachne ke liye rate ko clip karna. Atke hue neuron ka gradient lagbhag zero ho jaata hai, aur fine use jaga nahi paata.

**Bahut chhote number ko kabhi 1 minus 1 ke paas wali cheez se mat nikalo.**
