Ek drama troupe ka chorus stage par `r` rows aur `c` columns ke grid me khada hai. Costume room ko har dancer ko ya to **white** ya **red** costume deni hai. Dono bahut saari hain.

Row `i`, column `j` wala dancer white me `white[i][j]` taaliyaan paata hai, ya red me `red[i][j]`. Audience ko contrast bhi pasand hai. Paas khade do dancers ko extra taaliyaan milti hain agar unke rang **alag** hon: row `i` ke columns `j` aur `j + 1` ke liye `across[i][j]`, aur column `j` ki rows `i` aur `i + 1` ke liye `down[i][j]`. Tirchhe padosi nahi gine jaate.

**Har dancer ka rang aise chuno ki kul taaliyaan sabse zyada hon, aur wo total lautao.**

Function `mostApplause(white, red, across, down)` likho (Python aur C me: `most_applause`).
