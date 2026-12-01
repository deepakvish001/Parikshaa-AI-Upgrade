Kaveri hostel ke mess me Raju bhaiya saaf steel tumblers ek lakdi ke shelf par rakhte hain. Har subah wo **`c` slots ke khaali shelf** se shuru karte hain. Phir washing area se `n` tumblers wapas aate hain, **ek-ek karke**.

Jab ek tumbler aata hai:

- agar shelf me khaali slot hai, Raju bhaiya tumbler usme rakh dete hain;
- agar shelf **bhara** hai, to pehle wo purane se **`k` zyada slots wala naya khaali shelf** laate hain. Wo purane shelf ka har tumbler ek-ek karke naye shelf par **move** karte hain. Har move kiya tumbler **1 move** hai. Phir naya tumbler naye shelf par rakhte hain.

Jo shelf sirf din ke ant me bhara hai, wo nahi badalta: badlaav tabhi hota hai jab ek aur tumbler aaye.

Jaise, `n = 5`, `c = 2` aur `k = 1` ke saath: tumblers 1 aur 2, 2 slots wala shelf bhar dete hain. Tumbler 3 use bhara paata hai, to 2 tumblers 3 wale shelf par move hote hain. Tumbler 4 use bhara paata hai: 3 moves, 4 wale shelf par. Tumbler 5: 4 moves, 5 wale shelf par. Kul `2 + 3 + 4 = 9` moves.

Tumhe `t` din milte hain. **Har din ke liye kul moves print karo.** Agar saare `n` tumblers pehle shelf par aa jaayein, to jawab `0` hai.

Ek function `totalMoves(n, c, k)` likho (Python aur C me: `total_moves`) jo ek din ke moves lautaye.

Numbers bade hain: `n` `10^9` ho sakta hai aur jawab `10^17` paar kar sakta hai. 64-bit integers lo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`). Har shelf badlaav par loop bahut slow hai; total ek formula se nikaalo.
