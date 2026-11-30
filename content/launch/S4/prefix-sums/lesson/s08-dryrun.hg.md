Chalo ek chhota program haath se chalate hain. Ek auto-rickshaw driver 5 ghanton ki apni rides likhta hai: 4, 2, 7, 1, 5. Program `pre` ko left se right bharta hai aur har nayi entry print karta hai. Phir 2 queries ka jawab deta hai: ghante 2 se 4, aur ghante 1 se 5.

Frames me 2 cheezein dekho. Pehli, har `pre[i]` sirf `pre[i-1]` aur `a[i]` use karta hai: 1 jod, aur kabhi peeche loop nahi. Doosri, queries `a` ko chhooti bhi nahi. Wo `pre` ke 2 cells padhti hain aur ghatati hain.

| i | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| a[i] | - | 4 | 2 | 7 | 1 | 5 |
| pre[i] | 0 | 4 | 6 | 13 | 14 | 19 |

Query (2, 4) `pre[4] - pre[1]` hai, yaani 14 - 4 = 10, aur 2 + 7 + 1 = 10 bhi yahi kehta hai. Query (1, 5) `pre[5] - pre[0]` hai, yaani 19, poora jod.

Play dabane se pehle har print hone wali line ka andaaza lagao. Phir frame-ba-frame khud ko jaancho.
