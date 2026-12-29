**Circle me `n` numbers hain; batao saare negative khatam hone tak kitne moves lagte hain, aur aakhri numbers kya hain.** Bachche `i` ke paas `a_i` hai, jo negative bhi ho sakta hai. Bachcha `n`, bachche `1` ke bagal me hai. Kul sum positive hai.

Jab tak koi number negative hai, ek **move**:

- koi bhi bachcha chuno jiska number `v` negative hai;
- dono padosiyon me `v` jodo;
- us bachche ka number `v` se `-v` kar do.

Jaise, padosi `5, -2, 1` ban jaate hain `3, 2, -1`.

Process hamesha rukta hai, aur koi bhi bachche chuno, moves ki ginti aur aakhri numbers same rehte hain.

`lastCircle(a)` likho (Python aur C me: `last_circle`) jo moves ki ginti aur bachchon `1, 2, ..., n` ke aakhri numbers lautaye.
