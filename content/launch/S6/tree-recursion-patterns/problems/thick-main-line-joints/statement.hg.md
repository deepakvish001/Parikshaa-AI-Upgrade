Water department pipes ko tree ki shakal me bichhata hai. Shuruaat pump joint se hoti hai, aur har joint se zyada se zyada ek pipe left joint ko aur ek right joint ko jaati hai. Har joint ka ek tag number hai.

Har joint ko ek **grade** milta hai jo tay karta hai ki uski pipe kitni moti hogi:

- Jis joint ke neeche koi pipe nahi, uska grade `1` hai.
- Jis joint ke neeche ek pipe hai, uska grade neeche wale joint jitna hi hai.
- Do pipes wala joint: agar neeche ke dono joints ka grade ek hi `g` hai, to use `g + 1` milta hai. Warna dono me se bada grade milta hai.

**Main line** un saare joints se banti hai jinka grade pump joint ke grade ke barabar hai.

**Main line ke joints gino.**

Function `mainLineJoints(root)` likho (Python aur C me: `main_line_joints`) jo ye ginti lautaye. `root` pump joint hai; input se tree pehle hi bana diya gaya hai.
