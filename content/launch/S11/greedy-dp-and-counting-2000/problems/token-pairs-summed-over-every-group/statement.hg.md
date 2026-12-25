Ek bank ne `n` tokens diye hain. Token `i` ka number `x[i]` hai, aur kai tokens ka number same ho sakta hai. Tokens ka koi group counter par saath aata hai. Teller do logon ko saath serve karta hai agar unke token numbers ka farak zyada se zyada `gap` ho. Har token sirf ek jode me ho sakta hai, aur teller hamesha **jitne zyada ho sakein utne jode** banata hai.

**Tokens ke saare `2^n` possible groups par jodon ki ginti jodo.** Khaali group bhi gina jaata hai aur usme `0` jode hain. Do group alag hain agar unme tokens alag hon, chahe numbers barabar hon. Jod ko modulo `1000000007` print karo.

Function `totalPairs(x, gap)` likho (Python aur C me: `total_pairs`).
