Tumhe `t` ticket numbers milte hain. **Har number `n` ke digits ka product print karo.** Jaise 2341 ka `2 · 3 · 4 · 1 = 24`. Kahin bhi 0 ho to 0, aur ek digit wale number ka jawab wahi digit hai.

Isse ek recursive function se likho, bina loop ke:

- `digitProduct(n)` `n` ke digits ka product lautata hai.
- Base case `n < 10` hai: ek-digit number khud apna product hai.
- Recursive case me `digitProduct(n)` = `(n % 10) · digitProduct(n / 10)`: aakhri digit guna baaki digits ka product.

Numbers `10^18` tak bade ho sakte hain, aur sabse bada product `9^18 = 150094635296999121` hai, isliye 64-bit integers lo. Recursion zyada se zyada 19 calls gehri jaati hai.
