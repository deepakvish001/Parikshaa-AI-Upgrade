## Samasya

**Har penalty ka squared bias, variance aur total error do, taraazu ka noise do, aur sabse kam total wali penalty batao.**

```text
Input     Output
1         2.000000000 1
2 2 2 2   20.000000000 16.000000000 38.000000000
200 290   122.000000000 0.000000000 124.000000000
208 298
190 310
190 310
200 300
204 300
```

Taraazu ka noise 2 hai. Penalty 1 ka squared bias 20 aur variance 16 hai, aur penalty 2 ka 122 aur 0. Totals 38 aur 124 noise ko jodkar bane hain.

## Samasya samjho

- Bias ka square har aam ke liye pehle hota hai, aamon par mean baad mein.
- Variance models par liya jaata hai, ek baar mein ek aam.
- Noise har penalty ke liye same hai, isliye wo kabhi nahi badalta ki kaunsi sabse achhi hai.

> **Note:** Penalty badhne par models zyada sehmat hote hain, isliye variance girta hai, par squared bias badhta hai. Sabse achhi penalty wahan hai jahan sum sabse kam ho.

## Hal tak pahuncho

### Example 1: ek aam

Guesses 10 aur 14, readings 15 aur 17. Mean guess 12 hai aur mean reading 16, isliye squared bias 16, variance 4, noise 1. Pairs se 25, 49, 1 aur 9 milte hain, mean 21. Yahi 16 + 4 + 1 hai.

**Kyun ye example?** Chaar pairs itne kam hain ki haath se dekh lo: tootna bilkul exact hai, sirf paas paas nahi.

### Brute force

Har guess ko har reading se compare karo. 5 penalties, 2,000 models, 5,000 readings aur 10 aamon par ye 500 million pairs hain, aur sabka array memory mein nahi aata.

### Optimal

Guess minus reading ko teen kadam mein likho: guess se mean guess, mean guess se mean reading, mean reading se reading. Square karke saare pairs par jodo to mixed products gayab ho jaate hain, kyunki mean se doori ka sum 0 hota hai. Teen squares bachte hain: variance, squared bias aur noise. Har ek ko bas ek axis ke means chahiye.

## Code likho

Input padho, `split_error` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(K B n + R n) hai aur extra space O(K B n + R n) hai.

Aam galti: `B - 1` se divide karna. Wo saare mumkin models ke bikhraav ka achha andaaza hai, par phir teen hisse jodkar total nahi bante.

**Bias wo galti hai jo saare models saath karte hain, variance wo jis par wo sehmat nahi.**
