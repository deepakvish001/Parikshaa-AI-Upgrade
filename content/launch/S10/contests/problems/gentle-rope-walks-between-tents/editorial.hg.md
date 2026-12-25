## Samasya

**Tents ke wo pairs gino jinki height ka fark unki doori se zyada nahi.**

```text
Input       Output
5           4
3 4 8 9 9
```

Tents 1 aur 2 me 1 ka fark hai aur doori 1 hai. Aakhri teen tents ki heights 8, 9 aur 9 hain, jo kaafi paas hain. Baaki har pair bahut dhalaan wala hai.

## Samasya samjho

- Tents `i < j` ke beech doori `j - i` hai.
- Theek barabar bhi allowed hai.
- `5 * 10^9` tak pairs jud sakte hain, to ginti 64 bits maangti hai.

> **Note:** Beech ka tent kabhi rassi nahi rokta.

## Hal tak pahuncho

### Example 1: girta hua trail

Heights 9, 8, 7 lo. Har step theek 1 girta hai. `h - i` ki values 8, 6, 4 hain aur `h + i` ki values 10, 10, 10. Teeno ka `h + i` same hai, to barabar values ka order sahi hona chahiye. Teeno pairs judte hain.

**Kyun ye example?** Barabar keys par hi sorted ginti aksar pairs kho deti hai.

### Brute force

Saare pairs check karo. 100000 tents par ye karib 5 billion checks hain.

### Optimal

`i < j` ke liye rule kehta hai `h[j] - h[i] ≤ j - i` aur `h[i] - h[j] ≤ j - i`. Ye hain `h[j] - j ≤ h[i] - i` aur `h[i] + i ≤ h[j] + j`. Dono milkar `i < j` bhi zaroori kar dete hain, to indices bhool sakte ho. Tents ko `h + i` se sort karo, aur barabar values ko `h - i` bade se chhote. Is order me chalo aur binary indexed tree se poochho ki pehle wale kitne tents ka `h - i` barabar ya bada hai. Phir ye tent jodo.

## Code likho

Input padho, `countRopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gentle-rope-walks-between-tent-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: absolute value ki sirf ek taraf sambhalna, ya barabar keys ulte order me sort karna.

**Absolute value ko do inequalities me todo, aur pair ki shart do keys wali ginti ban jaati hai.**
