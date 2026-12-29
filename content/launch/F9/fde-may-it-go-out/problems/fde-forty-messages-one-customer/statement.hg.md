300 test messages par complaint sorter ka version 2 purane se 11 zyada sahi karta hai. Lalita, jo Pune ki ek food delivery mein iska paisa deti hai, achha sawaal poochhti hai: "Doosre customers ke saath bhi jeetega, ya hamari kismat achhi thi?" Tum paas se dekhte ho: ek naaraz customer ne unme se 40 messages likhe, lagbhag sab ek jaise. Wo 40 saboot nahi hain. Wo ek hai.

Pata karne ka tareeka: purane test set se naya test set banao, kai baar, **poore customers** ko random chunkar, aur gino ki version 2 kitni baar jeetta hai.

**`by_luck(messages, rounds, sure, draw)` likho.** Ek message aisa hai: `{"customer": "C-7", "old_ok": false, "new_ok": true}`. Customer ka **gain** hai uske messages mein se naye version ke sahi ki ginti minus purane ke sahi ki ginti. `c` customers ki ginti hai, us order mein jisme har ek `messages` mein pehli baar aata hai.

- Ek round: `c` customers chuno, ek ke baad ek. `draw(c)` 0 se `c - 1` tak ek poora number deta hai, yaani us order mein customer ki jagah. Wahi customer kai baar aa sakta hai, aur tab har baar gina jaata hai. Jitne aaye un sab ke gain jodo.
- Round **jeeta** hua hai agar ye jod 0 se upar ho.
- Ye `rounds` baar karo, ek round ke baad doosra. Har customer chunne ke liye `draw` ko theek ek baar call karo, kyunki numbers ek pakke seed se aate hain aur tumhara result wahi hona chahiye jo doosron ko bhi mile.

`{"gain": ..., "won": ..., "real": ...}` return karo: saare messages par gain jaise wo hain, jeete hue rounds ki ginti, aur `true` agar **kam se kam** `sure` percent rounds jeete gaye.
