Lockers `1` se `n` me se theek do me chhupa hua microphone hai. Unke number `p` aur `q` maano, `p < q`.

`ask(l, r, bit)` number `l` se `r` wale lockers dekhta hai. `bit` `-1` ho to sabko; warna sirf unko jinke number me bit number `bit` set hai (bit `0` sabse neeche ka). Unme bugged lockers ki ginti **odd** ho to `1`, even ho to `0`. Yaani 0 aur 2 bug me fark nahi bata sakta.

**`p` aur `q` dhundo.** Maano `B`, `n` ke binary me bits ki ginti hai (`n = 10` ke liye `4`). Ek room ke liye `ask` zyada se zyada `2 * B` baar, warna program `Too many questions` likh kar band ho jaata hai.

Function `findPair(n)` likho (Python aur C me: `find_pair`) jo `p` aur `q` lautaye. Judge ise `t` rooms me se har ek ke liye ek baar chalata hai.
