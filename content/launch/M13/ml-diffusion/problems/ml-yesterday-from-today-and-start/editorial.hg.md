## Samasya

**Aaj ki photo aur saaf photo dono pata hon to ek din pehle ki photo ka mean aur variance nikaalo.**

```text
Input       Output
1           0.651993
2 1 2       1.420265781e-01 -1.951741
0.19 0.36   -0.300000
2           0.000000000e+00 -1.951741
1.0
0.5
1
0.7
-0.3
```

Day 1 ke baad noise ki maatra 0.19 hai, day 2 ke baad 0.4816. Variance 0.36 guna 0.19 / 0.4816 = 0.142027 hai.

## Samasya samjho

- Day t ke baad noise ki maatra 1 minus t tak ke saare $1 - \beta$ ka product hai.
- Day 1 par kuch anjaan nahi hai, isliye variance 0 hai.
- Day 1 ka safe log variance day 2 se udhaar liya jaata hai.

> **Note:** $x_0$ aur $x_t$ ke weights ka sum 1 nahi hota, kyunki photo din ba din chhoti bhi hoti jaati hai.

## Hal tak pahuncho

### Example 1: ek kan, do din

Betas 0.5 aur 0.5, shuruaat 2, aaj 1, day 2. Noise ki maatra 0.5 aur 0.75 hai. Dono weights 0.7071 guna 0.5 / 0.75 = 0.4714 hain, isliye mean 0.9428 + 0.4714 = 1.4142 hai. Variance 0.5 guna 0.5 / 0.75 = 0.3333 hai.

**Kyun ye example?** Barabar betas se dono suraag barabar gine jaate hain, isliye numbers jaanchna aasaan hai.

### Brute force

Har photo ke liye uske dinon par chalo aur dono suraagon ki precision jodo. 2,000 photos aur 1,000 dinon par ye bees lakh dheeme steps hain.

### Optimal

Shuruaat kehti hai ki kal $x_0$ guna bache share ke root ke paas hai, noise ki maatra variance hai. Aaj kehta hai ki wo $x_t$ bhaag $\sqrt{1 - \beta_t}$ ke paas hai. Dono curves ka product ek curve deta hai jiska closed form hai. Uske weights saare dinon ke liye ek saath banao, phir har photo ka day chuno. Logs ke sum se kaam karo, kyunki 1 minus lagbhag 1 digits phenk deta hai.

## Code likho

Input padho, `yesterday` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T + N · D) hai aur extra space O(T + N · D) hai.

Aam galti: `1 - cumprod(1 - betas)` likhna. Beta $10^{-12}$ ho to uske bas chaar ke kareeb digits sahi hote hain.

**Do suraag, ek curve; aur lagbhag barabar do numbers ko kabhi mat ghatao.**
