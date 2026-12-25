## Samasya

**Din `f` se shuru hokar `g` din door wale `c` tyohaar dino ki ghantiyan jodo.**

```text
Input           Output
1 1 1 1 2 3 3   27
```

Ghantiyan 1, 1, 2, 3, 5, 8, 13, 21 hain. Din 2, 5 aur 8 par 1, 5 aur 21, to jod 27.

## Samasya samjho

- `x` aur `y` din 1 aur 2 ki ghantiyan hain, aur `p`, `q` niyam dete hain.
- `f` pehla tyohaar, `g` gap aur `c` tyohaaron ki ginti hai.
- `f`, `g` aur `c` teeno 10^18 ho sakte hain.

> **Note:** Ek matrix `M` jodi (agla din, aaj) ko ek din aage karta hai. To `M^g` use ek tyohaar se agle tak le jaata hai.

## Hal tak pahuncho

### Example 1: chhota jump

Fibonacci ghantiyan, `f = 1`, `g = 2` aur `c = 3` lo. Din 1, 3 aur 5 par 1, 2 aur 5 ghantiyan, jod 8.

**Kyun ye example?** Har tyohaar se agle tak wahi jump hai, to ye ek hi matrix ki powers ki series hai.

### Brute force

Aakhri tyohaar tak saare din chalo. Aakhri din lagbhag 10^36 ho sakta hai, kisi loop se bahar.

### Optimal

`v` ko din `f` ki state aur `N = M^g` lo. Humein `(I + N + ... + N^(c-1)) v` chahiye. 4 by 4 matrix banao: upar baayein `N`, neeche baayein aur daayein `I`, upar daayein zero. Har baar lagane par state agle tyohaar par jaati hai aur purani state running sum me judti hai. Uski `c` power lo aur `(v, 0)` par lagao.

## Code likho

Input padho, `festivalTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:festival-day-bell-strike-total-run]]

Time complexity O(log f + log g + log c) hai aur extra space O(1) hai.

Aam galti: `(N^c - I)` ko `(N - I)` se divide karna. Us matrix ka inverse shayad ho hi nahi.

**Matrix ki powers jodni hon to jod ko badi matrix ke andar rakho.**
