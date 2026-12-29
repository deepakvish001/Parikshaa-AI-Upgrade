**Morning** round aur **evening** round ke patient IDs compare karo. Ek hi list me ek ID do baar bhi ho sakti hai.

**`compare_rounds(morning, evening)` likho.** Ye chaar **sets** ka tuple return kare, isi order me:

1. jo patients kisi bhi round me dikhe,
2. jo patients dono rounds me dikhe,
3. jo patients morning me dikhe par evening me nahi,
4. jo patients dono me se sirf ek round me dikhe.

Function ke aas paas ka program har set ko sorted order me print karta hai, aur khaali set ke liye `-`. Dono lists ko badalna mana hai.
