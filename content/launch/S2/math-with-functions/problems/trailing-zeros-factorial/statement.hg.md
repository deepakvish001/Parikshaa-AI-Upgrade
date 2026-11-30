Nikhil ke school ke maths club ka ek pasandida game hai. Teacher board par ek number `n` likhte hain, aur students ko batana hota hai ki **`n!` ke aakhir me kitne zeros hain**.

Yahan `n!` ("n factorial") hai `1 × 2 × 3 × ... × n`, aur `0! = 1`. Jaise, `10! = 3628800`, jiske aakhir me 2 zeros hain. Sirf bilkul aakhir wale zeros ginte hain, beech wale nahi.

Teacher ke numbers bahut bade hain: `n` `10^18` tak ho sakta hai, isliye koi `n!` likh hi nahi sakta.

**Har `n` ke liye print karo ki `n!` ke aakhir me kitne zeros hain.**

Ek function `trailingZeros(n)` likho jo ye ginti lautaye. 64-bit integers use karo: `n = 10^18` ka jawab `249999999999999995` hai.
