Ek bade chess jaise board me `n` rows aur `m` columns hain. `K` tumhara raja hai, `E` manzil, `R` dushman ka rook, `B` dushman ka bishop aur `.` khaali square.

Rook 4 seedhi dishaon me attack karta hai, aur bishop 4 tirchi dishaon me. Attack square by square aage badhta hai jab tak us line me pehla mohra (rook ya bishop) na aaye. Wo us mohre ke square tak jaata hai aur wahin ruk jaata hai. **Tumhara raja kabhi attack nahi rokta**, aur dushman ke mohre kabhi nahi hilte.

Ek move me raja apne aas-paas ke 8 squares me se kisi par jaata hai. Wo dushman ke mohre ya attack wale square par nahi ja sakta. Jis square se wo shuru karta hai, us par attack ho sakta hai.

**Raja ko `E` tak pahunchne ke liye sabse kam moves batao**, ya `-1` agar na pahunch sake.

Function `safeWalk(board)` likho (Python aur C me: `safe_walk`) jo ye number lautaye.
