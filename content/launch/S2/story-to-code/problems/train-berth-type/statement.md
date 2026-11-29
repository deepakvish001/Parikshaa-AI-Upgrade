Farhan works at the enquiry window of a railway station in Nagpur. Passengers show him the berth number on their sleeper ticket and ask two things: what kind of berth it is, and which berth is right across from it.

A sleeper coach has **72 berths**, numbered 1 to 72. They come in **9 blocks of 8**: berths 1 to 8, then 9 to 16, and so on. Inside every block the types are always, in this order:

`LB, MB, UB, LB, MB, UB, SL, SU`

(lower, middle, upper, lower, middle, upper, side lower, side upper). So berth 1 is `LB`, berth 7 is `SL`, berth 9 is `LB` again.

Two berths **face** each other only inside the same block, by their place in the block: the 1st faces the 4th, the 2nd faces the 5th, the 3rd faces the 6th, and the 7th faces the 8th. So berth 1 faces berth 4, and berth 12 (the 4th of the block 9 to 16) faces berth 9.

You get `q` berth numbers. **For each one, print its type and the number of the berth that faces it.**

Write it with two functions:

- `berthType(b)` returns the type of berth `b`;
- `facingBerth(b)` returns the number of the facing berth.

The arrays `TYPES` and `PARTNER` are already in the starter: `TYPES[p]` is the type of the berth in box `p` of a block, and `PARTNER[p]` is the box that faces box `p`, with boxes counted from 0. The same berth can be asked more than once; answer it every time.
