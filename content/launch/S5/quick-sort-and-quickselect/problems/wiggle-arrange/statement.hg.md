Weights `b[0], b[1], ..., b[n − 1]` **wave** banate hain jab

`b[0] < b[1] > b[2] < b[3] > b[4] < ...`

Yaani even places (0, 2, 4, ...) padosiyon se halke aur odd places bhaari. Signs strict hain. Ek dibba wave hai. Rule: weights sort karo; **halka half** (`⌈n / 2⌉` sabse halke) even places par, **bhaari half** odd places par; har half me sabse bhaari pehle, left se. `3 1 4 1 5` ke liye halves `1 1 3` aur `4 5`, line `3 5 1 4 1`.

Tumhe `t` shelves milti hain. **Har ek ke liye, in dibbon se koi wave ban sakti ho to is rule ki line print karo, warna `-1`.** Jab bhi koi wave hoti hai, rule ki line wave hoti hai.

Do functions likho:

- `quickSort3(a, lo, hi)` (Python me `quick_sort3(a)`, jo nayi sorted list lautaata hai; C me `quick_sort3`): **random** pivot aur `< v`, `== v`, `> v` wale three-way split ka quick sort. Weights repeat hote hain, aur hidden tests sorted, ulte, badhte phir ghat-te, ya sab barabar hain: fix pivot time out hota hai. (Library sort bhi chalta hai.)
- `waveOrder(a)` (Python aur C me: `wave_order`): rule ki line banao aur lautaao, ya wave na ho to khaali result.
