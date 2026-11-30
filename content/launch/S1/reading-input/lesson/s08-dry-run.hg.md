**Udaharan 5: ek number, phir ek line.** Metro display pehli line se gate number aur doosri se spaces wala station naam padhta hai. Input `3` hai, phir `Green Park Metro`. Slider me padhne wali ungli follow karo.

| Iske baad | gate | station | ungli kahan hai |
|---|---|---|---|
| `cin >> gate` | 3 | – | 3 ke baad wale newline se thik pehle |
| `cin >> ws` | 3 | – | Green ke `G` par |
| `getline` | 3 | `Green Park Metro` | doosri line ke baad |
| print | 3 | `Green Park Metro` | – |

`ws` ke bina C++ program `Gate 3: ` chhaapta hai aur uske baad kuch nahi, kyunki `getline` ne line 1 ka khaali bacha hissa padha. Java ka `In` seedhe agli line deta hai.
