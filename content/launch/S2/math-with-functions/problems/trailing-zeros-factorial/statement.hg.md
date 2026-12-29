Tumhe numbers `n` milte hain. **Har ek ke liye, `n!` ke end me kitne zeros hain?** Yahan `n!` ("n factorial") matlab `1 × 2 × 3 × ... × n`, aur `0! = 1`. Jaise `10! = 3628800` ke end me 2 zeros hain. Sirf bilkul end wale zeros ginte hain, beech wale nahi. `n` `10^18` tak ho sakta hai, to `n!` poora likhna namumkin hai.

Ek function `trailingZeros(n)` likho jo ye ginti lautaye. 64-bit integers use karo: `n = 10^18` ka jawab `249999999999999995` hai.
