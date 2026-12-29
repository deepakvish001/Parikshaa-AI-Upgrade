Do stacks, **A** aur **B**, se first-in first-out queue banao, aur gino kitne dabbe move hote hain.

Har stack ka sirf **upar wala** dabba chhoo sakte ho. Commands:

- `+ x`: dabba `x` aata hai. Use **A ke upar** rakho.
- `-`: sabse purana dabba do.
  - B **khaali** ho to pehle A ke dabbe **ek-ek karke, upar se**, B par rakho jab tak A khaali na ho. Har dabba move **1 move** hai. Ab sabse purana B ke upar hai.
  - Phir B ka upar wala dabba do aur uska number print karo.
  - Dono khaali hon to `EMPTY` print karo; kuch move nahi hota.

Jab tak B me dabbe hain, A ko **nahi** chhoote.

**`q` commands order me chalao. Har `-` ke liye diye gaye dabbe ka number ya `EMPTY` print karo. Aakhri command ke baad kul moves print karo.**

Functions `pushDabba(x)` aur `popDabba()` likho (Python aur C me: `push_dabba` aur `pop_dabba`). `popDabba()` dabbe ka number lautata hai, ya dono stacks khaali hon to `-1`, aur apne moves counter me jodta hai.
