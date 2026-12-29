Model ke scores se agla word top-`k` aur temperature se chuno, diye random number `u` se.

**`next_word(scores, temperature, k, u)` likho.** `scores` 1-D float array hai, har word ka ek score.

1. Sabse bade score wale `k` words hi rakho. Cut par barabar scores: chhote word number rakho.
2. Temperature $T$ se rakhe gaye scores $z_i$ ko sirf rakhe words par chances mein badlo:

$$p_i = \frac{\exp(z_i / T)}{\sum_j \exp(z_j / T)}$$

3. Rakhe words ko **badhte word number** mein chalo aur chances jodte jao. Jawab pehla word hai jahan running sum `u` se **bada** ho.

`T` `0` ho to ye sab chhod do: sabse bade score wala word (tie par chhota number) lo, chance 1.

**Word number aur uska chance $p_i$ return karo.** Scores 2000 tak ho sakte hain, $\exp$ ke saath dhyan rakho. Input ko mat badalna.
