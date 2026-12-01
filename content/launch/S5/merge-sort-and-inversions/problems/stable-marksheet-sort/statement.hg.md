Term ke aakhir me Mrs. Kulkarni apni class ki merit list banati hain. Marksheet me `n` students roll-number ke kram me hain: har line me ek naam aur kul marks, `0` se `500` tak.

Merit list students ko **sabse zyada total se sabse kam tak** dikhati hai. **Barabar total wale students marksheet ka kram rakhte hain**: agar marksheet me Meena Sana se pehle hai aur dono ke 72 hain, to merit list me bhi Meena Sana se pehle aati hai. Jo sort barabar items ko unke purane kram me rakhta hai, use **stable** kehte hain.

**Merit list ke kram me naam print karo, har line me ek. Phir ek line aur print karo: un students ki ginti jinki merit list me position marksheet wali position se alag hai.**

Apne merge sort se sort karo. Library sort use mat karo: C++ me `std::sort` stable nahi hai aur barabar marks wale students ka kram badal sakta hai.

- Input positions ki ek list `order` rakho, shuru me `0, 1, ..., n − 1`. `mergeSortByMarks(order, marks, lo, hi)` likho (Python me `merge_sort_by_marks(order, marks, tmp, lo, hi)`, C me `merge_sort_by_marks`). Ye `order[lo..hi]` ko aise sort karta hai ki marks `marks[order[...]]` zyada se kam ki taraf jaayein, aur barabar marks apna input kram rakhein.
- `countMoved(order)` likho (Python me `count_moved`, C me `count_moved(order, n)`). Sort ke baad `order[p]` merit position `p` wale student ki input position hai. Ye lautata hai ki kitni positions `p` par `order[p] ≠ p` hai.

Saare naam alag hain.
