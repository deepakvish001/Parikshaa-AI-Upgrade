Yard mein train coach numbers ki ek line hai, front se rear tak. Shuru mein wo khali hai. Yard master teen tarah ke order deta hai: `couple x` coach `x` ko rear mein jodta hai, `uncouple` rear coach hatata hai, aur `rotate` front coach ko rear mein le jaata hai. Khali train par order (`uncouple` ya `rotate`) refuse hota hai.

Master abhi lagu aakhri order wapas bhi le sakta hai (undo), ya sabse baad mein wapas liya order dobara kar sakta hai (redo). Koi naya order safal ho to redo ho sakne wala sab kuch phenk diya jaata hai. Refuse hua order kuch bhi nahi badalta.

**Class `Controller` likho**, `boolean run(Command c)`, `boolean undo()` aur `boolean redo()` ke saath. Karne ko kuch na ho to har ek `false` return karta hai. `Command` ek interface hai: `boolean apply(Deque<Integer> train)` (refuse ho to `false`) aur `void revert(Deque<Integer> train)`. **Teen commands bhi likho**: `Couple(int x)`, `Uncouple()` aur `Rotate()`.
