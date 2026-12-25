District athletics meet mein `a` athletes, har ek `k` long jumps lagata hai. Jump centimetre mein rakhi jaati hai; foul `0` likha jaata hai. Har attempt ke baad board har athlete ki ab tak ki best jump dikhata hai.

**`jump_board(jumps)` likho.** `jumps` shape `(a, k)` ka `int64` array hai: row `i` mein athlete `i` ke attempts order mein hain. Do `int64` arrays return karo:

- `board`, shape `(a, k)`: `board[i, j]` athlete `i` ki pehli `j + 1` jumps mein sabse lambi hai;
- `improved`, shape `(a,)`: athlete `i` ke kitne attempts ne board par uska number **strictly bada** kiya. Pehle attempt se pehle board `0` dikhata hai.

`jumps` ko badalna nahi hai. Program bahut saare meets padhta hai, tumhara function call karta hai aur dono arrays print karta hai.
