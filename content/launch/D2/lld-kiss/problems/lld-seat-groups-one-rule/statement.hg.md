**`SeatFinder` class ko dobara likho, taaki wo kisi bhi size ke group ko bitha sake.** Starter mein chalta hua code hai. Usme paanch special case hain: ek insaan, do, teen, chaar, aur poori row jitna bada group. 8 ki row mein 5 ka group wapas bhej diya jaata hai.

- `SeatFinder(lengths)`: `lengths` ek list hai jisme har row ki seats ki ginti hai. Rows 1 se number hoti hain, aur row ki seats bhi 1 se. Saari seats free hain.
- `seat(size)`: ek row mein saath-saath `size` free seats dhoondhta hai. Wo sabse chhoti row wali jagah leta hai, aur us row mein wo jagah jo sabse chhoti seat se shuru ho. Seats ab le li gayi hain. Teen number ki list return karta hai: row, pehli seat, aakhri seat. Aisi jagah na ho to khaali list return karta hai aur kuch nahi badalta.
- `giveBack(row, seat)`: ek insaan jaata hai. Seat phir free hai, aur method true return karta hai. Seat pehle se free ho, ya aisi row ya seat ho hi nahi, to false return karta hai aur kuch nahi badalta.
- `freeSeats()`: har row ki free seats ki ginti ki list, rows ke kram mein.

Lists caller ki hoti hain. Program jo `lengths` deta hai usme, aur `freeSeats` se mili har list mein, zero likh deta hai, aur aage poochta rehta hai. Tumhare jawab nahi badalne chahiye.

Python mein methods ke naam `seat`, `give_back` aur `free_seats` hain. Java mein lists `int[]` hain.
