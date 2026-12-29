Ball speeds ki aisi linked list sort karo jisme odd places aur even places apne aap me pehle se ordered hain.

- Odd places `1, 3, 5, ...` wali speeds **kabhi kam nahi hoti**.
- Even places `2, 4, 6, ...` wali speeds **kabhi badhti nahi**.

**Poori list ko sabse slow ball se sabse tez ball tak sort karo aur uska naya pehla node return karo.** Ye `O(n)` time aur bas kuch extra variables me karo: `next` links badlo, function ke andar speeds ko array me copy mat karo.

Function `sortReadings(head)` likho (Python aur C me: `sort_readings`).
