Nurse har bed par jaate waqt patient ID note karti hai. Ek list **morning** round ki hai aur ek **evening** round ki. Ek hi list mein ek ID do baar bhi ho sakti hai.

**`compare_rounds(morning, evening)` likho.** Ye chaar **sets** ka tuple return kare, isi order mein:

1. jo patients kisi bhi round mein dikhe,
2. jo patients dono rounds mein dikhe,
3. jo patients morning mein dikhe par evening mein nahi,
4. jo patients dono mein se sirf ek round mein dikhe.

Function ke aas paas ka program likha hua hai. Wo har set ko sorted order mein print karta hai, aur khali set ke liye `-`. Dono lists ko badalna mana hai.
