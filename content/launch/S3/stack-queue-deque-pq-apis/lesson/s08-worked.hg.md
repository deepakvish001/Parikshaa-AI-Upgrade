Hal kiye udaharan 1 se 3 C++ containers, priority queues aur comparators wale sections me hain. 4th heap ko kaam me lagata hai.

**Hal kiya udaharan 4: stream me 3 sabse oonche scores.** Scores 1-1 karke aate hain; har ek ke baad ab tak ka 3rd highest print karo. Har baar dobara sort karna har score par O(n log n) hai. Iski jagah ab tak ke k sabse oonche scores ka **size k ka min-heap** rakho; uska top theek k-th highest hai. Naye score s ke liye: heap me k se kam values hain to s push karo; warna agar s top se bada hai, to top pop karo aur s push karo; warna s chhod do.

| Score | Uske baad heap | 3rd highest |
|---|---|---|
| 40, 15, 70 | {15, 40, 70} | 15 |
| 55 | 15 bahar, {40, 55, 70} | 40 |
| 90 | 40 bahar, {55, 70, 90} | 55 |
| 10 | nazarandaaz | 55 |
| 65 | 55 bahar, {65, 70, 90} | 65 |

Har score O(log k) ka hai: kul O(n log k), O(k) memory ke saath. **Sabse badi** values rakhne ke liye **min**-heap use hota hai, kyunki agla phenkne wala rakhe hue me sabse chhota hai.
