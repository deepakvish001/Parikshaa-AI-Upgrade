## Samasya

**Level aur trend ke baare mein ek bharosa rakho, use har din aage badhao, reading ho to sudhaaro, aur hairaniyon ko score do.**

```text
Input            Output
1                12.0000000 12.0000000 18.5454545
3 10 0 4 0 0 4   2.0000000 6.0000000 3.2727273
14 - 20          -6.8776645
```

Reading 14 level ko aadhe raaste, 12 tak kheenchti hai. Kharab din variance ko 6 tak badhne deta hai, isliye reading 20 bahut zor se kheenchti hai, raaste ka 82 percent.

## Samasya samjho

- Variances readings ko kabhi nahi dekhte, sirf ye ki kis din reading hai.
- `noise` bada ho to gain chhota hota hai aur counter par kam bharosa hota hai.
- Trend kabhi naapa nahi jaata. Wo isliye seekha jaata hai kyunki $P$ use level se jodta hai.

> **Note:** `shake`, `bend` aur `noise` log likelihood se hi chune jaate hain: log values aazmate hain aur sabse bade wali rakhte hain.

## Hal tak pahuncho

### Example 1: ek kharab din wala counter

Shuruaat level 20, trend 1, spread 3, koi jhatka nahi, noise 1. Din 0 ki reading 24: hairani 4, uska variance 4, gain 3/4. Level 23 ho jaata hai aur variance 3 - 9/4 = 0.75. Din 1 kharab hai: level 24 par aur variance 0.75 + 3 = 3.75 par jaata hai, kyunki trend abhi bhi 3 jitna kachcha hai.

**Kyun ye example?** Bina kisi jhatke ke bhi shak trend ke variance jitna badhta hai.

### Brute force

Saare dinon ka covariance likho aur har din ke liye ab tak ki saari readings ka system solve karo. 10,000 dinon par ek hi table mein 100 million entries hain.

### Optimal

Agla din beete samay par sirf aaj ke level aur trend ke zariye tika hai. Isliye 2 numbers ka mean aur 2 by 2 table kaafi hain. Din 0 ke baad har din dono ko aage badhao. Reading ho to aage badhe bharose se hairani, variance aur gain nikalo, phir sudhaaro aur log density jodo.

## Code likho

Input padho, `follow_counter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Kharab din par kuch bhi na karna. Duniya counter ka intezaar nahi karti: level aage chalta hai aur shak badhna hi chahiye.

**Samay shak badhata hai, readings use ghataati hain.**
