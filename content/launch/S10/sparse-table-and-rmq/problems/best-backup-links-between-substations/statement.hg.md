Ek sadak par `n` sub-stations hain, ek ek kilometre par. Sub-station `i` ki spare capacity `a[i]` hai.

Backup link do alag sub-stations `i < j` ko jod sakta hai agar unke beech zyada se zyada `D` km ho, yaani `j - i ≤ D`. Link ki **worth** `a[i] + a[j] - c × (j - i)` hai, jahan `c` har km cable ka kharcha hai. Worth negative bhi ho sakti hai.

Board ko **theek `K` alag links** banane hain. Ek sub-station kai links me ho sakta hai.

**`K` links ki sabse badi mumkin total worth batao.**

Function `bestLinks(a, d, c, k)` likho (Python aur C me: `best_links`) jo ye total lautaye.
