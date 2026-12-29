Do gol rings ghoomti hain: pehli par `n` letters hain, doosri par `m` letters. Har ek `w` letters ki window dikhati hai.

Second `0` par dono windows apni ring ke pehle letter se shuru hoti hain. Har second dono rings ek letter aage badhti hain. To second `t` par pehli window `a` ko position `t mod n` (0 se ginti) se ring me ghoomte hue padhti hai, aur doosri `b` ko position `t mod m` se.

**Wo pehla second `t ≥ 0` batao jab dono windows me same text ho**, ya `-1` agar aisa kabhi nahi hota.

Function `firstMatch(a, b, w)` likho (Python aur C me: `first_match`) jo ise lautaye.
