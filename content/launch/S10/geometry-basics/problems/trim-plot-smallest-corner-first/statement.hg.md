Convex polygon se `k` baar corner hatao, har baar wo jiska triangle sabse chhota ho.

Polygon ek plot hai. Uske `n` corner patthar grid points par hain aur plot ke chaaron taraf kram se `1` se `n` tak numbered hain. Har step me:

- Naksha par bache har patthar ke liye wo triangle lo jo us patthar aur uske abhi ke do padosiyon se banta hai.
- Wo patthar hatao jiske triangle ka **area sabse chhota** ho. Kai sabse chhote hon to sabse chhota number hatao.
- Phir uske dono padosi ek seedhi side se jud jaate hain.

Aakhir me plot ke **strictly andar** wale har grid point par ek paudha lagta hai.

**Aakhri hataye gaye patthar ka number aur paudhon ki ginti**, isi kram me lautao.

Function `trimPlot(k, x, y)` likho (Python aur C me: `trim_plot`).
