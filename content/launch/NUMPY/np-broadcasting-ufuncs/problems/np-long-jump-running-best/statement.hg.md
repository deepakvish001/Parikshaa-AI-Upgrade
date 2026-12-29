**`jump_board(jumps)` likho.** `jumps` shape `(a, k)` ka `int64` array hai: row `i` me athlete `i` ke attempts order me, centimetre me, foul `0`. Do `int64` arrays return karo:

- `board`, shape `(a, k)`: `board[i, j]` athlete `i` ki pehli `j + 1` jumps me sabse lambi hai;
- `improved`, shape `(a,)`: athlete `i` ke kitne attempts ne board par uska number **strictly bada** kiya. Pehle attempt se pehle board `0` dikhata hai.

`jumps` ko mat badlo. Program bahut saare meets padhta hai, tumhara function call karta hai aur dono arrays print karta hai.
