## Samasya

**Noisy photos ke batch ko ek hi noise levels se teen tareekon se neeche laao aur har ek ke network calls gino.**

```text
Input                  Output
1                      0.537667
1 1 2                  0.275243
2.0000 1.0000 0.0000   0.329190
1.0000                 2 2 3
0.5000
0.0000
0.0000
0.4000
-1.0000
```

Hilta walk 1 - 1.5 · 0.462117 + 0.4 · 1.732051 par jaata hai, phir ek saaf kadam leta hai; dono shaant walk pehle 0.462117 chalte hain.

## Samasya samjho

- Levels girte hain, isliye shaant kadam ki lambai negative hai.
- Sirf level 0 par utarne wala kadam noise aur doosri nazar chhodta hai.
- Ek call poore batch par chalti hai aur ek hi gini jaati hai.

> **Note:** Utarne wale kadam par teeno niyam ek jaise hain: level guna bataya gaya noise ghatao.

## Hal tak pahuncho

### Example 1: ek value, levels 2 aur 1

Maano network shuru mein 0.6 aur trial point par 0.2 kehta hai. 5 se ek nazar 4.4 deti hai. Do nazar 5 - 0.4 = 4.6 deti hain. Hilta walk apne noise se pehle 5 - 1.5 · 0.6 = 4.1 par jaata hai.

**Kyun ye example?** Teen numbers teeno niyam ko saath saath dikhate hain.

### Brute force

Har photo ko akele, number dar number chalao. Sahi hai, par Python har chhota sum khud dohrata hai.

### Optimal

Score ko shaant equation mein rakho: dono levels cut jaate hain aur dhalaan bataya gaya noise hi hai. Hilte walk mein sirf ek cut hota hai, isliye khinchaav squared level ka badlaav baata level hai. Do nazar wale kadam mein pehli dhalaan sambhalo, trial point ko agle level ke saath dekho, aur purane point se average ke saath kadam lo.

## Code likho

Input padho, `three_walks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m n d^2) hai aur extra space O(n d) hai.

Aam galti: Hilte walk mein shaant dhalaan lagana. Dugne khinchaav ke bina joda hua noise kabhi nahi hatta.

**Hilne ko zyada khinchaav chahiye; doosri nazar seedha raasta khareedti hai.**
