## Samasya

**Do mile hue signals ke cloud ko gol banao, phir wo angle dhoondho jiske columns bell curve se sabse kam milte hon.**

```text
Input   Output
1       45.000000 4.000000
4 2     1.224745 0.000000
3 1     -1.224745 0.000000
-1 1    0.000000 1.224745
1 2     0.000000 -1.224745
1 0
```

Covariance pehle se 0 hai, isliye stage 1 sirf scale karta hai. 45 degrees ghumane par column ki saari values ka size barabar ho jaata hai, aur dono mein g = -2 hai.

## Samasya samjho

- `X` ka ek column ek sensor hai, ek machine nahi.
- `M` symmetric hai, isliye `Z` mein sign ya kram ki koi azaadi nahi bachti.
- Angles 90 degrees se pehle rukte hain, kyunki wahan dono columns bas jagah badalte hain.

> **Note:** Agar dono machines khud bell curve hotin, to har angle ek jaisa dikhta aur kuch alag nahi ho paata.

## Hal tak pahuncho

### Example 1: do switch

Do machines hain, har ek sirf -1 ya 1 deti hai. Akele column mein fourth powers ka mean 1 hai aur g = 1 - 3 = -2. Barabar milawat ki values -1.41, 0, 0, 1.41 hain, fourth powers 4, 0, 0, 4, mean 2, aur g = 2 - 3 = -1. Bina milawat wale angle ka score 4 hai, mile hue ka 2.

**Kyun ye example?** Isse dikhta hai ki milawat g ko 0 ke paas laati hai.

### Brute force

2 by 2 matrix ka root formula se lo aur powers ko seedhe loops mein jodo. 20,000 readings aur 360 angles par ye 7 million se zyada ghumayi hui rows hain.

### Optimal

Apne eigenvectors ki direction mein C sirf variances ki list hai. Isliye M un directions mein jaata hai, standard deviations se divide karta hai aur wapas aata hai: E, guna 1 / root, guna E ka transpose. Phir har angle ke liye kuch array operations kaafi hain. Pehle sabse bada score nikaalo, phir us chhote margin ke andar wala pehla angle lo.

## Code likho

Input padho, `separate_hums` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * m) hai aur extra space O(n) hai.

Aam galti: Wapas aana bhool jaana. Result phir bhi white hai, par ghooma hua hai, aur tab sabse achha angle badal jaata hai.

**Aadha kaam whitening karti hai, baaki aadha bell curve se door le jaane wala angle.**
