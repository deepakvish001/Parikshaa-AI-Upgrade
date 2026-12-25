Chai ka khet `n` rows aur `m` columns ki kyaariyon ka grid hai. Jin do kyaariyon ki side common hai, unke beech Meera raaste ka ek **piece** bana sakti hai. Har piece ki ek value hai: kuch nazaaron ke liye tourist paise dete hain, aur kuch pieces kamaai se zyada kharcha karte hain, isliye value negative bhi ho sakti hai.

Bane hue pieces khet ko **plots** me kaatte hain: do kyaariyan ek hi plot me hain agar tum side se side chalte hue, koi bana hua piece paar kiye bina, ek se doosri tak ja sakte ho. Khet ka kinaara plots ko bahar se hamesha band rakhta hai. Plan ko do niyam maanne hain.

- Har plot kyaariyon ka poora rectangle hai.
- Har bane hue piece ke dono taraf alag plots hain, yaani koi raasta plot ke beech me khatam nahi hota.

**Bane hue pieces ki sabse badi total value batao.** Kuch na banana bhi chalega: tab poora khet ek plot hai aur total `0` hai.

Function `bestPaths(n, m, side, below)` likho (Python aur C me: `best_paths`) jo ye total lautaye. `side[i][j]` row `i` ki kyaari `j` aur `j + 1` ke beech wale piece ki value hai, aur `below[i][j]` row `i` ki kyaari `j` aur row `i + 1` ki kyaari `j` ke beech wale piece ki value hai (sab `0` se).
