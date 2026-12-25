School ki mess har khane ke saath ek token deti hai. Student us par 1 se 5 tak star rating likh sakta hai, ya khali chhod sakta hai. Mess in-charge ko har counter ke liye jaanna hai ki kitne token wapas aaye, unme se kitno par rating thi aur rating wale kya kehte hain.

**Function `rating_sheet(tokens)` likho.** `tokens` ek DataFrame hai jisme columns `counter` (text) aur `stars` (floating point; khali token missing value hai) hain. Ek DataFrame return karo jisme columns `counter`, `served`, `rated`, `average` hon:

- `served`: counter ke saare tokens, khali wale bhi;
- `rated`: wo tokens jin par stars hain;
- `average`: rating wale tokens ke stars ka mean; khali tokens chhod do. Agar kisi par rating nahi, to ye missing hi rahe.

Rows `counter` ke alphabetical order mein hon. Program `average` ko do decimals ke saath print karta hai, ya missing ho to `NaN`.
