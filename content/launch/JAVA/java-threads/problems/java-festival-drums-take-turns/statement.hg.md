Gaon ke mele mein ek dhol wala aur ek tasha wala ek hi stage par hain, aur dono ek-ek thread hain. Dhol `a` beats bajata hai, phir tasha `b` beats, phir dhol, aise hi. Dhol ko kul `x` beats bajani hain aur tasha ko `y`.

**Class `DrumTurns` likho.** Isme constructor `DrumTurns(int a, int b, int x, int y)` aur method `void beat(int side, Runnable hit) throws InterruptedException` hai. Side `0` dhol hai aur side `1` tasha. Dhol thread `beat(0, hit)` theek `x` baar call karta hai aur tasha thread `beat(1, hit)` theek `y` baar.

Call tab tak rukti hai jab tak us side ki baari na aaye, phir `hit.run()` ek baar chalati hai.

- Baari tab khatam hoti hai jab side apni poori beats (`a` ya `b`) baja le, ya uske paas koi beat na bache.
- Agar doosri side ke paas koi beat nahi bachi, to wahi side bajati rehti hai.
- Dhol shuru karta hai, jab tak `x` `0` na ho.

Koi call hamesha ke liye ruki nahi rehni chahiye. Class ke aas paas ka program likha hua hai: wo tasha thread pehle chalata hai aur kuch der tak koi beat na ho to `STUCK` print karta hai.
