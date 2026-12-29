**Tumhare raja `K` ko `E` tak pahunchne ke sabse kam moves batao**, ya `-1` agar na pahunch sake.

- Board me `n` rows aur `m` columns hain. `R` dushman ka rook, `B` dushman ka bishop aur `.` khaali square.
- Rook 4 seedhi dishaon me attack karta hai, bishop 4 tirchi me. Attack square by square badhta hai jab tak us line me pehla mohra (rook ya bishop) na aaye. Wo us mohre ke square tak jaata hai aur ruk jaata hai.
- **Tumhara raja kabhi attack nahi rokta**, aur dushman ke mohre nahi hilte.
- Ek move me raja aas-paas ke 8 squares me se kisi par jaata hai. Wo dushman ke mohre ya attack wale square par nahi ja sakta.
- Shuruaati square par attack ho sakta hai.

`safeWalk(board)` likho (Python aur C me: `safe_walk`) jo ye number lautaye.
