Stations ke binary tree ke do register se station codes closing order me print karo.

Har station se aage zyada se zyada ek **left** aur ek **right** line hai. Codes `1` se `n` hain, har ek ek baar.

- **Opening register** pehle station, phir left line ka sab, phir right line ka sab likhta hai.
- **Track register** left line ka sab, phir station, phir right line ka sab likhta hai.
- Closing order: pehle left line ka sab, phir right line ka sab, aur **uske baad hi station khud**.

**Station codes closing order me lautao.**

Function `closingOrder(opening, track)` likho (Python aur C me: `closing_order`).
