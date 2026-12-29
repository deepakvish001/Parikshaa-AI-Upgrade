Ek plot `n` rows aur `m` columns ki grid hai; har cell free (`.`) ya blocked (`#`) hai. Shed ki jagah **poore cells ka rectangle** hai, sides grid lines par, aur **har cell free**.

**Alag alag shed jagahon ki ginti print karo.** Akela free cell bhi ek jagah hai. Chaaro me se koi side alag ho to do jagahein alag hain, chahe ek doosri ke andar ho. Har cell blocked ho to 0 print karo.

`countSites(grid, n, m)` function likho (Python aur C me: `count_sites`) jo ye number lautaaye. `4 · 10^5` cells ke liye har rectangle check karna bahut slow hai: har row ke liye histogram banao aur stack use karo. Ginti lagbhag `8 · 10^10` tak ja sakti hai, isliye 64-bit integers use karo.
