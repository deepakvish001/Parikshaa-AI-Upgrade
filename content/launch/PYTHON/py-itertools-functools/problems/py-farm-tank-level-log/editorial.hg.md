## Samasya

**Tanki ka har din ka level aur har din tak ka record level kaise banayein?**

```text
Input       Output
4 5 10      5 8 10 6 0
3 6 -4 -9   5 8 10 10 10
```

Level 5 se shuru hota hai, 8 hota hai, phir `8 + 6 = 14` kat kar 10 banta hai, phir 6, phir `6 - 9` utha kar 0. Record 10 tak badhta hai aur wahin rehta hai.

## Samasya samjho

- Limits har din lagti hain, sirf ant mein nahi.
- Dono lists mein shuru ka mauka bhi hai, isliye har ek mein `n + 1` numbers hain.

> **Note:** jo paani gir gaya wo gaya, baad mein nikala nahi ja sakta.

## Hal tak pahuncho

### Example 1: ek spill jise bhoolna zaroori hai

4 litre ki tanki lo jo 3 se shuru hai, din `+5` aur `-2`. Din 1 par 8, kat kar 4. Din 2 par `4 - 2 = 2`. Agar pehle sab jodte to `3 + 5 - 2 = 6` milta aur kat kar 4, jo galat hai. Record list 3, 4, 4 hai.

**Kyun ye example?** tanki ek baar bhi chhalke to jodne aur kaatne ka order answer badal deta hai.

### Brute force

Do variables rakho, level aur record, aur loop mein `if` lines se update karo. Ye sahi hai aur ek pass leta hai, aur `accumulate` aapke liye yahi karta hai.

### Optimal

Ek din ka rule chhote function mein likho: `min(cap, max(0, level + change))`. Ise `initial=start` ke saath `accumulate` ko do, taaki shuru ka level pehli value ho aur har agli value pichhli se bane. Record list levels par ek aur running value hai, jiska rule built-in `max` hai. Return karne se pehle dono ko list banao.

## Code likho

Input padho, `tank_log` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: simple running totals le kar baad mein kaatna; extra litre total ke andar chhupe reh jaate hain.

**Jab har value pichhli se banti ho, to apne function wala `accumulate` use ek line mein keh deta hai.**
