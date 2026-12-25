Ek gaon ke grid me `n` poles hain. Pole `1` substation hai. Baaki har pole `i` ko pole `parent[i]` se ek line se bijli milti hai. Use line `i` kehte hain. Line `i` tootne par pole `i` aur usse aage bijli lene wale saare poles dark ho jaate hain. Baaki poles me bijli rehti hai.

Control room ko report milti hai: kuch poles **dark** hain aur kuch **lit**. Wo maanta hai ki theek ek line tooti hai, par kaunsi, pata nahi. Report galat bhi ho sakti hai, jisse koi line fit na ho. **Har report ke liye un lines ko gino jo tooti ho sakti hain**, yaani jinke tootne par har dark report wala pole dark ho aur har lit report wala pole lit rahe.

Reports ek doosre se alag hain. Function `suspectLines(n, parent, reports)` likho (Python aur C me: `suspect_lines`) jo har report ke liye ek count lautaye.
