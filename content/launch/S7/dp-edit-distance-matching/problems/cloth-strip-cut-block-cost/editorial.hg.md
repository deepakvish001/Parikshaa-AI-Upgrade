## Samasya

**Patti `a` ko `b` banane ka kam se kam kharcha nikalo, jab har cut ya silai ke tukde par silai fees ek baar lagti hai.**

```text
Input    Output
abxyzc   8
abc
5 5 1
```

`abxyzc` ko `abc` banane ke liye `xyz` ek tukde me kaato. Silai ke 5 aur teen patches ke 3, yaani 8.

## Samasya samjho

- Rangne ka kharcha har patch par `c` hai.
- Kaatne ya silne ke tukde par `o` ek baar aur `e` har patch par lagta hai.
- Patches ka kram wahi rehta hai.

> **Note:** Kharche 2 billion se upar ja sakte hain, isliye 64-bit type lo.

## Hal tak pahuncho

### Example 1: ek lamba tukda banaam do chhote

`o` 6 aur `e` 1 lo. Door-door do patches kaatna 7 + 7 = 14 hai. Teen padosi ek saath kaatna 9 hai, to beech ka patch rang kar cuts jodna aksar faayde ka hota hai.

**Kyun ye example?** Har tukde ki fees se ek kadam ka daam pichhle kadam par tikta hai.

### Brute force

Har kadam par har lambaai aazmao. Tareeke pattiyon ki lambaai ke saath exponential badhte hain.

### Optimal

Teen tables rakho. `cut` wo best kharcha hai jab aakhri chaal purana patch hataana ho: upar wale cut ko `e` me badhao, ya upar ke best se `o + e` me naya kholo. `stitch` yahi baayein se karta hai. `best` in dono aur diagonal rangne ya rakhne me sabse chhota hai. Har ek ki ek row kaafi hai.

## Code likho

Input padho, `cheapestRemake` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cloth-strip-cut-block-cost-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: har patch par `o` dena, ya har cell me bas ek chaal yaad rakhna.

**Chaal ka daam pichhli chaal par tika ho to pichhli chaal ko state me daalo.**
