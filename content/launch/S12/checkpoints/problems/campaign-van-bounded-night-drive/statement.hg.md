Election ka prachar `n` din chalta hai. Van ek seedhe highway par chalti hai, jahan jagah ek integer hai: kilometre mark, jo negative bhi ho sakta hai. Har din van ek integer jagah par khadi hoti hai.

Din `i` ko jagah `a[i]` par rally hoti hai. Agar van jagah `x` par khadi ho, to party `w[i] · |x - a[i]|` supporters khoti hai.

Din 1 par van kahin se bhi shuru kar sakti hai. Din `i` se pehle wali raat (`i ≥ 2` ke liye) driver jagah ko `lo[i]` se `hi[i]` tak ke amount se badalta hai: yaani `lo[i] ≤ x[i] - x[i-1] ≤ hi[i]`. Negative amount matlab chhote marks ki taraf drive. Agar `lo[i] > 0` hai, to van ko us raat aage badhna **hi** padta hai.

**Saare `n` dino me khoye gaye supporters ka sabse chhota total batao.**

Function `leastLoss(n, a, w, lo, hi)` likho (Python aur C me: `least_loss`) jo ye total lautaye.
