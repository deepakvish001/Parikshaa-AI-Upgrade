Ek radio array raat bhar `n` sources ko dekhta hai, minute `0, 1, 2, ..., T` par. Minute `t` par source `i` ka signal level `b[i] + m[i]·t` hota hai. Level negative bhi ho sakta hai.

Har minute board **ek** source dikhata hai: us minute par jiska level sabse ooncha ho. Agar kai sources ka wahi level ho, to **sabse chhote number** wala dikhta hai.

**Board jo sources dikhata hai unki list time ke kram me do, har ek ke saath wo pehla minute jab wo dikha.** Nayi entry tabhi banti hai jab dikhne wala source badle.

Function `nightBoard(n, T, b, m)` likho (Python aur C me: `night_board`) jo entries `(source, first minute)` pairs (source aur pehla minute) me lautaye.
