Tags ko `cap` slots ki **ring** me rakho: `front` sabse purane tag ka slot hai, `count` rakhe tags ki ginti, aur agla tag slot `(front + count) % cap` me jaata hai. Shuru me `cap = c0`, `front = 0`, `count = 0`.

Tag aaye aur ring **full** ho (`count == cap`) to pehle use **badhaao**:

1. `2 · cap` khaali slots ki nayi ring banao;
2. rakhe tags ko **queue order me** (sabse purana pehle) slots `0, 1, …, count - 1` me copy karo;
3. `front = 0` karo aur `cap` double karo.

`copies` rakho, yaani saare badhaane me copy hue tags ki kul ginti. `q` commands hain:

- `P x`: tag `x` aata hai;
- `O`: sabse purana tag jaata hai. Use print karo, ya `EMPTY`. Uska slot khaali ho jaata hai.

**Har `O` ka jawab print karo. Ant me `cap`, `front` aur `copies` ek line me, phir slot 0 se saare `cap` slots ek line me print karo, khaali slot ke liye `.`.**

Teen functions likho: `grow()`, `pushItem(x)` aur `popItem()` (Python aur C me: `grow`, `push_item` aur `pop_item`). Khaali ring par `popItem()` `-1` lautaata hai.
