Chalo opposite-end two pointers haath se chalate hain. Ira ko 21 ke voucher me 2 pen sets chahiye, sau rupees me. Sorted prices `2, 5, 7, 11, 14, 18, 23` hain, indexes 0 se 6 par.

Program har kadam ki 1 line print karta hai: `l`, `r`, jod aur move.

| kadam | l | r | a[l] + a[r] | 21 se tulna | move |
|---|---|---|---|---|---|
| 1 | 0 | 6 | 2 + 23 = 25 | bahut bada | r-- |
| 2 | 0 | 5 | 2 + 18 = 20 | bahut chhota | l++ |
| 3 | 1 | 5 | 5 + 18 = 23 | bahut bada | r-- |
| 4 | 1 | 4 | 5 + 14 = 19 | bahut chhota | l++ |
| 5 | 2 | 4 | 7 + 14 = 21 | barabar | found |

2 cheezein dekho. Pehli, sirf jod tay karta hai ki kaunsa pointer chalega. Doosri, kadam 1 dekho. Wo 23 ko hamesha ke liye hata deta hai, kyunki 23 plus sabse chhoti price bhi 21 se upar hai. Player me halke cells wo prices hain jo pehle hi bahar ho chuki hain.

Play dabane se pehle "move" wala column dhak do aur use khud bharo.
