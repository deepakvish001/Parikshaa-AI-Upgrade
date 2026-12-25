Ek library mein `m` shelves hain. `Shelf` kuch book numbers `new[]` se bane array mein rakhta hai; alag shelves mein ginti alag ho sakti hai.

`a = b` se shelf `a` mein wahi books aani chahiye jo `b` mein hain, apne alag array mein, aur `a` khud wapas milna chahiye. Jab `a` aur `b` **ek hi shelf** hon tab bhi ye kaam karna chahiye.

**`Shelf& operator=(const Shelf& other)` likho.** Constructors, destructor aur baaki methods likhe hue hain.
