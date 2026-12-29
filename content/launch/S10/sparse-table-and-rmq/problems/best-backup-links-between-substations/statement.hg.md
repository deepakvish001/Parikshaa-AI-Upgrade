Ek sadak par `n` sub-stations hain, ek ek kilometre par. Sub-station `i` ki spare capacity `a[i]` hai. **Theek `K` alag backup links ki sabse badi mumkin total worth batao.**

- Link do alag sub-stations `i < j` ko tabhi jod sakta hai jab unke beech zyada se zyada `D` km ho, yaani `j - i ≤ D`.
- Link ki **worth** `a[i] + a[j] - c × (j - i)` hai, jahan `c` har km cable ka kharcha hai.
- Worth negative bhi ho sakti hai.
- Ek sub-station kai links me ho sakta hai.

Function `bestLinks(a, d, c, k)` likho (Python aur C me: `best_links`) jo ye total lautaye.
