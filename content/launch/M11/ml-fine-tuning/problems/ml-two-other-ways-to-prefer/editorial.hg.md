## Samasya

**Do preference losses ki value aur slopes nikaalo, ek pairs par aur ek akele jawaabon par.**

```text
Input                  Output
1                      0.06250000
1 2 2 0.50 1.00 1.00   -0.50000000
0.50                   0.50000000
-0.25                  -0.19661193 0.19661193
1.00 1.00
1 0
0.50 -0.50
```

Gap 0.75 target se 0.25 kam hai, isliye loss 0.0625 aur slope -0.5 hai. Log-ratio 1 par up aur down ke loss 0.268941 aur 0.731059 hain, mean 0.5.

## Samasya samjho

- Negative slope ka matlab hai ki training is log-ratio ko badhati hai, positive ka matlab ghatati hai.
- Zero mark kabhi 0 se neeche nahi hota.
- Jab ek tarah ke thumbs kam hon, weight dono ko barabar karta hai.

> **Note:** Pairs par log-sigmoid loss hamesha bada gap maangta hai. Squared loss aisa nahi karta, isse wo model bachta hai jiske saare pairs ek hi baat kehte hain.

## Hal tak pahuncho

### Example 1: teen thumbs

z = 0, beta 1, c 1 lo, ek up 0 par aur do downs 0 par. Tab up ka weight 2 hai. Har sigmoid 0.5 hai, isliye loss 1, 0.5 aur 0.5 hain, mean 0.666667. Slopes -0.5, 0.25 aur 0.25 hain: inka sum 0 hai.

**Kyun ye example?** c = 1 par saare ups milkar utna hi push karte hain jitna saare downs, yahi weight ka maqsad hai.

### Brute force

Har thumb ke liye branch lagakar ek ek item lo. Formulas wahi hain, bas loops dheeme hain.

### Optimal

Pairs ke liye `off` gap minus target hai; loss uska square hai aur slope `2 * off`. Akele jawaabon ke liye sign lo, +1 ya -1, aur `x = sign * beta * (u - z)`. Loss weight guna q hai, jahan q `-x` ka sigmoid hai. p ko `x` ka sigmoid lo, to slope weight, sign, beta, p aur q ke product ka minus hai.

## Code likho

Input padho, `two_ways` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m + n + k) hai aur extra space O(m + n + k) hai.

Aam galti: p jab 1 ke paas ho tab q ko 1 - p se nikaalna: digits kho jaate hain. Uski jagah `-x` ka sigmoid lo.

**Jaano ki har loss kya chahta hai: pairs ke liye ek target, akele jawaabon ke liye zero mark ki sahi taraf.**
