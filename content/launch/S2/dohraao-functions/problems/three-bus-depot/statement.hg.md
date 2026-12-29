**`t` depots me har ek ke liye 0 se zyada wale sabse kam minutes print karo jiske baad teeno buses phir saath niklein.**

Teen routes har `a`, `b`, `c` minute me bus bhejte hain, aur shuru me (subah 6 baje) saath nikalte hain. 4, 6, 10 ke liye pehla 4, 8, 12, ... par, doosra 6, 12, 18, ... par, teesra 10, 20, 30, ... par, aur teeno pehli baar minute **60** par saath.

Teen functions likho:

- `gcdOf(a, b)` Euclid ke rule se greatest common divisor return karta hai;
- `lcmOf(a, b)` `gcdOf` se least common multiple return karta hai;
- `solve()` ek depot padhkar `lcmOf(lcmOf(a, b), c)` se jawab print karta hai.

Gaps 10^6 tak, par jawab 10^18 ke kareeb ho sakta hai. Har jagah 64-bit integers, aur `lcmOf` me multiply se pehle divide karo.
