Computer poora number fixed ginti ke **bits** (0 aur 1) me rakhta hai. `int` me **32 bits** hain. Ek bit sign ke liye jaata hai, isliye baaki 2^31 − 1 = **2147483647** tak gin sakte hain, aur neeche −2147483648 tak.

`long long` (C++) ya `long` (Java) me **64 bits** hain, isliye ye lagbhag 9.2·10^18 tak jaata hai. S1 se S4 me lagbhag sab ke liye kaafi hai.

Teen number yaad rakho:

- **2147483647** (lagbhag 2·10^9): sabse bada `int`.
- **10^9 + 10^9 = 2·10^9**: abhi bhi aata hai, bas.
- **10^5 × 10^5 = 10^10**: nahi aata; 64 bits chahiye.
