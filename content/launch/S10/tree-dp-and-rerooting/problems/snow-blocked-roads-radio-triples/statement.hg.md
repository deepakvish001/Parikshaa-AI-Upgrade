`n` pahaadi gaon hain. Har `i ≥ 2` ke liye ek sadak gaon `i` ko ek purane gaon `par[i]` se jodti hai, jiska number chhota hai. To saari sadkein khuli hon to kisi bhi do gaon ke beech theek ek raasta hai. Gaon `i` me `people[i]` log hain.

Sardi me barf kuch sadkein band kar deti hai. Tab gaon **groups** me bat jaate hain: do gaon ek group me hain agar wo ab bhi ek doosre tak pahunch sakte hain. `P` logon wale group me ek relay call ke liye us group se ek caller, ek relay aur ek listener chahiye. Ek hi aadmi ek se zyada role le sakta hai, to group me `P³` calls ho sakti hain.

Ek **snowfall pattern** har sadak ke liye batata hai ki wo band hai ya nahi. Aise `2^(n-1)` patterns hain.

**Saare snowfall patterns me, har group ki possible calls ko jodo.** Total ko modulo `1000000007` print karo.

Function `totalRadioCalls(n, people, par)` likho (Python aur C me: `total_radio_calls`).
