**Hal kiya udaharan 2: sabse paas ki khaali seat.** Seats 1 se 10 khaali hain. x ki request ko sabse chhoti khaali seat ≥ x milti hai, ya "none". Operations: ≥ x wali sabse paas ki value dhoondho, phir use delete karo. Sorted `vector` use jaldi dhoondh leta hai, par har erase O(n) values khiskata hai. Ordered set dono O(log n) me karta hai. Java me `ceiling` `Integer` lautata hai jo seat na ho to `null` hai: use `int` me rakho to program crash hota hai.

**Hal kiya udaharan 3: ab tak ka 3rd sabse bada score.** Har score ke baad ab tak ka 3rd sabse bada print karo, ya −1. Zyada se zyada 3 scores ka min-heap rakho: uska top jawab hai, aur har kadam O(1) hai. C++ ko iske liye `greater<int>` chahiye, kyunki `priority_queue` sabse bade ko top par rakhta hai. Java ka `PriorityQueue` pehle se min-heap hai.

**Dry run: 1 statement, 3 candidates.** 8 commands `add x`, `has x` aur `smallest` milate hain. Program ginta hai ki har candidate kitni values dekhta:

| Candidate | `add` | `has` | `smallest` |
|---|---|---|---|
| unsorted `vector` | 1 | milne tak scan | sab scan |
| hash set | 1 | 1 | sab scan |
| ordered set | lagbhag log₂ n | lagbhag log₂ n | 1 |

4 values par totals 19, 14 aur 14 hain. 200000 adds aur 200000 `smallest` queries par ye lagbhag 4 · 10^10, 4 · 10^10 aur 3.5 · 10^6 ho jaate hain.
