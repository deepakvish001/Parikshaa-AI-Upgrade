Building me `n` rooms aur `m` two-way doors hain, aur kuch rooms me sadak tak seedhi hai. Door `i` rooms `u` aur `v` ko jodta hai aur use key `c` chahiye; `c = 0` ho to taala nahi aur wo hamesha khula hai. Keys `1` se `k` tak hain, aur ek key kai doors khol sakti hai.

**`1` se `k` tak har key `c` ke liye batao ki sirf key `c` kho jaaye to kitne rooms stranded honge.**

- Key `c` kho gayi to us wala har door band rehta hai; baaki sab doors chalte hain.
- Room **stranded** hai agar chalne wale doors se wahan se kisi seedhi wale room tak koi raasta nahi.

Function `strandedRooms(n, k, doors, stairs)` likho (Python aur C me: `stranded_rooms`) jo ye `k` numbers lautaye.
