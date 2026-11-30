**Udaharan 5: temp dabbe se swap.** Input `5 8` hai. Slider follow karo aur dekho har kadam par kaunse dabbe badalte hain.

| Iske baad | left | right | temp | chhapa |
|---|---|---|---|---|
| read | 5 | 8 | – | – |
| `temp = left` | 5 | 8 | 5 | – |
| `left = right` | 8 | 8 | 5 | – |
| `right = temp` | 8 | 5 | 5 | – |
| print | 8 | 5 | 5 | `8 5` |

Teesri row dekho: ek pal ke liye `left` aur `right` dono me 8 hai. Yahi wo pal hai jab galat 2-kadam swap 5 kho deta hai. `temp` hi use bachata hai.
