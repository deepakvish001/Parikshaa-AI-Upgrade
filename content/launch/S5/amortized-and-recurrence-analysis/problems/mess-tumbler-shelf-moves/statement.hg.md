`k` slots se badhne wale shelf par `n` cheezein aati hain: kitni cheezein move hoti hain, gino.

Har din **`c` slots ki khaali shelf** se shuru hota hai, aur `n` tumblers **ek-ek karke** aate hain.

- Khaali slot ho to tumbler usme rakho.
- Shelf **bhari** ho to pehle **`k` zyada slots wali nayi shelf** lao aur har tumbler ek-ek karke usme **move** karo. Har ek **1 move**. Phir naya tumbler rakho.

Bhari shelf tabhi badalti hai jab ek aur tumbler aaye.

Jaise `n = 5`, `c = 2`, `k = 1`: tumblers 1 aur 2, ye dono shelf bharte hain. Tumbler 3 par 2 move hokar 3 ki shelf, tumbler 4 par 3 move hokar 4 ki, tumbler 5 par 4 move hokar 5 ki: `2 + 3 + 4 = 9` moves.

`t` din milte hain. **Har din ke kul moves print karo.** Saare `n` pehli shelf par aa jaayein to jawab `0`.

Function `totalMoves(n, c, k)` likho (Python aur C me: `total_moves`) jo ek din ke moves lautaye.

`n` `10^9` tak ho sakta hai aur jawab `10^17` se aage. 64-bit integers use karo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`). Har shelf badlaav par loop bahut dheema hai; formula lagao.
