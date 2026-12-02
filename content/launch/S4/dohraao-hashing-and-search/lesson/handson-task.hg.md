Kota ka ek coaching centre student ki attendance ke har din ko `P` (present) ya `A` (absent) likhta hai. Report ke liye counsellor lagaatar dinon ke stretches dekhta hai. **Print karo ki lagaatar dinon ke kitne stretches me theek k absent din hain.** 2 stretches alag hain jab wo alag din par shuru ya khatam hon.

Pehli line me `n` aur `k` hain (1 ≤ n ≤ 2·10^5, 0 ≤ k ≤ n). Doosri line `n` characters ki string hai, har ek `P` ya `A`. 1 number print karo. Agar kisi stretch me theek k absent din nahi, to 0 print karo.

`n = 5`, `k = 0` aur `PPAPP` ke liye, bina absence wale stretches left wale `PP` ke andar (3) aur right wale `PP` ke andar (3 aur) hain, to 6 print karo. `n = 8`, `k = 2` aur `PAPPAPAP` ke liye 10 print karo.

Brute force har shuruaat aur ant try karta hai: O(n²), 2·10^5 ke liye bahut dheema. Jawab lagbhag 2·10^10 tak pahunch sakta hai, to use 64 bits chahiye. Starter input padhta hai aur `cnt` print karta hai; ginti bharo.
