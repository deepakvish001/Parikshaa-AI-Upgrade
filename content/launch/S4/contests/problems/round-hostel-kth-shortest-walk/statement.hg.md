**Sorted list ka `k`-wa number batao.** Pehla number, number `1` hai. Function `kthWalk(n, L, k, a)` likho (Python aur C me: `kth_walk`) jo use lautaye.

Corridor `L` steps lamba circle hai, points kram se `0, 1, ..., L-1`, aur point `L-1`, point `0` ke bagal me. Us par `n` students rehte hain; student `i` ka darwaza `a_i` par, do darwaze ek point par ho sakte hain. Do students ki **walk** **chhote** raaste se steps ki ginti hai, same point par `0`.

**Har pair** ki walk likho, kul `n·(n-1)/2` numbers, aur chhote se bade sort karo, dohraaye numbers rakhte hue.
