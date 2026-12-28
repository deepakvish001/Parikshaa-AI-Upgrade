## Samasya

**Stumps ki chain ko theek karo taaki har round sirf wahi sudhaare jo abhi baaki hai.**

```text
Input         Output
1             4.250000 1.187500
4 1 2 2 0.5   0.916667 6.250000
0
1
2
3
0 0 4 8
1.5
9
```

Round 1 ke baad guesses 1.5, 1.5, 4.5, 4.5 hain, isliye baaki hisse -1.5, -1.5, -0.5, 3.5 hain. Round 2 inhi par fit hota hai.

## Samasya samjho

- Baaki hissa hai target minus is pal ka poora guess.
- Training rows aur nayi rows ek hi kadam leti hain.
- Cut par baithi value har jagah left jaati hai.

> **Note:** Toota program shuru mein theek lagta hai kyunki training rows ke liye uska pehla round sahi hai; galti baad ke rounds mein hi dikhti hai.

## Hal tak pahuncho

### Example 1: do rows, rate 0.5

Targets 0 aur 8, mean 4. Round 1 guesses ko 2 aur 6 par le jaata hai. Ab baaki: -2 aur 2, isliye round 2 unhe 1 aur 7 par le jaata hai. Toota program pehli row ko -2, -1, -1.5 aur aise hi hilata jaata hai: teen rounds ke baad wo -0.5 par hai, apne target 0 ke paar, aur chalta rehta hai.

**Kyun ye example?** Guess ko target ke paar jaate dekhne ke liye do rows kaafi hain.

### Brute force

Saare stumps rakho aur har guess ke liye sabko phir se jodo. Ye dheema hai, par formula par shabd dar shabd chalta hai.

### Optimal

Har training row ka ek chalta hua guess rakho. Stump ke baad use `rate` guna stump se hilao aur `missing` usi chalte guess se naapo. Nayi rows ko bhi usi `rate` se hilao aur cut par baithi value ko left bhejo, jaise training mein.

## Code likho

Input padho, `boost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds * d * n log n) hai aur extra space O(n * d + m) hai.

Aam galti: Training error achha dikhte hi ruk jaana. Wo us code ke baare mein kuch nahi kehta jo nayi rows ko jawab deta hai.

**Har round ko pata hona chahiye ki pichhle rounds kya kya kar chuke hain.**
