Railway reservation counter par har ticket ka ek lamba code hota hai jo sirf digits se bana hai, jaise `0040731`. Clerk, Bhatt ji, ticket jaanchne ke liye uske code ke saare digits jodte hain: `0040731` ke liye ye `0 + 0 + 4 + 0 + 7 + 3 + 1 = 15` hai.

Codes 5000 digits tak lambe ho sakte hain, kisi bhi number type me aane ke liye bahut lambe, isliye hum code par **string** ki tarah kaam karte hain. Code `0` se shuru ho sakta hai.

Tumhe `t` codes milte hain. Har code ke liye **uske digits ka jod print karo**.

Jod ke liye ek recursive function likho, koi loop nahi:

- `digitSum(s, i)` digits `s[i], s[i + 1], ..., s[n - 1]` ka jod lautata hai.
- Base case `i == n` hai (aakhri character ke paar): jod 0 hai.
- Character ka digit `s[i] - '0'` hai (Python me `ord(s[i]) - ord("0")`), to `'7'` se 7 milta hai.
- String ko reference se bhejo (C++ me `const string&`) aur sirf index `i` aage badhao. Har call me substring kabhi mat kaato.
- Har code ka jod `digitSum(s, 0)` se shuru hota hai.

Ek code me zyada se zyada 5000 digits hain, to recursion zyada se zyada 5001 calls gehri jaati hai.
