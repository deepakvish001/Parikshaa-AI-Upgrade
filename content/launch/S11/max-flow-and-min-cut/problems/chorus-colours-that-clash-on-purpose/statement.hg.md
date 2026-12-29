Dancers `r` rows aur `c` columns ke grid me khade hain. **Har dancer ko white ya red costume do taaki kul taaliyaan sabse zyada hon, aur wo total lautao.** Dono costumes bahut saari hain.

- Row `i`, column `j` wala dancer white me `white[i][j]` taaliyaan paata hai, ya red me `red[i][j]`.
- Paas khade do dancers ko extra taaliyaan milti hain agar unke rang **alag** hon: row `i` ke columns `j` aur `j + 1` ke liye `across[i][j]`, aur column `j` ki rows `i` aur `i + 1` ke liye `down[i][j]`.
- Tirchhe padosi nahi gine jaate.

Function `mostApplause(white, red, across, down)` likho (Python aur C me: `most_applause`).
