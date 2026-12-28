## Samasya

**Facts ek ek karke hatao, har baar wo jiski kami baaki sabse achhe se poori kar sakein, aur kram, rises aur aakhri weights do.**

```text
Input    Output
1        1
4 2 1    2.000000
10 0 4   0.500000 0.000000
0 1 1
10 0 6
0 1 3
```

Fact 0 ka weight chhota 0.5 hai par uske numbers 10 hain, isliye use hatane par 12.5 lagta hai; fact 1 ka weight 2 hai aur sirf 2 lagta hai.

## Samasya samjho

- Rise baaki weights ke hilne ke baad naapa jaata hai.
- Har round pichhle round ke theek kiye hue weights se shuru hota hai.
- Rounding tak barabar rises mein fact ka number faisla karta hai.

> **Note:** Neural network mein yahi formula loss ke second derivatives leta hai. Wahan ye sirf sach ke paas hai, kyunki loss poora bowl nahi hota; yahan ye exact hai.

## Hal tak pahuncho

### Example 1: do ek jaise facts

Maano column products ka table bhaag n hai 1, 0.6 / 0.6, 1, aur weights 1 aur 1.4. Uske inverse ke diagonal par 1.5625 hai. Weight 1 hatane par 1 / 1.5625 = 0.64 lagta hai, 1 nahi, aur doosra weight 1.4 + 0.6 = 2 par jaata hai.

**Kyun ye example?** Numbers dikhate hain ki ek jaisa fact kaam ka hissa kaise sambhal leta hai.

### Brute force

Har round mein har fact ke liye model dobara fit karo: 1,000 rows aur 100 facts par lagbhag 5,000 fits.

### Optimal

Maano `A` column products ke table ka inverse hai. Weight `j` ko 0 par laane wala sabse sasta step hai minus `w[j] / A[j][j]` guna `A` ka column `j`, aur rise hai `w[j]` ka square bhaag `A[j][j]`, bhaag `n`. Saare rises ek line se milte hain. Hatane ke baad `A` mein se column `j` guna row `j` bhaag `A[j][j]` ghatao: yahi bache facts ka inverse hai.

## Code likho

Input padho, `trim_weights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d^2 + d^3 + cut · d^2) hai aur extra space O(d^2) hai.

Aam galti: Fact ko sirf uske weight se, ya baaki ko ruka hua maan kar parakhna. Jiska judwa fact ho wo zaroori dikhta hai aur lagbhag muft mein hat jaata hai.

**Hatane ki keemat wahi hai jo baaki theek na kar sakein.**
