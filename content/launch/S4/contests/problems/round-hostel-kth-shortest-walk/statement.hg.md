Purana hostel ek gol building hai. Uska corridor `L` steps lamba ek circle hai. Us par points ke number kram se `0, 1, ..., L-1` hain, aur point `L-1`, point `0` ke bagal me hai.

Is corridor par `n` students rehte hain. Student `i` ka darwaza point `a_i` par hai. Do darwaze ek hi point par bhi ho sakte hain. Do students ke beech ki **walk** matlab **chhote** raaste se ghoomkar steps ki ginti, to dono darwaze ek point par hon to wo `0` hai.

Warden **har pair** ki walk likhta hai, kul `n·(n-1)/2` numbers, aur unhe chhote se bade kram me sort karta hai. Barabar numbers list me utni baar rehte hain jitni baar aate hain.

**Sorted list ka `k`-wa number batao.** Pehla number, number `1` hai.

Function `kthWalk(n, L, k, a)` likho (Python aur C me: `kth_walk`) jo use lautaye.
