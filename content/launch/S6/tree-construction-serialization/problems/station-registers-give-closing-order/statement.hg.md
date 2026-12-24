Ek branch line ek head station se shuru hoti hai. Har station se aage zyada se zyada do lines jaati hain: ek **left** line aur ek **right** line. Har station ka apna code `1` se `n` tak hai.

Line ka map kho gaya hai, par do register bache hain.

- **Opening register** pehle station likhta hai, phir uski left line ka sab kuch, phir right line ka sab kuch.
- **Track register** pehle left line ka sab kuch likhta hai, phir station, phir right line ka sab kuch.

Sardiyon me closing alag tarah hoti hai: pehle left line ka sab kuch band hota hai, phir right line ka sab kuch, aur **uske baad hi station khud**.

**Station codes closing order me print karo.**

Function `closingOrder(opening, track)` likho (Python aur C me: `closing_order`).
