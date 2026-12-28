## Samasya

**Us program ko theek karo jo har pixel ke paint ek matrix product se milata hai, par alag alag pixels ke numbers saath rakh deta hai.**

```text
Input       Output
1           1 2 1 3
1 2 1 3 2   6.0000 12.0000 18.0000
1 2 3       2.0000 3.0000 4.0000
10 20 30
1 0.5
2 -0.1
0 1
```

Pehle pixel ke paint 1 aur 10 hain. Kharab program pehle do rakhe hue numbers leta hai, 1 aur 2, jo ek hi paint ke do pixels hain.

## Samasya samjho

- Sahi shape se kuch saabit nahi hota; `reshape` har us shape ko maan leta hai jisme numbers ki ginti barabar ho.
- Ek purana paint ho to aane ka raasta nuksaan nahi karta, ek naya paint ho to wapsi ka.
- Har pixel ka result sirf usi pixel par nirbhar hai.

> **Note:** Ye layer channels ki ginti saste mein badalne ke kaam aati hai. Isme sirf $O \cdot C$ weights aur $O$ bias hain.

## Hal tak pahuncho

### Example 1: do paint, do pixels

Paint 1 hai 1 2 aur paint 2 hai 5 6, rakhe hue 1 2 5 6. Do do ki rows mein kaato to (1, 2) aur (5, 6) milta hai. Asli pixels (1, 5) aur (2, 6) hain. Weights 1 aur 1 se sahi sums 6 aur 8 hain; phati hui table 3 aur 11 deti hai.

**Kyun ye example?** Chaar numbers hi kaafi hain ye dekhne ke liye ki kaatna pixels ke hisaab se ho, paints ke nahi.

### Brute force

Designs, naye paint, pixels aur purane paint par loop chalao. Ye sahi hai aur theek kiya hua program jaanchne ke kaam aata hai, par bade dher par dheema hai.

### Optimal

Paint axis ko ant mein le jao, to design, row, column, paint milta hai. Ab rakhe hue kram mein paas paas ek hi pixel ke paint hain, isliye `reshape(-1, C)` har pixel ki ek row banata hai. (C, O) mein palte hue weights se multiply karo aur bias jodo. Phir ulta chalo: (N, H, W, O) ka shape do, phir paint axis ko wapas doosri jagah le jao.

## Code likho

Input padho, `mix_channels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N O C H W) hai, ek hi matrix product mein, aur extra space O(N (C + O) H W) hai.

Aam galti: Do mein se sirf ek sire ko theek karna. Ek naye paint wala test tab pass ho jaata hai, aur phata hua result baad mein dikhta hai.

**Pehle axes hilao, phir kaato; wapsi mein pehle kaato, phir hilao.**
