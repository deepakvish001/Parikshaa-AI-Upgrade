Gaon ke mele me lucky-ticket stall prize points ajeeb tareeke se deta hai: **points tumhare ticket number ke digits ka product hote hain**. Ticket 2341 ko `2 · 3 · 4 · 1 = 24` points milte hain. Jis ticket me kahin bhi 0 ho use 0 points milte hain, aur ek-digit ticket ko uska apna digit.

Tumhe `t` ticket numbers milte hain. **Har number `n` ke liye uske digits ka product print karo.**

Isse ek recursive function se likho, bina loop ke:

- `digitProduct(n)` `n` ke digits ka product lautata hai.
- Base case `n < 10` hai: ek-digit number khud apna product hai.
- Recursive case me `digitProduct(n)` = `(n % 10) · digitProduct(n / 10)`: aakhri digit guna baaki digits ka product.

Numbers `10^18` tak bade ho sakte hain, aur sabse bada product `9^18 = 150094635296999121` hai, isliye 64-bit integers lo. Recursion zyada se zyada 19 calls gehri jaati hai.
