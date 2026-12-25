Ek bicycle showroom me `n` lamps ki ring hai, number `0` se `n-1`. Button `i` (ye bhi `0` se `n-1`) `k` lamps `i, i+1, ..., i+k-1` ko flip karta hai, aur number ring me ghoom jate hain: lamp `n-1` ke baad lamp `0` aata hai. Flip hua jalta lamp band ho jata hai, aur band lamp jal jata hai.

Tumhe bataya gaya hai ki abhi kaun se lamps jal rahe hain. **Saare lamps band karne ke liye kam se kam kitne button presses chahiye?** Agar ye ho hi nahi sakta, to jawab `-1` hai.

Function `fewestPresses(n, k, s)` likho (Python aur C me: `fewest_presses`), jahan `s[i]` `1` hai agar lamp `i` jal raha hai.
