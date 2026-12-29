`W` tankers aur `m` khet hain. Har khet ko tankers ki poori sankhya do, `0` bhi ho sakti hai; diya hua total **zyada se zyada** `W` ho.

Khet `i` **blocks** me kamata hai: pehle `loads` tankers har ek `rate` rupaye, agla block apna rate, aur aise hi. Ek khet ke rates agle block me **kabhi badhte nahi**. Khet apne blocks ke total size se zyada paani nahi le sakta.

Kisi khet ko zara bhi paani dene ke liye uski pipe fee `fee[i]` rupaye **ek baar** lagti hai. `0` tankers wale khet par na kharch hai na kamaai.

**Sabse bada total batao: kamaai minus fees.**

Function `bestEarning(m, W, fee, blocks)` likho (Python aur C me: `best_earning`) jo ye value lautaye. Python me `blocks[i]` `(loads, rate)` pairs ki list hai; baaki languages me pairs flat arrays me aate hain, starter me dikhaya gaya hai.
