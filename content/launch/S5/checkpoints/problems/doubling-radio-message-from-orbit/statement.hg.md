Ek satellite `k` rounds me ek message banata hai, English alphabet ke letters se.

- Round 1 ke baad message sirf `a` hai.
- Round `r` (2 se `k` tak) me naya message hota hai: purana message, phir alphabet ka `r`-wa letter small me (round 2 ke liye `b`, round 3 ke liye `c`, …), phir purane message ki ek **flipped copy**.

Flipped copy me har small letter capital ban jaata hai aur har capital letter small. Letters ka kram wahi rehta hai.

To round 1 ke baad message `a` hai, round 2 ke baad `abA`, aur round 3 ke baad `abAcaBa`.

**`k` rounds ke baad message ki position `m` par kaunsa letter hai, ye batao.** Positions 1 se shuru hoti hain.

Function `signalLetter(k, m)` likho (Python aur C me: `signal_letter`) jo wo letter lautaye.
