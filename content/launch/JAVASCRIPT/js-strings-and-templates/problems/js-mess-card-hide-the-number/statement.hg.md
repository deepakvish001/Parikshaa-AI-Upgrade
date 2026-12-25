Har hosteller ke paas mess card ka code hai. Notice board par sirf uske **aakhri `k` characters** dikh sakte hain. Students code mein jahan marzi spaces aur `-` ke nishaan daal dete hain.

**Function `maskCard(typed, k)` likho.** Ye steps karo:

1. `typed` se har space aur har `-` hatao.
2. Aakhri `k` characters waise hi rakho aur unse pehle ke har character ki jagah `*` likho.
3. Result ko **left se** chaar chaar ke groups mein kaato aur groups ko `-` se jodo. Aakhri group chhota ho sakta hai.

Agar `k` `0` hai, to har character chhupta hai. Agar `k` code ki length ya usse zyada hai, to kuch nahi chhupta. Aapke function ke aas paas ka program har card ke liye use ek baar call karta hai.
