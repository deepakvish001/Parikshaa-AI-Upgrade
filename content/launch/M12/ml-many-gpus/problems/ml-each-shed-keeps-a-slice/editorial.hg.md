## Samasya

**Kuch steps train karo jabki har shed sirf apni slice ke Adam notes rakhta hai, aur weights, gradient ki lengths aur har shed ka bojh batao.**

```text
Input                       Output
1                           0.900000 0.000000 -1.000000
1 2 3                       3.000000
0.1 0.9 0.99 0.00000001 1   4 4
1 0 -1                      2 4
3 0 4
3 0 -4
```

Mean gradient 3, 0, 0 ki length 3 hai aur wo length 1 tak scale hota hai; phir Adam ka pehla step pehle weight ko learning rate, 0.1, jitna hilaata hai.

## Samasya samjho

- Result wahi hai jo saare notes ek jagah rakhkar train karne par aata.
- Lengths mean ke baad aur scaling se pehle li jaati hain.
- Khaali slice kuch nahi rakhti, par apna gradient aur ek number phir bhi bhejti hai.

> **Note:** Pehle step mein Adam lagbhag learning rate jitna hi hilta hai, scale kuch bhi ho. Galat clipping factor doosre step se dikhta hai, jab bade aur chhote gradients milte hain.

## Hal tak pahuncho

### Example 1: do sheds, har ek ka ek weight

Shed 0 mein mean 6 aur shed 1 mein 8 hai, limit 5 hai. Sheds 36 aur 64 batate hain, isliye length 10 aur factor 0.5: slices 3 aur 4 ban jaati hain. Apni apni length se har shed 5 aur 5 bana deta.

**Kyun ye example?** Isse dikhta hai ki akele scale karne se step ki disha badal jaati hai.

### Brute force

`w`, `m` aur `v` sab ek list mein rakho aur har number par loop chalao. Weights wahi aate hain, par har shed ko 2N notes rakhne padte, 2N/P nahi.

### Optimal

Positions ko slices mein kaato. Har shed apni slice ka mean saare sheds par leta hai. Squares ke sum judkar length ka square bante hain, isliye ek common factor kaafi hai. Adam har number par akela kaam karta hai, isliye naye weights baantne tak slices ko ek doosre se kuch aur nahi chahiye.

## Code likho

Input padho, `train_in_slices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(K * P * N) hai aur extra space O(N / P) of notes in each shed hai.

Aam galti: Har slice ko, ya har shed ke gradient ko, uski apni length se clip karna.

**Jo number by number chalta hai use kaata ja sakta hai; jo poore ko dekhta hai use ek saanjha number chahiye.**
