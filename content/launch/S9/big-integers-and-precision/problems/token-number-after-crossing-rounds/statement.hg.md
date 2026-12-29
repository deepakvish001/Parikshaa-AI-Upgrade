**`r` rounds ke baad jo `n`-va token abhi bhi nahi kata hai uska asli number batao.** Number me hazaaron digits ho sakte hain, aur har digit maayne rakhta hai.

Tokens ki kabhi khatam na hone wali line hai, jinke number `1, 2, 3, ...` hain. Round `i` me sirf un tokens ko dekho jo **abhi tak kate nahi** hain, badhte kram me. Unhe 1 se gino aur `k[i]`-va, `2·k[i]`-va, `3·k[i]`-va token kaat do, aur aise hi poori line me.

Function `originalToken(n, k)` likho (Python aur C me: `original_token`). Wo number lautaye: Python me poora number, baaki languages me uska decimal text.
