## Samasya

**Khet ke andar us square ki sabse badi whole side batao jiske strictly andar koi post na ho.**

```text
Input    Output
12 8 3   6
4 3
9 6
6 1
```

(6, 0) se side 6 wale square ke left edge par ek post hai aur top edge par ek, to andar koi nahi. Badi sides me hamesha koi post phansta hai.

## Samasya samjho

- Kinare ya corner wala post chalta hai.
- Square kisi bhi real point se shuru ho sakta hai.
- Jawab kam se kam 1 hai, kyunki whole numbers par rakha unit square koi whole point andar nahi rakhta.

> **Note:** Agar side `s` chalti hai to har chhoti side chalti hai, isliye jawab binary search se milta hai.

## Hal tak pahuncho

### Example 1: ek row me posts

10 by 6 khet me posts (3, 3) aur (8, 3) par hain. Side 4 ke liye 3 se 7 tak ki strip me koi post nahi, kyunki uske kinaron wale posts nahi ginte. To poori height 6 ek gap hai aur side 4 fit hai. Side 5 ke liye 3 se 8 tak ki strip bhi khaali hai, to 5 bhi fit hai.

**Kyun ye example?** Isse dikhta hai ki strip ki dono sides wale posts ko bahar rakhna hai.

### Brute force

Har side, har jagah aur har post try karo. Ek arab side wale khet par ye namumkin hai.

### Optimal

`s` par binary search karo. Kisi sahi square ko left khiskao jab tak wo post ya khet ke kinare se na mile, to left edge `a` 0 ya kisi post ka x hai. Rok sirf `a < x < a + s` wale posts sakte hain. Square tab fit hai jab in posts ki sorted heights me, 0 aur H ke saath, padosi gap kam se kam `s` ho. `a` badhne par posts strip me aate aur jaate hain. Heights sorted rakho aur har badlav par bade gaps ki ginti update karo.

## Code likho

Input padho, `largestSquare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:largest-clear-square-plot-run]]

Time complexity O(n log n · log(min(W, H))) hai aur extra space O(n) hai.

Aam galti: strip ki sides wale posts ginna, ya ek height ke saare posts hata dena jab sirf ek nikal raha ho.

**Side ka andaaza lagao, phir khiskti strip haan ya na bata deti hai.**
