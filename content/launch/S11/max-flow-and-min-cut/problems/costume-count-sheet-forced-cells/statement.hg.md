Ek drama troupe ke costume room me `r` shelves aur `c` tarah ke costumes hain. Ek sheet par likha tha ki har shelf par har tarah ke kitne costumes hain. Sheet phat gayi, aur bas itna bacha hai:

- shelf `i` par theek `rowNeed[i]` costumes hain,
- tarah `j` ke theek `colNeed[j]` costumes hain,
- shelf `i` par tarah `j` ke zyada se zyada `cap[i][j]` costumes hain.

Ek **filling** har cell me `0` se `cap[i][j]` tak ek poora number rakhti hai, aisa ki saare totals sahi baithen.

**Har cell ke liye pata karo ki kya sabhi fillings me wahan ek hi number hai.** Wo number do, ya `-1` agar do fillings is cell me alag hain. Agar koi filling hai hi nahi, to wo batao.

Function `fixedCells(r, c, rowNeed, colNeed, cap)` likho (Python aur C me: `fixed_cells`). Ye jawab row dar row lautata hai, ya filling na ho to khaali result (C me `0` lautao, warna `out` bharo aur `1` lautao).
