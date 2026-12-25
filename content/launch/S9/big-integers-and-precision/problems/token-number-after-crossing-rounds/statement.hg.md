Ek ticket counter par tokens ki kabhi khatam na hone wali line hai, jinke number `1, 2, 3, ...` hain. Counter khulne se pehle clerk `r` rounds me tokens kaat-ta hai.

Round `i` me wo sirf un tokens ko dekhta hai jo **abhi tak kate nahi** hain, badhte kram me. Unhe 1 se ginta hai aur `k[i]`-va, `2·k[i]`-va, `3·k[i]`-va token kaat deta hai, aur aise hi poori line me.

**Saare `r` rounds ke baad, jo `n`-va token abhi bhi nahi kata hai uska asli number batao.**

Number me hazaaron digits ho sakte hain, aur har digit maayne rakhta hai.

Function `originalToken(n, k)` likho (Python aur C me: `original_token`). Wo number lautaye: Python me poora number, baaki languages me uska decimal text.
