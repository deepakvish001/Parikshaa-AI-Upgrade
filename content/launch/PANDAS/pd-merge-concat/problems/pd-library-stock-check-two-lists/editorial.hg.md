## Samasya

**Kitaabon ki do lists compare karke har kitaab ka haal kaise batayein?**

```text
Input   Output
1       4
3 3     10 DIFF 5 3
40 2    30 OK 1 1
10 5    40 MISSING 2 0
30 1    50 EXTRA 0 4
30 1
50 4
10 3
```

Sample 1 mein dono lists par chaar alag ids aati hain. Do dono mein hain, ek sirf register mein aur ek sirf shelf par.

## Samasya samjho

- Kisi bhi taraf ki har id ko ek row milti hai.
- Gayab side `0` copies ginti hai, par asli `0` bhi ho sakta hai.
- Merge count columns mein khaali jagah chhodta hai, to wo float ban jaate hain.

> **Note:** Side `_merge` batata hai; numbers nahi bata sakte.

## Hal tak pahuncho

### Example 1: bina copy wali kitaab

Register mein kitaab 2 lo 0 copies ke saath aur shelf par kitaab 9, 6 copies ke saath. Outer merge mein do rows hain. Kitaab 2 ka `_merge` `left_only` hai, to wo `MISSING` hai `0 0` ke saath. Kitaab 9 `right_only` hai, to `EXTRA` hai `0 6` ke saath. Numbers se faisla karte to kitaab 2 zero aur zero ka match lagti.

**Kyun ye example?** ye zero dikhata hai ki indicator kyun chahiye.

### Brute force

Har list ki dictionary banao, ids ka sorted union lo, aur har id ko dono dictionaries mein check karo. Chalta hai, par gayab keys ka har rule khud likhna padta hai.

### Optimal

Outer merge dono frames ki saari ids rakhta hai. Suffixes dono `copies` columns ke naam alag karte hain. `_merge` column `left_only`, `right_only` ya `both` batata hai; sirf aakhri case mein counts compare karo. Phir khaali jagah `0` se bharo, columns ko wapas integer karo, aur id se sort karo.

## Code likho

Input padho, `stock_check` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((a + b) * log(a + b)) hai aur extra space O(a + b) hai.

Aam galti: pehle khaali jagah bharna aur phir zeros se side ka andaza lagana.

**Row kahan se aayi ye merge se poochho, values se andaza mat lagao.**
