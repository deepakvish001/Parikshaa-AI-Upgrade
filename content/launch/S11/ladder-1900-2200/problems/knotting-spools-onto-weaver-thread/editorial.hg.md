## Samasya

**Har sawaal me us dhaage ki aakhri length batao jo apne se lamba na hone wala koi bhi spool le sakta hai.**

```text
Input        Output
5 3          19
3 1 9 4 20   2
1 5 2        2
3 5 2
1 2 1
```

2 se dhaaga 1, phir 3, phir 4, phir 9 leta hai aur 19 par rukta hai. 20 wala spool 19 se lamba hai.

## Samasya samjho

- Spool tab bandhta hai jab `spool <= length`, barabar bhi chalega.
- Spool lene se sirf aur spools mumkin hote hain.
- Us sawaal ke liye sirf `l..r` ginte hain.

> **Note:** Lene se kabhi nuksaan nahi, isliye aakhri length par order ka asar nahi.

## Hal tak pahuncho

### Example 1: dugni hoti chain

Spools 2, 1, 5, 20 aur start 1. Length 1 me spool 1 fit hota hai, to 2. Length 2 me 1 aur 2 fit hote hain, to 4. Length 4 me kuch naya nahi, kyunki 5 lamba hai. Jawab 4.

**Kyun ye example?** Ek round agla spool kholta hai, aur ek deewar sab rok deti hai.

### Brute force

Har sawaal ka hissa sort karke sabse chhote se spools lo. Limits par ye lagbhag 10^10 steps hai.

### Optimal

Length `c` par `c` tak ka har spool bandh sakta hai. To nayi length = `x` plus hisse ke `c` tak wale saare spools ka sum, aur badalna band hone tak dohrao. Ye tez kyu hai? Maano ek round `c` tak pahunchta hai aur agla aakhri nahi. Tab wo pichhle round ki length se lamba spool jodta hai, to do rounds me length kam se kam dugni hoti hai. Rounds lagbhag 60 hi hain. Spool lengths par persistent tree, har prefix ka ek version, "`l..r` me `c` tak ka sum" O(log n) me deta hai.

## Code likho

Input padho, `threadLengths` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:knotting-spools-onto-weaver-th-run]]

Time complexity O((n + q · log V) log n), V is the largest length reached hai aur extra space O(n log n) hai.

Aam galti: Chhote spools par sirf ek pass chalana, ya har sawaal me spools ek ek karke chalna.

**Single items ke bajaye poore sums se jump karo; doubling jumps ko kam rakhti hai.**
