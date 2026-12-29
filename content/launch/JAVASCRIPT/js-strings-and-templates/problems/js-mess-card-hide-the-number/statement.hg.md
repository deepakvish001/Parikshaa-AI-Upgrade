**Function `maskCard(typed, k)` likho**, jo mess card code ke sirf **aakhri `k` characters** dikhaye. Ye steps karo:

1. `typed` se har space aur har `-` hatao.
2. Aakhri `k` characters waise hi rakho aur unse pehle ke har character ki jagah `*` likho.
3. Result ko **left se** chaar chaar ke groups mein kaato aur groups ko `-` se jodo. Aakhri group chhota ho sakta hai.

Agar `k` `0` hai, to har character chhupta hai. Agar `k` code ki length ya usse zyada hai, to kuch nahi chhupta. Tumhare function ke aas paas ka program har card ke liye use ek baar call karta hai.
