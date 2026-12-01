Chalo sabse lambe run wala pass haath se chalate hain. Mysuru ka ek bank token numbers deta hai, aur printer ne token 2 do baar de diya: `6 2 9 3 7 2 10 4`. **Lagataar tokens ka sabse lamba run kya hai?**

Set {2, 3, 4, 6, 7, 9, 10} hai. Loop tokens par input order me chalta hai. Har x ke liye ye poochhta hai: kya `x - 1` set me hai? Agar haan, to x shuruaat nahi, to chhodo. Agar x ek shuruaat hai jis par pehle chal chuke, to chhodo. Warna upar chalo.

| i | x | `x - 1` set me? | kaam | run | best |
|---|---|---|---|---|---|
| 0 | 6 | 5: nahi | shuruaat, chalo 6, 7 | 6..7 | 2 |
| 1 | 2 | 1: nahi | shuruaat, chalo 2, 3, 4 | 2..4 | 3 |
| 2 | 9 | 8: nahi | shuruaat, chalo 9, 10 | 9..10 | 3 |
| 3 | 3 | 2: haan | chhodo | | 3 |
| 4 | 7 | 6: haan | chhodo | | 3 |
| 5 | 2 | 1: nahi | pehle chal chuke, chhodo | | 3 |
| 6 | 10 | 9: haan | chhodo | | 3 |
| 7 | 4 | 3: haan | chhodo | | 3 |

Step 5 dekho. Token 2 phir se shuruaat hai, kyunki 1 set me nahi. `started` set ke bina program 2, 3, 4 par doosri baar chalta. 1 repeat par isme 2 extra steps lagte hain; lambe run wali shuruaat ke 10^5 repeats par arabon.

Walks 2 + 3 + 2 = 7 values dekhti hain, har distinct token ke liye 1. Baaki har kadam 1 set lookup hai. Jawab 3 hai.

Player me set layer 7 distinct tokens sorted order me dikhata hai, aur jin par walk ho chuki unhe tick karta hai. Play dabane se pehle kaam aur best columns dhako aur khud bharo.
