Dadar station par Ganpat kaka trains se tiffin boxes (dabbas) ikattha karte hain aur delivery boys ko dete hain. Unke kone ka niyam seedha hai: **jo dabba pehle aaya, wo pehle diya jaata hai.**

Par unka kona bahut chhota hai. Unke paas sirf do gehre crates hain, **A** aur **B**, aur wo crate ka sirf **sabse upar** wala dabba utha sakte hain. To wo aise kaam karte hain:

- `+ x`: number `x` wala dabba aata hai. Wo use **crate A ke upar** rakhte hain.
- `-`: ek delivery boy sabse purana dabba maangta hai.
  - Agar crate B **khaali** hai, to Ganpat kaka pehle crate A se dabbas **ek-ek karke, upar se** nikaalte hain, aur har ek ko crate B ke upar rakhte hain, jab tak A khaali na ho jaaye. A se B tak le jaaya gaya har dabba **1 move** hai. Ab sabse purana dabba B ke upar hai.
  - Phir wo B ka upar wala dabba de dete hain aur uska number bolte hain.
  - Agar dono crates khaali hain, to wo `EMPTY` bolte hain, aur kuch move nahi hota.

Agar crate B me abhi bhi dabbas hain, to wo crate A ko **nahi** chhoote: B ka upar wala dabba pehle se sabse purana hai.

**`q` commands ko kram se chalao. Har `-` ke liye diye gaye dabba ka number print karo, ya `EMPTY`. Aakhri command ke baad kul moves print karo.**

Functions `pushDabba(x)` aur `popDabba()` likho (Python aur C me: `push_dabba` aur `pop_dabba`). `popDabba()` dabba ka number lautata hai, ya `-1` agar dono crates khaali hain, aur jo moves karta hai unhe ek counter me jodta hai.
