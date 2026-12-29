`k` stall scores ko softmax shares mein badlo, aur har diye random number ke liye ek stall chuno.

**`send_visitors(scores, tau, draws)` likho.** `scores` aur `draws` 1-D float arrays hain; `tau` > 0 **temperature** hai. Stall `i` ka share hai

$$p_i = \frac{\exp(s_i / \tau)}{\sum_{j} \exp(s_j / \tau)}$$

jahan $s_i$ uska score hai. Chhota $\tau$ lagbhag sabko best stall par bhejta hai; bada $\tau$ sabko barabar maanta hai.

0 se 1 ke number `u` ke liye shares ko ek line mein rakho: pehle stall 0, phir stall 1, aur aage. **Pehla stall chuno jahan shares ka running total `u` se bada ho.**

Scores rupees mein sales hain aur das lakh (a million) tak ho sakte hain; shares tab bhi sahi hone chahiye.

**`k` shares ka array, aur chune gaye stalls ka array return karo**, `draws` ke har number ke liye ek. Inputs ko mat badalna.
