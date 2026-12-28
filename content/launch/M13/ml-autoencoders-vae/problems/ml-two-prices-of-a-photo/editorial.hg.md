## Samasya

**Kai models ki tasveer keemat aur code keemat ko kai weights se tolo aur har baar sabse achha model batao.**

```text
Input         Output
1             -0.69314718 -2.12692801
2 1 1 1 2     1 0.12692801
1.000         0 0.69314718
0.000
0.000
0.000
2.000
2.000
0.000
0.000 1.000
```

Run 1 behtar tasveer banata hai par uska code 2 nats ka hai. Ye tabhi faayde ka hai jab code muft ho, isliye jeetne wala run 1 se run 0 ho jaata hai.

## Samasya samjho

- Dono keemat apni apni axis par sum hoti hain aur phir photos par average.
- ELBO hamesha weight 1 leta hai, isliye beta ke saath nahi hilta.
- Barabar loss par sabse chhota run number jeetta hai.

> **Note:** Alag beta wale losses ki aapas mein tulna nahi hoti. ELBO saare runs ke liye ek hi paimana hai.

## Hal tak pahuncho

### Example 1: ek pixel, do weights

Brightness 1 wale pixel ko score -2 milta hai. Keemat 0 + 2 + log(1 + e^-2) = 2.1269 hai. Mean 1 aur log variance 0 wala code 0.5 ka hai. Beta 4 par loss 4.1269 hai, aur ELBO -2.6269.

**Kyun ye example?** Score galat taraf hai, aur theek wahin keemat seedhi line mein badhti hai.

### Brute force

Har beta ke liye har run ke saare pixels aur saare code numbers dobara jodo. 50 betas ho to wahi kaam 50 baar hota hai.

### Optimal

log p = -log(1 + e^-l) aur log(1 - p) = -l - log(1 + e^-l) lo. Pixel ki keemat max(l, 0) - l x + log(1 + e^-|l|) ban jaati hai, jahan exponent kabhi positive nahi hota. Pixels par jodo, photos par average lo, aur code keemat ke saath bhi yahi karo. Ab har run do numbers hai. Ek broadcast saare losses deta hai, betas aur runs ki table, aur sabse kam ke kaafi paas wala pehla loss jeetta hai.

## Code likho

Input padho, `weigh_runs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(R n (d + k) + R b) hai aur extra space O(R n (d + k)) hai.

Aam galti: Pixels par average lena par code numbers par sum. Ye bina bataye beta ko `d` guna bada karne jaisa hai.

**Score se seedhe log par jao, aur beta aane tak dono keemat alag rakho.**
