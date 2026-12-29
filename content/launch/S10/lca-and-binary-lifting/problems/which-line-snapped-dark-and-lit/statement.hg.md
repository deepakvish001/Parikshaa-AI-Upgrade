Har report ke liye wo lines gino jo wahi ek tooti line ho sakti hain.

`n` poles ek tree hain. Pole `1` substation hai. Har doosre pole `i` ko pole `parent[i]` se ek line se bijli milti hai; use line `i` kahte hain. Line `i` toote to pole `i` aur uske through bijli lene wale saare poles andhere me. Baaki sab roshan.

Report me kuch **dark** poles aur kuch **lit** poles hote hain. Maana jaata hai ki theek ek line tooti hai. Report galat ho sakti hai, to koi line fit na ho.

**Un lines ki ginti lautao jinke liye report ka har dark pole dark ho aur har lit pole lit.** Reports alag-alag hain.

Function `suspectLines(n, parent, reports)` likho (Python aur C me: `suspect_lines`) jo har report ki ek ginti lautaye.
