Gully cricket ke ek game mein over ke runs likhe jaane se pehle score rules se guzarte hain. Rules decorators hain, aur **unhe kis order mein stack kiya, us se score badal jaata hai**.

**Do decorators likho, `powerplay(fn)` aur `penalty(fn)`.** Decorated function `runs` leta hai aur ek number lautata hai.

Dono `log` list mein likhte hain, jo program pehle se bana chuka hai:

1. `fn` call karne se pehle `in P` (powerplay) ya `in F` (penalty) append karo;
2. `fn(runs)` ek baar call karo;
3. lautayi value badlo: `powerplay` use double karta hai, `penalty` `5` ghatata hai par `0` se neeche kabhi nahi;
4. `out P v` ya `out F v` append karo, jahan `v` badli hui value hai, aur `v` return karo.

Inke aas paas ka program likha hua hai. Har over ke liye wo `PFP` jaise word ke decorators saade batting function par stack karta hai. Pehla letter **sabse upar** wali `@` line hai. Phir wo log print karta hai, aur ant mein total score.
