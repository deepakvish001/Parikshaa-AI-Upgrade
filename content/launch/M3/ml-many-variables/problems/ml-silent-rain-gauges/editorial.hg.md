## Samasya

**Har din chup gauges ko pata gauges ke diye hone par unke mean se bharo, aur bacha hua variance do.**

```text
Input       Output
1           12.000000 21.000000 0.000000 8.000000
2 2         10.000000 20.000000 4.000000 9.000000
10.0 20.0
4.0 2.0
2.0 9.0
12.0 ?
? ?
```

Gauge 1 apne mean se 2 upar hai. Covariance 2 ko uske variance 4 se bhaag do: iska aadha gauge 2 par bhi expected hai, isliye 20 ban jaata hai 21, aur variance 9 se 1 ghatta hai.

## Samasya samjho

- Har din ka apna chup set hai, khaali se lekar saare gauges tak.
- Pata gauge ka variance 0 hai.
- Doosre chup gauges bhi anjaan hain; unhe fix nahi kiya jaata.

> **Note:** Variance is par depend nahi karta ki pata gauges ne kya padha, sirf is par ki kisne padha.

## Hal tak pahuncho

### Example 1: chhoti ghaati ka ek din

Means 0, variances 4 aur 4, covariance 3. Gauge 1 par 8 hai. Uska weight 3/4 hai, isliye gauge 2 mein 6 bharta hai aur uska variance 4 - 3·3/4 = 1.75 hai. Gauge 1 par 0 hota to 0 bharta, aur variance phir bhi 1.75 hota.

**Kyun ye example?** Ye us hisse ko, jo reading use karta hai, us hisse se alag karta hai jo nahi karta.

### Brute force

Pata gauges ko ek ek karke lo aur har baar poori covariance update karo: ek din mein lagbhag $d^3$ steps.

### Optimal

Din ke gauges ko do groups mein rakho, pata $o$ aur chup $m$. Mix $x_m - K^\top x_o$, jahan $\Sigma_{oo} K = \Sigma_{om}$, ka $x_o$ ke saath covariance 0 hai, aur Gaussian mein iska matlab hai ki $x_o$ uske baare mein kuch nahi batata. Isliye $x_o$ pata hone par bhi uska mean aur covariance $\Sigma_{mm} - \Sigma_{om}^\top K$ wahi rehte hain. Dono jawab yahin se aate hain. Same chup set wale din $K$ share karte hain, isliye har set ke liye ek hi baar solve karo.

## Code likho

Input padho, `fill_silent` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(g d^3 + n d^2) hai aur extra space O(n d + d^2) hai.

Aam galti: $\Sigma^{-1}$ ke diagonal ka ulta variance maan lena. Wo baaki saare gauges ko fix karta hai, chup walon ko bhi, aur zaroorat se zyada pakka hone ka dava karta hai.

**Hairani aage bhejo, value nahi, aur jude hue gawahon ko weight baantne do.**
