Detective jaanta hai ki lockers `1` se `n` me se theek do me chhupa hua microphone hai. Unke number `p` aur `q` maano, `p < q`.

Scanner sirf ek tarah ke sawaal ka jawab deta hai. `ask(l, r, bit)` number `l` se `r` wale lockers dekhta hai. Agar `bit` `-1` hai to sabko; warna sirf unko jinke number me bit number `bit` set hai (bit `0` sabse neeche ka hai). Ye `1` deta hai agar unme bugged lockers ki ginti **odd** hai, aur `0` agar even. Yaani 0 bug aur 2 bug me fark nahi bata sakta.

**`p` aur `q` dhundo.** Maano `B`, `n` ke binary me bits ki ginti hai (`n = 10` ke liye `4`). Ek room ke liye tum `ask` ko zyada se zyada `2 * B` baar bula sakte ho, warna program `Too many questions` likh kar band ho jaata hai.

Function `findPair(n)` likho (Python aur C me: `find_pair`) jo `p` aur `q` lautaye. Judge ise `t` rooms me se har ek ke liye ek baar chalata hai.
