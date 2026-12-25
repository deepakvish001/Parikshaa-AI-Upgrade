Airport parking lot me bays ki rows hain, aur har row me columns `1` se `w` tak `w` bays hain. Rows jitni chahiye utni hain.

Bays ke number saanp ki tarah chalte hain. Row 1 me bays `1` se `w` left se right hain. Row 2 me agle `w` numbers right se left hain. Row 3 phir left se right, aur aise hi aage.

Ek pilot bay `x` se bay `y` tak paidal jaata hai. Ek step me wo usi row me agle column me, ya agli row me jaata hai. Rows ke beech gaadiyan raasta rokti hain, isliye wo row **sirf do side paths par** badal sakta hai: left me column `0` aur right me column `w + 1`.

Tumhe `q` walks milti hain. **Har walk ke liye kam se kam steps batao.**

Function `walkSteps(w, queries)` likho (Python aur C me: `walk_steps`) jo har walk ke liye ek number lautaye.
