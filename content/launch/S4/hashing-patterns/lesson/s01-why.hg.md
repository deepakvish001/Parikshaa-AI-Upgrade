S3 me tum `unordered_map` aur `HashMap` se mile: wo kya rakhte hain, andar hashing kaise chalti hai, aur unka kharcha kya hai. Ye chapter unhe **use karne** ke baare me hai. Interview aur contest ke zyaadatar hash map sawaal 5 chhote patterns se bante hain. Inhe ek baar seekh lo, aur naya sawaal ban jaata hai "ye kaunsa pattern hai?"

| sawaal kya poochhta hai | pattern | map me key | map me value |
|---|---|---|---|
| kya 2 values ka jod T hai? | complement lookup | value | kitni baar, ya pehla index |
| kaunsi value aam, unique ya repeat hai? | frequency map | value | uski ginti |
| kitne i < j pairs kuch share karte hain? | pehle gino, phir jodo | share hone wali cheez | ab tak kitne |
| kaunse items saath hain? | signature se grouping | signature | items ki list |
| values chhote whole numbers hain | count array | index khud | ginti |

Har pattern "har pair jaancho" ko 1 pass bana deta hai. n = 2·10^5 values ka har pair jaanchna lagbhag 2·10^10 kadam hai, 1 second ki limit ke liye bahut dheema. Ek pass 2·10^5 map kadam hai, aur har kadam average me O(1) hai.

Ye patterns asli systems me bhi dikhte hain. Dukaan 2 aise items dhoondhti hai jo budget me theek fit hon. Bank us card ko flag karta hai jo bahut baar use hua. Spelling app same letters se bane words ko group karta hai. Log same key wale events ke pairs ginta hai.

Saare 5 patterns har kadam par ek hi sawaal poochhte hain: **jo items main dekh chuka hoon, unke baare me mujhe kya yaad rakhna hai?** Jawab ek ginti, pehla index ya ek list hai, aur map use rakhta hai.

> **Note:** Is chapter ke zyaadatar bugs 2 lines ka kram tay karta hai: pehle dhoondho, phir current item daalo. Ye hume har section me milega.
