`k` rounds me dugne hote message ka position `m` wala letter dhoondho.

- Round 1 ke baad message `a` hai.
- Round `r` (2 se `k` tak) me naya message: purana message, phir English alphabet ka `r`-va letter small me (round 2 me `b`, round 3 me `c`, …), phir purane message ki **flipped copy**.

Flipped copy me har small letter capital aur har capital small ho jaata hai; order wahi. To message round 1, 2 aur 3 ke baad `a`, `abA` aur `abAcaBa` hai. Positions 1 se shuru.

Function `signalLetter(k, m)` likho (Python aur C me: `signal_letter`) jo **`k` rounds ke baad position `m` ka letter lautaye**.
