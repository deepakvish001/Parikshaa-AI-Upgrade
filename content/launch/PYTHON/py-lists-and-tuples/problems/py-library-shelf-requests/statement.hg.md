Ek choti library mein kitaabon ki ek shelf hai, left se right. Librarian ke paas requests ek ek karke aati hain.

**Function `handle(shelf, cmd)` likho** jo ek request ke hisaab se list `shelf` ko badle. `cmd` words ki list hai:

- `["ADD", t]`: kitaab `t` right end par rakho.
- `["PUT", i, t]`: kitaab `t` ko aise rakho ki uska index `i` ho (left end ka index `0` hai). Agar `i` kitaabon ki ginti se bada hai, to wo right end par jaati hai. `i` digits wali string hai.
- `["TAKE"]`: sabse right wali kitaab hatao. Shelf khaali ho to kuch mat karo.
- `["DROP", t]`: `t` ki sabse left wali copy hatao. `t` na ho to kuch mat karo.
- `["BOX", t1, t2, ...]`: ye saari kitaabein isi order mein right end par rakho. Ek bhi na ho, aisa bhi ho sakta hai.

Function kuch return nahi karta. Aas paas ka program likha hua hai aur har request ke baad **wahi list** padhta hai.
