Ek coaching centre ke paas ek app hai jo practice sheet dekh kar student ka grade guess karta hai. App purani sheets se bana tha. Use jaanchne ke liye centre ne nayi sheets li, app se guess karwaya, aur asli grades likh liye. App bahut achha lagta hai.

Phir kisi ko ek dikkat dikhti hai. Kuch jaanchi hui sheets un students ki hain jinki purani sheets se app bana tha. Ho sakta hai app unhe bas yaad rakhta ho. Centre jaanna chahta hai ki jin students se app **kabhi nahi** mila, unke saath wo kitna achha hai.

**`honest_check(built_ids, sheet_ids, truth, guess)` likho.** `built_ids` mein har purani sheet ka student number hai; ek student kai baar aa sakta hai. Baaki teen barabar length `n` ke 1-D arrays hain: har jaanchi hui sheet ka student number, asli grade aur guess kiya grade (poore numbers). Teen numbers return karo:

1. un jaanchi hui **sheets** ka hissa jinka student `built_ids` mein hai;
2. saari jaanchi hui sheets par sahi guess ka hissa;
3. sirf un jaanchi hui sheets par sahi guess ka hissa jinka student `built_ids` mein **nahi** hai, ya `-1` agar aisi koi sheet nahi hai.

Ek student ki kai jaanchi hui sheets ho sakti hain, aur har sheet ek baar gini jaati hai. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
