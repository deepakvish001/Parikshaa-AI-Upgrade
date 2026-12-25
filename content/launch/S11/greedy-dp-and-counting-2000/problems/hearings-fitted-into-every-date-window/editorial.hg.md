## Samasya

**Har window ke andar fit hone wali hearings ki sabse badi ginti jodo.**

```text
Input   Output
4 8     43
1 2
2 3
4 5
7 7
```

Din 1 se greedy wo hearings leta hai jo din 2, 5 aur 7 par khatam hoti hain. Wo 7, 4 aur 2 windows me aati hain, kul 13.

## Samasya samjho

- Window apne pehle din `x` aur aakhri din `y` se tay hoti hai.
- Hearing tabhi ginti hai jab wo `x` ya baad me shuru ho aur `y` ya pehle khatam ho.
- `T` `10^9` ho sakta hai, isliye din ek-ek karke nahi ghoom sakte.

> **Note:** Fixed `x` ke liye earliest-finish greedy `y` par depend nahi karta. Bada `y` bas usi chain ko aage jaane deta hai.

## Hal tak pahuncho

### Example 1: 6 din ke calendar par do hearings

`T = 6` lo aur hearings `2..3` aur `5..6`. Din 1 ya 2 se chain me dono hain: 4 windows din 3 tak pahunchti hain aur 1 window din 6 tak, value 5. Din 3, 4, 5 se sirf doosri bachti hai, value 1. Total 5 · 2 + 1 · 3 = 13.

**Kyun ye example?** Isse dikhta hai ki kai pehle dinon ki value ek hi hoti hai, aur chain ki har kadi utne aakhri din jodti hai jo us tak pahunchte hain.

### Brute force

Har pehle din ke liye aakhri dinon par DP chalao. Karib `T` ka square steps lagte hain, `10^9` dinon par namumkin.

### Optimal

Sawaal ulta karo: "har window me kaunsi hearings" ki jagah "chain ki har hearing kitni windows me". `x` fix ho to chain sabse pehla end `e` leti hai, jo un `T - e + 1` windows me 1 jodta hai jo `e` tak pahunchti hain. Phir din `e + 1` se aage, to `F(x) = T - e + 1 + F(e + 1)`. `e` sirf start days par badalta hai. Unhe right se left dekho, sabse chhota end rakho, aur `e` ke baad wala start day binary search se dhoondo. Har value ko utne pehle dinon se guna karo jo use share karte hain, pehle remainder lekar.

## Code likho

Input padho, `totalHearings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hearings-fitted-into-every-dat-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: agli hearing ko din `e` par hi shuru hone dena, ya remainder se pehle guna karna.

**Jab greedy chain banata hai, to chain ko saare starting points me baanto.**
