## Samasya

**Aisi nayi positions chuno jisme har padosi gap apni range me ho aur total khiskana sabse kam ho.**

```text
Input       Output
4           10
5 6 20 21
4 6
4 6
1 2
```

Pehla gap kennel 2 ko kennel 1 se kam se kam 4 daayein rakhta hai, jabki purani jagahon me farak 1 hai. Sabse sasta total 10 hai.

## Samasya samjho

- `x_i` kennel `i` ki abhi ki jagah hai, aur `[lo_i, hi_i]` agle wale tak ka gap baandhta hai.
- Sirf nayi positions chunni hain, aur wo negative ho sakti hain.
- Ek kennel ho to cost 0 hai.

> **Note:** Har gap ki apni range hai, isliye positions ko shift karke saare gaps zero nahi maan sakte.

## Hal tak pahuncho

### Example 1: do kennels jo ek hi jagah chahte hain

x = 4, 4, 4 lo aur dono gaps [2, 3] me. Kennel 2 ko 4 par rehne do, to kennel 1 jaata hai 2 par aur kennel 3, 6 par. Cost 2 + 0 + 2 = 4. Kennel 1 ko 4 par rakhte to 0 + 2 + 4 = 6 hota.

**Kyun ye example?** Isse dikhta hai ki pehla kennel ruk sakta tha phir bhi use khiskana padta hai, to baayein se daayein wali koi choice safe nahi.

### Brute force

Koi best jawab har kennel ko sabse chhote ya bade gaps ke through kisi purani jagah se jodta hai. Aisi saari positions banana sahi hai, par unki ginti 2^n jaisi badhti hai, to ye sirf darjan bhar kennels tak chalta hai.

### Optimal

f(p), current kennel p par hone ka best cost, convex hai. Agla function [p - hi, p - lo] par f ka minimum hai: girta hissa lo se daayein jaata hai, chadhta hissa hi se, aur beech me flat talee banti hai. Girte hisse ke breakpoints max-heap me aur chadhte hisse ke min-heap me rakho, har ek ka ek saanjha shift. Phir |p - x| jodo: x flat hisse ke baayein ho to cost utni doori se badhta hai, x left heap me do baar jaata hai aur uska top right heap me. Ulta case bhi waisa hi hai, aur flat hisse ke andar x dono me ek baar jaata hai.

## Code likho

Input padho, `minShift` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:recovery-kennels-gap-limits-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har stored breakpoint ko ek-ek karke shift karna, jo quadratic hai.

**Convex function ka sliding-window minimum bas uski do sides ko door karta hai.**
