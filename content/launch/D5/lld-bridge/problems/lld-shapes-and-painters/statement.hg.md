**Do shapes, `Box` aur `Stairs`, aur do painters, `TextPainter` aur `CodePainter`, likho**, taaki har shape har painter ke saath chale, unke saath bhi jo tumne kabhi dekhe nahi.

`Painter` interface diya hua hai. Uska method `row(gap, length)` ek row text mein deta hai: `gap` khaali cells, phir `length` bhare hue cells.

- `TextPainter(mark)`: har khaali cell ke liye ek dot, phir har bhare cell ke liye `mark`, jaise `..xxx`.
- `CodePainter()`: dono numbers, jaise `2.3x`. `gap` `0` ho to sirf `3x` deta hai.

`Shape` interface bhi diya hua hai. Shape banate waqt use uska painter milta hai:

- `Box(painter, width, height)`: `height` rows, har ek mein gap `0` aur `width` bhare cells.
- `Stairs(painter, steps)`: upar se neeche `steps` rows. Row `i` (1 se) mein `i` bhare cells hain, `steps` cells ki row ke daayein sire par.

Har shape ke teen methods hain:

- `draw()` rows ki list deta hai, upar se neeche. Wo painter se **har row ke liye ek baar** poochta hai, har call par naye sire se.
- `grow(factor)` har side ko `factor` se guna karta hai aur true deta hai. Agar koi side `20` se upar jaaye, to kuch nahi badalta aur false deta hai.
- `cells()` bhare hue cells ki ginti deta hai. Wo painter ka istemal nahi karta.

Kai shapes ek hi painter share kar sakte hain. Program ke paas apna ek painter hai jo apni rows par number daalta hai, aur apna ek shape, `Comb`.
