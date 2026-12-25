## Samasya

**Pole ke wo jode gino jinki do heights milkar unke beech ke sabse unche pole tak pahunchen.**

```text
Input       Output
5           9
4 1 3 7 5
```

Kul 10 jode hain aur sirf pole 2 aur 5 wala joda fail hota hai, to 9.

## Samasya samjho

- Sabse uncha pole poore hisse me dekha jaata hai, dono ends samet.
- Jis jode ka ek end sabse uncha pole ho wo hamesha chalta hai, kyunki height negative nahi.

> **Note:** Condition maximum par depend karti hai, to jodon ko maximum ki jagah se group karo.

## Hal tak pahuncho

### Example 1: beech me ek uncha pole

2, 6, 4, 1 aur sabse uncha 6 lo. Left hissa 2 hai, right hissa 4, 1. 2 ko 4 ya zyada chahiye, to sirf 4 gina jaata hai.

**Kyun ye example?** Isse doosri taraf zaroori height ki talaash dikhti hai.

### Brute force

Har joda check karo. 50000 poles par ye karib 1.25 billion jode hain.

### Optimal

`m` kisi hisse ka sabse left wala sabse uncha pole maano. Uska hissa left me pichhle barabar ya unche pole tak aur right me agle strictly unche pole tak jaata hai. `m` wale jode sab chalte hain. Baaki ke liye sirf chhote hisse par chalo, aur har pole `x` ke liye lambe hisse me kam se kam `M - h[x]` wali heights gino. `2^k` length ke sorted blocks ye ginti dete hain. Chhote hisse ka pole zyada se zyada lagbhag 16 baar chala jaata hai, kyunki har baar uska hissa kam se kam dugna hota hai.

## Code likho

Input padho, `wirePairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pole-pairs-that-can-carry-a-wi-run]]

Time complexity O(n log^3 n) hai aur extra space O(n log n) hai.

Aam galti: do barabar sabse unche poles dono ko ek joda dena, jisse wo do baar gina jaata hai.

**Maximum par baanto aur sirf chhote hisse ka kharcha do.**
