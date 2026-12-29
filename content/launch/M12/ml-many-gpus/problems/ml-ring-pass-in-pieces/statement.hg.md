`k` machines (**sheds**) ke beech ring all-reduce simulate karo aur batao ki `s` rounds ke baad har ek ke paas kya hai.

Belt shed `i` se `i + 1` tak, aur aakhri se wapas shed 0 tak chalti hai. Har shed ke paas `n` numbers ki line, uska **buffer**, hai. Ant me har shed ke paas jagah dar jagah saare buffers ka sum hona chahiye.

`n` jagahen order me `k` pieces me kati hain: piece 0 pehli `sizes[0]` jagahen, piece 1 agli `sizes[1]`, aur aage. Kaat har shed me same hai. Pieces alag size ke ya khaali ho sakte hain.

Kaam rounds me chalta hai. Round me **har shed apne buffer ka ek piece agle shed ko bhejta hai, sab ek saath**. Bheja wo jaata hai jo round ki shuruaat me tha. Bhejne wala apni copy rakhta hai.

- **Kya bhejein.** Pehle round me shed `i` piece `i` bhejta hai. Baad ke har round me wo piece jo pichhle round me mila, jaisa ab buffer me hai.
- **Uska kya karein.** Pehle `k - 1` rounds me aaye numbers receiver ki usi jagah me **judte** hain. Uske baad ke `k - 1` rounds me wo purane ko **badal** dete hain.

`2(k - 1)` rounds ke baad sab ho jaata hai. Run `s` rounds ke baad roka gaya.

**`ring_state(buffers, sizes, s)` likho.** `buffers` `(k, n)` shape ka float array hai, har shed ki ek line. `s` rounds ke baad usi shape ka array aur `k` length ka integer array return karo: shed `i` se **nikalne** wali belt ne ab tak kitne numbers dhoye. `buffers` ko mat badalna.
