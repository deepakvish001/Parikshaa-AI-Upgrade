Aam ke baag me paani `n` canal gates se pahunchta hai. Gates ek tree banate hain: gate `1` nadi par hai, aur baaki har gate `i` ko paani gate `parent[i]` se milta hai.

Gate `i` wala kisaan chahta hai ki wo minute `wish[i]` par khule. Par paani ko behne me time lagta hai, aur wo zyada der ruka bhi nahi rehna chahiye. Isliye gate `i` ko gate `parent[i]` ke kam se kam `low[i]` aur zyada se zyada `high[i]` minute baad khulna hai. Gate ko wish se ek minute pehle ya baad kholne par ek shikayat aati hai; das minute par das shikayatein.

**Har gate ke liye khulne ka ek integer minute chuno taaki saari limits sahi rahein aur shikayaton ka total sabse kam ho.** Minute suryoday se gine jaate hain, aur minute negative bhi ho sakta hai.

Function `leastShift(n, wish, parent, low, high)` likho (Python aur C me: `least_shift`) jo ye ginti lautaye.
