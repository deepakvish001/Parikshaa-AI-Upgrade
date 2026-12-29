**Har sawaal `p s e` ke liye wo minute `j`, `s ≤ j ≤ e`, gino jinke baad station `p` ki queue khaali ho.** `n` stations hain; minute 1 se pehle station `i` par `a_i` log.

`m` me se minute `j`, jise `l_j`, `r_j`, `v_j` batate hain, sirf stations `l_j` se `r_j` badalta hai:

- `v_j > 0`: har queue me `v_j` log judte hain;
- `v_j < 0`: har queue se `|v_j|` tak log nikalte hain, `0` se neeche nahi;
- `v_j = 0`: kuch nahi.

Plan `w` minute ka hai aur `d` baar chalta hai, to `m = w · d`, aur `j > w` ke liye minute `j`, minute `j - w` jaisa. Queues aage chalti rehti hain.

Na chhooe gaye minute bhi gine jaate hain agar queue khaali ho. Saare sawaal ek hi din ke hain, jo `s > 1` par bhi `a_i` se shuru hota hai.

`c` me se har line `p s e` `h` stations par poochi jaati hai, `p` par, phir `p+1`, `p+h-1` tak, to `k = c · h`; lists bahar ka code banata hai.

`emptyMinutes(people, minutes, questions)` likho (Python aur C me: `empty_minutes`) jo order me jawab lautaye.
