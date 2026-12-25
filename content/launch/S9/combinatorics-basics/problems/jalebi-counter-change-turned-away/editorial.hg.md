## Samasya

**Saari lines me chhutte na hone se lautaye gaye khareedaaron ki ginti jodo.**

```text
Input   Output
4 4 0   93
```

`4` aur `4` aur koi note nahi, to kam se kam `1, 2, 3, 4` khareedaar khone wali lines `56, 28, 8, 1` hain. Unka jod `93` hai.

## Samasya samjho

- Line bas do kism ke notes ka kram hai, to `C(n+m, m)` lines hain.
- Lautaya gaya khareedaar daraaz me kuch nahi badalta.
- `f ≥ m` ho to koi kabhi nahi lautta.

> **Note:** Man me daraaz ki ginti ko negative jaane do. `D` wo sabse gehri giraavat hai jahan das minus bees zero se neeche jaata hai.

## Hal tak pahuncho

### Example 1: do das aur teen bees

`n = 2`, `m = 3`, `f = 0` lo. Levels `s = 1, 2, 3` hain. Level `1` `m - n = 1` se bada nahi, to saari `10` lines wahan pahunchti hain. Level `2` tak `C(5, 1) = 5` lines aur level `3` tak `C(5, 0) = 1`. Jod `16` hai.

**Kyun ye example?** Isme wo majboori wala level dikhta hai jahan har line pahunchti hai.

### Brute force

Saari `C(n+m, m)` lines banao aur har ek par chalo. In limits par unki ginti me laakhon digits hain.

### Optimal

Kaalpanik walk me naya khareedaar theek tab lautta hai jab walk `-f` ke neeche naya low banati hai. To lautaye gaye `max(0, D - f)` hain. Koi number `x` utne `d ≥ 1` ke barabar hai jinke liye `x ≥ d`, to `f+1` se `m` tak har `s` par `-s` tak pahunchne wali lines gino. `s ≤ m - n` ho to walk khatam hi itne neeche hoti hai. Warna `-s` par pehli visit ke baad har note palat do: ye un lines ko `m - s` bees wali saari lines se jodta hai, `C(n+m, m-s)`.

## Code likho

Input padho, `turnedAway` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:jalebi-counter-change-turned-a-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: `C(n+m, m-s)` formula un levels par bhi lagana jahan har line pahunchti hai.

**Sab cases par kisi number ka jod = har d ke liye un cases ki ginti jahan wo kam se kam d hai.**
