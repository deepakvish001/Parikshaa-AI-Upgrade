**Function `rating_sheet(tokens)` likho.** `tokens` ek DataFrame hai jisme columns `counter` (text) aur `stars` (floating point, 1 se 5 tak rating; khali token missing value) hain. Ek DataFrame return karo jisme columns `counter`, `served`, `rated`, `average` hon:

- `served`: counter ke saare tokens, khali wale bhi;
- `rated`: wo tokens jin par stars hain;
- `average`: rating wale tokens ke stars ka mean; khali tokens chhod do. Kisi par rating nahi to ye missing hi rahe.

Rows `counter` ke alphabetical order me. Program `average` ko do decimals se print karta hai, ya missing ho to `NaN`.
