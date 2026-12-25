## Samasya

**Do tables ko multiply karo jo sirf apne non-zero cells se di gayi hain.**

```text
Input       Output
2 3 2 3 4   3
1 1 2       1 1 9
1 3 1       1 2 -2
2 2 3       2 2 15
1 1 4
2 2 5
3 1 1
3 2 -2
```

Cell (1, 1) ko do terms milte hain, ek dish 1 se aur ek dish 3 se. Cells (1, 2) aur (2, 2) ko ek-ek term milta hai.

## Samasya samjho

- `A` ka cell `(hostel, dish, plates)` hai; `B` ka cell `(dish, item, stock)` hai.
- Term tabhi banta hai jab dono cells ki dish same ho.
- 0 wala total print nahi hota.

> **Note:** Sizes 10^5 hain, par har table me zyada se zyada 20000 cells hain.

## Hal tak pahuncho

### Example 1: ek hostel, do dishes

Maano hostel 1 ki dish 1 ki 3 plates aur dish 2 ki 2 plates hain. Dish 1 me saamaan 4 ka 5 lagta hai, dish 2 me saamaan 4 ka 1. Saamaan 4 pehle 15, phir 17 hota hai.

**Kyun ye example?** Do dishes ek hi cell me jaati hain, isliye jodna hai, overwrite nahi karna.

### Brute force

Poori tables banao aur `i`, `j`, `k` par teen loops chalao. Har side 10^5 ho to 10^15 steps hain, aur tables memory me nahi aati.

### Optimal

Sirf `A` ka column `k` aur `B` ki row `k` mil sakte hain. `B` ko har row ki cells list ki tarah rakho. Phir `A` ki rows kram se lo. Row ke har cell `(k, v)` ke liye `B` ki list `k` par chalo aur `v * w` ko column `j` ke total me jodo. Chhue hue columns yaad rakho, unhe sort karo, non-zero wale print karo aur saaf karo. Kaam matching pairs jitna hai, tables ke size jitna nahi.

## Code likho

Input padho, `multiply` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mess-order-raw-item-to-run]]

Time complexity O(p + q + P + t log t), P is the number of matching pairs and t the cells reached hai aur extra space O(p + q + c) hai.

Aam galti: jis cell ke terms cancel hokar 0 ho gaye use list karna, ya total 32 bit me rakhna.

**Sparse data me jo data hai us par chalo, poore grid par nahi.**
