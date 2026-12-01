St. Xavier's School, Kolkata ke saalana fest ke liye lighting team stage lights ko logic boards se jodti hai. Har board switch logic ki ek line se bataya jaata hai: `T` ek on switch hai (true) aur `F` ek off switch (false). Operators ye hain:

- `!` (not): `!T` hai `F`, `!F` hai `T`. Ye apne operand se **pehle** likha jaata hai, aur dohraaya ja sakta hai: `!!T` hai `T`.
- `&` (and): `T` sirf tab jab dono sides `T` hon.
- `^` (xor): `T` jab theek ek side `T` ho.
- `|` (or): `T` jab kam se kam ek side `T` ho.
- `>` (implies): `a>b` sirf tab `F` hai jab `a` `T` ho aur `b` `F`; baaki har case me ye `T` hai.

Brackets `( )` hamesha ki tarah group karte hain. Brackets ke bina, `!` sabse pehle hota hai, phir `&`, phir `^`, phir `|`, aur `>` sabse aakhir me. Operators `&`, `^` aur `|` left se right chalte hain. `>` **right se left** chalta hai: `F>F>F` ka matlab `F>(F>F)` hai, jo `T` hai.

Tumhe `t` lines milti hain. **Har line ke liye `T` print karo agar light on hai (line true hai) aur `F` agar off hai.**

Ek function `evaluate(s)` likho jo ek line ke liye `T` ya `F` lautaye. Lines lambi ho sakti hain aur brackets das hazaaron levels gehre nested ho sakte hain, isliye recursion mat use karo: stacks use karo.
