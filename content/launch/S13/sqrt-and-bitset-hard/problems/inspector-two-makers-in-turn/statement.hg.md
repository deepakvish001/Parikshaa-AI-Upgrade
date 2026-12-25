Ek seedhi sadak par `n` traffic signals hain, left se right number `1` se `n`. Signal `i` company `m_i` ne banaya hai.

Ek inspector signal `l` se signal `r` tak jaati hai, dono shaamil, aur kabhi peeche nahi mudti. Uske mann me do alag companies hain, `a` aur `b`, aur wo unke signals **baari baari** se check karti hai:

- pehle company `a` ka pehla signal jo use mile;
- phir uske baad company `b` ka agla signal;
- phir uske baad company `a` ka agla signal, aur aise hi, jab tak wo signal `r` paar na kar le.

Baaki har signal ke paas se wo bina check kiye nikal jaati hai.

**`q` rides di hain, har ek `l r a b` ke roop me. Har ride ke liye batao ki wo kitne signals check karti hai.**

Function `signalsChecked(n, maker, rides)` likho (Python aur C me: `signals_checked`) jo rides ke kram me jawab lautaye.
