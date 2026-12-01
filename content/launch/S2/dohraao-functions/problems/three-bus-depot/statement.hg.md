Pune ka Swargate bus depot teen city routes chalata hai. Pehla route har `a` minute me ek bus bhejta hai, doosra har `b` minute me, aur teesra har `c` minute me. Subah 6 baje teeno buses depot se **ek hi pal me** nikalti hain.

Depot manager Shinde kaka gate par ek bada board lagana chahte hain: **kitne minute baad teeno routes phir se ek hi pal me bus bhejenge?**

Jaise, gaps 4, 6 aur 10 minute ho to pehla route minute 4, 8, 12, ... par nikalta hai, doosra 6, 12, 18, ... par, aur teesra 10, 20, 30, ... par. Teeno pehli baar phir saath minute **60** par nikalte hain.

Tumhe `t` depots check karne hain. **Har ek ke liye minutes ki wo sabse chhoti ginti print karo, 0 se zyada, jiske baad teeno buses phir saath nikalti hain.**

Isse teen chhote functions se likho:

- `gcdOf(a, b)` Euclid ke niyam se greatest common divisor lautata hai;
- `lcmOf(a, b)` `gcdOf` ka use karke least common multiple lautata hai;
- `solve()` ek depot padhta hai aur `lcmOf(lcmOf(a, b), c)` se uska jawab print karta hai.

Gaps zyada se zyada 10^6 hain, par jawab 10^18 ke kareeb ho sakta hai. Har jagah 64-bit integers use karo, aur `lcmOf` me multiply karne se pehle divide karo.
