## Samasya

**Aise din chuno ki har gap apni window me ho aur plan se weighted doori sabse kam ho.**

```text
Input       Output
3           12
5 2 3 0 0
4 4 1 2 3
9 1 5 1 2
```

Sample 2 me plan ka gap -7 hai par kam se kam 5 chaahiye, to 12 din ki movement lagti hai, har din ka kharcha 1.

## Samasya samjho

- Rockets ka order tay hai.
- Gap ki sabse chhoti aur sabse badi allowed value hai.
- Har rocket ke liye baad me aur pehle ke daam alag hain.

> **Note:** `f(x)` ko sabse kam kharcha lo jab aakhri rocket din `x` par ude. Agla function `[x - r, x - l]` par `f` ka minimum aur naya kharcha hai. Dono steps convexity bachate hain.

## Hal tak pahuncho

### Example 1: peeche dhakelna

Do rockets din 10 par planned hain aur gap theek 3 chaahiye. Pehle ka har din 1 aur doosre ka 5 kharcha hai. Din 7 aur 10 rakhne par 3 lagta hai, jabki din 10 aur 13 par 15.

**Kyun ye example?** Doosra rocket tay karta hai ki pehla kahan ho.

### Brute force

Har din ke liye `f` rakho aur har gap try karo. Din lakhon hain aur rockets 30000.

### Optimal

Un breakpoints ko rakho jahan `f` ka slope badalta hai, badlav ke size ke saath. Girta hissa max-heap me, chadhta min-heap me. Window minimum girte hisse ko `l` aur chadhte ko `r` se daayein sarkata hai, to har heap ko ek shift chaahiye. Jaldi ke `q` per din jodne ke liye din `a` par weight `q` chadhte heap me daalo aur uske sabse chhote dinon se `q` units girte heap me le jao, weight guna doori minimum me jodte hue. Der ka kharcha iska mirror hai. Har step me zyada se zyada ek entry tootti hai.

## Code likho

Input padho, `cheapest_calendar` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shifting-the-launch-calendar-c-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: cost ki har unit ke liye alag heap entry banana, ya sabse bada gap bhoolna.

**Convex DP breakpoints ka ek multiset hai.**
