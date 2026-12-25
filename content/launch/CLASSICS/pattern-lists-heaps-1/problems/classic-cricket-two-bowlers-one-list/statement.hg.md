Nets par do bowlers baari-baari ek-ek ball daalte hain, aur har ball ki speed ek linked list ke end me jud jaati hai. Spinner shuru karta hai, isliye uski balls odd places `1, 3, 5, ...` par hain. Pacer ki balls even places `2, 4, 6, ...` par hain.

Spinner warm up ho raha hai: uski speed **kabhi kam nahi hoti**. Pacer thak raha hai: uski speed **kabhi badhti nahi**.

**Poori list ko sabse slow ball se sabse tez ball tak sort karo aur uska naya pehla node return karo.** Ye `O(n)` time aur bas kuch extra variables me karo: `next` links badlo, function ke andar speeds ko array me copy mat karo.

Function `sortReadings(head)` likho (Python aur C me: `sort_readings`).
