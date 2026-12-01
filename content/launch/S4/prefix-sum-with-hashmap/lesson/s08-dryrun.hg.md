Chalo counting pass haath se chalate hain. Surat ki ek saree dukaan apna roz ka profit hazaar rupaye me likhti hai: `3 1 -1 1 3 -4 4`. **Dinon ke kitne stretches ka total profit theek k = 4 hai?**

Har row 1 din hai: x ko `pre` me jodo, `need = pre - 4` dhoondho, phir `pre` ko map me daalo.

| i | x | pre | need | found | count | kadam ke baad map |
|---|---|---|---|---|---|---|
| start | | 0 | | | 0 | 0:1 |
| 0 | 3 | 3 | -1 | 0 | 0 | 0:1 3:1 |
| 1 | 1 | 4 | 0 | 1 | 1 | 0:1 3:1 4:1 |
| 2 | -1 | 3 | -1 | 0 | 1 | 0:1 3:2 4:1 |
| 3 | 1 | 4 | 0 | 1 | 2 | 0:1 3:2 4:2 |
| 4 | 3 | 7 | 3 | 2 | 4 | 0:1 3:2 4:2 7:1 |
| 5 | -4 | 3 | -1 | 0 | 4 | 0:1 3:3 4:2 7:1 |
| 6 | 4 | 7 | 3 | 3 | 7 | 0:1 3:3 4:2 7:2 |

Kadam 1 sirf shuruaati entry ki wajah se milta hai: indexes 0..1 ka total 4 hai, aur stretch index 0 se shuru hota hai.

Kadam 4 ek saath 2 stretches paata hai. Prefix 3 index 0 aur index 2 par dekha gaya tha, to indexes 1..4 aur 3..4 dono ka total 4 hai.

Kadam 6 par prefix 3 ab tak 3 baar dekha ja chuka hai, to yahan 3 stretches khatam hote hain: indexes 1..6, 3..6 aur 6..6. Aakhri wala 4 profit ka akela din hai.

Jawab 7 hai. Section 2 wala window is data par 4 deta aur 3 stretches chhod deta.

Player me map layer har kadam ke baad har prefix aur wo kitni baar dekha gaya, dikhati hai. Play dabane se pehle found aur count columns dhako aur unhe khud bharo.
