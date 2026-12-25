Ek zameen ka plot convex polygon hai. Uske `n` corner patthar grid points par hain aur plot ke chaaron taraf kram se `1` se `n` tak number diye gaye hain.

Zameen daftar ko simple naksha chahiye. Wo **ek ek karke, `k` baar** corner patthar hataata hai. Har step me:

- Naksha par bache har patthar ke liye wo triangle lo jo us patthar aur uske abhi ke do padosiyon se banta hai.
- Wo patthar hatao jiske triangle ka **area sabse chhota** ho. Kai sabse chhote hon to sabse chhote number wala hatao.
- Ab uske dono padosi ek seedhi side se jud jaate hain.

Aakhri plot ke **strictly andar** wale har grid point par aam ka ek paudha lagta hai.

**Aakhri hataye gaye patthar ka number aur paudhon ki ginti batao.**

Function `trimPlot(k, x, y)` likho (Python aur C me: `trim_plot`) jo ye do numbers isi kram me lautaye.
