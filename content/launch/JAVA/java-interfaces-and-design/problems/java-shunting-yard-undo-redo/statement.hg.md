Train (front se rear tak coach numbers, shuru mein khaali) ke liye `Controller` aur commands `Couple(int x)`, `Uncouple()`, `Rotate()` likho.

`couple x` coach `x` rear par jodta hai, `uncouple` rear coach hatata hai, `rotate` front coach ko rear par le jaata hai. Khaali train par `uncouple` ya `rotate` refuse.

Undo abhi laagu aakhri order wapas leta hai; redo sabse baad wapas liya order dobara karta hai. Naya safal order redo wala sab phenk deta hai. Refuse hua order kuch nahi badalta.

`Controller` mein `boolean run(Command c)`, `boolean undo()` aur `boolean redo()`; karne ko kuch na ho to `false`. `Command` interface hai: `boolean apply(Deque<Integer> train)` (refuse par `false`) aur `void revert(Deque<Integer> train)`.
