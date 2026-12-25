## Samasya

**Har square ke beej kaise jodein aur kam beej wale squares ki list kaise banayein?**

```text
Input     Output
1         0 7
2 2 2 5   0 3
0 1       3
1 1       0 0
7 3       1 0
          1 1
```

Dono drops column 1 mein 7 aur 3 beej daalte hain; sirf 7 wala square `need` tak pahunchta hai, to baaki teen thin hain.

## Samasya samjho

- Har coordinate apne size ke saath alag se limit hota hai.
- Kai drops, alag nishane wale bhi, ek hi square mein aa sakte hain.
- Theek `need` beej wala square thin nahi hai.

> **Note:** negative numbers NumPy mein valid indexes hain aur aakhir se ginte hain.

## Hal tak pahuncho

### Example 1: fence se laga drop

2 rows aur 3 columns wale khet mein drops (-1, 4) par 5 beej aur (0, 2) par 1 beej ka nishana lagate hain. Clip karne se (-1, 4) ban jaata hai (0, 2), to us square mein 6 hain. `need = 2` par baaki paanch squares thin hain.

**Kyun ye example?** do alag nishane ek square mein milte hain, aur ek nishana negative hai.

### Brute force

Har drop ki row aur column `if` se theek karo, list of lists mein jodo, phir har square check karo. Sahi hai, par sab Python mein chalta hai.

### Optimal

`np.clip(row, 0, h - 1)` aur `np.clip(col, 0, w - 1)` naye arrays dete hain jisme har nishana khet ke andar hai. Iske bina negative nishana koi error nahi deta: chupchaap doosri taraf se gin leta hai. Phir `np.add.at(grid, (r, c), seeds)` har drop jodta hai, pair repeat ho tab bhi. Aakhir mein `np.nonzero(grid < need)` thin squares ke row numbers aur column numbers row order mein deta hai; unhe saath saath stack karne se do columns wala array banta hai.

## Code likho

Input padho, `sow_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h * w + k) hai aur extra space O(h * w + k) hai.

Aam galti: `grid[r, c] += seeds`, jo repeat hone wale square ka ek hi drop rakhta hai.

**Pehle positions clip karo, phir `np.add.at` se jodo.**
