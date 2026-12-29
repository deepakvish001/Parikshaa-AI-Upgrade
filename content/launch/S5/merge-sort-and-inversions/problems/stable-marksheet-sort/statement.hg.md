Marksheet me `n` students roll-number order me hain: har line me naam aur `0` se `500` tak total marks. Merit list **sabse zyada total se sabse kam** ki taraf chalti hai. **Barabar total wale students marksheet wala order rakhte hain** (aisa sort **stable** kehlata hai). Yaani marksheet me Meena, Sana se pehle ho aur dono ke 72 hon to Meena hi pehle rahegi.

**Merit-list order me naam print karo, ek line me ek. Phir wo ginti print karo ki kitne students ki merit position unki marksheet position se alag hai.**

Apna merge sort likho, library sort nahi: C++ ka `std::sort` stable nahi hai.

- Input positions ki list `order` rakho, shuru me `0, 1, ..., n − 1`. `mergeSortByMarks(order, marks, lo, hi)` likho (Python me `merge_sort_by_marks(order, marks, tmp, lo, hi)`, C me `merge_sort_by_marks`). Ye `order[lo..hi]` ko aise sort kare ki `marks[order[...]]` bade se chhote jaayein, aur barabar marks input order rakhein.
- `countMoved(order)` likho (Python me `count_moved`, C me `count_moved(order, n)`). Sort ke baad `order[p]` merit position `p` wale student ki input position hai. Ye lautaaye ki kitne `p` me `order[p] ≠ p` hai.

Saare naam alag hain.
