Tumhe sirf digits wale `t` codes milte hain. **Har code ke digits ka sum print karo.** `0040731` ke liye ye `0 + 0 + 4 + 0 + 7 + 3 + 1 = 15` hai. Code 5000 digits tak lamba ho sakta hai, kisi bhi number type se bahut bada, isliye use **string** ki tarah chalao. Code `0` se shuru ho sakta hai.

Jod ke liye ek recursive function likho, koi loop nahi:

- `digitSum(s, i)` digits `s[i], s[i + 1], ..., s[n - 1]` ka jod lautata hai.
- Base case `i == n` hai (aakhri character ke paar): jod 0 hai.
- Character ka digit `s[i] - '0'` hai (Python me `ord(s[i]) - ord("0")`), to `'7'` se 7 milta hai.
- String ko reference se bhejo (C++ me `const string&`) aur sirf index `i` aage badhao. Har call me substring kabhi mat kaato.
- Har code ka jod `digitSum(s, 0)` se shuru hota hai.

Ek code me zyada se zyada 5000 digits hain, to recursion zyada se zyada 5001 calls gehri jaati hai.
