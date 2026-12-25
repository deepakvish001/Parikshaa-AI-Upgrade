Kanpur ki ek metro line me `n` stations hain. Har station ke security gate par ek queue hai. Pehle minute se pehle station `i` par `a_i` log khade hain.

Din me `m` minute hain, ek ke baad ek. Minute `j` ko `l_j`, `r_j` aur `v_j` batate hain, aur wo `l_j` se `r_j` tak har station ki queue badalta hai:

- Agar `v_j > 0`, to in sab queues me `v_j` log judte hain.
- Agar `v_j < 0`, to gates har queue se `|v_j|` tak log andar jaane dete hain. Jis queue me kam log hain wo khaali ho jaati hai. Queue kabhi `0` se neeche nahi jaati.
- Agar `v_j = 0`, to kuch nahi badalta.

Baaki sab stations ki queue us minute me waisi hi rehti hai.

Gates `w` minute ke ek plan par chalte hain, aur plan bina ruke `d` baar chalta hai. To `m = w · d`, aur `j > w` ke liye minute `j` ke `l`, `r` aur `v` wahi hain jo minute `j - w` ke hain. Queues jahan hain wahin se aage chalti hain.

Manager `k` sawaal poochta hai. **Sawaal `p s e` ke liye wo minute `j` gino jinme `s ≤ j ≤ e` hai aur jinke baad station `p` ki queue khaali hai.** Jo minute station `p` ko nahi chhoota wo bhi gina jaata hai agar uske baad queue khaali hai. Saare sawaal usi ek din ke baare me hain, aur din hamesha `a_i` logon se shuru hota hai, `s > 1` ho tab bhi.

Manager `c` lines `p s e` likhta hai. Har line unhi minutes ke saath `h` padosi stations par poochi jaati hai, pehle `p` par, phir `p+1` par, `p+h-1` tak. To `k = c · h`. Aapke function ke bahar ka code saare `m` minutes aur saare `k` sawaalon ki list pehle se bana deta hai.

Function `emptyMinutes(people, minutes, questions)` likho (Python aur C me: `empty_minutes`) jo jawab sawaalon ke kram me lautaye.
