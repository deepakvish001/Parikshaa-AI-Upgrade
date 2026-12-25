Ek observatory ke `n` relay stations ek tree banate hain, station `1` sabse upar. Har station `i > 1` apna data ek parent station ko bhejta hai. Station `i` ne ek star log kiya hai, jiska catalogue number `c_i` hai.

Station `v` ka **archive** un saare numbers ka set hai jo `v` par aur uske neeche ke har station par log hue. Do baar log hua number set me ek hi baar hota hai.

**Run** matlab numbers `x, x+1, …, x+len-1` ka group jo saare archive me hon. Uski length `len` hai.

**Har station `v` ke liye uske archive ke sabse lambe run ki length nikaalo.**

Function `longestRuns(n, parent, c)` likho (Python aur C me: `longest_runs`) jo `n` lengths lautaye.
