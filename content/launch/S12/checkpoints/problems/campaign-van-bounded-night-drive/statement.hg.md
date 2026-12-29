**`n` dino me har din van kahan khadi ho, ye aise chuno ki khoye gaye supporters ka total sabse chhota ho. Wo total lautao.**

- Van ek seedhe highway par chalti hai. Jagah ek integer hai (kilometre mark) aur negative bhi ho sakti hai. Har din van ek integer jagah par khadi hoti hai.
- Din `i` ko rally jagah `a[i]` par hai. Agar van jagah `x` par khadi ho, to party `w[i] · |x - a[i]|` supporters khoti hai.
- Din 1 par van kahin se bhi shuru kar sakti hai.
- Din `i` se pehle wali raat (`i ≥ 2` ke liye) jagah `lo[i]` se `hi[i]` tak ke amount se badalti hai: yaani `lo[i] ≤ x[i] - x[i-1] ≤ hi[i]`.
- Negative amount matlab chhote marks ki taraf drive. Agar `lo[i] > 0` hai, to van ko us raat aage badhna **hi** padta hai.

Function `leastLoss(n, a, w, lo, hi)` likho (Python aur C me: `least_loss`) jo ye total lautaye.
