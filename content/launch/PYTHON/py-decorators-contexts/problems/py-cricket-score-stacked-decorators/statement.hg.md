Do score rules ko decorators ki tarah likho. **Unhe kis order me stack kiya, us se score badal jaata hai.**

**`powerplay(fn)` aur `penalty(fn)` likho.** Decorated function `runs` leta hai aur ek number return karta hai.

Dono `log` list me likhte hain, jo program pehle se bana chuka hai:

1. `fn` call karne se pehle `in P` (powerplay) ya `in F` (penalty) append karo;
2. `fn(runs)` ek baar call karo;
3. return hui value badlo: `powerplay` use double karta hai, `penalty` `5` ghatata hai par `0` se neeche kabhi nahi;
4. `out P v` ya `out F v` append karo, jahan `v` badli hui value hai, aur `v` return karo.

Har over ke liye program `PFP` jaise word ke decorators saade batting function par stack karta hai. Pehla letter **sabse upar** wali `@` line hai. Phir wo log print karta hai, aur ant me total score.
