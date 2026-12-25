Record building me `n` rooms aur `m` doors hain. Door `i`, rooms `u` aur `v` ko jodta hai, dono taraf chalta hai, aur kholne ke liye key `c` chahiye. Agar `c = 0` hai to door par taala nahi aur wo hamesha khula hai. Kul `k` keys hain, `1` se `k` tak, aur ek key aam taur par kai doors kholti hai. Kuch rooms me neeche sadak tak jaane wali seedhi hai.

Chowkidaar ko darr hai ki koi ek key kho sakti hai. Agar key `c` kho gayi, to key `c` wala har door band rehta hai aur baaki sab doors chalte hain. Room **stranded** hai agar chalne wale doors se wahan se kisi seedhi wale room tak koi raasta nahi.

**`1` se `k` tak har key `c` ke liye batao ki sirf key `c` kho jaaye to kitne rooms stranded honge.**

Function `strandedRooms(n, k, doors, stairs)` likho (Python aur C me: `stranded_rooms`) jo ye `k` numbers lautaye.
