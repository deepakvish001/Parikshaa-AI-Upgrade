Tumhare choice, rival ke choice aur dice wala game tree evaluate karo, aur apna best move chuno.

**`best_turn(parent, kind, weight, points)` likho.** Chaaron length `n` ke 1-D arrays hain. Place `0` abhi ka pal hai; har doosri place `i` kisi pehle wali place `parent[i]` ke neeche hai. `kind[i]`:

- `0`: tree yahan **khatam**; `points[i]` batata hai Zoya ke liye kitna achha (negative bhi).
- `1`: **Zoya** ek child chunti hai, apne liye best.
- `2`: **rival** chunta hai, Zoya ke liye sabse bura.
- `3`: **dice**: child `c` `weight[c]` ke anupaat mein chance se aata hai (whole numbers, jod 6 hona zaroori nahi).

Dice wali place ke liye:

$$V(i) = \frac{\sum_{c} w_c \cdot V(c)}{\sum_{c} w_c}$$

jahan $c$, $i$ ke children hain.

**Place `0` ki keemat aur wo place return karo jahan Zoya ko abhi jaana chahiye.** `1e-9` ke andar wali keematein barabar; barabar achhi places mein **sabse chhota number** lo. Place `0` par choice Zoya ka na ho to place ke liye `-1` do.

Jahan tree khatam nahi hota wahan `points` ka, aur jo place seedhe dice ke neeche nahi uske `weight` ka koi matlab nahi.
